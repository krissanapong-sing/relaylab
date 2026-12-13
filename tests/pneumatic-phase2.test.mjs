import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TYPES,
  defaultsFor,
  emptyDoc,
  initialState,
  solve,
  step,
  validateDoc,
  key,
  LIBRARY,
} from '../dist/pneumatic-model.js';

const T = (type, letter, side) =>
  TYPES[type].ports.findIndex((p) => p[2] === letter && (!side || p[3] === side));
const part = (id, t, f = {}) => ({ id, type: t, x: 0, y: 0, ...defaultsFor(t), ...f });
const run = (d, s, t) => {
  for (let i = 0; i < t * 100; i++) step(d, s, 0.01);
};
// Cylinder 1A1 on a 5/2 push-button valve; a 3/2 roller valve 1S2 (fed from the same supply)
// sensing 1A1 at a chosen end; its output goes to a single-acting "indicator" cylinder 2A1.
function rig(roller, at) {
  const d = emptyDoc();
  d.components = [
    part('c1', 'source'),
    part('c2', 'junction'),
    part('c3', 'valve52'),
    part('c4', 'double', { label: '1A1', travelTime: 1 }),
    part('c5', 'valve32', { leftAct: roller, sensor: '1A1', sensorAt: at, label: '1S2' }),
    part('c6', 'single', { label: '2A1', travelTime: 0.5 }),
  ];
  d.wires = [
    { id: 'w1', a: ['c1', 0], b: ['c2', 2] },
    { id: 'w2', a: ['c2', 0], b: ['c3', T('valve52', 'P')] },
    { id: 'w3', a: ['c3', T('valve52', 'A')], b: ['c4', 0] },
    { id: 'w4', a: ['c3', T('valve52', 'B')], b: ['c4', 1] },
    { id: 'w5', a: ['c2', 1], b: ['c5', T('valve32', 'P')] },
    { id: 'w6', a: ['c5', T('valve32', 'A')], b: ['c6', 0] },
  ];
  return validateDoc(d);
}

test('roller limit valve is pressed while the named cylinder is at that end', () => {
  let d = rig('roller', 'end'),
    s = initialState(d);
  assert.equal(s.mech.c5, false);
  s.active.c3 = true;
  run(d, s, 1.3);
  assert.equal(s.position.c4, 1);
  assert.equal(s.mech.c5, true);
  assert.equal(solve(d, s).ports[key('c5', T('valve32', 'A'))], 'supply');
  s.active.c3 = false;
  run(d, s, 0.2);
  assert.equal(s.mech.c5, false, 'released as soon as the rod leaves the end');
  d = rig('roller', 'start');
  s = initialState(d);
  assert.equal(s.mech.c5, true, 'a roller at the start position is pressed at rest');
});

test('idle-return roller gives a short signal on the way out and none on the way back', () => {
  const d = rig('idleRoller', 'end'),
    s = initialState(d);
  s.active.c3 = true;
  let seen = false;
  for (let i = 0; i < 130; i++) {
    step(d, s, 0.01);
    seen ||= s.mech.c5;
  }
  assert.ok(seen, 'tripped while running onto it');
  run(d, s, 0.5);
  assert.equal(s.mech.c5, false, 'no signal while resting at the end');
  s.active.c3 = false;
  let back = false;
  for (let i = 0; i < 130; i++) {
    step(d, s, 0.01);
    back ||= s.mech.c5;
  }
  assert.equal(back, false, 'folds away on the return stroke');
});

test('roller valve without a matching cylinder warns and stays unpressed', () => {
  const raw = rig('roller', 'end');
  raw.components[4].sensor = '9A9';
  const d = validateDoc(raw),
    s = initialState(d);
  assert.match(solve(d, s).warnings.join(' '), /9A9/);
  assert.equal(s.mech.c5, false);
});

test('time delay valve switches only after its pilot has held air for the set time', () => {
  const d = emptyDoc();
  d.components = [
    part('c1', 'source'),
    part('c2', 'junction'),
    part('c3', 'valve32', { label: '1S1' }),
    part('c4', 'timeDelay', { delay: 2 }),
    part('c5', 'single', { travelTime: 0.5 }),
  ];
  d.wires = [
    { id: 'w1', a: ['c1', 0], b: ['c2', 2] },
    { id: 'w2', a: ['c2', 0], b: ['c3', T('valve32', 'P')] },
    { id: 'w3', a: ['c3', T('valve32', 'A')], b: ['c4', T('timeDelay', 'pilot', 'L')] },
    { id: 'w4', a: ['c2', 1], b: ['c4', T('timeDelay', 'P')] },
    { id: 'w5', a: ['c4', T('timeDelay', 'A')], b: ['c5', 0] },
  ];
  const doc = validateDoc(d),
    s = initialState(doc);
  s.active.c3 = true;
  run(doc, s, 1.9);
  assert.equal(s.position.c5, 0, 'not yet');
  run(doc, s, 0.5);
  assert.ok(s.position.c5 > 0.5, 'switched after 2 s');
  s.active.c3 = false;
  run(doc, s, 0.5);
  assert.equal(s.position.c5, 0, 'resets at once when the signal goes');
  assert.equal(s.timer.c4, 0);
  // Its fixed settings cannot be changed in a file.
  const bad = structuredClone(d);
  bad.components[3].leftAct = 'pushbutton';
  assert.throws(() => validateDoc(bad), /leftAct/);
});

test('library presets place valid valves', () => {
  for (const e of LIBRARY()) {
    const d = emptyDoc();
    for (const fresh of [false, true]) {
      // fresh: exactly as placed from the library (bare way valves)
      d.components = [
        { id: 'c1', type: e.type, x: 0, y: 0, ...defaultsFor(e.type, fresh), ...e.preset },
      ];
      const doc = validateDoc(d),
        st = initialState(doc);
      assert.doesNotThrow(() => {
        for (let i = 0; i < 5; i++) step(doc, st, 0.01);
      }, e.key);
    }
  }
});

import { example } from '../dist/pneumatic-model.js';
// Records the order in which cylinders 1A1 (c2) and 2A1 (c3) reach their ends.
function cycle(name, { hold = 0.3, time = 12, continuous = false } = {}) {
  const d = validateDoc(JSON.parse(JSON.stringify(example(name)))),
    s = initialState(d);
  assert.deepEqual(solve(d, s).warnings, [], name + ' clean at rest');
  const order = [],
    at = { c2: 0, c3: 0 };
  s.active.c6 = true;
  for (let i = 0; i < time * 100; i++) {
    if (!continuous && i === hold * 100) s.active.c6 = false;
    step(d, s, 0.01);
    for (const [id, name2] of [
      ['c2', 'A'],
      ['c3', 'B'],
    ]) {
      const p = s.position[id];
      if (p >= 0.98 && at[id] !== 1) (order.push(name2 + '+'), (at[id] = 1));
      if (p <= 0.02 && at[id] === 1) (order.push(name2 + '−'), (at[id] = 0));
    }
  }
  return order;
}
test('sequence example runs A+ B+ A− B− once per start', () => {
  assert.deepEqual(cycle('sequence'), ['A+', 'B+', 'A−', 'B−']);
});
test('sequence example repeats while the start signal stays on (continuous cycle)', () => {
  const o = cycle('sequence', { continuous: true, time: 20 });
  assert.deepEqual(o.slice(0, 8), ['A+', 'B+', 'A−', 'B−', 'A+', 'B+', 'A−', 'B−']);
});
test('cascade example runs A+ B+ B− A− with no signal overlap', () => {
  assert.deepEqual(cycle('cascade'), ['A+', 'B+', 'B−', 'A−']);
});

test('plugged port is closed, not open to atmosphere: 5/2 used as a 3/2', () => {
  // 5/2 with B plugged and S plugged drives a single-acting cylinder on A like a 3/2 NC.
  const d = emptyDoc();
  d.components = [
    part('c1', 'source'),
    part('c2', 'valve52', { plugs: { [T('valve52', 'B')]: 'plug' } }),
    part('c3', 'single'),
  ];
  d.wires = [
    { id: 'w1', a: ['c1', 0], b: ['c2', T('valve52', 'P')] },
    { id: 'w2', a: ['c2', T('valve52', 'A')], b: ['c3', 0] },
  ];
  const doc = validateDoc(d),
    s = initialState(doc);
  assert.deepEqual(solve(doc, s).warnings, [], 'no leak at B');
  s.active.c2 = true;
  run(doc, s, 3);
  assert.equal(s.position.c3, 1);
  // Without the plug, the open B port at rest is a leak.
  const open = validateDoc({
    ...d,
    components: [d.components[0], part('c2', 'valve52'), d.components[2]],
  });
  assert.ok(solve(open, initialState(open)).warnings.length);
  // Plugs on pilot ports or unknown ports are refused.
  const bad = structuredClone(d);
  bad.components[1].plugs = { 9: 'plug' };
  assert.throws(() => validateDoc(bad), /plugs/);
});

test('valve initial position and cylinder start position', () => {
  const d = emptyDoc();
  d.components = [
    part('c1', 'valve52', {
      leftAct: 'pilot',
      rightAct: 'pilot',
      rightSpring: false,
      initial: 'left',
    }),
    part('c2', 'double', { startPos: 100 }),
  ];
  const doc = validateDoc(d),
    s = initialState(doc);
  assert.equal(s.valve.c1, 0);
  assert.equal(s.position.c2, 1);
  const bad = structuredClone(d);
  bad.components[0].initial = 'centre';
  assert.throws(() => validateDoc(bad), /ตำแหน่งกลาง/);
});

test('pressure sequence valve switches only when the cylinder reaches the end and pressure builds', () => {
  // Start (3/2) sets a memory 5/2; the cylinder extends; the sequence valve watches line A and,
  // at 3 bar, resets the 5/2 so the cylinder returns (pressure-dependent reversal).
  const d = emptyDoc();
  d.components = [
    part('c1', 'source'),
    part('c2', 'junction'),
    part('c3', 'valve32', { label: '1S1' }),
    part('c4', 'valve52', { leftAct: 'pilot', rightAct: 'pilot', rightSpring: false }),
    part('c5', 'double', { label: '1A1', stroke: 200 }),
    part('c6', 'junction'),
    part('c7', 'pressureSeq', { setting: 3 }),
    part('c8', 'junction'),
    part('c9', 'source'),
  ];
  d.wires = [
    { id: 'w1', a: ['c1', 0], b: ['c2', 2] },
    { id: 'w2', a: ['c2', 0], b: ['c3', T('valve32', 'P')] },
    { id: 'w3', a: ['c3', T('valve32', 'A')], b: ['c4', T('valve52', 'pilot', 'L')] },
    { id: 'w4', a: ['c2', 1], b: ['c4', T('valve52', 'P')] },
    { id: 'w5', a: ['c4', T('valve52', 'A')], b: ['c6', 0] },
    { id: 'w6', a: ['c6', 1], b: ['c5', 0] },
    { id: 'w7', a: ['c6', 2], b: ['c7', T('pressureSeq', 'pilot', 'L')] },
    { id: 'w8', a: ['c4', T('valve52', 'B')], b: ['c5', 1] },
    { id: 'w9', a: ['c9', 0], b: ['c7', T('pressureSeq', 'P')] },
    { id: 'w10', a: ['c7', T('pressureSeq', 'A')], b: ['c4', T('valve52', 'pilot', 'R')] },
  ];
  const doc = validateDoc(d),
    s = initialState(doc);
  s.active.c3 = true;
  step(doc, s, 0.01);
  s.active.c3 = false;
  let max = 0,
    switchedAt = null;
  for (let i = 0; i < 300; i++) {
    const before = s.position.c5;
    step(doc, s, 0.01);
    max = Math.max(max, s.position.c5);
    // The sequence valve resets the 5/2 (c4 -> 1); note where the cylinder was when it did.
    if (switchedAt === null && s.valve.c4 === 1) switchedAt = before;
  }
  assert.ok(max >= 0.99, 'reached the end');
  assert.ok(switchedAt !== null && switchedAt >= 0.99, 'switched only at the end: ' + switchedAt);
  assert.equal(s.position.c5, 0, 'returned');
});

// Sequence circuit used below: start 3/2 sets a memory 5/2, the cylinder extends, the sequence
// valve watches line A (optionally through a throttle) and resets the 5/2 at its setting.
function seqRig({ throttle = false, force = 0, setting = 3 } = {}) {
  const d = emptyDoc();
  d.components = [
    part('c1', 'source'),
    part('c2', 'junction'),
    part('c3', 'valve32'),
    part('c4', 'valve52', { leftAct: 'pilot', rightAct: 'pilot', rightSpring: false }),
    part('c5', 'double', { stroke: 200, force }),
    part('c6', 'junction'),
    part('c7', 'pressureSeq', { setting }),
    part('c9', 'source'),
    part('c10', 'throttle', { opening: 50 }),
  ];
  const pilot = ['c7', T('pressureSeq', 'pilot', 'L')];
  d.wires = [
    { id: 'w1', a: ['c1', 0], b: ['c2', 2] },
    { id: 'w2', a: ['c2', 0], b: ['c3', T('valve32', 'P')] },
    { id: 'w3', a: ['c3', T('valve32', 'A')], b: ['c4', T('valve52', 'pilot', 'L')] },
    { id: 'w4', a: ['c2', 1], b: ['c4', T('valve52', 'P')] },
    { id: 'w5', a: ['c4', T('valve52', 'A')], b: ['c6', 0] },
    { id: 'w6', a: ['c6', 1], b: ['c5', 0] },
    { id: 'w8', a: ['c4', T('valve52', 'B')], b: ['c5', 1] },
    { id: 'w9', a: ['c9', 0], b: ['c7', T('pressureSeq', 'P')] },
    { id: 'w10', a: ['c7', T('pressureSeq', 'A')], b: ['c4', T('valve52', 'pilot', 'R')] },
    ...(throttle
      ? [
          { id: 'w7', a: ['c6', 2], b: ['c10', 0] },
          { id: 'w11', a: ['c10', 1], b: pilot },
        ]
      : [{ id: 'w7', a: ['c6', 2], b: pilot }]),
  ];
  if (!throttle) d.components.pop();
  const doc = validateDoc(d),
    s = initialState(doc);
  s.active.c3 = true;
  step(doc, s, 0.01);
  s.active.c3 = false;
  let at = null;
  for (let i = 0; i < 300 && at === null; i++) {
    const before = s.position.c5;
    step(doc, s, 0.01);
    if (s.valve.c4 === 1) at = before;
  }
  return at;
}

test('a throttle in the sequence valve pilot line does not make it switch early', () => {
  assert.ok(seqRig({ throttle: true }) >= 0.99);
});

test('under a heavy load the line pressure reaches the setting mid-stroke', () => {
  // 120 N on 3.14 cm² needs 3.8 bar: a 3 bar sequence valve switches as soon as it moves.
  const at = seqRig({ force: 120 });
  assert.ok(at !== null && at < 0.2, String(at));
});

test('port pressures: regulator output, gauge, exhausting line', () => {
  const d = emptyDoc();
  d.components = [
    part('c1', 'source'),
    part('c2', 'serviceUnit', { pressure: 4 }),
    part('c3', 'junction'),
    part('c4', 'gauge'),
    part('c5', 'valve32'),
    part('c6', 'single'),
  ];
  d.wires = [
    { id: 'w1', a: ['c1', 0], b: ['c2', 0] },
    { id: 'w2', a: ['c2', 1], b: ['c3', 0] },
    { id: 'w3', a: ['c3', 1], b: ['c4', 0] },
    { id: 'w4', a: ['c3', 2], b: ['c5', T('valve32', 'P')] },
    { id: 'w5', a: ['c5', T('valve32', 'A')], b: ['c6', 0] },
  ];
  const doc = validateDoc(d),
    s = initialState(doc);
  step(doc, s, 0.01);
  assert.equal(s.pressure['c1:0'], 6);
  assert.equal(s.pressure['c4:0'], 4);
  assert.equal(s.pressure['c6:0'], 0);
  s.active.c5 = true;
  for (let i = 0; i < 50; i++) step(doc, s, 0.01);
  assert.equal(s.position.c6, 1);
  assert.equal(s.pressure['c6:0'], 4);
  assert.equal(Math.round(s.force.c6), Math.round(4 * 10 * 3.14));
});

test('single-acting: a pulling load larger than the spring holds it out', () => {
  const d = emptyDoc();
  d.components = [part('c1', 'single', { force: -20, startPos: 100 })];
  const doc = validateDoc(d),
    s = initialState(doc);
  for (let i = 0; i < 20; i++) step(doc, s, 0.01);
  assert.equal(s.position.c1, 1);
});

test('older files: a semi-rotary with a stroke time and a start position in % still opens', () => {
  const d = emptyDoc();
  d.components = [{ id: 'c1', type: 'semiRotary', x: 0, y: 0, travelTime: 2.22, startPos: 50 }];
  const doc = validateDoc(d);
  assert.equal(doc.components[0].startPos, 90);
  assert.ok(!('travelTime' in doc.components[0]));
  assert.throws(() =>
    validateDoc({
      ...emptyDoc(),
      components: [part('c1', 'double', { pistonArea: 2, ringArea: 3 })],
    }),
  );
});

test('tube branch point joins every tube on it; bend points are kept and checked', async () => {
  const { LIBRARY } = await import('../dist/pneumatic-model.js');
  assert.ok(!LIBRARY().some((e) => e.type === 'tubeNode'), 'not in the library');
  const d = emptyDoc();
  d.components = [
    part('c1', 'source'),
    part('c2', 'tubeNode'),
    part('c3', 'gauge'),
    part('c4', 'gauge'),
  ];
  d.wires = [
    { id: 'w1', a: ['c1', 0], b: ['c2', 0], points: [{ x: 40, y: 60 }] },
    { id: 'w2', a: ['c2', 0], b: ['c3', 0] },
    { id: 'w3', a: ['c2', 0], b: ['c4', 0] },
  ];
  const doc = validateDoc(d),
    s = initialState(doc);
  step(doc, s, 0.01);
  assert.deepEqual(doc.wires[0].points, [{ x: 40, y: 60 }]);
  assert.ok(!('points' in doc.wires[1]));
  assert.equal(s.pressure['c3:0'], 6);
  assert.equal(s.pressure['c4:0'], 6);
  assert.throws(() => validateDoc({ ...d, wires: [{ ...d.wires[0], points: [{ x: 'a' }] }] }));
});

test('a tube may have up to 200 bend points in a file', () => {
  const d = emptyDoc();
  d.components = [part('c1', 'source'), part('c2', 'gauge')];
  const pts = (n) => Array.from({ length: n }, (_, i) => ({ x: i * 20, y: (i % 2) * 20 }));
  d.wires = [{ id: 'w1', a: ['c1', 0], b: ['c2', 0], points: pts(200) }];
  assert.equal(validateDoc(d).wires[0].points.length, 200);
  d.wires[0].points = pts(201);
  assert.throws(() => validateDoc(d));
});

test('a port marked as exhaust vents like an open port and draws the exhaust triangle', async () => {
  const { symbol } = await import('../dist/pneumatic-symbols.js');
  // 3/2 NC push-button valve feeding a single-acting cylinder; R marked as an exhaust.
  const R = T('valve32', 'R');
  const d = emptyDoc();
  d.components = [
    part('c1', 'source'),
    part('c2', 'valve32', { plugs: { [R]: 'exhaust' } }),
    part('c3', 'single'),
  ];
  d.wires = [
    { id: 'w1', a: ['c1', 0], b: ['c2', T('valve32', 'P')] },
    { id: 'w2', a: ['c2', T('valve32', 'A')], b: ['c3', 0] },
  ];
  const doc = validateDoc(d),
    s = initialState(doc);
  assert.equal(doc.components[1].plugs[R], 'exhaust', 'kept by validation');
  s.active.c2 = true;
  run(doc, s, 3);
  assert.equal(s.position.c3, 1, 'extends when pressed');
  s.active.c2 = false;
  run(doc, s, 3);
  assert.equal(s.position.c3, 0, 'returns: A exhausts through R');
  // Plugging R instead traps the air, so the spring cannot return the piston.
  const plugged = validateDoc({
    ...d,
    components: [
      d.components[0],
      part('c2', 'valve32', { plugs: { [R]: 'plug' } }),
      d.components[2],
    ],
  });
  const p = initialState(plugged);
  p.active.c2 = true;
  run(plugged, p, 3);
  p.active.c2 = false;
  run(plugged, p, 3);
  assert.equal(p.position.c3, 1, 'stays out with R plugged');
  // Drawing: a triangle at R, not a plug bar.
  const svg = symbol(doc.components[1]);
  assert.match(svg, /class="port-exhaust"/);
  assert.doesNotMatch(symbol(plugged.components[1]), /port-exhaust/);
  // Other values are refused.
  const bad = structuredClone(d);
  bad.components[1].plugs = { [R]: 'vent' };
  assert.throws(() => validateDoc(bad), /plugs/);
});
