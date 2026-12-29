import { nearestSegment, simplifyRoute } from './wire-routing.js?v=cc7fc65c';
import { wireRoute } from './wire-routing.js?v=cc7fc65c';
import { component } from './catalog.js?v=860c7d7e';

// Distances are measured in screen pixels so touch targets survive zooming.
export function nearestPort(ports, point, scale, radius = 22) {
  let best = null,
    distance = radius;
  for (const port of ports.values()) {
    const d = Math.hypot(port.x - point.x, port.y - point.y) * scale;
    if (d < distance) {
      best = port;
      distance = d;
    }
  }
  return best;
}
export function nearestWire(wires, ports, point, scale, radius = 10) {
  let best = null,
    distance = radius;
  for (const w of wires) {
    const route = wireRoute(w, ports),
      i = nearestSegment(route, point),
      a = route[i],
      b = route[i + 1];
    if (!a || !b) continue;
    const x = Math.max(Math.min(a.x, b.x), Math.min(Math.max(a.x, b.x), point.x)),
      y = Math.max(Math.min(a.y, b.y), Math.min(Math.max(a.y, b.y), point.y)),
      d = Math.hypot(point.x - x, point.y - y) * scale;
    if (d < distance) {
      best = w;
      distance = d;
    }
  }
  return best;
}
export function overlappingWires(wire, wires, ports) {
  const segments = (r) => r.slice(1).map((b, i) => [r[i], b]);
  const target = segments(wireRoute(wire, ports));
  return wires.filter(
    (w) =>
      w.id !== wire.id &&
      segments(wireRoute(w, ports)).some(([c, d]) =>
        target.some(([a, b]) =>
          a.y === b.y && c.y === d.y && a.y === c.y
            ? Math.min(Math.max(a.x, b.x), Math.max(c.x, d.x)) >
              Math.max(Math.min(a.x, b.x), Math.min(c.x, d.x))
            : a.x === b.x &&
              c.x === d.x &&
              a.x === c.x &&
              Math.min(Math.max(a.y, b.y), Math.max(c.y, d.y)) >
                Math.max(Math.min(a.y, b.y), Math.min(c.y, d.y)),
        ),
      ),
  );
}

export function splitRoute(route, point, grid = 20) {
  const index = nearestSegment(route, point),
    a = route[index],
    b = route[index + 1];
  if (!a || !b) return null;
  const clamp = (v, l, h) => Math.max(Math.min(l, h), Math.min(Math.max(l, h), v));
  const p =
    a.y === b.y
      ? { x: clamp(Math.round(point.x / grid) * grid, a.x, b.x), y: a.y }
      : { x: a.x, y: clamp(Math.round(point.y / grid) * grid, a.y, b.y) };
  return {
    point: p,
    head: simplifyRoute([...route.slice(0, index + 1), p]),
    tail: simplifyRoute([p, ...route.slice(index + 1)]),
  };
}

// An explicit junction joins the wires through this point. Mere overlap never does.
export function insertWireJunction(doc, wire, ports, point) {
  const split = splitRoute(wireRoute(wire, ports), point);
  if (!split) return null;
  const p = split.point,
    same = (q) => q && q.x === p.x && q.y === p.y;
  let junction = doc.components.find((c) => c.type === 'wireJunction' && same(c));
  let port = junction?.id + ':0';
  if (!junction) {
    for (const key of [wire.from, wire.to]) if (same(ports.get(key))) return key;
    junction = component('wireJunction', p.x, p.y, doc.components);
    doc.components.push(junction);
    port = junction.id + ':0';
  }
  const originals = [...doc.wires];
  for (const w of originals) {
    const route = wireRoute(w, ports);
    if (route.length < 2) continue;
    const i = nearestSegment(route, p),
      a = route[i],
      b = route[i + 1];
    if (
      !a ||
      !b ||
      p.x < Math.min(a.x, b.x) ||
      p.x > Math.max(a.x, b.x) ||
      p.y < Math.min(a.y, b.y) ||
      p.y > Math.max(a.y, b.y)
    )
      continue;
    if (same(route[0]) || same(route.at(-1))) {
      const endpoint = same(route[0]) ? w.from : w.to;
      if (
        endpoint !== port &&
        !doc.wires.some(
          (v) => (v.from === port && v.to === endpoint) || (v.to === port && v.from === endpoint),
        )
      )
        doc.wires.push({ id: crypto.randomUUID(), from: port, to: endpoint, points: [] });
      continue;
    }
    const tail = w.to;
    w.to = port;
    w.points = simplifyRoute([...route.slice(0, i + 1), p]).slice(1, -1);
    doc.wires.push({
      id: crypto.randomUUID(),
      from: port,
      to: tail,
      points: simplifyRoute([p, ...route.slice(i + 1)]).slice(1, -1),
      ...(w.own && { own: true }),
    });
  }
  return port;
}
