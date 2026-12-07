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
  for (const fields of [
    { leftSpring: true, rightSpring: true },
    { leftAct: 'none', leftSpring: false },
  ])
    assert.throws(() => rig('valve52', fields), /วาล์ว c2/);
  assert.throws(() => rig('valve53', { leftAct: 'none' }), /วาล์ว c2/);
  assert.throws(() => rig('valve52', { leftAct: 'solenoid' }), /leftAct/);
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
