// How it works, third set (24 Dec 2026): regulator, air service unit, limit switch, proximity
// sensors, pilot-operated check valve, timer relays, overload relay, RCD, miniature circuit
// breaker, pressure-compensated flow control and pressure reducing valve. Own drawings only.
// The steps are verbatim from docs/how-it-works/spec.md, sections 13–25.

export const steps = {
  regulator: [
    'แรงดันด้านออกยังต่ำกว่าค่าที่ตั้ง สปริงปรับตั้งดันแผ่นไดอะแฟรมลง ลิ้นเปิด ลมไหลจาก 1 ไป 2',
    'แรงดันด้านออกดันไดอะแฟรมจนสมดุลกับแรงสปริง ลิ้นปิดหรือหรี่ลง แรงดันที่ 2 จึงคงที่ตามค่าที่ตั้ง',
    'แรงดันที่ 2 สูงเกินค่าที่ตั้ง ไดอะแฟรมยกขึ้นจนรูกลางเปิด ลมส่วนเกินระบายออกที่ 3 (เฉพาะแบบสามทาง)',
  ],
  service: [
    'ลมเข้าที่ 1 ถูกบังคับให้หมุนวนในถ้วยกรอง แรงเหวี่ยงพาหยดน้ำและฝุ่นหนักไปติดผนังแล้วตกลงก้นถ้วย',
    'ลมผ่านไส้กรองซึ่งดักฝุ่นละเอียดที่เหลือ จึงเข้าสู่วาล์วปรับความดัน',
    'วาล์วปรับความดันลดแรงดันให้เท่าค่าที่ตั้ง เกจแสดงแรงดันด้านออกที่ 2',
    'น้ำที่ก้นถ้วยต้องระบายทิ้งก่อนถึงขีดสูงสุด มิฉะนั้นลมจะพาน้ำเข้าไปในวงจร',
  ],
  limit: [
    'ก้านสูบยังไม่ถึงลูกกลิ้ง สปริงดันหน้าสัมผัสไว้ที่ขั้ว 2 จึงต่อ 1–2 (NC) และแยก 1–4 (NO)',
    'ลูกเบี้ยวที่ปลายก้านสูบกดลูกกลิ้ง หน้าสัมผัสดีดไปที่ขั้ว 4 จึงแยก 1–2 และต่อ 1–4',
    'ก้านสูบเคลื่อนออกจากลูกกลิ้ง สปริงดันหน้าสัมผัสกลับไปที่ขั้ว 2 เหมือนเดิม',
  ],
  reed: [
    'แม่เหล็กถาวรในลูกสูบยังอยู่ไกล แผ่นหน้าสัมผัสในหลอดแก้วไม่ถูกดูดเข้าหากัน เซนเซอร์ไม่ส่งสัญญาณ',
    'ลูกสูบมาอยู่ใต้เซนเซอร์ สนามแม่เหล็กทำให้แผ่นหน้าสัมผัสดูดติดกัน เซนเซอร์ส่งสัญญาณโดยไม่ต้องสัมผัสกับลูกสูบ',
  ],
  inductive: [
    'ขดลวดของวงจรออสซิลเลเตอร์สร้างสนามแม่เหล็กความถี่สูงที่ผิวหน้าเซนเซอร์ เมื่อไม่มีโลหะ คลื่นแกว่งเต็มที่ เอาต์พุตไม่ทำงาน',
    'โลหะเข้ามาในสนาม เกิดกระแสไหลวนในโลหะ ดึงพลังงานจนคลื่นอ่อนลง วงจรตรวจพบแล้วสั่งเอาต์พุตทำงาน (ตรวจได้เฉพาะโลหะ)',
  ],
  capacitive: [
    'ผิวหน้าเซนเซอร์เป็นแผ่นตัวเก็บประจุ เมื่อไม่มีวัตถุ ค่าความจุต่ำ วงจรออสซิลเลเตอร์ไม่แกว่ง เอาต์พุตไม่ทำงาน',
    'วัตถุเข้ามาใกล้ ค่าความจุเพิ่มขึ้นจนวงจรเริ่มแกว่ง เอาต์พุตจึงทำงาน (ตรวจได้ทั้งโลหะและอโลหะ)',
  ],
  optical: [
    'LED ส่งแสงออกไป แต่ไม่มีวัตถุสะท้อนแสงกลับมาที่ตัวรับแสง เอาต์พุตไม่ทำงาน',
    'วัตถุสะท้อนแสงกลับเข้าตัวรับแสง (โฟโตไดโอดหรือโฟโตทรานซิสเตอร์) เอาต์พุตจึงทำงาน (รูปนี้เป็นแบบสะท้อนจากวัตถุ)',
  ],
  pilotCheck: [
    'ไหลจาก A ไป B แรงดันที่ A ดันลิ้นให้เปิด ไหลผ่านได้อิสระ',
    'หยุดจ่ายที่ A แรงดันที่ B กดลิ้นให้แนบบ่า ไหลย้อนกลับไม่ได้ กระบอกสูบจึงค้างภาระไว้',
    'จ่ายแรงดันที่ X ลูกสูบนำดันลิ้นให้พ้นบ่า จึงไหลย้อนจาก B ไป A ได้',
  ],
  timerOn: [
    'คอยล์ยังไม่มีไฟ หน้าสัมผัสอยู่สภาพปกติ 15–16 ต่อ 15–18 แยก',
    'จ่ายไฟที่ A1–A2 ไทม์เมอร์เริ่มนับเวลา หน้าสัมผัสยังไม่เปลี่ยน',
    'ครบเวลาที่ตั้ง หน้าสัมผัสจึงสลับ 15–16 แยก 15–18 ต่อ',
    'ตัดไฟ หน้าสัมผัสกลับทันที และเวลาเริ่มนับใหม่จากศูนย์ในครั้งต่อไป',
  ],
  timerOff: [
    'คอยล์ยังไม่มีไฟ หน้าสัมผัสอยู่ในสภาพปกติ 15–16 ต่อ และ 15–18 แยก',
    'จ่ายไฟที่ A1–A2 หน้าสัมผัสสลับทันที 15–16 แยก 15–18 ต่อ',
    'ตัดไฟ ไทม์เมอร์เริ่มนับเวลา แต่หน้าสัมผัสยังค้างอยู่',
    'ครบเวลาที่ตั้ง หน้าสัมผัสจึงกลับสภาพปกติ',
  ],
  overload: [
    'กระแสมอเตอร์ปกติ แผ่นไบเมทัลร้อนเพียงเล็กน้อย หน้าสัมผัสช่วย 95–96 ยังต่ออยู่ คอนแทกเตอร์ทำงานได้',
    'กระแสเกินค่าที่ตั้งต่อเนื่อง แผ่นไบเมทัลร้อนจนโก่ง ยิ่งกระแสเกินมากยิ่งโก่งเร็ว',
    'แผ่นไบเมทัลดันกลไกให้ 95–96 แยก คอยล์คอนแทกเตอร์ไม่มีไฟ มอเตอร์จึงหยุด ต้องรอให้เย็นแล้วรีเซ็ต (ไม่ใช่อุปกรณ์ป้องกันลัดวงจร)',
  ],
  rcd: [
    'กระแสไหลไปทาง L เท่ากับไหลกลับทาง N สนามแม่เหล็กในแกนหักล้างกันหมด ขดลวดตรวจจับจึงไม่มีสัญญาณ',
    'กระแสรั่วลงดินหรือผ่านตัวคน กระแสกลับทาง N น้อยกว่า L ผลต่างทำให้เกิดสนามแม่เหล็กในแกน ขดลวดตรวจจับมีสัญญาณ',
    'กระแสรั่วถึงค่าที่กำหนด (เช่น 30 mA) กลไกปลดหน้าสัมผัสทั้ง L และ N ทันที ต้องหาจุดรั่วก่อนสับกลับ',
  ],
  mcb: [
    'กระแสไม่เกินพิกัด หน้าสัมผัสปิด กระแสไหลผ่านแผ่นไบเมทัลและขดลวดแม่เหล็กไปยังโหลด',
    'กระแสเกินพิกัดต่อเนื่อง แผ่นไบเมทัลร้อนแล้วโก่งไปปลดกลไก ยิ่งเกินมากยิ่งตัดเร็ว (เกินเล็กน้อยอาจใช้เวลานานเป็นนาทีหรือนานกว่านั้น)',
    'ลัดวงจร กระแสสูงมาก ขดลวดแม่เหล็กดึงแกนไปปลดกลไกเกือบทันที ห้องดับอาร์กช่วยดับประกายไฟที่หน้าสัมผัส',
  ],
  compensated: [
    'ความดันต่างระหว่าง A กับ B ยังน้อย ลิ้นชดเชยเปิดเต็มที่ อัตราไหลยังไม่ถึงค่าที่ตั้ง',
    'ความดันต่างมากพอ ลิ้นชดเชยเลื่อนมาหรี่ทางเข้า ทำให้ความดันต่างคร่อมช่องหรี่คงที่ อัตราไหลจึงคงที่แม้โหลดเปลี่ยน',
  ],
  reducing: [
    'แรงดันด้านออก A ยังต่ำกว่าค่าที่ตั้ง สปริงดันลิ้นไว้ให้เปิดเต็มที่ น้ำมันไหลจาก P ไป A',
    'แรงดันที่ A ถึงค่าที่ตั้ง ดันลิ้นต้านสปริงให้หรี่ลง แรงดันที่ A จึงไม่สูงตาม P น้ำมันรั่วในห้องสปริงระบายออกทาง L',
  ],
};
export const names = {
  regulator: 'Pressure regulator valve',
  service: 'Air service unit',
  limit: 'Limit switch',
  reed: 'Reed switch (magnetic sensor)',
  inductive: 'Inductive sensor',
  capacitive: 'Capacitive sensor',
  optical: 'Optical sensor',
  pilotCheck: 'Pilot-operated check valve',
  timerOn: 'On-delay timer relay',
  timerOff: 'Off-delay timer relay',
  overload: 'Thermal overload relay',
  rcd: 'Residual current device (RCCB / RCBO)',
  mcb: 'Thermal-magnetic circuit breaker',
  compensated: 'Pressure-compensated flow control',
  reducing: 'Pressure reducing valve',
};
const SENSORS = ['reed', 'inductive', 'capacitive', 'optical'];
const KINDS = {
  regulator2: 'regulator',
  regulator2Adjustable: 'regulator',
  regulatorGauge: 'regulator',
  regulator3: 'regulator',
  regulator3Adjustable: 'regulator',
  serviceUnit: 'service',
  serviceDetailed: 'service',
  limitNO: 'limit',
  limitNC: 'limit',
  limitCO: 'limit',
  limitRollCO: 'limit',
  proxMagnetic: 'reed',
  reedNO: 'reed',
  reedNC: 'reed',
  reedCO: 'reed',
  proxInductive: 'inductive',
  proxCapacitive: 'capacitive',
  proxOptical: 'optical',
  pilotCheck: 'pilotCheck',
  pilotCheckSpring: 'pilotCheck',
};
// The card for a part of this set, or undefined. Hydraulics' "flowControl" is the compensated
// two-way valve (it has a set flow); Pneumatics' part of that name is a one-way flow control.
export const moreKind = (c) =>
  c.type === 'flowControl' && c.flow !== undefined
    ? 'compensated'
    : Object.hasOwn(steps, c.type)
      ? c.type
      : KINDS[c.type];
const relieving = (c) => c.type.startsWith('regulator3');
const reedPart = (c) => /^reed(NO|NC|CO)$/.test(c.type);
const upper = (c) => (c.label || '').toUpperCase();

// The text of one step for this part: contact numbers and port names as its symbol shows them.
export function stepText(c, text, page) {
  switch (moreKind(c)) {
    case 'regulator':
      return !relieving(c) && text.includes('เฉพาะแบบสามทาง') ? null : text;
    case 'limit':
      if (c.type === 'limitNO')
        return text
          .replace('ไว้ที่ขั้ว 2 จึงต่อ 1–2 (NC) และแยก 1–4 (NO)', 'ให้ห่างจากขั้ว 4 หน้าสัมผัส 1–4 (NO) จึงแยก')
          .replace('จึงแยก 1–2 และต่อ 1–4', 'จึงต่อ 1–4')
          .replace('กลับไปที่ขั้ว 2 เหมือนเดิม', 'กลับ 1–4 จึงแยกเหมือนเดิม');
      if (c.type === 'limitNC')
        return text
          .replace('จึงต่อ 1–2 (NC) และแยก 1–4 (NO)', 'จึงต่อ 1–2 (NC)')
          .replace('ดีดไปที่ขั้ว 4 จึงแยก 1–2 และต่อ 1–4', 'ดีดออกจากขั้ว 2 จึงแยก 1–2');
      return text;
    case 'pilotCheck':
      return page === 'air'
        ? text
            .replace('จาก A ไป B แรงดันที่ A', 'จาก 1 ไป 2 แรงดันที่ 1')
            .replace('จาก B ไป A', 'จาก 2 ไป 1')
            .replace('ที่ A แรงดันที่ B', 'ที่ 1 แรงดันที่ 2')
            .replace('ที่ X', 'ที่ 21')
        : text;
    case 'timerOn':
    case 'timerOff':
      return page === 'motor'
        ? text.replaceAll('15–16', '55–56').replaceAll('15–18', '67–68')
        : text;
  }
  return text;
}
export const ownText = (c) => !!moreKind(c);

const clamp = (n) => Math.min(1, Math.max(0, n));
// Signed flow through a two-port air part (+ = port 0 → 1). wireFlow gives the direction the
// supply comes from, also on a closed line under pressure, so air counts as flowing only while
// something behind port 1 uses it: a moving drive, a filling reservoir or an open end.
function airFlow(id, doc, net, s) {
  const wires = doc.wires || [],
    parts = new Map((doc.components || []).map((c) => [c.id, c]));
  const seen = new Set([id]),
    queue = [];
  const follow = (from, port) => {
    for (const w of wires)
      for (const [a, b] of [
        [w.a, w.b],
        [w.b, w.a],
      ])
        if (a[0] === from && (port === undefined || a[1] === port) && !seen.has(b[0])) {
          seen.add(b[0]);
          queue.push(b[0]);
        }
  };
  follow(id, 1);
  let used = net.ports?.[id + ':1'] === 'leak';
  while (queue.length && !used) {
    const next = queue.pop(),
      type = parts.get(next)?.type || '';
    if (s.motion?.[next] || (type === 'airMotor' && s.speed?.[next])) used = true;
    if (type.startsWith('reservoir'))
      used ||= Object.values(s.tankInfo || {}).some(
        (t) => t.fin > 0 && !t.instant && t.members?.some((k) => k.startsWith(next + ':')),
      );
    // A supply is upstream; do not walk through it into other branches.
    if (!/^(source|compressor|distributor|service)/.test(type)) follow(next);
  }
  if (!used) return 0;
  for (const w of wires) {
    const near = w.a[0] === id ? 'a' : w.b[0] === id ? 'b' : null;
    if (!near || w[near][1] > 1) continue;
    const dir = net.wireFlow?.[w.id];
    if (dir) return dir * ((near === 'a') === (w[near][1] === 1) ? 1 : -1);
  }
  return 0;
}
export function moreLive(page, c, s, doc, net, common) {
  const id = c.id,
    p = common.pressure;
  switch (moreKind(c)) {
    case 'regulator':
    case 'service':
      return { ...common, p1: p[0], p2: p[1], q: airFlow(id, doc, net, s) };
    case 'limit':
      return { live: true, on: !!s.emech?.[id] };
    case 'reed':
    case 'inductive':
    case 'capacitive':
    case 'optical':
      return {
        live: true,
        target: !!s.emech?.[id],
        on: reedPart(c) ? !!s.emech?.[id] : !!s.powered?.[id],
      };
    case 'pilotCheck':
      return page === 'air'
        ? { ...common, q: airFlow(id, doc, net, s), pilot: !!s.pilot?.[id + ':2'] }
        : { ...common, q: s.flow?.[id] || 0, pilot: p[2] * 3 > p[1] && p[2] > 0.1 };
    case 'timerOn':
    case 'timerOff': {
      const on = !!s.powered?.[id];
      if (page === 'air') {
        const run = s.tacc?.[upper(c)] || 0;
        return { live: true, on, out: !!s.relay?.[upper(c)], t: run, delay: c.delay };
      }
      const d = s.devices?.[id] || {},
        delay = net.part?.delay ?? c.delay,
        from = c.type === 'timerOn' ? (on ? d.since : undefined) : on ? undefined : d.fell;
      return {
        live: true,
        on,
        out: !!d.output,
        t: from === undefined ? 0 : Math.min(delay, s.time - from),
        delay,
      };
    }
    case 'overload': {
      const tripped = net.closed === false;
      return { live: true, trip: tripped, heat: tripped ? 1 : 0.15 };
    }
    case 'rcd':
    case 'mcb': {
      const trip = [...(s.faults || []), ...(s.trips || [])].find((f) => f.trip === id);
      return {
        live: true,
        open: net.closed === false,
        leak: !!trip && /ตัดวงจร/.test(trip.message),
        trip: !!trip,
      };
    }
    case 'compensated':
      return { ...common, dp: p[0] - p[1], q: s.flow?.[id] || 0 };
    case 'reducing':
      return { ...common, q: s.flow?.[id] || 0 };
  }
}
// step: index of the highlighted step (−1 none); move: 0–1 for the moving part.
export function moreState(c, s, previous) {
  const r = (step, paths, move, extra) => ({ step, paths, move, ...extra });
  switch (moreKind(c)) {
    case 'regulator': {
      const { p1 = 0, p2 = 0, q = 0 } = s,
        set = c.pressure;
      if (p2 > set + 0.05)
        return relieving(c)
          ? r(2, ['23'], -1, { text: '2 → 3' })
          : r(-1, p1 < p2 ? ['21'] : [], 0, { text: p1 < p2 ? '2 → 1' : 'Closed' });
      if (p1 <= 0) return r(-1, p2 > 0 ? ['21'] : [], 1, { text: p2 > 0 ? '2 → 1' : '—' });
      if (p2 < set - 0.05 || p1 <= set + 1e-6) return r(0, ['12'], 1, { text: '1 → 2' });
      return r(1, q > 0 ? ['12'] : [], q > 0 ? 0.35 : 0, {
        text: q > 0 ? '1 → 2' : 'Balanced',
      });
    }
    case 'service': {
      const step = s.stage ?? ((s.p1 || 0) > 0 ? 2 : -1);
      return r(step, (s.p1 || 0) > 0 ? ['12'] : [], s.q > 0 ? 0.5 : 0, {
        text: step === 3 ? 'Drain' : (s.p2 || 0) > 0 ? s.p2.toFixed(1) + ' bar' : '—',
      });
    }
    case 'limit': {
      const on = !!s.on;
      return r(on ? 1 : previous.step > 0 ? 2 : 0, [on ? '14' : '12'], on ? 1 : 0, {
        text: contactText(c, on),
        symbol: { emech: on },
      });
    }
    case 'reed':
    case 'inductive':
    case 'capacitive':
    case 'optical': {
      const target = !!s.target,
        on = !!s.on;
      return r(on ? 1 : target ? -1 : 0, on ? ['on'] : [], target ? 1 : 0, {
        text: reedPart(c) ? contactText(c, on) : on ? 'Out = +24 V' : 'Out = 0',
        dead: target && !on,
        note: target && !on ? 'ตรวจพบวัตถุ แต่เซนเซอร์ไม่มีไฟเลี้ยง · ตรวจสาย + (น้ำตาล) และ − (ฟ้า)' : '',
        symbol: { emech: target, powered: on },
      });
    }
    case 'pilotCheck': {
      const [pa = 0, pb = 0] = s.pressure || [],
        q = Math.abs(s.q || 0) < 1e-6 ? 0 : s.q;
      if (s.pilot) return r(2, q > 0 ? ['12'] : q < 0 ? ['21'] : [], 1, { text: 'Open' });
      if (q > 0) return r(0, ['12'], 1, { text: 'Free flow' });
      return r(pb > 0.05 && pb >= pa - 0.05 ? 1 : -1, [], 0, { text: 'Closed' });
    }
    case 'timerOn':
    case 'timerOff': {
      const delay = s.delay || c.delay || 1,
        fill = clamp((s.t || 0) / delay),
        out = !!s.out,
        onDelay = c.type === 'timerOn';
      const step = onDelay
        ? out
          ? 2
          : s.on
            ? 1
            : previous.step > 0
              ? 3
              : 0
        : s.on
          ? 1
          : out
            ? 2
            : previous.step > 0
              ? 3
              : 0;
      return r(step, [out ? 'NO' : 'NC'], out ? 1 : 0, {
        fill,
        coil: !!s.on,
        text: Math.min(s.t || 0, delay).toFixed(1) + ' / ' + delay + ' s',
        symbol: { powered: !!s.on, relay: out, tacc: s.t || 0 },
      });
    }
    case 'overload':
      return r(s.trip ? 2 : s.heat > 0.4 ? 1 : 0, s.trip ? [] : ['9596'], s.heat || 0, {
        trip: !!s.trip,
        text: s.trip ? '95–96 open' : '95–96 closed',
      });
    case 'rcd': {
      const off = s.open || s.trip;
      return r(s.trip ? 2 : off ? -1 : s.leak ? 1 : 0, off ? [] : ['on'], off ? 1 : 0, {
        leak: !!s.leak,
        text: s.trip ? 'Tripped' : off ? 'OFF' : s.leak ? 'I(L) ≠ I(N)' : 'I(L) = I(N)',
      });
    }
    case 'mcb': {
      const off = s.open || s.trip;
      const step = s.cause === 'heat' ? 1 : s.cause === 'short' ? 2 : off ? -1 : 0;
      return r(step, off ? [] : ['on'], off ? 1 : 0, {
        cause: s.cause,
        text: s.cause ? 'Tripped' : off ? 'OFF' : 'ON',
      });
    }
    case 'compensated': {
      const dp = s.dp || 0,
        q = s.q || 0;
      if (q < 0.05) return r(-1, [], 0, { text: '—' });
      return r(dp < 5 - 1e-6 ? 0 : 1, ['AB'], dp < 5 ? 0 : 1 - Math.sqrt(5 / dp) * 0.85, {
        text: q.toFixed(1) + ' L/min',
      });
    }
    case 'reducing': {
      const [p = 0, a = 0] = s.pressure || [];
      if (p <= 0.1 && a <= 0.1) return r(-1, [], 0, { text: '—' });
      // The solver throttles over a 2 bar band below the setting.
      const shut = clamp((a - (c.pressure - 2)) / 2),
        holding = a >= c.pressure - 2 && p > a + 0.5;
      return r(holding ? 1 : 0, (s.q || 0) > 1e-6 ? ['PA'] : [], holding ? 0.35 + 0.65 * shut : 0, {
        text: a.toFixed(0) + ' / ' + c.pressure + ' bar',
      });
    }
  }
}
function contactText(c, on) {
  const reed = c.type.startsWith('reed');
  if (c.type.endsWith('NO')) return (reed ? '3–4 ' : '1–4 ') + (on ? '✓' : '—');
  if (c.type.endsWith('NC')) return '1–2 ' + (on ? '—' : '✓');
  return on ? '1–4 ✓ · 1–2 —' : '1–2 ✓ · 1–4 —';
}
export function moreControls(c, button) {
  switch (moreKind(c)) {
    case 'regulator':
      return (
        button('fill', 'Low p at 2') +
        button('hold', 'Set pressure') +
        (relieving(c) ? button('over', 'p at 2 too high') : '')
      );
    case 'service':
      return (
        button('swirl', 'Cyclone') +
        button('filter', 'Filter') +
        button('regulate', 'Regulate') +
        button('drain', 'Drain')
      );
    case 'limit':
      return button('press', 'Rod at switch') + button('release', 'Rod away');
    case 'reed':
      return button('press', 'Piston here') + button('release', 'Piston away');
    case 'inductive':
      return (
        button('press', 'Metal') + button('plastic', 'Plastic') + button('release', 'No object')
      );
    case 'capacitive':
      return (
        button('press', 'Metal') + button('plastic', 'Plastic') + button('release', 'No object')
      );
    case 'optical':
      return button('press', 'Object') + button('release', 'No object');
    case 'pilotCheck':
      return (
        button('free', 'Free flow') + button('hold', 'Hold load') + button('pilot', 'Pilot on')
      );
    case 'timerOn':
    case 'timerOff':
      return (
        button('on', 'Energise') + button('off', 'De-energise') + button('time', 'Time elapsed')
      );
    case 'overload':
      return button('normal', 'Normal') + button('hot', 'Overload') + button('trip', 'Trip');
    case 'rcd':
      return button('normal', 'Normal') + button('leak', 'Leakage') + button('trip', 'Trip');
    case 'mcb':
      return (
        button('normal', 'Normal') + button('heat', 'Overload') + button('short', 'Short circuit')
      );
    case 'compensated':
      return button('low', 'Small Δp') + button('mid', 'Δp 20 bar') + button('high', 'Δp 60 bar');
    case 'reducing':
      return button('low', 'Low p at A') + button('hold', 'Set pressure');
  }
}
export function moreLocal(c, key, prior = {}) {
  const set = c.pressure;
  switch (moreKind(c)) {
    case 'regulator':
      return key === 'hold'
        ? { p1: 8, p2: set, q: 0, pressure: [8, set] }
        : key === 'over'
          ? { p1: 8, p2: set + 1, q: 0, pressure: [8, set + 1] }
          : { p1: 8, p2: set * 0.4, q: 1, pressure: [8, set * 0.4] };
    case 'service':
      return {
        p1: 8,
        p2: set,
        q: 1,
        stage: { filter: 1, regulate: 2, drain: 3 }[key] ?? 0,
      };
    case 'limit':
      return { on: key === 'press' };
    case 'reed':
    case 'optical':
      return { target: key === 'press', on: key === 'press' };
    case 'inductive':
      // Plastic has no effect on an inductive sensor.
      return { target: key === 'press', on: key === 'press', plastic: key === 'plastic' };
    case 'capacitive': {
      const on = key === 'press' || key === 'plastic';
      return { target: on, on, plastic: key === 'plastic' };
    }
    case 'pilotCheck':
      return key === 'hold'
        ? { q: 0, pilot: false, pressure: [0, 6, 0] }
        : key === 'pilot'
          ? { q: -1, pilot: true, pressure: [0, 6, 6] }
          : { q: 1, pilot: false, pressure: [6, 6, 0] };
    case 'timerOn': {
      const delay = c.delay || 3;
      if (key === 'on') return { on: true, out: false, t: 0.35 * delay, delay };
      if (key === 'time') return { on: true, out: true, t: delay, delay };
      return { on: false, out: false, t: 0, delay };
    }
    case 'timerOff': {
      const delay = c.delay || 3;
      if (key === 'on') return { on: true, out: true, t: 0, delay };
      // Without a run-on there is nothing to time out.
      if (key === 'off')
        return { on: false, out: !!prior.out, t: prior.out ? 0.35 * delay : 0, delay };
      return { on: false, out: false, t: key === 'time' && prior.out ? delay : 0, delay };
    }
    case 'overload':
      return { heat: key === 'hot' ? 0.6 : key === 'trip' ? 1 : 0.15, trip: key === 'trip' };
    case 'rcd':
      return { leak: key === 'leak' || key === 'trip', trip: key === 'trip' };
    case 'mcb':
      return {
        trip: key === 'heat' || key === 'short',
        cause: ['heat', 'short'].includes(key) ? key : null,
      };
    case 'compensated': {
      const dp = key === 'mid' ? 20 : key === 'high' ? 60 : 2;
      return {
        dp,
        q: dp < 5 ? c.flow * Math.sqrt(dp / 5) : c.flow,
        pressure: [80, 80 - dp],
      };
    }
    case 'reducing':
      return key === 'hold'
        ? { q: 0, pressure: [100, set, 0] }
        : { q: 10, pressure: [100, set * 0.4, 0] };
  }
}
export function moreReadings(c, s, page) {
  const f = (n) => (n ?? 0).toFixed(1);
  switch (moreKind(c)) {
    case 'regulator':
      return `1: ${f(s.p1)} bar · 2: ${f(s.p2)} bar · Setting ${c.pressure} bar`;
    case 'service':
      return `1: ${f(s.p1)} bar · 2: ${f(s.p2)} bar · Setting ${c.pressure} bar`;
    case 'pilotCheck': {
      const [a, b, x] = s.pressure || [];
      return page === 'air'
        ? `1: ${f(a)} · 2: ${f(b)} · 21: ${f(x)} bar`
        : `A ${f(a)} · B ${f(b)} · X ${f(x)} bar`;
    }
    case 'compensated':
      return `Δp = pA − pB = ${f(s.dp)} bar · Q ${f(s.q)} / ${c.flow} L/min`;
    case 'reducing':
      return `P ${f(s.pressure?.[0])} bar · A ${f(s.pressure?.[1])} bar · Setting ${c.pressure} bar`;
  }
  return '';
}
export const moreNote = (c) =>
  ({
    reducing:
      'วาล์วลดความดันคุมแรงดันด้านออกและเปิดอยู่ในสภาพปกติ ต่างจากวาล์วนิรภัยที่คุมแรงดันด้านเข้าและปิดอยู่ในสภาพปกติ',
    rcd:
      (c.poles === 4
        ? 'ภาพแสดงแบบ 2 ขั้ว (1 เฟส) เพื่อให้ดูง่าย · ตัวที่เลือกมี 4 ขั้ว: L1 L2 L3 และ N ผ่านแกนเดียวกัน ปกติผลรวม i(L1) + i(L2) + i(L3) + i(N) = 0 ถ้าไม่เป็นศูนย์แสดงว่ามีกระแสรั่ว · '
        : '') +
      'RCCB ป้องกันไฟรั่วอย่างเดียว ต้องใช้ร่วมกับเบรกเกอร์ป้องกันกระแสเกิน ส่วน RCBO รวมทั้งสองหน้าที่ไว้ในตัวเดียว',
    reed: 'กระบอกสูบต้องเป็นแบบที่มีแม่เหล็กในลูกสูบ',
  })[moreKind(c)] || '';

// ---- Drawings (560 × 224) ----
export function moreDrawings(k) {
  const {
    rect,
    circle,
    line,
    label,
    motion,
    spring,
    arrow,
    wash,
    portColour,
    hatch,
    steel,
    seal,
    paper,
    ink,
  } = k;
  const LIVE = '#cf3b31',
    WARM = '#e2622c',
    COPPER = '#c58657';
  const text = (x, y, t, size = 13, anchor = 'middle', fill = ink) =>
    `<text x="${x}" y="${y}" font-size="${size}" font-weight="600" fill="${fill}" text-anchor="${anchor}" stroke="none">${t}</text>`;
  const lead = (on) => (on ? LIVE : ink);
  // Diaphragm regulator without port labels; also the right half of the service unit.
  function regulatorCore(c, d, A, B, p, vent) {
    const open = Math.max(0, d.move) * 12,
      plate = d.move < 0 ? -9 : open,
      flow = d.paths.includes('12');
    return (
      rect(90, 14, 380, 196, hatch, 9) +
      rect(212, 26, 136, 58, paper, 3) + // spring chamber
      rect(212, 84, 136, 42, paper) + // outlet chamber under the diaphragm
      rect(258, 124, 44, 30, paper) + // seat opening
      rect(226, 150, 108, 50, paper, 3) + // inlet chamber
      line('M20 180H228', paper, 24) +
      wash('M20 180H228', A, 20) +
      line('M346 105H540', paper, 24) +
      wash('M346 105H540', B, 20) +
      (vent
        ? line('M346 48H420V0', paper, 14) +
          wash('M346 48H420V0', d.paths.includes('23') ? p.out : p.idle, 10)
        : '') +
      rect(214, 101, 132, 23, B + '30') +
      rect(228, 176, 104, 22, A + '30') +
      rect(266, 0, 28, 30) +
      rect(248, -4, 64, 9, seal) +
      spring(280, 30, 46 + plate, true) +
      // valve disc, its stem and the closing spring under it
      spring(280, 164 + open, 34 - open, true) +
      motion(0, open, rect(276, 88, 8, 66) + rect(248, 154, 64, 10, seal, 2)) +
      // diaphragm: rubber with a steel plate; the relieving type has a hole over the stem
      line(
        `M212 86Q230 ${86 + plate} 244 ${86 + plate}M316 ${86 + plate}Q330 ${86 + plate} 348 86`,
        seal,
        5,
      ) +
      motion(0, plate, vent ? rect(242, 80, 34, 9) + rect(284, 80, 34, 9) : rect(242, 80, 76, 9)) +
      (flow ? arrow('M40 180H240V170', A) + arrow('M293 150V108H500', B) : '') +
      (d.paths.includes('21') ? arrow('M510 105H293V150', B) : '') +
      (d.paths.includes('23') ? arrow('M330 112H280V48H420V6', p.out) : '')
    );
  }
  const two = (c, s, p) => [
    portColour(c, s, p, 0, (s.p1 ?? s.pressure?.[0]) > 0),
    portColour(c, s, p, 1, (s.p2 ?? s.pressure?.[1]) > 0),
  ];
  function regulator(c, d, s, p) {
    const [A, B] = two(c, s, p);
    return (
      `<g transform="translate(0 8)">${regulatorCore(c, d, A, B, p, relieving(c))}</g>` +
      label(12, 193, '1') +
      label(549, 118, '2') +
      (relieving(c) ? label(440, 22, '3') : '')
    );
  }
  function service(c, d, s, p) {
    const [A, B] = two(c, s, p),
      live = d.paths.length > 0,
      drain = d.step === 3,
      angle = -120 + 240 * clamp((s.p2 || 0) / 10),
      stage = (i) => (d.step === i ? WARM : ink);
    return (
      line('M14 58H60', paper, 22) +
      wash('M14 58H60', A, 18) +
      rect(52, 36, 156, 42, hatch, 5) +
      line('M52 58H92V84', paper, 18) +
      wash('M52 58H92V84', A, 14) +
      rect(66, 76, 128, 116, paper, 12) +
      rect(70, drain ? 176 : 160, 120, drain ? 12 : 28, '#6fb7e8', 6) +
      line('M58 152H66', '#cf3b31', 3) +
      rect(108, 82, 44, 58, '#e9dcc2', 3) +
      line('M108 94H152M108 106H152M108 118H152M108 130H152', '#b59d6c', 1.5) +
      rect(100, 142, 60, 6, steel, 3) +
      rect(121, 192, 18, 12, seal) +
      line('M130 84V58H228V157H262', paper, 14) +
      wash('M130 84V58H228V157H262', A, 10) +
      `<g transform="translate(240 58) scale(.55)">${regulatorCore(c, d, A, B, p, false)}</g>` +
      line('M480 116V74', ink, 4) +
      circle(480, 52, 24, paper) +
      `<g transform="translate(480 52) rotate(${angle})">${line('M0 4V-16', '#cf3b31', 3)}</g>` +
      circle(480, 52, 3, ink) +
      (live ? arrow('M20 58H50', A) : '') +
      (live && d.step !== 3
        ? `<path d="M86 96Q78 124 98 146Q130 158 166 142Q184 122 172 100" fill="none" stroke="${A}" stroke-width="3" marker-end="url(#hi-arrow)"/>`
        : '') +
      (drain
        ? arrow('M130 204V222', '#3b8fcb') + text(150, 219, 'น้ำ', 12, 'start')
        : text(130, 179, 'น้ำ', 12)) +
      (live ? arrow('M206 58H226V98', A) : '') +
      text(130, 30, 'ถ้วยกรอง', 13, 'middle', stage(0)) +
      rect(110, 101, 40, 18, '#fdf8ec', 3) +
      text(130, 114, 'ไส้กรอง', 10, 'middle', stage(1)) +
      text(394, 40, 'ปรับความดัน', 13, 'middle', stage(2)) +
      label(12, 42, '1') +
      label(548, 104, '2')
    );
  }
  // Screw terminal with its number.
  const terminal = (x, y, n, on, dx = 0, dy = -11) =>
    circle(x, y, 6, on ? LIVE : paper) + label(x + dx, y + dy, n, 14);
  function limit(c, d) {
    const on = d.move,
      no = c.type !== 'limitNC',
      nc = c.type !== 'limitNO',
      tip = on ? 192 : 158;
    return (
      motion(
        on * 74,
        0,
        rect(-90, 14, 268, 18) + `<path d="M178 10H206V26L196 38H178Z" fill="${steel}"/>`,
      ) +
      text(20, 52, 'ก้านสูบ', 12, 'start') +
      rect(130, 100, 330, 116, hatch, 8) +
      rect(146, 120, 298, 86, paper, 4) +
      circle(168, 92, 7, seal) +
      line(`M168 92L262 ${on ? 58 : 44}`, ink, 6) +
      motion(0, on * 14, circle(262, 40, 13) + circle(262, 40, 3, seal)) +
      // plunger pressed by the lever; the snap blade moves from contact 2 to contact 4
      motion(0, on * 12, rect(222, 66, 12, 99, seal, 3)) +
      line(`M176 174L372 ${tip + 0}`, on ? LIVE : nc ? LIVE : ink, 5) +
      circle(372, tip, 5, seal) +
      `<path d="M250 ${on ? 180 : 170}q22 ${on ? -26 : 26} 44 0" fill="none" stroke="${ink}" stroke-width="2.5"/>` +
      line('M176 174H104', LIVE, 3) +
      terminal(104, 174, '1', true) +
      (nc
        ? line('M372 150H490', on ? ink : LIVE, 3) +
          rect(362, 146, 20, 7, seal) +
          terminal(496, 150, '2', !on, 20, 5) +
          text(536, 155, 'NC', 12)
        : '') +
      (no
        ? line('M372 200H490', on ? LIVE : ink, 3) +
          rect(362, 197, 20, 7, seal) +
          terminal(496, 200, '4', !!on, 20, 5) +
          text(536, 205, 'NO', 12)
        : '')
    );
  }
  // Sine-like wave, 8 half periods wide; amplitude 0 is a flat line.
  const wave = (x, y, w, amp, colour) =>
    line(
      `M${x} ${y}` +
        Array.from({ length: 8 }, (_, i) => `q${w / 16} ${i % 2 ? amp : -amp} ${w / 8} 0`).join(''),
      colour,
      2.5,
    );
  // Oscillator → evaluation → output stage with the three leads of a PNP sensor.
  const electronics = (d, first) =>
    rect(236, 60, 86, 74, '#eef3f6', 6) +
    text(276, 31, first, 12) +
    line('M322 97H344', ink, 3) +
    rect(344, 60, 76, 74, '#eef3f6', 6) +
    text(390, 31, 'เอาต์พุต', 12) +
    line(
      d.step === 1 ? 'M356 97H408' : 'M356 97H368L398 80M398 97H408',
      d.step === 1 ? LIVE : ink,
      3,
    ) +
    circle(382, 121, 6, d.step === 1 ? '#ffc93c' : '#dfe4e8') +
    line('M420 74H500', d.dead ? ink : '#8a5a33', 4) +
    line('M420 97H500', d.step === 1 ? LIVE : ink, 4) +
    line('M420 120H500', '#2a66c0', 4) +
    label(515, 79, '+') +
    label(524, 102, 'Out', 13) +
    label(515, 125, '−');
  const housing = () => rect(128, 38, 304, 118, hatch, 10) + rect(142, 46, 282, 102, paper, 6);
  function reed(c, d) {
    const on = d.step === 1,
      contact = on ? 0 : 7,
      nc = c.type === 'reedNC',
      co = c.type === 'reedCO',
      three = !reedPart(c);
    return (
      rect(110, 24, 330, 74, hatch, 8) +
      rect(150, 38, 250, 46, '#eaf4f8', 22) +
      text(275, 18, 'หลอดแก้ว', 12) +
      (co
        ? line(`M150 61H230L286 ${on ? 70 : 52}`, LIVE, 5) +
          line('M400 50H280', on ? ink : LIVE, 4) +
          line('M400 73H280', on ? LIVE : ink, 4) +
          label(130, 66, '1') +
          label(420, 54, '2') +
          label(420, 80, '4')
        : nc
          ? line(`M150 61H230L292 ${on ? 72 : 61}`, on ? ink : LIVE, 5) +
            line('M400 56H270', on ? ink : LIVE, 5) +
            label(130, 66, '1') +
            label(420, 61, '2')
          : line(`M150 61H230L292 ${61 - contact}`, on ? LIVE : ink, 5) +
            line(`M400 65H330L262 ${65 + contact}`, on ? LIVE : ink, 5) +
            (three ? '' : label(130, 66, '3') + label(420, 70, '4'))) +
      (three
        ? circle(462, 60, 8, on ? '#ffc93c' : '#dfe4e8') +
          text(462, 88, on ? 'LED ติด' : 'LED ดับ', 12)
        : '') +
      // cylinder wall, piston with its ring magnet and rod
      rect(20, 108, 520, 14, '#b9c6cf') +
      rect(20, 200, 520, 14, '#b9c6cf') +
      rect(20, 122, 520, 78, '#eef6fa') +
      motion(
        d.move * 182,
        0,
        rect(130, 152, 480, 18) +
          rect(62, 123, 66, 76, steel, 3) +
          rect(84, 123, 22, 76, '#d6483d') +
          rect(95, 123, 11, 76, '#2f63b5') +
          `<g fill="none" stroke="#7a4fb0" stroke-width="2" stroke-dasharray="5 4"><path d="M84 121C60 ${on ? 50 : 88} 130 ${on ? 50 : 88} 106 121"/><path d="M80 121C30 ${on ? 26 : 74} 160 ${on ? 26 : 74} 110 121"/></g>`,
      ) +
      text(505, 192, 'กระบอกสูบ', 11)
    );
  }
  // Object in front of the sensor face: metal bar or plastic block.
  const object = (d, plastic, shown) =>
    motion(
      shown ? 0 : -110,
      0,
      rect(24, 60, 62, 74, plastic ? '#d9b8e8' : steel, 3) +
        text(55, 152, plastic ? 'พลาสติก' : 'โลหะ', 12),
    );
  const field = (dash = '6 4') =>
    `<g fill="none" stroke="#7a4fb0" stroke-width="2" stroke-dasharray="${dash}"><path d="M150 70C92 58 92 136 150 124"/><path d="M150 84C116 80 116 114 150 110"/></g>`;
  function inductive(c, d, s) {
    return (
      housing() +
      object(d, s.plastic, d.move || s.plastic) +
      field() +
      rect(152, 62, 14, 70, seal) +
      rect(166, 88, 38, 18, seal) +
      Array.from(
        { length: 4 },
        (_, i) =>
          rect(170 + i * 9, 68, 7, 18, COPPER, 2) + rect(170 + i * 9, 108, 7, 18, COPPER, 2),
      ).join('') +
      line('M206 97H236', ink, 3) +
      wave(242, 97, 74, d.move ? 6 : 34, '#7a4fb0') +
      electronicsOver(d, 'ออสซิลเลเตอร์') +
      (d.move
        ? `<g fill="none" stroke="${WARM}" stroke-width="2.5"><ellipse cx="72" cy="97" rx="9" ry="22"/><ellipse cx="72" cy="97" rx="4" ry="11"/></g>` +
          text(55, 50, 'กระแสไหลวน', 12, 'middle', WARM)
        : '') +
      text(186, 176, 'ขดลวดและแกนเฟอร์ไรต์', 12) +
      text(
        360,
        196,
        s.plastic && !d.move
          ? 'พลาสติกไม่ทำให้สนามเปลี่ยน จึงไม่ตรวจพบ'
          : d.move
            ? 'คลื่นอ่อนลง'
            : 'คลื่นแกว่งเต็มที่',
        13,
      )
    );
  }
  // The block frames are drawn first so that the wave stays on top of its box.
  function electronicsOver(d, first) {
    return electronics(d, first).replace(
      rect(236, 60, 86, 74, '#eef3f6', 6),
      '<rect x="236" y="60" width="86" height="74" rx="6" fill="none"/>',
    );
  }
  function capacitive(c, d, s) {
    return (
      housing() +
      object(d, s.plastic, d.move) +
      `<g fill="none" stroke="#7a4fb0" stroke-width="2" stroke-dasharray="6 4"><path d="M152 80C104 64 92 60 ${d.move ? 88 : 104} 66"/><path d="M152 97H${d.move ? 88 : 104}"/><path d="M152 114C104 130 92 134 ${d.move ? 88 : 104} 128"/></g>` +
      rect(152, 76, 8, 42, COPPER) +
      rect(152, 54, 8, 14, seal) +
      rect(152, 126, 8, 14, seal) +
      line('M160 97H236', ink, 3) +
      line('M190 84V110M200 84V110', ink, 3) +
      line('M191 97H199', paper, 5) +
      wave(242, 97, 74, d.move ? 34 : 0, '#7a4fb0') +
      electronicsOver(d, 'ออสซิลเลเตอร์ RC') +
      text(186, 176, 'แผ่นตัวเก็บประจุที่ผิวหน้า', 12) +
      text(360, 196, d.move ? 'ความจุเพิ่ม วงจรเริ่มแกว่ง' : 'ความจุต่ำ วงจรไม่แกว่ง', 13)
    );
  }
  function optical(c, d) {
    const on = d.move,
      beam = '#e0402f';
    return (
      housing() +
      motion(on ? 0 : -110, 0, rect(24, 48, 44, 98, '#c9b28a', 3) + text(46, 164, 'วัตถุ', 12)) +
      rect(150, 58, 40, 30, '#ffd9d4', 5) +
      `<path d="M160 66V82L176 74Z" fill="${beam}"/>` +
      rect(150, 106, 40, 30, '#dbe9f5', 5) +
      `<path d="M160 113V129L176 121Z" fill="${steel}"/>` +
      text(212, 78, 'LED', 12) +
      text(214, 126, 'รับแสง', 11) +
      arrow(on ? 'M150 73L70 96' : 'M150 73L20 73', beam) +
      (on ? arrow('M70 98L150 121', beam) : '') +
      rect(244, 74, 70, 46, paper, 4) +
      text(279, 102, on ? 'มีแสง' : 'ไม่มีแสง', 12) +
      electronicsOver(d, 'วงจรประเมินผล')
    );
  }
  function pilotCheck(c, d, s, p) {
    const air = c.type === 'pilotCheckSpring' || c.plugs !== undefined,
      A = !s.live && s.pilot && s.q < 0 ? p.out : portColour(c, s, p, 0, s.pressure?.[0] > 0),
      B = portColour(c, s, p, 1, s.pressure?.[1] > 0),
      pilot = !!s.pilot,
      X = pilot ? p.feed : s.live ? portColour(c, s, p, 2) : p.idle,
      lift = d.move * 26,
      sprung = c.type === 'pilotCheckSpring' || c.type === 'pilotCheck';
    const via = s.q < 0 ? B : A;
    return (
      rect(56, 46, 444, 134, hatch, 9) +
      line('M14 113H84', paper, 24) +
      wash('M14 113H84', X, 20) +
      rect(80, 80, 96, 66, paper, 3) + // pilot cylinder
      rect(80, 80, 14 + (pilot ? 38 : 0), 66, X + '40') +
      rect(196, 88, 72, 50, paper, 3) + // A chamber
      line('M232 134V216', paper, 26) +
      wash('M232 134V216', A, 22) +
      rect(268, 100, 26, 26, paper) + // seat bore
      rect(292, 74, 150, 78, paper, 4) + // B chamber
      line('M400 78V10', paper, 26) +
      wash('M400 78V10', B, 22) +
      line('M176 113H198', paper, 12) +
      motion(pilot ? 38 : 0, 0, rect(94, 81, 16, 64) + rect(110, 108, 150, 10)) +
      `<path d="M292 88V100M292 126V138" stroke="${seal}" stroke-width="6"/>` +
      (sprung ? spring(326 + lift, 113, 114 - lift) : '') +
      motion(lift, 0, `<path d="M290 113L304 92H328V134H304Z" fill="${steel}"/>`) +
      (d.paths.length
        ? arrow(s.q < 0 ? 'M400 16V92H330' : 'M232 210V113H262', via) +
          arrow(s.q < 0 ? 'M262 100H232V208' : 'M344 86H400V18', via)
        : '') +
      (d.step === 1 ? arrow('M400 20V66', B) + text(336, 98, 'ปิดแนบบ่า', 12, 'start') : '') +
      label(12, 98, air ? '21' : 'X') +
      label(256, 214, air ? '1' : 'A') +
      label(424, 24, air ? '2' : 'B') +
      text(128, 72, 'ลูกสูบนำ', 12)
    );
  }
  function timer(c, d, s, p, page) {
    const out = d.move,
      a = -90 + 360 * d.fill,
      r = 46,
      rad = (a * Math.PI) / 180,
      x = 250 + r * Math.cos(rad),
      y = 112 + r * Math.sin(rad),
      motor = page === 'motor',
      sector =
        d.fill >= 0.999
          ? circle(250, 112, r, '#bfe3dc')
          : d.fill > 0
            ? `<path d="M250 112V${112 - r}A${r} ${r} 0 ${d.fill > 0.5 ? 1 : 0} 1 ${x} ${y}Z" fill="#bfe3dc"/>`
            : '';
    const contact = (x0, closed, top, bottom, name) =>
      line(
        `M${x0} 44V84M${x0} 180V140L${x0 + (closed ? 0 : -24)} ${closed ? 84 : 90}`,
        closed ? LIVE : ink,
        4,
      ) +
      label(x0 + 20, 50, top) +
      label(x0 + 20, 184, bottom) +
      text(x0 + 22, 118, name, 12);
    return (
      rect(44, 26, 280, 172, hatch, 8) +
      rect(60, 40, 248, 144, paper, 6) +
      rect(88, 86, 52, 52, d.coil ? '#ffc355' : '#eef1f4') +
      line('M114 86V20M114 138V206', lead(d.coil), 3) +
      label(94, 18, 'A1') +
      label(94, 218, 'A2') +
      line('M140 112H196', ink, 2) +
      circle(250, 112, r + 5, paper) +
      sector +
      Array.from({ length: 12 }, (_, i) => {
        const t = (i * Math.PI) / 6;
        return line(
          `M${250 + 44 * Math.cos(t)} ${112 + 44 * Math.sin(t)}L${250 + 50 * Math.cos(t)} ${112 + 50 * Math.sin(t)}`,
        );
      }).join('') +
      line(`M250 112L${250 + 38 * Math.cos(rad)} ${112 + 38 * Math.sin(rad)}`, '#08776e', 4) +
      circle(250, 112, 4, ink) +
      text(250, 178, d.text, 12) +
      `<path d="M324 112H352" stroke="${ink}" stroke-width="2" stroke-dasharray="5 4"/>` +
      (motor
        ? contact(400, !out, '55', '56', 'NC') + contact(490, !!out, '67', '68', 'NO')
        : line('M440 206V150', LIVE, 4) +
          line(`M440 150L${out ? 474 : 406} 82`, LIVE, 5) +
          line('M396 30V82H412', out ? ink : LIVE, 4) +
          line('M484 30V82H468', out ? LIVE : ink, 4) +
          circle(440, 150, 5, seal) +
          label(462, 206, '15') +
          label(376, 40, '16') +
          label(506, 40, '18') +
          text(376, 100, 'NC', 12) +
          text(506, 100, 'NO', 12))
    );
  }
  function overload(c, d) {
    const h = d.move,
      bend = 34 * h,
      hot = h > 0.4 ? WARM : '#e9b48a',
      slide = d.trip ? 26 : 26 * Math.max(0, h - 0.3) * 0.5;
    const strip = (x) =>
      line(`M${x} 176V160Q${x} 110 ${x + bend} 70`, '#8b98a1', 9) +
      line(`M${x + 5} 176V160Q${x + 5} 110 ${x + 5 + bend} 70`, '#c9814e', 5) +
      Array.from({ length: 5 }, (_, i) =>
        line(`M${x - 11} ${160 - i * 11}L${x + 17} ${154 - i * 11}`, hot, 4),
      ).join('');
    return (
      rect(30, 34, 500, 166, hatch, 9) +
      rect(44, 46, 472, 140, paper, 6) +
      [92, 164, 236]
        .map(
          (x, i) =>
            line(`M${x} 14V28M${x} 176V214`, ink, 4) +
            strip(x) +
            label(x + 18, 20, 'L' + (i + 1), 13),
        )
        .join('') +
      motion(slide, 0, rect(76, 58, 270, 9, seal, 3) + rect(338, 58, 10, 38, seal)) +
      // trip contact 95–96
      line('M430 14V74', d.trip ? ink : LIVE, 4) +
      line('M430 214V140', d.trip ? ink : LIVE, 4) +
      line(d.trip ? 'M430 140L466 86' : 'M430 140L426 74', d.trip ? ink : LIVE, 5) +
      line(`M${348 + slide} 92H${d.trip ? 448 : 400}`, ink, 2).replace(
        '/>',
        ' stroke-dasharray="5 4"/>',
      ) +
      label(452, 28, '95') +
      label(452, 212, '96') +
      circle(490, 116, 12, d.trip ? '#2a66c0' : '#d7dee3') +
      text(490, 146, 'RESET', 11) +
      text(
        290,
        176,
        d.trip ? 'ทริป' : h > 0.4 ? 'ร้อน แผ่นโก่ง' : 'ปกติ',
        13,
        'start',
        h > 0.4 ? WARM : ink,
      )
    );
  }
  function rcd(c, d) {
    const off = d.move,
      leak = d.leak,
      blade = (y) => line(off ? `M92 ${y}L132 ${y - 26}` : `M92 ${y}H140`, off ? ink : LIVE, 5);
    return (
      rect(50, 24, 380, 176, hatch, 9) +
      rect(64, 36, 352, 152, paper, 6) +
      line('M14 84H92', LIVE, 4) +
      line('M14 128H92', '#2a66c0', 4) +
      blade(84) +
      (off ? line('M92 128L132 102', ink, 5) : line('M92 128H140', '#2a66c0', 5)) +
      `<path d="M112 ${off ? 60 : 82}V148H260" fill="none" stroke="${ink}" stroke-width="2" stroke-dasharray="5 4"/>` +
      // toroid seen from the side: L and N pass through it
      `<ellipse cx="300" cy="106" rx="34" ry="62" fill="none" stroke="${leak && !off ? WARM : '#7b8a94'}" stroke-width="15"/>` +
      line(`M140 84H470`, off ? ink : LIVE, 4) +
      line(`M140 128H470`, off ? ink : '#2a66c0', 4) +
      Array.from({ length: 4 }, (_, i) =>
        line(`M${284 + i * 10} 158L${288 + i * 10} 180`, COPPER, 5),
      ).join('') +
      line('M284 170H240V160', leak ? WARM : ink, 2) +
      line('M318 170H336V184H222V160', leak ? WARM : ink, 2) +
      rect(208, 140, 40, 22, leak ? '#ffc355' : '#eef1f4', 3) +
      text(204, 180, 'กลไกปลด', 11, 'end') +
      (off
        ? ''
        : arrow('M340 84H400', LIVE) +
          (leak ? line('M410 128H350', '#2a66c0', 2) : arrow('M400 128H340', '#2a66c0'))) +
      label(8, 76, 'L', 14) +
      label(8, 148, 'N', 14) +
      rect(470, 62, 60, 90, '#fff4d6', 6) +
      text(500, 112, 'โหลด', 12) +
      (leak
        ? line('M500 152V206', off ? ink : WARM, 4) +
          line('M484 206H516M490 212H510M495 218H505', ink, 2) +
          text(474, 196, 'I รั่ว', 12, 'end', WARM)
        : line('M500 152V206', '#4c9a45', 3) +
          line('M484 206H516M490 212H510M495 218H505', ink, 2)) +
      text(366, 72, 'I(L)', 12) +
      text(380, 148, 'I(N)', 12)
    );
  }
  function mcb(c, d) {
    const off = d.move,
      heat = d.cause === 'heat',
      short = d.cause === 'short',
      on = !off;
    return (
      rect(40, 20, 480, 184, hatch, 9) +
      rect(54, 32, 452, 160, paper, 6) +
      line('M10 70H92', LIVE, 5) +
      label(10, 60, '1') +
      circle(92, 70, 6, seal) +
      line(off ? 'M92 70L150 40' : 'M92 70H160', off ? ink : LIVE, 6) +
      rect(156, 64, 12, 12, seal) +
      // arc chute
      Array.from({ length: 6 }, (_, i) => rect(110 + i * 11, 96, 5, 42, '#9aa7b0')).join('') +
      text(140, 156, 'ห้องดับอาร์ก', 12) +
      (short
        ? `<path d="M154 50L146 66L156 64L144 88" fill="none" stroke="#ffb000" stroke-width="4"/>`
        : '') +
      line('M168 70H222', on ? LIVE : ink, 5) +
      // magnetic coil with its plunger
      Array.from({ length: 6 }, (_, i) =>
        line(`M${226 + i * 14} 88L${234 + i * 14} 52`, short ? WARM : on ? LIVE : COPPER, 5),
      ).join('') +
      motion(short ? -22 : 0, 0, rect(236, 64, 88, 12, steel, 2)) +
      text(268, 112, 'ขดลวดแม่เหล็ก', 12, 'middle', short ? WARM : ink) +
      line('M312 70H352V176H378', on ? LIVE : ink, 5) +
      // bimetal
      line(`M378 176Q${378} 120 ${heat ? 346 : 378} 84`, '#8b98a1', 9) +
      line(`M384 176Q${384} 120 ${heat ? 352 : 384} 84`, '#c9814e', 5) +
      line('M384 176H548', on ? LIVE : ink, 5) +
      label(550, 166, '2') +
      text(440, 122, 'แผ่นไบเมทัล', 12, 'middle', heat ? WARM : ink) +
      // trip bar and handle
      `<path d="M${heat ? 340 : 368} 84V46H${short ? 214 : 200}" fill="none" stroke="${ink}" stroke-width="2" stroke-dasharray="5 4"/>` +
      motion(off ? -30 : 0, 0, rect(196, 6, 26, 26, seal, 4)) +
      text(250, 16, off ? 'OFF' : 'ON', 12, 'start')
    );
  }
  // Spool with an inlet edge, a pressure chamber on the left and a spring on the right.
  function spoolValve(shift, A, B, drainColour) {
    return (
      rect(60, 40, 440, 140, hatch, 9) +
      rect(100, 86, 260, 44, paper, 2) +
      line('M200 130V216', paper, 26) +
      wash('M200 130V216', A, 22) +
      motion(
        shift,
        0,
        rect(118, 87, 60, 42, steel, 2) + rect(178, 102, 62, 12) + rect(240, 87, 44, 42, steel, 2),
      ) +
      spring(284 + shift, 108, 74 - shift) +
      rect(100, 87, 18 + shift, 42, B + '40') +
      (drainColour
        ? line('M340 130V166H500', paper, 12) + wash('M340 130V166H540', drainColour, 8)
        : '')
    );
  }
  function compensated(c, d, s, p) {
    const A = portColour(c, s, p, 0, s.pressure?.[0] > 0),
      B = portColour(c, s, p, 1, s.pressure?.[1] > 0),
      shift = 28 * d.move,
      flow = d.paths.length;
    return (
      spoolValve(shift, A, A, null) +
      // p1 after the compensator → left end; pB after the throttle → spring chamber
      line('M224 88V58H80V108H102', paper, 9) +
      wash('M224 88V58H80V108H102', A, 5) +
      line('M224 88V58H392', paper, 20) +
      wash('M224 88V58H392', A, 16) +
      line('M392 58H546', paper, 20) +
      wash('M424 58H546', B, 16) +
      line('M446 58V108H358', paper, 9) +
      wash('M446 58V108H358', B, 5) +
      `<path d="M392 44L406 55L420 44ZM392 72L406 61L420 72Z" fill="${seal}"/>` +
      (flow ? arrow('M200 208V112', A) + arrow('M240 58H370', A) + arrow('M430 58H520', B) : '') +
      text(406, 32, 'ช่องหรี่', 12) +
      text(196, 32, 'ลิ้นชดเชย', 12) +
      label(222, 214, 'A') +
      label(548, 44, 'B')
    );
  }
  function reducing(c, d, s, p) {
    const A = portColour(c, s, p, 0, s.pressure?.[0] > 0),
      B = portColour(c, s, p, 1, s.pressure?.[1] > 0),
      shift = 30 * d.move,
      flow = d.paths.length;
    return (
      spoolValve(shift, A, B, p.out) +
      line('M224 88V10', paper, 24) +
      wash('M224 88V10', B, 20) +
      line('M224 60H80V108H102', paper, 9) +
      wash('M224 60H80V108H102', B, 6) +
      rect(356, 96, 60, 24, steel) +
      rect(416, 88, 9, 40, seal) +
      (flow ? arrow('M200 208V112', A) + arrow('M224 84V16', B) : '') +
      text(152, 52, 'แรงดันนำจาก A', 12, 'middle') +
      text(444, 112, 'ตั้งค่า', 12, 'start') +
      label(222, 214, 'P') +
      label(246, 22, 'A') +
      label(548, 172, 'L')
    );
  }
  return {
    regulator,
    service,
    limit,
    reed,
    inductive,
    capacitive,
    optical,
    pilotCheck,
    timerOn: timer,
    timerOff: timer,
    overload,
    rcd,
    mcb,
    compensated,
    reducing,
  };
}
// Symbols for the cards of the electrical pages (their canvas symbols are not drawn from here).
export function moreSymbol(c, d, page, { line, rect, label, circle }) {
  const kind = moreKind(c),
    ink = '#233e50';
  if (page !== 'motor') return null;
  if (kind === 'timerOn' || kind === 'timerOff')
    return (
      rect(-70, -16, 48, 32, d.coil ? '#ffc355' : '#fff') +
      rect(-88, -16, 18, 32, kind === 'timerOff' ? ink : '#fff') +
      (kind === 'timerOn' ? line('M-88 -16L-70 16M-88 16L-70 -16') : '') +
      line('M-46 -42V-16M-46 16V42') +
      label(-28, -30, 'A1') +
      label(-28, 42, 'A2') +
      line('M70 -42V-20M70 42V20' + (d.move ? 'L70 -20' : 'L50 -18'), d.move ? '#08776e' : ink, 3) +
      label(90, -30, '67') +
      label(90, 42, '68')
    );
  if (kind === 'overload')
    return (
      line('M-60 -42V-20M-60 20V42M-60 -20H-46V20H-60') +
      line(
        'M60 -42V-20H72M60 42V20' + (d.trip ? 'L82 -16' : 'L66 -24'),
        d.trip ? ink : '#08776e',
        3,
      ) +
      label(38, -30, '95') +
      label(38, 42, '96')
    );
  const poles = kind === 'rcd' ? [-24, 24] : [0];
  return (
    poles
      .map(
        (x) =>
          line(
            `M${x} -48V-20M${x} 48V20` + (d.move ? `L${x - 20} -16` : `L${x} -20`),
            d.move ? ink : '#08776e',
            3,
          ) + line(`M${x - 5} -25L${x + 5} -15M${x + 5} -25L${x - 5} -15`),
      )
      .join('') +
    (kind === 'rcd'
      ? `<ellipse cx="0" cy="34" rx="44" ry="7" fill="none"/>` +
        line('M44 34H62V0H-34').replace('/>', ' stroke-dasharray="5 4"/>')
      : rect(16, -8, 14, 12, '#fff') + circle(23, 16, 6, '#fff'))
  );
}
