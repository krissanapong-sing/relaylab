import { test } from 'node:test';
import assert from 'node:assert/strict';
import { crossingPlan } from '../dist/wire-crossings.js';
import { component, terminals } from '../dist/catalog.js';
import { insertWireJunction } from '../dist/editor-geometry.js';
import { initialRuntime, step } from '../dist/engine.js';
const wire = (id, from, to, points = []) => ({ id, from, to, points });
function cross() {
  const ports = new Map([
    ['a', { x: -100, y: 0 }],
    ['b', { x: 100, y: 0 }],
    ['c', { x: 0, y: -100 }],
    ['d', { x: 0, y: 100 }],
  ]);
  return { ports, wires: [wire('h', 'a', 'b'), wire('v', 'c', 'd')] };
}
test('isolated orthogonal crossings get one horizontal bridge without changing endpoints or route points', () => {
  const { wires, ports } = cross(),
    before = JSON.stringify(wires),
    p = crossingPlan(wires, ports);
  assert.equal(p.bridges.get('h').length, 1);
  assert.equal(p.bridges.get('v').length, 0);
  assert.match(p.paths.get('h'), /A7 7/);
  assert.equal(JSON.stringify(wires), before);
});
test('shared endpoints and parallel stacked wires do not receive a crossing bridge', () => {
  const { ports } = cross();
  ports.set('e', { x: 100, y: 100 });
  const wires = [wire('h', 'a', 'b'), wire('v', 'b', 'e'), wire('stack', 'b', 'a')];
  assert.ok([...crossingPlan(wires, ports).bridges.values()].every((b) => b.length === 0));
});
test('bridge radii remain seven screen pixels and nearby crossings do not overlap', () => {
  const { wires, ports } = cross();
  assert.equal(crossingPlan(wires, ports, 2).bridges.get('h')[0].r, 3.5);
  ports.set('e', { x: 5, y: -100 });
  ports.set('f', { x: 5, y: 100 });
  wires.push(wire('v2', 'e', 'f'));
  const bs = crossingPlan(wires, ports).bridges.get('h');
  assert.equal(bs.length, 2);
  assert.ok(bs[0].r + bs[1].r < 5);
});
test('reversed horizontal paths use the opposite arc sweep and duplicate vertical crossings share one arch', () => {
  const { wires, ports } = cross();
  wires[0] = wire('h', 'b', 'a');
  wires.push(wire('v2', 'c', 'd'));
  const p = crossingPlan(wires, ports);
  assert.equal(p.bridges.get('h').length, 1);
  assert.match(p.paths.get('h'), /A7 7 0 0 0/);
});
test('an explicit crossing junction removes the bridge and joins the electrical nets', () => {
  const l = component('sim_sourceL1', -100, 0),
    n = component('sim_sourceN', 0, -100),
    a = component('wireJunction', 100, 0),
    b = component('wireJunction', 0, 100),
    doc = {
      format: 'relaylab',
      version: 1,
      name: 'cross',
      components: [l, n, a, b],
      wires: [wire('h', l.id + ':0', a.id + ':0'), wire('v', n.id + ':0', b.id + ':0')],
    };
  const ports = () => new Map(doc.components.flatMap((c) => terminals(c).map((p) => [p.key, p])));
  assert.equal(step(doc, initialRuntime()).faults.length, 0);
  assert.equal(crossingPlan(doc.wires, ports()).bridges.get('h').length, 1);
  insertWireJunction(doc, doc.wires[0], ports(), { x: 0, y: 0 });
  assert.ok([...crossingPlan(doc.wires, ports()).bridges.values()].every((v) => v.length === 0));
  assert.ok(step(doc, initialRuntime()).faults.some((f) => f.message.includes('ลัดวงจร')));
});
