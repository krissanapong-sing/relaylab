import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  enclosedComponents,
  groupWirePositions,
  translateGroupWires,
} from '../dist/group-selection.js';
test('marquee selection works in both directions and includes boundary centers', () => {
  const doc = {
    components: [
      { id: 'a', x: 0, y: 0 },
      { id: 'b', x: 40, y: 60 },
      { id: 'c', x: 100, y: 100 },
    ],
  };
  assert.deepEqual(enclosedComponents(doc, { x: 0, y: 0 }, { x: 40, y: 60 }), ['a', 'b']);
  assert.deepEqual(enclosedComponents(doc, { x: 40, y: 60 }, { x: 0, y: 0 }), ['a', 'b']);
});
test('group moves translate internal bends once and preserve external wires and terminal identities', () => {
  const doc = {
    wires: [
      { id: 'in', from: 'a:0', to: 'b:1', points: [{ x: 20, y: 80 }] },
      { id: 'out', from: 'b:0', to: 'c:1', points: [{ x: 100, y: 80 }] },
    ],
  };
  const original = JSON.stringify(doc),
    seed = groupWirePositions(doc, new Set(['a', 'b']));
  translateGroupWires(doc, seed, 40, 20);
  assert.deepEqual(doc.wires[0].points, [{ x: 60, y: 100 }]);
  translateGroupWires(doc, seed, 60, 40);
  assert.deepEqual(doc.wires[0].points, [{ x: 80, y: 120 }]);
  assert.deepEqual(doc.wires[1].points, [{ x: 100, y: 80 }]);
  assert.equal(doc.wires[0].to, 'b:1');
  translateGroupWires(doc, seed, 0, 0);
  assert.equal(JSON.stringify(doc), original);
});
