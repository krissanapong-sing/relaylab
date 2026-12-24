// Hydraulics H2 simulator: textbook results (v = Q/A, p = F/A, relief at end stop, meter-in,
// compensated flow, pressure reducing, pilot check holding a load, motor n = Q/D).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { simulate, initialHydraulicState, stepHydraulic } from '../dist/hydraulic-sim.js';
import { example, EXAMPLES } from '../dist/hydraulic-examples.js';
import { createPart, validateDoc } from '../dist/hydraulic-model.js';

const near = (a, b, tol, msg) => assert.ok(Math.abs(a - b) <= tol, `${msg}: ${a} vs ${b} ±${tol}`);
const area = (d) => (Math.PI * (d / 1000) ** 2) / 4;
const Q = 10 / 60000; // 10 L/min
const parts = (d, t) => d.components.filter((c) => c.type === t);
const one = (d, t) => parts(d, t)[0];
const press = (...keys) => ({ pressed: Object.fromEntries(keys.map((k) => [k, true])) });

test('double-acting cylinder: v = Q/A out, Q/(A−a) in, relief pressure at the end stop', () => {
  const d = example('double'),
    cyl = one(d, 'double'),
    v = one(d, 'valve42'),
    pu = one(d, 'powerUnit');
  let s = simulate(d, 0.5, press(v.id + ':left'));
  near(s.v[cyl.id], Q / area(cyl.bore), 0.002, 'extend speed');
  s = simulate(d, 2, press(v.id + ':left'), s);
  assert.equal(s.x[cyl.id], cyl.stroke);
  near(s.pressure[pu.id + ':0'], pu.pressure, 2, 'relief at end stop');
  s = simulate(d, 0.3, {}, s);
  near(-s.v[cyl.id], Q / (area(cyl.bore) - area(cyl.rod)), 0.003, 'retract speed');
});

test('load pressure p = F/A; a load the relief setting cannot lift does not move', () => {
  const d = example('double'),
    cyl = one(d, 'double'),
    v = one(d, 'valve42');
  cyl.load = 5000;
  let s = simulate(d, 0.5, press(v.id + ':left'));
  near(s.pressure[cyl.id + ':0'], 5000 / area(cyl.bore) / 1e5, 2.5, 'cap-side pressure');
  assert.ok(s.v[cyl.id] > 0.12);
  cyl.load = 10000; // needs 79.6 bar > 60 bar relief
  s = simulate(d, 1, press(v.id + ':left'));
  assert.equal(s.x[cyl.id], 0);
});

test('4/3 centres: closed holds the pump at relief, pump recirculation unloads it', () => {
  const closed = example('closed'),
    motor = example('motor');
  near(simulate(closed, 1).pressure[one(closed, 'powerUnit').id + ':0'], 60, 2, 'closed centre');
  assert.ok(simulate(motor, 1).pressure[one(motor, 'powerUnit').id + ':0'] < 5, 'recirculation');
});

test('hydraulic motor: n = Q/D, both directions; one-direction motor does not reverse', () => {
  const d = example('motor'),
    m = one(d, 'motor'),
    v = one(d, 'valve43');
  near(simulate(d, 0.5, press(v.id + ':left')).n[m.id], 10000 / m.displacement, 15, 'rpm');
  near(simulate(d, 0.5, press(v.id + ':right')).n[m.id], -10000 / m.displacement, 15, 'reverse');
  m.direction = 'One direction';
  assert.equal(simulate(d, 0.5, press(v.id + ':right')).n[m.id], 0);
});

test('pilot-operated check holds a load in the centre and lowers it only with pressure on B', () => {
  const d = example('holding'),
    cyl = one(d, 'double'),
    v = one(d, 'valve43');
  cyl.load = 3000;
  let s = simulate(d, 0.8, press(v.id + ':left'));
  const x = s.x[cyl.id];
  assert.ok(x > 40 && x < cyl.stroke);
  s = simulate(d, 5, {}, s);
  near(s.x[cyl.id], x, 0.5, 'held in centre');
  s = simulate(d, 0.5, press(v.id + ':right'), s);
  assert.ok(s.x[cyl.id] < x - 20, 'lowers with pilot pressure');
});

test('meter-in throttling: slower extension with the relief valve open, free return', () => {
  const d = example('speed'),
    cyl = one(d, 'double'),
    v = one(d, 'valve42'),
    pu = one(d, 'powerUnit');
  let s = simulate(d, 0.5, press(v.id + ':left'));
  assert.ok(s.v[cyl.id] < 0.8 * (Q / area(cyl.bore)), 'throttled');
  near(s.pressure[pu.id + ':0'], pu.pressure, 2, 'excess flow over the relief');
  s = simulate(d, 2, press(v.id + ':left'), s);
  s = simulate(d, 0.3, {}, s);
  near(-s.v[cyl.id], Q / (area(cyl.bore) - area(cyl.rod)), 0.004, 'free return');
});

test('pressure-compensated flow control: the same speed with and without load', () => {
  const d = example('constant'),
    cyl = one(d, 'double'),
    v = one(d, 'valve42'),
    fc = one(d, 'flowControl');
  const speed = (load) => {
    cyl.load = load;
    return simulate(d, 0.5, press(v.id + ':left')).v[cyl.id];
  };
  const free = speed(0);
  near(free, fc.flow / 60000 / area(cyl.bore), 0.002, 'v = Qset / A');
  near(speed(3000), free, free * 0.03, 'load-independent');
});

test('pressure reducing valve: downstream gauge at its setting while the supply is higher', () => {
  const d = example('reducing'),
    g = one(d, 'gauge'),
    r = one(d, 'reducing'),
    pu = one(d, 'powerUnit');
  const s = simulate(d, 1);
  near(s.pressure[g.id + ':0'], r.pressure, 1.5, 'reduced pressure');
  near(s.pressure[pu.id + ':0'], pu.pressure, 2, 'supply');
});

test('single-acting cylinder returns by its load; with no load it stays out', () => {
  const d = example('single'),
    cyl = one(d, 'single'),
    v = one(d, 'valve32');
  let s = simulate(d, 3, press(v.id + ':left'));
  assert.equal(s.x[cyl.id], cyl.stroke);
  assert.ok(simulate(d, 3, {}, s).x[cyl.id] < 1, 'returns under load');
  cyl.load = 0;
  s = simulate(d, 3, press(v.id + ':left'));
  near(simulate(d, 2, {}, s).x[cyl.id], cyl.stroke, 0.5, 'no return force');
  cyl.return = 'Spring';
  s = simulate(d, 3, press(v.id + ':left'));
  assert.ok(simulate(d, 3, {}, s).x[cyl.id] < 1, 'spring return');
});

test('student mistakes give Thai warnings: pump without motor or tank, no relief valve', () => {
  const doc = { format: 'relaylab.hydraulics', version: 1, title: 't', components: [], wires: [] };
  const add = (type) => {
    const c = createPart(type, 'p' + (doc.components.length + 1), 0, 0, doc.components);
    doc.components.push(c);
    return c;
  };
  const pump = add('pump'),
    cyl = add('double');
  doc.wires.push({ id: 'w1', a: [pump.id, 0], b: [cyl.id, 0] });
  validateDoc(doc);
  assert.ok(simulate(doc, 0.1).warnings.some((w) => w.includes('ไม่มีมอเตอร์ขับ')));
  add('electricMotor');
  assert.ok(simulate(doc, 0.1).warnings.some((w) => w.includes('ดูดน้ำมันไม่ได้')));
  const tank = add('tank');
  doc.wires.push({ id: 'w2', a: [pump.id, 1], b: [tank.id, 0] });
  const s = simulate(doc, 3);
  assert.ok(
    s.warnings.some((w) => w.includes('วาล์วนิรภัย')),
    s.warnings.join(),
  );
});

test('every example runs quietly at rest and with each valve actuated', () => {
  for (const name of Object.keys(EXAMPLES)) {
    const d = example(name);
    let s = stepHydraulic(d, initialHydraulicState(d), 0.02, { running: true });
    s = simulate(d, 1, {}, s);
    assert.deepEqual(s.warnings, [], name + ' rest');
    for (const v of d.components.filter((c) => c.type.startsWith('valve')))
      for (const side of ['left', 'right'])
        if (v[side + 'Act'] !== 'None')
          assert.deepEqual(
            simulate(d, 1, press(v.id + ':' + side), s).warnings,
            [],
            `${name} ${v.label} ${side}`,
          );
  }
});

test('older files without H2 settings still open and get the defaults', () => {
  const d = example('double');
  for (const c of d.components) (delete c.bore, delete c.rod, delete c.load);
  const ok = validateDoc(JSON.parse(JSON.stringify(d)));
  assert.equal(one(ok, 'double').bore, 40);
});

test('accumulator: stored oil follows Boyle with absolute pressure', () => {
  for (const [p0, pmax] of [
    [5, 20],
    [20, 60],
  ]) {
    const parts = [],
      make = (type, id) => {
        const c = createPart(type, id, 0, 0, parts);
        parts.push(c);
        return c;
      },
      pu = make('powerUnit', 'c1'),
      acc = make('accumulator', 'c2');
    Object.assign(pu, { pressure: pmax, flow: 1 });
    Object.assign(acc, { precharge: p0, volume: 1 });
    const d = {
      ...example('double'),
      components: parts,
      wires: [{ id: 'w1', a: ['c1', 0], b: ['c2', 0], points: [] }],
    };
    let s = initialHydraulicState(d),
      volume = 0;
    for (let i = 0; i < 6000; i++) {
      s = stepHydraulic(d, s, 0.02, { running: true });
      volume += ((s.flow.c1 - (s.flow['c1:relief'] || 0)) * 0.02) / 60;
    }
    const ideal = 1 - (p0 + 1.013) / (s.pressure['c2:0'] + 1.013);
    near(volume / ideal, 1, 0.015, `${p0}→${pmax} bar stored volume`);
  }
});
