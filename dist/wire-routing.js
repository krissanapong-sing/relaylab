const same = (a, b) => a.x === b.x && a.y === b.y;
export const GRID_SIZE = 20;
export const snapToGrid = (value, grid = GRID_SIZE) => Math.round(value / grid) * grid;
export function simplifyRoute(points) {
  const result = [];
  for (const point of points) {
    const p = { x: point.x, y: point.y };
    if (result.length && same(result.at(-1), p)) continue;
    result.push(p);
    while (result.length >= 3) {
      const [a, b, c] = result.slice(-3);
      if ((a.x === b.x && b.x === c.x) || (a.y === b.y && b.y === c.y))
        result.splice(result.length - 2, 1);
      else break;
    }
  }
  return result;
}
export function wireRoute(w, ports) {
  const a = ports.get(w.from),
    b = ports.get(w.to);
  if (!a || !b) return [];
  const points = [a, ...(w.points || []), b],
    out = [a];
  for (let i = 1; i < points.length; i++) {
    const start = points[i - 1],
      end = points[i];
    if (start.x !== end.x && start.y !== end.y) {
      if (i === points.length - 1 && !w.points?.length) {
        const mid = snapToGrid((start.y + end.y) / 2);
        out.push({ x: start.x, y: mid }, { x: end.x, y: mid });
      } else out.push({ x: end.x, y: start.y });
    }
    out.push(end);
  }
  return simplifyRoute(out);
}
export function routePath(points) {
  return points.length ? 'M' + points.map((p) => p.x + ' ' + p.y).join('L') : '';
}
export function dragSegment(route, index, delta) {
  if (index < 0 || index >= route.length - 1) return route;
  const a = route[index],
    b = route[index + 1],
    horizontal = a.y === b.y;
  const axis = snapToGrid(horizontal ? a.y + delta.y : a.x + delta.x),
    movedA = horizontal ? { x: a.x, y: axis } : { x: axis, y: a.y },
    movedB = horizontal ? { x: b.x, y: axis } : { x: axis, y: b.y };
  return simplifyRoute([
    ...(index === 0 ? [route[0]] : route.slice(0, index)),
    movedA,
    movedB,
    ...(index === route.length - 2 ? [route.at(-1)] : route.slice(index + 2)),
  ]);
}
export function dragBend(route, index, delta) {
  if (index <= 0 || index >= route.length - 1) return route;
  const a = route[index - 1],
    b = route[index],
    c = route[index + 1],
    moved = { x: snapToGrid(b.x + delta.x), y: snapToGrid(b.y + delta.y) };
  const before = a.x === b.x ? { x: moved.x, y: a.y } : { x: a.x, y: moved.y },
    after = b.x === c.x ? { x: moved.x, y: c.y } : { x: c.x, y: moved.y };
  return simplifyRoute([
    ...(index === 1 ? [route[0]] : route.slice(0, index - 1)),
    before,
    moved,
    after,
    ...(index === route.length - 2 ? [route.at(-1)] : route.slice(index + 2)),
  ]);
}
export function nearestSegment(route, p) {
  let best = 0,
    distance = Infinity;
  for (let i = 0; i < route.length - 1; i++) {
    const a = route[i],
      b = route[i + 1],
      x = Math.max(Math.min(a.x, b.x), Math.min(Math.max(a.x, b.x), p.x)),
      y = Math.max(Math.min(a.y, b.y), Math.min(Math.max(a.y, b.y), p.y)),
      d = Math.hypot(x - p.x, y - p.y);
    if (d < distance) {
      distance = d;
      best = i;
    }
  }
  return best;
}
export function addDogleg(route, index) {
  if (route.length < 2) return route;
  if (index === undefined) {
    let length = -1;
    route.slice(0, -1).forEach((a, i) => {
      const b = route[i + 1],
        l = Math.hypot(a.x - b.x, a.y - b.y);
      if (l > length) {
        length = l;
        index = i;
      }
    });
  }
  const a = route[index],
    b = route[index + 1],
    horizontal = a.y === b.y,
    mid = horizontal ? (a.x + b.x) / 2 : (a.y + b.y) / 2,
    direction = horizontal ? Math.sign(b.x - a.x) : Math.sign(b.y - a.y),
    half = Math.max(10, Math.min(20, Math.hypot(a.x - b.x, a.y - b.y) / 4));
  const near = snapToGrid(mid - direction * half),
    far = snapToGrid(mid + direction * half),
    other = near === far ? far + direction * GRID_SIZE : far,
    bump = horizontal
      ? [
          { x: near, y: a.y },
          { x: near, y: snapToGrid(a.y + 40) },
          { x: other, y: snapToGrid(a.y + 40) },
          { x: other, y: a.y },
        ]
      : [
          { x: a.x, y: near },
          { x: snapToGrid(a.x + 40), y: near },
          { x: snapToGrid(a.x + 40), y: other },
          { x: a.x, y: other },
        ];
  return simplifyRoute([...route.slice(0, index + 1), ...bump, ...route.slice(index + 1)]);
}
