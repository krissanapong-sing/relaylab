// N–PE bond of a TN-C-S installation (EIT/วสท., IEC 60364): one connection between N and PE at the
// main board, on the supply side of the main switch and of every RCD. That bond is correct wiring,
// not a short circuit; the same connection anywhere further downstream is a wiring mistake.
// Source: Metropolitan Electricity Authority, วิธีติดตั้งระบบสายดินที่ถูกต้อง, items 1–4
// (https://testmeaor.mea.or.th/content/detail/123/310/217).
import { catalog } from './catalog.js?v=69e9bb87';

const key = (c, i) => c.id + ':' + i;
// Terminals that belong to the N or the PE conductor whatever is wired to them.
const N_TERMINALS = {
  neutralBar: [0, 1, 2, 3],
  energyMeter: [2, 3],
  consumerUnit: [1, 3],
  consumerUnit6: [1, 9, 11, 12, 13, 14, 15],
};
const PE_TERMINALS = {
  earthBar: [0, 1, 2, 3],
  consumerUnit: [4, 5],
  consumerUnit6: [2, 10, 16, 17, 18, 19, 20],
};
// Parts whose inside is plain conductor: a path through them is not a switched pole.
const PASSIVE = new Set([
  'neutralBar',
  'earthBar',
  'energyMeter',
  'currentTransformer',
  'panelAmmeter',
  // A jumper at these has its own message below.
  'socketOutlet',
  'surgeProtector',
]);
const SWITCHED = { consumerUnit: [[1, 3]], consumerUnit6: [[1, 9]] };

function poles(c, adj) {
  if (SWITCHED[c.type]) return SWITCHED[c.type].map((p) => p.map((i) => key(c, i)));
  const d = catalog[c.type],
    t = d.reference?.info.type;
  if (PASSIVE.has(c.type) || d.shape === 'terminalBlock' || t === 'junction' || t === 'arrow')
    return [];
  const found = [];
  for (let i = 0; i < d.terminals.length; i++)
    for (let j = i + 1; j < d.terminals.length; j++) found.push([key(c, i), key(c, j)]);
  return found.filter(([a, b]) => adj.get(a)?.has(b));
}

// Separates N from PE again in every net where they are joined correctly, by editing `potentials`
// in place. Returns the faults for joints in the wrong place.
export function resolveBond(doc, { adj, potentials, sourceSeeds }) {
  const joined = Object.keys(potentials).filter(
    (k) => potentials[k].has('N') && potentials[k].has('PE'),
  );
  if (!joined.length) return [];
  const seeds = (name) => new Set(sourceSeeds.filter(([, n]) => n === name).map(([k]) => k)),
    nSeeds = seeds('N'),
    peSeeds = seeds('PE');
  const reaches = (start, targets, [a, b] = []) => {
    const seen = new Set([start]),
      queue = [start];
    while (queue.length) {
      const p = queue.pop();
      if (targets.has(p)) return true;
      for (const n of adj.get(p) || [])
        if (!seen.has(n) && !((p === a && n === b) || (p === b && n === a))) {
          seen.add(n);
          queue.push(n);
        }
    }
    return false;
  };
  const faults = [],
    inNet = new Set(joined);
  // The load side of a closed N pole must not reach PE except back through that pole.
  for (const c of doc.components)
    for (const pole of poles(c, adj)) {
      if (!pole.every((k) => inNet.has(k)) || !adj.get(pole[0])?.has(pole[1])) continue;
      const pe = pole.map((k) => reaches(k, peSeeds, pole)),
        n = pole.map((k) => reaches(k, nSeeds, pole));
      if ((pe[0] && pe[1]) || (pe[0] && !n[0]) || (pe[1] && !n[1]))
        faults.push({
          node: pole[pe[1] && (pe[0] || !n[1]) ? 1 : 0],
          message: `N ต่อถึง PE หลัง ${c.tag || c.type} · จุดเชื่อม N–PE ต้องมีจุดเดียวที่ตู้เมน ด้านไฟเข้าก่อนเมนสวิตช์และ RCCB/RCBO`,
        });
    }
  // A jumper across the N and PE terminals of a socket or a surge protector.
  for (const c of doc.components)
    if (['socketOutlet', 'surgeProtector'].includes(c.type) && adj.get(key(c, 1))?.has(key(c, 2)))
      faults.push({
        node: key(c, 1),
        message: `N ต่อถึง PE ที่ ${c.tag || c.type} · ห้ามเชื่อม N–PE ที่ปลายทาง ให้เชื่อมจุดเดียวที่ตู้เมน`,
      });
  // Name each point after the nearest N or PE conductor, so meters and sockets read as usual.
  const label = new Map();
  const start = (k, name) => inNet.has(k) && !label.has(k) && label.set(k, name);
  nSeeds.forEach((k) => start(k, 'N'));
  peSeeds.forEach((k) => start(k, 'PE'));
  for (const c of doc.components) {
    for (const i of N_TERMINALS[c.type] || []) start(key(c, i), 'N');
    for (const i of PE_TERMINALS[c.type] || []) start(key(c, i), 'PE');
  }
  const queue = [...label.keys()];
  for (const k of queue)
    for (const n of adj.get(k) || [])
      if (inNet.has(n) && !label.has(n)) {
        label.set(n, label.get(k));
        queue.push(n);
      }
  for (const k of joined) potentials[k].delete(label.get(k) === 'PE' ? 'N' : 'PE');
  return faults;
}
