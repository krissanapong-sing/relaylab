export function enclosedComponents(doc, a, b) {
  const left = Math.min(a.x, b.x),
    right = Math.max(a.x, b.x),
    top = Math.min(a.y, b.y),
    bottom = Math.max(a.y, b.y);
  return doc.components
    .filter((c) => c.x >= left && c.x <= right && c.y >= top && c.y <= bottom)
    .map((c) => c.id);
}
export function groupWirePositions(doc, selected) {
  return doc.wires
    .filter((w) => selected.has(w.from.split(':')[0]) && selected.has(w.to.split(':')[0]))
    .map((w) => ({ id: w.id, points: w.points.map((p) => ({ ...p })) }));
}
export function translateGroupWires(doc, positions, dx, dy) {
  for (const original of positions) {
    const w = doc.wires.find((w) => w.id === original.id);
    if (w) w.points = original.points.map((p) => ({ x: p.x + dx, y: p.y + dy }));
  }
}
