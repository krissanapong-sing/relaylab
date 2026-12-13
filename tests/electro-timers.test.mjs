import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  validateDoc,
  initialState,
  solve,
  step,
  defaultsFor,
  LIBRARY,
} from '../dist/pneumatic-model.js';
import { symbol } from '../dist/pneumatic-symbols.js';

// A bare control circuit: +24 V and 0 V, one current path per column of [type, label, fields].
function circuit(...columns) {
  const d = { format: 'relaylab-pneumatic', version: 1, components: [], wires: [] };
  let n = 0,
    m = 0;
  const add = (type, f = {}) => {
    const id = 'c' + ++n;
    d.components.push({ id, type, x: n * 10, y: 0, ...defaultsFor(type), ...f });
    return id;
  };
  const wire = (a, b) => d.wires.push({ id: 'w' + ++m, a, b });
  const plus = add('supply24'),
    zero = add('supply0');
  for (const col of columns) {
    let prev = [plus, 0];
    for (const [type, label, f] of col) {
      const id = add(type, { label, ...f });
      wire(prev, [id, 0]);
      prev = [id, 1];
    }
    wire(prev, [zero, 0]);
  }
  return validateDoc(d);
}
const id = (d, type) => d.components.find((c) => c.type === type).id;
const run = (d, st, s) => {
  for (let i = 0; i < Math.round(s / 0.05); i++) step(d, st, 0.05);
};

test('timer and counter parts are in the library under Timers & Counters', () => {
  const names = LIBRARY()
    .filter((e) => e.group === 'Timers & Counters')
    .map((e) => e.type);
  for (const t of [
    'timerOn',
    'timerOff',
    'contactOnNO',
    'contactOnNC',
    'contactOffNO',
    'contactOffNC',
    'counter',
    'counterReset',
    'contactCtNO',
    'contactCtNC',
  ])
    assert.ok(names.includes(t), t);
  assert.equal(defaultsFor('timerOn').label, 'K1T');
  assert.equal(defaultsFor('timerOn').delay, 3);
  assert.equal(defaultsFor('counter').preset, 3);
});

test('on-delay timer K1T: contact 15–18 closes after the set time, opens at once on release', () => {
  const d = circuit(
    [
      ['switchNO', 'S1'],
      ['timerOn', 'K1T', { delay: 2 }],
    ],
    [
      ['contactOnNO', 'K1T'],
      ['lamp', 'H1'],
    ],
  );
  const st = initialState(d),
    lamp = id(d, 'lamp');
  assert.deepEqual(solve(d, st).warnings, []);
  st.active[id(d, 'switchNO')] = true;
  run(d, st, 1.5);
  assert.ok(!st.powered[lamp], 'not yet at 1.5 s');
  run(d, st, 1);
  assert.ok(st.powered[lamp], 'on after 2 s');
  delete st.active[id(d, 'switchNO')];
  run(d, st, 0.1);
  assert.ok(!st.powered[lamp], 'off at once');
  // A short pulse does not trip it, and the time starts again from 0.
  st.active[id(d, 'switchNO')] = true;
  run(d, st, 1);
  delete st.active[id(d, 'switchNO')];
  run(d, st, 0.2);
  st.active[id(d, 'switchNO')] = true;
  run(d, st, 1.5);
  assert.ok(!st.powered[lamp], 'restarted from 0');
});

test('on-delay NC contact 15–16 opens after the set time', () => {
  const d = circuit(
    [
      ['switchNO', 'S1'],
      ['timerOn', 'K1T', { delay: 1 }],
    ],
    [
      ['contactOnNC', 'K1T'],
      ['lamp', 'H1'],
    ],
  );
  const st = initialState(d);
  solve(d, st);
  assert.ok(st.powered[id(d, 'lamp')]);
  st.active[id(d, 'switchNO')] = true;
  run(d, st, 1.3);
  assert.ok(!st.powered[id(d, 'lamp')]);
});

test('off-delay timer: contact closes at once and holds for the set time after release', () => {
  const d = circuit(
    [
      ['switchNO', 'S1'],
      ['timerOff', 'K1T', { delay: 2 }],
    ],
    [
      ['contactOffNO', 'K1T'],
      ['lamp', 'H1'],
    ],
  );
  const st = initialState(d),
    lamp = id(d, 'lamp');
  assert.deepEqual(solve(d, st).warnings, []);
  st.active[id(d, 'switchNO')] = true;
  run(d, st, 0.1);
  assert.ok(st.powered[lamp], 'on at once');
  delete st.active[id(d, 'switchNO')];
  run(d, st, 1.5);
  assert.ok(st.powered[lamp], 'still on at 1.5 s');
  run(d, st, 1);
  assert.ok(!st.powered[lamp], 'off after 2 s');
});

test('counter C1 counts each pulse; contacts switch at the preset; reset R1–R2 clears it', () => {
  const d = circuit(
    [
      ['pushNO', 'S1'],
      ['counter', 'C1', { preset: 3 }],
    ],
    [
      ['pushNO', 'S2'],
      ['counterReset', 'C1'],
    ],
    [
      ['contactCtNO', 'C1'],
      ['lamp', 'H1'],
    ],
    [
      ['contactCtNC', 'C1'],
      ['lamp', 'H2'],
    ],
  );
  const st = initialState(d),
    [s1, s2] = d.components.filter((c) => c.type === 'pushNO').map((c) => c.id),
    [h1, h2] = d.components.filter((c) => c.type === 'lamp').map((c) => c.id);
  assert.deepEqual(solve(d, st).warnings, []);
  const pulse = (s) => {
    st.active[s] = true;
    run(d, st, 0.3);
    delete st.active[s];
    run(d, st, 0.3);
  };
  pulse(s1);
  pulse(s1);
  assert.equal(st.count.C1, 2);
  assert.ok(!st.powered[h1] && st.powered[h2]);
  // Holding the button counts once, not once per step.
  st.active[s1] = true;
  run(d, st, 1);
  assert.equal(st.count.C1, 3);
  delete st.active[s1];
  run(d, st, 0.2);
  assert.ok(st.powered[h1] && !st.powered[h2], 'switched at 3');
  pulse(s2);
  assert.equal(st.count.C1, 0);
  assert.ok(!st.powered[h1] && st.powered[h2], 'reset');
});

test('warnings: missing timer coil, wrong delay type, counter contact without counter, shared names', () => {
  const w = (...cols) =>
    solve(circuit(...cols), initialState(circuit(...cols))).warnings.join(' | ');
  assert.match(
    w([
      ['contactOnNO', 'K1T'],
      ['lamp', 'H1'],
    ]),
    /ไม่พบคอยล์ไทม์เมอร์/,
  );
  assert.match(
    w(
      [
        ['switchNO', 'S1'],
        ['timerOff', 'K1T'],
      ],
      [
        ['contactOnNO', 'K1T'],
        ['lamp', 'H1'],
      ],
    ),
    /หน่วงเวลาเปิด แต่คอยล์ K1T เป็นไทม์เมอร์หน่วงเวลาปิด/,
  );
  assert.match(
    w([
      ['contactCtNO', 'C1'],
      ['lamp', 'H1'],
    ]),
    /ไม่พบคอยล์เคาน์เตอร์/,
  );
  assert.match(
    w(
      [
        ['switchNO', 'S1'],
        ['relay', 'K1'],
      ],
      [
        ['switchNO', 'S2'],
        ['timerOn', 'K1'],
      ],
    ),
    /ชื่อ K1 ใช้กับคอยล์ต่างชนิดกัน/,
  );
});

test('symbols: on-delay coil crossed, off-delay filled; delayed contacts carry the arc; set time shown', () => {
  const d = circuit(
    [
      ['switchNO', 'S1'],
      ['timerOn', 'K1T', { delay: 2 }],
    ],
    [
      ['contactOnNO', 'K1T'],
      ['contactOffNC', 'K2T'],
      ['lamp', 'H1'],
    ],
  );
  const st = initialState(d),
    of = (type) =>
      symbol(
        d.components.find((c) => c.type === type),
        st,
      );
  solve(d, st);
  assert.match(of('timerOn'), /2 s/);
  assert.match(of('contactOnNO'), /A6\.3 6\.3 0 0 0/);
  assert.match(of('contactOffNC'), /A6\.3 6\.3 0 0 1/);
  st.active[id(d, 'switchNO')] = true;
  run(d, st, 1);
  assert.match(of('timerOn'), /1\.0 \/ 2 s/, 'time run while timing');
});

test('example epT1: the cylinder dwells at the end for the K1T time, then returns', async () => {
  const { example } = await import('../dist/pneumatic-model.js');
  const d = validateDoc(example('epT1')),
    st = initialState(d),
    by = (l) => d.components.find((c) => c.label === l),
    cyl = by('1.0').id;
  assert.deepEqual(solve(d, st).warnings, []);
  st.active[by('S1.2').id] = true;
  run(d, st, 0.5);
  delete st.active[by('S1.2').id];
  run(d, st, 1);
  assert.equal(st.position[cyl], 1, 'out');
  run(d, st, 1.5);
  assert.equal(st.position[cyl], 1, 'still dwelling');
  run(d, st, 2.5);
  assert.equal(st.position[cyl], 0, 'back after 3 s');
  assert.equal(st.tacc.K1T, 0, 'timer reset');
});

test('example epC1: runs three cycles, stops at the start; S2 resets and it runs again', async () => {
  const { example } = await import('../dist/pneumatic-model.js');
  const d = validateDoc(example('epC1')),
    st = initialState(d),
    by = (l) => d.components.find((c) => c.label === l),
    cyl = by('1.0').id;
  assert.deepEqual(solve(d, st).warnings, []);
  st.active[by('S1.2').id] = true; // detent switch on
  let strokes = 0,
    last = 0;
  for (let i = 0; i < 400; i++) {
    step(d, st, 0.05);
    const p = st.position[cyl];
    if (p === 1 && last < 1) strokes++;
    last = p;
  }
  assert.equal(strokes, 3);
  assert.equal(st.count.C1, 3);
  assert.equal(st.position[cyl], 0, 'stopped at the start');
  st.active[by('S2').id] = true;
  run(d, st, 0.3);
  delete st.active[by('S2').id];
  run(d, st, 2);
  assert.ok(st.count.C1 >= 1, 'counting again');
});

test('timers that switch each other (flasher) run without an oscillation warning', () => {
  // K1T through K2T's NC, K2T through K1T's NO: H1 flashes 1 s off / 1 s on.
  const d = circuit(
    [
      ['switchNO', 'S1'],
      ['contactOnNC', 'K2T'],
      ['timerOn', 'K1T', { delay: 1 }],
    ],
    [
      ['contactOnNO', 'K1T'],
      ['timerOn', 'K2T', { delay: 1 }],
    ],
    [
      ['contactOnNO', 'K1T'],
      ['lamp', 'H1'],
    ],
  );
  const st = initialState(d),
    lamp = id(d, 'lamp');
  st.active[id(d, 'switchNO')] = true;
  const seen = [];
  for (let i = 0; i < 100; i++) {
    const net = step(d, st, 0.05);
    assert.deepEqual(net.warnings, [], 'no warning at ' + i);
    seen.push(!!st.powered[lamp]);
  }
  const changes = seen.filter((v, i) => i && v !== seen[i - 1]).length;
  assert.ok(changes >= 3, 'flashes: ' + changes);
  // One timer through its own NC contact does not lock up either.
  const self = circuit([
      ['contactOnNC', 'K1T'],
      ['timerOn', 'K1T', { delay: 1 }],
    ]),
    s2 = initialState(self);
  for (let i = 0; i < 60; i++) assert.deepEqual(step(self, s2, 0.05).warnings, []);
});

test('counter preset must be a whole number', () => {
  const d = circuit([
    ['pushNO', 'S1'],
    ['counter', 'C1'],
  ]);
  const raw = structuredClone(d);
  raw.components.find((c) => c.type === 'counter').preset = 2.5;
  assert.throws(() => validateDoc(raw));
});
