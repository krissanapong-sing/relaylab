// Finds a way around the symbols for a wire the student joined without drawing its bends.
// The plain route is kept whenever it is clear, so ordinary circuits look as before.
import { simplifyRoute, snapToGrid, wireRoute } from './wire-routing.js?v=cc7fc65c';

const GAP = 20, // the wire keeps one grid step from a symbol
  BEND = 30, // a bend costs as much as this length of wire
  THROUGH = 1000, // crossing a symbol: only when there is no other way (a port inside its box)
  ALONG = 12; // running on top of another wire, per grid step: the two would look joined

const segments = (route) => route.slice(1).map((b, i) => [route[i], b]);
// Length of a segment inside a box (its border does not count).
function inside(a, b, box) {
  const x = Math.min(Math.max(a.x, b.x), box.x + box.w) - Math.max(Math.min(a.x, b.x), box.x),
    y = Math.min(Math.max(a.y, b.y), box.y + box.h) - Math.max(Math.min(a.y, b.y), box.y);
  if (a.x === b.x) return a.x > box.x && a.x < box.x + box.w && y > 1 ? y : 0;
  return a.y > box.y && a.y < box.y + box.h && x > 1 ? x : 0;
}
function along(a, b, [c, d]) {
  if (a.x === b.x && c.x === d.x && a.x === c.x)
    return (
      Math.min(Math.max(a.y, b.y), Math.max(c.y, d.y)) -
      Math.max(Math.min(a.y, b.y), Math.min(c.y, d.y))
    );
  if (a.y === b.y && c.y === d.y && a.y === c.y)
    return (
      Math.min(Math.max(a.x, b.x), Math.max(c.x, d.x)) -
      Math.max(Math.min(a.x, b.x), Math.min(c.x, d.x))
    );
  return 0;
}
export const crosses = (route, boxes) =>
  segments(route).some(([a, b]) => boxes.some((box) => inside(a, b, box) > 0));

// from, to: ports {x, y}; symbols: {x, y, w, h}; others: routes of the other wires; ports: every
// terminal on the sheet (a wire over a foreign terminal looks joined to it).
// Returns the bend points, [] when the plain route is clear or nothing better exists.
export function bendsAround(from, to, symbols, others = [], ports = []) {
  const same = (p, q) => Math.abs(p.x - q.x) < 6 && Math.abs(p.y - q.y) < 6,
    boxes = [
      ...symbols,
      ...ports
        .filter((p) => !same(p, from) && !same(p, to))
        .map((p) => ({ x: p.x - 6, y: p.y - 6, w: 12, h: 12, port: true })),
    ];
  const plain = wireRoute(
    { from: 'a', to: 'b', points: [] },
    new Map([
      ['a', from],
      ['b', to],
    ]),
  );
  if (!crosses(plain, boxes)) return [];
  // Only what lies near the two ends matters; a large sheet must not slow the wiring down.
  const reach = 260,
    left = Math.min(from.x, to.x) - reach,
    right = Math.max(from.x, to.x) + reach,
    top = Math.min(from.y, to.y) - reach,
    bottom = Math.max(from.y, to.y) + reach;
  const near = boxes.filter(
      (b) => b.x < right && b.x + b.w > left && b.y < bottom && b.y + b.h > top,
    ),
    lanes = others
      .flatMap(segments)
      .filter(
        ([a, b]) =>
          Math.min(a.x, b.x) < right &&
          Math.max(a.x, b.x) > left &&
          Math.min(a.y, b.y) < bottom &&
          Math.max(a.y, b.y) > top,
      );
  const axis = (p, q, low, size) => {
    const v = new Set([p, q, snapToGrid((p + q) / 2)]);
    for (const b of near) {
      if (b.port) {
        const c = snapToGrid(b[low] + 6);
        v.add(c - GAP).add(c + GAP);
        continue;
      }
      const a = Math.floor((b[low] - 1) / GAP) * GAP,
        z = Math.ceil((b[low] + b[size] + 1) / GAP) * GAP;
      for (const k of [0, 1, 2]) v.add(a - k * GAP).add(z + k * GAP);
    }
    return [...v].sort((m, n) => m - n);
  };
  const xs = axis(from.x, to.x, 'x', 'w').filter((x) => x >= left && x <= right),
    ys = axis(from.y, to.y, 'y', 'h').filter((y) => y >= top && y <= bottom),
    nx = xs.length,
    at = (i, j) => ({ x: xs[i], y: ys[j] });
  if (nx * ys.length > 12000) return [];
  const cost = (a, b) => {
    let c = Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
    for (const box of near) {
      c += THROUGH * (inside(a, b, box) / 10);
      // Hugging a symbol runs over its name and numbers: a little further out reads better.
      if (!box.port)
        c += inside(a, b, { x: box.x - 16, y: box.y - 16, w: box.w + 32, h: box.h + 32 });
    }
    for (const lane of lanes) c += (Math.max(0, along(a, b, lane)) / GAP) * ALONG;
    return c;
  };
  // Shortest path over the grid of candidate lines; the state includes the direction of travel.
  const start = (ys.indexOf(from.y) * nx + xs.indexOf(from.x)) * 2,
    goal = ys.indexOf(to.y) * nx + xs.indexOf(to.x),
    best = new Map([
      [start, 0],
      [start + 1, 0],
    ]),
    previous = new Map(),
    heap = [
      [0, start],
      [0, start + 1],
    ];
  const push = (item) => {
    let i = heap.push(item) - 1;
    while (i) {
      const p = (i - 1) >> 1;
      if (heap[p][0] <= heap[i][0]) break;
      [heap[p], heap[i]] = [heap[i], heap[p]];
      i = p;
    }
  };
  const pop = () => {
    const first = heap[0],
      last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      for (let i = 0; ;) {
        let s = i;
        for (const k of [2 * i + 1, 2 * i + 2])
          if (k < heap.length && heap[k][0] < heap[s][0]) s = k;
        if (s === i) break;
        [heap[s], heap[i]] = [heap[i], heap[s]];
        i = s;
      }
    }
    return first;
  };
  let end = null;
  while (heap.length) {
    const [d, state] = pop();
    if (d > best.get(state)) continue;
    const node = state >> 1,
      vertical = state & 1;
    if (node === goal) {
      end = state;
      break;
    }
    const i = node % nx,
      j = (node - i) / nx;
    for (const [di, dj, v] of [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 1],
      [0, -1, 1],
    ]) {
      const ni = i + di,
        nj = j + dj;
      if (ni < 0 || nj < 0 || ni >= nx || nj >= ys.length) continue;
      const next = (nj * nx + ni) * 2 + v,
        total = d + cost(at(i, j), at(ni, nj)) + (v === vertical ? 0 : BEND);
      if (total < (best.get(next) ?? Infinity) - 1e-9) {
        best.set(next, total);
        previous.set(next, state);
        push([total, next]);
      }
    }
  }
  if (end === null) return [];
  const path = [];
  for (let s = end; s !== undefined; s = previous.get(s)) {
    const node = s >> 1,
      i = node % nx;
    path.unshift(at(i, (node - i) / nx));
  }
  const route = simplifyRoute(path),
    through = (r) =>
      segments(r).reduce(
        (sum, [a, b]) => sum + near.reduce((n, box) => n + inside(a, b, box), 0),
        0,
      );
  return through(route) < through(plain) ? route.slice(1, -1) : [];
}

// Where the drawn symbols are, in sheet units, measured from the page: [{x, y, w, h}].
// `parts` are the symbols' own elements inside `layer`; names and terminal numbers do not count.
export function symbolBoxes(layer, parts) {
  const m = layer.getScreenCTM();
  if (!m?.a || !m.d) return [];
  const boxes = [];
  for (const part of parts) {
    let l = Infinity,
      t = Infinity,
      r = -Infinity,
      b = -Infinity;
    for (const e of part.querySelectorAll('path,rect,circle,ellipse,line,polyline,polygon')) {
      const q = e.getBoundingClientRect();
      if (!q.width && !q.height) continue;
      l = Math.min(l, q.left);
      r = Math.max(r, q.right);
      t = Math.min(t, q.top);
      b = Math.max(b, q.bottom);
    }
    if (l > r) continue;
    // Exhaust triangles and leads may reach past a terminal: the box ends at the terminal there.
    for (const e of part.closest('[data-component],[data-part]')?.querySelectorAll('[data-port]') ||
      []) {
      const q = e.getBoundingClientRect(),
        px = q.left + q.width / 2,
        py = q.top + q.height / 2;
      if (!q.width || px <= l || px >= r || py <= t || py >= b) continue;
      const edge = Math.min(px - l, r - px, py - t, b - py);
      if (edge > 32 * m.a) continue;
      if (edge === py - t) t = py;
      else if (edge === b - py) b = py;
      else if (edge === px - l) l = px;
      else r = px;
    }
    // A little less than the drawing, so that a wire may start at a terminal on its edge.
    const x = (l - m.e) / m.a + 4,
      y = (t - m.f) / m.d + 4,
      w = (r - l) / m.a - 8,
      h = (b - t) / m.d - 8;
    if (w > 0 && h > 0) boxes.push({ x, y, w, h });
  }
  return boxes;
}
