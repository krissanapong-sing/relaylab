const key = (c, i) => c.id + ':' + i;
export const voltPositions = ['0', 'L1-N', 'L2-N', 'L3-N', 'L1-L2', 'L2-L3', 'L3-L1'];
const voltPairs = [null, [0, 3], [1, 3], [2, 3], [0, 1], [1, 2], [2, 0]];
// Ideal panel-meter reading for the two potentials at its terminals. TN-C-S (EIT/วสท.): N and PE are
// bonded at the main board, so PE sits at N potential: L–PE reads 230 V and N–PE reads 0 V.
// null = no single potential at a terminal (not connected to a source, or shorted): not a measured 0 V.
export const acReading = (a, b) => {
  if (!a || !b) return null;
  const phase = (p) => /^L[123]$/.test(p),
    earthy = (p) => p === 'N' || p === 'PE';
  if (!(phase(a) || earthy(a)) || !(phase(b) || earthy(b))) return 0;
  if (a === b || (earthy(a) && earthy(b))) return 0;
  return phase(a) && phase(b) ? 400 : 230;
};
export function buildingEdges(c, rt, edge) {
  const v = Number(rt.manual[c.id] ?? c.initial ?? 0);
  if (c.type === 'intermediateSwitch') {
    edge(key(c, 0), key(c, v ? 3 : 2));
    edge(key(c, 1), key(c, v ? 2 : 3));
  }
  if (c.type === 'twoGangSwitch')
    for (let i = 0; i < 2; i++) if (v & (1 << i)) edge(key(c, i), key(c, i + 2));
  if (['neutralBar', 'earthBar'].includes(c.type))
    for (let i = 1; i < 4; i++) edge(key(c, 0), key(c, i));
  if (c.type === 'magneticBallast') edge(key(c, 0), key(c, 1));
  if (c.type === 'energyMeter') {
    edge(key(c, 0), key(c, 1));
    edge(key(c, 2), key(c, 3));
  }
  if (c.type === 'consumerUnit6') {
    edge(key(c, 2), key(c, 10));
    for (let i = 11; i <= 15; i++) edge(key(c, 9), key(c, i));
    for (let i = 16; i <= 20; i++) edge(key(c, 10), key(c, i));
    if (v & 64) {
      edge(key(c, 1), key(c, 9));
      for (let i = 0; i < 6; i++) if (v & (1 << i)) edge(key(c, 0), key(c, i + 3));
    }
  }
  if (c.type === 'consumerUnit') {
    edge(key(c, 4), key(c, 5));
    if (v) {
      edge(key(c, 0), key(c, 2));
      edge(key(c, 1), key(c, 3));
    }
  }
  if (c.type === 'dimmerSwitch' && v > 0) edge(key(c, 0), key(c, 1));
  if (c.type === 'panelAmmeter' || c.type === 'currentTransformer') edge(key(c, 0), key(c, 1));
  // Voltmeter selector: position → [input, input] joined to V1 / V2 (0 = OFF).
  if (c.type === 'voltSelector') {
    const pair = voltPairs[v % 7];
    if (pair) {
      edge(key(c, pair[0]), key(c, 4));
      edge(key(c, pair[1]), key(c, 5));
    }
  }
}
export function solveBuilding(
  doc,
  rt,
  { adj, potentials, reach, powered, frames, timedDevices, sourceSeeds },
) {
  const states = {},
    at = (c, i) => {
      const s = potentials[key(c, i)];
      return s?.size === 1 ? [...s][0] : null;
    },
    phase = (s) => /^L[123]$/.test(s || ''),
    // A two-terminal load lights on L–PE too; protection-checks.js reports it as a fault.
    ln = (a, b) => (phase(a) && b === 'N') || (a === 'N' && phase(b)),
    lights = (a, b) => ln(a, b) || (phase(a) && b === 'PE') || (a === 'PE' && phase(b));
  const without = (a, b, blocked) => {
    const seen = new Set(),
      q = [a];
    while (q.length) {
      const p = q.pop();
      if (p === b) return true;
      if (seen.has(p)) continue;
      seen.add(p);
      for (const n of adj.get(p) || [])
        if (!((p === blocked[0] && n === blocked[1]) || (p === blocked[1] && n === blocked[0])))
          q.push(n);
    }
    return false;
  };
  // Reachability from phase sources with DIM device edges removed identifies
  // full-brightness feeds. This avoids walking back through a dimmer into other branches.
  const pair = (a, b) => JSON.stringify([a, b].sort());
  const directWires = new Set(doc.wires.map((w) => pair(w.from, w.to)));
  const dimEdges = new Set(
    doc.components
      .filter((c) => c.type === 'dimmerSwitch' && Number(rt.manual[c.id] ?? c.initial ?? 0) === 1)
      .map((c) => pair(key(c, 0), key(c, 1))),
  );
  const fullFeed = new Set(),
    queue = sourceSeeds
      .filter(([, name]) => phase(name))
      .map(([node]) => node)
      .concat(
        doc.components
          .filter(
            (c) =>
              c.type === 'controlTransformer' &&
              phase(at(c, 0)) &&
              phase(at(c, 1)) &&
              at(c, 0) !== at(c, 1),
          )
          .map((c) => key(c, 2)),
      );
  while (queue.length) {
    const node = queue.pop();
    if (fullFeed.has(node)) continue;
    fullFeed.add(node);
    for (const next of adj.get(node) || []) {
      const edge = pair(node, next);
      if (!dimEdges.has(edge) || directWires.has(edge)) queue.push(next);
    }
  }
  const starters = doc.components.filter((c) => c.type === 'glowStarter'),
    ballasts = doc.components.filter((c) => c.type === 'magneticBallast');
  for (const c of [...starters, ...ballasts]) {
    powered[c.id] = false;
    frames[c.id] = 0;
  }
  for (const c of doc.components) {
    const v = Number(rt.manual[c.id] ?? c.initial ?? 0);
    if (c.type === 'consumerUnit6') {
      frames[c.id] = v;
      states[c.id] =
        (v & 64 ? 'MAIN ON · ' : 'MAIN OFF · ตัดทั้งตู้ · ') +
        'เบรกเกอร์ย่อยเปิดใช้งาน ' +
        Array.from({ length: 6 }, (_, i) => !!(v & (1 << i))).filter(Boolean).length +
        '/6 · แตะ Q1–Q6 เพื่อสลับ';
    }
    if (c.type === 'dimmerSwitch') {
      powered[c.id] = v > 0 && phase(at(c, 0));
      frames[c.id] = v;
      states[c.id] = ['ปิด', 'หรี่แสง · ระดับสาธิต', 'สว่างเต็ม · ระดับสาธิต'][v] || 'ปิด';
    }
    if (c.type === 'photoSwitch') {
      powered[c.id] = !!v && phase(at(c, 0)) && at(c, 1) === 'N';
      frames[c.id] = v;
      states[c.id] =
        (v ? 'กลางคืน' : 'กลางวัน') +
        (phase(at(c, 0)) && at(c, 1) === 'N' ? ' · มีไฟเลี้ยง' : ' · ต้องต่อ L และ N');
    }
    if (c.type === 'socketOutlet') {
      powered[c.id] = phase(at(c, 0)) && at(c, 1) === 'N';
      states[c.id] = powered[c.id]
        ? at(c, 2) === 'PE'
          ? 'L / N / PE ต่อครบ'
          : 'มีไฟ L–N · ยังไม่ได้ต่อ PE'
        : ln(at(c, 0), at(c, 1))
          ? 'สลับขั้ว L / N · ตรวจการต่อสาย'
          : 'ยังไม่มี L–N ที่ถูกต้อง';
      if (phase(at(c, 2)))
        states[c.id] = 'อันตราย: ขั้ว PE มีไฟ ' + at(c, 2) + ' · ตัวถังเครื่องใช้ไฟฟ้าจะมีไฟ';
      else if (at(c, 2) && at(c, 2) !== 'PE') states[c.id] += ' · ขั้ว PE ต่อผิด';
    }
    if (c.type === 'intermediateSwitch') {
      frames[c.id] = v;
      states[c.id] = v ? 'ต่อไขว้ · A1–B2 และ A2–B1' : 'ต่อตรง · A1–B1 และ A2–B2';
    }
    if (c.type === 'twoGangSwitch') {
      frames[c.id] = v;
      states[c.id] = 'ปุ่ม 1 ' + (v & 1 ? 'ON' : 'OFF') + ' · ปุ่ม 2 ' + (v & 2 ? 'ON' : 'OFF');
    }
    if (c.type === 'ledLampAC' || c.type === 'emergencyLamp') {
      const mains = phase(at(c, 0)) && at(c, 1) === 'N';
      if (c.type === 'ledLampAC') {
        powered[c.id] = mains;
        states[c.id] = mains ? 'ติดสว่าง' : 'ดับ · ตรวจไฟเลี้ยง L/N';
      } else {
        const armed = mains || !!rt.devices[c.id]?.armed;
        timedDevices[c.id] = { armed };
        powered[c.id] = armed && !mains;
        states[c.id] = mains
          ? 'ไฟปกติ · พร้อมสำรอง'
          : armed
            ? 'ไฟดับ · ส่องสว่างจากแบตเตอรี่'
            : 'รอไฟเลี้ยง L/N ครั้งแรก';
      }
      frames[c.id] = powered[c.id] ? 1 : 0;
    }
    if (c.type === 'incandescentLamp') {
      powered[c.id] = lights(at(c, 0), at(c, 1));
      frames[c.id] = powered[c.id] ? 2 : 0;
      if (powered[c.id] && [0, 1].some((i) => phase(at(c, i)) && !fullFeed.has(key(c, i))))
        frames[c.id] = 1;
    }
    if (c.type === 'controlTransformer') {
      const a = at(c, 0),
        b = at(c, 1),
        ok = phase(a) && phase(b) && a !== b;
      powered[c.id] = ok;
      frames[c.id] = ok ? 1 : 0;
      states[c.id] = ok
        ? `ไฟเข้า ${a}–${b} 400 V · X1–X2 จ่าย 230 V`
        : ln(a, b)
          ? 'ไฟเข้า L–N 230 V ต่ำกว่าพิกัด 400 V · ไม่จ่ายออก'
          : 'ยังไม่มีไฟเข้า H1–H2 ระหว่างเฟส';
    }
    if (c.type === 'panelVoltmeter') {
      const r = acReading(at(c, 0), at(c, 1)),
        open = [0, 1].filter((i) => !potentials[key(c, i)]?.size).map((i) => 'V' + (i + 1));
      powered[c.id] = r > 0;
      frames[c.id] = r || 0;
      states[c.id] =
        r === null
          ? open.length
            ? `วัดไม่ได้ · ${open.join(', ')} ยังไม่ได้ต่อถึงแหล่งจ่าย (ไม่ใช่ 0 V)`
            : 'วัดไม่ได้ · ขั้วมิเตอร์อยู่บนจุดที่ลัดวงจร'
          : r
            ? `${r} V AC`
            : '0 V · ไม่มีแรงดันระหว่าง V1–V2 (วัดได้จริง)';
    }
    if (c.type === 'voltSelector') {
      frames[c.id] = v % 7;
      powered[c.id] = v % 7 > 0;
      states[c.id] =
        'ตำแหน่ง ' +
        voltPositions[v % 7] +
        (v % 7 ? ' · V1–V2 ต่อไปวัด ' + voltPositions[v % 7] : ' · ปิด');
    }
    if (c.type === 'timeSwitch' || c.type === 'pirSwitch') {
      const fed = phase(at(c, 0)) && at(c, 1) === 'N';
      powered[c.id] = !!v && fed;
      frames[c.id] = v ? 1 : 0;
      states[c.id] =
        (c.type === 'timeSwitch'
          ? v
            ? 'ช่วงเวลาเปิด'
            : 'ช่วงเวลาปิด'
          : v
            ? 'ตรวจพบความเคลื่อนไหว'
            : 'ไม่มีความเคลื่อนไหว') + (fed ? ' · มีไฟเลี้ยง' : ' · ต้องต่อ L และ N');
    }
    if (c.type === 'surgeProtector') {
      const fed = phase(at(c, 0)) && at(c, 1) === 'N',
        pe = at(c, 2) === 'PE';
      powered[c.id] = fed && pe;
      frames[c.id] = powered[c.id] ? 1 : 0;
      states[c.id] = fed
        ? pe
          ? 'พร้อมป้องกัน · ไฟแสดงสถานะสีเขียว'
          : 'ยังไม่ได้ต่อ PE · ระบายแรงดันเกินลงดินไม่ได้'
        : 'ยังไม่มี L–N';
    }
    if (c.type === 'earthRod') states[c.id] = 'หลักดิน · อ้างอิง PE';
    if (c.type === 'ceilingFan') {
      powered[c.id] = lights(at(c, 0), at(c, 1));
      frames[c.id] = powered[c.id] ? 1 : 0;
      states[c.id] = powered[c.id] ? 'กำลังหมุน' : 'หยุด · ต้องมี L และ N';
    }
    if (c.type === 'energyMeter')
      states[c.id] = 'ฝึกการต่อ L-IN/L-OUT และ N-IN/N-OUT · ยังไม่คำนวณ kWh';
    if (c.type !== 'fluorescentTube') continue;
    let match = null;
    for (const [a, b] of [
      [0, 2],
      [0, 3],
      [1, 2],
      [1, 3],
      [2, 0],
      [2, 1],
      [3, 0],
      [3, 1],
    ]) {
      if (!phase(at(c, a)) || at(c, b) !== 'N') continue;
      const spareA = a ^ 1,
        spareB = b ^ 1;
      if (at(c, spareA) || at(c, spareB)) continue;
      for (const bal of ballasts)
        for (const [input, output] of [
          [0, 1],
          [1, 0],
        ]) {
          const blocked = [key(bal, 0), key(bal, 1)];
          if (directWires.has(pair(...blocked))) continue;
          if (
            !without(key(c, a), key(bal, output), blocked) ||
            without(key(c, a), key(bal, input), blocked)
          )
            continue;
          if (
            !sourceSeeds.some(
              ([node, name]) => phase(name) && without(key(bal, input), node, blocked),
            )
          )
            continue;
          const st = starters.find(
            (st) =>
              (reach(key(c, spareA), key(st, 0)) && reach(key(c, spareB), key(st, 1))) ||
              (reach(key(c, spareA), key(st, 1)) && reach(key(c, spareB), key(st, 0))),
          );
          if (st && !reach(key(c, spareA), key(c, spareB))) match = { bal, st };
        }
    }
    if (!match) {
      powered[c.id] = false;
      frames[c.id] = 0;
      timedDevices[c.id] = { input: false };
      states[c.id] = 'ดับ · ตรวจ L/N, บัลลาสต์อนุกรม และสตาร์ตเตอร์ที่ไส้หลอดคนละด้าน';
      continue;
    }
    const previous = rt.devices[c.id] || {},
      since = previous.input ? previous.since : rt.time,
      lit = rt.time - since >= 1.2 - 1e-8;
    timedDevices[c.id] = { input: true, since, output: lit };
    powered[c.id] = lit;
    frames[c.id] = lit ? 2 : 1;
    powered[match.bal.id] = true;
    powered[match.st.id] = !lit;
    frames[match.st.id] = lit ? 0 : 1;
    states[c.id] = lit ? 'ติดสว่าง · สตาร์ตเตอร์เปิด' : 'กำลังอุ่นไส้หลอด · ระยะสาธิต 1.2 วินาที';
    states[match.st.id] = lit ? 'เปิดหน้าสัมผัสหลังจุดหลอด' : 'อุ่นไส้หลอด';
  }
  const meters = doc.components.filter((c) => c.type === 'panelAmmeter');
  for (const ct of doc.components.filter((c) => c.type === 'currentTransformer')) {
    const live = phase(at(ct, 0)) || phase(at(ct, 1)),
      closed = reach(key(ct, 2), key(ct, 3));
    frames[ct.id] = live ? (closed ? 1 : 2) : 0;
    powered[ct.id] = live && closed;
    states[ct.id] = !live
      ? 'สายเมน P1–P2 ยังไม่มีไฟ'
      : closed
        ? 'สายเมนมีไฟ · วงจร S1–S2 ปิดครบ'
        : 'อันตราย: S1–S2 เปิดวงจรขณะสายเมนมีไฟ · ต่อแอมมิเตอร์หรือลัด S1–S2';
    if (live && closed)
      for (const m of meters) if (reach(key(ct, 2), key(m, 0))) powered[m.id] = true;
  }
  for (const m of meters) {
    powered[m.id] = !!powered[m.id];
    frames[m.id] = powered[m.id] ? 1 : 0;
    states[m.id] = powered[m.id]
      ? 'มีกระแสจาก CT · ไม่คำนวณค่ากระแส'
      : 'ไม่มีกระแส · ต้องต่อกับ S1–S2 ของ CT ที่สายเมนมีไฟ';
  }
  return states;
}
