import { test } from 'node:test';
import assert from 'node:assert/strict';
import { component } from '../dist/catalog.js';
import { initialRuntime, step, validateDocument } from '../dist/engine.js';
function fixture() {
  const doc = { format: 'relaylab', version: 1, name: 'Isolation', components: [], wires: [] };
  const add = (t) => {
    const c = component(t, 0, 0, doc.components);
    doc.components.push(c);
    return c;
  };
  const wire = (a, i, b, j) =>
    doc.wires.push({
      id: crypto.randomUUID(),
      from: a.id + ':' + i,
      to: b.id + ':' + j,
      points: [],
    });
  const l = add('sim_sourceL1'),
    n = add('sim_sourceN'),
    d1 = add('dimmerSwitch'),
    d2 = add('dimmerSwitch'),
    a = add('incandescentLamp'),
    b = add('incandescentLamp'),
    direct = add('incandescentLamp');
  wire(l, 0, d1, 0);
  wire(l, 0, d2, 0);
  wire(d1, 1, a, 0);
  wire(d2, 1, b, 0);
  wire(l, 0, direct, 0);
  for (const h of [a, b, direct]) wire(h, 1, n, 0);
  return { doc, add, wire, l, n, d1, d2, a, b, direct };
}
test('two dimmers and a direct branch remain independent in all nine state combinations', () => {
  const f = fixture();
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++) {
      const r = initialRuntime();
      r.manual[f.d1.id] = i;
      r.manual[f.d2.id] = j;
      const out = step(f.doc, r);
      assert.equal(out.frames[f.a.id], i);
      assert.equal(out.frames[f.b.id], j);
      assert.equal(out.frames[f.direct.id], 2);
      assert.equal(out.faults.length, 0);
    }
});
test('parallel lamps downstream share dimming without affecting upstream lights', () => {
  const f = fixture(),
    h = f.add('incandescentLamp');
  f.wire(f.d1, 1, h, 0);
  f.wire(h, 1, f.n, 0);
  const r = initialRuntime();
  r.manual[f.d1.id] = 1;
  const out = step(f.doc, r);
  assert.equal(out.frames[h.id], 1);
  assert.equal(out.frames[f.a.id], 1);
  assert.equal(out.frames[f.direct.id], 2);
});
test('a wire bypass and a switched bypass supply full brightness', () => {
  for (const direct of [true, false]) {
    const f = fixture(),
      s = f.add('oneWaySwitch');
    if (direct) f.wire(f.d1, 0, f.d1, 1);
    else {
      f.wire(f.l, 0, s, 0);
      f.wire(s, 1, f.a, 0);
    }
    const r = initialRuntime();
    r.manual[f.d1.id] = 1;
    r.manual[s.id] = 1;
    assert.equal(step(f.doc, r).frames[f.a.id], 2);
    if (!direct) {
      r.manual[s.id] = 0;
      assert.equal(step(f.doc, r).frames[f.a.id], 1);
    }
  }
});
test('parallel dimmer feeds are dim only when every powered path is dim', () => {
  const f = fixture();
  f.wire(f.d2, 1, f.a, 0);
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++) {
      const r = initialRuntime();
      r.manual[f.d1.id] = i;
      r.manual[f.d2.id] = j;
      const out = step(f.doc, r);
      assert.equal(out.frames[f.a.id], Math.max(i, j));
      assert.equal(out.frames[f.direct.id], 2);
    }
});
test('series dimmers require both closed; any dim stage dims downstream', () => {
  const f = fixture();
  f.doc.wires = f.doc.wires.filter((w) => w.to !== f.d2.id + ':0');
  f.wire(f.d1, 1, f.d2, 0);
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++) {
      const r = initialRuntime();
      r.manual[f.d1.id] = i;
      r.manual[f.d2.id] = j;
      assert.equal(step(f.doc, r).frames[f.b.id], i && j ? Math.min(i, j) : 0);
    }
});
test('shared tags and saved documents never link separate dimmer branches', () => {
  const f = fixture();
  f.d1.tag = f.d2.tag = 'D1';
  validateDocument(f.doc);
  const doc = JSON.parse(JSON.stringify(f.doc));
  let r = initialRuntime();
  for (let i = 0; i < 300; i++) {
    r.manual[f.d1.id] = i % 3;
    r.manual[f.d2.id] = (i + 1) % 3;
    r = step(doc, r, 0.1);
    assert.equal(r.frames[f.a.id], i % 3);
    assert.equal(r.frames[f.b.id], (i + 1) % 3);
    assert.equal(r.frames[f.direct.id], 2);
    assert.equal(r.faults.length, 0);
  }
  r = step(doc, initialRuntime());
  assert.equal(r.frames[f.a.id], 0);
  assert.equal(r.frames[f.direct.id], 2);
});
