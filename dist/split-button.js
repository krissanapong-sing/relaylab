import { component } from './catalog.js?v=69e9bb87';

export function isLinkedButton(c) {
  return !!c?.buttonPair && ['sim_buttonNO', 'sim_buttonNC'].includes(c.type);
}
export function buttonMembers(doc, c) {
  return isLinkedButton(c)
    ? doc.components.filter((p) => isLinkedButton(p) && p.buttonPair === c.buttonPair)
    : [c];
}
export function splitButton(doc, original, spread = 20) {
  const angle = (original.rotation * Math.PI) / 180,
    dx = Math.round(Math.cos(angle) * spread),
    dy = Math.round(Math.sin(angle) * spread);
  const pair = crypto.randomUUID();
  const halves = ['sim_buttonNC', 'sim_buttonNO'].map((type, i) => {
    const side = i === 0 ? -1 : 1;
    return {
      ...original,
      type,
      id: i === 0 ? original.id : crypto.randomUUID(),
      buttonPair: pair,
      x: original.x + side * dx,
      y: original.y + side * dy,
    };
  });
  doc.components.splice(doc.components.indexOf(original), 1, ...halves);
  for (const w of doc.wires)
    for (const end of ['from', 'to']) {
      const [id, pin] = w[end].split(':');
      if (id === original.id && Number(pin) >= 2) w[end] = halves[1].id + ':' + (Number(pin) - 2);
    }
  return halves;
}
// Live supplies stand at the top of a ladder diagram, as in every built-in example: their
// terminal points down, so the first wire does not run back through the symbol.
const TOP_SUPPLIES = /^sim_source(Plus|L[123]|L1L2L3N?)$/;
export function placeDevice(doc, type, x, y) {
  const c = component(type === 'splitButtonPair' ? 'sim_buttonNONC' : type, x, y, doc.components);
  if (TOP_SUPPLIES.test(type)) c.rotation = 180;
  doc.components.push(c);
  return type === 'splitButtonPair' ? splitButton(doc, c, 60)[0] : c;
}
export function copySelection(doc, selected) {
  const ids = new Set(selected);
  for (const c of doc.components)
    if (selected.has(c.id) && isLinkedButton(c)) {
      for (const member of buttonMembers(doc, c)) ids.add(member.id);
    }
  const pairs = new Map(),
    map = new Map(),
    copies = [];
  for (const c of doc.components.filter((c) => ids.has(c.id))) {
    const copy = { ...c, id: crypto.randomUUID(), x: c.x + 60, y: c.y + 60 };
    if (isLinkedButton(c)) {
      if (!pairs.has(c.buttonPair))
        pairs.set(c.buttonPair, {
          id: crypto.randomUUID(),
          tag: component(c.type, 0, 0, [...doc.components, ...copies]).tag,
        });
      const pair = pairs.get(c.buttonPair);
      copy.buttonPair = pair.id;
      copy.tag = pair.tag;
    }
    map.set(c.id, copy.id);
    copies.push(copy);
  }
  const wires = doc.wires
    .filter((w) => map.has(w.from.split(':')[0]) && map.has(w.to.split(':')[0]))
    .map((w) => ({
      ...w,
      id: crypto.randomUUID(),
      from: w.from.replace(w.from.split(':')[0], map.get(w.from.split(':')[0])),
      to: w.to.replace(w.to.split(':')[0], map.get(w.to.split(':')[0])),
      points: w.points.map((p) => ({ x: p.x + 60, y: p.y + 60 })),
    }));
  doc.components.push(...copies);
  doc.wires.push(...wires);
  return copies;
}
