import { test } from 'node:test';
import assert from 'node:assert/strict';
import { component } from '../dist/catalog.js';
import { step, initialRuntime, validateDocument } from '../dist/engine.js';
import { symbol } from '../dist/symbols.js';

test('six breakers independently control six outputs for all 128 main/branch states, with isolated N and PE', () => {
  const cu = component('consumerUnit6', 400, 300);
  const sources = ['sim_sourceL1', 'sim_sourceN', 'sim_sourcePE'].map((t, i) =>
    component(t, i * 100, 0),
  );
  const lamps = Array.from({ length: 6 }, (_, i) => component('incandescentLamp', i * 100, 600));
  const doc = {
    format: 'relaylab',
    version: 1,
    name: 'CU6 test',
    components: [...sources, cu, ...lamps],
    wires: [],
  };
  const wire = (a, ai, b, bi) =>
    doc.wires.push({
      id: 'w' + doc.wires.length,
      from: a.id + ':' + ai,
      to: b.id + ':' + bi,
      points: [],
    });
  sources.forEach((s, i) => wire(s, 0, cu, i));
  lamps.forEach((l, i) => {
    wire(cu, i + 3, l, 0);
    wire(cu, 9, l, 1);
  });
  for (let mask = 0; mask < 128; mask++) {
    cu.initial = mask;
    validateDocument(JSON.parse(JSON.stringify(doc)));
    const r = step(doc, initialRuntime());
    assert.equal(r.faults.length, 0);
    lamps.forEach((l, i) =>
      assert.equal(
        r.powered[l.id],
        !!(mask & 64) && !!(mask & (1 << i)),
        `mask ${mask}, branch ${i + 1}`,
      ),
    );
    assert.deepEqual(r.potentials[cu.id + ':9'] || [], mask & 64 ? ['N'] : []);
    assert.deepEqual(r.potentials[cu.id + ':10'], ['PE']);
    for (let i = 11; i <= 15; i++)
      assert.deepEqual(r.potentials[cu.id + ':' + i] || [], mask & 64 ? ['N'] : []);
    for (let i = 16; i <= 20; i++) assert.deepEqual(r.potentials[cu.id + ':' + i], ['PE']);
    assert.equal(r.frames[cu.id], mask);
  }
  const r = initialRuntime();
  r.manual[cu.id] = 0;
  assert.ok(lamps.every((l) => !step(doc, r).powered[l.id]));
  assert.equal((symbol(cu, { frame: 127 }).match(/data-cu-breaker=/g) || []).length, 7);
  cu.initial = 128;
  assert.throws(() => validateDocument(doc));
});
