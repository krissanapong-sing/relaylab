// Hints that do not stop the simulation: the circuit is not dangerous, but it does not do what
// the student expects and nothing on the sheet says why.
import { catalog, coilTypes } from './catalog.js?v=f8ea7801';
import { oneSideText, seriesGroups, seriesText } from './series-loads.js?v=da9c799c';

const key = (c, i) => c.id + ':' + i;
// Two-terminal loads that need the full supply voltage across them.
const LOAD = new Set([
  'lamp',
  'blinkLamp',
  'buildingLamp',
  'incandescentLamp',
  'ledLampAC',
  'buzzer',
  'solenoid',
  ...coilTypes,
]);
const isLoad = (c, kind) => catalog[c.type].terminals.length === 2 && LOAD.has(kind(c));
const names = (cs) => cs.map((c) => c.tag || catalog[c.type].name).join(' กับ ');

export function circuitNotices(doc, { adj, potentials, powered, kind, peTerminals }) {
  const notices = [],
    loads = doc.components.filter((c) => isLoad(c, kind));

  // Nets: terminals joined by wires and closed contacts.
  const net = new Map();
  const netOf = (k) => {
    if (net.has(k)) return net.get(k);
    const queue = [k];
    net.set(k, k);
    while (queue.length)
      for (const n of adj.get(queue.pop()) || [])
        if (!net.has(n)) {
          net.set(n, k);
          queue.push(n);
        }
    return k;
  };
  const supply = (k) => [...(potentials[k] || [])].sort().join('+');

  // 1. Loads in series.
  const waiting = loads
    .filter((c) => !powered[c.id])
    .map((c) => ({ c, ends: [0, 1].map((i) => supply(key(c, i)) || netOf(key(c, i))) }));
  for (const group of seriesGroups(waiting, (end) => !end.includes(':')))
    notices.push({ node: key(group[0], 0), message: seriesText(names(group)) });

  // 2. A load wired on one side only can never have a complete circuit.
  const wired = new Set(doc.wires.flatMap((w) => [w.from, w.to]));
  for (const c of loads)
    if (wired.has(key(c, 0)) !== wired.has(key(c, 1)))
      notices.push({
        node: key(c, wired.has(key(c, 0)) ? 1 : 0),
        message: oneSideText(names([c])),
      });

  // 3. A motor that runs without its protective earth.
  // (Not for a DC motor at extra-low voltage: only where a phase reaches it.)
  const onMains = (c) => catalog[c.type].terminals.some((_, i) => /L[123]/.test(supply(key(c, i))));
  for (const c of doc.components)
    if (powered[c.id] && onMains(c) && /motor/i.test(kind(c)) && !/breaker/i.test(kind(c)))
      for (const i of peTerminals(c.type))
        if (!potentials[key(c, i)]?.size)
          notices.push({
            node: key(c, i),
            message: `มอเตอร์ ${c.tag} เดินอยู่แต่ยังไม่ได้ต่อ PE · ถ้าฉนวนชำรุด โครงมอเตอร์จะมีไฟ`,
          });

  // 4. Two coils with one name: the contacts follow either of them. (A latching relay has a
  // set and a reset coil of the same name.)
  const coils = new Map();
  for (const c of doc.components)
    if (c.tag && coilTypes.has(c.type) && !/^latch/.test(c.type))
      coils.set(c.tag, [...(coils.get(c.tag) || []), c]);
  for (const [tag, same] of coils)
    if (same.length > 1)
      notices.push({
        node: key(same[1], 0),
        message: `มีคอยล์ชื่อ ${tag} ซ้ำกัน ${same.length} ตัว · หน้าสัมผัส ${tag} จะทำงานเมื่อคอยล์ตัวใดตัวหนึ่งทำงาน · ตั้งชื่อคอยล์ให้ไม่ซ้ำกัน`,
      });
  return notices;
}
