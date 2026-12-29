// Teaching model: connectivity, supply/exhaust and trapped chambers, with a simple physical
// layer (pressure in bar, load force, stroke, areas) calibrated against FluidSIM-P 3.6 speeds.
// Not a compressible-flow or sizing calculation.
import { isCode } from './circuit-code.js?v=8258b0ae';
import { emptyProgram, readProgram } from './logic-module.js?v=f8037210';
import {
  ELECTRIC,
  ELECTRIC_GROUPS,
  ELECTRIC_LABELS,
  isElectric,
  solveElectric,
  advanceElectric,
  solenoidWarnings,
} from './electro-model.js?v=89fd5fc0';
export { isElectric, isSwitch } from './electro-model.js?v=89fd5fc0';
// Library categories, in the order they are listed (as on the electrical page).
export const GROUPS = [
  'Supply & Service',
  'Directional Valves',
  'Non-Return & Logic Valves',
  'Flow Control',
  'Pressure',
  'Vacuum',
  'Measuring instruments',
  'Drawing',
  'Signal & Timing',
  'Actuators',
  ...ELECTRIC_GROUPS,
];
const inlinePorts = [
  [-40, 0, '1'],
  [40, 0, '2'],
];
const verticalPorts = [
  [0, 40, '1'],
  [0, -40, '2'],
];
const accessory = (group, short, name, th, hint, ports, options = {}) => ({
  group,
  short,
  name,
  th,
  hint,
  ports,
  ...options,
});
const service = (name, th, hint, ports = inlinePorts, options) =>
  accessory('Supply & Service', 'Z', name, th, hint, ports, options);
const treatment = (name, th, action) =>
  service(name, th, `${action} · แบบจำลองให้ลมผ่านได้ทั้งสองทิศทาง`, inlinePorts, { passage: true });
const regulator = (name, th, relieving = false) =>
  accessory(
    'Pressure',
    'V',
    name,
    th,
    relieving ? 'จำกัดความดัน 1→2 และระบายส่วนเกินจาก 2 ไป 3' : 'จำกัดความดัน 1→2 ลมไหลกลับจาก 2 ไป 1 ได้',
    relieving ? [...verticalPorts, [20, 40, '3']] : verticalPorts,
    { regulator: true, relieving },
  );
const check = (name, th, close) =>
  accessory(
    'Non-Return & Logic Valves',
    'V',
    name,
    th,
    close ? 'ลมผ่าน 1→2 เมื่อไม่มีสัญญาณที่ 10 เท่านั้น' : 'ลมผ่าน 1→2 และไหลย้อนกลับได้เมื่อมีสัญญาณที่ 21',
    [...verticalPorts, [20, close ? -40 : 40, close ? '10' : '21']],
    { pilotCheck: close ? 'close' : 'open' },
  );
const restriction = (name, th, adjustable = false) =>
  accessory(
    'Flow Control',
    'V',
    name,
    th,
    adjustable ? 'ปรับช่องเปิดเพื่อหรี่ลมทั้งสองทิศทาง' : 'หรี่ลมทั้งสองทิศทางด้วยช่องเปิดคงที่',
    verticalPorts,
    { restriction: true },
  );
const drawing = (name, th, hint) => accessory('Drawing', '', name, th, hint, [], { drawing: true });
const cylinder = (
  name,
  th,
  hint,
  ports = [
    [-40, 40, 'A'],
    [40, 40, 'B'],
  ],
  slide = false,
) => accessory('Actuators', 'A', name, th, hint, ports, { linear: true, slide });
const servicePair = [
  [-100, 0, '1'],
  [100, 0, '2'],
];
export const TYPES = {
  reverseSingle: cylinder(
    'Single acting cylinder with return spring (reverse)',
    'กระบอกสูบทางเดียวแบบสปริงดันออก',
    'จ่ายลมให้ก้านหด ระบายลมแล้วสปริงดันก้านยืด',
    [[40, 40, 'A']],
  ),
  throughRod: cylinder(
    'Double acting cylinder with in and out piston rod',
    'กระบอกสูบก้านทะลุ',
    'พื้นที่วงแหวนเท่ากันทั้งสองด้าน เมื่อไม่มีโหลดความเร็วไปและกลับจึงเท่ากัน',
  ),
  twinSingle: cylinder(
    'Double acting cylinder with two in and out piston rods and single trestle',
    'กระบอกสูบก้านคู่ฐานเดียว',
    'จ่าย A เพื่อยืดก้านคู่พร้อมกัน จ่าย B เพื่อหดพร้อมกัน',
    [
      [-40, 60, 'A'],
      [40, 60, 'B'],
    ],
  ),
  twinDouble: cylinder(
    'Double acting cylinder with two in and out piston rods and double trestle',
    'กระบอกสูบก้านคู่สองฐาน',
    'จ่าย A หรือ B และระบายอีกด้านเพื่อเลื่อนชุดก้านคู่ที่เชื่อมกัน',
    [
      [-40, 60, 'A'],
      [40, 60, 'B'],
    ],
  ),
  multiPosition: cylinder(
    'Multiple position cylinder',
    'กระบอกสูบหลายตำแหน่ง',
    'สามตำแหน่ง (FluidSIM): ลมที่ A ดันลูกสูบหยุดไปตำแหน่งกลาง · ลมที่ M ยืดสุด · ลมที่ B หด (A กับ B พร้อมกันหยุดที่ตำแหน่งกลางขากลับ)',
    [
      [-80, 40, 'A'],
      [-20, 40, 'M'],
      [80, 40, 'B'],
    ],
  ),
  slideMagnetic: cylinder(
    'Linear drive with solenoid coupling',
    'กระบอกสูบไร้ก้านแบบแม่เหล็ก',
    'ลูกสูบส่งแรงผ่านแม่เหล็กให้แคร่เลื่อนตามทิศทางลม',
    undefined,
    true,
  ),
  slideMechanical: cylinder(
    'Pneumatic linear drive with shape-fitting adaptor I',
    'กระบอกสูบไร้ก้านขับทางกล แบบ 1',
    'ลูกสูบขับแคร่ผ่านข้อต่อทางกล จ่ายลมสลับด้านเพื่อกลับทิศ',
    undefined,
    true,
  ),
  slideMechanical2: cylinder(
    'Pneumatic linear drive with shape-fitting adaptor II',
    'กระบอกสูบไร้ก้านขับทางกล แบบ 2',
    'ลูกสูบขับแคร่ผ่านข้อต่อทางกล จ่ายลมสลับด้านเพื่อกลับทิศ',
    undefined,
    true,
  ),
  serviceDetailed: accessory(
    'Supply & Service',
    'Z',
    'Air service unit (detailed)',
    'ชุดปรับปรุงคุณภาพลมแบบละเอียด',
    'กรองและแยกน้ำก่อนควบคุมความดันลมออกที่พอร์ต 2',
    servicePair,
  ),
  startupValve: accessory(
    'Supply & Service',
    'Z',
    'Start-up valve with filter control valve',
    'วาล์วเปิดระบบพร้อมชุดกรองและปรับความดัน',
    'เปิดเพื่อจ่ายลมที่ปรับความดันแล้ว ปิดเพื่อตัดทางเข้าและระบายลมออกจากพอร์ต 2',
    servicePair,
  ),
  compressor: service(
    'Compressor',
    'เครื่องอัดอากาศ',
    'จ่ายลมที่พอร์ต 1 ตามความดันที่ตั้งไว้',
    [[0, -40, '1']],
    { supply: true, short: 'P' },
  ),
  compressorAdjustable: service(
    'Compressor, adjustable',
    'เครื่องอัดอากาศแบบปรับได้',
    'ปรับความดันลมจ่ายที่พอร์ต 1 ได้',
    [[0, -40, '1']],
    { supply: true, short: 'P' },
  ),
  reservoir: service(
    'Air pressure reservoir',
    'ถังเก็บลม',
    'ถังลมมีปริมาตร: เติมผ่านวาล์วปรับอัตราไหลจะใช้เวลา ใช้หน่วงเวลาได้',
    [[0, 40, '1']],
  ),
  reservoir2: service(
    'Air pressure reservoir (2 Connections)',
    'ถังเก็บลมสองพอร์ต',
    'พอร์ต 1 และ 2 ต่อถึงกัน ถังมีปริมาตร: เติมผ่านวาล์วปรับอัตราไหลจะใช้เวลา',
    inlinePorts,
    { passage: true },
  ),
  filter: treatment('Filter', 'ตัวกรองลม', 'กรองสิ่งสกปรกออกจากลม'),
  filterManual: treatment(
    'Filter, manual condensate drain',
    'ตัวกรองลมระบายน้ำด้วยมือ',
    'กรองลมและเปิดระบายน้ำด้วยมือ',
  ),
  filterAuto: treatment(
    'Filter, automatic condensate drain',
    'ตัวกรองลมระบายน้ำอัตโนมัติ',
    'กรองลมและระบายน้ำที่สะสมโดยอัตโนมัติ',
  ),
  separator: treatment('Water separator', 'ตัวแยกน้ำ', 'แยกหยดน้ำออกจากลม'),
  separatorAuto: treatment(
    'Water separator, automatic condensate drain',
    'ตัวแยกน้ำระบายอัตโนมัติ',
    'แยกน้ำและระบายออกโดยอัตโนมัติ',
  ),
  lubricator: treatment('Lubricator', 'ตัวจ่ายน้ำมันหล่อลื่น', 'ผสมละอองน้ำมันในลมเพื่อหล่อลื่น'),
  cooler: treatment('Cooler', 'ตัวระบายความร้อน', 'ลดอุณหภูมิของลมอัด'),
  dryer: treatment('Adsorption dryer', 'เครื่องทำลมแห้งแบบดูดซับ', 'ใช้สารดูดซับไอน้ำเพื่อลดความชื้น'),
  regulator2: regulator('2-way pressure regulator valve', 'วาล์วปรับความดันสองทาง'),
  regulator2Adjustable: regulator(
    '2-way pressure regulator valve, adjustable',
    'วาล์วปรับความดันสองทางแบบปรับตั้งได้',
  ),
  regulatorGauge: regulator('Pressure regulator valve with manometer', 'วาล์วปรับความดันพร้อมเกจ'),
  regulator3: regulator('3-way pressure regulator valve', 'วาล์วปรับความดันสามทาง', true),
  regulator3Adjustable: regulator(
    '3-way pressure regulator valve, adjustable',
    'วาล์วปรับความดันสามทางแบบปรับตั้งได้',
    true,
  ),
  springCheck: accessory(
    'Non-Return & Logic Valves',
    'V',
    'Check valve, spring loaded',
    'วาล์วกันกลับแบบสปริง',
    'ให้ลมผ่านจาก 1 ไป 2 เท่านั้น ไม่จำลองแรงเปิดสปริง',
    [
      [40, 0, '1'],
      [-40, 0, '2'],
    ],
  ),
  pilotCheck: check('Check valve with pilot control', 'วาล์วกันกลับเปิดด้วยไพลอต', false),
  pilotCheckSpring: check(
    'Check valve with pilot control, spring loaded',
    'วาล์วกันกลับเปิดด้วยไพลอตพร้อมสปริง',
    false,
  ),
  pilotClose: check('Pilot to close check valve', 'วาล์วกันกลับปิดด้วยไพลอต', true),
  pilotCloseSpring: check(
    'Pilot to close check valve, spring loaded',
    'วาล์วกันกลับปิดด้วยไพลอตพร้อมสปริง',
    true,
  ),
  nozzle: restriction('Nozzle', 'หัวฉีด'),
  orifice: restriction('Orifice', 'รูหรี่'),
  orificeAdjustable: restriction('Orifice, adjustable', 'รูหรี่แบบปรับได้', true),
  text: drawing('Text', 'ข้อความ', 'เพิ่มข้อความหลายบรรทัดและปรับขนาดตัวอักษร'),
  rectangle: drawing('Rectangle', 'สี่เหลี่ยมผืนผ้า', 'ปรับความกว้าง ความสูง และเส้นประได้'),
  ellipse: drawing('Ellipse', 'วงรี', 'ปรับความกว้าง ความสูง และเส้นประได้'),
  source: {
    supply: true,
    group: 'Supply & Service',
    th: 'แหล่งจ่ายลม',
    name: 'Compressed Air Supply',
    short: 'P',
    ports: [[0, -40, 'P']],
    hint: 'จ่ายลมเข้าสู่วงจร · เปิด/ปิดได้ขณะจำลอง',
  },
  valve22: {
    group: 'Directional Valves',
    th: 'วาล์ว 2/2',
    name: '2/2-Way Valve',
    short: 'V',
    body: '22',
    // Port letters as in the course book (ISO 5599 numbers: P=1, A=2).
    ports: [
      [0, 40, 'P'],
      [0, -40, 'A'],
      [-140, 0, 'pilot', 'L'],
      [140, 0, 'pilot', 'R'],
    ],
    hint: 'วาล์ว 2/2 · เปิด/ปิดทางลม P→A · ตั้งค่าปกติปิด (NC) หรือปกติเปิด (NO) และตัวขับแต่ละข้างได้',
  },
  valve32: {
    group: 'Directional Valves',
    th: 'วาล์ว 3/2',
    name: '3/2-Way Valve',
    short: 'V',
    body: '32',
    // Port letters as in the course book (ISO 5599 numbers: P=1, A=2, R=3).
    // P sits under A so the working position reads as a straight P→A path (as in FluidSIM).
    ports: [
      [-20, 40, 'P'],
      [-20, -40, 'A'],
      [20, 40, 'R'],
      [-140, 0, 'pilot', 'L'],
      [140, 0, 'pilot', 'R'],
    ],
    hint: 'วาล์ว 3/2 · ปกติปิด (NC): ปกติ A→R ทำงาน P→A · ปกติเปิด (NO): ปกติ P→A ทำงาน A→R',
  },
  valve42: {
    group: 'Directional Valves',
    th: 'วาล์ว 4/2',
    name: '4/2-Way Valve',
    short: 'V',
    body: '42',
    // Port letters as in the course book (ISO 5599 numbers: P=1, B=2, R=3, A=4).
    ports: [
      [-20, 40, 'P'],
      [20, -40, 'B'],
      [20, 40, 'R'],
      [-20, -40, 'A'],
      [-140, 0, 'pilot', 'L'],
      [140, 0, 'pilot', 'R'],
    ],
    hint: 'วาล์ว 4/2 · ตำแหน่งขวา P→B และ A→R · ตำแหน่งซ้าย P→A และ B→R',
  },
  valve52: {
    group: 'Directional Valves',
    th: 'วาล์ว 5/2',
    name: '5/2-Way Valve',
    short: 'V',
    body: '52',
    // Port letters as in the course book (ISO 5599 numbers: P=1, B=2, S=3, A=4, R=5).
    ports: [
      [0, 40, 'P'],
      [20, -40, 'B'],
      [20, 40, 'S'],
      [-20, -40, 'A'],
      [-20, 40, 'R'],
      [-140, 0, 'pilot', 'L'],
      [140, 0, 'pilot', 'R'],
    ],
    hint: 'วาล์ว 5/2 · ตำแหน่งขวา P→B และ A→R · ตำแหน่งซ้าย P→A และ B→S',
  },
  valve53: {
    group: 'Directional Valves',
    th: 'วาล์ว 5/3',
    name: '5/3-Way Valve',
    short: 'V',
    body: '53',
    ports: [
      [0, 40, 'P'],
      [20, -40, 'B'],
      [20, 40, 'S'],
      [-20, -40, 'A'],
      [-20, 40, 'R'],
      [-200, 0, 'pilot', 'L'],
      [200, 0, 'pilot', 'R'],
    ],
    hint: 'วาล์ว 5/3 · ซ้าย P→A, B→S · ขวา P→B, A→R · ตำแหน่งกลางเลือกได้: ปิดทุกพอร์ต / ระบาย / จ่ายลม',
  },
  timeDelay: {
    group: 'Signal & Timing',
    th: 'วาล์วหน่วงเวลา',
    name: 'Time Delay Valve',
    short: 'V',
    body: '32',
    ports: [
      [-20, 40, 'P'],
      [-20, -40, 'A'],
      [20, 40, 'R'],
      [-180, 0, 'pilot', 'L'],
      [140, 0, 'pilot', 'R'],
    ],
    hint: 'วาล์ว 3/2 ไพลอทที่มีรูหรี่ เช็ควาล์ว และถังลมในตัว · สัญญาณลมที่พอร์ตไพลอท (12 แบบ NC, 10 แบบ NO) ต้องค้างครบเวลาที่ตั้ง วาล์วจึงสลับ · ตัดสัญญาณแล้วลมในถังระบายผ่านเช็ควาล์ว วาล์วคืนทันที',
  },
  pressureSeq: {
    group: 'Signal & Timing',
    th: 'วาล์วลำดับความดัน',
    name: 'Pressure Sequence Valve',
    short: 'V',
    body: '32',
    ports: [
      [-20, 40, 'P'],
      [-20, -40, 'A'],
      [20, 40, 'R'],
      [-180, 0, 'pilot', 'L'],
      [140, 0, 'pilot', 'R'],
    ],
    hint: 'วาล์ว 3/2 ที่สลับเมื่อความดันที่พอร์ตไพลอทถึงค่าที่ตั้ง · ใช้สั่งงานถัดไปเมื่อกระบอกสูบดันจนสุดและความดันขึ้นเต็มที่',
  },
  nonReturn: {
    group: 'Non-Return & Logic Valves',
    th: 'วาล์วกันกลับ เช็ควาล์ว',
    name: 'Non-Return (Check) Valve',
    short: 'V',
    ports: [
      [-40, 0, '1'],
      [40, 0, '2'],
    ],
    hint: 'ลมไหลได้ทางเดียว 1→2 · ทาง 2→1 ลูกบอลกดปิดบ่าวาล์ว',
  },
  shuttle: {
    group: 'Non-Return & Logic Valves',
    th: 'วาล์วเลือกทาง วาล์ว OR',
    name: 'Shuttle Valve (OR)',
    short: 'V',
    ports: [
      [-40, 0, 'X'],
      [40, 0, 'Y'],
      [0, -40, 'A'],
    ],
    hint: 'ฟังก์ชัน OR · มีลมเข้าทางเข้าใดทางเข้าหนึ่ง (ซ้ายหรือขวา) ก็มีลมออกที่ A · ลูกบอลปิดทางที่ไม่มีลม · ถ้าลมเข้าทั้งสองทาง ความดันที่สูงกว่าออกที่ A',
  },
  twoPressure: {
    group: 'Non-Return & Logic Valves',
    th: 'วาล์วสองแรงดัน วาล์ว AND',
    name: 'Two-Pressure Valve (AND)',
    short: 'V',
    ports: [
      [-40, 0, 'X'],
      [40, 0, 'Y'],
      [0, -40, 'A'],
    ],
    hint: 'ฟังก์ชัน AND · ต้องมีลมเข้าทั้งสองทาง (ซ้ายและขวา) จึงมีลมออกที่ A · ถ้าความดันไม่เท่ากัน ความดันที่ต่ำกว่าออกที่ A',
  },
  quickExhaust: {
    group: 'Non-Return & Logic Valves',
    th: 'วาล์วระบายเร็ว',
    name: 'Quick Exhaust Valve',
    short: 'V',
    ports: [
      [-40, 0, 'P'],
      [0, -40, 'A'],
    ],
    hint: 'มีลมที่ P: ลมผ่าน P→A · ไม่มีลมที่ P: ลมจาก A ระบายออกที่ตัววาล์วทันที ไม่ต้องย้อนกลับผ่านวาล์วควบคุม',
  },
  throttle: {
    group: 'Flow Control',
    th: 'วาล์วปรับอัตราการไหล วาล์วหรี่',
    name: 'Throttle Valve',
    short: 'V',
    ports: [
      [-40, 0, '1'],
      [40, 0, '2'],
    ],
    hint: 'หรี่ทางลมทั้งสองทิศ · ยิ่งเปิดน้อย กระบอกสูบยิ่งเคลื่อนที่ช้า',
  },
  flowControl: {
    group: 'Flow Control',
    th: 'วาล์วควบคุมอัตราการไหลทางเดียว',
    name: 'One-Way Flow Control Valve',
    short: 'V',
    ports: [
      [-40, 0, '1'],
      [40, 0, '2'],
    ],
    hint: 'ทาง 1→2 ลมไหลผ่านรูหรี่ (ปรับได้) · ทาง 2→1 ไหลผ่านเช็ควาล์วได้เต็มที่ · ใช้ปรับความเร็วแบบ meter-in / meter-out',
  },
  distributor: {
    group: 'Supply & Service',
    name: 'Air Distributor',
    th: 'แมนิโฟลด์กระจายลม',
    short: 'Z',
    ports: [[-120, 0, '1'], ...Array.from({ length: 8 }, (_, i) => [-80 + i * 40, -40, '2'])],
    hint: 'กระจายลมจากชุดปรับปรุงคุณภาพลมไปยังวาล์วหลายตัว · ช่องที่ไม่ได้ต่อจะปิดเอง',
  },
  serviceUnit: {
    group: 'Supply & Service',
    th: 'ชุดปรับปรุงคุณภาพลม',
    name: 'Air Service Unit',
    short: 'Z',
    ports: [
      [-40, 0, '1'],
      [40, 0, '2'],
    ],
    hint: 'กรองลม ปรับความดัน และแสดงความดันด้วยเกจ · ต่อหลังแหล่งจ่ายลม ก่อนเข้าวงจร',
  },
  gauge: {
    group: 'Supply & Service',
    th: 'เกจวัดความดัน มาโนมิเตอร์',
    name: 'Pressure Gauge',
    short: 'G',
    ports: [[0, 40, 'P']],
    hint: 'แสดงความดันลม (bar) ที่จุดที่ต่ออยู่ · ไม่ทำให้ลมรั่ว',
  },
  // Pneumatic-electric converter (course book ch. 2: pressure switch): air at X at or
  // above the setting switches the contacts of the same name on the control circuit.
  pressureSwitch: {
    group: 'Signal & Timing',
    th: 'สวิตช์ความดัน (สวิตช์แรงดัน)',
    name: 'Pressure Switch',
    short: 'S',
    ports: [[0, 40, 'X']],
    hint: 'สวิตช์ความดัน แปลงสัญญาณลมเป็นสัญญาณไฟฟ้า · ความดันที่ X ถึงค่าที่ตั้ง หน้าสัมผัสชื่อเดียวกันในวงจรควบคุมจะเปลี่ยนสภาวะ',
  },
  airMotor: {
    group: 'Actuators',
    th: 'มอเตอร์ลม',
    name: 'Air Motor',
    short: 'M',
    ports: [
      [-40, 0, 'A'],
      [40, 0, 'B'],
    ],
    hint: 'หมุนได้สองทิศทาง · ลมเข้า A ออก B หมุนทางหนึ่ง · ลมเข้า B ออก A หมุนกลับ',
  },
  semiRotary: {
    group: 'Actuators',
    th: 'ตัวขับหมุนครึ่งรอบ',
    name: 'Semi-Rotary Actuator',
    short: 'A',
    ports: [
      [-20, 40, 'A'],
      [20, 40, 'B'],
    ],
    hint: 'หมุนกลับไปมาในมุมจำกัด (0–180°) · ลมเข้า A หมุนไป ลมเข้า B หมุนกลับ',
  },
  single: {
    group: 'Actuators',
    th: 'กระบอกสูบทางเดียว',
    name: 'Single-Acting Cylinder',
    short: 'A',
    ports: [[-40, 40, 'A']],
    hint: 'ลมดันให้ยืด · ระบายลมแล้วสปริงดันลูกสูบกลับ',
  },
  double: {
    group: 'Actuators',
    th: 'กระบอกสูบสองทาง',
    name: 'Double-Acting Cylinder',
    short: 'A',
    ports: [
      [-40, 40, 'A'],
      [40, 40, 'B'],
    ],
    hint: 'จ่าย A / ระบาย B เพื่อยืด · จ่าย B / ระบาย A เพื่อหด',
  },
  // Branch point made by tapping on a tube while wiring (as in FluidSIM): one connection
  // point that any number of tubes can join. Not in the library.
  tubeNode: {
    group: 'Supply & Service',
    th: 'จุดแยกท่อ',
    name: 'Tube Branch Point',
    short: 'N',
    hidden: true,
    ports: [[0, 0, '']],
    hint: 'จุดแยกท่อ: ท่อทุกเส้นที่ต่อเข้าจุดนี้เชื่อมถึงกัน',
  },
  // Kept so older circuits open; new branches are made by tapping a tube (a dot), so the
  // tee is no longer offered in the library.
  junction: {
    hidden: true,
    group: 'Supply & Service',
    th: 'ข้อต่อสามทาง',
    name: 'Tee Junction',
    short: 'T',
    ports: [
      [-40, 0, '1'],
      [40, 0, '2'],
      [0, -40, '3'],
    ],
    hint: 'ใช้แยกท่อลม · เส้นที่ตัดกันไม่ถือว่าต่อถึงกัน',
  },
  exhaust: {
    group: 'Supply & Service',
    th: 'ทางระบายลม',
    name: 'Exhaust Port',
    short: '', // no automatic name on the circuit (like a tee); a typed label still shows
    ports: [[0, -20, 'R']],
    hint: 'ระบายออกสู่บรรยากาศ · ใช้ต่อปลายท่อระบาย',
  },
};
Object.assign(TYPES, ELECTRIC);
// Library entries: every part type, plus ready-set versions of a configurable valve that
// students look for by name (as FluidSIM lists a roller valve under signal elements).
export const PRESETS = {
  rollerLimit: {
    type: 'valve32',
    preset: { leftAct: 'roller', rightSpring: true, sensorAt: 'end' },
    group: 'Signal & Timing',
    th: 'ลิมิตวาล์ว วาล์วลูกกลิ้ง',
    name: '3/2 Roller Limit Valve',
    hint: 'วาล์ว 3/2 ปกติปิด ขับด้วยลูกกลิ้ง คืนด้วยสปริง · ตั้งชื่อกระบอกสูบ (เช่น 1A1) และตำแหน่งต้น/ปลายช่วงชักที่กดลูกกลิ้ง',
  },
  idleRollerLimit: {
    type: 'valve32',
    preset: { leftAct: 'idleRoller', rightSpring: true, sensorAt: 'end' },
    group: 'Signal & Timing',
    th: 'ลิมิตวาล์ว ลูกกลิ้งทางเดียว',
    name: '3/2 Idle-Return Roller Valve',
    hint: 'ลูกกลิ้งทางเดียว: ให้สัญญาณสั้น ๆ เฉพาะตอนกระบอกสูบวิ่งเข้าหา ขากลับไม่กด · ใช้แก้สัญญาณซ้อน',
  },
};
export const LIBRARY = () => [
  ...Object.entries(TYPES)
    .filter(([, t]) => !t.hidden)
    .map(([key, t]) => ({ key, type: key, preset: {}, ...t })),
  ...Object.entries(PRESETS).map(([key, p]) => ({ key, ...TYPES[p.type], ...p })),
];
// Per-device fields stored in files. Every field has a type and a default, so v1 files
// written before a field existed open with the default and behave exactly as before.
const LABEL = {
  kind: 'text',
  default: '',
  max: 12,
  pattern: /^[A-Za-z0-9+\-\u2212./]*$/, // accepts A+, A- and A− (U+2212)
  hint: 'ชื่ออุปกรณ์ เช่น A, B, 1V1',
};
// Each side of a way valve has an actuator and may have a return spring (as in FluidSIM's
// valve dialog). A solenoid side is switched by the valve solenoid of the same name (Y1.2)
// on the control circuit.
export const ACTUATORS = {
  none: 'None',
  pushbutton: 'Push button',
  lever: 'Lever',
  detent: 'Lever with detent',
  pilot: 'Pneumatic pilot',
  roller: 'Roller (limit valve)',
  idleRoller: 'Idle-return roller (one way)',
  solenoid: 'Solenoid (electrical)',
};
export const MECHANICAL = ['roller', 'idleRoller'];
// `default` fills a field missing from a saved file (older files relied on it); `fresh` is
// what a part gets when placed from the library: a bare valve the student equips.
const actuator = (def, hint) => ({
  kind: 'enum',
  default: def,
  fresh: 'none',
  values: Object.keys(ACTUATORS),
  labels: ACTUATORS,
  hint,
});
const spring = (def, hint) => ({ kind: 'bool', default: def, fresh: false, hint });
// A roller side is tripped by a cylinder (named by its label, e.g. 1A1) at its start or end
// position, like the marks on FluidSIM's distance rule.
const SENSOR = {
  sensor: {
    kind: 'text',
    default: '',
    max: 12,
    pattern: /^[A-Za-z0-9+\-\u2212./]*$/,
    hint: 'ชื่อกระบอกสูบที่กดลูกกลิ้งหรือที่เซนเซอร์ตรวจจับ เช่น 1.0 หรือ 1A1',
  },
  sensorAt: {
    kind: 'enum',
    default: 'end',
    values: ['start', 'end'],
    labels: { start: 'Start position (retracted)', end: 'End position (extended)' },
    hint: 'ตำแหน่งที่กระบอกสูบกดลูกกลิ้ง',
  },
};
// Name of the solenoid on a side (course book: Y1.2 extends, Y1.3 retracts cylinder 1A1).
const COIL = (hint) => ({
  kind: 'text',
  default: '',
  max: 12,
  pattern: /^[A-Za-z0-9+\-\u2212./]*$/,
  hint,
});
const COILS = {
  leftCoil: COIL('ชื่อโซลินอยด์ด้านซ้าย เช่น Y1.2'),
  rightCoil: COIL('ชื่อโซลินอยด์ด้านขวา เช่น Y1.3'),
};
const SIDES = {
  leftAct: actuator('pushbutton', 'ตัวขับด้านซ้าย'),
  leftSpring: spring(false, 'สปริงด้านซ้าย'),
  rightAct: actuator('none', 'ตัวขับด้านขวา'),
  rightSpring: spring(true, 'สปริงด้านขวา'),
  ...COILS,
  ...SENSOR,
};
// Valve position when the simulation starts ("rest" = the spring side / centre).
const INITIAL = {
  kind: 'enum',
  default: 'rest',
  values: ['rest', 'left', 'centre', 'right'],
  labels: {
    rest: 'Rest position (spring side)',
    left: 'Left box',
    centre: 'Centre box (3 positions only)',
    right: 'Right box',
  },
  hint: 'ตำแหน่งเริ่มต้นของวาล์ว',
};
// Port terminators (FluidSIM "Terminator"), per unconnected working port: 'plug' closes it; 'exhaust' marks it as an exhaust to
// atmosphere (ISO 1219 triangle), which behaves like an open port. No entry = open.
const PLUGS = {
  kind: 'plugs',
  default: {},
  hint: 'อุดปิดปลายพอร์ตที่ไม่ได้ต่อท่อ หรือกำหนดเป็นทางระบายลม (▽)',
};
// Settings a part type always has (shown nowhere, but kept in files for the solver).
const fixed = (value) => ({ kind: 'fixed', default: value });
const NORMAL = {
  kind: 'enum',
  default: 'NC',
  values: ['NC', 'NO'],
  labels: { NC: 'Normally closed (NC)', NO: 'Normally open (NO)' },
  hint: 'สภาวะปกติเมื่อไม่มีสัญญาณ',
};
const CENTRE = {
  kind: 'enum',
  default: 'closed',
  values: ['closed', 'exhaust', 'pressure'],
  labels: {
    closed: 'Closed centre',
    exhaust: 'Exhaust centre',
    pressure: 'Pressurised centre',
  },
  hint: 'ตำแหน่งกลาง',
};
// Cylinder settings as in FluidSIM's cylinder dialog (same defaults).
const CYLINDER_FIELDS = {
  label: LABEL,
  force: {
    kind: 'number',
    default: 0,
    min: -1000,
    max: 1000,
    step: 1,
    unit: 'N',
    hint: 'แรงโหลดที่ต้านการยืด (ค่าลบ = ช่วยดึงออก)',
  },
  stroke: {
    kind: 'number',
    default: 100,
    min: 1,
    max: 5000,
    step: 1,
    unit: 'mm',
    hint: 'ช่วงชักสูงสุด',
  },
  startPos: {
    kind: 'number',
    default: 0,
    min: 0,
    max: 5000,
    step: 1,
    unit: 'mm',
    hint: 'ตำแหน่งลูกสูบเมื่อเริ่มจำลอง (0 = หดสุด)',
  },
  pistonArea: {
    kind: 'number',
    default: 3.14,
    min: 0.25,
    max: 810,
    step: 0.01,
    unit: 'cm²',
    hint: 'พื้นที่หน้าลูกสูบ (ด้านยืด)',
  },
  ringArea: {
    kind: 'number',
    default: 2.72,
    min: 0.1,
    max: 750,
    step: 0.01,
    unit: 'cm²',
    hint: 'พื้นที่วงแหวนด้านก้านสูบ (ด้านหด)',
  },
  // Files from earlier releases: no longer used (speed now follows the physical model).
  travelTime: { kind: 'number', default: 1 / 0.45, min: 0.5, max: 10, hidden: true },
};
// Throttle opening in percent: the demonstration speed of a cylinder fed or exhausted
// through it scales with the opening (qualitative, not a flow calculation).
const OPENING = {
  kind: 'number',
  default: 30,
  min: 5,
  max: 100,
  step: 5,
  unit: '%',
  hint: 'ความเปิดของรูหรี่',
};
// Operating pressure of a supply and set pressure of a service unit (bar, gauge).
const PRESSURE = (def, hint) => ({
  kind: 'number',
  default: def,
  min: 0,
  max: 20,
  step: 0.1,
  unit: 'bar',
  hint,
});
// Timer relay delay (seconds) and counter preset (counts), as set on the device.
const DELAY = {
  kind: 'number',
  default: 3,
  min: 0.1,
  max: 600,
  step: 0.1,
  unit: 's',
  hint: 'เวลาที่ตั้ง (วินาที)',
};
const PRESET = {
  kind: 'number',
  default: 3,
  min: 1,
  max: 999,
  step: 1,
  integer: true,
  unit: '',
  hint: 'จำนวนครั้งที่ตั้ง (นับครบแล้วหน้าสัมผัสเปลี่ยนสภาวะ)',
};
const dimension = (value, min = 10, max = 2000) => ({
  kind: 'number',
  default: value,
  min,
  max,
  step: 1,
  integer: true,
});
const shapeFields = {
  width: dimension(160),
  height: dimension(80),
  dashed: { kind: 'bool', default: false },
};
export const FIELDS = {
  text: {
    text: { kind: 'text', default: 'Text', pattern: /^[^\x00-\x08\x0b\x0c\x0e-\x1f]*$/, max: 1000 },
    fontSize: dimension(18, 8, 96),
  },
  rectangle: { ...shapeFields },
  ellipse: { ...shapeFields },
  source: { label: LABEL, pressure: PRESSURE(6, 'ความดันใช้งานของแหล่งจ่าย') },
  valve22: { label: LABEL, normal: NORMAL, ...SIDES },
  valve32: { label: LABEL, normal: NORMAL, ...SIDES },
  valve42: { label: LABEL, ...SIDES },
  valve52: { label: LABEL, ...SIDES },
  valve53: {
    label: LABEL,
    centre: CENTRE,
    leftAct: actuator('lever', 'ตัวขับด้านซ้าย'),
    leftSpring: spring(true, 'สปริงด้านซ้าย'),
    rightAct: actuator('lever', 'ตัวขับด้านขวา'),
    rightSpring: spring(true, 'สปริงด้านขวา'),
    ...COILS,
    ...SENSOR,
  },
  pressureSeq: {
    label: LABEL,
    normal: NORMAL,
    setting: {
      kind: 'number',
      default: 3,
      min: 0.5,
      max: 20,
      step: 0.1,
      unit: 'bar',
      hint: 'ความดันไพลอทที่ทำให้วาล์วสลับ',
    },
    leftAct: fixed('pilot'),
    leftSpring: fixed(false),
    rightAct: fixed('none'),
    rightSpring: fixed(true),
  },
  timeDelay: {
    label: LABEL,
    normal: NORMAL,
    delay: {
      kind: 'number',
      default: 3,
      min: 0.1,
      max: 30,
      step: 0.1,
      unit: 's',
      hint: 'เวลาหน่วงหลังสัญญาณลมเข้า',
    },
    leftAct: fixed('pilot'),
    leftSpring: fixed(false),
    rightAct: fixed('none'),
    rightSpring: fixed(true),
  },
  serviceDetailed: { label: LABEL, pressure: PRESSURE(6, 'ความดันลมออก') },
  startupValve: { label: LABEL, pressure: PRESSURE(6, 'ความดันลมออก') },
  single: CYLINDER_FIELDS,
  double: CYLINDER_FIELDS,
  junction: {},
  tubeNode: {},
  exhaust: {},
  nonReturn: { label: LABEL },
  distributor: {
    label: { ...LABEL, default: '0Z2' },
    outlets: { kind: 'enum', values: [4, 6, 8], default: 6 },
  },
  serviceUnit: { label: LABEL, pressure: PRESSURE(6, 'ความดันที่ตั้งไว้ที่ตัวปรับความดัน') },
  gauge: { label: LABEL },
  pressureSwitch: {
    label: { ...LABEL, default: 'S1.3', hint: 'ชื่อสวิตช์ความดัน เช่น S1.3 (ตั้งชื่อหน้าสัมผัสให้ตรงกัน)' },
    setting: { ...PRESSURE(4, 'ความดันที่ทำให้หน้าสัมผัสเปลี่ยนสภาวะ'), min: 0.5 },
  },
  airMotor: { label: LABEL },
  semiRotary: {
    label: LABEL,
    startPos: {
      kind: 'number',
      default: 0,
      min: 0,
      max: 180,
      step: 5,
      unit: '°',
      hint: 'มุมเริ่มต้น',
    },
  },
  shuttle: { label: LABEL },
  twoPressure: { label: LABEL },
  quickExhaust: { label: LABEL },
  throttle: { label: LABEL, opening: OPENING },
  flowControl: { label: LABEL, opening: OPENING },
  supply24: {},
  supply0: {},
  wireNode: {},
};

// FluidSIM 5 §§21.2.6–13. Keep terminal order stable in saved sheets.
const quantity = (value, min, max, unit, hint, step = 0.01) => ({
  kind: 'number',
  default: value,
  min,
  max,
  unit,
  hint,
  step,
});
const bar = (value, min = -1, max = 20, hint = 'ค่าความดันที่ตั้ง') =>
  quantity(value, min, max, 'bar', hint);
const choice = (values, hint) => ({ kind: 'enum', values, default: values[0], hint });
const hysteresis = bar(0, 0, 10, 'ส่วนต่างความดันก่อนคืนสวิตช์');
FIELDS.pressureSwitch.hysteresis = hysteresis;
const outA = { ...LABEL, default: 'S1.3', hint: 'ชื่อหน้าสัมผัสขาออก A' };
const outputs = (flow = false) => {
  const unit = flow ? 'l/min' : 'bar';
  const channel = (suffix) =>
    Object.fromEntries(
      Object.entries({
        outputFunction: choice(['Make', 'Break'], 'ชนิดหน้าสัมผัส'),
        switchingFunction: choice(['Threshold', 'Window'], 'ตรวจค่าขั้นต่ำหรือช่วง'),
        sp1: quantity(flow ? 10 : 3, flow ? 0 : -1, flow ? 5000 : 20, unit, 'จุดสลับล่าง'),
        sp2: quantity(flow ? 20 : 10, flow ? 0 : -1, flow ? 5000 : 20, unit, 'จุดสลับบน'),
        hysteresis: flow ? quantity(0, 0, 5000, unit, 'ส่วนต่างก่อนคืนสวิตช์') : hysteresis,
      }).map(([k, v]) => [k + suffix, v]),
    );
  return {
    label: outA,
    ...channel(''),
    outB: { ...outA, default: 'S1.4', hint: 'ชื่อหน้าสัมผัสขาออก B' },
    ...channel('B'),
  };
};
const instrument = 'Measuring instruments',
  timing = 'Signal & Timing';
function device(type, name, th, ports, fields = {}, options = {}, group = timing) {
  TYPES[type] = accessory(group, group === 'Vacuum' ? 'V' : 'S', name, th, th, ports, {
    ...options,
    device: true,
  });
  FIELDS[type] = { label: LABEL, ...fields };
}
const singleTap = [[0, 40, 'P']],
  dualTap = [
    [-40, -20, 'P1'],
    [-40, 20, 'P2'],
  ];
const measure = (type, name, th, ports, fields, options) =>
  device(type, name, th, ports, fields, options, instrument);
measure('differentialGauge', 'Differential pressure gauge', 'วัดผลต่างความดันซ้ายลบขวา', inlinePorts);
measure('pressureIndicator', 'Pressure indicator', 'ไฟติดเมื่อความดันสูงกว่าค่าที่ตั้ง', singleTap, {
  setting: bar(3),
});
const meter = { meter: true, passage: true };
measure('flowMeter', 'Flow meter', 'ประมาณอัตราการไหล', verticalPorts, {}, meter);
measure('flowMeterTotal', 'Flow meter', 'ประมาณปริมาตรลมสะสม', verticalPorts, {}, meter);
const { label, outputFunction, switchingFunction, sp1, sp2 } = outputs();
measure(
  'pressureSensorDisplay',
  'Pressure sensor with display',
  'วัดความดันและสั่งหน้าสัมผัสชื่อเดียวกัน',
  [[-40, 0, 'P']],
  { label, outputFunction, switchingFunction, sp1, sp2, hysteresis },
);
measure(
  'pressureSensorDual',
  'Pressure sensor with switching outputs and display',
  'วัดความดันสองช่องแยกกัน',
  [
    [-40, -20, 'In A'],
    [-40, 20, 'In B'],
  ],
  outputs(),
);
measure(
  'flowSensor',
  'Flow sensor',
  'สั่งหน้าสัมผัสจากอัตราการไหลหรือปริมาตร',
  [
    [-20, 40, '1'],
    [-20, -40, '2'],
  ],
  {
    ...outputs(true),
    modeA: choice(['Flow', 'Volume'], 'ค่าที่ใช้สั่งขาออก A'),
    volumeSP: quantity(100, 0, 1e6, 'l', 'ปริมาตรสะสมที่สั่งสวิตช์'),
  },
  meter,
);
device('vacuumSwitch', 'Vacuum switch', 'สลับเมื่อความดันต่ำกว่าค่าที่ตั้ง', [[40, 0, 'P']], {
  label,
  setting: bar(-0.25),
});
device('diffPressureSwitch', 'Differential pressure switch', 'สลับเมื่อผลต่างความดันเกินค่าที่ตั้ง', dualTap, {
  label,
  setting: bar(3, -20),
  hysteresis,
});
const vacuum = (type, name, th, ports, fields, options) =>
  device(type, name, th, ports, fields, { vacuum: true, ...options }, 'Vacuum');
const nozzleFields = {
  maxVac: bar(-0.85, -1, 0, 'สุญญากาศสูงสุด'),
  operatingPressure: bar(4.25, 0.01, 20, 'ความดันจ่ายที่ให้สุญญากาศสูงสุด'),
  consumption: quantity(11.6, 0, 5000, 'l/min', 'อัตราสิ้นเปลืองลม'),
  suctionRate: quantity(6, 0, 5000, 'l/min', 'อัตราดูดสูงสุด'),
};
const nozzlePorts = [
  [-60, 0, '1'],
  [0, 40, '1v'],
  [60, 0, '3'],
];
for (const type of ['vacuumNozzle', 'vacuumNozzle2'])
  vacuum(type, 'Vacuum suction nozzle', 'หัวสร้างสุญญากาศ', nozzlePorts, nozzleFields, {
    nozzle: true,
  });
vacuum(
  'ejectorPulse',
  'Single-stage ejector with repulsion mechanism',
  'เป่าปลดชิ้นงานเมื่อตัดลม',
  [
    [-60, 20, '1'],
    [0, 60, '1v'],
    [60, 20, '3'],
    [0, -60, 'V'],
  ],
  { ...nozzleFields, volume: quantity(0.05, 0.001, 100, 'l', 'ปริมาตรถังเป่าปลด', 0.001) },
  { nozzle: true },
);
vacuum('suctionCup', 'Suction cup', 'แตะเพื่อวางถ้วยบนชิ้นงานหรือยกขึ้น', [[0, -40, '1v']], {
  diameter: quantity(20, 0.1, 1000, 'mm', 'เส้นผ่านศูนย์กลาง'),
  load: quantity(0.1, 0, 1000, 'kg', 'มวลชิ้นงาน'),
  safety: quantity(1, 1, 100, '', 'ตัวคูณความปลอดภัย'),
});
vacuum('vacuumSecurityValve', 'Vacuum security valve', 'ตัดสาขาที่ถ้วยเปิดรับอากาศ', [
  [0, -60, '1v'],
  [0, 60, '2v'],
]);
const groupPorts = [
  [40, 40, '1'],
  [40, -40, '2'],
  [60, 40, '3'],
];
vacuum(
  'vacuumActuatorValve',
  'Adjustable vacuum actuator valve',
  'สลับตามระดับสุญญากาศ',
  [...groupPorts, [-60, 40, '1v']],
  { setting: bar(-0.25, -1, 0) },
);
device(
  'pressureSeqGroup',
  'Pressure sequence valve',
  'สลับเมื่อความดันไพลอทถึงค่าที่ตั้ง',
  [...groupPorts, [-60, 40, '12']],
  { setting: bar(3, 0) },
);
for (const no of [false, true])
  device(
    no ? 'timeDelayGroupNO' : 'timeDelayGroupNC',
    'Time delay valve, normally ' + (no ? 'open' : 'closed'),
    'หน่วงเวลาตามปริมาตรและอัตราการไหล',
    [...groupPorts, [-100, 0, no ? '10' : '12']],
    {
      opening: quantity(100, 0, 100, '%', 'ระดับเปิด'),
      flow: quantity(10, 0.01, 5000, 'l/min', 'อัตราการไหล'),
      volume: quantity(0.01, 0.001, 100, 'l', 'ปริมาตรถัง', 0.001),
    },
    { delayGroup: true },
  );
export const groupDelay = (c) =>
  Math.min(100, Math.max(0.1, (3 * (c.volume / 0.01) * (10 / c.flow)) / (c.opening / 100)));
for (const tab of [false, true])
  device(
    tab ? 'stepperTAB' : 'stepperTAA',
    'Stepper module, type ' + (tab ? 'TAB' : 'TAA'),
    'แตะเพื่อเลือกขั้นตอนนี้',
    [
      [0, -80, 'A'],
      [-100, 0, 'Yn'],
      [-80, 80, 'X'],
      [100, 0, 'Yn+1'],
      [-100, 20, 'P'],
      [100, 20, 'P'],
      [-100, 60, 'L'],
      [100, 60, 'L'],
      [-100, 40, 'Zn'],
      [100, 40, 'Zn+1'],
    ],
    { initial: choice(tab ? ['Right', 'Left'] : ['Left', 'Right'], 'ตำแหน่งเริ่มต้น') },
    { stepper: true },
  );
const bank = (y, prefix) =>
  Array.from({ length: 12 }, (_, i) => [i * 20 - 100, y, prefix + (i + 1)]);
device('quickstepper', 'Quickstepper', 'ทำงานทีละขั้นเมื่อได้รับสัญญาณตอบกลับ', [
  [-160, -40, 'P'],
  [-160, -20, 'MAN'],
  [-160, 0, 'AUTO'],
  [-160, 20, 'L'],
  ...bank(-60, 'A'),
  ...bank(60, 'X'),
]);
device('twoHandZSB', 'Control block for two-hand start ZSB', 'กดทั้งสองด้านภายในครึ่งวินาที', [
  [-100, 20, '11'],
  [100, 20, '12'],
  [100, -20, '2'],
  [-40, -60, '3'],
]);
device(
  'pneumaticCounter',
  'Pneumatic counter',
  'นับถอยหลังที่ 12 แตะเพื่อตั้งใหม่',
  [
    [40, -40, '2'],
    [-80, 0, '12'],
    [80, 0, '10'],
    [40, 40, '1'],
  ],
  { preset: { ...PRESET, min: 0, max: 9999 } },
);
device('ringSensor', 'Ring sensor', 'แตะเพื่อสลับการตรวจพบวัตถุ', [
  [60, 0, '1'],
  [20, -40, '2'],
]);
for (const opening of [false, true])
  for (const adj of [false, true])
    device(
      'pressureComp' + (opening ? 'Opening' : 'Closing') + (adj ? 'Adj' : ''),
      (opening ? 'Opening' : 'Closing') + ' pressure compensator' + (adj ? ' (adjustable)' : ''),
      'เปรียบเทียบความดันพอร์ต 3 และ 4',
      [...verticalPorts, [-40, 0, '3'], [60, 20, '4']],
      { setting: { ...bar(4, 0), readOnly: !adj } },
      { compensator: true, opening },
      'Pressure',
    );
// Electrical parts: a name (S1, K1, Y1.2, H1); switches carry their fixed operator so the
// page treats them like a valve's manual side (hold a pushbutton, toggle a detent switch).
for (const [type, t] of Object.entries(ELECTRIC))
  if (!FIELDS[type])
    FIELDS[type] = {
      label: {
        ...LABEL,
        default: ELECTRIC_LABELS[type] || '',
        hint: 'ชื่ออุปกรณ์ เช่น S1, K1, Y1.2, H1',
      },
      ...(t.switch ? { leftAct: fixed(t.switch) } : {}),
      ...(t.mech ? SENSOR : {}),
      ...(t.timer ? { delay: DELAY } : {}),
      ...(t.counter === 'count' ? { preset: PRESET } : {}),
      ...(t.logic ? { program: { kind: 'program', default: emptyProgram() } } : {}),
    };
for (const [type, t] of Object.entries(TYPES)) {
  if (FIELDS[type]) continue;
  if (t.linear) {
    const fields = { ...CYLINDER_FIELDS };
    if (type === 'reverseSingle') delete fields.startPos; // always starts spring-extended
    if (type === 'multiPosition') {
      // FluidSIM 5 p. 458: total stroke and intermediate stop (the shorter stroke is half).
      delete fields.startPos;
      fields.stroke = {
        ...CYLINDER_FIELDS.stroke,
        default: 200,
        label: 'Total stroke · ระยะชักรวม (mm)',
      };
      fields.mid = {
        ...CYLINDER_FIELDS.stroke,
        default: 100,
        label: 'Intermediate stop · ตำแหน่งหยุดกลาง (mm)',
      };
    }
    FIELDS[type] = fields;
    continue;
  }
  const fields = (FIELDS[type] = { label: LABEL });
  if (t.regulator || t.supply) fields.pressure = { ...PRESSURE(t.supply ? 6 : 4, t.hint), max: 10 };
  if (type === 'orificeAdjustable') fields.opening = OPENING;
  if (type === 'reservoir' || type === 'reservoir2')
    // FluidSIM 5 p. 410: volume 0.001 … 1000 l, default 1 l.
    fields.volume = quantity(1, 0.001, 1000, 'l', 'ปริมาตรถัง (ลิตร) ถังใหญ่เติมช้ากว่า', 0.001);
}
for (const [type, fields] of Object.entries(FIELDS)) {
  if (TYPES[type].body) fields.initial = INITIAL;
  if (
    !['source', 'distributor', 'gauge', 'exhaust', 'pressureSwitch'].includes(type) &&
    !TYPES[type].electric &&
    !TYPES[type].drawing &&
    !TYPES[type].supply
  )
    fields.plugs = PLUGS;
}
const ALL_FIELDS = new Set([...Object.values(FIELDS).flatMap(Object.keys), 'actuator']);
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
export function defaultsFor(type, fresh = false) {
  return Object.fromEntries(
    Object.entries(FIELDS[type]).map(([n, f]) => [
      n,
      structuredClone(fresh && 'fresh' in f ? f.fresh : f.default),
    ]),
  );
}
function readField(f, value) {
  if (value === undefined) return f.kind === 'program' ? structuredClone(f.default) : f.default;
  if (f.kind === 'program') return readProgram(value);
  if (f.kind === 'text')
    return typeof value === 'string' && value.length <= f.max && f.pattern.test(value)
      ? value
      : undefined;
  if (f.kind === 'enum') return f.values.includes(value) ? value : undefined;
  if (f.kind === 'bool') return typeof value === 'boolean' ? value : undefined;
  if (f.kind === 'fixed') return value === f.default ? value : undefined;
  if (f.kind === 'plugs') {
    if (value === null || typeof value !== 'object' || Array.isArray(value)) return undefined;
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      if (!/^[0-9]+$/.test(k) || (v !== 'plug' && v !== 'exhaust')) return undefined;
      out[k] = v;
    }
    return out;
  }
  if (f.kind === 'number')
    return Number.isFinite(value) &&
      (!f.readOnly || value === f.default) &&
      value >= f.min &&
      value <= f.max &&
      (!f.integer || Number.isInteger(value))
      ? value
      : undefined;
}
export const key = (id, p) => `${id}:${p}`;
export function portPoint(c, p) {
  const a = TYPES[c.type].ports[p];
  return { x: c.x + a[0], y: c.y + a[1] };
}
export const isValve = (c) => !!TYPES[c.type]?.body;
// Name shown on the circuit: the label set by the user, otherwise a short tag like V2 or A3.
export const tagOf = (c) =>
  c.label || (TYPES[c.type].short === '' ? '' : TYPES[c.type].short + c.id.slice(1));
const portIndex = (type, letter) => TYPES[type].ports.findIndex((p) => p[2] === letter);
// Passages in each position box of a way valve, left box first. Each entry is
// [from, to] in flow direction (used for arrows); listed ports not in any pair are blocked.
export function boxes(c) {
  const nc = c.normal !== 'NO';
  switch (TYPES[c.type].body) {
    case '22':
      return nc ? [[['P', 'A']], []] : [[], [['P', 'A']]];
    case '32':
      return nc ? [[['P', 'A']], [['A', 'R']]] : [[['A', 'R']], [['P', 'A']]];
    case '42':
      return [
        [
          ['P', 'A'],
          ['B', 'R'],
        ],
        [
          ['P', 'B'],
          ['A', 'R'],
        ],
      ];
    case '52':
      return [
        [
          ['P', 'A'],
          ['B', 'S'],
        ],
        [
          ['P', 'B'],
          ['A', 'R'],
        ],
      ];
    case '53':
      return [
        [
          ['P', 'A'],
          ['B', 'S'],
        ],
        {
          closed: [],
          exhaust: [
            ['A', 'R'],
            ['B', 'S'],
          ],
          pressure: [
            ['P', 'A'],
            ['P', 'B'],
          ],
        }[c.centre || 'closed'],
        [
          ['P', 'B'],
          ['A', 'R'],
        ],
      ];
  }
  return [];
}
// A pilot port exists only on a side whose actuator is a pneumatic pilot.
export function portEnabled(c, p) {
  const port = TYPES[c.type].ports[p];
  if (!port) return false;
  if (c.type === 'distributor') return p <= (c.outlets ?? 6);
  if (port[2] !== 'pilot') return true;
  return c[port[3] === 'L' ? 'leftAct' : 'rightAct'] === 'pilot';
}
// ISO 5599 number of a working port, used to name pilot ports 12 / 14 / 10.
function isoNumber(c, letter) {
  const body = TYPES[c.type].body;
  if (letter === 'A') return body === '22' || body === '32' ? 2 : 4;
  if (letter === 'B') return 2;
  return 0;
}
// Port names on the circuit. 'iso' (default, as in FluidSIM and on real valves): working ports
// numbered after ISO 5599 (P=1, B=2, S=3, A=4, R=5; on 2/2 and 3/2 P=1, A=2, R=3; logic
// valves inputs 1, output 2). 'book': the course book letters P, A, B, R, S. Only the display
// changes; files, wiring and the simulation keep the letters.
let portNaming = 'iso';
export const PORT_NAMING_KEY = 'relaylab.portNaming';
export const setPortNaming = (mode) => (portNaming = mode === 'book' ? 'book' : 'iso');
export const getPortNaming = () => portNaming;
const ISO_PORTS = {
  22: { P: '1', A: '2' },
  32: { P: '1', A: '2', R: '3' },
  42: { P: '1', A: '4', B: '2', R: '3' },
  52: { P: '1', B: '2', S: '3', A: '4', R: '5' },
  53: { P: '1', B: '2', S: '3', A: '4', R: '5' },
  shuttle: { X: '1', Y: '1', A: '2' },
  twoPressure: { X: '1', Y: '1', A: '2' },
  quickExhaust: { P: '1', A: '2' },
  // FluidSIM draws the supply, exhaust and gauge connections without a name.
  source: { P: '' },
  exhaust: { R: '' },
  gauge: { P: '' },
};
const isoMap = (type) => ISO_PORTS[TYPES[type]?.body] || ISO_PORTS[type];
export function portName(type, letter) {
  if (TYPES[type]?.device && !TYPES[type].stepper && type !== 'quickstepper')
    return portNaming === 'book'
      ? ({ 1: 'P', 2: 'A', 3: 'R', 4: 'B', 11: 'X', 12: 'Y', 10: 'Z' }[letter] ?? letter)
      : letter === 'P'
        ? '1'
        : letter;
  if (portNaming === 'book') return letter;
  return isoMap(type)?.[letter] ?? letter;
}
// Port letters inside a Thai note (hint, How it works step) in the chosen naming: "P→A" on a
// 3/2 valve reads "1→2". Device names such as 1A1, S1.3, Y1.2 or A+ are left alone.
export function portWords(type, text) {
  const map = portNaming === 'book' ? null : isoMap(type);
  if (!map || !text) return text;
  return String(text).replace(
    /(^|[^A-Za-z0-9.])([PABRSXY])(?=$|[^A-Za-z0-9+\-\u2212.])/g,
    (m, pre, l) => (map[l] ? pre + map[l] : m),
  );
}
// Pilot port name: 1 followed by the port that P connects to in the box it selects, or 10.
export function portLabel(c, p) {
  const port = TYPES[c.type].ports[p];
  if (port[2] !== 'pilot') return portName(c.type, port[2]);
  const b = boxes(c),
    box = port[3] === 'L' ? b[0] : b[b.length - 1],
    out = box.find(([f]) => f === 'P');
  return out ? '1' + isoNumber(c, out[1]) : '10';
}
// Position a valve takes with no signal: the spring side, the centre of a spring-centred
// 3-position valve, otherwise the right box.
export function restPosition(c) {
  const n = boxes(c).length;
  if (n === 3) return 1;
  if (c.leftSpring && !c.rightSpring) return 0;
  return n - 1;
}
// Position at the start of a simulation: the chosen box, or the rest position.
export function initialPosition(c) {
  const n = boxes(c).length;
  return { left: 0, centre: 1, right: n - 1 }[c.initial] ?? restPosition(c);
}
// Problems that make a valve configuration impossible to operate; empty when valid.
export function valveProblems(c) {
  if (!isValve(c)) return [];
  const n = boxes(c).length,
    out = [];
  if (n === 2 && c.leftSpring && c.rightSpring) out.push('วาล์ว 2 ตำแหน่งมีสปริงได้ข้างเดียว');
  // For 2/2 and 3/2 the NC/NO setting describes the right (spring / rest) box.
  if (['22', '32'].includes(TYPES[c.type].body) && c.leftSpring)
    out.push('วาล์ว 2/2 และ 3/2 ใช้สปริงด้านขวา (ตำแหน่งปกติตามที่ตั้ง NC/NO)');
  if (n === 3 && c.leftSpring !== c.rightSpring)
    out.push('วาล์ว 5/3 ต้องมีสปริงทั้งสองข้าง (สปริงจัดกลาง) หรือไม่มีเลย');
  if (c.initial === 'centre' && n !== 3) out.push('ตำแหน่งกลางมีเฉพาะวาล์ว 3 ตำแหน่ง');
  if (MECHANICAL.includes(c.leftAct) && MECHANICAL.includes(c.rightAct))
    out.push('ลูกกลิ้งมีได้ข้างเดียว');
  return out;
}
// Sides still to equip (a new valve comes bare, as in FluidSIM): shown as hints, not errors.
export function valveMissing(c) {
  if (!isValve(c)) return [];
  const n = boxes(c).length;
  return [
    ['left', 'ซ้าย'],
    ['right', 'ขวา'],
  ]
    .filter(([side]) => c[side + 'Act'] === 'none' && (n === 3 || !c[side + 'Spring']))
    .map(([, th]) => `ด้าน${th}ยังไม่มีตัวขับ${n === 3 ? '' : 'หรือสปริง'}`);
}
// Parts that move between two end positions (0 = retracted / start angle, 1 = end).
export const MOVERS = [
  'single',
  'double',
  'semiRotary',
  ...Object.keys(TYPES).filter((k) => TYPES[k].linear),
];
export const strokeLength = (c) =>
  c.type === 'semiRotary' ? 180 : c.stroke || defaultsFor(c.type).stroke;
export function initialState(doc) {
  const state = {
    time: 0,
    active: {}, // left-side manual signal (held button or latched detent)
    activeRight: {}, // right-side manual signal
    off: {},
    valve: Object.fromEntries(
      doc.components.filter(isValve).map((c) => [c.id, initialPosition(c)]),
    ),
    position: Object.fromEntries(
      doc.components
        .filter((c) => MOVERS.includes(c.type))
        .map((c) => [
          c.id,
          c.type === 'reverseSingle' ? 1 : Math.min(1, (c.startPos || 0) / strokeLength(c)),
        ]),
    ),
    chambers: {},
    rotation: {},
  };
  for (const c of doc.components)
    if (TYPES[c.type].device) {
      state.devices ??= {};
      state.devices[c.id] = { on: c.initial === 'Right', remaining: c.preset, step: 1, total: 0 };
    }
  updateMechanical(doc, state); // e.g. a roller at the start position is pressed at rest
  return state;
}
// Logic elements whose internal path depends on which inputs have air.
const LOGIC = ['shuttle', 'twoPressure', 'quickExhaust', 'twoHandZSB'];
// Air network as a directed graph of ports. Tubes, tees and valve passages work both ways;
// check valves only one way; throttles carry a factor (opening) used for cylinder speed.
// A throttle restricts even when fully open: just under 1, so a reservoir behind it fills over
// time (reservoirVolumes) while the cylinder speed factor stays practically the same.
const throttleF = (opening) => Math.min(opening / 100, 0.999);
function graph(doc, state, skip) {
  const arcs = new Map(),
    connected = new Set(),
    supplies = [],
    supplyP = new Map(),
    vents = [];
  const node = (k) => (arcs.has(k) ? arcs.get(k) : (arcs.set(k, []), arcs.get(k)));
  const arc = (a, b, f = 1, cap = Infinity) => {
    node(a).push([b, f, cap]);
    node(b);
  };
  const both = (a, b, f = 1) => {
    arc(a, b, f);
    arc(b, a, f);
  };
  // The electrical control circuit is solved separately (electro-model.js).
  const air = doc.components.filter((c) => !isElectric(c) && !TYPES[c.type].drawing),
    electricIds = new Set(doc.components.filter(isElectric).map((c) => c.id));
  for (const c of air)
    TYPES[c.type].ports.forEach((_, p) => {
      if (c.type !== 'distributor' || portEnabled(c, p)) node(key(c.id, p));
    });
  for (const w of doc.wires) {
    if (electricIds.has(w.a[0]) || electricIds.has(w.b[0])) continue;
    const a = key(...w.a),
      b = key(...w.b);
    both(a, b);
    connected.add(a);
    connected.add(b);
  }
  for (const c of air) {
    const k = (p) => key(c.id, typeof p === 'number' ? p : portIndex(c.type, p));
    if (c.type === 'distributor') for (let i = 1; i <= (c.outlets ?? 6); i++) both(k(0), k(i));
    if (c.type === 'junction') {
      both(k(0), k(1));
      both(k(1), k(2));
    }
    if (isValve(c)) {
      const b = boxes(c),
        pos = state.valve?.[c.id] ?? restPosition(c);
      for (const [from, to] of b[Math.min(pos, b.length - 1)]) both(k(from), k(to));
    }
    const t = TYPES[c.type];
    if (t.device) {
      const d = state.devices[c.id];
      const output = (i, source, on) => {
        if (on) arc(k(source), k(i));
        else vents.push(k(i));
      };
      // The ejector consumes air internally. A through arc to the open exhaust
      // would incorrectly depressurise the entire supply as a short circuit.
      if (t.nozzle) vents.push(k(2));
      if (t.delayGroup || c.type === 'pressureSeqGroup' || c.type === 'vacuumActuatorValve')
        both(k(1), k(d.on !== (c.type === 'timeDelayGroupNO') ? 0 : 2));
      if (t.compensator && c.id !== skip && state.logic?.[c.id] === 'open') both(k(0), k(1));
      // Simplification: the ring's low-pressure signal includes its amplifier.
      if (c.type === 'ringSensor') output(1, 0, d.object);

      if (c.type === 'pneumaticCounter') {
        output(0, 3, d.remaining === 0);
      }
      if (t.stepper) {
        both(k(4), k(5));
        both(k(6), k(7));
        for (const i of [0, 3]) output(i, 4, d.on);
        // Zn is the impulse returning to the previous memory. Holding it
        // for the entire step would interlock a two-module loop.
        output(8, 4, d.resetPrevious);
      }
      if (c.type === 'quickstepper')
        for (let i = 1; i <= 12; i++) output(3 + i, 0, d.on && d.step === i);
    }
    if (t.passage) both(k('1'), k('2'));
    if (t.restriction) both(k('1'), k('2'), throttleF(c.opening ?? 30));
    if (t.pilotCheck) {
      const active = state.pilot?.[k(2)];
      if (t.pilotCheck === 'open') {
        arc(k('1'), k('2'));
        if (active) arc(k('2'), k('1'));
      } else if (!active) arc(k('1'), k('2'));
    }
    if (c.type === 'nonReturn' || c.type === 'springCheck') arc(k('1'), k('2'));
    if (c.type === 'startupValve' && state.off[c.id]) {
      // Closed inlet, downstream side open to the integral exhaust.
      vents.push(k('2'));
    } else if (
      c.type === 'serviceUnit' ||
      c.type === 'serviceDetailed' ||
      c.type === 'startupValve' ||
      t.regulator
    ) {
      // Regulator: output pressure limited to the set pressure; air flows back freely.
      arc(k('1'), k('2'), 1, c.pressure ?? 6);
      arc(k('2'), k('1'));
    }
    if (c.type === 'throttle') both(k('1'), k('2'), throttleF(c.opening));
    if (c.type === 'flowControl') {
      arc(k('1'), k('2'), throttleF(c.opening)); // through the throttle
      arc(k('2'), k('1')); // free flow through the check valve
    }
    if (LOGIC.includes(c.type) && c.id !== skip) {
      const st = state.logic?.[c.id] ?? 'both';
      if (c.type === 'twoHandZSB') {
        if (st === 'X' || st === 'Y') arc(k(st === 'X' ? 0 : 1), k(2));
        else both(k(2), k(3));
      } else if (c.type === 'quickExhaust') {
        if (st === 'P') both(k('P'), k('A'));
        else {
          both(k('A'), c.id + ':ex');
          vents.push(c.id + ':ex');
        }
      } else {
        if (st !== 'Y') both(k('X'), k('A'));
        if (st !== 'X') both(k('Y'), k('A'));
      }
    }
  }
  for (const c of air)
    TYPES[c.type].ports.forEach((port, p) => {
      const k = key(c.id, p);
      if (TYPES[c.type].supply && !state.off[c.id]) {
        supplies.push(k);
        supplyP.set(k, c.pressure ?? 6);
      }
      // An unconnected working port is open to atmosphere. A pilot port only leads to the
      // pilot chamber, so an unconnected one simply has no signal.
      if (
        c.type === 'exhaust' ||
        (TYPES[c.type].supply && state.off[c.id]) ||
        (!connected.has(k) &&
          !(c.type === 'distributor' && p > 0) &&
          !TYPES[c.type].stepper &&
          c.type !== 'quickstepper' &&
          port[2] !== 'pilot' &&
          !(TYPES[c.type].pilotCheck && p === 2) &&
          c.type !== 'gauge' &&
          c.type !== 'pressureSwitch' &&
          c.plugs?.[p] !== 'plug')
      )
        vents.push(k);
    });
  const g = { arcs, supplies, supplyP, vents };
  // Check downstream pressure before attaching the relief path. A capped inlet
  // alone cannot trigger it. Port 3 follows its actual tube or plug to atmosphere.
  let pressures;
  for (const c of air)
    if (TYPES[c.type].relieving) {
      pressures ??= pressureReach(g);
      const out = key(c.id, 1);
      if ((pressures.get(out) ?? state.pressure?.[out] ?? 0) > c.pressure) {
        // Isolate the feed so venting excess downstream air cannot dump the supply.
        arcs.set(
          key(c.id, 0),
          arcs.get(key(c.id, 0)).filter(([to]) => to !== out),
        );
        arc(out, key(c.id, 2));
      }
    }
  return g;
}
// Widest-path reach: for each port the best (largest) bottleneck factor on a path from the
// starts, following arcs forward (or backward). 0 means unreachable.
function reach(g, starts, backward) {
  let adj = g.arcs;
  if (backward) {
    adj = new Map([...g.arcs.keys()].map((k) => [k, []]));
    for (const [a, list] of g.arcs) for (const [b, f] of list) adj.get(b).push([a, f]);
  }
  const best = new Map(starts.map((k) => [k, 1])),
    queue = [...starts];
  while (queue.length) {
    const a = queue.shift(),
      fa = best.get(a);
    for (const [b, f] of adj.get(a) || []) {
      const v = Math.min(fa, f);
      if (v > (best.get(b) || 0)) {
        best.set(b, v);
        queue.push(b);
      }
    }
  }
  return best;
}
// Highest supply pressure that can reach each port (regulators cap it), in bar gauge.
function pressureReach(g) {
  const best = new Map(g.supplies.map((k) => [k, g.supplyP.get(k)])),
    queue = [...g.supplies];
  while (queue.length) {
    const a = queue.shift(),
      pa = best.get(a);
    for (const [b, , cap] of g.arcs.get(a) || []) {
      const v = Math.min(pa, cap ?? Infinity);
      if (v > (best.get(b) ?? -1)) {
        best.set(b, v);
        queue.push(b);
      }
    }
  }
  return best;
}
// Reservoir volume (FluidSIM 5 p. 410: "large time delays can be attained when used in
// conjunction with throttle valves"). The ports joined to a reservoir by unrestricted passages
// form one volume. If air reaches that volume only through a throttle (bottleneck factor < 1),
// the volume fills over time; if it can only exhaust through a throttle, it empties over time.
// While the stored pressure is below half the feeding pressure the volume's ports count as
// closed off ('trapped'), so a pilot on it switches only once the tank has filled far enough.
// Unrestricted feed or exhaust keeps the old instant behaviour.
export const RESERVOIR_FLOW = 45; // l/min (free air) through a fully open throttle (FluidSIM p. 440)
const RESERVOIR_SWITCH = 0.5; // pilots see the tank once it holds half the feeding pressure
function reservoirVolumes(doc, state, g, air, out, supplyPressure, ports) {
  const tanks = doc.components.filter((c) => c.type === 'reservoir' || c.type === 'reservoir2');
  state.tankInfo = {};
  if (!tanks.length) return;
  // Passages open both ways without a throttle (tubes, tees, open valve paths) join ports into
  // one volume; a check valve (one way) or a throttle separates volumes.
  const freeArc = new Set();
  for (const [a, list] of g.arcs) for (const [b, f] of list) if (f >= 1) freeArc.add(a + '>' + b);
  const free = new Map();
  for (const arcKey of freeArc) {
    const [a, b] = arcKey.split('>');
    if (freeArc.has(b + '>' + a)) (free.get(a) ?? free.set(a, []).get(a)).push(b);
  }
  const seen = new Set();
  state.tank ??= {};
  for (const t of tanks) {
    const start = key(t.id, 0);
    if (seen.has(start) || !g.arcs.has(start)) continue;
    const members = new Set([start]),
      queue = [start];
    while (queue.length)
      for (const b of free.get(queue.shift()) || [])
        if (!members.has(b)) (members.add(b), queue.push(b));
    members.forEach((k) => seen.add(k));
    const ids = tanks.filter((c) => members.has(key(c.id, 0))).map((c) => c.id),
      id = ids.join('+'),
      volume = ids.reduce(
        (v, i) => v + (Number(doc.components.find((c) => c.id === i).volume) || 1),
        0,
      );
    let fin = 0,
      fout = 0,
      ps = 0;
    for (const k of members) {
      fin = Math.max(fin, air.get(k) || 0);
      fout = Math.max(fout, out.get(k) || 0);
      ps = Math.max(ps, supplyPressure.get(k) ?? 0);
    }
    const p = state.tank[id] ?? 0; // a reservoir starts empty
    state.tankInfo[id] = { members: [...members], fin, fout, ps, volume };
    // Instant cases (no throttle in the way, or both ways open): old behaviour.
    if (fin >= 1 || fout >= 1 || (fin > 0 && fout > 0)) {
      state.tankInfo[id].instant = true;
      continue;
    }
    const filling = fin > 0,
      full = p >= RESERVOIR_SWITCH * (filling ? ps : Math.max(ps, state.tankP?.[id] ?? 0));
    for (const k of members)
      if (ports[k] !== undefined)
        ports[k] = filling ? (full ? 'supply' : 'trapped') : fout > 0 && !full ? 'vent' : 'trapped';
  }
}
// Fill or empty each reservoir volume for one time step (see reservoirVolumes).
function advanceReservoirs(state, dt) {
  state.tank ??= {};
  state.tankP ??= {}; // feeding pressure while it last filled (half of it is the switch point)
  for (const [id, info] of Object.entries(state.tankInfo || {})) {
    let p = state.tank[id] ?? 0;
    const rate = ((RESERVOIR_FLOW / 60) * 1.013) / info.volume; // bar/s at the full flow
    if (info.fin > 0) state.tankP[id] = info.ps;
    if (info.instant) p = info.fin > 0 && info.fout === 0 ? info.ps : info.fout > 0 ? 0 : p;
    else if (info.fin > 0) {
      // Choked flow until the tank holds about half the supply, then it tapers off.
      const left = info.ps - p;
      p = Math.min(
        info.ps,
        p + rate * info.fin * Math.min(1, (2 * left) / Math.max(info.ps, 1e-9)) * dt,
      );
      if (info.ps - p < 0.005) p = info.ps;
    } else if (info.fout > 0) {
      p = Math.max(0, p - rate * info.fout * Math.min(1, p) * dt);
      if (p < 0.005) p = 0;
    }
    state.tank[id] = p;
  }
}
function connectivity(doc, state) {
  const g = graph(doc, state),
    air = reach(g, g.supplies, false),
    out = reach(g, g.vents, true),
    supplyPressure = pressureReach(g);
  const ports = {},
    warnings = [];
  for (const k of g.arcs.keys()) {
    if (k.endsWith(':ex')) continue;
    const s = air.has(k),
      v = out.has(k);
    ports[k] = s ? (v ? 'leak' : 'supply') : v ? 'vent' : 'trapped';
    if (s && v) warnings.push('ลมจ่ายถึงทางเปิด/ทางระบายโดยตรง: ตรวจพอร์ตและปลายท่อ');
  }
  reservoirVolumes(doc, state, g, air, out, supplyPressure, ports);
  return {
    ports,
    air,
    out,
    supplyPressure,
    warnings: [...new Set(warnings)],
    wireStates: Object.fromEntries(doc.wires.map((w) => [w.id, ports[key(...w.a)]])),
    wireFlow: flowDirections(doc, g),
  };
}
// Direction air travels along each pressurised tube, for the flow animation: from the end
// fewer steps from a supply to the other (+1 = a→b, −1 = b→a).
function flowDirections(doc, g) {
  const dist = new Map(g.supplies.map((k) => [k, 0])),
    queue = [...g.supplies];
  while (queue.length) {
    const a = queue.shift();
    for (const [b, f] of g.arcs.get(a) || [])
      if (f > 0 && !dist.has(b)) {
        dist.set(b, dist.get(a) + 1);
        queue.push(b);
      }
  }
  const out = {};
  for (const w of doc.wires) {
    const da = dist.get(key(...w.a)),
      db = dist.get(key(...w.b));
    if (da !== undefined || db !== undefined)
      out[w.id] = (db ?? Infinity) >= (da ?? Infinity) ? 1 : -1;
  }
  return out;
}
// Which input a logic element connects, judged from the air arriving at each input from the
// rest of the circuit (its own internal path left out, so air cannot loop back into an input).
function logicState(doc, state, c) {
  const g = graph(doc, state, c.id),
    air = reach(g, g.supplies, false),
    out = reach(g, g.vents, true);
  if (TYPES[c.type].compensator) {
    const pressure = pressureReach(g);
    const read = (i) => {
      const k = key(c.id, i);
      return pressure.get(k) ?? (out.has(k) ? 0 : (state.pressure?.[k] ?? 0));
    };
    return read(2) - read(3) > c.setting === TYPES[c.type].opening ? 'open' : 'closed';
  }
  if (c.type === 'twoHandZSB') {
    // Loss of either input exhausts the output immediately, even before
    // the next timer update. Pass the lower of the two supplied pressures.
    const p = pressureReach(g),
      a = p.get(key(c.id, 0)),
      b = p.get(key(c.id, 1));
    return state.devices[c.id].on && a > 0 && b > 0 ? (a <= b ? 'X' : 'Y') : 'vent';
  }
  // An input line closed off on the outside keeps the air it had (like a pilot chamber).
  state.lineAir ??= {};
  const has = (letter) => {
    const k = key(c.id, portIndex(c.type, letter));
    if (air.has(k)) state.lineAir[k] = true;
    else if (out.has(k)) state.lineAir[k] = false;
    return !!state.lineAir[k];
  };
  const cur = state.logic?.[c.id] ?? 'both';
  if (c.type === 'quickExhaust') return has('P') ? 'P' : 'R';
  const x = has('X'),
    y = has('Y');
  // Pressure arriving at an input from outside (FluidSIM 5 pp. 435–436: the shuttle valve passes
  // the higher, the two-pressure valve the lower of the two inlet pressures).
  const supplyAt = pressureReach(g),
    pIn = (letter) => {
      const k = key(c.id, portIndex(c.type, letter));
      return supplyAt.get(k) ?? state.pressure?.[k] ?? 0;
    },
    px = pIn('X'),
    py = pIn('Y'),
    held = cur === 'X' || cur === 'Y' ? cur : 'X'; // equal pressures: the ball stays put
  if (c.type === 'shuttle') {
    if (x && !y) return 'X';
    if (y && !x) return 'Y';
    if (x && y) return px > py ? 'X' : py > px ? 'Y' : held;
    return 'both';
  }
  // Two-pressure: air only with both inputs, then the output is joined to the input with the
  // lower pressure; the other input stays closed off (never joined to the first).
  if (x && !y) return 'Y';
  if (y && !x) return 'X';
  if (x && y) return px < py ? 'X' : py < px ? 'Y' : held;
  return 'both';
}
// Signal on one side of a valve: its manual input, or air at its pilot port.
function signal(c, side, state, ports) {
  const act = c[side + 'Act'];
  if (act === 'pilot') {
    // A pilot chamber keeps its air while its line is closed off (trapped); it only loses the
    // signal when the line exhausts. (A 2/2 valve cannot exhaust a pilot line: a classic lesson.)
    const p = TYPES[c.type].ports.findIndex(
        (q) => q[2] === 'pilot' && q[3] === side[0].toUpperCase(),
      ),
      k = key(c.id, p),
      st = ports[k];
    state.pilot ??= {};
    if (st === 'supply') state.pilot[k] = true;
    else if (st !== 'trapped') state.pilot[k] = false;
    // Time delay valve: the pilot air must have been there for the set time.
    if (c.type === 'timeDelay') return !!state.pilot[k] && (state.timer?.[c.id] || 0) >= c.delay;
    // Pressure sequence valve: switches when the pilot pressure reaches the setting.
    if (c.type === 'pressureSeq')
      return !!state.pilot[k] && (state.pressure?.[k] ?? 0) >= c.setting - 1e-9;
    return !!state.pilot[k];
  }
  if (act === 'none') return false;
  if (act === 'solenoid') return solenoidOn(c, side, state);
  if (MECHANICAL.includes(act)) return !!state.mech?.[c.id];
  return !!(side === 'left' ? state.active[c.id] : state.activeRight?.[c.id]);
}
// A solenoid side moves the valve while the valve solenoid of that name has current.
const solenoidOn = (c, side, state) =>
  !!(c[side + 'Coil'] && state.coil?.[c[side + 'Coil'].toUpperCase()]);
// What a valve side is doing now, for drawing (no side effects): 'on' when its actuator is
// operated (button held, lever set, roller pressed, pilot switching), 'air' when pilot air is
// there but not (yet) switching (time delay running, pressure below the setting).
export function sideState(c, side, state = {}) {
  const act = c[side + 'Act'];
  if (!act || act === 'none') return '';
  if (act === 'pilot') {
    const p = TYPES[c.type].ports.findIndex(
        (q) => q[2] === 'pilot' && q[3] === side[0].toUpperCase(),
      ),
      k = key(c.id, p);
    if (!state.pilot?.[k]) return '';
    if (c.type === 'timeDelay') return (state.timer?.[c.id] || 0) >= c.delay ? 'on' : 'air';
    if (c.type === 'pressureSeq')
      return (state.pressure?.[k] ?? 0) >= c.setting - 1e-9 ? 'on' : 'air';
    return 'on';
  }
  if (act === 'solenoid') return solenoidOn(c, side, state) ? 'on' : '';
  if (MECHANICAL.includes(act)) return state.mech?.[c.id] ? 'on' : '';
  return (side === 'left' ? state.active?.[c.id] : state.activeRight?.[c.id]) ? 'on' : '';
}
// New box index from the two side signals; springs only act when neither side is signalled.
function nextPosition(c, cur, left, right) {
  const n = boxes(c).length;
  if (left && !right) return 0;
  if (right && !left) return n - 1;
  if (left && right) return cur; // opposing signals: the valve stays where it is
  if (n === 3)
    // Spring centred, or detent levers on both sides released: back to the centre box.
    return (c.leftSpring && c.rightSpring) || (c.leftAct === 'detent' && c.rightAct === 'detent')
      ? 1
      : cur;
  if (c.rightSpring && !c.leftSpring) return n - 1;
  if (c.leftSpring && !c.rightSpring) return 0;
  return cur; // no spring: memory (bistable) valve
}
// Valves switch from manual inputs and pilot air; the circuit is re-solved until every
// valve position is stable (pilot signals can switch further valves).
export function solve(doc, state) {
  const electric = solveElectric(doc, state);
  const net = solveInner(doc, state);
  net.warnings.push(...electric, ...solenoidWarnings(doc));
  // Roller valves must name a cylinder that is on the circuit.
  const names = doc.components
      .filter((c) => MOVERS.includes(c.type))
      .map((c) => tagOf(c).toUpperCase()),
    tags = new Set(names);
  for (const n of new Set(names.filter((n, i) => names.indexOf(n) !== i)))
    net.warnings.push(
      `มีกระบอกสูบชื่อ ${n} ซ้ำกัน: ลิมิตวาล์ว ลิมิตสวิตช์ และเซนเซอร์จะอ่านเฉพาะตัวแรก ตั้งชื่อให้ไม่ซ้ำ`,
    );
  for (const c of doc.components.filter(isValve)) {
    const on = (side) => signal(c, side, state, net.ports);
    if (on('left') && on('right'))
      net.warnings.push(
        `สัญญาณซ้อนที่วาล์ว ${tagOf(c)}: มีสัญญาณสั่งทั้งสองด้านพร้อมกัน วาล์วจึงค้างตำแหน่งเดิม · ตัดสัญญาณด้านหนึ่งก่อน (เช่น ปล่อยปุ่มเริ่ม ใช้ลูกกลิ้งทางเดียว หรือวงจรคาสเคด)`,
      );
    TYPES[c.type].ports.forEach(([, , kind, side], p) => {
      const k = key(c.id, p);
      if (
        kind === 'pilot' &&
        c[side === 'L' ? 'leftAct' : 'rightAct'] === 'pilot' &&
        net.ports[k] === 'trapped' &&
        state.pilot?.[k]
      )
        net.warnings.push(
          `ลมค้างในท่อไพลอทของวาล์ว ${tagOf(c)}: สัญญาณจึงไม่หายไป · วาล์วที่ส่งสัญญาณต้องระบายลมได้ (3/2 ไม่ใช่ 2/2)`,
        );
    });
  }
  const wired = new Set(doc.wires.flatMap((w) => [key(...w.a), key(...w.b)]));
  for (const c of doc.components.filter(isValve))
    TYPES[c.type].ports.forEach(([, , name], p) => {
      // (A valve fed through R or S with P in use as well is a real two-pressure circuit.)
      if (/^[RS]$/.test(name) && net.ports[key(c.id, p)] === 'supply' && !wired.has(key(c.id, 0)))
        net.warnings.push(
          `วาล์ว ${tagOf(c)}: ลมจ่ายเข้าที่พอร์ตระบาย ${name} แต่พอร์ต P ยังว่าง · ต่อลมจ่ายเข้าพอร์ต P (1)`,
        );
    });
  if (
    doc.wires.length &&
    doc.components.some((c) => MOVERS.includes(c.type)) &&
    !doc.components.some((c) => TYPES[c.type].supply)
  )
    net.warnings.push('ยังไม่มีแหล่งจ่ายลมในวงจร: เพิ่ม Compressed air supply แล้วต่อเข้าพอร์ต P');
  for (const c of doc.components.filter((c) => TYPES[c.type].pilotCheck === 'open'))
    if (!doc.wires.some((w) => key(...w.a) === key(c.id, 2) || key(...w.b) === key(c.id, 2)))
      net.warnings.push(`เช็ควาล์วนำ ${tagOf(c)}: ยังไม่ได้ต่อสัญญาณที่พอร์ต 21 ลมจึงไหลย้อนกลับไม่ได้`);
  for (const c of doc.components.filter(isValve)) {
    const missing = valveMissing(c);
    if (missing.length)
      net.warnings.push(`วาล์ว ${tagOf(c)}: ${missing.join(' · ')} · กำหนดในแผงคุณสมบัติ`);
  }
  for (const c of doc.components.filter((c) => c.type === 'pressureSwitch'))
    if (!doc.wires.some((w) => key(...w.a) === key(c.id, 0) || key(...w.b) === key(c.id, 0)))
      net.warnings.push(`สวิตช์ความดัน ${tagOf(c)}: ยังไม่ได้ต่อท่อเข้าพอร์ต X`);
  for (const c of doc.components.filter((c) => TYPES[c.type].mech))
    if (!tags.has((c.sensor || '').toUpperCase()))
      net.warnings.push(
        `${TYPES[c.type].th} ${tagOf(c)}: ${c.sensor ? `ไม่พบกระบอกสูบชื่อ ${c.sensor}` : 'ยังไม่ได้ตั้งชื่อกระบอกสูบ (เช่น 1.0)'}`,
      );
  for (const c of doc.components.filter(isValve))
    if (
      (MECHANICAL.includes(c.leftAct) || MECHANICAL.includes(c.rightAct)) &&
      !tags.has((c.sensor || '').toUpperCase())
    )
      net.warnings.push(
        `ลิมิตวาล์ว ${tagOf(c)}: ${c.sensor ? `ไม่พบกระบอกสูบชื่อ ${c.sensor}` : 'ยังไม่ได้ตั้งชื่อกระบอกสูบที่กดลูกกลิ้ง'}`,
      );
  return net;
}
function solveInner(doc, state) {
  state.valve ??= {};
  if (!state.mech) updateMechanical(doc, state);
  state.logic ??= {};
  let net = connectivity(doc, state);
  for (let i = 0; i < 12; i++) {
    let changed = false;
    for (const c of doc.components)
      if (TYPES[c.type].pilotCheck) {
        const k = key(c.id, 2);
        state.pilot ??= {};
        const active =
          net.ports[k] === 'supply' || (net.ports[k] === 'trapped' && !!state.pilot[k]);
        if (active !== !!state.pilot[k]) changed = true;
        state.pilot[k] = active;
      }
    for (const c of doc.components.filter(
      (c) => LOGIC.includes(c.type) || TYPES[c.type].compensator,
    )) {
      const next = logicState(doc, state, c);
      if (next !== (state.logic[c.id] ?? 'both')) changed = true;
      state.logic[c.id] = next;
    }
    for (const c of doc.components.filter(isValve)) {
      const cur = state.valve[c.id] ?? restPosition(c),
        next = nextPosition(
          c,
          cur,
          signal(c, 'left', state, net.ports),
          signal(c, 'right', state, net.ports),
        );
      if (next !== cur) changed = true;
      state.valve[c.id] = next;
    }
    if (!changed) return net;
    net = connectivity(doc, state);
  }
  net.warnings.push('วาล์วสลับตำแหน่งไปมาไม่หยุด: ตรวจสัญญาณที่ป้อนกลับ (ไพลอท, วาล์ว OR/AND, วาล์วระบายเร็ว)');
  return net;
}
// Cylinder speed, calibrated against FluidSIM-P 3.6 (see project doc fluidsim-calibration):
// with no load a cylinder moves at about 320 cm³/s divided by the driven area, whatever the
// supply pressure; a load slows it once it needs more than about a third of the available force
// (v/v0 = 1.37·(1 − r)^0.8, r = load ÷ (p·A)), and it stalls when r ≥ 1.
export const FLOW_CM3 = 320;
export const SPRING_N = 15; // return spring of a single-acting cylinder (typical small cylinder)
function motionModel(c, direction, ps) {
  if (c.type === 'semiRotary') {
    // Semi-rotary: 180° in about 0.25 s at no load (no load setting).
    const sp = direction && ps > 0 ? 4 : 0; // driven by air both ways
    return { speed: sp, mps: 0, loadForce: 0, fullForce: 0, loadPressure: 0 };
  }
  // Parts built without validateDoc (tests, old drafts) fall back to the defaults.
  c = { ...defaultsFor(c.type), ...c };
  const extend = direction > 0,
    single = c.type === 'single',
    // Twin-rod cylinders have two pistons side by side: double area, double force (p. 456).
    twin = c.type === 'twinSingle' || c.type === 'twinDouble' ? 2 : 1,
    area = ((extend || single) && c.type !== 'throughRod' ? c.pistonArea : c.ringArea) * twin, // cm²
    spring = single ? SPRING_N : 0;
  if (!direction) return { speed: 0, mps: 0, loadForce: 0, fullForce: 0, loadPressure: 0 };
  // Single-acting return: the spring pushes the piston back (exhaust-limited, like FluidSIM).
  if (single && !extend) {
    // Spring return: a pulling load (negative force) at least as large as the spring holds it.
    if (spring + c.force <= 0)
      return { speed: 0, mps: 0, loadForce: 0, fullForce: 0, loadPressure: 0 };
    const mps = FLOW_CM3 / c.pistonArea / 100;
    return { speed: (mps * 1000) / c.stroke, mps, loadForce: 0, fullForce: 0, loadPressure: 0 };
  }
  const load = (extend ? c.force : -c.force) + spring, // N against this motion
    available = 10 * ps * area, // N  (1 bar on 1 cm² = 10 N)
    r = available > 0 ? Math.max(0, load) / available : 1,
    ratio = r >= 1 ? 0 : Math.min(1, 1.37 * Math.pow(1 - r, 0.8)),
    mps = (FLOW_CM3 / area / 100) * ratio; // m/s
  return {
    speed: (mps * 1000) / c.stroke, // stroke fractions per second
    mps,
    loadForce: Math.max(0, load),
    fullForce: available,
    loadPressure: Math.max(0, load) / (10 * area),
  };
}
// The air network only changes when an input changes (buttons, air on/off), so the last
// solution is reused while the inputs are the same: important on iPads.
const solved = new WeakMap();
// Roller valves follow the cylinder named in their sensor setting. A roller is pressed while
// the cylinder is at that end; an idle-return roller only while the cylinder runs onto it
// (towards that end), so it gives a short signal and none on the way back.
export function updateMechanical(doc, state) {
  state.mech ??= {};
  const movers = doc.components.filter((c) => MOVERS.includes(c.type));
  for (const c of doc.components) {
    if (!isValve(c)) continue;
    const act = MECHANICAL.includes(c.leftAct)
      ? c.leftAct
      : MECHANICAL.includes(c.rightAct)
        ? c.rightAct
        : null;
    if (!act) continue;
    // Names typed on an iPad may differ in case (1a1 / 1A1).
    const cyl = c.sensor && movers.find((m) => tagOf(m).toUpperCase() === c.sensor.toUpperCase());
    if (!cyl) {
      state.mech[c.id] = false;
      continue;
    }
    const p = state.position?.[cyl.id] || 0,
      dir = state.motion?.[cyl.id] || 0,
      end = c.sensorAt === 'end';
    state.mech[c.id] =
      act === 'roller'
        ? end
          ? p >= 0.99
          : p <= 0.01
        : end
          ? p >= 0.98 && dir > 0 // only in the last part of the stroke, so the rod reaches the end
          : p <= 0.02 && dir < 0;
  }
  // Control circuit: limit switches and proximity sensors at a cylinder's start or end
  // position; pressure switches from the pressure at X (last time step).
  state.emech = {};
  for (const c of doc.components) {
    if (!TYPES[c.type].mech) continue;
    const cyl = c.sensor && movers.find((m) => tagOf(m).toUpperCase() === c.sensor.toUpperCase());
    const p = cyl ? state.position?.[cyl.id] || 0 : null;
    state.emech[c.id] = p !== null && (c.sensorAt === 'end' ? p >= 0.99 : p <= 0.01);
  }
  state.pswitch = {};
  for (const c of doc.components)
    if (c.type === 'pressureSwitch') {
      const p = state.pressure?.[key(c.id, 0)] ?? 0;
      const on =
        p >= c.setting - 1e-9 ||
        (c.hysteresis > 0 && state.switchMemory?.[c.id] && p > c.setting - c.hysteresis);
      if (c.hysteresis > 0) (state.switchMemory ??= {})[c.id] = !!on;
      if (on) state.pswitch[tagOf(c).toUpperCase()] = true;
    } else if (TYPES[c.type].device) {
      const d = state.devices[c.id];
      if (d.signal) state.pswitch[tagOf(c).toUpperCase()] = true;
      if (d.signalB && c.outB) state.pswitch[c.outB.toUpperCase()] = true;
    }
}
function solveCached(doc, state) {
  if (state.devices) return solve(doc, state);
  solveElectric(doc, state);
  // Valve positions too: a memory valve switched by a short pulse (a quick tap, a relay
  // contact) keeps its new position after the input that switched it is gone.
  const sig = JSON.stringify([
      state.valve,
      state.coil,
      state.short, // its warning comes with the solution

      state.active,
      state.activeRight,
      state.off,
      doc.components.filter((c) => TYPES[c.type].supply).map((c) => c.pressure),
      doc.components
        .filter((c) => TYPES[c.type].relieving)
        .map((c) => (state.pressure?.[key(c.id, 1)] ?? 0) > c.pressure),
      state.mech,
      // Reservoir volumes: whether each one is past its switch point (see reservoirVolumes).
      Object.entries(state.tank || {}).map(([id, p]) => [
        id,
        p >= RESERVOIR_SWITCH * (state.tankP?.[id] ?? 0),
      ]),
      doc.components
        .filter((c) => c.type === 'timeDelay')
        .map((c) => (state.timer?.[c.id] || 0) >= c.delay),
      doc.components
        .filter((c) => c.type === 'pressureSeq')
        .map((c) => {
          const k = key(
            c.id,
            TYPES.pressureSeq.ports.findIndex((q) => q[2] === 'pilot' && q[3] === 'L'),
          );
          return (state.pressure?.[k] ?? 0) >= c.setting - 1e-9;
        }),
    ]),
    hit = solved.get(state);
  if (
    hit &&
    hit.sig === sig &&
    hit.doc === doc &&
    hit.parts === doc.components.length &&
    hit.wires === doc.wires.length
  )
    return hit.net;
  const net = solve(doc, state);
  solved.set(state, { sig, doc, parts: doc.components.length, wires: doc.wires.length, net });
  return net;
}
// Pressure at every port (bar, gauge) for gauges and the pressure display. Ports joined by
// tubes and tees share a pressure; a moving cylinder's driving chamber sets its line to what
// the load needs; exhausting lines are at 0; closed-off lines keep their last pressure.
export function portPressures(doc, state, net) {
  const parent = new Map(),
    find = (x) => {
      while (parent.get(x) !== x) x = parent.get(x);
      return x;
    };
  for (const k of Object.keys(net.ports)) parent.set(k, k);
  const join = (a, b) => parent.has(a) && parent.has(b) && parent.set(find(a), find(b));
  for (const w of doc.wires) join(key(...w.a), key(...w.b));
  for (const c of doc.components.filter((c) => c.type === 'junction')) {
    join(key(c.id, 0), key(c.id, 1));
    join(key(c.id, 1), key(c.id, 2));
  }
  for (const c of doc.components)
    if (c.type === 'distributor')
      for (let i = 1; i <= (c.outlets ?? 6); i++) join(key(c.id, 0), key(c.id, i));
  for (const c of doc.components) if (TYPES[c.type].meter) join(key(c.id, 0), key(c.id, 1));
  // Two moving cylinders on one line: the line sits at the lower of the two load pressures.
  const groupP = new Map();
  for (const [k, p] of Object.entries(state.chamberP || {}))
    if (net.ports[k] === 'supply') {
      const g = find(k);
      groupP.set(g, Math.min(p, groupP.get(g) ?? Infinity));
    }
  const prev = state.pressure || {};
  state.pressure = {};
  for (const [k, st] of Object.entries(net.ports)) {
    const g = find(k);
    let p;
    if (st === 'vent' || st === 'leak')
      p = 0; // an open end is at atmosphere
    else if (st === 'trapped') p = prev[k] ?? 0;
    else if (groupP.has(g)) p = Math.min(groupP.get(g), net.supplyPressure.get(k) ?? 0);
    else p = net.supplyPressure.get(k) ?? 0;
    state.pressure[k] = p;
  }
  // A reservoir volume filled or emptied through a throttle sits at the stored pressure.
  for (const [id, info] of Object.entries(state.tankInfo || {}))
    if (!info.instant)
      for (const k of info.members)
        if (k in state.pressure) state.pressure[k] = state.tank?.[id] ?? 0;
  // A dead-end line (only pilot ports, gauges and tees) fed through a throttle, check valve or
  // logic element has no flow, so it sits at the pressure of the line feeding it: a sequence
  // valve watching a moving cylinder through a throttle must not see full supply pressure.
  const members = new Map();
  for (const k of Object.keys(net.ports)) {
    const g = find(k);
    if (!members.has(g)) members.set(g, []);
    members.get(g).push(k);
  }
  const PASSIVE = [
      'throttle',
      'flowControl',
      'nonReturn',
      'springCheck',
      'quickExhaust',
      'shuttle',
      'twoPressure',
    ],
    byId = new Map(doc.components.map((c) => [c.id, c])),
    endPort = (k) => {
      const [id, i] = k.split(':'),
        c = byId.get(id),
        q = c && TYPES[c.type].ports[+i];
      return (
        !q ||
        q[2] === 'pilot' ||
        (TYPES[c.type].device && !TYPES[c.type].meter) ||
        (TYPES[c.type].pilotCheck && i === '2') ||
        ['gauge', 'pressureSwitch', 'distributor', 'junction', 'tubeNode'].includes(c.type)
      );
    };
  const pairs = [];
  for (const c of doc.components.filter(
    (c) => PASSIVE.includes(c.type) || TYPES[c.type].passage || TYPES[c.type].restriction,
  )) {
    let ks = TYPES[c.type].ports.map((_, i) => key(c.id, i));
    // A logic element only joins the input(s) its ball / piston leaves open to A, so the dead
    // end behind it takes that input's pressure (not the lower of both inputs).
    if (c.type === 'shuttle' || c.type === 'twoPressure') {
      const st = state.logic?.[c.id] ?? 'both',
        at = (l) => key(c.id, portIndex(c.type, l));
      ks = [at('A'), ...(st !== 'Y' ? [at('X')] : []), ...(st !== 'X' ? [at('Y')] : [])];
    }
    for (const a of ks) for (const b of ks) if (a !== b) pairs.push([a, b]);
  }
  for (let n = 0; n < 4; n++)
    for (const [from, to] of pairs) {
      if (!parent.has(from) || !parent.has(to) || net.ports[to] !== 'supply') continue;
      const g = find(to);
      if (g === find(from) || !members.get(g).every((k) => k === to || endPort(k))) continue;
      const p = state.pressure[from];
      if (p < state.pressure[to]) for (const k of members.get(g)) state.pressure[k] = p;
    }
  for (const k of Object.keys(state.pressure))
    state.pressure[k] = Math.round(state.pressure[k] * 100) / 100;
  return state.pressure;
}
function advanceStage(c, offset, before, net, state, dt) {
  const ka = key(c.id, offset),
    kb = key(c.id, offset + 1),
    a = net.ports[ka],
    b = net.ports[kb],
    feed = (k) => net.air.get(k) || 0,
    exh = (k) => net.out.get(k) || 0,
    press = (k) => net.supplyPressure.get(k) || 0;
  // Drive side and exhaust side, as in the logic model (supply on one side, exhaust path on
  // the other); a single-acting cylinder returns by its spring when its port exhausts.
  let direction = 0,
    factor = 1,
    ps = 0;
  if (c.type === 'single') {
    if (a === 'supply') ((direction = 1), (factor = feed(ka)), (ps = press(ka)));
    else if (a === 'vent') ((direction = -1), (factor = exh(ka)));
  } else {
    if (a === 'supply' && b === 'vent')
      ((direction = 1), (factor = Math.min(feed(ka), exh(kb))), (ps = press(ka)));
    else if (b === 'supply' && a === 'vent')
      ((direction = -1), (factor = Math.min(feed(kb), exh(ka))), (ps = press(kb)));
  }
  const m = motionModel(c, direction, ps);
  // Cylinder with the same state on both sides (multi-position stages and rotary drives aside).
  if (!direction && a === b && c.type !== 'single' && c.type !== 'semiRotary' && !('mid' in c)) {
    const f = { ...defaultsFor(c.type), ...c },
      twin = c.type === 'twinSingle' || c.type === 'twinDouble' ? 2 : 1,
      equal = c.type === 'throughRod' || !!TYPES[c.type].slide,
      back = f.ringArea * twin,
      front = (equal ? f.ringArea : f.pistonArea) * twin,
      force = f.force || 0;
    let share = 0; // part of the no-load speed
    if (a === 'supply') {
      // Air on both sides (pressurised centre): the full piston face is larger than the ring
      // face, so a single-rod cylinder creeps out; only equal faces hold the position.
      const out = 10 * press(ka) * front + Math.max(0, -force),
        home = 10 * press(kb) * back + Math.max(0, force);
      direction = Math.abs(out - home) < 1e-6 ? 0 : out > home ? 1 : -1;
      const r = Math.min(out, home) / Math.max(out, home, 1e-9);
      share = Math.min(1, 1.37 * Math.pow(Math.max(0, 1 - r), 0.8));
      factor = Math.min(feed(ka), feed(kb));
    } else if (a === 'vent' && force) {
      // Both sides open to atmosphere: nothing holds the piston, so the load moves it.
      direction = -Math.sign(force);
      share = 1;
      factor = Math.min(exh(ka), exh(kb));
    }
    if (direction) {
      const mps = (FLOW_CM3 / front / 100) * share,
        next = Math.max(
          0,
          Math.min(1, before + ((direction * mps * 1000) / strokeLength(c)) * factor * dt),
        );
      for (const k of [ka, kb]) delete state.chamberP[k];
      return {
        position: next,
        speed: factor,
        velocity: next !== before ? mps * factor * direction : 0,
        force: 0,
        load: '',
      };
    }
  }
  const v = direction * m.speed * factor; // stroke fractions per second
  const position = Math.max(0, Math.min(1, before + v * dt));
  const moving = position !== before;
  if (!direction) for (const k of [ka, kb]) delete state.chamberP[k];
  if (direction) {
    const drive = direction > 0 || c.type === 'single' ? ka : kb;
    state.chamberP[drive] = c.type === 'single' && direction < 0 ? 0 : moving ? m.loadPressure : ps;
    if (c.type !== 'single') state.chamberP[drive === ka ? kb : ka] = 0;
  }
  return {
    position,
    speed: direction && m.speed ? factor : 0,
    velocity: moving ? m.mps * factor * direction : 0,
    force: direction ? (moving ? m.loadForce : m.fullForce) * direction : 0,
    load: direction && !m.speed ? 'stall' : '',
  };
}

export function operateDevice(c, state) {
  const d = state.devices?.[c.id];
  if (!d) return;
  if (c.type === 'ringSensor') d.object = !d.object;
  if (c.type === 'suctionCup') {
    d.lowered = !d.lowered;
    if (d.lowered) d.workpiece = true;
    else if (!d.held) d.workpiece = false;
  }
  if (TYPES[c.type].stepper) d.manual = true;
  if (c.type === 'pneumaticCounter') d.remaining = c.preset;
}
// Vacuum is a signed pressure overlay. Start with separate security branches,
// joining only sealed branches. No negative source participates in air reach.
function vacuumNetwork(parts, doc, state, net, g, dt) {
  const cups = parts.filter((c) => c.type === 'suctionCup');
  const open = cups.filter((c) => !state.devices[c.id].workpiece).map((c) => key(c.id, 0));
  const pressure = state.pressure;
  for (const k in pressure)
    if (pressure[k] < 0 || (state.pulsePorts?.includes(k) && !net.air.has(k))) pressure[k] = 0;
  state.pulsePorts = [];
  for (const c of parts.filter((c) => c.type === 'vacuumSecurityValve')) {
    const a = key(c.id, 0),
      b = key(c.id, 1);
    const downstream = reach(g, [b], false);
    if (open.some((k) => downstream.has(k))) continue;
    g.arcs.get(a).push([b, 1]);
    g.arcs.get(b).push([a, 1]);
  }
  for (const c of parts.filter((c) => TYPES[c.type].nozzle)) {
    const d = state.devices[c.id],
      inlet = key(c.id, 0),
      p = net.ports[inlet] === 'supply' ? net.supplyPressure.get(inlet) : pressure[inlet];
    if (p > 0) d.pulse = 0;
    else if (d.running && c.type === 'ejectorPulse')
      d.pulse = Math.min(2, Math.max(0.1, (0.2 * c.volume) / 0.05));
    d.running = p > 0;
    // Exhaust has a flow direction but stays at atmospheric pressure.
    if (d.running) {
      const exhaust = flowDirections(doc, { arcs: g.arcs, supplies: [key(c.id, 2)] });
      net.exhaustFlow ??= {};
      for (const [id, sign] of Object.entries(exhaust))
        if (net.wireStates[id] === 'vent') {
          net.wireFlow[id] = sign;
          net.exhaustFlow[id] = true;
        }
    }
    const branch = reach(g, [key(c.id, 1)], false);
    const leak = [...open, ...g.vents].some((k) => branch.has(k));
    const value =
      d.pulse > 1e-9
        ? 0.5
        : c.maxVac * Math.min(1, Math.max(0, p) / c.operatingPressure) * (leak ? 0.1 : 1);
    for (const k of branch.keys()) {
      if (!(k in pressure) || pressure[k] > 0 || net.air.has(k)) continue;
      pressure[k] = value > 0 ? value : Math.min(value, pressure[k]) || 0;
      if (value > 0) state.pulsePorts.push(k);
    }
    d.pulse = Math.max(0, (d.pulse || 0) - dt);
  }
  for (const c of cups) {
    const d = state.devices[c.id],
      limit = (c.load * 9.81 * c.safety) / (Math.PI * (c.diameter / 2000) ** 2) / 1e5;
    d.held = !!d.workpiece && -pressure[key(c.id, 0)] >= limit;
    if (!d.lowered && !d.held) d.workpiece = false;
  }
  for (const w of doc.wires) {
    const p = pressure[key(...w.a)];
    if (p < 0) net.wireStates[w.id] = 'vacuum';
    else if (state.pulsePorts.includes(key(...w.a))) net.wireStates[w.id] = 'supply';
  }
}
// Remove the meter while tracing its consumers so a common manifold on
// the feed side cannot contribute. cm² × m/s × 6 gives litres/minute.
function estimate(c, doc, state, g) {
  const a = key(c.id, 0),
    b = key(c.id, 1);
  const cut = { ...g, arcs: new Map(g.arcs) };
  for (const k of [a, b])
    cut.arcs.set(
      k,
      g.arcs.get(k).filter(([to]) => to !== a && to !== b),
    );
  const feeds = reach(cut, g.supplies, false);
  if (feeds.has(a) === feeds.has(b)) return 0;
  const downstream = reach(cut, [feeds.has(a) ? b : a], false);
  let rate = 0;
  for (const m of doc.components) {
    if (TYPES[m.type].nozzle && downstream.has(key(m.id, 0)) && state.devices[m.id].running)
      rate += m.consumption;
    if (m.type === 'multiPosition') {
      for (const [i, v] of (state.stageVelocity?.[m.id] ?? []).entries()) {
        const k = key(m.id, i + (v < 0 ? 1 : 0));
        if (v && downstream.has(k))
          rate +=
            ((v < 0 ? m.ringArea : m.pistonArea) * Math.abs(v) * 6 * (state.pressure[k] + 1.013)) /
            1.013;
      }
      continue;
    }
    const v = state.velocity?.[m.id];
    if (!v || !m.pistonArea) continue;
    const reverse = m.type === 'reverseSingle',
      rod = v < 0 && !reverse;
    const k = key(m.id, rod ? 1 : 0);
    if (!downstream.has(k) || (reverse && v > 0)) continue;
    const area =
      (rod || reverse || m.type === 'throughRod' ? m.ringArea : m.pistonArea) *
      (m.type.startsWith('twin') ? 2 : 1);
    rate += (area * Math.abs(v) * 6 * (state.pressure[k] + 1.013)) / 1.013;
  }
  return rate;
}
function advanceDevices(doc, state, net, dt) {
  const parts = doc.components.filter((c) => TYPES[c.type].device);
  const g = parts.some((c) => TYPES[c.type].vacuum || TYPES[c.type].meter)
    ? graph(doc, state)
    : null;
  if (parts.some((c) => TYPES[c.type].vacuum)) vacuumNetwork(parts, doc, state, net, g, dt);
  for (const c of parts) {
    const t = TYPES[c.type],
      d = state.devices[c.id],
      p = (i) => state.pressure[key(c.id, i)] ?? 0,
      high = (i) => p(i) > 0;
    if (t.meter) {
      d.flow = estimate(c, doc, state, g);
      d.total += (d.flow * dt) / 60;
    }
    if (c.sp1 !== undefined)
      for (const suffix of c.outB === undefined ? [''] : ['', 'B']) {
        const get = (k) => c[k + suffix],
          volume = !suffix && c.modeA === 'Volume';
        const value = volume ? d.total : t.meter ? d.flow : p(suffix ? 1 : 0);
        const low = volume ? c.volumeSP : get('sp1'),
          h = get('hysteresis'),
          memory = 'above' + suffix;
        d[memory] =
          (value >= low || (!volume && d[memory] && value > low - h)) &&
          (volume || get('switchingFunction') !== 'Window' || value <= get('sp2'));
        d['signal' + suffix] = !!d[memory] !== (get('outputFunction') === 'Break');
      }
    if (c.type === 'diffPressureSwitch')
      d.signal = p(0) - p(1) > c.setting - (d.signal ? c.hysteresis : 0);
    if (c.type === 'vacuumSwitch') d.signal = p(0) < c.setting;
    if (c.type === 'pressureIndicator') d.on = p(0) > c.setting;
    if (c.type === 'pressureSeqGroup') d.on = p(3) >= c.setting;
    if (c.type === 'vacuumActuatorValve') d.on = p(3) <= c.setting;

    if (t.delayGroup) {
      d.elapsed = high(3) ? (d.elapsed || 0) + dt : 0;
      d.on = d.elapsed + 1e-9 >= groupDelay(c);
    }
    if (c.type === 'pneumaticCounter') {
      if (high(2)) d.remaining = c.preset;
      else if (high(1) && !d.count) d.remaining = Math.max(0, d.remaining - 1);
      d.count = high(1);
    }
    if (c.type === 'twoHandZSB') {
      const both = high(0) && high(1);
      if (!high(0) && !high(1)) {
        d.first = null;
        d.lock = false;
      } else {
        d.first ??= state.time;
        if ((d.on && !both) || (!d.on && state.time - d.first > 0.500000001)) d.lock = true;
      }
      d.on = both && !d.lock;
    }
    if (t.stepper) {
      const wasOn = d.on;
      if (d.manual) d.on = true;
      else if (high(6)) d.on = c.type === 'stepperTAB';
      else if (high(9)) d.on = false;
      else if (high(1) && high(2)) d.on = true;
      d.resetPrevious = d.on && !wasOn;
      d.manual = false;
    }
    if (c.type === 'quickstepper') {
      const start = high(1) || high(2);
      if (high(3)) {
        d.step = 1;
        d.on = false;
      } else if (high(0)) {
        if (!d.on && start && !d.start) d.on = true;
        else if (d.on && high(15 + d.step)) {
          if (++d.step > 12) {
            d.step = 1;
            d.on = false;
          }
        }
      }
      d.start = start;
    }
  }
}
export function step(doc, state, dt) {
  dt = Math.max(0, Math.min(0.1, Number(dt) || 0));
  // Time delay valves count while their pilot holds air (from the last solution).
  state.timer ??= {};
  for (const c of doc.components.filter((c) => c.type === 'timeDelay')) {
    const k = key(
      c.id,
      TYPES.timeDelay.ports.findIndex((q) => q[2] === 'pilot' && q[3] === 'L'),
    );
    state.timer[c.id] = state.pilot?.[k] ? (state.timer[c.id] || 0) + dt : 0;
  }
  advanceElectric(doc, state, dt); // timer relays and counters (control circuit)
  updateMechanical(doc, state);
  advanceReservoirs(state, dt);
  const net = solveCached(doc, state);
  state.time += dt;
  state.rotation ??= {};
  for (const c of doc.components) {
    if (c.type === 'airMotor') {
      // Turns while one side has air and the other an exhaust path; demonstration speed.
      const a = net.ports[key(c.id, 0)],
        b = net.ports[key(c.id, 1)],
        f = (k1, k2) => Math.min(net.air.get(key(c.id, k1)) || 0, net.out.get(key(c.id, k2)) || 0),
        dir = a === 'supply' && b === 'vent' ? 1 : b === 'supply' && a === 'vent' ? -1 : 0,
        factor = dir > 0 ? f(0, 1) : dir < 0 ? f(1, 0) : 0;
      state.speed ??= {};
      state.speed[c.id] = dir * factor;
      state.rotation[c.id] = ((state.rotation[c.id] || 0) + dir * factor * dt * 180) % 360;
      continue;
    }
    if (!MOVERS.includes(c.type)) continue;
    TYPES[c.type].ports.forEach((_, p) => {
      const k = key(c.id, p),
        s = net.ports[k];
      if (s === 'supply') state.chambers[k] = true;
      else if (s === 'vent') state.chambers[k] = false;
    });
    state.speed ??= {};
    state.velocity ??= {};
    state.force ??= {};
    state.load ??= {};
    state.chamberP ??= {};
    const before = state.position[c.id] || 0;
    if (c.type === 'multiPosition') {
      // FluidSIM 5 p. 458: one tube, a stop piston (ports A | M) whose rod pushes the output
      // piston (ports M | B). Stops: 0, the intermediate stop and the full stroke.
      // Positions are fractions of the total stroke; the stop piston never passes `mid`.
      state.stages ??= {};
      const S = strokeLength(c),
        m = Math.max(1, Math.min(S, Number(c.mid) || S / 2)) / S,
        before = state.stages[c.id]?.[0] ?? 0,
        stop = advanceStage({ ...c, type: 'double', stroke: m * S }, 0, before / m, net, state, dt),
        out = advanceStage({ ...c, type: 'double' }, 1, state.position[c.id] ?? 0, net, state, dt);
      let a = stop.position * m,
        x = out.position;
      if (x < a) {
        // Contact: the stop rod holds the output piston unless the output piston is driven
        // back while the stop piston is not driven forward (then it pushes the stop back).
        const stopDriven =
          net.ports[key(c.id, 0)] === 'supply' && net.ports[key(c.id, 1)] !== 'supply';
        if (out.velocity < 0 && !stopDriven) a = x;
        else x = a;
      }
      const pushed = x !== out.position; // carried along by the stop piston
      state.stages[c.id] = [a];
      state.position[c.id] = x;
      state.speed[c.id] = Math.max(stop.speed, out.speed);
      state.velocity[c.id] = pushed ? stop.velocity : out.velocity;
      if (state.devices)
        (state.stageVelocity ??= {})[c.id] = [stop.velocity, pushed ? 0 : out.velocity];
      state.load[c.id] = out.load || stop.load;
      state.force[c.id] = out.force;
    } else {
      const reverse = c.type === 'reverseSingle';
      // Mirror the single cylinder in its local coordinates, including the load sign.
      const local = reverse
        ? {
            ...c,
            type: 'single',
            force: -(c.force ?? 0),
            pistonArea: c.ringArea ?? CYLINDER_FIELDS.ringArea.default,
          }
        : c;
      const result = advanceStage(local, 0, reverse ? 1 - before : before, net, state, dt);
      state.position[c.id] = reverse ? 1 - result.position : result.position;
      state.speed[c.id] = result.speed;
      state.velocity[c.id] = reverse ? -result.velocity : result.velocity;
      state.force[c.id] = reverse ? -result.force : result.force;
      state.load[c.id] = result.load;
    }
    // Actual movement this step (0 once the piston sits at an end), used by idle-return rollers.
    state.motion ??= {};
    state.motion[c.id] = Math.sign(state.position[c.id] - before);
  }
  portPressures(doc, state, net);
  if (state.devices) advanceDevices(doc, state, net, dt);
  const notes = standstill(doc, state, net);
  return notes.length ? { ...net, warnings: [...net.warnings, ...notes] } : net;
}
// Why a cylinder that has air does not move: said in the words a student can act on.
function standstill(doc, state, net) {
  const out = [];
  for (const c of doc.components) {
    if (!MOVERS.includes(c.type) || c.type === 'multiPosition' || state.velocity[c.id]) continue;
    const x = state.position[c.id] || 0,
      port = (i) => net.ports[key(c.id, i)],
      n = tagOf(c);
    if (state.load[c.id] === 'stall') {
      const f = { ...defaultsFor(c.type), ...c },
        extend = c.type === 'reverseSingle' ? false : port(0) === 'supply',
        area = extend && c.type !== 'throughRod' ? f.pistonArea : f.ringArea,
        twin = c.type === 'twinSingle' || c.type === 'twinDouble' ? 2 : 1,
        need =
          (Math.abs(f.force) + (/[sS]ingle$/.test(c.type) && twin === 1 ? SPRING_N : 0)) /
          (10 * area * twin);
      if (extend ? x < 1 : x > 0)
        out.push(
          `${n} แรงไม่พอ: ภาระ ${Math.abs(f.force)} N ต้องใช้ความดันมากกว่า p = F/A ≈ ${need.toFixed(1)} bar · เพิ่มความดันหรือใช้ลูกสูบใหญ่ขึ้น`,
        );
      continue;
    }
    if (c.type === 'single' || c.type === 'reverseSingle') {
      if (port(0) === 'trapped' && (c.type === 'single' ? x > 0.001 : x < 0.999))
        out.push(
          `${n} ค้าง: ลมถูกกักไว้ในกระบอกสูบ สปริงจึงดันกลับไม่ได้ · ต้องมีทางระบาย เช่น ใช้วาล์ว 3/2 แทน 2/2 หรือตรวจทิศเช็ควาล์ว`,
        );
      continue;
    }
    for (const [drive, other, letter, stuck] of [
      [0, 1, 'B', x < 0.999],
      [1, 0, 'A', x > 0.001],
    ])
      if (port(drive) === 'supply' && port(other) === 'trapped' && stuck)
        out.push(
          `${n} ไม่เคลื่อนที่: ลมด้าน ${letter} ระบายออกไม่ได้ · ตรวจพอร์ตระบายที่ถูกอุดและวาล์วที่ปิดทางกลับ`,
        );
  }
  return out;
}
export function validateDoc(raw) {
  if (
    !raw ||
    raw.format !== 'relaylab-pneumatic' ||
    raw.version !== 1 ||
    !Array.isArray(raw.components) ||
    !Array.isArray(raw.wires) ||
    raw.components.length > 300 ||
    raw.wires.length > 800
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
    // Files from PR #2 stored a single 'actuator' (only 'pushbutton') for the left side.
    if (isValve(c) && Object.hasOwn(c, 'actuator')) {
      if (c.actuator !== 'pushbutton') throw Error(`ค่า actuator ของอุปกรณ์ ${c.id} ไม่ถูกต้อง`);
      c = { ...c, leftAct: c.leftAct ?? 'pushbutton' };
      delete c.actuator;
    }
    // Older files: a semi-rotary drive stored a stroke time and its start position in %.
    if (c.type === 'semiRotary' && Object.hasOwn(c, 'travelTime')) {
      c = { ...c };
      delete c.travelTime;
      if (Number.isFinite(c.startPos)) c.startPos = Math.min(180, c.startPos * 1.8);
    }
    for (const name of ALL_FIELDS)
      if (Object.hasOwn(c, name) && !Object.hasOwn(FIELDS[c.type], name))
        throw Error(`ฟิลด์ ${name} ใช้กับอุปกรณ์ ${c.id} ไม่ได้`);
    for (const [name, f] of Object.entries(FIELDS[c.type])) {
      const v = readField(f, c[name]);
      if (v === undefined) throw Error(`ค่า ${name} ของอุปกรณ์ ${c.id} ไม่ถูกต้อง`);
      out[name] = v;
    }
    if (out.plugs)
      for (const k of Object.keys(out.plugs))
        if (
          !TYPES[c.type].ports[k] ||
          TYPES[c.type].ports[k][2] === 'pilot' ||
          (TYPES[c.type].pilotCheck && k === '2')
        )
          throw Error(`ค่า plugs ของอุปกรณ์ ${c.id} ไม่ถูกต้อง`);
    if (out.ringArea !== undefined && out.ringArea >= out.pistonArea)
      throw Error(`กระบอกสูบ ${c.id}: พื้นที่ด้านก้านสูบต้องน้อยกว่าพื้นที่ลูกสูบ`);
    const problems = valveProblems(out);
    if (problems.length) throw Error(`วาล์ว ${c.id}: ${problems.join(' · ')}`);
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
        !portEnabled(map.get(p[0]), p[1])
      )
        throw Error('ท่อต่อกับพอร์ตที่ไม่มีอยู่');
    if (isElectric(map.get(w.a[0])) !== isElectric(map.get(w.b[0])))
      throw Error('สายไฟต่อกับพอร์ตลมไม่ได้ (และท่อลมต่อกับขั้วไฟฟ้าไม่ได้)');
    const pair = [key(...w.a), key(...w.b)].sort().join('|');
    if (key(...w.a) === key(...w.b) || pairs.has(pair)) throw Error('มีท่อซ้ำหรือต่อกลับพอร์ตเดิม');
    pairs.add(pair);
    // Optional bend points of a hand-routed tube (on the 20 px grid when drawn in the app).
    if (w.points !== undefined && (!Array.isArray(w.points) || w.points.length > 200))
      throw Error('ข้อมูลจุดหักมุมของท่อไม่ถูกต้อง');
    const points = (w.points || []).map((q) => {
      if (!q || ![q.x, q.y].every((n) => Number.isFinite(n) && Math.abs(n) < 100000))
        throw Error('ข้อมูลจุดหักมุมของท่อไม่ถูกต้อง');
      return { x: q.x, y: q.y };
    });
    // Ports now sit on the 20 px grid; bend points drawn when they did not (up to 8 px off)
    // are pulled onto the port's line so the tube leaves it straight.
    if (points.length) {
      const at = (end) => portPoint(map.get(end[0]), end[1]);
      alignRun(points, at(w.a));
      points.reverse();
      alignRun(points, at(w.b));
      points.reverse();
    }
    if (
      w.line !== undefined &&
      (!['pilot', 'working'].includes(w.line) || isElectric(map.get(w.a[0])))
    )
      throw Error('ชนิดเส้นท่อลมไม่ถูกต้อง');
    return {
      id: w.id,
      ...(w.line ? { line: w.line } : {}),
      a: [...w.a],
      b: [...w.b],
      ...(points.length ? { points } : {}),
      ...(points.length && w.own === true ? { own: true } : {}),
    };
  });
  return {
    format: 'relaylab-pneumatic',
    version: 1,
    ...(isCode(raw.code) && { code: raw.code }),
    // Untitled circuits are "New circuit" (as on the electrical page); older drafts stored a
    // Thai default name, which is renamed the same way.
    title: /^วงจรนิว[เแ]มติกส์(ของฉัน)?$/.test(raw.title || '')
      ? 'New circuit'
      : String(raw.title || 'New circuit').slice(0, 80),
    components,
    wires,
  };
}
function alignRun(points, port) {
  for (const axis of ['x', 'y']) {
    const old = points[0][axis],
      d = port[axis] - old;
    if (!d || Math.abs(d) > 10) continue;
    for (const q of points) {
      if (q[axis] !== old) break;
      q[axis] = port[axis];
    }
  }
}
export function emptyDoc() {
  return {
    format: 'relaylab-pneumatic',
    version: 1,
    title: 'New circuit',
    components: [],
    wires: [],
  };
}
const pi = (type, letter, side) =>
  TYPES[type].ports.findIndex((p) => p[2] === letter && (!side || p[3] === side));
export const EXAMPLES = {
  single: {
    title: 'Single-Acting Cylinder Control',
    th: 'กระบอกสูบทางเดียว + วาล์ว 3/2 (ควบคุมโดยตรง)',
  },
  double: {
    title: 'Double-Acting Cylinder Control',
    th: 'กระบอกสูบสองทาง + วาล์ว 5/2 (ควบคุมโดยตรง)',
  },
  indirect: {
    title: 'Indirect Control, Pilot 5/2 Valve',
    th: 'ปุ่มกด 3/2 ส่งสัญญาณลมไปสั่งวาล์ว 5/2 ไพลอท–สปริง (ควบคุมโดยอ้อม)',
  },
  memory: {
    title: 'Memory Circuit, Double-Pilot 5/2 Valve',
    th: 'ปุ่มกด 3/2 สองตัวสั่งวาล์ว 5/2 ไพลอทสองข้าง วาล์วจำตำแหน่งหลังปล่อยปุ่ม',
  },
  sequence: {
    title: 'Sequence A+ B+ A− B−',
    th: 'สองกระบอกสูบ ลิมิตวาล์วลูกกลิ้ง 1S1/1S2/2S1/2S2 · ไม่มีสัญญาณซ้อน · เปลี่ยนปุ่ม 0S1 เป็นคันโยกค้างตำแหน่งเพื่อทำงานต่อเนื่อง',
  },
  ep1: {
    title: 'Electro: Direct Solenoid Control',
    th: 'นิวแมติกส์ไฟฟ้า · กดปุ่ม S1.2 ไฟเข้าโซลินอยด์ Y1.2 โดยตรง วาล์ว 3/2 เลื่อน กระบอกสูบทางเดียวออก · ปล่อยปุ่มสปริงดันกลับ',
    electric: true,
  },
  ep2: {
    title: 'Electro: Control via Relay',
    th: 'นิวแมติกส์ไฟฟ้า · S1.2 สั่งรีเลย์ K1 หน้าสัมผัส K1 จ่ายไฟให้ Y1.2 · กระบอกสูบสองทาง วาล์ว 5/2 โซลินอยด์–สปริง',
    electric: true,
  },
  ep1t: {
    title: 'Electro: Detent Switch, Direct',
    th: 'นิวแมติกส์ไฟฟ้า · สวิตช์ค้างตำแหน่ง (กดติด–กดดับ) S1.2 จ่ายไฟให้ Y1.2 โดยตรง · แตะครั้งหนึ่งกระบอกสูบออกค้าง แตะอีกครั้งตัดไฟ สปริงดันวาล์วกลับ',
    electric: true,
  },
  ep2t: {
    title: 'Electro: Detent Switch via Relay',
    th: 'นิวแมติกส์ไฟฟ้า · สวิตช์ค้างตำแหน่ง S1.2 สั่งรีเลย์ K1 หน้าสัมผัส K1 จ่ายไฟให้ Y1.2 · กระบอกสูบสองทาง วาล์ว 5/2 โซลินอยด์–สปริง',
    electric: true,
  },
  ep3: {
    title: 'Electro: Latching Circuit',
    th: 'นิวแมติกส์ไฟฟ้า · วงจรค้างตัวเอง (Latching): กด S1.2 รีเลย์ K1 ค้าง กระบอกสูบออกค้าง · กด S1.3 (NC) ตัดวงจร กระบอกสูบเข้า',
    electric: true,
  },
  ep4: {
    title: 'Electro: Double-Solenoid Valve',
    th: 'นิวแมติกส์ไฟฟ้า · วาล์ว 5/2 โซลินอยด์ 2 ข้าง (จำตำแหน่ง): กด S1.2 ไฟเข้า Y1.2 กระบอกสูบออก · กด S1.3 ไฟเข้า Y1.3 กระบอกสูบเข้า',
    electric: true,
  },
  ep5: {
    title: 'Electro: Double-Solenoid via Relays',
    th: 'นิวแมติกส์ไฟฟ้า · S1.2 สั่ง K1 → Y1.2 (ออก) · S1.3 สั่ง K2 → Y1.3 (เข้า) · วาล์ว 5/2 โซลินอยด์ 2 ข้าง',
    electric: true,
  },
  epL1: {
    title: 'Electro: Limit Switch',
    th: 'นิวแมติกส์ไฟฟ้า · ลิมิตสวิตช์ S1.3 ที่ปลายช่วงชัก · กด S1.2 กระบอกสูบออก ชน S1.3 แล้ว Y1.3 สั่งกลับเองอัตโนมัติ (วาล์วโซลินอยด์ 2 ข้าง)',
    electric: true,
  },
  epL2: {
    title: 'Electro: Limit Switch Stop',
    th: 'นิวแมติกส์ไฟฟ้า · กด S1.2 รีเลย์ K1 ค้าง กระบอกสูบออก · ชนลิมิตสวิตช์ S1.3 (NC) ตัดวงจร K1 สปริงดันวาล์วกลับ กระบอกสูบเข้า',
    electric: true,
  },
  epL3: {
    title: 'Electro: Automatic Cycle',
    th: 'นิวแมติกส์ไฟฟ้า · แบบอัตโนมัติ: โยก S1.2 ค้าง กระบอกสูบเคลื่อนเข้า–ออกเองต่อเนื่อง (S1.4 ที่ตำแหน่งเริ่มต้น, S1.3 ที่ปลายช่วงชัก) · ปลดล็อก S1.2 เพื่อหยุด',
    electric: true,
  },
  epS1: {
    title: 'Electro: Sensor',
    th: 'นิวแมติกส์ไฟฟ้า · เซนเซอร์ S1.3 (3 สาย) ที่ปลายช่วงชัก สั่ง K2 · หน้าสัมผัส K2 (NC) ตัดวงจรค้างของ K1 กระบอกสูบเข้า',
    electric: true,
  },
  epP1: {
    title: 'Electro: Pressure Switch',
    th: 'นิวแมติกส์ไฟฟ้า · สวิตช์ความดัน S1.3 ที่สาย A · กระบอกสูบออกสุดแล้วความดันขึ้นถึงค่าที่ตั้ง S1.3 สั่ง Y1.3 กระบอกสูบกลับเอง',
    electric: true,
  },
  epT1: {
    title: 'Electro: On-Delay Timer',
    th: 'นิวแมติกส์ไฟฟ้า · ไทม์เมอร์หน่วงเวลาเปิด K1T: กด S1.2 รีเลย์ K1 ค้าง กระบอกสูบออก · ชนลิมิตสวิตช์ S1.3 ไทม์เมอร์เริ่มนับ ครบ 3 วินาที หน้าสัมผัส K1T (NC) ตัด K1 กระบอกสูบเข้า',
    electric: true,
  },
  epC1: {
    title: 'Electro: Counter, Automatic Cycle',
    th: 'นิวแมติกส์ไฟฟ้า · เคาน์เตอร์ C1: โยก S1.2 ค้าง กระบอกสูบเข้า–ออกเอง ทุกครั้งที่ชน S1.3 นับ 1 · ครบ 3 ครั้ง หน้าสัมผัส C1 (NC) ตัดวงจร หยุดที่ตำแหน่งเริ่มต้น · กด S2 รีเซ็ต',
    electric: true,
  },
  epG1: {
    title: 'Electro: Logic Module',
    th: 'นิวแมติกส์ไฟฟ้า · โมดูลลอจิกแทนรีเลย์และไทม์เมอร์: กด S1.2 กระบอกสูบออก ถึง S1.3 รอ 2 วินาทีแล้วกลับเอง · กด S1.1 (NC) เพื่อให้กลับทันที · แตะโมดูลแล้วกด Program เพื่อดูโปรแกรมขณะทำงาน',
    electric: true,
  },
  cascade: {
    title: 'Cascade A+ B+ B− A−',
    th: 'ลำดับนี้มีสัญญาณซ้อน แก้ด้วยวงจรคาสเคด 2 กลุ่ม (วาล์ว 0V1 เลือกสายกลุ่ม G1/G2) · เปลี่ยนปุ่ม 0S1 เป็นคันโยกค้างตำแหน่งเพื่อทำงานต่อเนื่อง',
  },
};
// Festo designations: cylinders 1A1/2A1, final control valves 1V1/2V1, signal elements
// 1S1 (a0), 1S2 (a1), 2S1 (b0), 2S2 (b1), start 0S1, cascade group valve 0V1.
function sequenceExample(d, type, part, w) {
  // Laid out as in FluidSIM drawings: cylinders on top, their memory valves below, signal
  // valves in a row underneath, each signal valve straight under the pilot port it switches,
  // so signal lines run straight up and no two tubes share a track.
  const v52 = (P) => pi('valve52', P),
    v32 = (P) => pi('valve32', P),
    p14 = pi('valve52', 'pilot', 'L'),
    p12 = pi('valve52', 'pilot', 'R'),
    memory = { leftAct: 'pilot', rightAct: 'pilot', rightSpring: false },
    limit = (label, sensor, sensorAt) => ({ leftAct: 'roller', sensor, sensorAt, label });
  let n = 0,
    extra = 20;
  const wires = [],
    tube = (a, b, points) => wires.push({ ...w('w' + ++n, a, b), ...(points ? { points } : {}) }),
    // Record the individual feed locations for the common manifold.
    supply = (target, x, y) => {
      const id = 'c' + ++extra;
      d.components.push(part(id, 'source', x, y));
      tube([id, 0], target);
    },
    // Branch point (dot) on a group line.
    dot = (x, y) => {
      const id = 'c' + ++extra;
      d.components.push(part(id, 'tubeNode', x, y));
      return [id, 0];
    };
  const cascade = type === 'cascade';
  // Pilot ports: 1V1 14 at x 160, 12 at 440; 2V1 14 at 760, 12 at 1040 (y 300).
  d.components = [
    part('c2', 'double', 300, 80, { label: '1A1' }),
    part('c3', 'double', 900, 80, { label: '2A1' }),
    part('c4', 'valve52', 300, 300, { ...memory, label: '1V1' }),
    part('c5', 'valve52', 900, 300, { ...memory, label: '2V1' }),
    part('c8', 'valve32', 780, 560, limit('1S2', '1A1', 'end')),
    part('c9', 'valve32', 460, 560, limit('2S1', '2A1', 'start')),
  ];
  tube(['c4', v52('A')], ['c2', 0]);
  tube(['c4', v52('B')], ['c2', 1]);
  tube(['c5', v52('A')], ['c3', 0]);
  tube(['c5', v52('B')], ['c3', 1]);
  supply(['c4', v52('P')], 300, 440);
  supply(['c5', v52('P')], 900, 440);
  if (!cascade) {
    // A+ B+ A− B−: start 0S1 in series with 2S1 (b0) → A+; 1S2 (a1) → B+; 2S2 (b1) → A−;
    // 1S1 (a0) → B−.
    d.components[5] = part('c9', 'valve32', 180, 560, limit('2S1', '2A1', 'start'));
    d.components.push(
      part('c6', 'valve32', 180, 700, { label: '0S1' }),
      part('c10', 'valve32', 460, 560, limit('2S2', '2A1', 'end')),
      part('c7', 'valve32', 1060, 560, limit('1S1', '1A1', 'start')),
    );
    supply(['c6', v32('P')], 160, 840);
    for (const [id, x] of [
      ['c10', 440],
      ['c8', 760],
      ['c7', 1040],
    ])
      supply([id, v32('P')], x, 700);
    tube(['c6', v32('A')], ['c9', v32('P')]); // start AND b0 in series
    tube(['c9', v32('A')], ['c4', p14]); // → A+
    tube(['c8', v32('A')], ['c5', p14]); // a1 → B+
    tube(['c10', v32('A')], ['c4', p12]); // b1 → A−
    tube(['c7', v32('A')], ['c5', p12]); // a0 → B−
  } else {
    // A+ B+ B− A− with group valve 0V1 (cascade). Group line G1 (y 660) feeds A+ and the
    // signal valves 1S2, 2S2; G2 (y 700) feeds 1S1, B− and 2S1.
    d.components.push(
      part('c20', 'valve52', 600, 860, { ...memory, label: '0V1' }),
      part('c10', 'valve32', 1300, 560, limit('2S2', '2A1', 'end')),
      part('c7', 'valve32', -100, 560, limit('1S1', '1A1', 'start')),
      part('c6', 'valve32', -100, 380, { label: '0S1' }),
    );
    supply(['c20', v52('P')], 600, 1000);
    const g1a = dot(160, 660),
      g1b = dot(580, 660),
      g1c = dot(760, 660),
      g2a = dot(440, 700),
      g2b = dot(620, 700);
    tube(['c20', v52('A')], g1b);
    tube(g1a, g1b);
    tube(g1b, g1c);
    tube(g1a, ['c4', p14]); // → A+
    tube(g1c, ['c8', v32('P')]);
    tube(g1c, ['c10', v32('P')], [{ x: 1280, y: 660 }]);
    tube(['c20', v52('B')], g2b);
    tube(g2a, g2b);
    tube(g2a, ['c9', v32('P')]);
    tube(g2a, ['c7', v32('P')], [{ x: -120, y: 700 }]);
    tube(g2b, ['c5', p12], [{ x: 1040, y: 700 }]); // → B−
    tube(['c8', v32('A')], ['c5', p14]); // a1 → B+
    tube(['c9', v32('A')], ['c4', p12]); // b0 → A−
    tube(['c7', v32('A')], ['c6', v32('P')]); // a0 AND start
    // 0S1 → 0V1 14 (to group I) round the left; 2S2 → 0V1 12 (to group II) round the right.
    tube(
      ['c6', v32('A')],
      ['c20', p14],
      [
        { x: -120, y: 320 },
        { x: -280, y: 320 },
        { x: -280, y: 860 },
      ],
    );
    tube(
      ['c10', v32('A')],
      ['c20', p12],
      [
        { x: 1280, y: 480 },
        { x: 1380, y: 480 },
        { x: 1380, y: 860 },
      ],
    );
  }
  d.wires = wires;
  return d;
}
// Electro-pneumatic examples after the course book, ch. 4 (pp. 44–50): momentary circuits 1–2
// (ep1, ep2), holding circuits 1–2 with a detent switch (ep1t, ep2t), and circuits 3–5
// (latching ep3, double solenoid ep4, ep5). The power circuit
// (cylinder 1.0, valve 1.1) on the left and the control circuit on the right, drawn as in the
// book: +24 V rail at the top, 0 V rail at the bottom, one current path per column.
// Control circuits of the electro-pneumatic examples. A column is one current path from the
// +24 V rail to the 0 V rail: parts in series [type, name, settings]; `hold: j` puts a K1
// hold-in contact in parallel with parts 0…j (latching); a sensor column has a 3-wire sensor
// whose output feeds `load`.
const AT_END = { sensor: '1.0', sensorAt: 'end' },
  AT_START = { sensor: '1.0', sensorAt: 'start' },
  path = (...parts) => ({ parts }),
  HOLD_K1 = (j, ...parts) => ({ parts, hold: j });
const ELECTRO = {
  ep1: { cyl: 'single', columns: [path(['pushNO', 'S1.2'], ['solenoid', 'Y1.2'])] },
  ep2: {
    columns: [
      path(['pushNO', 'S1.2'], ['relay', 'K1']),
      path(['contactNO', 'K1'], ['solenoid', 'Y1.2']),
    ],
  },
  ep1t: { cyl: 'single', columns: [path(['switchNO', 'S1.2'], ['solenoid', 'Y1.2'])] },
  ep2t: {
    columns: [
      path(['switchNO', 'S1.2'], ['relay', 'K1']),
      path(['contactNO', 'K1'], ['solenoid', 'Y1.2']),
    ],
  },
  ep3: {
    columns: [
      HOLD_K1(0, ['pushNO', 'S1.2'], ['pushNC', 'S1.3'], ['relay', 'K1']),
      path(['contactNO', 'K1'], ['solenoid', 'Y1.2']),
    ],
  },
  ep4: {
    coils: 2,
    columns: [
      path(['pushNO', 'S1.2'], ['solenoid', 'Y1.2']),
      path(['pushNO', 'S1.3'], ['solenoid', 'Y1.3']),
    ],
  },
  ep5: {
    coils: 2,
    columns: [
      path(['pushNO', 'S1.2'], ['relay', 'K1']),
      path(['pushNO', 'S1.3'], ['relay', 'K2']),
      path(['contactNO', 'K1'], ['solenoid', 'Y1.2']),
      path(['contactNO', 'K2'], ['solenoid', 'Y1.3']),
    ],
  },
  // Ch. 4 p. 51: limit switch S1.3 at the end of the stroke, double-solenoid valve.
  epL1: {
    coils: 2,
    columns: [
      path(['pushNO', 'S1.2'], ['solenoid', 'Y1.2']),
      path(['limitNO', 'S1.3', AT_END], ['solenoid', 'Y1.3']),
    ],
  },
  // Ch. 4 p. 55: single solenoid, K1 holds itself in; limit switch S1.3 (NC) at the end
  // breaks the hold and the spring returns the valve.
  epL2: {
    columns: [
      HOLD_K1(0, ['pushNO', 'S1.2'], ['limitNC', 'S1.3', AT_END], ['relay', 'K1']),
      path(['contactNO', 'K1'], ['solenoid', 'Y1.2']),
    ],
  },
  // Ch. 4 p. 56: automatic. Detent switch S1.2 in series with S1.4 (pressed at the start),
  // K1 holding in parallel with both, S1.3 (NC) at the end: runs out and back until S1.2 is
  // switched off.
  epL3: {
    columns: [
      HOLD_K1(
        1,
        ['switchNO', 'S1.2'],
        ['limitNO', 'S1.4', AT_START],
        ['limitNC', 'S1.3', AT_END],
        ['relay', 'K1'],
      ),
      path(['contactNO', 'K1'], ['solenoid', 'Y1.2']),
    ],
  },
  // Ch. 4 p. 57: a 3-wire sensor S1.3 at the end of the stroke switches K2, whose NC contact
  // breaks the K1 hold.
  epS1: {
    columns: [
      HOLD_K1(0, ['pushNO', 'S1.2'], ['contactNC', 'K2'], ['relay', 'K1']),
      { sensor: ['proxSensor', 'S1.3', AT_END], load: ['relay', 'K2'] },
      path(['contactNO', 'K1'], ['solenoid', 'Y1.2']),
    ],
  },
  // Phase 3C, on-delay timer: the cylinder dwells at the end of the stroke. S1.3 at the end
  // starts K1T; after the set time its NC contact 15–16 breaks the K1 hold.
  epT1: {
    columns: [
      HOLD_K1(0, ['pushNO', 'S1.2'], ['contactOnNC', 'K1T'], ['relay', 'K1']),
      path(['limitNO', 'S1.3', AT_END], ['timerOn', 'K1T']),
      path(['contactNO', 'K1'], ['solenoid', 'Y1.2']),
    ],
  },
  // Phase 3C, counter: the automatic cycle of ch. 4 p. 56 (epL3) stops after C1 has counted
  // three strokes at S1.3; S2 resets the counter.
  epC1: {
    columns: [
      HOLD_K1(
        1,
        ['switchNO', 'S1.2'],
        ['limitNO', 'S1.4', AT_START],
        ['contactCtNC', 'C1'],
        ['limitNC', 'S1.3', AT_END],
        ['relay', 'K1'],
      ),
      path(['limitNO', 'S1.3', AT_END], ['counter', 'C1']),
      path(['pushNO', 'S2'], ['counterReset', 'C1']),
      path(['contactNO', 'K1'], ['solenoid', 'Y1.2']),
    ],
  },
  // Ch. 4 p. 59: pressure switch S1.3 on the cylinder's A line; at the end of the stroke the
  // pressure rises, S1.3 switches Y1.3 and the cylinder returns.
  epP1: {
    coils: 2,
    pressure: true,
    columns: [
      path(['pushNO', 'S1.2'], ['solenoid', 'Y1.2']),
      path(['pressNO', 'S1.3'], ['solenoid', 'Y1.3']),
    ],
  },
};
// Electro-pneumatic examples after the course book, ch. 4 (pp. 44–60): momentary circuits
// 1–2, holding circuits 1–2 with a detent switch, circuits 3–5, then limit switches, a sensor
// and a pressure switch. The power circuit (cylinder 1.0, valve 1.1) is on the left and the
// control circuit on the right, drawn as in the book: +24 V rail at the top, 0 V rail at the
// bottom, one current path per column.
function electroExample(d, type, part, w) {
  const spec = ELECTRO[type],
    single = spec.cyl === 'single',
    twoCoils = spec.coils === 2,
    v = single ? 'valve32' : 'valve52',
    side = twoCoils
      ? { leftAct: 'solenoid', leftCoil: 'Y1.2', rightAct: 'solenoid', rightCoil: 'Y1.3' }
      : { leftAct: 'solenoid', leftCoil: 'Y1.2', rightSpring: true };
  d.components = [
    part('c1', 'source', single ? 420 : 440, 500),
    // Numbering as in the course book (ch. 4): cylinder 1.0, its valve 1.1, signal parts 1.2,
    // 1.3 … (S1.2, Y1.2).
    part('c2', v, 440, 350, { ...side, rightSpring: !twoCoils, label: '1.1' }),
    part('c3', single ? 'single' : 'double', single ? 460 : 420, 150, { label: '1.0' }),
  ];
  d.wires = [w('w1', ['c1', 0], ['c2', 0])];
  let n = 3,
    m = 1;
  const add = (t, x, y, f = {}) => {
      const id = 'c' + ++n;
      d.components.push(part(id, t, x, y, f));
      return id;
    },
    wire = (a, b, points) => d.wires.push({ ...w('w' + ++m, a, b), ...(points ? { points } : {}) });
  if (spec.pressure) {
    // Pressure switch S1.3 branched off the A line (the line that drives the cylinder out).
    const a = portPoint(d.components[1], pi(v, 'A')),
      node = add('tubeNode', a.x, 250),
      ps = add('pressureSwitch', a.x - 120, 210, { label: 'S1.3' });
    wire(['c2', pi(v, 'A')], [node, 0]);
    wire([node, 0], ['c3', 0]);
    wire([node, 0], [ps, 0]);
  } else wire(['c2', pi(v, 'A')], ['c3', 0]);
  if (!single) wire(['c2', pi(v, 'B')], ['c3', 1]);
  // Rows are 120 apart; the last part of a path (the coil) sits on the bottom row, as in the
  // book.
  // Paths of up to three parts are spread evenly between rails 480 apart (as approved for the
  // first examples); longer paths get rows 120 apart with the coil on the bottom row.
  const rows = Math.max(...spec.columns.map((c) => (c.parts || [0, 0]).length)),
    TOP = 80,
    BOTTOM = rows <= 3 ? 560 : TOP + 120 * (rows + 1),
    rowY = (j, len) =>
      rows <= 3
        ? Math.round((TOP + ((BOTTOM - TOP) * (j + 1)) / (len + 1)) / 20) * 20
        : TOP + 120 * (j === len - 1 ? rows : j + 1);
  const X0 = 720,
    xs = [];
  let x = X0 + 60;
  for (const col of spec.columns) {
    xs.push(x);
    x += col.hold !== undefined ? 260 : col.sensor ? 200 : 140;
  }
  const plus = add('supply24', X0, TOP - 20),
    zero = add('supply0', X0, BOTTOM + 20);
  let prevTop = [plus, 0],
    prevBottom = [zero, 0];
  // Junction on a rail at x (or the rail's end on the last path).
  const rail = (at, x, last, isTop) => {
    const y = isTop ? TOP : BOTTOM;
    if (last) return { end: true, x, y };
    const node = add('wireNode', x, y);
    wire(isTop ? prevTop : prevBottom, [node, 0]);
    if (isTop) prevTop = [node, 0];
    else prevBottom = [node, 0];
    return { node, x, y };
  };
  const toRail = (r, port, isTop) =>
    r.end
      ? isTop
        ? wire(prevTop, port, [{ x: r.x, y: r.y }])
        : wire(port, prevBottom, [{ x: r.x, y: r.y }])
      : isTop
        ? wire([r.node, 0], port)
        : wire(port, [r.node, 0]);
  spec.columns.forEach((col, i) => {
    const x = xs[i],
      last = i === spec.columns.length - 1;
    if (col.sensor) {
      const [t, label, f] = col.sensor,
        y = TOP + 120,
        s = add(t, x, y, { label, ...f }),
        load = add(col.load[0], x + 60, rowY(1, 2), { label: col.load[1] });
      toRail(rail('top', x, false, true), [s, 0], true);
      toRail(rail('bottom', x, false, false), [s, 1], false);
      wire([s, 2], [load, 0], [{ x: x + 60, y }]);
      toRail(rail('bottom', x + 60, last, false), [load, 1], false);
      return;
    }
    const len = col.parts.length,
      ids = col.parts.map(([t, label, f = {}], j) => add(t, x, rowY(j, len), { label, ...f })),
      top = rail('top', x, last, true);
    toRail(top, [ids[0], 0], true);
    for (let j = 1; j < len; j++) {
      if (col.hold === j - 1) {
        // Hold-in: K1 beside the first part, from the top rail to a junction below part j−1.
        const jy = (rowY(j - 1, len) + 40 + rowY(j, len) - 40) / 2,
          join = add('wireNode', x, jy),
          k = add('contactNO', x + 100, rowY(0, len), { label: 'K1' });
        wire([ids[j - 1], 1], [join, 0]);
        wire([join, 0], [ids[j], 0]);
        wire([k, 1], [join, 0], [{ x: x + 100, y: jy }]);
        if (top.end) wire(prevTop, [k, 0], [{ x: x + 100, y: TOP }]);
        else wire([top.node, 0], [k, 0], [{ x: x + 100, y: TOP }]);
      } else wire([ids[j - 1], 1], [ids[j], 0]);
    }
    toRail(rail('bottom', x, last, false), [ids[len - 1], 1], false);
  });
  return d;
}
// Logic module A1 in place of relays and timer: start S1.2, stop S1.1 (NC), limit switch S1.3
// at the end of the stroke; Q1 switches Y1.2 and Q2 the lamp H1.
function logicExample(d, part, w) {
  d.components = [
    part('c1', 'source', 440, 500),
    part('c2', 'valve52', 440, 350, {
      leftAct: 'solenoid',
      leftCoil: 'Y1.2',
      rightSpring: true,
      label: '1.1',
    }),
    part('c3', 'double', 420, 150, { label: '1.0' }),
    part('c4', 'supply24', 760, 60),
    part('c5', 'supply0', 760, 580),
    part('c6', 'logicModule', 1040, 320, {
      label: 'A1',
      program: {
        blocks: [
          { id: 1, type: 'ton', in: ['I3'], time: 2 },
          { id: 2, type: 'or', in: ['B1', '!I2', '', ''] },
          { id: 3, type: 'rs', in: ['I1', 'B2'] },
        ],
        out: ['B3', 'B3', '', ''],
      },
    }),
    part('c7', 'pushNO', 900, 160, { label: 'S1.2' }),
    part('c8', 'pushNC', 1000, 160, { label: 'S1.1' }),
    part('c9', 'limitNO', 1100, 160, { label: 'S1.3', ...AT_END }),
    part('c10', 'solenoid', 920, 480, { label: 'Y1.2' }),
    part('c11', 'lamp', 1000, 480, { label: 'H1' }),
    part('c12', 'wireNode', 780, 80),
    part('c13', 'wireNode', 900, 80),
    part('c14', 'wireNode', 1000, 80),
    part('c15', 'wireNode', 780, 560),
    part('c16', 'wireNode', 920, 560),
  ];
  const at = (x, y) => ({ x, y }),
    q = (name) => TYPES.logicModule.ports.findIndex((v) => v[2] === name);
  let n = 0;
  const wire = (a, b, ...points) =>
    d.wires.push({ ...w('w' + ++n, a, b), ...(points.length ? { points } : {}) });
  wire(['c1', 0], ['c2', 0]);
  wire(['c2', pi('valve52', 'A')], ['c3', 0]);
  wire(['c2', pi('valve52', 'B')], ['c3', 1]);
  // +24 V rail, supply of the module, inputs
  wire(['c4', 0], ['c12', 0]);
  wire(['c12', 0], ['c13', 0]);
  wire(['c13', 0], ['c14', 0]);
  wire(['c12', 0], ['c6', q('+')], at(780, 300));
  wire(['c13', 0], ['c7', 0]);
  wire(['c14', 0], ['c8', 0]);
  wire(['c14', 0], ['c9', 0], at(1100, 80));
  wire(['c7', 1], ['c6', q('I1')]);
  wire(['c8', 1], ['c6', q('I2')], at(1000, 220), at(940, 220));
  wire(['c9', 1], ['c6', q('I3')], at(1100, 240), at(980, 240));
  // outputs, 0 V rail
  wire(['c6', q('Q1')], ['c10', 0]);
  wire(['c6', q('Q2')], ['c11', 0]);
  wire(['c5', 0], ['c15', 0]);
  wire(['c6', q('−')], ['c15', 0], at(780, 340));
  wire(['c15', 0], ['c16', 0]);
  wire(['c10', 1], ['c16', 0]);
  wire(['c11', 1], ['c16', 0], at(1000, 560));
  return d;
}
function circuit(type) {
  const d = emptyDoc();
  d.title = EXAMPLES[type].title;
  const part = (id, t, x, y, f = {}) => ({ id, type: t, x, y, ...defaultsFor(t), ...f });
  const w = (id, a, b) => ({ id, a, b });
  if (type === 'epG1') return logicExample(d, part, w);
  if (EXAMPLES[type].electric) return electroExample(d, type, part, w);
  if (type === 'single' || type === 'double') {
    const v = type === 'single' ? 'valve32' : 'valve52';
    d.components = [
      // straight tubes: each port right above the one it feeds
      part('c1', 'source', type === 'single' ? 420 : 440, 500),
      part('c2', v, 440, 350),
      part('c3', type, type === 'single' ? 460 : 420, 150),
    ];
    d.wires = [w('w1', ['c1', 0], ['c2', 0]), w('w2', ['c2', pi(v, 'A')], ['c3', 0])];
    if (type === 'double') d.wires.push(w('w3', ['c2', pi(v, 'B')], ['c3', 1]));
    return d;
  }
  if (type === 'sequence' || type === 'cascade') return sequenceExample(d, type, part, w);
  // Indirect / memory, laid out as in FluidSIM drawings: cylinder on top, main valve below
  // it, signal valves underneath, with a feed location under each valve.
  const memory = type === 'memory';
  d.components = [
    part('c1', 'source', 440, 470),
    part('c2', 'source', 300, 700),
    part('c3', 'valve52', 440, 330, {
      leftAct: 'pilot',
      rightAct: memory ? 'pilot' : 'none',
      rightSpring: !memory,
    }),
    part('c4', 'double', 440, 140),
    part('c5', 'valve32', 320, 560),
  ];
  d.wires = [
    w('w1', ['c1', 0], ['c3', pi('valve52', 'P')]),
    w('w2', ['c2', 0], ['c5', pi('valve32', 'P')]),
    w('w3', ['c5', pi('valve32', 'A')], ['c3', pi('valve52', 'pilot', 'L')]),
    w('w4', ['c3', pi('valve52', 'A')], ['c4', 0]),
    w('w5', ['c3', pi('valve52', 'B')], ['c4', 1]),
  ];
  if (memory) {
    d.components.push(part('c6', 'source', 580, 700), part('c7', 'valve32', 600, 560));
    d.wires.push(
      w('w6', ['c6', 0], ['c7', pi('valve32', 'P')]),
      w('w7', ['c7', pi('valve32', 'A')], ['c3', pi('valve52', 'pilot', 'R')]),
    );
  }
  return d;
}

// Keep each working line and its original ID. Only replace the upstream
// endpoints, so start valves and the cascade group selector stay in series.
export function example(type) {
  const doc = circuit(type);
  const feeds = doc.components.filter((c) => c.type === 'source').sort((a, b) => a.x - b.x);
  const source = doc.components.find((c) => c.type === 'source');
  const sequence = type === 'sequence',
    cascade = type === 'cascade';
  const x = sequence ? 560 : cascade ? 600 : feeds.length > 1 ? 440 : source.x;
  const y = sequence ? 920 : cascade ? 1080 : feeds.length > 1 ? 780 : 560;
  const service = {
    id: 'c90',
    type: 'serviceUnit',
    x: x - 200,
    y,
    ...defaultsFor('serviceUnit'),
    label: '0Z1',
    pressure: source.pressure,
  };
  const block = { id: 'c91', type: 'distributor', x, y, ...defaultsFor('distributor') };
  const locations = {
    // [outlet index, horizontal routing level] for feeds sorted left to right.
    sequence: [
      [1, 840],
      [3, 0],
      [2, 780],
      [5, 780],
      [4, 0],
      [6, 840],
    ],
    cascade: [
      [1, 980],
      [3, 0],
      [6, 980],
    ],
    indirect: [
      [1, 680],
      [3, 0],
    ],
    memory: [
      [1, 680],
      [3, 0],
      [6, 680],
    ],
  };
  feeds.forEach((feed, i) => {
    const wire = doc.wires.find((w) => w.a[0] === feed.id);
    const [port, lane] = locations[type]?.[i] ?? [3, 0];
    wire.a = [block.id, port];
    const out = portPoint(block, port);
    if (sequence && (feed.x === 300 || feed.x === 900)) {
      // Pass between the two banks of signal valves.
      wire.points = [
        { x: out.x, y: 420 },
        { x: feed.x, y: 420 },
      ];
    } else if (lane && out.x !== feed.x)
      wire.points = [
        { x: out.x, y: lane },
        { x: feed.x, y: lane },
      ];
  });
  source.x = x - 320;
  source.y = y + 100;
  doc.components = doc.components.filter((c) => c.type !== 'source' || c === source);
  doc.components.push(service, block);
  doc.wires.push(
    {
      id: 'w90',
      a: [source.id, 0],
      b: [service.id, 0],
      points: [
        { x: x - 280, y: y + 60 },
        { x: x - 280, y },
      ],
    },
    { id: 'w91', a: [service.id, 1], b: [block.id, 0] },
  );
  // Festo designations for the basic pneumatic examples (cylinder 1A1, valve 1V1, signal 1S1).
  for (const [id, label] of Object.entries(BASIC_LABELS[type] || {})) {
    const c = doc.components.find((c) => c.id === id);
    if (c && !c.label) c.label = label;
  }
  // As in the course book and FluidSIM: every free exhaust port (R, S) of a way valve carries
  // the exhaust mark ▽. An exhaust port vents exactly like an open one, so behaviour is unchanged.
  const wired = new Set(doc.wires.flatMap((w) => [w.a.join(':'), w.b.join(':')]));
  for (const c of doc.components) {
    if (!isValve(c)) continue;
    TYPES[c.type].ports.forEach(([, , letter], k) => {
      if ((letter === 'R' || letter === 'S') && !wired.has(c.id + ':' + k) && !c.plugs?.[k])
        c.plugs = { ...c.plugs, [k]: 'exhaust' };
    });
  }
  return doc;
}
const BASIC_LABELS = {
  single: { c2: '1V1', c3: '1A1' },
  double: { c2: '1V1', c3: '1A1' },
  indirect: { c3: '1V1', c4: '1A1', c5: '1S1' },
  memory: { c3: '1V1', c4: '1A1', c5: '1S1', c7: '1S2' },
};
