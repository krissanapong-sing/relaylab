// Qualitative teaching model: connectivity, supply/exhaust and trapped chambers.
// Deliberately not a force, compressible-flow or real-time sizing calculation.
export const TYPES = {
  source: {
    th: 'แหล่งจ่ายลม',
    name: 'Compressed Air Supply',
    short: 'P',
    ports: [[0, -30, 'P']],
    hint: 'จ่ายลมเข้าสู่วงจร · เปิด/ปิดได้ขณะจำลอง',
  },
  valve32: {
    th: 'วาล์ว 3/2 ปุ่มกด–สปริง',
    name: '3/2-Way Valve NC, Push Button, Spring Return',
    short: 'V',
    // Port letters as in the course book (ISO 5599 numbers: P=1, A=2, R=3).
    ports: [
      [0, 45, 'P'],
      [-20, -45, 'A'],
      [20, 45, 'R'],
    ],
    hint: 'วาล์ว 3/2 ปกติปิด · ปกติ A→R · กดค้าง P→A · ปล่อยคืนด้วยสปริง',
  },
  valve52: {
    th: 'วาล์ว 5/2 ปุ่มกด–สปริง',
    name: '5/2-Way Valve, Push Button, Spring Return',
    short: 'V',
    // Port letters as in the course book (ISO 5599 numbers: P=1, B=2, S=3, A=4, R=5).
    ports: [
      [0, 45, 'P'],
      [20, -45, 'B'],
      [30, 45, 'S'],
      [-20, -45, 'A'],
      [-30, 45, 'R'],
    ],
    hint: 'วาล์ว 5/2 · ปกติ P→B และ A→R · กดค้าง P→A และ B→S · ปล่อยคืนด้วยสปริง',
  },
  single: {
    th: 'กระบอกสูบทางเดียว',
    name: 'Single-Acting Cylinder',
    short: 'A',
    ports: [[-50, 35, 'A']],
    hint: 'ลมดันให้ยืด · ระบายลมแล้วสปริงดึงกลับ',
  },
  double: {
    th: 'กระบอกสูบสองทาง',
    name: 'Double-Acting Cylinder',
    short: 'A',
    ports: [
      [-50, 35, 'A'],
      [50, 35, 'B'],
    ],
    hint: 'จ่าย A / ระบาย B เพื่อยืด · จ่าย B / ระบาย A เพื่อหด',
  },
  junction: {
    th: 'ข้อต่อสามทาง',
    name: 'Tee Junction',
    short: 'T',
    ports: [
      [-30, 0, '1'],
      [30, 0, '2'],
      [0, -30, '3'],
    ],
    hint: 'ใช้แยกท่อลม · เส้นที่ตัดกันไม่ถือว่าต่อถึงกัน',
  },
  exhaust: {
    th: 'ทางระบายลม',
    name: 'Exhaust Port',
    short: 'R',
    ports: [[0, -25, 'R']],
    hint: 'ระบายออกสู่บรรยากาศ · ใช้ต่อปลายท่อระบาย',
  },
};
// Per-device fields stored in files. Every field has a type and a default, so v1 files
// written before a field existed open with the default and behave exactly as before.
const LABEL = {
  kind: 'text',
  default: '',
  max: 12,
  pattern: /^[A-Za-z0-9+\-\u2212./]*$/, // accepts A+, A- and A− (U+2212)
  hint: 'ชื่ออุปกรณ์ เช่น A, B, 1V1',
};
const VALVE_FIELDS = {
  label: LABEL,
  // Only actuators the model simulates are allowed; later phases add solenoid, pilot, roller.
  actuator: { kind: 'enum', default: 'pushbutton', values: ['pushbutton'], hint: 'ชนิดตัวขับวาล์ว' },
};
const CYLINDER_FIELDS = {
  label: LABEL,
  // Demonstration speed only: seconds for a full stroke with supply on one side and exhaust on the other.
  travelTime: {
    kind: 'number',
    default: 1 / 0.45, // the first release's fixed rate, so v1 files move exactly as before
    min: 0.5,
    max: 10,
    unit: 's',
    hint: 'เวลาเคลื่อนที่เต็มช่วงชัก (สาธิต)',
  },
};
export const FIELDS = {
  source: { label: LABEL },
  valve32: VALVE_FIELDS,
  valve52: VALVE_FIELDS,
  single: CYLINDER_FIELDS,
  double: CYLINDER_FIELDS,
  junction: {},
  exhaust: {},
};
const ALL_FIELDS = new Set(Object.values(FIELDS).flatMap(Object.keys));
// Copies an unreadable autosave aside. Returns false if it could not be kept, so the caller
// must not autosave over the original.
export function backupUnreadable(storage, storeKey) {
  try {
    const raw = storage.getItem(storeKey);
    if (raw === null) return true;
    storage.setItem(storeKey + '-unreadable', raw);
    return storage.getItem(storeKey + '-unreadable') === raw;
  } catch {
    return false;
  }
}
export function defaultsFor(type) {
  return Object.fromEntries(Object.entries(FIELDS[type]).map(([n, f]) => [n, f.default]));
}
function readField(f, value) {
  if (value === undefined) return f.default;
  if (f.kind === 'text')
    return typeof value === 'string' && value.length <= f.max && f.pattern.test(value)
      ? value
      : undefined;
  if (f.kind === 'enum') return f.values.includes(value) ? value : undefined;
  if (f.kind === 'number')
    return Number.isFinite(value) && value >= f.min && value <= f.max ? value : undefined;
}
export const key = (id, p) => `${id}:${p}`;
export function portPoint(c, p) {
  const a = TYPES[c.type].ports[p];
  return { x: c.x + a[0], y: c.y + a[1] };
}
export function initialState(doc) {
  return {
    time: 0,
    active: {},
    off: {},
    position: Object.fromEntries(
      doc.components.filter((c) => ['single', 'double'].includes(c.type)).map((c) => [c.id, 0]),
    ),
    chambers: {},
  };
}
export function solve(doc, state) {
  const parent = new Map(),
    connected = new Set();
  for (const c of doc.components)
    TYPES[c.type].ports.forEach((_, p) => parent.set(key(c.id, p), key(c.id, p)));
  const find = (x) => {
    let a = x;
    while (parent.get(a) !== a) a = parent.get(a);
    while (x !== a) {
      const n = parent.get(x);
      parent.set(x, a);
      x = n;
    }
    return a;
  };
  const join = (a, b) => {
    if (parent.has(a) && parent.has(b)) parent.set(find(a), find(b));
  };
  for (const w of doc.wires) {
    const a = key(w.a[0], w.a[1]),
      b = key(w.b[0], w.b[1]);
    join(a, b);
    connected.add(a);
    connected.add(b);
  }
  for (const c of doc.components) {
    const j = (a, b) => join(key(c.id, a), key(c.id, b));
    if (c.type === 'junction') {
      j(0, 1);
      j(1, 2);
    }
    if (c.type === 'valve32') {
      if (state.active[c.id]) j(0, 1);
      else j(1, 2);
    }
    if (c.type === 'valve52') {
      if (state.active[c.id]) {
        j(0, 3);
        j(1, 2);
      } else {
        j(0, 1);
        j(3, 4);
      }
    }
  }
  const groups = new Map();
  for (const k of parent.keys()) {
    const r = find(k);
    if (!groups.has(r)) groups.set(r, { supply: false, vent: false });
  }
  for (const c of doc.components)
    TYPES[c.type].ports.forEach((_, p) => {
      const k = key(c.id, p),
        g = groups.get(find(k));
      if (c.type === 'source' && !state.off[c.id]) g.supply = true;
      if (c.type === 'exhaust' || (c.type === 'source' && state.off[c.id]) || !connected.has(k))
        g.vent = true;
    });
  const ports = {},
    warnings = [];
  for (const [r, g] of groups)
    if (g.supply && g.vent) warnings.push('ลมจ่ายถึงทางเปิด/ทางระบายโดยตรง: ตรวจพอร์ตและปลายท่อ');
  for (const k of parent.keys()) {
    const g = groups.get(find(k));
    ports[k] = g.supply ? (g.vent ? 'leak' : 'supply') : g.vent ? 'vent' : 'trapped';
  }
  return {
    ports,
    warnings: [...new Set(warnings)],
    wireStates: Object.fromEntries(doc.wires.map((w) => [w.id, ports[key(...w.a)]])),
  };
}
export function step(doc, state, dt) {
  const net = solve(doc, state);
  dt = Math.max(0, Math.min(0.1, Number(dt) || 0));
  state.time += dt;
  for (const c of doc.components) {
    if (!['single', 'double'].includes(c.type)) continue;
    const a = net.ports[key(c.id, 0)],
      b = net.ports[key(c.id, 1)];
    // Preserve trapped pressure; movement is allowed only with a verified exhaust path.
    TYPES[c.type].ports.forEach((_, p) => {
      const k = key(c.id, p),
        s = net.ports[k];
      if (s === 'supply') state.chambers[k] = true;
      else if (s === 'vent') state.chambers[k] = false;
    });
    let direction = 0;
    if (c.type === 'single') {
      if (a === 'supply') direction = 1;
      else if (a === 'vent') direction = -1;
    } else {
      if (a === 'supply' && b === 'vent') direction = 1;
      else if (b === 'supply' && a === 'vent') direction = -1;
    }
    state.position[c.id] = Math.max(
      0,
      Math.min(
        1,
        (state.position[c.id] || 0) +
          (direction * dt) / (c.travelTime ?? FIELDS[c.type].travelTime.default),
      ),
    );
  }
  return net;
}
export function validateDoc(raw) {
  if (
    !raw ||
    raw.format !== 'relaylab-pneumatic' ||
    raw.version !== 1 ||
    !Array.isArray(raw.components) ||
    !Array.isArray(raw.wires) ||
    raw.components.length > 150 ||
    raw.wires.length > 500
  )
    throw Error('รูปแบบไฟล์นิวเมติกส์ไม่ถูกต้อง หรือวงจรใหญ่เกินกำหนด');
  const ids = new Set();
  const components = raw.components.map((c) => {
    if (
      !c ||
      !Object.hasOwn(TYPES, c.type) ||
      !/^c[0-9]+$/.test(c.id) ||
      ids.has(c.id) ||
      ![c.x, c.y].every((n) => Number.isFinite(n) && Math.abs(n) < 100000)
    )
      throw Error('ข้อมูลอุปกรณ์ไม่ถูกต้อง');
    ids.add(c.id);
    const out = { id: c.id, type: c.type, x: c.x, y: c.y };
    for (const name of ALL_FIELDS)
      if (Object.hasOwn(c, name) && !Object.hasOwn(FIELDS[c.type], name))
        throw Error(`ฟิลด์ ${name} ใช้กับอุปกรณ์ ${c.id} ไม่ได้`);
    for (const [name, f] of Object.entries(FIELDS[c.type])) {
      const v = readField(f, c[name]);
      if (v === undefined) throw Error(`ค่า ${name} ของอุปกรณ์ ${c.id} ไม่ถูกต้อง`);
      out[name] = v;
    }
    return out;
  });
  const map = new Map(components.map((c) => [c.id, c])),
    wids = new Set(),
    pairs = new Set();
  const wires = raw.wires.map((w) => {
    if (!w || !/^w[0-9]+$/.test(w.id) || wids.has(w.id)) throw Error('ข้อมูลท่อไม่ถูกต้อง');
    wids.add(w.id);
    for (const p of [w.a, w.b])
      if (
        !Array.isArray(p) ||
        p.length !== 2 ||
        !map.has(p[0]) ||
        !Number.isInteger(p[1]) ||
        !TYPES[map.get(p[0]).type].ports[p[1]]
      )
        throw Error('ท่อต่อกับพอร์ตที่ไม่มีอยู่');
    const pair = [key(...w.a), key(...w.b)].sort().join('|');
    if (key(...w.a) === key(...w.b) || pairs.has(pair)) throw Error('มีท่อซ้ำหรือต่อกลับพอร์ตเดิม');
    pairs.add(pair);
    return { id: w.id, a: [...w.a], b: [...w.b] };
  });
  return {
    format: 'relaylab-pneumatic',
    version: 1,
    title: String(raw.title || 'วงจรนิวเมติกส์').slice(0, 80),
    components,
    wires,
  };
}
export function emptyDoc() {
  return {
    format: 'relaylab-pneumatic',
    version: 1,
    title: 'วงจรนิวเมติกส์ของฉัน',
    components: [],
    wires: [],
  };
}
export function example(type) {
  const d = emptyDoc();
  d.title = type === 'single' ? 'Single-Acting Cylinder Control' : 'Double-Acting Cylinder Control';
  d.components = [
    { id: 'c1', type: 'source', x: 440, y: 500 },
    { id: 'c2', type: type === 'single' ? 'valve32' : 'valve52', x: 440, y: 350 },
    { id: 'c3', type, x: 420, y: 150 },
  ];
  d.components = d.components.map((c) => ({ ...c, ...defaultsFor(c.type) }));
  d.wires = [
    { id: 'w1', a: ['c1', 0], b: ['c2', 0] },
    { id: 'w2', a: ['c2', type === 'single' ? 1 : 3], b: ['c3', 0] },
  ];
  if (type === 'double') d.wires.push({ id: 'w3', a: ['c2', 1], b: ['c3', 1] });
  return d;
}
