// Hints that do not stop the simulation: the circuit is not dangerous, but it does not do what
// the student expects and nothing on the sheet says why.
import { catalog, coilTypes } from './catalog.js?v=860c7d7e';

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

  // 1. Loads in series: one after the other between two supply potentials, through a net that
  // no supply reaches. Loads that lead nowhere are peeled off first.
  let chain = loads
    .filter((c) => !powered[c.id])
    .map((c) => ({ c, ends: [0, 1].map((i) => supply(key(c, i)) || netOf(key(c, i))) }))
    .filter(({ ends }) => ends[0] !== ends[1]);
  const isSupply = (end) => !end.includes(':');
  for (let size = -1; size !== chain.length;) {
    size = chain.length;
    const uses = new Map();
    for (const { ends } of chain) for (const e of ends) uses.set(e, (uses.get(e) || 0) + 1);
    chain = chain.filter(({ ends }) => ends.every((e) => isSupply(e) || uses.get(e) > 1));
  }
  while (chain.length) {
    const group = [chain.shift()],
      supplies = new Set();
    for (const g of group)
      for (const e of g.ends)
        if (isSupply(e)) supplies.add(e);
        else {
          group.push(...chain.filter((x) => x.ends.includes(e)));
          chain = chain.filter((x) => !x.ends.includes(e));
        }
    if (supplies.size > 1 && group.length > 1)
      notices.push({
        node: key(group[0].c, 0),
        message: `${names(group.map((g) => g.c))} ต่ออนุกรมกัน แรงดันจึงถูกแบ่ง แต่ละตัวได้ไม่เต็มพิกัด (ของจริงหลอดไส้จะหรี่ คอยล์อาจไม่ดึง) · ถ้าต้องการให้ทำงานเต็มที่ ให้ต่อขนานกัน`,
      });
  }

  // 2. A load wired on one side only can never have a complete circuit.
  const wired = new Set(doc.wires.flatMap((w) => [w.from, w.to]));
  for (const c of loads)
    if (wired.has(key(c, 0)) !== wired.has(key(c, 1)))
      notices.push({
        node: key(c, wired.has(key(c, 0)) ? 1 : 0),
        message: `${names([c])} ต่อสายไว้ขั้วเดียว วงจรจึงไม่ครบ · ต่ออีกขั้วกลับแหล่งจ่าย`,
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
  return notices;
}
