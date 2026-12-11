import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  example,
  EXAMPLES,
  validateDoc,
  initialState,
  solve,
  step,
  defaultsFor,
  TYPES,
  LIBRARY,
} from '../dist/pneumatic-model.js';

const byLabel = (d, label) => d.components.find((c) => c.label === label);
const run = (d, st, s = 1) => {
  let net;
  for (let i = 0; i < s / 0.05; i++) net = step(d, st, 0.05);
  return net;
};
// Hold a switch for a while, then let it go.
const press = (d, st, label, s = 1) => {
  st.active[byLabel(d, label).id] = true;
  run(d, st, s);
  delete st.active[byLabel(d, label).id];
  return run(d, st, 0.5);
};
const pos = (d, st) => st.position[byLabel(d, '1A1').id];

test('every electro-pneumatic example opens, has no warnings and follows the course book', () => {
  for (const type of ['ep1', 'ep2', 'ep3', 'ep4', 'ep5']) {
    const d = validateDoc(example(type)),
      st = initialState(d),
      net = solve(d, st);
    assert.deepEqual(net.warnings, [], type);
    assert.equal(pos(d, st), 0, type);
    // Holding S1.2 extends the cylinder (Y1.2 has current).
    st.active[byLabel(d, 'S1.2').id] = true;
    run(d, st);
    assert.equal(pos(d, st), 1, type);
    assert.ok(st.coil['Y1.2'], type);
  }
});

test('single solenoid with spring: the cylinder returns when S1.2 is released', () => {
  for (const type of ['ep1', 'ep2']) {
    const d = validateDoc(example(type)),
      st = initialState(d);
    press(d, st, 'S1.2');
    run(d, st);
    assert.equal(pos(d, st), 0, type);
    assert.ok(!st.coil['Y1.2']);
  }
});

test('latching: K1 holds itself in after S1.2 is released; S1.3 (NC) breaks it', () => {
  const d = validateDoc(example('ep3')),
    st = initialState(d);
  press(d, st, 'S1.2');
  run(d, st);
  assert.equal(pos(d, st), 1);
  assert.ok(st.relay.K1);
  press(d, st, 'S1.3');
  run(d, st);
  assert.equal(pos(d, st), 0);
  assert.ok(!st.relay.K1);
});

test('double solenoid: the valve remembers its position (no spring)', () => {
  for (const type of ['ep4', 'ep5']) {
    const d = validateDoc(example(type)),
      st = initialState(d);
    press(d, st, 'S1.2');
    run(d, st);
    assert.equal(pos(d, st), 1, type);
    press(d, st, 'S1.3');
    run(d, st);
    assert.equal(pos(d, st), 0, type);
  }
});

// A small control circuit: +24 V → parts in series → 0 V.
function circuit(parts, extra = []) {
  const comps = [
    { id: 'c1', type: 'supply24', x: 0, y: 0 },
    { id: 'c2', type: 'supply0', x: 0, y: 400 },
    ...parts.map(([type, label], i) => ({
      id: 'c' + (i + 3),
      type,
      x: 0,
      y: 100 + i * 100,
      ...defaultsFor(type),
      label,
    })),
    ...extra,
  ];
  const wires = [];
  let from = ['c1', 0];
  parts.forEach((_, i) => {
    wires.push({ id: 'w' + (wires.length + 1), a: from, b: ['c' + (i + 3), 0] });
    from = ['c' + (i + 3), 1];
  });
  wires.push({ id: 'w' + (wires.length + 1), a: from, b: ['c2', 0] });
  return validateDoc({ format: 'relaylab-pneumatic', version: 1, components: comps, wires });
}

test('a lamp lights only with a closed path from +24 V to 0 V', () => {
  const d = circuit([
      ['pushNO', 'S1'],
      ['lamp', 'H1'],
    ]),
    st = initialState(d);
  solve(d, st);
  assert.ok(!st.powered.c4);
  st.active.c3 = true;
  solve(d, st);
  assert.ok(st.powered.c4);
  // Wire potentials: +24 V above the lamp, 0 V below it.
  assert.equal(st.wire['c4:0'], '+');
  assert.equal(st.wire['c4:1'], '0');
});

test('two loads in series do not work (each needs the full 24 V)', () => {
  const d = circuit([
      ['lamp', 'H1'],
      ['lamp', 'H2'],
    ]),
    st = initialState(d);
  solve(d, st);
  assert.ok(!st.powered.c3 && !st.powered.c4);
});

test('a short circuit (+24 V straight to 0 V through a switch) is reported and powers nothing', () => {
  const d = circuit([['pushNO', 'S1']]),
    st = initialState(d);
  st.active.c3 = true;
  const net = solve(d, st);
  assert.ok(net.warnings.some((w) => /ลัดวงจร/.test(w)));
  assert.deepEqual(st.powered, {});
});

test('a relay switching itself off through its own NC contact is reported as oscillating', () => {
  const d = circuit([
      ['contactNC', 'K1'],
      ['relay', 'K1'],
    ]),
    st = initialState(d);
  const net = solve(d, st);
  assert.ok(net.warnings.some((w) => /วงจรสั่น/.test(w)));
});

test('names that do not match are warned: contact without relay, solenoid without valve side', () => {
  const d = circuit([
      ['contactNO', 'K9'],
      ['solenoid', 'Y5'],
    ]),
    st = initialState(d);
  const w = solve(d, st).warnings.join(' ');
  assert.match(w, /K9/);
  assert.match(w, /Y5/);
});

test('an air tube cannot join an electrical terminal', () => {
  const raw = {
    format: 'relaylab-pneumatic',
    version: 1,
    components: [
      { id: 'c1', type: 'source', x: 0, y: 0 },
      { id: 'c2', type: 'lamp', x: 0, y: 200, label: 'H1' },
    ],
    wires: [{ id: 'w1', a: ['c1', 0], b: ['c2', 0] }],
  };
  assert.throws(() => validateDoc(raw), /สายไฟ/);
});

test('files saved before Phase 3 open unchanged (no solenoid names stored)', () => {
  const raw = {
    format: 'relaylab-pneumatic',
    version: 1,
    components: [{ id: 'c2', type: 'valve52', x: 0, y: 0, leftAct: 'pilot', label: '1V1' }],
    wires: [],
  };
  const c = validateDoc(raw).components[0];
  assert.equal(c.leftCoil, '');
  assert.equal(c.rightCoil, '');
});

test('electrical parts are in the library under their own categories, with course-book names', () => {
  const lib = LIBRARY().filter((e) => TYPES[e.type].electric);
  assert.ok(lib.length >= 11);
  assert.ok(!lib.some((e) => e.type === 'wireNode'));
  assert.equal(defaultsFor('relay').label, 'K1');
  assert.equal(defaultsFor('solenoid').label, 'Y1');
  for (const k of Object.keys(EXAMPLES).filter((k) => EXAMPLES[k].electric))
    assert.ok(
      example(k).components.some((c) => c.type === 'supply24'),
      k,
    );
});
