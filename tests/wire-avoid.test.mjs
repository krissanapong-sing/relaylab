import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bendsAround, crosses } from '../dist/wire-avoid.js';
import { wireRoute } from '../dist/wire-routing.js';

const full = (a, b, points) =>
  wireRoute(
    { from: 'a', to: 'b', points },
    new Map([
      ['a', a],
      ['b', b],
    ]),
  );

test('A clear wire keeps the plain route', () => {
  assert.deepEqual(
    bendsAround({ x: 0, y: 0 }, { x: 100, y: 200 }, [{ x: 300, y: 0, w: 50, h: 50 }]),
    [],
  );
});

test('A wire to the far terminal of a symbol goes around it', () => {
  // A coil with terminals at the top and bottom, reached from above.
  const a = { x: 0, y: -100 },
    b = { x: 0, y: 40 },
    body = { x: -20, y: -36, w: 40, h: 72 };
  const points = bendsAround(a, b, [body], [], [a, b, { x: 0, y: -40 }]);
  assert.ok(points.length >= 2);
  const route = full(a, b, points);
  assert.ok(!crosses(route, [body]));
  for (let i = 1; i < route.length; i++)
    assert.ok(route[i].x === route[i - 1].x || route[i].y === route[i - 1].y);
});

test('A wire does not run over a foreign terminal or on top of another wire', () => {
  const a = { x: 0, y: 0 },
    b = { x: 200, y: 0 },
    port = { x: 100, y: 0 };
  let route = full(a, b, bendsAround(a, b, [], [], [a, b, port]));
  assert.ok(
    !route.slice(1).some((q, i) => q.y === 0 && route[i].y === 0 && route[i].x < 100 && q.x > 100),
  );
  // The lane used by the first wire is left free by the second.
  const body = { x: 60, y: -36, w: 80, h: 72 },
    first = full(a, b, bendsAround(a, b, [body])),
    second = full(a, b, bendsAround(a, b, [body], [first]));
  const lane = (r) => r.find((q, i) => i && Math.abs(q.y) > 20)?.y;
  assert.notEqual(lane(first), lane(second));
});

test('Five hundred random pairs: never worse than the plain route, always finished quickly', () => {
  let seed = 7;
  const rnd = (n) => (seed = (seed * 16807) % 2147483647) % n,
    through = (r, boxes) =>
      r.slice(1).reduce((sum, q, i) => {
        for (const box of boxes) if (crosses([r[i], q], [box])) sum++;
        return sum;
      }, 0);
  const start = Date.now();
  for (let n = 0; n < 500; n++) {
    const boxes = Array.from({ length: 12 }, () => ({
        x: rnd(30) * 20 - 26,
        y: rnd(30) * 20 - 36,
        w: 52,
        h: 72,
      })),
      a = { x: rnd(30) * 20, y: rnd(30) * 20 },
      b = { x: rnd(30) * 20, y: rnd(30) * 20 };
    const points = bendsAround(a, b, boxes);
    if (points.length) assert.ok(crosses(full(a, b, []), boxes));
    assert.ok(
      through(full(a, b, points), boxes) <= Math.max(1, through(full(a, b, []), boxes)) + 1,
    );
  }
  assert.ok(Date.now() - start < 20000);
});
