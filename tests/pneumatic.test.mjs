import test from 'node:test';
import assert from 'node:assert/strict';
import { example, initialState, solve, step, validateDoc, key } from '../dist/pneumatic-model.js';
const advance = (d, s, t = 3) => {
  for (let i = 0; i < t * 100; i++) step(d, s, 0.01);
};
test('3/2 NC rests at exhaust; held button extends; spring release retracts', () => {
  const d = example('single'),
    s = initialState(d);
  assert.equal(solve(d, s).ports['c3:0'], 'vent');
  advance(d, s);
  assert.equal(s.position.c3, 0);
  s.active.c2 = true;
  assert.equal(solve(d, s).ports['c3:0'], 'supply');
  advance(d, s);
  assert.equal(s.position.c3, 1);
  s.active.c2 = false;
  advance(d, s);
  assert.equal(s.position.c3, 0);
});
test('5/2 routes 1→2,4→5 at rest and 1→4,2→3 held', () => {
  const d = example('double'),
    s = initialState(d);
  let p = solve(d, s).ports;
  assert.equal(p['c3:0'], 'vent');
  assert.equal(p['c3:1'], 'supply');
  assert.equal(solve(d, s).warnings.length, 0);
  s.active.c2 = true;
  p = solve(d, s).ports;
  assert.equal(p['c3:0'], 'supply');
  assert.equal(p['c3:1'], 'vent');
  advance(d, s);
  assert.equal(s.position.c3, 1);
  s.active.c2 = false;
  advance(d, s);
  assert.equal(s.position.c3, 0);
});
test('unconnected output produces leak warning and cannot drive a cylinder', () => {
  const d = example('double'),
    s = initialState(d);
  d.wires = d.wires.filter((w) => w.id !== 'w3');
  const n = solve(d, s);
  assert.ok(n.warnings.length);
  assert.equal(n.wireStates.w1, 'leak');
  advance(d, s);
  assert.equal(s.position.c3, 0);
});
test('connected exhaust pipes reach atmosphere via exhaust symbol', () => {
  const d = example('single');
  d.components.push({ id: 'c4', type: 'exhaust', x: 600, y: 500 });
  d.wires.push({ id: 'w4', a: ['c2', 2], b: ['c4', 0] });
  const s = initialState(d);
  assert.equal(solve(d, s).ports['c3:0'], 'vent');
  s.active.c2 = true;
  advance(d, s);
  assert.equal(s.position.c3, 1);
  s.active.c2 = false;
  advance(d, s);
  assert.equal(s.position.c3, 0);
});
test('blocked exhaust traps air and holds double cylinder position', () => {
  const d = example('double');
  d.components.push({ id: 'c4', type: 'valve32', x: 700, y: 400 });
  d.wires.push({ id: 'w4', a: ['c2', 4], b: ['c4', 0] });
  const s = initialState(d);
  s.position.c3 = 0.6;
  assert.equal(solve(d, s).ports['c3:0'], 'trapped');
  advance(d, s);
  assert.equal(s.position.c3, 0.6);
});
test('turning off supply releases a single-acting cylinder', () => {
  const d = example('single'),
    s = initialState(d);
  s.active.c2 = true;
  advance(d, s);
  s.off.c1 = true;
  advance(d, s);
  assert.equal(s.position.c3, 0);
});
test('a junction splits supply only when every branch is sealed or connected', () => {
  const d = example('single');
  d.components.push(
    { id: 'c4', type: 'junction', x: 300, y: 450 },
    { id: 'c5', type: 'single', x: 100, y: 100 },
  );
  d.wires[1] = { id: 'w2', a: ['c2', 1], b: ['c4', 0] };
  d.wires.push({ id: 'w3', a: ['c4', 1], b: ['c3', 0] }, { id: 'w4', a: ['c4', 2], b: ['c5', 0] });
  const s = initialState(d);
  s.active.c2 = true;
  advance(d, s);
  assert.equal(s.position.c3, 1);
  assert.equal(s.position.c5, 1);
  d.wires.pop();
  assert.ok(solve(d, s).warnings.length);
});
test('round-trip validates documents and rejects invalid references, duplicates and prototype types', () => {
  const d = example('double');
  assert.deepEqual(validateDoc(JSON.parse(JSON.stringify(d))), d);
  for (const mutate of [
    (d) => (d.wires[0].b[1] = 99),
    (d) => (d.components[0].type = '__proto__'),
    (d) => (d.components[0].x = NaN),
    (d) => (d.components[1].id = 'c1'),
    (d) => d.wires.push({ ...d.wires[0], id: 'w99' }),
    (d) => (d.wires[0].a[0] = 'c999'),
  ]) {
    const copy = structuredClone(d);
    mutate(copy);
    assert.throws(() => validateDoc(copy));
  }
});
test('geometry changes do not affect pneumatic connectivity', () => {
  const d = example('double'),
    s = initialState(d);
  const before = solve(d, s);
  d.components.forEach((c, i) => {
    c.x = i * 500;
    c.y = -i * 200;
  });
  assert.deepEqual(solve(d, s), before);
});
