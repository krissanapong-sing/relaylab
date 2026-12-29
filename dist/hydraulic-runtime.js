import { initialHydraulicState, stepHydraulic, valvePassages } from './hydraulic-sim.js?v=e8ad8af6';
import { TYPES } from './hydraulic-model.js?v=33b5eedb';

export const manual = (kind) => ['Lever', 'Pushbutton', 'Solenoid'].includes(kind);
export const colours = { high: '#ed3949', pressure: '#ef8819', return: '#248bf2', idle: '#84939f' };
export function reliefSetting(doc) {
  return doc.components.reduce(
    (max, c) =>
      ['powerUnit', 'relief', 'reliefPilot', 'reliefPilotY'].includes(c.type)
        ? Math.max(max, c.pressure)
        : max,
    0,
  );
}
export function pipeColour(bar, flowing, relief) {
  if (relief && bar >= 0.9 * relief) return colours.high;
  // 1 bar: an unloaded cylinder supply line (~1.5–2 bar) must still read as "Pressure", while
  // return lines through open passages stay below it.
  if (bar > 1) return colours.pressure;
  return flowing ? colours.return : colours.idle;
}

// Signed L/min into each part. A reservoir or accumulator accepts the balance
// of its branch. The solver supplies element rates but no per-pipe rates.
function portRates(c, s) {
  const id = c.id,
    q = s.flow[id] || 0;
  switch (c.type) {
    case 'tank':
    case 'accumulator':
    case 'accumulator2':
    case 'pressureIndicator':
    case 'differentialGauge':
      return null;
    case 'pumpVariable':
      return { P: -q, T: q };
    case 'semiRotary': {
      const rate = ((s.n[id] || 0) * c.displacement) / 1000;
      return { A: rate, B: -rate };
    }
    case 'powerUnit':
      return { P: (s.flow[id + ':relief'] || 0) - q, T: null };
    case 'pump':
      return { P: -q, T: q };
    case 'relief':
    case 'reliefPilot':
      return { P: q, T: -q };
    case 'sequence':
    case 'reducing':
      return { P: q, A: -q };
    case 'motor': {
      const rate = ((s.n[id] || 0) * c.displacement) / 1000;
      return { A: rate, B: -rate };
    }
    case 'single':
    case 'double':
    case 'doubleCushion':
    case 'throughRod': {
      const rate = (s.v[id] || 0) * Math.PI * 0.015;
      return {
        A:
          rate *
          (c.type === 'throughRod' ? c.bore ** 2 - Math.min(c.rod, c.bore - 1) ** 2 : c.bore ** 2),
        B: -rate * (c.bore ** 2 - Math.min(c.rod || 0, c.bore - 1) ** 2),
      };
    }
    default: {
      // Parts built from named passages (element ids "id:from>to").
      const passages = Object.keys(s.flow).filter((k) => k.startsWith(id + ':') && k.includes('>'));
      if (passages.length) {
        const rates = {};
        for (const k of passages) {
          const [a, b] = k.slice(id.length + 1).split('>'),
            rate = s.flow[k] || 0;
          rates[a] = (rates[a] || 0) + rate;
          rates[b] = (rates[b] || 0) - rate;
        }
        return rates;
      }
      if (!c.type.startsWith('valve')) return { A: q, B: -q };
      const rates = {};
      for (const [a, b] of valvePassages(c, s.cell[id])) {
        const rate = s.flow[id + ':' + a + b] || 0;
        rates[a] = (rates[a] || 0) + rate;
        rates[b] = (rates[b] || 0) - rate;
      }
      return rates;
    }
  }
}

// Propagate known branch rates through tees, so a blind gauge branch stays idle.
// Parallel loops with no uniquely determined rate are left uncoloured at low pressure.
export function flowingPipes(doc, s) {
  const rates = new Map(),
    nodes = new Map(),
    edges = new Map();
  for (const c of doc.components) {
    if (c.type === 'junction' || c.type === 'tubeNode') {
      TYPES[c.type].ports.forEach((_, i) => nodes.set(c.id + ':' + i, c.id));
      rates.set(c.id, 0);
      continue;
    }
    const r = portRates(c, s);
    if (r)
      TYPES[c.type].ports.forEach(([, , letter], i) => {
        if (r[letter] !== null) rates.set(c.id + ':' + i, r[letter] || 0);
      });
  }
  const node = (end) => nodes.get(end.join(':')) ?? end.join(':');
  for (const w of doc.wires) {
    for (const end of [w.a, w.b]) {
      const k = node(end);
      if (!edges.has(k)) edges.set(k, new Set());
      edges.get(k).add(w);
    }
  }
  const live = new Set(),
    queue = [...edges.keys()];
  for (const k of queue) {
    if (!rates.has(k) || edges.get(k).size !== 1) continue;
    const [w] = edges.get(k),
      rate = rates.get(k);
    if (Math.abs(rate) > 1e-6) live.add(w);
    const other = node(w.a) === k ? node(w.b) : node(w.a);
    edges.get(k).delete(w);
    edges.get(other).delete(w);
    if (rates.has(other)) {
      rates.set(other, rates.get(other) + rate);
      queue.push(other);
    }
  }
  return live;
}

export function simulation(doc) {
  let state = initialHydraulicState(doc),
    running = false;
  const samples = [],
    held = new Map(),
    latched = new Set(),
    off = new Set(); // electric motors and power units switched off during the run
  const record = () => samples.push({ t: state.t, x: state.x });
  const move = (total, { pressed, off }) => {
    for (let left = total; left > 1e-9; left -= 0.05) {
      state = stepHydraulic(doc, state, Math.min(0.05, left), { running: true, pressed, off });
      if (state.t - samples.at(-1).t >= 0.04) {
        record();
        while (samples[0].t < state.t - 20) samples.shift();
      }
    }
  };
  return {
    get state() {
      return state;
    },
    get running() {
      return running;
    },
    get pressed() {
      return Object.fromEntries([...held.values(), ...latched].map((k) => [k, true]));
    },
    samples,
    held,
    latched,
    run() {
      running = true;
      if (!samples.length) record();
    },
    pause() {
      running = false;
      held.clear();
    },
    release(pointer) {
      held.delete(pointer);
    },
    get off() {
      return Object.fromEntries([...off].map((id) => [id, true]));
    },
    press(c, side, pointer) {
      if (side === 'drive') {
        if (running) off.has(c.id) ? off.delete(c.id) : off.add(c.id);
        return;
      }
      const kind = c[side + 'Act'],
        key = c.id + ':' + side;
      if (!running || !manual(kind)) return;
      if (kind === 'Lever' || [c.leftAct, c.rightAct].includes('Detent')) {
        const release = latched.has(key);
        latched.delete(c.id + ':left');
        latched.delete(c.id + ':right');
        if (!release) latched.add(key);
      } else held.set(pointer, key);
    },
    // The model steps at most 0.05 s at a time; a higher speed takes more steps per picture.
    advance(seconds, speed) {
      if (running) move(Math.min(0.05 * Math.max(1, speed), seconds * speed), this);
    },
    // Moves on while paused.
    step(seconds) {
      if (!samples.length) record();
      move(seconds, this);
    },
  };
}
