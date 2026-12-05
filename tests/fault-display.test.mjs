import { test } from 'node:test';
import assert from 'node:assert/strict';
import { groupFaults } from '../dist/fault-display.js';
test('duplicate short warnings merge but retain every terminal for highlighting', () => {
  const faults = [
    { node: 'a:0', message: 'ลัดวงจร: L1 ↔ N' },
    { node: 'b:0', message: 'ลัดวงจร: N ↔ L1' },
    { node: 'a:0', message: 'ลัดวงจร: L1 ↔ N' },
  ];
  const before = JSON.stringify(faults),
    groups = groupFaults(faults);
  assert.deepEqual(groups, [{ message: 'ลัดวงจร: L1 ↔ N', nodes: ['a:0', 'b:0'] }]);
  assert.equal(JSON.stringify(faults), before);
});
test('distinct shorts and non-electrical faults remain separate', () => {
  const groups = groupFaults([
    { message: 'ลัดวงจร: L1 ↔ N', node: 'a:0' },
    { message: 'ลัดวงจร: L2 ↔ N', node: 'b:0' },
    { message: 'วงจรสั่น' },
    { message: 'วงจรสั่น' },
  ]);
  assert.equal(groups.length, 3);
  assert.deepEqual(groups[2], { message: 'วงจรสั่น', nodes: [] });
  assert.deepEqual(groupFaults([]), []);
});
