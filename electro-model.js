// Electro-pneumatics (Phase 3): the 24 V DC control circuit drawn on the pneumatics page.
// Teaching model of relay logic, as in the course book (ch. 2 and 4) and FluidSIM-P:
// a load (relay coil, valve solenoid, lamp, buzzer) works when one of its terminals is joined
// to +24 V and the other to 0 V through closed contacts and wires. It does not calculate
// current, voltage drop or coil power; two loads in series do not work.

// Parts. Ports are [x, y, terminal name]; every part is drawn upright (current path from
// +24 V at the top to 0 V at the bottom), so its terminals sit at y −40 and +40.
const upright = (a, b) => [
  [0, -40, a],
  [0, 40, b],
];
export const ELECTRIC = {
  supply24: {
    group: 'Electrical Supply & Switches',
    th: 'แหล่งจ่าย +24 V',
    name: '+24 V Supply',
    short: '',
    ports: [[0, 20, '']],
    hint: 'ขั้วบวกของแหล่งจ่ายไฟ DC 24 V · ต่อเข้าสายบน (DC 24V +) ของวงจรควบคุม',
  },
  supply0: {
    group: 'Electrical Supply & Switches',
    th: 'แหล่งจ่าย 0 V',
    name: '0 V Supply',
    short: '',
    ports: [[0, -20, '']],
    hint: 'ขั้วลบ (0 V) ของแหล่งจ่ายไฟ DC 24 V · ต่อเข้าสายล่าง (DC 0 V −) ของวงจรควบคุม',
  },
  pushNO: {
    group: 'Electrical Supply & Switches',
    th: 'สวิตช์ปุ่มกด ปกติเปิด',
    name: 'Pushbutton NO',
    short: 'S',
    switch: 'pushbutton',
    ports: upright('13', '14'),
    hint: 'ปุ่มกด หน้าสัมผัสปกติเปิด (NO) · กดค้างไว้หน้าสัมผัสต่อ ปล่อยแล้วสปริงดันกลับ',
  },
  pushNC: {
    group: 'Electrical Supply & Switches',
    th: 'สวิตช์ปุ่มกด ปกติปิด',
    name: 'Pushbutton NC',
    short: 'S',
    switch: 'pushbutton',
    ports: upright('11', '12'),
    hint: 'ปุ่มกด หน้าสัมผัสปกติปิด (NC) · กดค้างไว้หน้าสัมผัสแยก ปล่อยแล้วกลับมาต่อ',
  },
  switchNO: {
    group: 'Electrical Supply & Switches',
    th: 'สวิตช์ค้างตำแหน่ง ปกติเปิด',
    name: 'Detent Switch NO',
    short: 'S',
    switch: 'detent',
    ports: upright('13', '14'),
    hint: 'สวิตช์ค้างตำแหน่ง (Toggle) ปกติเปิด · แตะครั้งหนึ่งค้างต่อ แตะอีกครั้งจึงตัด',
  },
  switchNC: {
    group: 'Electrical Supply & Switches',
    th: 'สวิตช์ค้างตำแหน่ง ปกติปิด',
    name: 'Detent Switch NC',
    short: 'S',
    switch: 'detent',
    ports: upright('11', '12'),
    hint: 'สวิตช์ค้างตำแหน่ง (Toggle) ปกติปิด · แตะครั้งหนึ่งค้างตัด แตะอีกครั้งจึงต่อ',
  },
  contactNO: {
    group: 'Relays & Coils',
    th: 'หน้าสัมผัสรีเลย์ ปกติเปิด',
    name: 'Relay Contact NO',
    short: 'K',
    ports: upright('13', '14'),
    hint: 'หน้าสัมผัสปกติเปิดของรีเลย์ · ตั้งชื่อให้ตรงกับคอยล์รีเลย์ (เช่น K1) · ต่อเมื่อคอยล์มีไฟ',
  },
  contactNC: {
    group: 'Relays & Coils',
    th: 'หน้าสัมผัสรีเลย์ ปกติปิด',
    name: 'Relay Contact NC',
    short: 'K',
    ports: upright('11', '12'),
    hint: 'หน้าสัมผัสปกติปิดของรีเลย์ · ตั้งชื่อให้ตรงกับคอยล์รีเลย์ (เช่น K1) · แยกเมื่อคอยล์มีไฟ',
  },
  relay: {
    group: 'Relays & Coils',
    th: 'คอยล์รีเลย์',
    name: 'Relay Coil',
    short: 'K',
    load: true,
    ports: upright('A1', 'A2'),
    hint: 'คอยล์รีเลย์ · เมื่อมีไฟ หน้าสัมผัสทุกตัวที่ชื่อเดียวกัน (เช่น K1) จะเปลี่ยนสภาวะ',
  },
  solenoid: {
    group: 'Relays & Coils',
    th: 'ขดลวดโซลินอยด์วาล์ว',
    name: 'Valve Solenoid',
    short: 'Y',
    load: true,
    ports: upright('A1', 'A2'),
    hint: 'ขดลวดโซลินอยด์ของวาล์ว · ตั้งชื่อให้ตรงกับโซลินอยด์ที่ด้านของวาล์ว (เช่น Y1.2) · มีไฟแล้ววาล์วเลื่อน',
  },
  lamp: {
    group: 'Relays & Coils',
    th: 'หลอดไฟแสดงผล',
    name: 'Indicator Light',
    short: 'H',
    load: true,
    ports: upright('X1', 'X2'),
    hint: 'หลอดไฟแสดงสถานะ · ติดเมื่อมีไฟครบวงจร',
  },
  buzzer: {
    group: 'Relays & Coils',
    th: 'ออด',
    name: 'Buzzer',
    short: 'H',
    load: true,
    ports: upright('1', '2'),
    hint: 'ออดสัญญาณ · ดังเมื่อมีไฟครบวงจร',
  },
  wireNode: {
    group: 'Electrical Supply & Switches',
    hidden: true,
    th: 'จุดแยกสายไฟ',
    name: 'Wire Junction',
    short: 'J',
    ports: [[0, 0, '']],
    hint: 'จุดต่อแยกสายไฟ',
  },
};
for (const t of Object.values(ELECTRIC)) t.electric = true;
export const ELECTRIC_GROUPS = ['Electrical Supply & Switches', 'Relays & Coils'];
// Default names, as in the course book: switches S1, relays K1, solenoids Y1, lamps H1.
export const ELECTRIC_LABELS = {
  pushNO: 'S1',
  pushNC: 'S1',
  switchNO: 'S1',
  switchNC: 'S1',
  contactNO: 'K1',
  contactNC: 'K1',
  relay: 'K1',
  solenoid: 'Y1',
  lamp: 'H1',
  buzzer: 'H2',
};
export const isElectric = (c) => !!ELECTRIC[c?.type];
export const isSwitch = (c) => !!ELECTRIC[c?.type]?.switch;
const name = (c) => (c.label || '').toUpperCase();
// Contact state: switches from the student's input, relay contacts from their coil.
function closed(c, state, relay) {
  const operated =
    c.type === 'contactNO' || c.type === 'contactNC' ? !!relay[name(c)] : !!state.active?.[c.id];
  return c.type.endsWith('NC') ? !operated : operated;
}
// Solve the control circuit. Writes into state:
//   relay   { K1: true }        relay coils with current (their contacts follow)
//   coil    { 'Y1.2': true }    valve solenoids with current (the valves read these)
//   powered { id: true }        loads with current (for drawing)
//   wire    { 'id:p': '+' | '0' | '' }  potential of every terminal (for colouring wires)
// Returns warnings for the student.
export function solveElectric(doc, state) {
  const parts = doc.components.filter(isElectric),
    warnings = [];
  state.relay ??= {};
  if (!parts.length) {
    state.relay = {};
    state.coil = {};
    state.powered = {};
    state.wire = {};
    return warnings;
  }
  const parent = new Map(),
    find = (x) => {
      while (parent.get(x) !== x) {
        parent.set(x, parent.get(parent.get(x)));
        x = parent.get(x);
      }
      return x;
    },
    join = (a, b) => parent.has(a) && parent.has(b) && parent.set(find(a), find(b));
  const byId = new Map(parts.map((c) => [c.id, c])),
    k = (id, p) => `${id}:${p}`;
  for (const c of parts)
    ELECTRIC[c.type].ports.forEach((_, p) => parent.set(k(c.id, p), k(c.id, p)));
  for (const w of doc.wires) if (byId.has(w.a[0]) && byId.has(w.b[0])) join(k(...w.a), k(...w.b));
  const wired = new Map(parent);
  const loads = parts.filter((c) => ELECTRIC[c.type].load);
  // One solution of the circuit for given relay positions.
  const evaluate = (relay) => {
    parent.clear();
    for (const [a, b] of wired) parent.set(a, b);
    for (const c of parts)
      if (ELECTRIC[c.type].ports.length === 2 && !ELECTRIC[c.type].load && closed(c, state, relay))
        join(k(c.id, 0), k(c.id, 1));
    const plus = new Set(parts.filter((c) => c.type === 'supply24').map((c) => find(k(c.id, 0)))),
      zero = new Set(parts.filter((c) => c.type === 'supply0').map((c) => find(k(c.id, 0))));
    if ([...plus].some((r) => zero.has(r)))
      return { relay: {}, powered: {}, short: true, plus, zero };
    const powered = {};
    for (const c of loads) {
      const a = find(k(c.id, 0)),
        b = find(k(c.id, 1));
      if ((plus.has(a) && zero.has(b)) || (plus.has(b) && zero.has(a))) powered[c.id] = true;
    }
    return { relay, powered, plus, zero };
  };
  // Relays pick up or drop out one at a time (in drawing order), as real relays never switch
  // at exactly the same instant: of two relays interlocked through each other's NC contacts
  // and started together, the first one wins and locks the other out.
  const order = [...new Set(loads.filter((c) => c.type === 'relay').map(name))];
  let relay = { ...state.relay },
    result;
  const seen = new Set();
  for (let i = 0; i < 64; i++) {
    result = evaluate(relay);
    if (result.short) {
      warnings.push('ลัดวงจร: +24 V ต่อถึง 0 V โดยไม่ผ่านโหลด (คอยล์ หลอดไฟ) · ตรวจสายและหน้าสัมผัส');
      break;
    }
    const want = new Set(loads.filter((c) => c.type === 'relay' && result.powered[c.id]).map(name));
    const change = order.find((n) => want.has(n) !== !!relay[n]);
    if (change === undefined) break;
    const sig = JSON.stringify(Object.keys(relay).sort());
    if (seen.has(sig + '|' + change)) {
      // A relay that switches itself off (its own NC contact in its coil path): keep the
      // positions it had, and tell the student.
      warnings.push('วงจรสั่น: รีเลย์ตัดต่อตัวเองไม่หยุด · ตรวจหน้าสัมผัสที่อยู่ในวงจรคอยล์ของตัวเอง');
      result = evaluate({ ...state.relay });
      break;
    }
    seen.add(sig + '|' + change);
    relay = { ...relay };
    if (want.has(change)) relay[change] = true;
    else delete relay[change];
  }
  state.relay = result.relay;
  state.powered = result.powered;
  state.coil = {};
  for (const c of loads)
    if (c.type === 'solenoid' && result.powered[c.id]) state.coil[name(c)] = true;
  state.wire = {};
  for (const key of parent.keys()) {
    const r = find(key);
    state.wire[key] = result.short ? '' : result.plus.has(r) ? '+' : result.zero.has(r) ? '0' : '';
  }
  // Names that do not match: a contact without its relay coil, a solenoid without a valve side.
  const relays = parts.filter((c) => c.type === 'relay').map(name);
  for (const n of new Set(relays.filter((n, i) => n && relays.indexOf(n) !== i)))
    warnings.push(`มีคอยล์รีเลย์ชื่อ ${n} ซ้ำกัน · ตั้งชื่อรีเลย์ให้ไม่ซ้ำ`);
  for (const c of parts)
    if ((c.type === 'contactNO' || c.type === 'contactNC') && !relays.includes(name(c)))
      warnings.push(
        c.label ? `หน้าสัมผัส ${c.label}: ไม่พบคอยล์รีเลย์ชื่อ ${c.label}` : 'มีหน้าสัมผัสรีเลย์ที่ยังไม่ได้ตั้งชื่อรีเลย์',
      );
  const sides = new Set(
    doc.components.flatMap((c) =>
      ['left', 'right']
        .filter((s) => c[s + 'Act'] === 'solenoid')
        .map((s) => (c[s + 'Coil'] || '').toUpperCase()),
    ),
  );
  for (const c of parts)
    if (c.type === 'solenoid' && !sides.has(name(c)))
      warnings.push(`ขดลวด ${c.label || 'โซลินอยด์'}: ไม่มีวาล์วที่ตั้งโซลินอยด์ชื่อนี้ · ตั้งชื่อที่ด้านของวาล์วให้ตรงกัน`);
  if (parts.some((c) => ELECTRIC[c.type].load)) {
    if (!parts.some((c) => c.type === 'supply24')) warnings.push('วงจรควบคุมยังไม่มีแหล่งจ่าย +24 V');
    if (!parts.some((c) => c.type === 'supply0')) warnings.push('วงจรควบคุมยังไม่มีแหล่งจ่าย 0 V');
  }
  return warnings;
}
// Valve sides driven by a solenoid name a coil that must be on the control circuit.
export function solenoidWarnings(doc) {
  const coils = new Set(doc.components.filter((c) => c.type === 'solenoid').map((c) => name(c)));
  const out = [];
  for (const c of doc.components)
    for (const s of ['left', 'right'])
      if (c[s + 'Act'] === 'solenoid') {
        const n = c[s + 'Coil'] || '';
        if (!n)
          out.push(
            `วาล์ว ${c.label || c.id}: ตั้งชื่อโซลินอยด์ด้าน${s === 'left' ? 'ซ้าย' : 'ขวา'} (เช่น Y1.2)`,
          );
        else if (!coils.has(n.toUpperCase()))
          out.push(`วาล์ว ${c.label || c.id}: ไม่พบขดลวด ${n} ในวงจรควบคุม`);
      }
  return out;
}
