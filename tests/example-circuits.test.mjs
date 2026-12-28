import { test } from 'node:test';
import assert from 'node:assert/strict';
import { upgradeDocument } from '../dist/catalog.js';
import { example, examples } from '../dist/examples.js';
import { initialRuntime, step, validateDocument } from '../dist/engine.js';
import { exampleGuideKeys } from '../dist/example-guides.js';

const load = (kind) => {
  const d = upgradeDocument(example(kind));
  validateDocument(d);
  return d;
};
const find = (d, tag, type) =>
  d.components.find((c) => c.tag === tag && (!type || c.type === type));
const potential = (rt, c, i) => JSON.stringify(rt.potentials[c.id + ':' + i] || []);
const press = (d, rt, c, on = true) => {
  rt.manual[c.id] = on;
  return step(d, rt);
};
const run = (d, rt, seconds) => {
  for (let t = 0; t < seconds * 10; t++) rt = step(d, rt, 0.1);
  return rt;
};

test('every example loads, has a guide and runs without faults', () => {
  const guides = new Set(exampleGuideKeys());
  for (const [kind] of examples) {
    const d = load(kind);
    assert.ok(guides.has(kind), kind + ' guide');
    const rt = step(d, initialRuntime());
    assert.deepEqual(rt.faults, [], kind + ' faults');
    for (const w of d.wires)
      for (const k of ['from', 'to'])
        assert.ok(
          d.components.some((c) => w[k].startsWith(c.id + ':')),
          kind + ' dangling wire',
        );
  }
});

test('01 DOL: start holds the motor; an overload trip drops KM1 through 95-96', () => {
  const d = load('hold'),
    s1 = find(d, 'S1', 'sim_buttonNO'),
    coil = find(d, 'KM1', 'sim_coil'),
    m = find(d, 'M1'),
    ol = find(d, 'F2', 'sim_overload3p');
  let rt = press(d, initialRuntime(), s1);
  rt = press(d, rt, s1, false);
  assert.equal(rt.powered[coil.id], true);
  assert.equal(rt.powered[m.id], true);
  rt = press(d, rt, ol);
  assert.equal(rt.powered[coil.id], false);
  assert.equal(rt.powered[m.id], false);
});

test('03 forward/reverse: KM2 swaps L1 and L3 at the motor', () => {
  const d = load('reverse'),
    m = find(d, 'M1'),
    s0 = find(d, 'S0'),
    s1 = find(d, 'S1', 'sim_buttonNO'),
    s2 = find(d, 'S2', 'sim_buttonNO');
  let rt = press(d, initialRuntime(), s1);
  rt = press(d, rt, s1, false);
  assert.equal(potential(rt, m, 0), '["L1"]');
  assert.equal(potential(rt, m, 2), '["L3"]');
  rt = press(d, rt, s0);
  rt = press(d, rt, s0, false);
  rt = press(d, rt, s2);
  rt = press(d, rt, s2, false);
  assert.equal(potential(rt, m, 0), '["L3"]');
  assert.equal(potential(rt, m, 2), '["L1"]');
});

test('04 star/delta: START gives star first, then delta after the timer', () => {
  const d = load('star'),
    s1 = find(d, 'S1', 'sim_buttonNO'),
    km2 = find(d, 'KM2', 'sim_coil'),
    km3 = find(d, 'KM3', 'sim_coil'),
    m = find(d, 'M1');
  let rt = press(d, initialRuntime(), s1);
  rt = press(d, rt, s1, false);
  assert.equal(rt.powered[km2.id], true);
  assert.equal(rt.powered[km3.id], false);
  rt = run(d, rt, 6);
  assert.equal(rt.powered[km2.id], false);
  assert.equal(rt.powered[km3.id], true);
  assert.equal(potential(rt, m, 3), '["L1"]');
  assert.equal(rt.faults.length, 0);
});

test('09 two stations and 10 sequence start', () => {
  let d = load('twoStation'),
    coil = find(d, 'KM1', 'sim_coil');
  let rt = press(d, initialRuntime(), find(d, 'S2'));
  rt = press(d, rt, find(d, 'S2'), false);
  assert.equal(rt.powered[coil.id], true);
  rt = press(d, rt, find(d, 'S3'));
  assert.equal(rt.powered[coil.id], false);
  d = load('sequence');
  const k1 = find(d, 'KM1', 'sim_coil'),
    k2 = find(d, 'KM2', 'sim_coil');
  rt = press(d, initialRuntime(), find(d, 'S2'));
  rt = press(d, rt, find(d, 'S2'), false);
  assert.equal(rt.powered[k2.id], false);
  rt = press(d, rt, find(d, 'S1'));
  rt = press(d, rt, find(d, 'S1'), false);
  rt = press(d, rt, find(d, 'S2'));
  rt = press(d, rt, find(d, 'S2'), false);
  assert.equal(rt.powered[k1.id], true);
  assert.equal(rt.powered[k2.id], true);
});

test('11 off-delay keeps the fan running after S1 opens', () => {
  const d = load('offDelay'),
    s = find(d, 'S1'),
    m = find(d, 'M1');
  let rt = press(d, initialRuntime(), s);
  assert.equal(rt.powered[m.id], true);
  rt = press(d, rt, s, false);
  rt = run(d, rt, 2);
  assert.equal(rt.powered[m.id], true);
  rt = run(d, rt, 4);
  assert.equal(rt.powered[m.id], false);
});

test('12 metered board: selector readings, CT ammeter and control transformer lamp', () => {
  const d = load('panelMeter'),
    vs = find(d, 'S1'),
    vm = find(d, 'P1'),
    am = find(d, 'P2'),
    h = find(d, 'H1');
  const readings = [-1, 230, 230, 230, 400, 400, 400].map((_, pos) => {
    const rt = initialRuntime();
    rt.manual[vs.id] = pos;
    return step(d, rt).frames[vm.id];
  });
  assert.deepEqual(readings, [-1, 230, 230, 230, 400, 400, 400]);
  const rt = step(d, initialRuntime());
  assert.equal(rt.powered[am.id], true);
  assert.equal(rt.powered[h.id], true);
});

test('B8 three-point lighting: each switch toggles the lamp', () => {
  const d = load('homeIntermediate'),
    h = find(d, 'H1');
  let rt = step(d, initialRuntime());
  const start = rt.powered[h.id];
  for (const tag of ['S1', 'S2', 'S3']) {
    const c = find(d, tag);
    rt.manual[c.id] = !(rt.manual[c.id] ?? c.initial);
    const before = rt.powered[h.id];
    rt = step(d, rt);
    assert.notEqual(rt.powered[h.id], before, tag);
  }
  assert.notEqual(rt.powered[h.id], start);
});

test('B9 time switch and PIR, B10 protected socket with SPD', () => {
  let d = load('homeTimer');
  let rt = initialRuntime();
  rt.manual[find(d, 'KT1').id] = true;
  rt.manual[find(d, 'B1').id] = true;
  rt = step(d, rt);
  assert.equal(rt.powered[find(d, 'H1').id], true);
  assert.equal(rt.powered[find(d, 'H2').id], true);
  d = load('homeSPD');
  rt = step(d, initialRuntime());
  const x = find(d, 'X1');
  assert.equal(potential(rt, x, 0), '["L1"]');
  assert.equal(potential(rt, x, 1), '["N"]');
  assert.equal(potential(rt, x, 2), '["PE"]');
  assert.equal(rt.powered[find(d, 'F2').id], true);
});

test('P6/P7 loads are switched by a contactor; P3-P5 have motor circuit breakers', () => {
  for (const kind of ['labHeat', 'labTank']) {
    const d = load(kind);
    assert.ok(find(d, 'KM1', 'sim_coil') && find(d, 'KM1', 'sim_contactor1p'), kind);
  }
  for (const [kind, n] of [
    ['labHoist', 1],
    ['labDoor', 1],
    ['labBooster', 2],
  ])
    assert.equal(
      load(kind).components.filter((c) => c.type === 'sim_motorBreaker3p').length,
      n,
      kind,
    );
});

test('a timer relay delays once: a delayed contact under a timer coil follows the coil timing', async () => {
  const { component } = await import('../dist/catalog.js');
  for (const [coilT, contT, expectOn, expectOff] of [
    ['sim_coilDelayOn', 'sim_contactNODelayOn', 5, 0],
    ['sim_coilDelayOff', 'sim_contactNODelayOff', 0, 5],
    ['sim_coil', 'sim_contactNODelayOn', 5, 0],
  ]) {
    const cs = [];
    const add = (t, o = {}) => {
      const c = component(t, 0, 0, cs);
      Object.assign(c, o);
      cs.push(c);
      return c;
    };
    const l = add('sim_sourceL1'),
      n = add('sim_sourceN'),
      s = add('sim_switchNO'),
      k = add(coilT, { tag: 'KT1', delay: 5 }),
      c = add(contT, { tag: 'KT1', delay: 5 }),
      h = add('sim_lamp');
    const w = (a, i, b, j) => ({
      id: crypto.randomUUID(),
      from: a.id + ':' + i,
      to: b.id + ':' + j,
      points: [],
    });
    const d = {
      format: 'relaylab',
      version: 1,
      name: 't',
      components: cs,
      wires: [
        w(l, 0, s, 0),
        w(s, 1, k, 0),
        w(k, 1, n, 0),
        w(l, 0, c, 0),
        w(c, 1, h, 0),
        w(h, 1, n, 0),
      ],
    };
    let rt = initialRuntime();
    rt.manual[s.id] = true;
    let on = null,
      off = null;
    for (let i = 1; i <= 200; i++) {
      if (i === 101) rt.manual[s.id] = false;
      rt = step(d, rt, 0.1);
      const t = i / 10;
      if (on === null && rt.powered[h.id]) on = t;
      if (i > 100 && off === null && !rt.powered[h.id]) off = t - 10;
    }
    assert.ok(Math.abs(on - Math.max(expectOn, 0.1)) < 0.21, coilT + '+' + contT + ' on at ' + on);
    assert.ok(
      Math.abs(off - Math.max(expectOff, 0.1)) < 0.21,
      coilT + '+' + contT + ' off after ' + off,
    );
  }
});

test('02 timer example lights H1 three seconds after S1 closes', () => {
  const d = load('timer'),
    s = find(d, 'S1'),
    h = find(d, 'H1');
  let rt = press(d, initialRuntime(), s);
  rt = run(d, rt, 2.5);
  assert.equal(rt.powered[h.id], false);
  rt = run(d, rt, 1);
  assert.equal(rt.powered[h.id], true);
  assert.ok(
    d.components.some((c) => c.type === 'sim_contactNODelayOn'),
    'timer contact symbol',
  );
});
