// A bolted short circuit through a breaker or fuse: which device clears it. The model has no
// currents, so every short counts as far above the instantaneous setting, and discrimination is
// ideal: only the device nearest upstream of the fault opens, the rest of the circuit stays live.
import { catalog } from './catalog.js?v=69e9bb87';

const BREAKER =
    /^(breaker[234]?|motorBreaker[234]?|sim_(tm)?[bB]reaker\dp|sim_motorBreaker\dp|sim_rcboBreaker\dp|consumerUnit)$/,
  FUSE = /^(fuse[234]?|fuseSwitch[234]?|sim_fuse\dp|sim_fuseSwitch\dpn?)$/;
export const SHORT = 'ลัดวงจร: ';

// What can open in a device now: [{ way, name, open(v) }], open() giving the setting after it.
function openings(c, rt) {
  const v = Number(rt.manual[c.id] ?? c.initial ?? 0);
  if (c.type === 'consumerUnit6') {
    if (!(v & 64)) return [];
    return [6, 0, 1, 2, 3, 4, 5]
      .filter((i) => v & (1 << i))
      .map((i) => ({
        way: i,
        name: `${c.tag || 'CU'} ${i === 6 ? 'เมน' : 'วงจรย่อย ' + (i + 1)}`,
        open: (now) => now & ~(1 << i),
      }));
  }
  if (!BREAKER.test(c.type) && !FUSE.test(c.type)) return [];
  // A cartridge fuse is whole in frame 0 and blown in frame 1; breakers are closed in frame 1.
  const frames = catalog[c.type].reference?.contacts?.[0]?.enableFrames?.split(',').map(Number) || [
    0, 1,
  ];
  return frames[v]
    ? [{ way: 0, name: c.tag || catalog[c.type].name, open: () => frames.indexOf(0) }]
    : [];
}
const shorts = (solved) => solved.faults.filter((f) => f.message.startsWith(SHORT));
// Terminals that still have a phase or DC+: the more, the less of the circuit lost its supply.
const live = (solved) =>
  Object.values(solved.potentials).filter((p) => p.some((n) => /^(L|DC\+)/.test(n))).length;

// solve(manual) works out the circuit with these switch positions. Returns what opens,
// [{ id, way, value, name, fuse, text, nodes }] with the short each one clears, or null when no breaker or fuse can clear the short.
// Several shorts at once are cleared each by its own device: with everything open, the devices
// close again from the supply outwards, and those that would close onto a short stay open.
export function clearShort(doc, rt, solved, solve) {
  if (!shorts(solved).length) return null;
  const devices = doc.components.flatMap((c) =>
    openings(c, rt).map((o) => ({ ...o, id: c.id, fuse: FUSE.test(c.type) })),
  );
  if (!devices.length) return null;
  const settings = (open) => {
    const manual = { ...rt.manual };
    for (const d of open) {
      const c = doc.components.find((x) => x.id === d.id);
      manual[d.id] = d.open(Number(manual[d.id] ?? c.initial ?? 0));
    }
    return manual;
  };
  if (shorts(solve(settings(devices))).length) return null; // a short ahead of every device
  // The nearer a device is to the supply, the less stays live when it opens.
  const order = devices
    .map((d) => ({ d, left: live(solve(settings([d]))) }))
    .sort((a, b) => a.left - b.left);
  let open = devices;
  for (const { d } of order) {
    const rest = open.filter((o) => o !== d);
    if (!shorts(solve(settings(rest))).length) open = rest;
  }
  const manual = settings(open);
  return open.map((d) => {
    const own = open.length > 1 ? solve(settings(open.filter((o) => o !== d))) : solved,
      { id, way, name, fuse } = d;
    return {
      id,
      way,
      name,
      fuse,
      value: manual[id],
      text: shortText(own),
      nodes: shorts(own).map((f) => f.node),
    };
  });
}
function shortText(solved) {
  const names = new Set(
    shorts(solved).map((f) => f.message.slice(SHORT.length).split(' ↔ ').sort().join(' ↔ ')),
  );
  return [...names].sort((a, b) => a.length - b.length)[0];
}
