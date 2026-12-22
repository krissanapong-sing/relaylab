import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TYPES,
  defaultsFor,
  emptyDoc,
  validateDoc,
  initialState,
  restPosition,
  step,
  EXAMPLES,
  example,
} from '../dist/pneumatic-model.js';

// Supply → one-way flow control (throttled 1 → 2) → tee → reservoir + pilot of a 3/2 valve.
// The 3/2 valve feeds a single-acting cylinder from a second supply.
const pilotL = TYPES.valve32.ports.findIndex((q) => q[2] === 'pilot' && q[3] === 'L');
const port = (letter) => TYPES.valve32.ports.findIndex((q) => q[2] === letter);
function rig({ opening = 100, volume = 1, throttle = 'flowControl', reversed = false } = {}) {
  const d = emptyDoc();
  const part = (id, type, f = {}) => ({ id, type, x: 0, y: 0, ...defaultsFor(type), ...f });
  d.components = [
    part('c1', 'source'),
    ...(throttle ? [part('c2', throttle, { opening })] : []),
    part('c3', 'junction'),
    part('c4', 'reservoir', { volume }),
    part('c5', 'valve32', { leftAct: 'pilot' }),
    part('c6', 'source'),
    part('c7', 'single', { label: 'A' }),
    part('c8', 'gauge'),
  ];
  const w = (id, a, b) => ({ id, a, b });
  const [inlet, outlet] = reversed ? [1, 0] : [0, 1];
  d.wires = [
    ...(throttle
      ? [w('w1', ['c1', 0], ['c2', inlet]), w('w2', ['c2', outlet], ['c3', 0])]
      : [w('w1', ['c1', 0], ['c3', 0])]),
    w('w3', ['c3', 1], ['c4', 0]),
    w('w4', ['c3', 2], ['c5', pilotL]),
    w('w5', ['c6', 0], ['c5', port('P')]),
    w('w6', ['c5', port('A')], ['c7', 0]),
  ];
  return validateDoc(d);
}
function switchTime(d, limit = 60) {
  const s = initialState(d),
    valve = d.components.find((c) => c.id === 'c5');
  for (let i = 1; i <= limit * 100; i++) {
    step(d, s, 0.01);
    if (s.valve.c5 !== restPosition(valve)) return { t: i / 100, s };
  }
  return { t: Infinity, s };
}

test('reservoir has a volume field (FluidSIM 5 p. 410: 1 l default)', () => {
  for (const type of ['reservoir', 'reservoir2']) assert.equal(defaultsFor(type).volume, 1);
});

test('throttle + reservoir delays the pilot; time scales with volume and opening', () => {
  const base = switchTime(rig()).t;
  assert.ok(base > 3.5 && base < 4.5, `1 l, fully open: ${base} s`);
  const half = switchTime(rig({ opening: 50 })).t;
  assert.ok(Math.abs(half - 2 * base) < 0.2, `50 %: ${half} s`);
  const small = switchTime(rig({ volume: 0.1 })).t;
  assert.ok(Math.abs(small - base / 10) < 0.05, `0.1 l: ${small} s`);
});

test('the gauge on the tank shows the pressure rising, then the full supply', () => {
  const d = rig({ opening: 50 }),
    s = initialState(d);
  for (let i = 0; i < 300; i++) step(d, s, 0.01); // 3 s
  const p3 = s.pressure['c4:0'];
  assert.ok(p3 > 1 && p3 < 3, `after 3 s: ${p3} bar`);
  for (let i = 0; i < 3000; i++) step(d, s, 0.01);
  assert.ok(s.pressure['c4:0'] > 5.8, `after 33 s: ${s.pressure['c4:0']} bar`);
  assert.equal(s.position.c7, 1);
});

test('no throttle in the way: the reservoir fills at once, as before', () => {
  assert.equal(switchTime(rig({ throttle: null })).t, 0.01);
});

test('free direction of the flow control fills at once; release through the throttle is delayed', () => {
  // Reversed flow control: supply enters at 2, so air passes the check valve freely.
  assert.equal(switchTime(rig({ reversed: true })).t, 0.01);
  // Cut the supply: air leaving the tank goes 1 → 2, the throttled way.
  const d = rig({ reversed: true });
  const st = initialState(d);
  for (let i = 0; i < 50; i++) step(d, st, 0.01);
  st.off = { c1: true };
  let released = Infinity;
  for (let i = 1; i <= 2000; i++) {
    step(d, st, 0.01);
    if (st.valve.c5 === restPosition(d.components.find((c) => c.id === 'c5'))) {
      released = i / 100;
      break;
    }
  }
  assert.ok(released > 1 && released < 20, `released after ${released} s`);
});

test('examples are unaffected (no example uses a reservoir)', () => {
  for (const name of Object.keys(EXAMPLES))
    assert.ok(!example(name).components.some((c) => c.type.startsWith('reservoir')));
});
