// Hydraulics H2 — teaching simulator (Claude, Dec 2026).
//
// Model (SI units inside, bar / L/min / mm / N at the edges):
// - Pipes joined at ports form NETS. Each net has one pressure and a small capacitance
//   (oil is nearly incompressible: bulk modulus 1.4 GPa), so pressures settle within a few ms.
// - Parts are ELEMENTS between nets: open valve passages and filters (orifice law
//   Q = k·√Δp), throttles, check / pilot-check, pressure-compensated flow control, relief,
//   reducing and sequence valves, and the pump (fixed flow source).
// - Cylinders and motors couple their chamber nets through their motion: extending at speed v
//   takes Q = A·v from the cap side and returns A_rod·v from the rod side. Speed follows the
//   force balance p_A·A_A − p_B·A_B − F_load with a stiff viscous coupling, which gives the
//   textbook results: v = Q/A, p = F/A, the relief valve opening at an end stop.
// - Each step is integrated with many small semi-implicit substeps (diagonal implicit), which is
//   stable for every circuit and converges to the steady values used in the course book.
//
// Port letters, valve cells and centres follow the H1 symbols (checked against the course book):
// 4/2 normal (right, spring) cell P-B, A-T; actuating the LEFT side selects the LEFT cell (P-A, B-T).
import { TYPES, portLabel } from './hydraulic-model.js?v=2a8029ae';

const BAR = 1e5,
  LPM = 1 / 60000, // m³/s per L/min
  BULK = 1.4e9, // Pa
  LINE_C = 5e-13, // m³/Pa per net (hose + fittings)
  K_OPEN = (10 * LPM) / Math.sqrt(1 * BAR), // open passage: 1 bar at 10 L/min
  DP_LAMINAR = 0.05 * BAR,
  G_RELIEF = 2e-9, // m³/s/Pa above setting (≈ 1 bar override at 12 L/min)
  G_DRIVE = 1e-9, // actuator coupling: ≈ 1.7 bar extra at 10 L/min
  PILOT_ON = 5 * BAR,
  PILOT_RATIO = 3, // pilot check: X area : seat area
  BAND = 2 * BAR, // regulating band of reducing / sequence valves
  DP_COMP = 5 * BAR, // compensated flow control: Δp needed to hold the set flow
  P_ATM = 1.013, // bar
  P_MAX = 700 * BAR,
  P_MIN = -0.9 * BAR,
  SUB_DT = 0.0005;

export const SIM_DEFAULTS = {
  checkCrack: { Without: 0.1, With: 1 }, // bar
  throttleFull: 2, // bar at 10 L/min, 100 % open
};

// Orifice flow a→b with a laminar region near zero (keeps the solver smooth).
function orifice(k, dp) {
  const a = Math.abs(dp);
  if (a < DP_LAMINAR) return [(k * dp) / Math.sqrt(DP_LAMINAR), k / Math.sqrt(DP_LAMINAR)];
  return [Math.sign(dp) * k * Math.sqrt(a), k / (2 * Math.sqrt(a))];
}
// One-way orifice: flows a→b only above the cracking pressure.
function oneWay(k, dp, crack) {
  return dp > crack ? orifice(k, dp - crack) : [0, 0];
}

const CELLS = {
  valve22: { L: [['P', 'A']], R: [] },
  valve32: { L: [['P', 'A']], R: [['A', 'T']] },
  valve42: {
    L: [
      ['P', 'A'],
      ['B', 'T'],
    ],
    R: [
      ['P', 'B'],
      ['A', 'T'],
    ],
  },
};
const CENTRES = {
  Closed: [],
  'Pump recirculation': [['P', 'T']],
  H: [
    ['P', 'A'],
    ['P', 'B'],
    ['P', 'T'],
    ['A', 'T'],
    ['B', 'T'],
  ],
  'Power lines exhausted': [
    ['A', 'T'],
    ['B', 'T'],
  ],
  'By-pass': [
    ['P', 'A'],
    ['P', 'B'],
  ],
};
export function valvePassages(c, cell) {
  if (c.type === 'valve43')
    return cell === 'C'
      ? CENTRES[c.centre] || []
      : cell === 'L'
        ? CELLS.valve42.L
        : CELLS.valve42.R;
  return CELLS[c.type][cell === 'L' ? 'L' : 'R'];
}
const isValve = (c) => c.type.startsWith('valve');
const HYD_BATCH1 = [
  'shutoff',
  'pilotClose',
  'pilotCloseSpring',
  'doubleCheck',
  'shuttle',
  'twoPressure',
  'nozzle',
  'orifice',
  'orificeAdjustable',
  'flowDivider',
  'reliefPilot',
  'reliefPilotY',
  'counterbalance',
  'reducing3',
  'doubleCushion',
  'throughRod',
  'semiRotary',
  'hose',
  'cooler',
  'heater',
  'flowMeter',
];
export const CYLINDERS = ['single', 'double', 'doubleCushion', 'throughRod'];
// Element id for a passage between two named ports of a part (flow sign: from → to).
export const passageId = (c, from, to) => c.id + ':' + from + '>' + to;
const area = (d) => (Math.PI * (d / 1000) ** 2) / 4;

export function initialHydraulicState(doc) {
  const s = { t: 0, p: {}, x: {}, v: {}, n: {}, angle: {}, cell: {}, running: false };
  for (const c of doc.components) {
    if (CYLINDERS.includes(c.type)) s.x[c.id] = 0;
    if (c.type === 'motor' || c.type === 'semiRotary') s.angle[c.id] = 0;
    if (isValve(c)) s.cell[c.id] = restCell(c, null);
  }
  return s;
}
// Cell a valve returns to when nothing actuates it.
function restCell(c, previous) {
  if (c.type === 'valve43') return c.leftSpring || c.rightSpring ? 'C' : (previous ?? 'C');
  if (c.rightSpring && !c.leftSpring) return 'R';
  if (c.leftSpring && !c.rightSpring) return 'L';
  return previous ?? 'R';
}

// Build nets (union-find over port keys) once per document.
function nets(doc) {
  const parent = new Map(),
    find = (k) => {
      while (parent.get(k) !== k) {
        parent.set(k, parent.get(parent.get(k)));
        k = parent.get(k);
      }
      return k;
    },
    join = (a, b) => parent.has(a) && parent.has(b) && parent.set(find(a), find(b));
  const wired = new Set();
  for (const c of doc.components)
    TYPES[c.type].ports.forEach((_, i) => parent.set(c.id + ':' + i, c.id + ':' + i));
  for (const w of doc.wires) {
    const a = w.a.join(':'),
      b = w.b.join(':');
    join(a, b);
    wired.add(a).add(b);
  }
  for (const c of doc.components)
    if (c.type === 'junction' || c.type === 'tubeNode')
      TYPES[c.type].ports.forEach((_, i) => join(c.id + ':0', c.id + ':' + i));
  const net = (c, i) => find(c.id + ':' + i);
  return { net, wired, ports: [...parent.keys()], find };
}

// One simulation step of dt seconds. inputs: { pressed: { 'id:left': true, 'id:right': true } }.
// Returns a NEW state with:
//   pressure { 'id:port': bar }, x { id: mm }, v { id: m/s }, n { id: rpm }, cell { id: 'L'|'C'|'R' },
//   flow { id: L/min through the part (sign: into its first port) }, warnings [Thai text]
export function stepHydraulic(doc, prev, dt, inputs = {}) {
  const s = {
    ...prev,
    p: { ...prev.p },
    x: { ...prev.x },
    v: { ...prev.v },
    n: { ...prev.n },
    angle: { ...prev.angle },
    cell: { ...prev.cell },
  };
  const pressed = inputs.pressed || {};
  const { net, wired, ports, find } = nets(doc);
  const byLetter = (c, letter) => TYPES[c.type].ports.findIndex((p) => p[2] === letter);
  const netOf = (c, letter) => net(c, byLetter(c, letter));
  const warnings = [];
  const warn = (t) => warnings.includes(t) || warnings.push(t);
  const name = (c) => c.label || TYPES[c.type].name;

  // Grounded nets: tanks and the T port of a compact power unit.
  const ground = new Set();
  for (const c of doc.components) {
    if (c.type === 'tank') ground.add(net(c, 0));
    if (c.type === 'powerUnit') ground.add(netOf(c, 'T'));
  }
  const allNets = [...new Set(ports.map(find))];
  for (const k of allNets) if (!(k in s.p)) s.p[k] = 0;
  for (const k of ground) s.p[k] = 0;

  const hasMotor = doc.components.some((c) => c.type === 'electricMotor');
  const run = !!inputs.running;

  // Valve cells from the actuators (manual, solenoid, hydraulic pilot) — decided once per step.
  for (const c of doc.components.filter(isValve)) {
    const acts = (side) => {
      const a = c[side + 'Act'];
      if (a === 'Hydraulic pilot')
        return (s.p[netOf(c, side === 'left' ? 'X' : 'Y')] || 0) >= PILOT_ON;
      if (a === 'None' || a === 'Detent') return false;
      return !!pressed[c.id + ':' + side];
    };
    const L = acts('left'),
      R = acts('right');
    s.cell[c.id] =
      L && !R ? 'L' : R && !L ? 'R' : L && R ? s.cell[c.id] : restCell(c, s.cell[c.id]);
  }

  // Elements: [netA, netB, fn(pA, pB) -> [Q a→b, dQ/dΔp]], plus fixed sources.
  const elems = [],
    sources = [],
    extraC = new Map();
  const el = (id, a, b, fn) => a !== b && elems.push({ id, a, b, fn });
  for (const c of doc.components) {
    const t = c.type;
    if (t === 'powerUnit') {
      const P = netOf(c, 'P'),
        T = netOf(c, 'T');
      if (run) sources.push({ id: c.id, to: P, from: T, q: c.flow * LPM });
      el(c.id + ':relief', P, T, (a, b) => [
        G_RELIEF * Math.max(0, a - b - c.pressure * BAR),
        G_RELIEF,
      ]);
    }
    if (t === 'pump' || t === 'pumpVariable') {
      const P = netOf(c, 'P'),
        T = netOf(c, 'T');
      if (!hasMotor) warn(`${name(c)} ไม่มีมอเตอร์ขับ · วางมอเตอร์ไฟฟ้า (Electric motor) คู่กับปั๊ม`);
      else if (!ground.has(T)) warn(`${name(c)} ดูดน้ำมันไม่ได้ · ต่อพอร์ต T ของปั๊มกับถัง (Tank)`);
      else if (run)
        sources.push({
          id: c.id,
          to: P,
          from: T,
          q: c.flow * LPM * (t === 'pumpVariable' ? c.ratio / 100 : 1),
        });
    }
    if (t === 'relief')
      el(c.id, netOf(c, 'P'), netOf(c, 'T'), (a, b) => [
        G_RELIEF * Math.max(0, a - b - c.pressure * BAR),
        G_RELIEF,
      ]);
    if (t === 'filter') el(c.id, netOf(c, 'A'), netOf(c, 'B'), (a, b) => orifice(K_OPEN, a - b));
    if (isValve(c))
      for (const [x, y] of valvePassages(c, s.cell[c.id])) {
        const i = byLetter(c, x),
          j = byLetter(c, y);
        if (i >= 0 && j >= 0)
          el(c.id + ':' + x + y, net(c, i), net(c, j), (a, b) => orifice(K_OPEN, a - b));
      }
    if (t === 'check') {
      const crack = SIM_DEFAULTS.checkCrack[c.spring] * BAR;
      el(c.id, netOf(c, 'A'), netOf(c, 'B'), (a, b) => oneWay(K_OPEN, a - b, crack));
    }
    if (t === 'pilotCheck') {
      const A = netOf(c, 'A'),
        B = netOf(c, 'B'),
        X = netOf(c, 'X');
      el(c.id, A, B, (a, b) => {
        // Free A→B; B→A only while the pilot pressure lifts the poppet off its seat.
        if (a - b > 0.1 * BAR) return oneWay(K_OPEN, a - b, 0.1 * BAR);
        return (s.p[X] || 0) * PILOT_RATIO > b ? orifice(K_OPEN, a - b) : [0, 0];
      });
    }
    if (t === 'throttle') {
      const k = (K_OPEN / Math.sqrt(SIM_DEFAULTS.throttleFull)) * (c.opening / 100);
      el(c.id, netOf(c, 'A'), netOf(c, 'B'), (a, b) => orifice(k, a - b));
    }
    if (t === 'oneWay') {
      // Throttled A→B (valve side → actuator side), free B→A through the check.
      const k = (K_OPEN / Math.sqrt(SIM_DEFAULTS.throttleFull)) * (c.opening / 100);
      el(c.id, netOf(c, 'A'), netOf(c, 'B'), (a, b) => {
        const [q, g] = orifice(k, a - b);
        if (a >= b) return [q, g];
        const [q2, g2] = oneWay(K_OPEN, b - a, 0.1 * BAR);
        return [q - q2, g + g2];
      });
    }
    if (t === 'flowControl') {
      // Pressure-compensated A→B: holds the set flow once Δp ≥ DP_COMP; reverse flow blocked.
      const qSet = c.flow * LPM;
      el(c.id, netOf(c, 'A'), netOf(c, 'B'), (a, b) => {
        const dp = a - b;
        if (dp <= 0) return [0, 0];
        if (dp < DP_COMP) {
          const q = qSet * Math.sqrt(dp / DP_COMP);
          return [q, qSet / (2 * Math.sqrt(dp * DP_COMP)) + 1e-14];
        }
        return [qSet, 1e-14];
      });
    }
    if (t === 'reducing') {
      const set = c.pressure * BAR;
      el(c.id, netOf(c, 'P'), netOf(c, 'A'), (a, b) => {
        if (b > a) return orifice(K_OPEN, a - b); // reverse flow back to supply
        const open = Math.min(1, Math.max(0, (set - b) / BAND));
        const [q, g] = orifice(K_OPEN * open, a - b);
        return [q, g + (K_OPEN * Math.sqrt(Math.max(a - b, DP_LAMINAR))) / BAND];
      });
    }
    if (t === 'sequence') {
      const set = c.pressure * BAR;
      el(c.id, netOf(c, 'P'), netOf(c, 'A'), (a, b) => {
        if (b > a) return orifice(K_OPEN, a - b);
        const open = Math.min(1, Math.max(0, (a - set) / BAND));
        return orifice(K_OPEN * open, a - b);
      });
    }
    // --- FluidSIM 5 batch H-1 ---
    const pass = (from, to, fn) => el(passageId(c, from, to), netOf(c, from), netOf(c, to), fn);
    if (['cooler', 'heater', 'flowMeter'].includes(t))
      el(c.id, netOf(c, 'A'), netOf(c, 'B'), (a, b) => orifice(K_OPEN, a - b));
    if (t === 'hose') {
      // Δp = r·Q² (r in bar·min²/L²) → Q = √(Δp / r).
      const k = LPM / Math.sqrt(c.resistance * BAR);
      el(c.id, netOf(c, 'A'), netOf(c, 'B'), (a, b) => orifice(k, a - b));
    }
    if (t === 'shutoff' && c.opening > 0)
      el(c.id, netOf(c, 'A'), netOf(c, 'B'), (a, b) => orifice((K_OPEN * c.opening) / 100, a - b));
    if (t === 'nozzle' || t === 'orifice' || t === 'orificeAdjustable') {
      const open = t === 'orificeAdjustable' ? c.opening / 100 : t === 'nozzle' ? 0.5 : 0.35,
        k = (K_OPEN / Math.sqrt(SIM_DEFAULTS.throttleFull)) * open;
      el(c.id, netOf(c, 'A'), netOf(c, 'B'), (a, b) => orifice(k, a - b));
    }
    if (t === 'pilotClose' || t === 'pilotCloseSpring') {
      // Free A→B above the cracking pressure, closed while X × area ratio beats the inlet.
      const crack = (t === 'pilotCloseSpring' ? 2 : 0.1) * BAR,
        X = netOf(c, 'X');
      el(c.id, netOf(c, 'A'), netOf(c, 'B'), (a, b) =>
        (s.p[X] || 0) * PILOT_RATIO > a ? [0, 0] : oneWay(K_OPEN, a - b, crack),
      );
    }
    if (t === 'doubleCheck') {
      // Two pilot-operated checks with crossed pilots (FluidSIM 5 p. 377): pressure in one
      // inlet lifts the other check, so the cylinder line it holds can flow back.
      for (const [inlet, outlet, other] of [
        ['A1', 'A2', 'B1'],
        ['B1', 'B2', 'A1'],
      ]) {
        const O = netOf(c, other);
        pass(inlet, outlet, (a, b) => {
          if (a - b > 0.1 * BAR) return oneWay(K_OPEN, a - b, 0.1 * BAR);
          return (s.p[O] || 0) * PILOT_RATIO > b ? orifice(K_OPEN, a - b) : [0, 0];
        });
      }
    }
    if (t === 'shuttle' || t === 'twoPressure') {
      // OR passes the higher, AND the lower inlet (and only with both); the ball (or spool)
      // joins that inlet to B both ways and closes the other one.
      const A1 = netOf(c, 'A1'),
        A2 = netOf(c, 'A2'),
        live = (k) => (s.p[k] || 0) > 0.5 * BAR;
      const side = () => {
        const p1 = s.p[A1] || 0,
          p2 = s.p[A2] || 0;
        if (t === 'shuttle') return p1 >= p2 ? 'A1' : 'A2';
        if (!live(A1) || !live(A2)) return null;
        return p1 <= p2 ? 'A1' : 'A2';
      };
      for (const inlet of ['A1', 'A2'])
        pass(inlet, 'B', (a, b) => (side() === inlet ? orifice(K_OPEN, a - b) : [0, 0]));
    }
    if (t === 'flowDivider') {
      // Two equal measuring orifices and a pressure compensator (FluidSIM 5 p. 393). Modelled
      // as a balance: the branch that carried more flow in the last step is throttled a little
      // more, until both branches carry the same flow.
      const qa = prev.flow?.[passageId(c, 'P', 'A')] || 0,
        qb = prev.flow?.[passageId(c, 'P', 'B')] || 0,
        sum = Math.abs(qa) + Math.abs(qb);
      s.divider = { ...(s.divider || {}) };
      let d = s.divider[c.id] || 0;
      if (sum > 0.05) d += 8 * dt * ((qa - qb) / sum);
      d = Math.max(-0.98, Math.min(0.98, d));
      s.divider[c.id] = d;
      const openA = 1 - Math.max(0, d),
        openB = 1 + Math.min(0, d);
      pass('P', 'A', (a, b) => orifice(K_OPEN * openA, a - b));
      pass('P', 'B', (a, b) => orifice(K_OPEN * openB, a - b));
    }
    if (t === 'reliefPilot' || t === 'reliefPilotY') {
      // Flatter characteristic than the direct relief valve (pilot stage + main stage).
      el(c.id, netOf(c, 'P'), netOf(c, 'T'), (a, b) => [
        5 * G_RELIEF * Math.max(0, a - b - c.pressure * BAR),
        5 * G_RELIEF,
      ]);
      if (t === 'reliefPilotY')
        pass('P', 'Y', (a, b) =>
          a - b > c.pressure * BAR ? [0.002 * G_RELIEF * (a - b), 0.002 * G_RELIEF] : [0, 0],
        );
    }
    if (t === 'counterbalance') {
      const X = netOf(c, 'X'),
        set = c.pressure * BAR;
      pass('P', 'T', (a, b) => {
        if (b > a) return oneWay(K_OPEN, b - a, 0.1 * BAR).map((v, i) => (i ? v : -v)); // check T→P
        const open = Math.min(1, Math.max(0, (a + c.ratio * (s.p[X] || 0) - set) / BAND));
        return orifice(K_OPEN * open, a - b);
      });
    }
    if (t === 'reducing3') {
      const set = c.pressure * BAR;
      pass('P', 'A', (a, b) => {
        if (b > a) return [0, 0];
        const open = Math.min(1, Math.max(0, (set - b) / BAND));
        const [q, g] = orifice(K_OPEN * open, a - b);
        return [q, g + (K_OPEN * Math.sqrt(Math.max(a - b, DP_LAMINAR))) / BAND];
      });
      // Relieving: A above the setting (plus half the band) exhausts to T.
      pass('A', 'T', (a, b) => {
        const open = Math.min(1, Math.max(0, (a - set - BAND / 2) / BAND));
        return orifice(K_OPEN * open, a - b);
      });
    }
    if (t === 'accumulator' || t === 'accumulator2') {
      // Gas-charged: stores oil above the pre-charge pressure (isothermal gas law).
      const P = net(c, 0),
        p0 = (c.precharge + P_ATM) * BAR, // absolute: the gas law does not hold for gauge pressure
        v0 = c.volume / 1000;
      // Several accumulators on one line add up (their compliances are in parallel).
      const before = extraC.get(P),
        own = (p) => {
          const abs = p + P_ATM * BAR;
          return abs > p0 ? (v0 * p0) / (abs * abs) : 0;
        };
      extraC.set(P, before ? (p) => before(p) + own(p) : own);
    }
  }

  // Actuators.
  const acts = [];
  for (const c of doc.components) {
    if (CYLINDERS.includes(c.type)) {
      const two = c.type !== 'single',
        ring = area(c.bore) - area(Math.min(c.rod, c.bore - 1)),
        AA = c.type === 'throughRod' ? ring : area(c.bore),
        AB = two ? ring : 0,
        stroke = c.stroke / 1000;
      acts.push({
        c,
        kind: 'cyl',
        A: netOf(c, 'A'),
        B: two ? netOf(c, 'B') : null,
        AA,
        AB,
        stroke,
        damp: (AA * AA) / G_DRIVE,
      });
    }
    if (c.type === 'motor' || c.type === 'semiRotary') {
      const D = c.displacement / 1e6; // m³/rev
      acts.push({
        c,
        kind: 'motor',
        A: netOf(c, 'A'),
        B: netOf(c, 'B'),
        D,
        damp: (D * D) / (2 * Math.PI * G_DRIVE),
      });
    }
  }
  const capacity = (k, p) => {
    let C = LINE_C;
    for (const a of acts)
      if (a.kind === 'cyl') {
        const x = s.x[a.c.id] / 1000;
        if (a.A === k) C += (a.AA * (x + 0.01)) / BULK;
        if (a.B === k) C += (a.AB * (a.stroke - x + 0.01)) / BULK;
      }
    const extra = extraC.get(k);
    return C + (extra ? extra(p) : 0);
  };

  // Integrate.
  const steps = Math.max(1, Math.ceil(dt / SUB_DT)),
    h = dt / steps;
  const flowAcc = {};
  const pOf = (k) => (ground.has(k) ? 0 : s.p[k]);
  for (let step = 0; step < steps; step++) {
    const q = new Map(),
      g = new Map();
    const add = (k, dq, dg) => {
      q.set(k, (q.get(k) || 0) + dq);
      g.set(k, (g.get(k) || 0) + dg);
    };
    for (const e of elems) {
      const [f, d] = e.fn(pOf(e.a), pOf(e.b));
      add(e.a, -f, d);
      add(e.b, f, d);
      flowAcc[e.id] = (flowAcc[e.id] || 0) + f * h;
    }
    for (const src of sources) {
      add(src.to, src.q, 0);
      add(src.from, -src.q, 0);
      flowAcc[src.id] = (flowAcc[src.id] || 0) + src.q * h;
    }
    for (const a of acts) {
      const c = a.c,
        pA = pOf(a.A),
        pB = a.B ? pOf(a.B) : 0;
      if (a.kind === 'cyl') {
        const x = s.x[c.id] / 1000;
        let force = pA * a.AA - pB * a.AB - c.load;
        if (c.type === 'single' && c.return === 'Spring') force -= 200 + (300 * x) / a.stroke;
        let damp = a.damp;
        if (c.cushion) {
          // Shock absorber (FluidSIM 5 p. 402): over the last `cushion` mm before an end stop the
          // leaving oil is throttled; this needs about 100 bar more to keep 0.1 m/s, so the pump
          // runs into its relief valve and the piston slows down.
          const zone = c.cushion / 1000,
            heading = force / a.damp;
          if ((heading > 0 && x > a.stroke - zone) || (heading < 0 && x < zone))
            damp += (100 * BAR * a.AA) / 0.1;
        }
        let v = force / damp;
        if ((x <= 0 && v < 0) || (x >= a.stroke && v > 0)) v = 0;
        s.v[c.id] = v;
        add(a.A, -a.AA * v, (a.AA * a.AA) / damp);
        if (a.B) add(a.B, a.AB * v, (a.AB * a.AB) / damp);
        s.x[c.id] = Math.min(a.stroke, Math.max(0, x + v * h)) * 1000;
      } else {
        const torque = ((pA - pB) * a.D) / (2 * Math.PI) - c.torque * Math.sign(pA - pB || 1);
        let w = torque / a.damp; // rev/s
        if (c.direction === 'One direction' && w < 0) w = 0;
        if (Math.abs(((pA - pB) * a.D) / (2 * Math.PI)) <= c.torque) w = 0;
        if (c.type === 'semiRotary') {
          // Stops at 0° and at the set rotation angle (FluidSIM 5 p. 405).
          const deg = s.angle[c.id];
          if ((deg <= 0 && w < 0) || (deg >= c.angle && w > 0)) w = 0;
          s.n[c.id] = w * 60;
          s.angle[c.id] = Math.min(c.angle, Math.max(0, deg + w * 360 * h));
        } else {
          s.n[c.id] = w * 60;
          s.angle[c.id] = (s.angle[c.id] + w * 360 * h) % 360;
        }
        const dq = a.D * w,
          dg = (a.D * a.D) / (2 * Math.PI * a.damp);
        add(a.A, -dq, dg);
        add(a.B, dq, dg);
      }
    }
    for (const k of allNets) {
      if (ground.has(k)) continue;
      const C = capacity(k, s.p[k]);
      s.p[k] = Math.min(
        P_MAX,
        Math.max(P_MIN, s.p[k] + (h * (q.get(k) || 0)) / (C + h * (g.get(k) || 0))),
      );
    }
  }
  s.t = prev.t + dt;

  // Outputs at the edges.
  s.pressure = {};
  for (const c of doc.components)
    TYPES[c.type].ports.forEach((_, i) => {
      const k = net(c, i);
      s.pressure[c.id + ':' + i] = Math.max(0, pOf(k)) / BAR;
    });
  s.flow = Object.fromEntries(Object.entries(flowAcc).map(([k, v]) => [k, v / dt / LPM]));
  s.netOf = (c, i) => net(c, i);

  // Student warnings.
  if (Object.values(s.p).some((p) => p >= P_MAX * 0.99))
    warn('แรงดันสูงเกิน 700 bar · วงจรไม่มีวาล์วนิรภัย (Pressure relief valve) ป้องกันปั๊ม');
  for (const c of doc.components) {
    if (
      !isValve(c) &&
      ![
        'check',
        'pilotCheck',
        'throttle',
        'oneWay',
        'flowControl',
        'reducing',
        'sequence',
        'filter',
        'single',
        'double',
        'motor',
        'relief',
        ...HYD_BATCH1,
      ].includes(c.type)
    )
      continue;
    TYPES[c.type].ports.forEach(([, , letter], i) => {
      if (['X', 'Y', 'L'].includes(letter) || wired.has(c.id + ':' + i)) return;
      if (isValve(c) && !valvePassages(c, s.cell[c.id]).flat().includes(letter)) return;
      if (s.pressure[c.id + ':' + i] > 1)
        warn(`พอร์ต ${letter} ของ ${name(c)} ไม่ได้ต่อท่อ · ของจริงน้ำมันจะพุ่งออก (แบบจำลองถือว่าอุดไว้)`);
    });
    if (isValve(c))
      for (const side of ['left', 'right'])
        if (
          c[side + 'Act'] === 'Hydraulic pilot' &&
          !wired.has(c.id + ':' + byLetter(c, side === 'left' ? 'X' : 'Y'))
        )
          warn(
            `${name(c)} ใช้สัญญาณนำด้าน${side === 'left' ? 'ซ้าย' : 'ขวา'} แต่ยังไม่ได้ต่อท่อนำ ${side === 'left' ? 'X' : 'Y'}`,
          );
  }
  s.warnings = warnings;
  return s;
}

// Run the simulation forward with a constant input for `seconds` (tests, previews).
export function simulate(doc, seconds, inputs = {}, state = initialHydraulicState(doc), dt = 0.02) {
  for (let t = 0; t < seconds - 1e-9; t += dt)
    state = stepHydraulic(doc, state, dt, { running: true, ...inputs });
  return state;
}
export { portLabel };
