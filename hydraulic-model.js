import { isCode } from './circuit-code.js?v=8258b0ae';
export const STORE = 'relaylab.hydraulics.v1';
export const GROUPS = [
  'Power Supply',
  'Directional Valves',
  'Non-return & Flow',
  'Pressure Valves',
  'Actuators',
  'Accessories',
];
const number = (title, value, min, max) => ({ title, default: value, min, max });
const choice = (title, values, value = values[0]) => ({ title, values, default: value });
const pressure = number('Pressure (bar) · แรงดันที่ตั้ง', 60, 1, 700);
const flow = number('Flow (L/min) · อัตราการไหล', 10, 0.1, 1000);
const pumpFlow = number('Flow at 1450 rpm (L/min) · อัตราการไหลที่ 1450 รอบ', 10, 0.1, 1000);
const opening = number('Opening (%) · ระยะเปิด', 50, 0, 100);
const stroke = number('Stroke (mm) · ระยะชัก', 200, 1, 5000);
// H2 simulation settings (defaults sized so a 10 L/min unit gives a visible 1–2 s stroke).
const bore = number('Piston Ø (mm) · เส้นผ่านศูนย์กลางลูกสูบ', 40, 5, 500);
const rod = number('Rod Ø (mm) · เส้นผ่านศูนย์กลางก้านสูบ', 25, 3, 400);
const load = (value) =>
  number('Load (N) · แรงภาระ (+ ต้านการยืดออก, − ดึงออก)', value, -100000, 100000);
const centreLabels = {
  Closed: 'Closed (P, A, B, T)',
  'Pump recirculation': 'Pump recirculation (P-T; A, B closed)',
  H: 'H (P-A-B-T)',
  'Power lines exhausted': 'Power lines exhausted (P closed; A-B-T)',
  'By-pass': 'By-pass (P-A-B; T closed)',
};
const legacyCentres = {
  closed: 'Closed',
  tandem: 'Pump recirculation',
  open: 'H',
  float: 'Power lines exhausted',
};
const actuators = ['Lever', 'Pushbutton', 'Solenoid', 'Hydraulic pilot', 'Detent', 'None'];
const sides = {
  leftAct: choice('Left · ตัวขับด้านซ้าย', actuators),
  leftCoil: { title: 'Left coil · ชื่อขดลวดซ้าย', default: 'Y1', maxLength: 8 },
  leftSpring: { title: 'Left spring · สปริงซ้าย', default: false },
  rightAct: choice('Right · ตัวขับด้านขวา', actuators, 'None'),
  rightCoil: { title: 'Right coil · ชื่อขดลวดขวา', default: 'Y2', maxLength: 8 },
  rightSpring: { title: 'Right spring · สปริงขวา', default: true },
};
const pt = [
  [-40, -80, 'P'],
  [40, -80, 'T'],
];
const ab = [
  [0, 60, 'A'],
  [0, -60, 'B'],
];
const pa = [
  [0, 60, 'P'],
  [0, -60, 'A'],
];
const four = [
  [-20, 60, 'P'],
  [20, 60, 'T'],
  [-20, -60, 'A'],
  [20, -60, 'B'],
];
const pilots = (ports, left, right) => [...ports, [left, 0, 'X'], [right, 0, 'Y']];
const part = (group, name, hint, prefix, ports, settings = {}) => ({
  group: GROUPS[group],
  name,
  hint,
  prefix,
  ports,
  settings,
});
export const TYPES = {
  powerUnit: part(
    0,
    'Hydraulic power unit',
    'มอเตอร์ขับปั๊มดูดน้ำมันจากถังไปยังพอร์ต P วาล์วนิรภัยจำกัดแรงดันและน้ำมันไหลกลับถังทาง T · ขณะจำลอง แตะมอเตอร์ M เพื่อปิด–เปิดปั๊ม',
    '0Z',
    pt,
    { pressure, flow },
  ),
  pump: part(
    0,
    'Fixed displacement pump',
    'ปั๊มส่งน้ำมันปริมาตรคงที่ต่อรอบจากทางดูด T ไปยังทางจ่าย P',
    '0P',
    [
      [0, -60, 'P'],
      [0, 60, 'T'],
    ],
    { flow: pumpFlow },
  ),
  electricMotor: part(
    0,
    'Electric motor',
    'เปลี่ยนพลังงานไฟฟ้าเป็นแรงหมุนของเพลาเพื่อขับปั๊มที่อยู่ใกล้ที่สุด หมุนเร็วขึ้น ปั๊มจ่ายมากขึ้นตามสัดส่วน · ขณะจำลอง แตะเพื่อปิด–เปิด',
    '0M',
    [],
    {
      speed: number('Speed (rpm) · ความเร็วรอบ', 1450, 1, 10000),
    },
  ),
  tank: part(0, 'Tank (return)', 'รับน้ำมันที่ไหลกลับจากวงจรและเก็บไว้ให้ปั๊มดูดไปใช้อีกครั้ง', '0T', [
    [0, -40, 'T'],
  ]),
  gauge: part(0, 'Pressure gauge', 'แสดงแรงดันน้ำมัน ณ จุดที่ต่อเข้ากับท่อ', '0Z', [[0, 60, 'P']]),
  filter: part(0, 'Filter', 'ดักอนุภาคสกปรกในน้ำมันเพื่อป้องกันการสึกหรอของอุปกรณ์', '0F', ab),
  valve22: part(
    1,
    '2/2 directional valve',
    'เปิดหรือปิดทางไหลระหว่าง P กับ A ตามตำแหน่งของวาล์ว',
    '1V',
    pilots(pa, -160, 80),
    sides,
  ),
  valve32: part(
    1,
    '3/2 directional valve',
    'สลับพอร์ต A ระหว่างทางจ่าย P และทางกลับถัง T',
    '1V',
    pilots(four.slice(0, 3), -160, 80),
    sides,
  ),
  valve42: part(
    1,
    '4/2 directional valve',
    'สลับทางจ่ายและทางกลับของ A และ B เพื่อกลับทิศทางการเคลื่อนที่',
    '1V',
    pilots(four, -160, 80),
    sides,
  ),
  valve43: part(
    1,
    '4/3 directional valve',
    'สลับทางไหลได้สองทิศทาง เลือกการเชื่อมต่อเมื่อลิ้นอยู่ตำแหน่งกลางได้',
    '1V',
    pilots(four, -160, 160),
    {
      centre: { ...choice('Centre · ตำแหน่งกลาง', Object.keys(centreLabels)), labels: centreLabels },
      ...sides,
      leftSpring: { ...sides.leftSpring, default: true },
    },
  ),
  check: part(2, 'Check valve', 'ยอมให้น้ำมันไหลจาก A ไป B และปิดกั้นการไหลย้อนกลับ', '1V', ab, {
    spring: choice('Spring · สปริงปิดวาล์ว', ['Without', 'With']),
  }),
  pilotCheck: part(
    2,
    'Pilot-operated check valve',
    'ป้องกันการไหลย้อนกลับจนกว่าแรงดันที่ X จะดันให้วาล์วเปิด',
    '1V',
    [...ab, [-60, 0, 'X']],
  ),
  throttle: part(2, 'Throttle valve', 'ปรับขนาดช่องทางไหลเพื่อจำกัดอัตราการไหลทั้งสองทิศทาง', '1V', ab, {
    opening,
  }),
  oneWay: part(
    2,
    'One-way flow control valve',
    'หรี่การไหลจาก A ไป B และให้น้ำมันไหลกลับจาก B ไป A ได้อิสระผ่านวาล์วกันกลับ',
    '1V',
    ab,
    { opening },
  ),
  flowControl: part(
    2,
    '2-way flow control valve',
    'ชดเชยความดันต่างคร่อมช่องหรี่เพื่อรักษาอัตราการไหล A ไป B เมื่อโหลดเปลี่ยน ในแบบจำลองไหลย้อน B ไป A ไม่ได้ ให้ต่อเช็กวาล์วขนาน',
    '1V',
    ab,
    { flow },
  ),
  relief: part(
    3,
    'Pressure relief valve',
    'เปิดทางจาก P กลับถัง T เมื่อแรงดันสูงเกินค่าที่ตั้งไว้',
    '0V',
    [
      [0, 60, 'P'],
      [0, -60, 'T'],
    ],
    { pressure },
  ),
  reducing: part(
    3,
    'Pressure reducing valve',
    'ตรวจแรงดันด้านออกแล้วหรี่ทางไหลเพื่อคุมแรงดันที่ A ให้ต่ำกว่าด้านจ่าย',
    '1V',
    [...pa, [80, 20, 'L']],
    { pressure },
  ),
  sequence: part(
    3,
    'Sequence valve',
    'เปิดทางไปวงจรถัดไปเมื่อแรงดันด้านเข้าถึงค่าที่ตั้งไว้',
    '1V',
    [...pa, [80, 20, 'L']],
    { pressure },
  ),
  single: part(
    4,
    'Single-acting cylinder',
    'ลูกสูบเคลื่อนที่ออกด้วยแรงดันน้ำมันที่ช่อง A และเคลื่อนที่กลับด้วยแรงภายนอก เช่น น้ำหนักของภาระ (หรือสปริง ถ้าเลือกแบบสปริง)',
    '1A',
    [[-40, 60, 'A']],
    {
      stroke,
      return: choice('Return · การเคลื่อนที่กลับ', ['External force', 'Spring']),
      bore,
      load: load(500),
    },
  ),
  double: part(
    4,
    'Double-acting cylinder',
    'จ่ายน้ำมันสลับด้านลูกสูบเพื่อขับก้านสูบออกและกลับ',
    '1A',
    [
      [-40, 60, 'A'],
      [40, 60, 'B'],
    ],
    { stroke, bore, rod, load: load(0) },
  ),
  motor: part(
    4,
    'Hydraulic motor',
    'เปลี่ยนพลังงานของน้ำมันเป็นแรงบิด รุ่นสองทิศทางกลับทางหมุนได้เมื่อสลับการไหล',
    '1A',
    ab,
    {
      direction: choice('Direction · ทิศทางหมุน', ['One direction', 'Two directions']),
      displacement: number('Displacement (cm³/rev) · ปริมาตรต่อรอบ', 8, 0.1, 1000),
      torque: number('Load torque (N·m) · แรงบิดภาระ', 0, 0, 10000),
    },
  ),
  accumulator: part(
    5,
    'Accumulator',
    'เก็บพลังงานโดยใช้น้ำมันอัดก๊าซและจ่ายน้ำมันคืนเมื่อแรงดันลดลง',
    '0Z',
    [[0, 60, 'P']],
    {
      precharge: number('Gas pre-charge (bar) · แรงดันก๊าซที่อัดไว้', 20, 1, 300),
      volume: number('Volume (L) · ความจุ', 0.32, 0.05, 100),
    },
  ),
  // FluidSIM 5 parity, batch H-1 (Claude, 22 Dec 2026). Pages are the FluidSIM 5 User's Guide.
  pumpVariable: part(
    0,
    'Variable displacement pump',
    'ปั๊มปรับปริมาตรได้ (FluidSIM 5 หน้า 351): อัตราการไหลตามค่าที่ตั้ง × สัดส่วนการจ่าย',
    '0P',
    [
      [0, -60, 'P'],
      [0, 60, 'T'],
    ],
    { flow: pumpFlow, ratio: number('Flow rate ratio (%) · สัดส่วนการจ่าย', 100, 0, 100) },
  ),
  hose: part(
    5,
    'Hose with quick-action coupling',
    'สายอ่อนพร้อมข้อต่อสวมเร็ว (หน้า 354) มีความต้านทานการไหลเล็กน้อย',
    '0Z',
    ab,
    { resistance: number('Hydraulic resistance (bar·min²/L²) · ความต้านทาน', 0.1, 0.001, 1000) },
  ),
  cooler: part(5, 'Cooler', 'ระบายความร้อนออกจากน้ำมัน (หน้า 356) น้ำมันไหลผ่านได้สองทาง', '0Z', ab),
  heater: part(5, 'Heater', 'เพิ่มอุณหภูมิน้ำมัน (หน้า 356) น้ำมันไหลผ่านได้สองทาง', '0Z', ab),
  accumulator2: part(
    5,
    'Hydraulic reservoir (accumulator)',
    'ถังสะสมแรงดัน (หน้า 355) น้ำมันเริ่มไหลเข้าเมื่อแรงดันสูงกว่าแรงดันก๊าซที่อัดไว้',
    '0Z',
    [[0, 60, 'P']],
    {
      precharge: number('Gas pre-charge (bar) · แรงดันก๊าซที่อัดไว้', 10, 0, 400),
      volume: number('Volume (L) · ความจุ', 0.32, 0.01, 100),
    },
  ),
  shutoff: part(2, 'Shutoff valve', 'วาล์วเปิด–ปิดด้วยมือ (หน้า 376) ตั้งระดับเปิด 0 % คือปิดสนิท', '1V', ab, {
    opening: number('Opening (%) · ระดับเปิด', 100, 0, 100),
  }),
  pilotClose: part(
    2,
    'Pilot to close check valve',
    'เช็กวาล์วให้ไหล A ไป B ได้ แต่แรงดันที่ X ดันให้ปิด (หน้า 378)',
    '1V',
    [...ab, [60, -20, 'X']],
  ),
  pilotCloseSpring: part(
    2,
    'Pilot to close check valve, spring loaded',
    'เหมือนรุ่นธรรมดาแต่มีสปริง ต้องมีแรงดันต่างประมาณ 2 bar จึงเปิด (หน้า 378)',
    '1V',
    [...ab, [60, -20, 'X']],
  ),
  doubleCheck: part(
    2,
    'Double non-return valve, delockable',
    'เช็กวาล์วนำสองตัว (หน้า 377): ไหล A1→A2, B1→B2 ได้ แรงดันฝั่งหนึ่งเปิดให้อีกฝั่งไหลย้อนกลับ ใช้ล็อกกระบอกสูบ',
    '1V',
    [
      [-20, 60, 'A1'],
      [20, 60, 'B1'],
      [-20, -60, 'A2'],
      [20, -60, 'B2'],
    ],
  ),
  shuttle: part(2, 'Shuttle valve', 'วาล์ว OR (หน้า 379): ทางเข้าที่แรงดันสูงกว่าต่อไปยัง B', '1V', [
    [-60, 0, 'A1'],
    [60, 0, 'A2'],
    [0, -40, 'B'],
  ]),
  twoPressure: part(
    2,
    'Two-pressure valve',
    'วาล์ว AND (หน้า 379): ต้องมีแรงดันทั้ง A1 และ A2 จึงจ่ายไป B (ผ่านทางที่แรงดันต่ำกว่า)',
    '1V',
    [
      [-60, 0, 'A1'],
      [60, 0, 'A2'],
      [0, -40, 'B'],
    ],
  ),
  nozzle: part(2, 'Nozzle', 'ช่องหรี่ความยาวสั้น (หน้า 391) ความต้านทานคงที่ ไหลได้สองทาง', '1V', ab),
  orifice: part(2, 'Orifice', 'รูหรี่คงที่ (หน้า 392) ไหลได้สองทาง', '1V', ab),
  orificeAdjustable: part(2, 'Orifice, adjustable', 'รูหรี่ปรับได้ (หน้า 392)', '1V', ab, { opening }),
  flowDivider: part(
    2,
    'Flow divider valve',
    'แบ่งน้ำมันจาก P ออก A และ B เท่า ๆ กัน (หน้า 393) แม้ภาระสองฝั่งไม่เท่ากัน',
    '1V',
    [
      [0, 60, 'P'],
      [-40, -60, 'A'],
      [40, -60, 'B'],
    ],
  ),
  reliefPilot: part(
    3,
    'Pressure relief valve with pilot control',
    'วาล์วนิรภัยแบบนำร่อง (หน้า 382): แรงดันคงที่กว่าแบบควบคุมตรงเมื่ออัตราไหลเปลี่ยน',
    '0V',
    [
      [0, 60, 'P'],
      [0, -60, 'T'],
    ],
    { pressure },
  ),
  reliefPilotY: part(
    3,
    'Pressure relief valve with pilot control (drain Y)',
    'วาล์วนิรภัยแบบนำร่อง มีท่อระบาย Y ของชั้นนำร่องแยกกลับถัง (หน้า 383)',
    '0V',
    [
      [0, 60, 'P'],
      [0, -60, 'T'],
      [80, 60, 'Y'],
    ],
    { pressure },
  ),
  counterbalance: part(
    3,
    'Counterbalance valve',
    'วาล์วถ่วงภาระ (หน้า 380): เปิด P ไป T เมื่อแรงดัน P บวกแรงดันนำ X × อัตราส่วนพื้นที่ ถึงค่าที่ตั้ง ไหลกลับ T ไป P ผ่านเช็กวาล์ว',
    '1V',
    [
      [0, 60, 'P'],
      [0, -60, 'T'],
      [80, 0, 'X'],
    ],
    { pressure, ratio: number('Area ratio · อัตราส่วนพื้นที่นำ', 3, 0.1, 10) },
  ),
  reducing3: part(
    3,
    '3-way pressure reducing valve',
    'คุมแรงดันที่ A ให้คงที่ ถ้าแรงดัน A สูงเกินจะระบายไป T (หน้า 384)',
    '1V',
    [
      [0, 60, 'P'],
      [0, -60, 'A'],
      [60, 60, 'T'],
    ],
    { pressure },
  ),
  doubleCushion: part(
    4,
    'Double acting cylinder with shock absorber at stroke end',
    'กระบอกสูบสองทางมีตัวลดแรงกระแทกปลายช่วงชัก (หน้า 402): ช่วงท้ายเคลื่อนที่ช้าลง',
    '1A',
    [
      [-40, 60, 'A'],
      [40, 60, 'B'],
    ],
    {
      stroke,
      bore,
      rod,
      load: load(0),
      cushion: number('Cushion length (mm) · ระยะลดแรงกระแทก', 20, 1, 100),
    },
  ),
  throughRod: part(
    4,
    'Double acting cylinder with in and out piston rod and shock absorbers',
    'กระบอกสูบก้านสองด้าน (หน้า 402): พื้นที่สองฝั่งเท่ากัน ความเร็วออกและเข้าเท่ากัน มีตัวลดแรงกระแทก',
    '1A',
    [
      [-40, 60, 'A'],
      [40, 60, 'B'],
    ],
    {
      stroke,
      bore,
      rod,
      load: load(0),
      cushion: number('Cushion length (mm) · ระยะลดแรงกระแทก', 20, 1, 100),
    },
  ),
  semiRotary: part(
    4,
    'Semi-rotary actuator',
    'ตัวขับหมุนไม่ครบรอบ (หน้า 405): จ่ายน้ำมันสลับ A/B เพื่อหมุนไป–กลับ ระหว่าง 0° ถึงมุมที่ตั้ง',
    '1A',
    [
      [-80, -20, 'A'],
      [-80, 20, 'B'],
    ],
    {
      angle: number('Rotation angle (°) · มุมหมุนสูงสุด', 180, 1, 360),
      displacement: number('Displacement (cm³/rev) · ปริมาตรต่อรอบ', 100, 0.1, 10000),
      torque: number('Load torque (N·m) · แรงบิดภาระ', 0, 0, 10000),
    },
  ),
  differentialGauge: part(
    5,
    'Differential pressure gauge',
    'แสดงผลต่างแรงดันระหว่างพอร์ตซ้ายกับขวา (หน้า 406)',
    '0Z',
    [
      [-60, 0, 'A'],
      [60, 0, 'B'],
    ],
  ),
  pressureIndicator: part(
    5,
    'Pressure indicator',
    'ไฟสัญญาณติดเมื่อแรงดันสูงกว่าค่าที่ตั้ง (หน้า 406)',
    '0Z',
    [[0, 60, 'P']],
    { pressure: number('Switching pressure (bar) · แรงดันที่ไฟติด', 30, 0, 400) },
  ),
  flowMeter: part(5, 'Flow meter', 'วัดอัตราการไหลที่ผ่าน (หน้า 407) ต่ออนุกรมในท่อ', '0Z', ab),
  junction: part(5, 'Pipe T-junction', 'เชื่อมท่อสามทางเพื่อแยกหรือรวมการไหลของน้ำมัน', '1Z', [
    [-40, 0, 'A'],
    [40, 0, 'B'],
    [0, 40, 'P'],
  ]),
  text: part(5, 'Text label', 'เพิ่มข้อความอธิบายวงจรโดยแก้ไขในช่องข้อความ', '', []),
  tubeNode: part(5, 'Branch', 'จุดเชื่อมท่อ', '', [[0, 0, '']]),
};
export const LIBRARY = () =>
  Object.entries(TYPES)
    .filter(([k]) => k !== 'tubeNode')
    .map(([type, t]) => ({ ...t, type, key: type }))
    .sort((a, b) => GROUPS.indexOf(a.group) - GROUPS.indexOf(b.group)); // stable: book order
export const FIELDS = Object.fromEntries(
  Object.entries(TYPES).map(([k, t]) => [
    k,
    k === 'tubeNode'
      ? {}
      : {
          label: {
            title: k === 'text' ? 'Text · ข้อความ' : 'Label · ชื่ออุปกรณ์',
            default: k === 'text' ? 'Text' : '',
            maxLength: 80,
          },
          ...t.settings,
        },
  ]),
);
export const defaultsFor = (type) =>
  Object.fromEntries(Object.entries(FIELDS[type]).map(([k, f]) => [k, f.default]));
export function nextLabel(type, components) {
  const prefix = TYPES[type].prefix;
  if (!prefix) return defaultsFor(type).label;
  let n = 1;
  while (components.some((c) => c.label === prefix + n)) n++;
  return prefix + n;
}
export function createPart(type, id, x, y, components = []) {
  return { id, type, x, y, rotation: 0, ...defaultsFor(type), label: nextLabel(type, components) };
}
function solenoids(components) {
  const names = new Map();
  for (const part of components) {
    for (const side of ['left', 'right']) {
      if (part[side + 'Act'] !== 'Solenoid') continue;
      const name = part[side + 'Coil'].trim().toUpperCase();
      if (!name) continue;
      if (!names.has(name)) names.set(name, []);
      names.get(name).push({ part, side });
    }
  }
  return names;
}
export function coilConflicts(components) {
  const conflicts = [];
  for (const [name, entries] of solenoids(components)) {
    if (entries.length > 1) conflicts.push({ name, entries });
  }
  return conflicts;
}
export function withProperty(c, name, value, components = [c]) {
  const next = { ...c, [name]: value };
  if ((name === 'leftAct' || name === 'rightAct') && value === 'Solenoid' && c[name] !== value) {
    const used = solenoids(components);
    let n = 1;
    while (used.has('Y' + n)) n++;
    next[name.replace('Act', 'Coil')] = 'Y' + n;
  }
  if (c.type === 'valve43' && (name === 'leftSpring' || name === 'rightSpring'))
    next.leftSpring = next.rightSpring = value;
  return next;
}

// Early H1 files used the actuator slot for a spring. Preserve the other actuator
// and keep the original port indices so existing pilot pipes still connect.
function migrateValve(c) {
  if (
    c.type === 'valve43' &&
    typeof c.centre === 'string' &&
    Object.hasOwn(legacyCentres, c.centre)
  )
    c.centre = legacyCentres[c.centre];
  for (const side of ['left', 'right']) {
    const act = side + 'Act',
      spring = side + 'Spring',
      coil = side + 'Coil';
    if (c[act] === 'Spring') {
      c[act] = 'None';
      c[spring] = true;
    }
    if (!(spring in c)) c[spring] = false;
    if (!(coil in c)) c[coil] = sides[coil].default;
  }
  if (
    c.type === 'valve43' &&
    typeof c.leftSpring === 'boolean' &&
    typeof c.rightSpring === 'boolean'
  )
    c.leftSpring = c.rightSpring = c.leftSpring || c.rightSpring;
}
const H2_FIELDS = ['bore', 'rod', 'load', 'displacement', 'torque', 'precharge', 'volume'];
export const key = (id, n) => id + ':' + n;
export const portLabel = (c, i) => TYPES[c.type].ports[i][2];
export function portEnabled(c, i) {
  const letter = portLabel(c, i);
  if (!c.type.startsWith('valve')) return true;
  return letter === 'X'
    ? c.leftAct === 'Hydraulic pilot'
    : letter === 'Y'
      ? c.rightAct === 'Hydraulic pilot'
      : true;
}
export function pipeDash(a, b) {
  if (a === 'X' || a === 'Y' || b === 'X' || b === 'Y') return '8 5';
  return a === 'L' || b === 'L' ? '3 3' : '';
}
// The legacy holding example used a pilot-only reflection.
export const isMirrored = (c) => c.mirrored ?? (c.type === 'pilotCheck' && c.pilotOnRight === true);
export function mirrorPart(c) {
  // Reflect horizontally in sheet coordinates, even after a quarter turn.
  return { ...c, mirrored: !isMirrored(c), rotation: (360 - c.rotation) % 360 };
}
export function localPorts(c) {
  const ports = TYPES[c.type].ports;
  return isMirrored(c) ? ports.map(([x, y, name]) => [-x, y, name]) : ports;
}
export function portPoint(c, i) {
  let [x, y] = localPorts(c)[i];
  for (let a = 0; a < c.rotation; a += 90) [x, y] = [-y, x];
  return { x: c.x + x, y: c.y + y };
}
export const emptyDoc = () => ({
  format: 'relaylab.hydraulics',
  version: 1,
  title: 'New circuit',
  components: [],
  wires: [],
});
export function validateDoc(d) {
  const invalid = () => {
    throw Error('ข้อมูลวงจรไฮดรอลิกส์ไม่ถูกต้อง');
  };
  if (
    d?.format !== 'relaylab.hydraulics' ||
    d.version !== 1 ||
    typeof d.title !== 'string' ||
    d.title.length > 80 ||
    !Array.isArray(d.components) ||
    d.components.length > 300 ||
    !Array.isArray(d.wires) ||
    d.wires.length > 1000
  )
    invalid();
  const ids = new Set(),
    parts = new Map();
  function checkId(id) {
    if (typeof id !== 'string' || !/^[a-zA-Z][\w-]{0,49}$/.test(id) || ids.has(id)) invalid();
    ids.add(id);
  }
  const point = (p) => [p?.x, p?.y].every((n) => Number.isFinite(n) && Math.abs(n) <= 100000);
  for (const c of d.components) {
    if (
      !point(c) ||
      typeof c.type !== 'string' ||
      !Object.hasOwn(TYPES, c.type) ||
      ![0, 90, 180, 270].includes(c.rotation) ||
      ('mirrored' in c && typeof c.mirrored !== 'boolean')
    )
      invalid();
    checkId(c.id);
    if (FIELDS[c.type].leftAct) migrateValve(c);
    if (c.type === 'single' && !('return' in c)) c.return = FIELDS.single.return.default;
    // H2 added simulation settings: older files get the defaults.
    for (const k of H2_FIELDS) if (FIELDS[c.type][k] && !(k in c)) c[k] = FIELDS[c.type][k].default;
    for (const [k, f] of Object.entries(FIELDS[c.type])) {
      const v = c[k];
      if (typeof f.default === 'boolean') {
        if (typeof v !== 'boolean') invalid();
        continue;
      }
      if (
        f.values
          ? !f.values.includes(v)
          : f.maxLength
            ? typeof v !== 'string' || v.length > f.maxLength
            : !Number.isFinite(v) || v < f.min || v > f.max
      )
        invalid();
    }
    parts.set(c.id, c);
  }
  for (const w of d.wires) {
    checkId(w?.id);
    for (const end of [w.a, w.b]) {
      if (!Array.isArray(end) || end.length !== 2) invalid();
      const [id, n] = end,
        c = parts.get(id);
      if (!c || !Number.isInteger(n) || !TYPES[c.type].ports[n] || !portEnabled(c, n)) invalid();
    }
    if (
      key(...w.a) === key(...w.b) ||
      ('points' in w &&
        (!Array.isArray(w.points) || w.points.length > 200 || !w.points.every(point)))
    )
      invalid();
    if (w.own !== true || !w.points?.length) delete w.own;
  }
  if (!isCode(d.code)) delete d.code;
  return d;
}
export function saveDraft(storage, d) {
  storage.setItem(STORE, JSON.stringify(validateDoc(d)));
}
