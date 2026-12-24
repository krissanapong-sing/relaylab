// Expert review (Dec 2026) F1, F2, F3, M1, M2: TN-C-S earthing and protective-device behaviour.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { component } from '../dist/catalog.js';
import { step, initialRuntime, validateDocument } from '../dist/engine.js';
import { acReading } from '../dist/building-engine.js';

let n = 0;
const parts = [];
const add = (type, tag) => {
  const c = component(type, 100 * ++n, 100, parts);
  if (tag) c.tag = tag;
  parts.push(c);
  return c;
};
const doc = (links) => {
  const d = { format: 'relaylab', version: 1, name: 't', components: [...parts], wires: links };
  return validateDocument(d);
};
const w = (a, i, b, j) => ({ id: 'w' + ++n, from: a.id + ':' + i, to: b.id + ':' + j, points: [] });
const run = (d, manual = {}) => {
  const r = initialRuntime();
  Object.assign(r.manual, manual);
  return step(d, r);
};
const fresh = () => parts.splice(0);
const has = (rt, text) => rt.faults.some((f) => f.message.includes(text));

test('TN-C-S meter: L–PE 230 V, N–PE 0 V, unconnected is not 0 V', () => {
  assert.equal(acReading('L1', 'PE'), 230);
  assert.equal(acReading('N', 'PE'), 0);
  assert.equal(acReading('L1', 'L2'), 400);
  assert.equal(acReading('L1', null), null);
  fresh();
  const l1 = add('l1'),
    pe = add('earthRod'),
    v = add('panelVoltmeter');
  let rt = run(doc([w(l1, 0, v, 0), w(pe, 0, v, 1)]));
  assert.equal(rt.frames[v.id], 230);
  assert.match(rt.buildingStates[v.id], /230 V/);
  rt = run(doc([w(l1, 0, v, 0)]));
  assert.match(rt.buildingStates[v.id], /วัดไม่ได้.*V2/);
  assert.doesNotMatch(rt.buildingStates[v.id], /^0 V/);
});

test('a coil between N and PE stays off; on L–PE it is flagged as using PE as return', () => {
  fresh();
  const l1 = add('l1'),
    nn = add('neutral'),
    pe = add('earthRod'),
    k = add('coil', 'KM1');
  let rt = run(doc([w(nn, 0, k, 0), w(pe, 0, k, 1)]));
  assert.equal(!!rt.powered[k.id], false);
  rt = run(doc([w(l1, 0, k, 0), w(pe, 0, k, 1)]));
  assert.ok(has(rt, 'KM1 ใช้ PE เป็นสายกลับ'), JSON.stringify(rt.faults));
  rt = run(doc([w(l1, 0, k, 0), w(nn, 0, k, 1)]));
  assert.deepEqual(rt.faults, []);
});

test('a live socket PE terminal is a fault, an open PE is only a note', () => {
  fresh();
  const l1 = add('l1'),
    nn = add('neutral'),
    s = add('socketOutlet');
  let rt = run(doc([w(l1, 0, s, 0), w(nn, 0, s, 1), w(l1, 0, s, 2)]));
  assert.ok(has(rt, 'ขั้ว PE ของ'), JSON.stringify(rt.faults));
  rt = run(doc([w(l1, 0, s, 0), w(nn, 0, s, 1)]));
  assert.deepEqual(rt.faults, []);
  assert.match(rt.buildingStates[s.id], /ยังไม่ได้ต่อ PE/);
});

test('RCBO trips when the load neutral returns outside it, not when wired through it', () => {
  for (const type of ['sim_rcboBreaker2p', 'sim_rccbBreaker2p']) {
    fresh();
    const l1 = add('l1'),
      nn = add('neutral'),
      q = add(type, 'Q1'),
      lamp = add('incandescentLamp', 'E1');
    const feed = [w(l1, 0, q, 0), w(nn, 0, q, 2), w(q, 1, lamp, 0)];
    let rt = run(doc([...feed, w(q, 3, lamp, 1)]), { [q.id]: 1 });
    assert.deepEqual(rt.faults, [], type + ' through');
    assert.equal(rt.powered[lamp.id], true);
    rt = run(doc([...feed, w(nn, 0, lamp, 1)]), { [q.id]: 1 });
    assert.ok(has(rt, 'Q1 ตัดวงจร: กระแสไม่สมดุล'), type + ' bypass ' + JSON.stringify(rt.faults));
  }
});

test('a contact named after a device that is not on the sheet is reported', () => {
  fresh();
  const l1 = add('l1'),
    nn = add('neutral'),
    k = add('coil', 'KM1'),
    c = add('nc', 'F3');
  const rt = run(doc([w(l1, 0, c, 0), w(c, 1, k, 0), w(k, 1, nn, 0)]));
  assert.ok(has(rt, 'หน้าสัมผัส F3 ไม่มีอุปกรณ์ชื่อ F3'), JSON.stringify(rt.faults));
  c.tag = 'KM1';
  assert.ok(!has(run(doc([w(l1, 0, c, 0), w(c, 1, k, 0), w(k, 1, nn, 0)])), 'ไม่มีอุปกรณ์ชื่อ'));
});

// Technical accuracy check, 24 Dec 2026.
const socketBoard = (extra) => {
  fresh();
  const p = {
    l: add('l1'),
    n: add('neutral'),
    rod: add('earthRod'),
    cu: add('consumerUnit', 'Q0'),
    r: add('sim_rccbBreaker2p', 'F1'),
    x: add('socketOutlet', 'X1'),
    h: add('sim_lamp', 'H1'),
  };
  const d = doc([
    w(p.l, 0, p.cu, 0),
    w(p.n, 0, p.cu, 1),
    w(p.rod, 0, p.cu, 4),
    w(p.cu, 2, p.r, 0),
    w(p.cu, 3, p.r, 2),
    w(p.r, 1, p.x, 0),
    w(p.r, 3, p.x, 1),
    w(p.cu, 5, p.x, 2),
    ...extra(p),
  ]);
  return { ...p, rt: run(d, { [p.cu.id]: 1, [p.r.id]: 1 }) };
};

test('the N–PE bond before the main switch is correct wiring', () => {
  for (const bond of [(p) => w(p.cu, 1, p.cu, 4), (p) => w(p.n, 0, p.rod, 0)]) {
    const { rt, x } = socketBoard((p) => [bond(p)]);
    assert.deepEqual(rt.faults, []);
    assert.match(rt.buildingStates[x.id], /ต่อครบ/);
    assert.deepEqual(rt.potentials[x.id + ':1'], ['N']);
    assert.deepEqual(rt.potentials[x.id + ':2'], ['PE']);
  }
});

test('N–PE joined after the main switch, after the RCCB or at the socket is a fault', () => {
  const main = (p) => w(p.cu, 1, p.cu, 4);
  assert.ok(has(socketBoard((p) => [w(p.cu, 3, p.cu, 5)]).rt, 'หลัง Q0'));
  for (const bonds of [
    (p) => [w(p.r, 3, p.cu, 5)],
    (p) => [main(p), w(p.r, 3, p.cu, 5)],
    (p) => [main(p), w(p.x, 1, p.x, 2)],
  ])
    assert.ok(has(socketBoard(bonds).rt, 'หลัง F1'));
  assert.ok(has(socketBoard((p) => [main(p), w(p.x, 1, p.x, 2)]).rt, 'ที่ X1'));
});

test('a phase to PE is still a short circuit when N and PE are bonded', () => {
  const { rt } = socketBoard((p) => [w(p.cu, 1, p.cu, 4), w(p.cu, 0, p.cu, 5)]);
  assert.ok(has(rt, 'ลัดวงจร: '));
});

test('leakage to PE behind an RCCB trips it and leaves the circuit dead', () => {
  for (const bond of [true, false]) {
    const { rt, r, h, x } = socketBoard((p) => [
      w(p.r, 1, p.h, 0),
      w(p.h, 1, p.cu, 5),
      ...(bond ? [w(p.cu, 1, p.cu, 4)] : []),
    ]);
    assert.ok(has(rt, 'F1 ตัดวงจร: ไฟรั่วลงดิน'), JSON.stringify(rt.faults));
    assert.equal(rt.frames[r.id], 0);
    assert.equal(rt.powered[h.id], false);
    assert.equal(rt.powered[x.id], false);
  }
});

test('leakage upstream of the RCCB does not trip it', () => {
  const { rt } = socketBoard((p) => [w(p.cu, 2, p.h, 0), w(p.h, 1, p.cu, 5)]);
  assert.ok(!has(rt, 'F1 ตัดวงจร'));
  assert.ok(has(rt, 'H1 ใช้ PE เป็นสายกลับ'));
});
