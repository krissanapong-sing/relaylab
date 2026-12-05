import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  wireRoute,
  dragSegment,
  dragBend,
  addDogleg,
  nearestSegment,
  simplifyRoute,
} from '../dist/wire-routing.js';
const ports = new Map([
    ['a', { x: 100, y: 100 }],
    ['b', { x: 400, y: 400 }],
  ]),
  wire = { from: 'a', to: 'b', points: [] };
const check = (route) => {
  assert.deepEqual(route[0], ports.get('a'));
  assert.deepEqual(route.at(-1), ports.get('b'));
  for (let i = 1; i < route.length; i++)
    assert.ok(
      route[i - 1].x === route[i].x || route[i - 1].y === route[i].y,
      'segment stays orthogonal',
    );
};
test('automatic route has orthogonal bends and pinned electrical terminals', () => {
  const r = wireRoute(wire, ports);
  check(r);
  assert.deepEqual(r, [
    { x: 100, y: 100 },
    { x: 100, y: 260 },
    { x: 400, y: 260 },
    { x: 400, y: 400 },
  ]);
});
test('every segment can be moved without detaching either terminal', () => {
  const route = wireRoute(wire, ports);
  for (let i = 0; i < route.length - 1; i++) {
    const r = dragSegment(route, i, { x: 60, y: 80 });
    check(r);
    const w = { ...wire, points: r.slice(1, -1) };
    assert.deepEqual(wireRoute(w, ports), r);
  }
});
test('corner movement maintains right angles and endpoint positions', () => {
  const route = wireRoute(wire, ports);
  for (let i = 1; i < route.length - 1; i++) check(dragBend(route, i, { x: 80, y: -60 }));
});
test('a straight connection can be offset while retaining both port anchors', () => {
  const straight = [
    { x: 100, y: 100 },
    { x: 400, y: 100 },
  ];
  const moved = dragSegment(straight, 0, { x: 0, y: 80 });
  assert.deepEqual(moved, [
    { x: 100, y: 100 },
    { x: 100, y: 180 },
    { x: 400, y: 180 },
    { x: 400, y: 100 },
  ]);
});
test('adding a dogleg creates a movable detour and keeps endpoints fixed', () => {
  const route = wireRoute(wire, ports);
  for (let i = 0; i < route.length - 1; i++) {
    const r = addDogleg(route, i);
    check(r);
    assert.ok(r.length > route.length);
  }
});
test('wire endpoint follows a moved component without losing the saved route', () => {
  const route = dragSegment(wireRoute(wire, ports), 1, { x: 0, y: 40 });
  const w = { ...wire, points: route.slice(1, -1) };
  const movedPorts = new Map([
    ['a', { x: 140, y: 140 }],
    ['b', ports.get('b')],
  ]);
  const routed = wireRoute(w, movedPorts);
  assert.deepEqual(routed[0], movedPorts.get('a'));
  assert.deepEqual(routed.at(-1), ports.get('b'));
  assert.ok(routed.some((p) => p.y === 300));
});
test('nearest segment and simplification preserve usable handle geometry', () => {
  const route = wireRoute(wire, ports);
  assert.equal(nearestSegment(route, { x: 220, y: 261 }), 1);
  assert.deepEqual(
    simplifyRoute([
      { x: 0, y: 0 },
      { x: 0, y: 0 },
      { x: 0, y: 20 },
      { x: 0, y: 40 },
      { x: 40, y: 40 },
    ]),
    [
      { x: 0, y: 0 },
      { x: 0, y: 40 },
      { x: 40, y: 40 },
    ],
  );
});

test('dragged segments snap absolute position rather than the movement delta', () => {
  const r = [
      { x: 100, y: 100 },
      { x: 100, y: 250 },
      { x: 400, y: 250 },
      { x: 400, y: 400 },
    ],
    m = dragSegment(r, 1, { x: 0, y: 30 });
  assert.deepEqual(m, [
    { x: 100, y: 100 },
    { x: 100, y: 280 },
    { x: 400, y: 280 },
    { x: 400, y: 400 },
  ]);
  check(m);
});
test('moving bends snaps to the grid and keeps out-of-grid endpoint anchors intact', () => {
  const r = [
      { x: 105, y: 103 },
      { x: 105, y: 250 },
      { x: 400, y: 250 },
      { x: 400, y: 405 },
    ],
    m = dragBend(r, 1, { x: 13, y: 17 });
  assert.deepEqual(m[0], r[0]);
  assert.deepEqual(m.at(-1), r.at(-1));
  assert.ok(m.some((p) => p.x === 120 && p.y === 260));
  for (let i = 1; i < m.length; i++) assert.ok(m[i].x === m[i - 1].x || m[i].y === m[i - 1].y);
});
test('dogleg movable corners and auto-route middle align with the grid', () => {
  const route = wireRoute(wire, ports);
  assert.equal(route[1].y % 20, 0);
  const d = addDogleg(route, 1);
  for (const p of d.slice(1, -1)) assert.equal(p.x % 20, 0);
  assert.ok(d.some((p) => p.y === 300));
  check(d);
});
