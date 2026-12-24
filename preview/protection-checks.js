// Safety checks that turn silent mis-wiring into visible faults (expert review, Dec 2026).
// Supply model: TN-C-S as taught with the EIT/วสท. standard — N and PE bonded at the main board.
import { catalog, coilTypes } from './catalog.js?v=911ea0e0';

const key = (c, i) => c.id + ':' + i;
const phase = (p) => /^L[123]$/.test(p || '');
const RCD = /^(sim_)?rc(bo|cb)Breaker(2p|4p)$/;
// Parts that draw no real load current: they never make an RCD see an imbalance.
const NO_LOAD = new Set(['socketOutlet', 'panelVoltmeter', 'voltSelector', 'surgeProtector']);
// Terminals that are the protective earth of a building device.
const PE_TERMINAL = { socketOutlet: [2], surgeProtector: [2] };
const EARTH_LOAD = new Set(['incandescentLamp', 'ledLampAC', 'emergencyLamp', 'ceilingFan']);
const CONTACT_KINDS = new Set(['no', 'nc', 'contact2', 'contact3', 'contact4']);

export function checkProtection(doc, { adj, potentials, powered, faults, kind, sourceSeeds }) {
  const single = (k) => (potentials[k]?.size === 1 ? [...potentials[k]][0] : null);
  const push = (node, message, trip) => {
    if (!faults.some((f) => f.message === message))
      faults.push(trip ? { node, message, trip } : { node, message });
  };

  // 1. A PE terminal that carries a phase: the appliance body would be live.
  for (const c of doc.components)
    for (const i of PE_TERMINAL[c.type] || []) {
      const p = single(key(c, i));
      if (phase(p))
        push(
          key(c, i),
          `อันตราย: ขั้ว PE ของ ${c.tag || c.type} มีไฟ ${p} · ตัวถังเครื่องใช้ไฟฟ้าจะมีไฟ ตรวจสายดิน`,
        );
    }

  // A load between a phase and PE carries its whole current to earth. Building loads that need L–N
  // stay off there in the model, but the leakage is the same.
  const toEarth = (c) => {
    if (NO_LOAD.has(c.type) || PE_TERMINAL[c.type]) return null;
    if (!powered[c.id] && !EARTH_LOAD.has(c.type)) return null;
    const a = single(key(c, 0)),
      b = single(key(c, 1));
    return phase(a) && b === 'PE' ? [0, 1] : a === 'PE' && phase(b) ? [1, 0] : null;
  };

  // 2. A coil or load that only works because PE is used as its return conductor.
  for (const c of doc.components) {
    const leak = toEarth(c);
    if (leak)
      push(
        key(c, leak[1]),
        `${c.tag || c.type} ใช้ PE เป็นสายกลับ · ต้องต่อกลับที่ N (สายดินมีไว้ป้องกัน ไม่ใช่ให้กระแสไหลประจำ)`,
      );
  }

  // 3. A contact whose name matches no coil, relay, timer or protective device on the sheet.
  const producers = new Set();
  for (const c of doc.components) {
    const r = catalog[c.type]?.reference;
    if (coilTypes.has(c.type) || (r?.info.type === 'switch' && r.info.indexAuxFrame !== undefined))
      producers.add(c.tag);
  }
  for (const c of doc.components)
    if (CONTACT_KINDS.has(kind(c)) && c.tag && !producers.has(c.tag))
      push(
        key(c, 0),
        `หน้าสัมผัส ${c.tag} ไม่มีอุปกรณ์ชื่อ ${c.tag} บนแผ่นงาน · ตรวจชื่อให้ตรงกับคอยล์หรือโอเวอร์โหลด`,
      );

  // 4. RCCB / RCBO: load current that leaves through one pole but returns outside the device
  //    is a residual current, so the device trips (IEC 61008/61009 principle).
  const sources = (names) =>
    new Set(sourceSeeds.filter(([, n]) => names.includes(n)).map(([node]) => node));
  const phaseSrc = sources(['L1', 'L2', 'L3']),
    nSrc = sources(['N']);
  const reaches = (start, targets, blocked) => {
    const seen = new Set(),
      q = [start];
    while (q.length) {
      const p = q.pop();
      if (targets.has(p)) return true;
      if (seen.has(p)) continue;
      seen.add(p);
      for (const n of adj.get(p) || []) if (!blocked.has(p + '|' + n)) q.push(n);
    }
    return false;
  };
  const block = (pairs) => new Set(pairs.flatMap(([a, b]) => [a + '|' + b, b + '|' + a]));
  for (const rcd of doc.components.filter((c) => RCD.test(c.type))) {
    const poles = /4p$/.test(rcd.type) ? 4 : 2,
      pairs = Array.from({ length: poles }, (_, i) => [key(rcd, 2 * i), key(rcd, 2 * i + 1)]),
      closed = pairs.every(([a, b]) => adj.get(a)?.has(b));
    if (!closed) continue;
    const lineEdges = block(pairs.slice(0, -1)),
      nEdge = block(pairs.slice(-1)),
      none = new Set();
    for (const c of doc.components) {
      if (c === rcd) continue;
      const leak = toEarth(c);
      if (leak) {
        const l = key(c, leak[0]);
        if (reaches(l, phaseSrc, none) && !reaches(l, phaseSrc, lineEdges))
          push(
            key(rcd, 0),
            `${rcd.tag || 'RCD'} ตัดวงจร: ไฟรั่วลงดิน · กระแสของ ${c.tag || c.type} ไหลออกทาง L แล้วลง PE ไม่กลับทาง N ผ่านอุปกรณ์`,
            rcd.id,
          );
        continue;
      }
      if (!powered[c.id] || NO_LOAD.has(c.type)) continue;
      const terms = (catalog[c.type]?.terminals || []).map((_, i) => key(c, i));
      const l = terms.find((t) => phase(single(t))),
        n = terms.find((t) => single(t) === 'N');
      if (!l || !n) continue;
      const lThrough = reaches(l, phaseSrc, none) && !reaches(l, phaseSrc, lineEdges),
        nThrough = reaches(n, nSrc, none) && !reaches(n, nSrc, nEdge);
      if (lThrough !== nThrough)
        push(
          key(rcd, 0),
          `${rcd.tag || 'RCD'} ตัดวงจร: กระแสไม่สมดุล · กระแสของ ${c.tag || c.type} ` +
            (lThrough
              ? 'ไหลไปทางสาย L ผ่านอุปกรณ์ แต่กลับทางสาย N นอกอุปกรณ์'
              : 'ไหลกลับทาง N ผ่านอุปกรณ์ แต่สาย L ไม่ผ่าน') +
            ' · ต่อทั้ง L และ N ของโหลดผ่าน RCCB/RCBO ตัวเดียวกัน',
          rcd.id,
        );
    }
  }
}
