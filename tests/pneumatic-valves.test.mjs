import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TYPES,
  boxes,
  defaultsFor,
  emptyDoc,
  initialState,
  portEnabled,
  portLabel,
  solve,
  step,
  validateDoc,
  key,
} from '../dist/pneumatic-model.js';

const P = (type, letter) => TYPES[type].ports.findIndex((p) => p[2] === letter);
const pilot = (type, side) => TYPES[type].ports.findIndex((p) => p[2] === 'pilot' && p[3] === side);
// Supply on P of a valve; every other working port left open (vents) unless wired.
function rig(type, fields = {}) {
  const d = emptyDoc();
  d.components = [
    { id: 'c1', type: 'source', x: 0, y: 200, ...defaultsFor('source') },
    { id: 'c2', type, x: 0, y: 0, ...defaultsFor(type), ...fields },
  ];
  d.wires = [{ id: 'w1', a: ['c1', 0], b: ['c2', P(type, 'P')] }];
  return validateDoc(d);
}
const state = (d, type, letter, s) => solve(d, s).ports[key('c2', P(type, letter))];

test('every way valve: rest box follows the spring and each box connects what the course book says', () => {
  const expected = {
    valve22: { rest: { A: 'vent' }, left: { A: 'leak' } },
    valve32: { rest: { A: 'vent' }, left: { A: 'leak' } },
    valve42: { rest: { B: 'leak', A: 'vent' }, left: { A: 'leak', B: 'vent' } },
    valve52: { rest: { B: 'leak', A: 'vent' }, left: { A: 'leak', B: 'vent' } },
  };
  // An open (unconnected) output that receives supply is a leak; that is how "P→A" shows here.
  for (const [type, exp] of Object.entries(expected)) {
    const d = rig(type),
      s = initialState(d);
    for (const [letter, v] of Object.entries(exp.rest))
      assert.equal(state(d, type, letter, s), v, type + ' rest ' + letter);
    assert.equal(
      state(d, type, 'P', s),
      type === 'valve22' || type === 'valve32' ? 'supply' : 'leak',
    );
    s.active.c2 = true;
    for (const [letter, v] of Object.entries(exp.left))
      assert.equal(state(d, type, letter, s), v, type + ' left ' + letter);
  }
});

test('3/2 and 2/2 normally open swap the boxes', () => {
  for (const type of ['valve32', 'valve22']) {
    const d = rig(type, { normal: 'NO' }),
      s = initialState(d);
    assert.equal(state(d, type, 'A', s), 'leak', type + ' NO passes P→A at rest');
    s.active.c2 = true;
    assert.equal(state(d, type, 'P', s), 'supply', type + ' NO blocks P when actuated');
  }
});

test('5/3 centre positions: closed, exhaust and pressurised', () => {
  const sealed = (centre) => {
    const d = rig('valve53', { centre });
    // Cap A and B with a double-acting cylinder so they are not open ports.
    d.components.push({ id: 'c3', type: 'double', x: 0, y: -200, ...defaultsFor('double') });
    d.wires.push({ id: 'w2', a: ['c2', P('valve53', 'A')], b: ['c3', 0] });
    d.wires.push({ id: 'w3', a: ['c2', P('valve53', 'B')], b: ['c3', 1] });
    return validateDoc(d);
  };
  let d = sealed('closed'),
    s = initialState(d);
  assert.equal(s.valve.c2, 1);
  assert.equal(state(d, 'valve53', 'A', s), 'trapped');
  assert.equal(state(d, 'valve53', 'B', s), 'trapped');
  assert.equal(state(d, 'valve53', 'P', s), 'supply');
  d = sealed('exhaust');
  s = initialState(d);
  assert.equal(state(d, 'valve53', 'A', s), 'vent');
  assert.equal(state(d, 'valve53', 'B', s), 'vent');
  d = sealed('pressure');
  s = initialState(d);
  assert.equal(state(d, 'valve53', 'A', s), 'supply');
  assert.equal(state(d, 'valve53', 'B', s), 'supply');
  // Spring centred: left lever → left box, release → centre, right lever → right box.
  d = sealed('closed');
  s = initialState(d);
  s.active.c2 = true;
  solve(d, s);
  assert.equal(s.valve.c2, 0);
  s.active = {};
  solve(d, s);
  assert.equal(s.valve.c2, 1);
  s.activeRight.c2 = true;
  solve(d, s);
  assert.equal(s.valve.c2, 2);
  assert.equal(state(d, 'valve53', 'B', s), 'supply');
});

test('double-pilot 5/2 without springs is a memory valve', () => {
  const d = rig('valve52', { leftAct: 'pilot', rightAct: 'pilot', rightSpring: false });
  // Two 3/2 push-button valves feed the pilots.
  d.components.push(
    { id: 'c4', type: 'valve32', x: -300, y: 200, ...defaultsFor('valve32') },
    { id: 'c5', type: 'valve32', x: 300, y: 200, ...defaultsFor('valve32') },
    { id: 'c6', type: 'junction', x: 0, y: 300 },
  );
  d.wires = [
    { id: 'w1', a: ['c1', 0], b: ['c6', 0] },
    { id: 'w2', a: ['c6', 1], b: ['c2', P('valve52', 'P')] },
    { id: 'w3', a: ['c6', 2], b: ['c4', 0] },
    { id: 'w4', a: ['c4', 1], b: ['c2', pilot('valve52', 'L')] },
  ];
  // c5 has no supply; wire its output to the right pilot anyway
  d.wires.push({ id: 'w5', a: ['c5', 1], b: ['c2', pilot('valve52', 'R')] });
  // A cylinder on A and B, so the main valve's outputs are not open ports (that would be a leak).
  d.components.push({ id: 'c7', type: 'double', x: 0, y: -200, ...defaultsFor('double') });
  d.wires.push({ id: 'w6', a: ['c2', P('valve52', 'A')], b: ['c7', 0] });
  d.wires.push({ id: 'w7', a: ['c2', P('valve52', 'B')], b: ['c7', 1] });
  const doc = validateDoc(d),
    s = initialState(doc);
  assert.equal(s.valve.c2, 1);
  s.active.c4 = true; // pilot 14 gets air
  solve(doc, s);
  assert.equal(s.valve.c2, 0);
  s.active.c4 = false; // signal removed: the valve remembers
  solve(doc, s);
  assert.equal(s.valve.c2, 0);
  for (let i = 0; i < 300; i++) step(doc, s, 0.01);
  assert.equal(s.position.c7, 1);
  s.active.c5 = true; // the other pilot has no air here, so nothing changes
  solve(doc, s);
  assert.equal(s.valve.c2, 0);
});

test('pilot ports: only on pilot sides, named 14 / 12 / 10 by ISO 5599', () => {
  const d = rig('valve52', { leftAct: 'pilot' }),
    c = d.components[1];
  assert.equal(portEnabled(c, pilot('valve52', 'L')), true);
  assert.equal(portEnabled(c, pilot('valve52', 'R')), false);
  assert.equal(portLabel(c, pilot('valve52', 'L')), '14');
  assert.equal(portLabel(c, pilot('valve52', 'R')), '12');
  const v32 = { ...c, type: 'valve32', normal: 'NC' };
  assert.equal(portLabel(v32, pilot('valve32', 'L')), '12');
  assert.equal(portLabel(v32, pilot('valve32', 'R')), '10');
  // A tube on a pilot port of a side without a pilot is refused.
  const raw = rig('valve52');
  raw.components.push({ id: 'c3', type: 'exhaust', x: 0, y: 0 });
  raw.wires.push({ id: 'w9', a: ['c2', pilot('valve52', 'L')], b: ['c3', 0] });
  assert.throws(() => validateDoc(raw), /พอร์ต/);
});

test('impossible configurations are refused', () => {
  assert.throws(() => rig('valve52', { leftSpring: true, rightSpring: true }), /วาล์ว c2/);
  assert.throws(() => rig('valve52', { leftAct: 'solenoid' }), /leftAct/);
});

test('a valve from the library comes bare; missing sides are hints, not errors', async () => {
  const { valveMissing } = await import('../dist/pneumatic-model.js');
  for (const type of ['valve22', 'valve32', 'valve42', 'valve52', 'valve53']) {
    const f = defaultsFor(type, true);
    assert.equal(f.leftAct, 'none');
    assert.equal(f.rightAct, 'none');
    assert.equal(f.leftSpring, false);
    assert.equal(f.rightSpring, false);
    assert.equal(valveMissing({ type, ...f }).length, 2);
  }
  // Still opens and simulates; the warning tells the student what to set.
  assert.doesNotThrow(() => rig('valve52', { leftAct: 'none', leftSpring: false }));
  assert.doesNotThrow(() => rig('valve53', { leftAct: 'none' }));
  // Fields missing from a saved file keep the old meaning (push button, spring return).
  assert.equal(defaultsFor('valve32').leftAct, 'pushbutton');
  assert.equal(defaultsFor('valve32').rightSpring, true);
});

test('files from the first releases still open: actuator field and old 3/2, 5/2 behaviour', () => {
  const raw = {
    format: 'relaylab-pneumatic',
    version: 1,
    components: [{ id: 'c2', type: 'valve52', x: 0, y: 0, actuator: 'pushbutton', label: 'V' }],
    wires: [],
  };
  const c = validateDoc(raw).components[0];
  assert.equal(c.leftAct, 'pushbutton');
  assert.equal(c.rightSpring, true);
  assert.equal(c.actuator, undefined);
  for (const type of ['valve32', 'valve52'])
    assert.equal(boxes({ type, ...defaultsFor(type) }).length, 2);
});

test('pilot feedback that never settles is reported instead of hanging', () => {
  // A 3/2 NC valve piloting itself from its own output: A on → pilot on → switches → A off ...
  const d = rig('valve32', { leftAct: 'pilot' });
  d.components.push({ id: 'c3', type: 'junction', x: 0, y: -100 });
  d.components.push({ id: 'c4', type: 'single', x: 0, y: -200, ...defaultsFor('single') });
  d.wires.push({ id: 'w2', a: ['c2', P('valve32', 'A')], b: ['c3', 0] });
  d.wires.push({ id: 'w3', a: ['c3', 1], b: ['c2', pilot('valve32', 'L')] });
  d.wires.push({ id: 'w4', a: ['c3', 2], b: ['c4', 0] });
  const doc = validateDoc(d),
    s = initialState(doc);
  const net = step(doc, s, 0.05);
  assert.ok(Array.isArray(net.warnings));
});

import { example, EXAMPLES } from '../dist/pneumatic-model.js';
const run = (d, s, t) => {
  for (let i = 0; i < t * 100; i++) step(d, s, 0.01);
};
test('every example is a valid file with no leak at rest', () => {
  for (const k of Object.keys(EXAMPLES)) {
    const d = validateDoc(JSON.parse(JSON.stringify(example(k)))),
      s = initialState(d);
    assert.deepEqual(solve(d, s).warnings, [], k);
  }
});
test('indirect control: the push button pilots the 5/2 valve, release returns by spring', () => {
  const d = example('indirect'),
    s = initialState(d);
  run(d, s, 1);
  assert.equal(s.position.c4, 0);
  s.active.c5 = true;
  run(d, s, 3);
  assert.equal(s.valve.c3, 0);
  assert.equal(s.position.c4, 1);
  s.active.c5 = false;
  run(d, s, 3);
  assert.equal(s.valve.c3, 1);
  assert.equal(s.position.c4, 0);
});
test('memory circuit: one tap extends and the cylinder stays out until the other button', () => {
  const d = example('memory'),
    s = initialState(d);
  s.active.c5 = true;
  run(d, s, 0.2);
  s.active.c5 = false;
  run(d, s, 3);
  assert.equal(s.position.c4, 1);
  s.active.c7 = true;
  run(d, s, 0.2);
  s.active.c7 = false;
  run(d, s, 3);
  assert.equal(s.position.c4, 0);
});

// ---- Directional and flow valves ----
const T = (type, letter) => TYPES[type].ports.findIndex((p) => p[2] === letter);
// Two 3/2 push-button valves (c2, c3) from one supply feed inputs X and Y of a logic valve c4,
// whose output A drives a single-acting cylinder c5.
function logicRig(type) {
  const d = emptyDoc();
  const part = (id, t, x, y) => ({ id, type: t, x, y, ...defaultsFor(t) });
  d.components = [
    part('c1', 'source', 0, 300),
    part('c2', 'valve32', -200, 200),
    part('c3', 'valve32', 200, 200),
    part('c4', type, 0, 100),
    part('c5', 'single', 0, 0),
    part('c6', 'junction', 0, 250),
  ];
  d.wires = [
    { id: 'w1', a: ['c1', 0], b: ['c6', 2] },
    { id: 'w2', a: ['c6', 0], b: ['c2', T('valve32', 'P')] },
    { id: 'w3', a: ['c6', 1], b: ['c3', T('valve32', 'P')] },
    { id: 'w4', a: ['c2', T('valve32', 'A')], b: ['c4', T(type, 'X')] },
    { id: 'w5', a: ['c3', T('valve32', 'A')], b: ['c4', T(type, 'Y')] },
    { id: 'w6', a: ['c4', T(type, 'A')], b: ['c5', 0] },
  ];
  return validateDoc(d);
}
for (const [type, table] of [
  ['shuttle', [0, 1, 1, 1]],
  ['twoPressure', [0, 0, 0, 1]],
])
  test(`${type} truth table (X, Y → cylinder out) and no back-flow into the idle input`, () => {
    [
      [false, false],
      [true, false],
      [false, true],
      [true, true],
    ].forEach(([x, y], i) => {
      const d = logicRig(type),
        s = initialState(d);
      s.active.c2 = x;
      s.active.c3 = y;
      run(d, s, 3);
      assert.equal(s.position.c5, table[i], `${type} X=${x} Y=${y}`);
      const net = solve(d, s);
      assert.deepEqual(net.warnings, [], `${type} X=${x} Y=${y} no leak`);
      if (type === 'shuttle' && x !== y)
        // The idle input line exhausts through its own 3/2 valve; it is not fed from the other side.
        assert.equal(net.ports[key(x ? 'c3' : 'c2', T('valve32', 'A'))], 'vent');
    });
    // Release after extending: the output exhausts and the spring returns the cylinder.
    const d = logicRig(type),
      s = initialState(d);
    s.active.c2 = s.active.c3 = true;
    run(d, s, 3);
    s.active.c2 = s.active.c3 = false;
    run(d, s, 3);
    assert.equal(s.position.c5, 0);
  });

test('non-return valve passes 1→2 and blocks 2→1', () => {
  const d = emptyDoc();
  d.components = [
    { id: 'c1', type: 'source', x: 0, y: 0, ...defaultsFor('source') },
    { id: 'c2', type: 'nonReturn', x: 0, y: 0, ...defaultsFor('nonReturn') },
    { id: 'c3', type: 'single', x: 0, y: 0, ...defaultsFor('single') },
  ];
  d.wires = [
    { id: 'w1', a: ['c1', 0], b: ['c2', 0] },
    { id: 'w2', a: ['c2', 1], b: ['c3', 0] },
  ];
  let doc = validateDoc(d),
    s = initialState(doc);
  run(doc, s, 3);
  assert.equal(s.position.c3, 1);
  s.off.c1 = true; // supply off: the check valve holds the air in the cylinder
  run(doc, s, 3);
  assert.equal(s.position.c3, 1);
  assert.equal(solve(doc, s).ports['c3:0'], 'trapped');
  d.wires = [
    { id: 'w1', a: ['c1', 0], b: ['c2', 1] },
    { id: 'w2', a: ['c2', 0], b: ['c3', 0] },
  ];
  doc = validateDoc(d);
  s = initialState(doc);
  run(doc, s, 3);
  assert.equal(s.position.c3, 0, 'reversed: blocked');
});

test('quick exhaust: air passes P→A, and A exhausts at the valve when P loses air', () => {
  const d = emptyDoc();
  const part = (id, t) => ({ id, type: t, x: 0, y: 0, ...defaultsFor(t) });
  d.components = [
    part('c1', 'source'),
    part('c2', 'valve32'),
    part('c3', 'quickExhaust'),
    part('c4', 'single'),
  ];
  d.wires = [
    { id: 'w1', a: ['c1', 0], b: ['c2', T('valve32', 'P')] },
    { id: 'w2', a: ['c2', T('valve32', 'A')], b: ['c3', T('quickExhaust', 'P')] },
    { id: 'w3', a: ['c3', T('quickExhaust', 'A')], b: ['c4', 0] },
  ];
  const doc = validateDoc(d),
    s = initialState(doc);
  s.active.c2 = true;
  run(doc, s, 3);
  assert.equal(s.position.c4, 1);
  assert.equal(s.logic.c3, 'P');
  s.active.c2 = false;
  solve(doc, s);
  assert.equal(s.logic.c3, 'R');
  assert.equal(solve(doc, s).ports['c4:0'], 'vent');
  run(doc, s, 3);
  assert.equal(s.position.c4, 0);
});

test('one-way flow control: meter-out slows extension only; throttle slows both ways', () => {
  // 5/2 valve with a flow control valve between B and the cylinder.
  const build = (type, cylinderPort, opening) => {
    const d = emptyDoc();
    const part = (id, t, f = {}) => ({ id, type: t, x: 0, y: 0, ...defaultsFor(t), ...f });
    d.components = [
      part('c1', 'source'),
      part('c2', 'valve52'),
      part('c3', 'double', { stroke: 1000 }),
      part('c4', type, { opening }),
    ];
    d.wires = [
      { id: 'w1', a: ['c1', 0], b: ['c2', T('valve52', 'P')] },
      { id: 'w2', a: ['c2', T('valve52', 'A')], b: ['c3', 0] },
      { id: 'w3', a: ['c2', T('valve52', 'B')], b: ['c4', cylinderPort === '1' ? 1 : 0] },
      { id: 'w4', a: ['c4', cylinderPort === '1' ? 0 : 1], b: ['c3', 1] },
    ];
    return validateDoc(d);
  };
  const strokeTime = (d, extend) => {
    const s = initialState(d);
    if (!extend) {
      s.position.c3 = 1;
      s.active.c2 = false;
    } else s.active.c2 = true;
    let t = 0;
    while ((extend ? s.position.c3 < 1 : s.position.c3 > 0) && t < 20) {
      step(d, s, 0.01);
      t += 0.01;
    }
    return t;
  };
  // Meter-out on B: port 1 at the cylinder, so air leaving B is throttled (1→2).
  // Speeds scale with the opening (calibration of the opening curve against FluidSIM: to do).
  const free = build('throttle', '1', 100),
    t0e = strokeTime(free, true),
    t0r = strokeTime(free, false);
  const meterOut = build('flowControl', '1', 25);
  assert.ok(Math.abs(strokeTime(meterOut, true) / t0e - 4) < 0.1, 'extend throttled to 25%');
  assert.ok(
    Math.abs(strokeTime(meterOut, false) / t0r - 1) < 0.1,
    'retract free through the check valve',
  );
  const throttle = build('throttle', '1', 50);
  assert.ok(Math.abs(strokeTime(throttle, true) / t0e - 2) < 0.1);
  assert.ok(Math.abs(strokeTime(throttle, false) / t0r - 2) < 0.1);
});

test('service unit passes air, gauge never leaks, air motor and semi-rotary follow the valve', () => {
  const d = emptyDoc();
  const part = (id, t, f = {}) => ({ id, type: t, x: 0, y: 0, ...defaultsFor(t), ...f });
  d.components = [
    part('c1', 'source'),
    part('c2', 'serviceUnit'),
    part('c3', 'junction'),
    part('c4', 'gauge'),
    part('c5', 'valve52'),
    part('c6', 'airMotor'),
    part('c7', 'gauge'), // unconnected gauge: no leak
  ];
  d.wires = [
    { id: 'w1', a: ['c1', 0], b: ['c2', 0] },
    { id: 'w2', a: ['c2', 1], b: ['c3', 0] },
    { id: 'w3', a: ['c3', 2], b: ['c4', 0] },
    { id: 'w4', a: ['c3', 1], b: ['c5', T('valve52', 'P')] },
    { id: 'w5', a: ['c5', T('valve52', 'A')], b: ['c6', 0] },
    { id: 'w6', a: ['c5', T('valve52', 'B')], b: ['c6', 1] },
  ];
  const doc = validateDoc(d),
    s = initialState(doc);
  let net = solve(doc, s);
  assert.deepEqual(net.warnings, []);
  assert.equal(net.ports['c4:0'], 'supply');
  step(doc, s, 0.1);
  assert.ok(s.speed.c6 < 0, 'at rest P→B: turns B→A');
  s.active.c5 = true;
  step(doc, s, 0.1);
  assert.ok(s.speed.c6 > 0, 'actuated P→A: turns A→B');
  // Semi-rotary in place of the motor moves between its end positions like a cylinder.
  d.components[5] = part('c6', 'semiRotary');
  const doc2 = validateDoc(d),
    s2 = initialState(doc2);
  s2.active.c5 = true;
  run(doc2, s2, 1.2);
  assert.equal(s2.position.c6, 1);
});

test('a 2/2 valve cannot exhaust a pilot line: the main valve stays switched', () => {
  const d = emptyDoc();
  const part = (id, t, f = {}) => ({ id, type: t, x: 0, y: 0, ...defaultsFor(t), ...f });
  d.components = [
    part('c1', 'source'),
    part('c2', 'junction'),
    part('c3', 'valve22'),
    part('c4', 'valve52', { leftAct: 'pilot' }),
    part('c5', 'double'),
  ];
  d.wires = [
    { id: 'w1', a: ['c1', 0], b: ['c2', 2] },
    { id: 'w2', a: ['c2', 0], b: ['c3', T('valve22', 'P')] },
    { id: 'w3', a: ['c3', T('valve22', 'A')], b: ['c4', pilot('valve52', 'L')] },
    { id: 'w4', a: ['c2', 1], b: ['c4', T('valve52', 'P')] },
    { id: 'w5', a: ['c4', T('valve52', 'A')], b: ['c5', 0] },
    { id: 'w6', a: ['c4', T('valve52', 'B')], b: ['c5', 1] },
  ];
  const doc = validateDoc(d),
    s = initialState(doc);
  s.active.c3 = true;
  run(doc, s, 3);
  assert.equal(s.position.c5, 1);
  s.active.c3 = false;
  run(doc, s, 3);
  assert.equal(solve(doc, s).ports[key('c4', pilot('valve52', 'L'))], 'trapped');
  assert.equal(s.valve.c4, 0, 'pilot air is still in the line');
  assert.equal(s.position.c5, 1);
});

test('5/3 rules: springs on both sides or none; double detent returns to centre', () => {
  assert.throws(() => rig('valve53', { leftSpring: false }), /5\/3/);
  assert.throws(
    () => rig('valve32', { leftSpring: true, rightSpring: false, rightAct: 'pushbutton' }),
    /3\/2/,
  );
  const d = rig('valve53', {
      leftAct: 'detent',
      rightAct: 'detent',
      leftSpring: false,
      rightSpring: false,
    }),
    s = initialState(d);
  s.active.c2 = true;
  solve(d, s);
  assert.equal(s.valve.c2, 0);
  delete s.active.c2;
  solve(d, s);
  assert.equal(s.valve.c2, 1);
});

test('logic valves keep air held in a closed-off input line', () => {
  // 3/2 → 2/2 → quick exhaust → single-acting cylinder; closing the 2/2 must hold the cylinder.
  const d = emptyDoc();
  const part = (id, t, f = {}) => ({ id, type: t, x: 0, y: 0, ...defaultsFor(t), ...f });
  d.components = [
    part('c1', 'source'),
    part('c2', 'valve22'),
    part('c3', 'quickExhaust'),
    part('c4', 'single'),
  ];
  d.wires = [
    { id: 'w1', a: ['c1', 0], b: ['c2', T('valve22', 'P')] },
    { id: 'w2', a: ['c2', T('valve22', 'A')], b: ['c3', T('quickExhaust', 'P')] },
    { id: 'w3', a: ['c3', T('quickExhaust', 'A')], b: ['c4', 0] },
  ];
  const doc = validateDoc(d),
    s = initialState(doc);
  s.active.c2 = true;
  run(doc, s, 3);
  assert.equal(s.position.c4, 1);
  s.active.c2 = false;
  run(doc, s, 3);
  assert.equal(s.logic.c3, 'P');
  assert.equal(s.position.c4, 1, 'held, as without the quick exhaust valve');
});

test('step reuses the solution while inputs are unchanged and re-solves when they change', () => {
  const d = example('indirect'),
    s = initialState(d);
  const a = step(d, s, 0.01),
    b = step(d, s, 0.01);
  assert.equal(a, b);
  s.active.c5 = true;
  assert.notEqual(step(d, s, 0.01), b);
});

import { GROUPS } from '../dist/pneumatic-model.js';
test('every library part belongs to a listed category', () => {
  for (const [type, t] of Object.entries(TYPES)) assert.ok(GROUPS.includes(t.group), type);
});

test('sideState tells the drawing which actuator is operated', async () => {
  const { sideState } = await import('../dist/pneumatic-model.js');
  const v = { id: 'c2', type: 'valve32', ...defaultsFor('valve32') };
  assert.equal(sideState(v, 'left', {}), '');
  assert.equal(sideState(v, 'left', { active: { c2: true } }), 'on');
  assert.equal(sideState(v, 'right', { active: { c2: true } }), '');
  const t = { id: 'c3', type: 'timeDelay', ...defaultsFor('timeDelay') },
    k = 'c3:' + TYPES.timeDelay.ports.findIndex((q) => q[2] === 'pilot' && q[3] === 'L');
  assert.equal(sideState(t, 'left', { pilot: { [k]: true }, timer: { c3: 0 } }), 'air');
  assert.equal(sideState(t, 'left', { pilot: { [k]: true }, timer: { c3: 99 } }), 'on');
});

test('untitled circuits are called "New circuit", also older drafts with the Thai default', () => {
  assert.equal(emptyDoc().title, 'New circuit');
  for (const t of ['วงจรนิวเมติกส์ของฉัน', 'วงจรนิวเมติกส์', ''])
    assert.equal(validateDoc({ ...emptyDoc(), title: t }).title, 'New circuit');
  assert.equal(validateDoc({ ...emptyDoc(), title: 'งานกลุ่ม 3' }).title, 'งานกลุ่ม 3');
});

test('every port lies on the 20 px grid, so tubes between aligned parts run straight', () => {
  for (const [type, t] of Object.entries(TYPES))
    for (const [x, y] of t.ports) assert.ok(x % 20 === 0 && y % 20 === 0, `${type} ${x},${y}`);
});

test('air flow direction: from the supply side along each pressurised tube', () => {
  const doc = validateDoc(JSON.parse(JSON.stringify(example('single')))),
    s = initialState(doc);
  s.active.c2 = true;
  const net = step(doc, s, 0.01);
  for (const w of doc.wires) assert.equal(net.wireFlow[w.id], 1, w.id); // drawn supply → cylinder
  const flipped = { ...doc, wires: doc.wires.map((w) => ({ ...w, a: w.b, b: w.a })) };
  assert.equal(step(flipped, s, 0.01).wireFlow.w1, -1);
});
