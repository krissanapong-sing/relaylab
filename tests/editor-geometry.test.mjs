import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  nearestPort,
  nearestWire,
  overlappingWires,
  splitRoute,
  insertWireJunction,
} from '../dist/editor-geometry.js';
import { component, terminals, upgradeDocument } from '../dist/catalog.js';
import { initialRuntime, step, validateDocument } from '../dist/engine.js';
import { wireRoute } from '../dist/wire-routing.js';

test('touch port targeting uses screen distance and the nearest terminal at any zoom', () => {
  const ports = new Map([
    ['a', { key: 'a', x: 0, y: 0 }],
    ['b', { key: 'b', x: 40, y: 0 }],
  ]);
  assert.equal(nearestPort(ports, { x: 35, y: 0 }, 0.5)?.key, 'b');
  assert.equal(nearestPort(ports, { x: 0, y: 35 }, 0.5)?.key, 'a');
  assert.equal(nearestPort(ports, { x: 0, y: 35 }, 1), null);
  assert.equal(nearestPort(ports, { x: 0, y: 7 }, 3)?.key, 'a');
});

test('splitting a routed wire pins both ends and retains the drawn detour', () => {
  const route = [
      { x: 0, y: 0 },
      { x: 0, y: 80 },
      { x: 120, y: 80 },
      { x: 120, y: 140 },
    ],
    s = splitRoute(route, { x: 67, y: 84 });
  assert.deepEqual(s.point, { x: 60, y: 80 });
  assert.deepEqual(s.head, [
    { x: 0, y: 0 },
    { x: 0, y: 80 },
    { x: 60, y: 80 },
  ]);
  assert.deepEqual(s.tail, [
    { x: 60, y: 80 },
    { x: 120, y: 80 },
    { x: 120, y: 140 },
  ]);
});

function board() {
  const d = { format: 'relaylab', version: 1, name: 'Junction audit', components: [], wires: [] };
  return {
    d,
    add(t, x, y) {
      const c = component(t, x, y, d.components);
      d.components.push(c);
      return c;
    },
    wire(a, i, b, j, points = []) {
      const w = { id: crypto.randomUUID(), from: a.id + ':' + i, to: b.id + ':' + j, points };
      d.wires.push(w);
      return w;
    },
    ports() {
      return new Map(d.components.flatMap((c) => terminals(c).map((p) => [p.key, p])));
    },
  };
}

test('a branch junction conducts, survives save/reload, and moving it keeps its terminal connections', () => {
  const b = board(),
    p = b.add('sim_sourcePlus', 0, 0),
    n = b.add('sim_sourceNegative', 200, 200),
    h = b.add('sim_lamp', 200, 40),
    h2 = b.add('sim_lamp', 100, 140);
  const w = b.wire(p, 0, h, 0, [
    { x: 0, y: 0 },
    { x: 200, y: 0 },
  ]);
  b.wire(h, 1, n, 0);
  const key = insertWireJunction(b.d, w, b.ports(), { x: 100, y: 0 });
  b.d.wires.push({ id: crypto.randomUUID(), from: key, to: h2.id + ':0', points: [] });
  b.wire(h2, 1, n, 0);
  const saved = upgradeDocument(validateDocument(JSON.parse(JSON.stringify(b.d)))),
    j = saved.components.find((c) => c.type === 'wireJunction');
  assert.ok(j);
  let r = step(saved, initialRuntime());
  assert.equal(r.powered[h.id], true);
  assert.equal(r.powered[h2.id], true);
  assert.equal(r.faults.length, 0);
  j.x = 120;
  assert.equal(saved.wires.filter((w) => w.to === key || w.from === key).length, 3);
  for (const w of saved.wires.filter((w) => w.to === key || w.from === key)) {
    const route = wireRoute(
      w,
      new Map(saved.components.flatMap((c) => terminals(c).map((p) => [p.key, p]))),
    );
    assert.ok(route.some((p) => p.x === 120 && p.y === j.y));
  }
});

test('crossed or overlapping wires remain electrically separate until an explicit junction is added', () => {
  const b = board(),
    p = b.add('sim_sourcePlus', -100, 40),
    n = b.add('sim_sourceNegative', 100, 40),
    a = b.add('wireJunction', 0, -100),
    z = b.add('wireJunction', 0, 100);
  const horizontal = b.wire(p, 0, n, 0, [
    { x: -100, y: 0 },
    { x: 100, y: 0 },
  ]);
  b.wire(a, 0, z, 0);
  let r = step(b.d, initialRuntime());
  assert.equal(r.faults.length > 0, true); // supply short on horizontal only
  assert.equal(r.potentials[a.id + ':0'], undefined);
  const key = insertWireJunction(b.d, horizontal, b.ports(), { x: 0, y: 0 });
  assert.ok(key);
  r = step(b.d, initialRuntime());
  assert.ok(r.potentials[a.id + ':0']?.includes('DC+'));
  assert.equal(
    b.d.components.filter((c) => c.type === 'wireJunction' && c.x === 0 && c.y === 0).length,
    1,
  );
});

test('splitting at an existing end reuses that terminal instead of creating a duplicate junction', () => {
  const b = board(),
    a = b.add('wireJunction', 0, 0),
    z = b.add('wireJunction', 100, 0),
    w = b.wire(a, 0, z, 0);
  assert.equal(insertWireJunction(b.d, w, b.ports(), { x: 0, y: 0 }), a.id + ':0');
  assert.equal(b.d.components.length, 2);
  assert.equal(b.d.wires.length, 1);
});

test('stacked wires can be found separately while simple endpoint touches are excluded', () => {
  const b = board(),
    a = b.add('wireJunction', 0, 0),
    z = b.add('wireJunction', 100, 0),
    c = b.add('wireJunction', 20, 0),
    d = b.add('wireJunction', 80, 0),
    e = b.add('wireJunction', 100, 100),
    w1 = b.wire(a, 0, z, 0),
    w2 = b.wire(c, 0, d, 0),
    w3 = b.wire(z, 0, e, 0);
  assert.deepEqual(
    overlappingWires(w1, b.d.wires, b.ports()).map((w) => w.id),
    [w2.id],
  );
  assert.equal(nearestWire(b.d.wires, b.ports(), { x: 50, y: 5 }, 1)?.id, w1.id);
  assert.equal(nearestWire(b.d.wires, b.ports(), { x: 50, y: 50 }, 1), null);
  assert.ok(!overlappingWires(w1, b.d.wires, b.ports()).includes(w3));
});
