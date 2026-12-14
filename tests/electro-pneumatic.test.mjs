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
const pos = (d, st) => st.position[byLabel(d, '1.0').id];

test('every electro-pneumatic example opens, has no warnings and follows the course book', () => {
  for (const type of ['ep1', 'ep2', 'ep1t', 'ep2t', 'ep3', 'ep4', 'ep5']) {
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

test('detent switch: one tap keeps the cylinder out, a second tap lets it return', () => {
  for (const type of ['ep1t', 'ep2t']) {
    const d = validateDoc(example(type)),
      st = initialState(d),
      s12 = byLabel(d, 'S1.2').id;
    st.active[s12] = true; // latched by the page until tapped again
    run(d, st, 2);
    assert.equal(pos(d, st), 1, type);
    delete st.active[s12];
    run(d, st, 2);
    assert.equal(pos(d, st), 0, type);
  }
});

test('relays interlocked through NC contacts and started together: the first one wins', () => {
  // +24 V → S1 → K2 NC → K1 coil → 0 V and +24 V → S2 → K1 NC → K2 coil → 0 V.
  const part = (id, type, label, x, y) => ({ id, type, x, y, ...defaultsFor(type), label });
  const d = validateDoc({
      format: 'relaylab-pneumatic',
      version: 1,
      components: [
        { id: 'c1', type: 'supply24', x: 0, y: 0 },
        { id: 'c2', type: 'supply0', x: 0, y: 600 },
        part('c3', 'pushNO', 'S1', 0, 100),
        part('c4', 'contactNC', 'K2', 0, 200),
        part('c5', 'relay', 'K1', 0, 300),
        part('c6', 'pushNO', 'S2', 200, 100),
        part('c7', 'contactNC', 'K1', 200, 200),
        part('c8', 'relay', 'K2', 200, 300),
      ],
      wires: [
        ['c1', 0, 'c3', 0],
        ['c3', 1, 'c4', 0],
        ['c4', 1, 'c5', 0],
        ['c5', 1, 'c2', 0],
        ['c1', 0, 'c6', 0],
        ['c6', 1, 'c7', 0],
        ['c7', 1, 'c8', 0],
        ['c8', 1, 'c2', 0],
      ].map(([a, p, b, q], i) => ({ id: 'w' + (i + 1), a: [a, p], b: [b, q] })),
    }),
    st = initialState(d);
  st.active.c3 = st.active.c6 = true;
  const net = solve(d, st);
  assert.deepEqual(st.relay, { K1: true });
  assert.ok(!net.warnings.some((w) => /วงจรสั่น/.test(w)));
  // Solving again keeps the same answer.
  solve(d, st);
  assert.deepEqual(st.relay, { K1: true });
});

test('a self-interrupting relay keeps a steady drawing (no flicker between solves)', () => {
  const d = circuit([
      ['contactNC', 'K1'],
      ['relay', 'K1'],
    ]),
    st = initialState(d);
  solve(d, st);
  const first = JSON.stringify(st.relay);
  solve(d, st);
  assert.equal(JSON.stringify(st.relay), first);
});

test('a quick tap on S1.2 still switches a double-solenoid valve (no stale solution)', () => {
  const d = validateDoc(example('ep4')),
    st = initialState(d),
    s12 = byLabel(d, 'S1.2').id;
  run(d, st, 0.5); // the solution without input is cached
  st.active[s12] = true;
  solve(d, st); // pressed and released between two animation frames
  delete st.active[s12];
  solve(d, st);
  run(d, st, 1.5);
  assert.equal(pos(d, st), 1);
});

// Phase 3B: signals from the cylinder (limit switches, sensors) and the pressure switch.
const trace = (d, st, s, dt = 0.02) => {
  const out = [];
  for (let i = 0; i < s / dt; i++) {
    step(d, st, dt);
    out.push(pos(d, st));
  }
  return out;
};

test('3B examples open without warnings', () => {
  for (const type of ['epL1', 'epL2', 'epL3', 'epS1', 'epP1']) {
    const d = validateDoc(example(type)),
      st = initialState(d);
    assert.deepEqual(solve(d, st).warnings, [], type);
  }
});

test('semi-automatic: one press of S1.2 sends the cylinder out and back (limit, sensor, pressure)', () => {
  for (const type of ['epL1', 'epL2', 'epS1', 'epP1']) {
    const d = validateDoc(example(type)),
      st = initialState(d);
    const t = trace(d, st, 0.06);
    assert.equal(Math.max(...t), 0, type); // nothing happens before S1.2
    const s12 = byLabel(d, 'S1.2').id;
    st.active[s12] = true;
    const after = trace(d, st, 0.06);
    delete st.active[s12];
    after.push(...trace(d, st, 2));
    assert.equal(Math.max(...after), 1, type); // reached the end …
    assert.equal(after.at(-1), 0, type); // … and came back by itself
  }
});

test('automatic: S1.2 latched runs the cylinder back and forth; switched off it stops at the start', () => {
  const d = validateDoc(example('epL3')),
    st = initialState(d),
    s12 = byLabel(d, 'S1.2').id;
  // S1.4 is pressed in the start position (drawn with the arrow, as in the book).
  assert.ok(st.emech[byLabel(d, 'S1.4').id]);
  st.active[s12] = true;
  const t = trace(d, st, 2);
  const outs = t.filter((p, i) => p === 1 && t[i - 1] !== 1).length;
  assert.ok(outs >= 3, 'several strokes');
  delete st.active[s12];
  trace(d, st, 1);
  assert.equal(pos(d, st), 0);
  trace(d, st, 1);
  assert.equal(pos(d, st), 0);
});

test('a 3-wire sensor switches its output only while supplied and detecting', () => {
  const d = validateDoc(example('epS1')),
    st = initialState(d),
    s13 = byLabel(d, 'S1.3');
  solve(d, st);
  assert.ok(!st.powered[s13.id]);
  st.emech[s13.id] = true; // piston at the sensor
  solve(d, st);
  // solve() recomputes the sensor from the cylinder, so drive the cylinder there instead.
  st.position[byLabel(d, '1.0').id] = 1;
  step(d, st, 0.001);
  assert.ok(st.powered[s13.id]);
  assert.ok(st.relay.K2);
});

test('limit switches and sensors warn when their cylinder is missing or misnamed', () => {
  const d = validateDoc(example('epL1'));
  d.components.find((c) => c.label === 'S1.3').sensor = '2.0';
  const st = initialState(d);
  assert.match(solve(d, st).warnings.join(' '), /2\.0/);
});

test('a pressure-switch contact needs a pressure switch of the same name', () => {
  const d = validateDoc(example('epP1'));
  d.components.find((c) => c.type === 'pressureSwitch').label = 'S9';
  const st = initialState(d);
  assert.match(solve(d, st).warnings.join(' '), /สวิตช์ความดัน S1\.3/);
});

test('review P1: a sensor with a missing supply lead warns and its 3D LED stays dark', async () => {
  const { example } = await import('../dist/pneumatic-model.js');
  const { solveElectric, isSensor } = await import('../dist/electro-model.js');
  const doc = example('epS1');
  const s = doc.components.find(isSensor);
  assert.ok(s, 'epS1 has a sensor');
  assert.ok(
    !solveElectric(doc, {}).some((w) => w.includes('ไม่มีไฟเลี้ยง')),
    'intact example is quiet',
  );
  for (const port of [0, 1]) {
    const cut = {
      ...doc,
      wires: doc.wires.filter(
        (w) => !(w.a.join(':') === `${s.id}:${port}` || w.b.join(':') === `${s.id}:${port}`),
      ),
    };
    const state = { emech: { [s.id]: true } };
    const warnings = solveElectric(cut, state);
    assert.ok(
      warnings.some((w) => w.includes('ไม่มีไฟเลี้ยง')),
      'port ' + port,
    );
    assert.ok(!state.powered[s.id], 'no switched output without supply');
  }
});
