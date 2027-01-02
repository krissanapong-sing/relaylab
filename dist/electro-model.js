// Electro-pneumatics (Phase 3): the 24 V DC control circuit drawn on the pneumatics page.
// Teaching model of relay logic, as in the course book (ch. 2 and 4) and FluidSIM-P:
// a load (relay coil, valve solenoid, lamp, buzzer) works when one of its terminals is joined
// to +24 V and the other to 0 V through closed contacts and wires. It does not calculate
// current, voltage drop or coil power; two loads in series do not work.

import { INPUTS, OUTPUTS, freshMemory, scan } from './logic-module.js?v=f8037210';
import { oneSideText, seriesGroups, seriesText } from './series-loads.js?v=da9c799c';

// Parts. Ports are [x, y, terminal name]; every part is drawn upright (current path from
// +24 V at the top to 0 V at the bottom), so its terminals sit at y −40 and +40.
const upright = (a, b) => [
  [0, -40, a],
  [0, 40, b],
];
// 3-wire sensor: + (brown) at the top, − (blue) at the bottom, switched output on the right.
const SENSOR_PORTS = [
  [0, -40, '+'],
  [0, 40, '−'],
  [40, 0, 'Out'],
];
// In a changeover the moving common is terminal zero in the model.
const changeover = (name, th, hint, options = {}, numbers = ['1', '2', '4']) => ({
  name,
  th,
  hint,
  changeover: true,
  short: 'S',
  group: 'Electrical Sensors',
  ports: [
    [0, 40, numbers[0]],
    [-20, -40, numbers[1]],
    [20, -40, numbers[2]],
  ],
  ...options,
});
const reed = (name, th, hint, ports) => ({
  name,
  th,
  hint,
  ports,
  short: 'S',
  group: 'Electrical Sensors',
  mech: true,
  reed: true,
});
const timerChangeover = (name, th, hint, timerContact) =>
  changeover(name, th, hint, { timerContact, group: 'Timers & Counters', short: 'K' }, [
    '15',
    '16',
    '18',
  ]);
export const ELECTRIC = {
  contactCO: changeover(
    'Changeover switch',
    'หน้าสัมผัสสลับรีเลย์',
    'คอยล์รีเลย์ชื่อเดียวกันมีไฟ สลับจาก 11–12 ไป 11–14',
    { short: 'K', group: 'Relays & Coils' },
    ['11', '12', '14'],
  ),
  contactOnCO: timerChangeover(
    'Changeover switch (switch-on delayed)',
    'หน้าสัมผัสสลับหน่วงเปิด',
    'สลับจาก 15–16 ไป 15–18 เมื่อคอยล์มีไฟครบเวลาที่ตั้ง',
    'on',
  ),
  contactOffCO: timerChangeover(
    'Changeover switch (switch-off delayed)',
    'หน้าสัมผัสสลับหน่วงปิด',
    'สลับไป 15–18 ทันที แล้วกลับ 15–16 หลังตัดไฟครบเวลาที่ตั้ง',
    'off',
  ),
  reedNC: reed(
    'Reed contact (break)',
    'รีดสวิตช์ปกติปิด',
    'ถึงตำแหน่งที่ตั้งไว้แล้วแยกหน้าสัมผัส 1–2',
    upright('1', '2'),
  ),
  reedNO: reed(
    'Reed contact (make)',
    'รีดสวิตช์ปกติเปิด',
    'ถึงตำแหน่งที่ตั้งไว้แล้วต่อหน้าสัมผัส 3–4',
    upright('3', '4'),
  ),
  reedCO: changeover(
    'Reed contact (changeover)',
    'รีดสวิตช์แบบสลับ',
    'แม่เหล็กลูกสูบถึงตำแหน่งที่ตั้ง สลับจาก 1–2 ไป 1–4',
    { mech: true, reed: true },
  ),
  limitCO: changeover(
    'Limit switch (changeover)',
    'ลิมิตสวิตช์แบบสลับ',
    'เมื่อถึงตำแหน่งที่ตั้ง สลับจาก 1–2 ไป 1–4',
    { mech: true },
  ),
  limitRollCO: changeover(
    'Switch with roll (changeover)',
    'ลิมิตสวิตช์ลูกกลิ้งแบบสลับ',
    'ก้านสูบกดลูกกลิ้งแล้วสลับจาก 1–2 ไป 1–4',
    { mech: true },
  ),
  pushCO: changeover('Pushbutton (changeover)', 'ปุ่มกดแบบสลับ', 'กดค้างเพื่อต่อ 1–4 ปล่อยเพื่อกลับไปต่อ 1–2', {
    group: 'Electrical Supply & Switches',
    switch: 'pushbutton',
  }),
  switchCO: changeover(
    'Detent switch (changeover)',
    'สวิตช์ค้างแบบสลับ',
    'กดสลับระหว่าง 1–2 กับ 1–4 แล้วค้างจนกดอีกครั้ง',
    { group: 'Electrical Supply & Switches', switch: 'detent' },
  ),
  pressCO: changeover(
    'Pressure switch (changeover)',
    'สวิตช์ความดันแบบสลับ',
    'เมื่อความดันที่ X ของสวิตช์ชื่อเดียวกันถึงค่าที่ตั้ง สลับจาก 1–2 ไป 1–4',
  ),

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
    hint: 'สวิตช์ค้างตำแหน่ง (กดติด–กดดับ) ปกติเปิด · แตะครั้งหนึ่งค้างต่อ แตะอีกครั้งจึงตัด',
  },
  switchNC: {
    group: 'Electrical Supply & Switches',
    th: 'สวิตช์ค้างตำแหน่ง ปกติปิด',
    name: 'Detent Switch NC',
    short: 'S',
    switch: 'detent',
    ports: upright('11', '12'),
    hint: 'สวิตช์ค้างตำแหน่ง (กดติด–กดดับ) ปกติปิด · แตะครั้งหนึ่งค้างตัด แตะอีกครั้งจึงต่อ',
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
  // Phase 3B: signals from the machine. Limit switches and proximity sensors are tripped by
  // a cylinder (named by its label, e.g. 1.0) at its start or end position, like the marks
  // drawn beside the cylinder in the course book (S1.3 at the end, S1.4 at the start). A
  // pressure-switch contact follows the pressure switch of the same name on the air circuit.
  limitNO: {
    group: 'Electrical Sensors',
    th: 'ลิมิตสวิตช์ ปกติเปิด',
    name: 'Roller Limit Switch NO',
    short: 'S',
    mech: true,
    ports: upright('1', '4'),
    hint: 'ลิมิตสวิตช์ (ลูกกลิ้ง) หน้าสัมผัสปกติเปิด · ตั้งชื่อกระบอกสูบ (เช่น 1.0) และตำแหน่งต้น/ปลายช่วงชักที่ก้านสูบกด',
  },
  limitNC: {
    group: 'Electrical Sensors',
    th: 'ลิมิตสวิตช์ ปกติปิด',
    name: 'Roller Limit Switch NC',
    short: 'S',
    mech: true,
    ports: upright('1', '2'),
    hint: 'ลิมิตสวิตช์ (ลูกกลิ้ง) หน้าสัมผัสปกติปิด · ก้านสูบกดแล้วหน้าสัมผัสแยก',
  },
  proxSensor: {
    group: 'Electrical Sensors',
    th: 'เซนเซอร์ตรวจจับ',
    name: 'Proximity Sensor',
    short: 'S',
    mech: true,
    sensor: 'generic',
    ports: SENSOR_PORTS,
    hint: 'เซนเซอร์ 3 สาย หน้าสัมผัสปกติเปิด (NO) · ต่อ + กับ 24 V และ − กับ 0 V · เมื่อตรวจจับได้ ขา Out จ่าย +24 V (เอาต์พุตแบบ PNP)',
  },
  proxMagnetic: {
    group: 'Electrical Sensors',
    th: 'รีดสวิตช์ (สวิตช์แม่เหล็ก)',
    name: 'Reed Switch Sensor',
    short: 'S',
    mech: true,
    sensor: 'magnetic',
    ports: SENSOR_PORTS,
    hint: 'รีดสวิตช์ ทำงานด้วยแม่เหล็กถาวรที่ติดในลูกสูบ · ติดบนตัวกระบอกสูบ ตรวจตำแหน่งลูกสูบโดยไม่สัมผัส',
  },
  proxInductive: {
    group: 'Electrical Sensors',
    th: 'อินดัคทีฟเซนเซอร์',
    name: 'Inductive Sensor',
    short: 'S',
    mech: true,
    sensor: 'inductive',
    ports: SENSOR_PORTS,
    hint: 'อินดัคทีฟเซนเซอร์ ตรวจจับโลหะจากการเปลี่ยนแปลงค่าความเหนี่ยวนำ · ในวงจรนี้ตรวจปลายก้านสูบที่ตำแหน่งที่ตั้ง',
  },
  proxCapacitive: {
    group: 'Electrical Sensors',
    th: 'คาปาซิทีฟเซนเซอร์',
    name: 'Capacitive Sensor',
    short: 'S',
    mech: true,
    sensor: 'capacitive',
    ports: SENSOR_PORTS,
    hint: 'คาปาซิทีฟเซนเซอร์ ตรวจจับได้ทั้งโลหะและอโลหะจากการเปลี่ยนแปลงค่าความจุ · ในวงจรนี้ตรวจปลายก้านสูบที่ตำแหน่งที่ตั้ง',
  },
  proxOptical: {
    group: 'Electrical Sensors',
    th: 'ออปติคอลเซนเซอร์',
    name: 'Optical Sensor',
    short: 'S',
    mech: true,
    sensor: 'optical',
    ports: SENSOR_PORTS,
    hint: 'ออปติคอลเซนเซอร์ ใช้แสงจาก LED และตัวรับแสง (โฟโตไดโอด/โฟโตทรานซิสเตอร์) · ในวงจรนี้ตรวจปลายก้านสูบที่ตำแหน่งที่ตั้ง',
  },
  pressNO: {
    group: 'Electrical Sensors',
    th: 'หน้าสัมผัสสวิตช์ความดัน ปกติเปิด',
    name: 'Pressure Switch Contact NO',
    short: 'S',
    ports: upright('1', '4'),
    hint: 'หน้าสัมผัสของสวิตช์ความดัน (สวิตช์แรงดัน) · ตั้งชื่อให้ตรงกับสวิตช์ความดันในวงจรลม (เช่น S1.3) · ต่อเมื่อความดันที่ X ถึงค่าที่ตั้ง',
  },
  pressNC: {
    group: 'Electrical Sensors',
    th: 'หน้าสัมผัสสวิตช์ความดัน ปกติปิด',
    name: 'Pressure Switch Contact NC',
    short: 'S',
    ports: upright('1', '2'),
    hint: 'หน้าสัมผัสปกติปิดของสวิตช์ความดัน · แยกเมื่อความดันที่ X ถึงค่าที่ตั้ง',
  },
  // Phase 3C: timer relays (course book ch. 2: K1T, contacts 15–16–18) and counters. A
  // timer's contacts are separate parts named like its coil (K1T); the contact type carries
  // the IEC delay mark, so an on-delay contact belongs with an on-delay coil.
  timerOn: {
    group: 'Timers & Counters',
    th: 'คอยล์ไทม์เมอร์ หน่วงเวลาเปิด (On-delay)',
    name: 'On-Delay Timer Coil',
    short: 'K',
    load: true,
    timer: 'on',
    ports: upright('A1', 'A2'),
    hint: 'ไทม์เมอร์หน่วงเวลาเปิด · คอยล์มีไฟครบเวลาที่ตั้ง หน้าสัมผัส K1T จึงเปลี่ยนสภาวะ · ตัดไฟแล้วกลับทันที',
  },
  timerOff: {
    group: 'Timers & Counters',
    th: 'คอยล์ไทม์เมอร์ หน่วงเวลาปิด (Off-delay)',
    name: 'Off-Delay Timer Coil',
    short: 'K',
    load: true,
    timer: 'off',
    ports: upright('A1', 'A2'),
    hint: 'ไทม์เมอร์หน่วงเวลาปิด · คอยล์มีไฟ หน้าสัมผัสเปลี่ยนทันที · ตัดไฟแล้วค้างอยู่จนครบเวลาที่ตั้งจึงกลับ',
  },
  contactOnNO: {
    group: 'Timers & Counters',
    th: 'หน้าสัมผัสไทม์เมอร์ หน่วงเปิด ปกติเปิด',
    name: 'On-Delay Contact NO',
    short: 'K',
    timerContact: 'on',
    ports: upright('15', '18'),
    hint: 'หน้าสัมผัส NO ของไทม์เมอร์หน่วงเวลาเปิด · ตั้งชื่อให้ตรงกับคอยล์ไทม์เมอร์ (เช่น K1T) · ต่อเมื่อคอยล์มีไฟครบเวลา',
  },
  contactOnNC: {
    group: 'Timers & Counters',
    th: 'หน้าสัมผัสไทม์เมอร์ หน่วงเปิด ปกติปิด',
    name: 'On-Delay Contact NC',
    short: 'K',
    timerContact: 'on',
    ports: upright('15', '16'),
    hint: 'หน้าสัมผัส NC ของไทม์เมอร์หน่วงเวลาเปิด · แยกเมื่อคอยล์มีไฟครบเวลา',
  },
  contactOffNO: {
    group: 'Timers & Counters',
    th: 'หน้าสัมผัสไทม์เมอร์ หน่วงปิด ปกติเปิด',
    name: 'Off-Delay Contact NO',
    short: 'K',
    timerContact: 'off',
    ports: upright('15', '18'),
    hint: 'หน้าสัมผัส NO ของไทม์เมอร์หน่วงเวลาปิด · ต่อทันทีเมื่อคอยล์มีไฟ · ตัดไฟแล้วต่อค้างจนครบเวลา',
  },
  contactOffNC: {
    group: 'Timers & Counters',
    th: 'หน้าสัมผัสไทม์เมอร์ หน่วงปิด ปกติปิด',
    name: 'Off-Delay Contact NC',
    short: 'K',
    timerContact: 'off',
    ports: upright('15', '16'),
    hint: 'หน้าสัมผัส NC ของไทม์เมอร์หน่วงเวลาปิด · แยกทันทีเมื่อคอยล์มีไฟ · ตัดไฟแล้วแยกค้างจนครบเวลา',
  },
  counter: {
    group: 'Timers & Counters',
    th: 'คอยล์นับจำนวน (เคาน์เตอร์)',
    name: 'Counter Coil',
    short: 'C',
    load: true,
    counter: 'count',
    ports: upright('A1', 'A2'),
    hint: 'เคาน์เตอร์ · นับ 1 ครั้งทุกครั้งที่คอยล์ได้รับไฟ · นับครบค่าที่ตั้ง หน้าสัมผัสที่ชื่อเดียวกันเปลี่ยนสภาวะ',
  },
  counterReset: {
    group: 'Timers & Counters',
    th: 'คอยล์รีเซ็ตเคาน์เตอร์',
    name: 'Counter Reset Coil',
    short: 'C',
    load: true,
    counter: 'reset',
    ports: upright('R1', 'R2'),
    hint: 'รีเซ็ตเคาน์เตอร์ชื่อเดียวกัน (เช่น C1) · มีไฟแล้วค่านับกลับเป็น 0 และหน้าสัมผัสกลับสภาวะปกติ',
  },
  contactCtNO: {
    group: 'Timers & Counters',
    th: 'หน้าสัมผัสเคาน์เตอร์ ปกติเปิด',
    name: 'Counter Contact NO',
    short: 'C',
    counterContact: true,
    ports: upright('13', '14'),
    hint: 'หน้าสัมผัส NO ของเคาน์เตอร์ · ตั้งชื่อให้ตรงกับคอยล์เคาน์เตอร์ (เช่น C1) · ต่อเมื่อนับครบ',
  },
  contactCtNC: {
    group: 'Timers & Counters',
    th: 'หน้าสัมผัสเคาน์เตอร์ ปกติปิด',
    name: 'Counter Contact NC',
    short: 'C',
    counterContact: true,
    ports: upright('11', '12'),
    hint: 'หน้าสัมผัส NC ของเคาน์เตอร์ · แยกเมื่อนับครบ',
  },
  // Programmable: 8 inputs that read +24 V, 4 outputs that switch +24 V, and a program of
  // function blocks (logic-module.js) edited in its own window.
  logicModule: {
    group: 'Logic Module',
    th: 'โมดูลลอจิก (โปรแกรมได้)',
    name: 'Logic Module',
    short: 'A',
    logic: true,
    ports: [
      [-220, -20, '+'],
      [-220, 20, '−'],
      ...Array.from({ length: INPUTS }, (_, i) => [-140 + i * 40, -60, 'I' + (i + 1)]),
      ...Array.from({ length: OUTPUTS }, (_, i) => [-120 + i * 80, 60, 'Q' + (i + 1)]),
    ],
    hint: 'ต่อ + กับ 24 V และ − กับ 0 V · อินพุต I1–I8 เป็น 1 เมื่อมีไฟ +24 V · เอาต์พุต Q1–Q4 จ่าย +24 V ตามโปรแกรม · กด Edit program เพื่อต่อบล็อกฟังก์ชัน',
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
ELECTRIC.peConverter = {
  ...ELECTRIC.pressNO,
  name: 'Pneumatic to electric converter',
  th: 'ตัวแปลงลมเป็นไฟฟ้า',
  hint: 'ตั้งชื่อให้ตรงกับสวิตช์ผลต่างความดัน',
};
for (const t of Object.values(ELECTRIC)) t.electric = true;
export const ELECTRIC_GROUPS = [
  'Electrical Supply & Switches',
  'Relays & Coils',
  'Electrical Sensors',
  'Timers & Counters',
  'Logic Module',
];
// Default names, as in the course book: switches S1, relays K1, solenoids Y1, lamps H1.
export const ELECTRIC_LABELS = {
  contactCO: 'K1',
  contactOnCO: 'K1T',
  contactOffCO: 'K1T',
  reedNC: 'S1',
  reedNO: 'S1',
  reedCO: 'S1',
  limitCO: 'S1',
  limitRollCO: 'S1',
  pushCO: 'S1',
  switchCO: 'S1',
  pressCO: 'S1.3',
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
  limitNO: 'S1.3',
  limitNC: 'S1.3',
  proxSensor: 'S1.3',
  proxMagnetic: 'S1.3',
  proxInductive: 'S1.3',
  proxCapacitive: 'S1.3',
  proxOptical: 'S1.3',
  pressNO: 'S1.3',
  peConverter: 'S1.3',
  pressNC: 'S1.3',
  timerOn: 'K1T',
  timerOff: 'K1T',
  contactOnNO: 'K1T',
  contactOnNC: 'K1T',
  contactOffNO: 'K1T',
  contactOffNC: 'K1T',
  counter: 'C1',
  counterReset: 'C1',
  contactCtNO: 'C1',
  contactCtNC: 'C1',
  logicModule: 'A1',
};
export const isSensor = (c) => !!ELECTRIC[c?.type]?.sensor;
export const isElectric = (c) => !!ELECTRIC[c?.type];
export const isSwitch = (c) => !!ELECTRIC[c?.type]?.switch;
const name = (c) => (c.label || '').toUpperCase();
// Contact state: switches from the student's input, relay contacts from their coil.
function contactOperated(c, state, relay) {
  return c.type.startsWith('contact') // relay, timer and counter contacts
    ? !!relay[name(c)]
    : c.type.startsWith('press') || c.type === 'peConverter'
      ? !!state.pswitch?.[name(c)]
      : ELECTRIC[c.type].mech
        ? !!state.emech?.[c.id]
        : !!state.active?.[c.id];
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
    state.short = false;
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
  const loads = parts.filter((c) => ELECTRIC[c.type].load),
    sensors = parts.filter(isSensor),
    modules = parts.filter((c) => ELECTRIC[c.type].logic);
  // One solution of the circuit for given relay positions.
  const evaluate = (relay) => {
    parent.clear();
    for (const [a, b] of wired) parent.set(a, b);
    // Rebuild from the wire-only nets on every evaluation. Select just one throw,
    // so a coil transition can never bridge NC and NO.
    for (const c of parts) {
      const t = ELECTRIC[c.type];
      if (t.load || t.logic || (!t.changeover && t.ports.length !== 2)) continue;
      const operated = contactOperated(c, state, relay);
      if (t.changeover) join(k(c.id, 0), k(c.id, operated ? 2 : 1));
      else if (c.type.endsWith('NC') ? !operated : operated) join(k(c.id, 0), k(c.id, 1));
    }
    let plus, zero;
    const rails = () => {
      plus = new Set(parts.filter((c) => c.type === 'supply24').map((c) => find(k(c.id, 0))));
      zero = new Set(parts.filter((c) => c.type === 'supply0').map((c) => find(k(c.id, 0))));
    };
    rails();
    // A 3-wire sensor switches +24 V to its output while it is supplied (+ and −) and
    // detects; a sensor fed through another sensor's output is found on the next round.
    const sensing = {};
    for (let round = 0; round < 4; round++) {
      let more = false;
      for (const c of sensors)
        if (
          !sensing[c.id] &&
          state.emech?.[c.id] &&
          plus.has(find(k(c.id, 0))) &&
          zero.has(find(k(c.id, 1)))
        ) {
          sensing[c.id] = more = true;
          join(k(c.id, 0), k(c.id, 2));
        }
      // A logic module with its supply on switches +24 V to the outputs of its last scan.
      for (const c of modules)
        if (!sensing[c.id] && plus.has(find(k(c.id, 0))) && zero.has(find(k(c.id, 1)))) {
          sensing[c.id] = more = true;
          state.lm?.[c.id]?.q.forEach((on, i) => {
            if (on) join(k(c.id, 0), k(c.id, 2 + INPUTS + i));
          });
        }
      if (!more) break;
      rails();
    }
    if ([...plus].some((r) => zero.has(r)))
      return { relay: {}, powered: {}, short: true, plus, zero };
    const powered = { ...sensing };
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
  // Timers and counters switch their contacts like relays, by name (K1T, C1): an on-delay
  // timer once its coil has had current for the set time (counted by advanceElectric), an
  // off-delay timer at once and until the set time after its coil loses current; a counter
  // once it has counted to its preset, unless its reset coil has current.
  const timers = new Map(),
    counters = new Map();
  for (const c of loads) {
    const n = name(c),
      kind = ELECTRIC[c.type].timer;
    if (kind) {
      if (!timers.has(n)) timers.set(n, { kind, delay: Number(c.delay) || 0, coils: [] });
      timers.get(n).coils.push(c);
    } else if (ELECTRIC[c.type].counter) {
      if (!counters.has(n)) counters.set(n, { preset: 0, counts: [], resets: [] });
      const k = counters.get(n);
      if (c.type === 'counter') {
        if (!k.counts.length) k.preset = Number(c.preset) || 1;
        k.counts.push(c);
      } else k.resets.push(c);
    }
  }
  // An on-delay timer whose coil loses current starts again from 0 at once, also within this
  // solution (a timer switched off through its own or another timer's contact, as in a
  // flasher, must not come straight back on with its old time).
  const restarted = new Set(),
    elapsed = (n) => (restarted.has(n) ? 0 : state.tacc?.[n] || 0);
  const wanted = (result, relay) => {
    const want = new Set(loads.filter((c) => c.type === 'relay' && result.powered[c.id]).map(name));
    for (const [n, t] of timers) {
      const on = t.coils.some((c) => result.powered[c.id]);
      if (t.kind === 'on' && !on) restarted.add(n);
      if (
        t.kind === 'on'
          ? on && elapsed(n) >= t.delay - 1e-9
          : on || (!!relay[n] && elapsed(n) < t.delay - 1e-9)
      )
        want.add(n);
    }
    for (const [n, k] of counters)
      if (
        k.counts.length &&
        !k.resets.some((c) => result.powered[c.id]) &&
        (state.count?.[n] || 0) >= k.preset
      )
        want.add(n);
    return want;
  };
  const order = [
    ...new Set(
      loads
        .filter((c) => c.type === 'relay' || ELECTRIC[c.type].timer || c.type === 'counter')
        .map(name),
    ),
  ];
  let relay = { ...state.relay },
    result;
  const seen = new Set();
  for (let i = 0; i < 64; i++) {
    result = evaluate(relay);
    if (result.short) {
      warnings.push('ลัดวงจร: +24 V ต่อถึง 0 V โดยไม่ผ่านโหลด (คอยล์ หลอดไฟ) · ตรวจสายและหน้าสัมผัส');
      break;
    }
    const want = wanted(result, relay);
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
  // A sensor with a missing supply lead never switches, even when its target is there.
  const used = new Set(doc.wires.flatMap((w) => [w.a.join(':'), w.b.join(':')]));
  for (const c of sensors) {
    const missing = [
      [0, '+ (สีน้ำตาล)'],
      [1, '− (สีฟ้า)'],
    ].filter(([p]) => !used.has(`${c.id}:${p}`));
    if (missing.length)
      warnings.push(
        `เซนเซอร์ ${name(c) || c.type} ไม่มีไฟเลี้ยง: ยังไม่ได้ต่อขั้ว ${missing.map(([, t]) => t).join(' และ ')} · เซนเซอร์จะไม่ส่งสัญญาณแม้ตรวจพบวัตถุ`,
      );
  }
  for (const c of [...sensors, ...modules]) {
    const at = (p) => find(`${c.id}:${p}`);
    if (!result.short && result.zero.has(at(0)) && result.plus.has(at(1)))
      warnings.push(
        `${name(c) || ELECTRIC[c.type].name} ต่อไฟเลี้ยงสลับขั้ว: + ต้องต่อกับ 24 V และ − ต่อกับ 0 V · ตอนนี้จึงไม่ทำงาน`,
      );
  }
  for (const c of modules)
    if (![0, 1].every((p) => used.has(`${c.id}:${p}`)))
      warnings.push(
        `โมดูลลอจิก ${name(c) || ''} ไม่มีไฟเลี้ยง: ต่อขั้ว + กับ +24 V และขั้ว − กับ 0 V · โปรแกรมจะไม่ทำงาน`,
      );
    else if (!c.program?.out.some(Boolean))
      warnings.push(`โมดูลลอจิก ${name(c) || ''} ยังไม่มีโปรแกรม: กด Edit program แล้วต่อสัญญาณไปที่ Q`);
  // Loads that get no current for a reason the sheet does not show.
  if (!result.short) {
    const say = (c) => c.label || ELECTRIC[c.type].name,
      rail = (r) => (result.plus.has(r) ? '+' : result.zero.has(r) ? '0' : r),
      waiting = loads
        .filter((c) => !result.powered[c.id])
        .map((c) => ({ c, ends: [0, 1].map((p) => rail(find(k(c.id, p)))) }));
    for (const group of seriesGroups(waiting, (end) => !end.includes(':')))
      warnings.push(seriesText(group.map(say).join(' กับ ')));
  }
  for (const c of loads)
    if (used.has(k(c.id, 0)) !== used.has(k(c.id, 1)))
      warnings.push(oneSideText(c.label || ELECTRIC[c.type].name));
  state.short = !!result.short;
  state.relay = result.relay;
  state.powered = result.powered;
  if (restarted.size) {
    state.tacc ??= {};
    for (const n of restarted) state.tacc[n] = 0;
  }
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
  // A name belongs to one kind of coil: a relay, one timer, or one counter (count + reset).
  const owners = [...new Set(relays)].map((n) => [n, 'relay']);
  for (const n of timers.keys()) owners.push([n, 'timer']);
  for (const n of counters.keys()) owners.push([n, 'counter']);
  const ownerNames = owners.map(([n]) => n);
  for (const n of new Set(ownerNames.filter((n, i) => n && ownerNames.indexOf(n) !== i)))
    warnings.push(`ชื่อ ${n} ใช้กับคอยล์ต่างชนิดกัน (รีเลย์ ไทม์เมอร์ เคาน์เตอร์) · ตั้งชื่อให้ไม่ซ้ำ`);
  for (const [n, t] of timers)
    if (t.coils.length > 1) warnings.push(`มีคอยล์ไทม์เมอร์ชื่อ ${n} ซ้ำกัน · ตั้งชื่อไทม์เมอร์ให้ไม่ซ้ำ`);
  for (const [n, k] of counters) {
    if (k.counts.length > 1) warnings.push(`มีคอยล์เคาน์เตอร์ชื่อ ${n} ซ้ำกัน · ตั้งชื่อให้ไม่ซ้ำ`);
    if (!k.counts.length) warnings.push(`คอยล์รีเซ็ต ${n}: ไม่พบคอยล์เคาน์เตอร์ชื่อนี้`);
  }
  for (const c of parts) {
    if (c.type === 'contactNO' || c.type === 'contactNC' || c.type === 'contactCO') {
      if (!relays.includes(name(c)))
        warnings.push(
          c.label ? `หน้าสัมผัส ${c.label}: ไม่พบคอยล์รีเลย์ชื่อ ${c.label}` : 'มีหน้าสัมผัสรีเลย์ที่ยังไม่ได้ตั้งชื่อรีเลย์',
        );
    } else if (ELECTRIC[c.type].timerContact) {
      const t = timers.get(name(c)),
        kind = ELECTRIC[c.type].timerContact;
      if (!t) warnings.push(`หน้าสัมผัสไทม์เมอร์ ${c.label}: ไม่พบคอยล์ไทม์เมอร์ชื่อนี้`);
      else if (t.kind !== kind)
        warnings.push(
          `หน้าสัมผัส ${c.label}: เป็นหน้าสัมผัสหน่วงเวลา${kind === 'on' ? 'เปิด' : 'ปิด'} แต่คอยล์ ${c.label} เป็นไทม์เมอร์หน่วงเวลา${t.kind === 'on' ? 'เปิด' : 'ปิด'}`,
        );
    } else if (ELECTRIC[c.type].counterContact && !counters.get(name(c))?.counts.length)
      warnings.push(`หน้าสัมผัสเคาน์เตอร์ ${c.label}: ไม่พบคอยล์เคาน์เตอร์ชื่อนี้`);
  }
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
  const pswitches = new Set(
    doc.components
      .filter((c) =>
        [
          'pressureSwitch',
          'vacuumSwitch',
          'diffPressureSwitch',
          'pressureSensorDisplay',
          'pressureSensorDual',
          'flowSensor',
        ].includes(c.type),
      )
      .flatMap((c) => [name(c), c.outB?.toUpperCase()]),
  );
  for (const c of parts)
    if ((c.type.startsWith('press') || c.type === 'peConverter') && !pswitches.has(name(c)))
      warnings.push(`หน้าสัมผัสสวิตช์ความดัน ${c.label}: ไม่พบสวิตช์ความดันชื่อนี้ในวงจรลม`);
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
// Time for timers and counters, once per simulation step, from the last solution: an on-delay
// timer counts while its coil has current, an off-delay timer while its contacts are still
// held after the coil lost current; a counter counts each time its coil gets current and
// goes back to 0 while its reset coil has current.
export function advanceElectric(doc, state, dt) {
  state.tacc ??= {};
  state.count ??= {};
  state.cin ??= {};
  const powered = state.powered || {},
    by = (pred) => {
      const m = new Map();
      for (const c of doc.components)
        if (pred(c)) m.set(name(c), !!m.get(name(c)) || !!powered[c.id]);
      return m;
    };
  for (const [n, on] of by((c) => ELECTRIC[c.type]?.timer === 'on'))
    state.tacc[n] = on ? (state.tacc[n] || 0) + dt : 0;
  for (const [n, on] of by((c) => ELECTRIC[c.type]?.timer === 'off'))
    state.tacc[n] = on ? 0 : state.relay?.[n] ? (state.tacc[n] || 0) + dt : 0;
  for (const [n, on] of by((c) => c.type === 'counter')) {
    if (on && !state.cin[n]) state.count[n] = Math.min(9999, (state.count[n] || 0) + 1);
    state.cin[n] = on;
  }
  for (const [n, on] of by((c) => c.type === 'counterReset')) if (on) state.count[n] = 0;
  // Logic modules: one scan per step, with the inputs of the last solution. Without its supply
  // a module forgets everything. During a short circuit it is left as it was, so the fault
  // stays shown until the student corrects it.
  state.lm ??= {};
  if (state.short) return;
  for (const c of doc.components)
    if (ELECTRIC[c.type]?.logic)
      state.lm[c.id] = powered[c.id]
        ? scan(
            c.program,
            Array.from({ length: INPUTS }, (_, i) => state.wire?.[`${c.id}:${2 + i}`] === '+'),
            state.lm[c.id] ?? freshMemory(),
            dt,
          )
        : freshMemory();
}
