// How it works, second set: shuttle (OR), two-pressure (AND), quick exhaust, time delay and
// single-acting cylinder follow the live pneumatic simulation and the Try it buttons.
import test from 'node:test';
import assert from 'node:assert/strict';
import { drawingState, liveState, steps } from '../dist/how-it-works.js';
import {
  TYPES,
  defaultsFor,
  emptyDoc,
  validateDoc,
  initialState,
  step,
  solve,
} from '../dist/pneumatic-model.js';

const SET = ['shuttle', 'twoPressure', 'quickExhaust', 'timeDelay', 'single'];

// Two pushbutton 3/2 valves → shuttle or AND → time delay pilot; the delay valve feeds a
// quick exhaust valve and a single-acting cylinder.
function rig(logic) {
  const d = emptyDoc();
  const part = (id, type, f = {}) => ({ id, type, x: 0, y: 0, ...defaultsFor(type), ...f });
  const idx = (type, letter, side) =>
    TYPES[type].ports.findIndex((q) => q[2] === letter && (!side || q[3] === side));
  d.components = [
    part('c1', 'source'),
    part('c2', 'valve32', { label: 'S1' }),
    part('c3', 'valve32', { label: 'S2' }),
    part('c4', logic),
    part('c5', 'timeDelay', { delay: 1 }),
    part('c6', 'quickExhaust'),
    part('c7', 'single', { label: 'A' }),
    part('c8', 'source'),
    part('c9', 'source'),
  ];
  const w = (id, a, b) => ({ id, a, b });
  d.wires = [
    w('w1', ['c1', 0], ['c2', idx('valve32', 'P')]),
    w('w2', ['c8', 0], ['c3', idx('valve32', 'P')]),
    w('w3', ['c2', idx('valve32', 'A')], ['c4', idx(logic, 'X')]),
    w('w4', ['c3', idx('valve32', 'A')], ['c4', idx(logic, 'Y')]),
    w('w5', ['c4', idx(logic, 'A')], ['c5', idx('timeDelay', 'pilot', 'L')]),
    w('w6', ['c9', 0], ['c5', idx('timeDelay', 'P')]),
    w('w7', ['c5', idx('timeDelay', 'A')], ['c6', idx('quickExhaust', 'P')]),
    w('w8', ['c6', idx('quickExhaust', 'A')], ['c7', 0]),
  ];
  const doc = validateDoc(d),
    s = initialState(doc);
  const run = (seconds) => {
    let net;
    for (let t = 0; t < seconds - 1e-9; t += 0.02) net = step(doc, s, 0.02);
    return net || solve(doc, s);
  };
  const card = (id, net, previous) => {
    const c = doc.components.find((x) => x.id === id);
    return drawingState(c, liveState('air', c, s, doc, { ports: net.ports }), previous);
  };
  return { doc, s, run, card };
}

test('every new card has Thai steps', () => {
  for (const type of SET)
    assert.ok(
      steps[type].every((t) => /[ก-๙]/.test(t)),
      type,
    );
});

test('live shuttle: air at X joins X to A (ball on the Y seat), air at Y the other way', () => {
  const { s, run, card } = rig('shuttle');
  assert.equal(card('c4', run(0.1)).step, 0);
  s.active.c2 = true;
  let d = card('c4', run(0.1));
  assert.deepEqual([d.step, d.paths, d.move], [1, ['XA'], 1]);
  s.active.c2 = false;
  s.active.c3 = true;
  d = card('c4', run(0.2));
  assert.deepEqual([d.step, d.paths, d.move], [2, ['YA'], -1]);
});

test('live two-pressure valve: one inlet alone gives no output, both pass one inlet to A', () => {
  const { s, run, card } = rig('twoPressure');
  s.active.c2 = true;
  let d = card('c4', run(0.1));
  assert.deepEqual([d.step, d.paths], [0, []]);
  s.active.c3 = true;
  d = card('c4', run(0.1));
  assert.equal(d.step, 1);
  assert.equal(d.paths.length, 1);
});

test('live time delay: filling, then switched after the delay, quick exhaust and cylinder follow', () => {
  const { s, run, card } = rig('shuttle');
  s.active.c2 = true;
  let d = card('c5', run(0.4));
  assert.equal(d.step, 1, 'filling');
  assert.ok(d.fill > 0.2 && d.fill < 0.8, `fill ${d.fill}`);
  d = card('c5', run(1));
  assert.deepEqual([d.step, d.paths], [2, ['PA']]);
  const net = run(0.5);
  assert.deepEqual(card('c6', net).paths, ['PA'], 'quick exhaust passes P → A');
  assert.equal(card('c7', net).step, 2, 'cylinder at its end');
  s.active.c2 = false;
  const back = run(0.04);
  assert.equal(card('c6', back).step, 1, 'quick exhaust vents A → R');
  assert.equal(card('c7', back).step, 1, 'spring pushes the piston back');
});

test('Try it states give the expected passages', () => {
  const tp = { type: 'twoPressure' };
  assert.deepEqual(
    drawingState(tp, { logic: 'Y', pressure: [6, 4, 4] }).paths,
    ['YA'],
    'lower pressure passes',
  );
  assert.deepEqual(drawingState(tp, { logic: 'Y', pressure: [6, 0, 0] }).paths, []);
  const qe = { type: 'quickExhaust' };
  assert.deepEqual(drawingState(qe, { logic: 'R', pressure: [0, 6] }).paths, ['AR']);
  const td = { type: 'timeDelay', ...defaultsFor('timeDelay') };
  assert.deepEqual(drawingState(td, { cell: 1, fill: 0 }).paths, ['AR']);
  assert.deepEqual(drawingState(td, { cell: 0, fill: 1, pilot: true }).paths, ['PA']);
  assert.deepEqual(
    drawingState({ ...td, normal: 'NO' }, { cell: 1, fill: 0 }).paths,
    ['PA'],
    'normally open passes at rest',
  );
});
