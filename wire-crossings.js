import { wireRoute, routePath } from './wire-routing.js?v=cc7fc65c';
// A bridge changes only the drawing; electrical endpoints and editable routes stay intact.
export function crossingPlan(wires, ports, scale = 1) {
  const routes = new Map(wires.map((w) => [w.id, wireRoute(w, ports)])),
    horizontal = [],
    vertical = [],
    bridges = new Map(wires.map((w) => [w.id, []]));
  const net = wireNets(wires),
    sameNet = (a, b) => net.get(a) === net.get(b);
  for (const [id, route] of routes)
    for (let i = 0; i < route.length - 1; i++) {
      const a = route[i],
        b = route[i + 1],
        s = { id, i, a, b };
      if (a.y === b.y && a.x !== b.x) horizontal.push(s);
      else if (a.x === b.x && a.y !== b.y) vertical.push(s);
    }
  for (const h of horizontal) {
    const xs = new Set();
    for (const v of vertical) {
      if (h.id === v.id) continue;
      const x = v.a.x,
        y = h.a.y;
      if (sameNet(h.id, v.id) && (y === v.a.y || y === v.b.y)) continue;
      if (
        x > Math.min(h.a.x, h.b.x) &&
        x < Math.max(h.a.x, h.b.x) &&
        y >= Math.min(v.a.y, v.b.y) &&
        y <= Math.max(v.a.y, v.b.y)
      )
        xs.add(x);
    }
    const sorted = [...xs].sort((a, b) => a - b);
    sorted.forEach((x, i) => {
      const r = Math.min(
        7 / scale,
        (x - Math.min(h.a.x, h.b.x)) * 0.8,
        (Math.max(h.a.x, h.b.x) - x) * 0.8,
        i ? (x - sorted[i - 1]) * 0.4 : Infinity,
        i < sorted.length - 1 ? (sorted[i + 1] - x) * 0.4 : Infinity,
      );
      if (r > 0.01) bridges.get(h.id).push({ segment: h.i, x, y: h.a.y, r });
    });
  }
  const paths = new Map();
  for (const [id, route] of routes) {
    if (!route.length) {
      paths.set(id, '');
      continue;
    }
    let path = `M${route[0].x} ${route[0].y}`;
    for (let i = 0; i < route.length - 1; i++) {
      const a = route[i],
        b = route[i + 1],
        sign = Math.sign(b.x - a.x);
      for (const p of bridges
        .get(id)
        .filter((p) => p.segment === i)
        .sort((p, q) => sign * (p.x - q.x))) {
        path += `L${p.x - sign * p.r} ${p.y}A${p.r} ${p.r} 0 0 ${sign > 0 ? 1 : 0} ${p.x + sign * p.r} ${p.y}`;
      }
      path += `L${b.x} ${b.y}`;
    }
    paths.set(id, bridges.get(id).length ? path : routePath(route));
  }
  return { paths, bridges };
}
export function bridgeArc({ x, y, r }) {
  return `M${x - r} ${y}A${r} ${r} 0 0 1 ${x + r} ${y}`;
}

// Wires that share a terminal (directly or through other wires) carry the same potential.
export function wireNets(wires) {
  const parent = new Map(),
    find = (k) => {
      while (parent.get(k) !== k) {
        parent.set(k, parent.get(parent.get(k)));
        k = parent.get(k);
      }
      return k;
    },
    add = (k) => {
      if (!parent.has(k)) parent.set(k, k);
    };
  for (const w of wires) {
    add(w.from);
    add(w.to);
    parent.set(find(w.from), find(w.to));
  }
  return new Map(wires.map((w) => [w.id, find(w.from)]));
}
// A branch point is drawn wherever same-potential routes meet in three or four directions away from a terminal,
// so a ladder rung that leaves a shared bus shows the usual connection dot.
export function branchDots(wires, ports) {
  const net = wireNets(wires),
    segments = [];
  for (const w of wires) {
    const route = wireRoute(w, ports);
    for (let i = 0; i < route.length - 1; i++) {
      const a = route[i],
        b = route[i + 1];
      if (a.x !== b.x || a.y !== b.y) segments.push({ net: net.get(w.id), a, b });
    }
  }
  const candidates = new Map();
  for (const s of segments)
    for (const p of [s.a, s.b])
      candidates.set(s.net + '|' + p.x + ',' + p.y, { net: s.net, x: p.x, y: p.y });
  const terminals = new Set([...ports.values()].map((p) => p.x + ',' + p.y)),
    dots = [];
  for (const c of candidates.values()) {
    if (terminals.has(c.x + ',' + c.y)) continue;
    const dirs = new Set();
    for (const s of segments) {
      if (s.net !== c.net) continue;
      const { a, b } = s;
      if (a.x === b.x && a.x === c.x && c.y >= Math.min(a.y, b.y) && c.y <= Math.max(a.y, b.y)) {
        if (Math.min(a.y, b.y) < c.y) dirs.add('u');
        if (Math.max(a.y, b.y) > c.y) dirs.add('d');
      } else if (
        a.y === b.y &&
        a.y === c.y &&
        c.x >= Math.min(a.x, b.x) &&
        c.x <= Math.max(a.x, b.x)
      ) {
        if (Math.min(a.x, b.x) < c.x) dirs.add('l');
        if (Math.max(a.x, b.x) > c.x) dirs.add('r');
      }
    }
    if (dirs.size >= 3) dots.push({ x: c.x, y: c.y });
  }
  return dots;
}
// A shared terminal needs its own dot only when its wires leave in different directions;
// wires that run together and split further on get a branch dot there instead.
export function splitsAtTerminal(wires, ports, key) {
  const here = ports.get(key);
  if (!here) return false;
  const dirs = new Set();
  for (const w of wires) {
    if (w.from !== key && w.to !== key) continue;
    let route = wireRoute(w, ports);
    if (w.to === key) route = [...route].reverse();
    const next = route.find((p) => p.x !== here.x || p.y !== here.y);
    if (next) dirs.add(Math.sign(next.x - here.x) + ',' + Math.sign(next.y - here.y));
  }
  return dirs.size > 1;
}
