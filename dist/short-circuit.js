// A bolted short circuit through a breaker or fuse: which device clears it. The model has no
// currents, so every short counts as far above the instantaneous setting, and discrimination is
// ideal: only the device nearest upstream of the fault opens, the rest of the circuit stays live.
import { catalog } from './catalog.js?v=69e9bb87';

const BREAKER =
    /^(breaker[234]?|motorBreaker[234]?|sim_(tm)?[bB]reaker\dp|sim_motorBreaker\dp|sim_rcboBreaker\dp|consumerUnit)$/,
  FUSE = /^(fuse[234]?|fuseSwitch[234]?|sim_fuse\dp|sim_fuseSwitch\dpn?)$/;
export const SHORT = 'ลัดวงจร: ';

// Settings of a device with one protective pole group open: [value, name] for each way to clear.
function openings(c, rt) {
  const v = Number(rt.manual[c.id] ?? c.initial ?? 0);
  if (c.type === 'consumerUnit6') {
    if (!(v & 64)) return [];
    return [
      ...[0, 1, 2, 3, 4, 5]
        .filter((i) => v & (1 << i))
        .map((i) => [v & ~(1 << i), `${c.tag || 'CU'} วงจรย่อย ${i + 1}`]),
      [v & ~64, `${c.tag || 'CU'} เมน`],
    ];
  }
  if (!BREAKER.test(c.type) && !FUSE.test(c.type)) return [];
  // A cartridge fuse is whole in frame 0 and blown in frame 1; breakers are closed in frame 1.
  const frames = catalog[c.type].reference?.contacts?.[0]?.enableFrames?.split(',').map(Number) || [
    0, 1,
  ];
  return frames[v] ? [[frames.indexOf(0), c.tag || catalog[c.type].name]] : [];
}
const shorts = (solved) => solved.faults.filter((f) => f.message.startsWith(SHORT));
// Terminals that still have a phase or DC+: the more, the less of the circuit lost its supply.
const live = (solved) =>
  Object.values(solved.potentials).filter((p) => p.some((n) => /^(L|DC\+)/.test(n))).length;

// solve(manual) works out the circuit with these switch positions. Returns the devices that open,
// [{ id, value, name, fuse }], or null when no breaker or fuse can clear the short.
export function clearShort(doc, rt, solved, solve) {
  const before = shorts(solved);
  if (!before.length) return null;
  const devices = doc.components.flatMap((c) =>
    openings(c, rt).map(([value, name]) => ({ id: c.id, value, name, fuse: FUSE.test(c.type) })),
  );
  if (!devices.length) return null;
  const manual = { ...rt.manual },
    opened = [];
  let left = before.length;
  while (left) {
    let best = null;
    for (const d of devices) {
      if (opened.some((o) => o.id === d.id)) continue;
      const next = solve({ ...manual, [d.id]: d.value }),
        n = shorts(next).length;
      if (n >= left) continue;
      const score = [n, -live(next)];
      if (
        !best ||
        score[0] < best.score[0] ||
        (score[0] === best.score[0] && score[1] < best.score[1])
      )
        best = { d, score };
    }
    if (!best) return null; // part of the short lies ahead of every device
    opened.push(best.d);
    manual[best.d.id] = best.d.value;
    left = best.score[0];
  }
  // A device opened early may turn out not to be needed.
  for (const d of [...opened])
    if (opened.length > 1) {
      const rest = Object.fromEntries(opened.filter((o) => o !== d).map((o) => [o.id, o.value]));
      if (!shorts(solve({ ...rt.manual, ...rest })).length) opened.splice(opened.indexOf(d), 1);
    }
  return opened;
}
export function shortText(solved) {
  const names = new Set(
    shorts(solved).map((f) => f.message.slice(SHORT.length).split(' ↔ ').sort().join(' ↔ ')),
  );
  return [...names].sort((a, b) => a.length - b.length)[0];
}
