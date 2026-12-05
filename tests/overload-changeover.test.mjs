import { test } from 'node:test';
import assert from 'node:assert/strict';
import { component, catalog, interactive, listedCatalog } from '../dist/catalog.js';
import { initialRuntime, step, validateDocument } from '../dist/engine.js';
import { symbol } from '../dist/symbols.js';

test('overload contact switches between NC and NO on manual trip and reset', () => {
  const d = { format: 'relaylab', version: 1, name: 'overload', components: [], wires: [] };
  const add = (t) => {
    const c = component(t, 0, 0, d.components);
    d.components.push(c);
    return c;
  };
  const live = add('sim_sourceL1'),
    neutral = add('sim_sourceN'),
    overload = add('overloadChangeover'),
    normal = add('sim_lamp'),
    trip = add('sim_lamp');
  const wire = (a, i, b, j) =>
    d.wires.push({ id: crypto.randomUUID(), from: `${a.id}:${i}`, to: `${b.id}:${j}`, points: [] });
  wire(live, 0, overload, 0);
  wire(overload, 1, normal, 0);
  wire(overload, 2, trip, 0);
  wire(normal, 1, neutral, 0);
  wire(trip, 1, neutral, 0);
  validateDocument(JSON.parse(JSON.stringify(d)));
  let r = step(d, initialRuntime());
  assert.equal(r.faults.length, 0);
  assert.equal(r.powered[normal.id], true);
  assert.equal(r.powered[trip.id], false);
  r.manual[overload.id] = true;
  r = step(d, r);
  assert.equal(r.faults.length, 0);
  assert.equal(r.powered[normal.id], false);
  assert.equal(r.powered[trip.id], true);
  r.manual[overload.id] = false;
  r = step(d, r);
  assert.equal(r.powered[normal.id], true);
  assert.equal(r.powered[trip.id], false);
  assert.deepEqual(catalog.overloadChangeover.nodeLabels, ['11', '12', '13']);
  assert.ok(interactive.has(overload.type));
  assert.ok(listedCatalog().some((x) => x.type === overload.type));
  assert.match(symbol(overload), />11<.*>12<.*>13</);
  assert.notEqual(symbol(overload, { closed: false }), symbol(overload, { closed: true }));
});
