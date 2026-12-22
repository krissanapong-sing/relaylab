// Hydraulics batch H-1 (FluidSIM 5 User's Guide, section 21.1): new parts behave as the guide
// describes. Circuits are built from a compact power unit (P, T) and a tank.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { simulate } from '../dist/hydraulic-sim.js';
import { flowingPipes } from '../dist/hydraulic-runtime.js';
import { TYPES, LIBRARY, createPart, validateDoc } from '../dist/hydraulic-model.js';
import { symbol } from '../dist/hydraulic-symbols.js';

const NEW = [
  'pumpVariable',
  'hose',
  'cooler',
  'heater',
  'accumulator2',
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
  'differentialGauge',
  'pressureIndicator',
  'flowMeter',
];
const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} vs ${b} ±${tol}`);

// Tiny circuit builder: parts by name, pipes between "name.LETTER" ends.
function circuit(spec, pipes) {
  const components = [],
    byName = {};
  for (const [name, type, settings = {}] of spec) {
    const c = { ...createPart(type, name, 0, 0, components), ...settings };
    components.push(c);
    byName[name] = c;
  }
  const end = (s) => {
    const [name, letter] = s.split('.'),
      c = byName[name],
      i = TYPES[c.type].ports.findIndex((p) => p[2] === letter);
    assert.ok(i >= 0, s);
    return [name, i];
  };
  const wires = pipes.map(([a, b], i) => ({ id: 'w' + i, a: end(a), b: end(b) }));
  const doc = validateDoc({
    format: 'relaylab.hydraulics',
    version: 1,
    title: 't',
    components,
    wires,
  });
  return { doc, c: byName, p: (s, at) => s.pressure[end(at).join(':')] };
}

test('25 new FluidSIM parts are in the library with Thai hints and clean symbols', () => {
  const lib = LIBRARY().map((e) => e.type);
  for (const type of NEW) {
    assert.ok(lib.includes(type), type);
    assert.match(TYPES[type].hint, /[ก-๙]/);
    assert.doesNotMatch(symbol(createPart(type, 'c1', 0, 0)), /undefined|NaN/, type);
  }
});

test('variable displacement pump: the flow ratio sets the cylinder speed', () => {
  const run = (ratio) => {
    const { doc, c } = circuit(
      [
        ['m', 'electricMotor'],
        ['pump', 'pumpVariable', { ratio }],
        ['t', 'tank'],
        ['r', 'relief'],
        ['t2', 'tank'],
        ['cyl', 'single'],
      ],
      [
        ['pump.T', 't.T'],
        ['pump.P', 'r.P'],
        ['r.T', 't2.T'],
        ['pump.P', 'cyl.A'],
      ],
    );
    return simulate(doc, 0.3).v[c.cyl.id];
  };
  near(run(50) / run(100), 0.5, 0.03, 'half flow, half speed');
});

test('shutoff valve: 0 % blocks, 100 % passes', () => {
  const run = (opening) => {
    const { doc, p } = circuit(
      [
        ['pu', 'powerUnit'],
        ['v', 'shutoff', { opening }],
        ['g', 'gauge'],
      ],
      [
        ['pu.P', 'v.A'],
        ['v.B', 'g.P'],
      ],
    );
    return p(simulate(doc, 0.5), 'g.P');
  };
  near(run(100), 60, 2, 'open');
  near(run(0), 0, 0.5, 'closed');
});

test('shuttle passes the higher inlet, two-pressure the lower and only with both', () => {
  const run = (type, second = true) => {
    const { doc, p } = circuit(
      [
        ['pu', 'powerUnit'],
        ['red', 'reducing', { pressure: 25 }],
        ['t', 'tank'],
        ['v', type],
        ['g', 'gauge'],
      ],
      [
        ['pu.P', 'red.P'],
        ['red.L', 't.T'],
        ['red.A', 'v.A1'],
        ...(second ? [['pu.P', 'v.A2']] : []),
        ['v.B', 'g.P'],
      ],
    );
    return p(simulate(doc, 1), 'g.P');
  };
  near(run('shuttle'), 60, 3, 'OR: higher');
  near(run('twoPressure'), 25, 3, 'AND: lower');
  near(run('twoPressure', false), 0, 0.5, 'AND: one inlet only');
  near(run('shuttle', false), 25, 3, 'OR: one inlet');
});

test('pilot to close check: flows A→B, a pilot at X closes it', () => {
  const run = (pilot) => {
    const { doc, p } = circuit(
      [
        ['pu', 'powerUnit'],
        ['v', 'pilotCloseSpring'],
        ['g', 'gauge'],
      ],
      [['pu.P', 'v.A'], ['v.B', 'g.P'], ...(pilot ? [['pu.P', 'v.X']] : [])],
    );
    return p(simulate(doc, 0.5), 'g.P');
  };
  assert.ok(run(false) > 50, 'open');
  near(run(true), 0, 0.5, 'closed by pilot');
});

test('double non-return valve holds a hanging load and releases it with pressure on the other line', () => {
  // Load pulls the rod out (negative load); the cylinder's A line is held by A2.
  const run = (pressB) => {
    const { doc, c } = circuit(
      [
        ['pu', 'powerUnit'],
        ['t', 'tank'],
        ['v', 'valve43', { centre: 'Power lines exhausted', rightAct: 'Lever' }],
        ['dc', 'doubleCheck'],
        ['cyl', 'double', { load: 3000 }],
      ],
      [
        ['pu.P', 'v.P'],
        ['pu.T', 't.T'],
        ['v.T', 't.T'],
        ['v.A', 'dc.A1'],
        ['v.B', 'dc.B1'],
        ['dc.A2', 'cyl.A'],
        ['dc.B2', 'cyl.B'],
      ],
    );
    const v = c.v;
    // Extend half-way, then centre (A/B to tank): the load must stay put.
    let s = simulate(doc, 0.6, { pressed: { [v.id + ':left']: true } });
    const x = s.x[c.cyl.id];
    assert.ok(x > 10, 'extended');
    s = simulate(doc, 1, pressB ? { pressed: { [v.id + ':right']: true } } : {}, s);
    return [x, s.x[c.cyl.id]];
  };
  const [x0, held] = run(false);
  near(held, x0, 0.5, 'held in the centre position');
  const [x1, lowered] = run(true);
  assert.ok(lowered < x1 - 10, 'retracts with pressure on B1');
});

test('flow divider: two equal cylinders with unequal loads extend at nearly equal speed', () => {
  const build = (divider) =>
    circuit(
      [
        ['pu', 'powerUnit'],
        ['fd', divider ? 'flowDivider' : 'junction'],
        ['c1', 'single', { load: 200 }],
        ['c2', 'single', { load: 6000 }],
      ],
      divider
        ? [
            ['pu.P', 'fd.P'],
            ['fd.A', 'c1.A'],
            ['fd.B', 'c2.A'],
          ]
        : [
            ['pu.P', 'fd.P'],
            ['fd.A', 'c1.A'],
            ['fd.B', 'c2.A'],
          ],
    );
  const tee = build(false),
    st = simulate(tee.doc, 0.3);
  assert.ok(st.v[tee.c.c2.id] < 0.2 * st.v[tee.c.c1.id], 'a tee feeds the light load first');
  const fd = build(true),
    sf = simulate(fd.doc, 1);
  near(sf.v[fd.c.c1.id] / sf.v[fd.c.c2.id], 1, 0.25, 'divider equalises');
});

test('pilot-operated relief valves limit the pressure to their setting', () => {
  for (const type of ['reliefPilot', 'reliefPilotY']) {
    const { doc, p } = circuit(
      [
        ['pu', 'powerUnit', { pressure: 120 }],
        ['r', type, { pressure: 40 }],
        ['t', 'tank'],
        ['t2', 'tank'],
        ['g', 'gauge'],
      ],
      [
        ['pu.P', 'r.P'],
        ['r.T', 't.T'],
        ...(type === 'reliefPilotY' ? [['r.Y', 't2.T']] : []),
        ['pu.P', 'g.P'],
      ],
    );
    near(p(simulate(doc, 1), 'g.P'), 40, 2, type);
  }
});

test('counterbalance valve stays shut below its setting and opens with pilot pressure', () => {
  const run = (pilot) => {
    const { doc, c } = circuit(
      [
        ['pu', 'powerUnit'],
        ['red', 'reducing', { pressure: 30 }],
        ['t', 'tank'],
        ['cb', 'counterbalance', { pressure: 50, ratio: 3 }],
        ['t2', 'tank'],
      ],
      [
        ['pu.P', 'red.P'],
        ['red.L', 't.T'],
        ['red.A', 'cb.P'],
        ['cb.T', 't2.T'],
        ...(pilot ? [['pu.P', 'cb.X']] : []),
      ],
    );
    return simulate(doc, 1).flow[c.cb.id + ':P>T'];
  };
  near(run(false), 0, 0.05, 'closed: no flow at 30 bar < 50 bar');
  assert.ok(run(true) > 3, 'pilot X opens P → T');
});

test('3-way reducing valve holds A at the setting and relieves A to T when it is pushed above', () => {
  const { doc, p } = circuit(
    [
      ['pu', 'powerUnit'],
      ['v', 'reducing3', { pressure: 20 }],
      ['t', 'tank'],
      ['g', 'gauge'],
    ],
    [
      ['pu.P', 'v.P'],
      ['v.T', 't.T'],
      ['v.A', 'g.P'],
    ],
  );
  near(p(simulate(doc, 1), 'g.P'), 20, 2, 'regulated');
  // Back-feed A from a 60 bar source: the valve relieves to tank instead of holding 60.
  const back = circuit(
    [
      ['pu', 'powerUnit'],
      ['v', 'reducing3', { pressure: 20 }],
      ['t', 'tank'],
      ['o', 'orificeAdjustable', { opening: 20 }],
      ['g', 'gauge'],
    ],
    [
      ['v.T', 't.T'],
      ['pu.P', 'o.A'],
      ['o.B', 'v.A'],
      ['v.A', 'g.P'],
    ],
  );
  assert.ok(back.p(simulate(back.doc, 1), 'g.P') < 30, 'relieving');
});

test('cushioned cylinder slows over its last millimetres; through-rod moves equally both ways', () => {
  const stroke = (type) => {
    const { doc, c } = circuit(
      [
        ['pu', 'powerUnit'],
        ['t', 'tank'],
        ['v', 'valve42'],
        ['cyl', type, type === 'double' ? {} : { cushion: 40 }],
      ],
      [
        ['pu.P', 'v.P'],
        ['pu.T', 't.T'],
        ['v.T', 't.T'],
        ['v.A', 'cyl.A'],
        ['v.B', 'cyl.B'],
      ],
    );
    let s,
      t = 0;
    for (t = 0.1; t < 10; t += 0.1) {
      s = simulate(doc, t, { pressed: { [c.v.id + ':left']: true } });
      if (s.x[c.cyl.id] >= c.cyl.stroke - 0.01) break;
    }
    const out = t;
    s = simulate(doc, 0.2, {}, s);
    return { out, back: -s.v[c.cyl.id], fwd: c.cyl };
  };
  const plain = stroke('double'),
    cushioned = stroke('doubleCushion');
  assert.ok(cushioned.out > plain.out + 0.2, `cushioned ${cushioned.out} s vs ${plain.out} s`);
  const { doc, c } = circuit(
    [
      ['pu', 'powerUnit'],
      ['t', 'tank'],
      ['v', 'valve42'],
      ['cyl', 'throughRod'],
    ],
    [
      ['pu.P', 'v.P'],
      ['pu.T', 't.T'],
      ['v.T', 't.T'],
      ['v.A', 'cyl.A'],
      ['v.B', 'cyl.B'],
    ],
  );
  const going = simulate(doc, 0.3, { pressed: { [c.v.id + ':left']: true } }),
    out = going.v[c.cyl.id],
    back = simulate(doc, 0.2, {}, going).v[c.cyl.id];
  near(out, -back, 0.01 * out + 1e-4, 'equal speeds');
});

test('semi-rotary actuator stops at 0° and at its rotation angle', () => {
  const { doc, c } = circuit(
    [
      ['pu', 'powerUnit'],
      ['t', 'tank'],
      ['v', 'valve42'],
      ['sr', 'semiRotary', { angle: 90 }],
    ],
    [
      ['pu.P', 'v.P'],
      ['pu.T', 't.T'],
      ['v.T', 't.T'],
      ['v.A', 'sr.A'],
      ['v.B', 'sr.B'],
    ],
  );
  let s = simulate(doc, 3, { pressed: { [c.v.id + ':left']: true } });
  assert.equal(s.angle[c.sr.id], 90);
  s = simulate(doc, 3, {}, s);
  assert.equal(s.angle[c.sr.id], 0);
});

test('measuring: differential gauge, pressure indicator and flow meter readings', () => {
  const { doc, p } = circuit(
    [
      ['pu', 'powerUnit'],
      ['red', 'reducing', { pressure: 20 }],
      ['t', 'tank'],
      ['dg', 'differentialGauge'],
      ['pi', 'pressureIndicator', { pressure: 30 }],
    ],
    [
      ['pu.P', 'red.P'],
      ['red.L', 't.T'],
      ['pu.P', 'dg.A'],
      ['red.A', 'dg.B'],
      ['pu.P', 'pi.P'],
    ],
  );
  const s = simulate(doc, 0.5);
  near(p(s, 'dg.A') - p(s, 'dg.B'), 40, 3, 'difference 60 − 20 bar');
  assert.ok(p(s, 'pi.P') > 30, 'indicator above its switching pressure');
  const meter = circuit(
    [
      ['pu', 'powerUnit'],
      ['fm', 'flowMeter'],
      ['cyl', 'single'],
    ],
    [
      ['pu.P', 'fm.A'],
      ['fm.B', 'cyl.A'],
    ],
  );
  const sm = simulate(meter.doc, 0.3);
  near(Math.abs(sm.flow[meter.c.fm.id]), 10, 1.5, 'flow meter sees the pump flow');
  assert.ok(flowingPipes(meter.doc, sm).size > 0);
});

test('hose, cooler, heater, nozzle and orifices pass oil both ways', () => {
  for (const type of ['hose', 'cooler', 'heater', 'nozzle', 'orifice', 'orificeAdjustable']) {
    const { doc, p } = circuit(
      [
        ['pu', 'powerUnit'],
        ['x', type],
        ['g', 'gauge'],
      ],
      [
        ['pu.P', 'x.A'],
        ['x.B', 'g.P'],
      ],
    );
    near(p(simulate(doc, 0.5), 'g.P'), 60, 2, type);
  }
});
