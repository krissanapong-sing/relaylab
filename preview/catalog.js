import { commercialCatalog } from './commercial-devices.js?v=186e2fd9';
import { equipment } from './plant-model.js?v=a4237a3a';
import { buildingCatalog } from './building-catalog.js?v=7300171a';
import { referenceSymbols } from './reference-symbols.js?v=bc707ef0';
export { referenceSymbols };
// Original component definitions. Coordinates are local to each symbol.
const two = [
    [0, -40],
    [0, 40],
  ],
  one = [[0, 0]];
const definitions = [
  ['positive', 'ขั้วบวก DC', 'แหล่งจ่าย', 'source', '+'],
  ['negative', 'ขั้วลบ DC', 'แหล่งจ่าย', 'source', '−'],
  ['l1', 'เฟส L1', 'แหล่งจ่าย', 'source', 'L1'],
  ['l2', 'เฟส L2', 'แหล่งจ่าย', 'source', 'L2'],
  ['l3', 'เฟส L3', 'แหล่งจ่าย', 'source', 'L3'],
  ['neutral', 'นิวทรัล N', 'แหล่งจ่าย', 'source', 'N'],
  ['earth', 'สายดิน PE', 'แหล่งจ่าย', 'earth', 'PE'],
  ['switch', 'สวิตช์เปิด–ปิด', 'สวิตช์', 'switch', 'S'],
  ['buttonNO', 'ปุ่มกด NO', 'สวิตช์', 'button', 'S'],
  ['buttonNC', 'ปุ่มกด NC', 'สวิตช์', 'buttonNC', 'S'],
  ['estop', 'หยุดฉุกเฉิน NC', 'สวิตช์', 'estop', 'S'],
  ['changeover', 'สวิตช์เปลี่ยนทาง', 'สวิตช์', 'changeover', 'S'],
  ['switch2', 'สวิตช์ 2 ขั้ว', 'สวิตช์', 'multi', 'S', 2],
  ['switch3', 'สวิตช์ 3 ขั้ว', 'สวิตช์', 'multi', 'S', 3],
  ['switch4', 'สวิตช์ 4 ขั้ว', 'สวิตช์', 'multi', 'S', 4],
  ['limit', 'ลิมิตสวิตช์ NO', 'เซนเซอร์', 'sensor', 'SQ'],
  ['limitNC', 'ลิมิตสวิตช์ NC', 'เซนเซอร์', 'sensorNC', 'SQ'],
  ['level', 'สวิตช์ระดับ', 'เซนเซอร์', 'sensor', 'SL'],
  ['pressure', 'สวิตช์แรงดัน', 'เซนเซอร์', 'sensor', 'SP'],
  ['temperature', 'สวิตช์อุณหภูมิ', 'เซนเซอร์', 'sensor', 'ST'],
  ['flow', 'สวิตช์อัตราการไหล', 'เซนเซอร์', 'sensor', 'SF'],
  ['coil', 'คอยล์รีเลย์', 'รีเลย์', 'coil', 'K'],
  ['contactor', 'คอยล์คอนแทคเตอร์', 'รีเลย์', 'coil', 'KM'],
  ['no', 'หน้าสัมผัส NO', 'รีเลย์', 'no', 'K'],
  ['nc', 'หน้าสัมผัส NC', 'รีเลย์', 'nc', 'K'],
  ['contact2', 'หน้าสัมผัส NO 2 ขั้ว', 'รีเลย์', 'contactMulti', 'KM', 2],
  ['contact3', 'หน้าสัมผัส NO 3 ขั้ว', 'รีเลย์', 'contactMulti', 'KM', 3],
  ['contact4', 'หน้าสัมผัส NO 4 ขั้ว', 'รีเลย์', 'contactMulti', 'KM', 4],
  ['relayChangeover', 'หน้าสัมผัสเปลี่ยนทาง', 'รีเลย์', 'relayChangeover', 'K'],
  ['latchSet', 'รีเลย์จำค่า SET', 'รีเลย์', 'coil', 'KL'],
  ['latchReset', 'รีเลย์จำค่า RESET', 'รีเลย์', 'coil', 'KL'],
  ['ton', 'ไทเมอร์หน่วงเปิด TON', 'ไทเมอร์', 'timer', 'KT'],
  ['toff', 'ไทเมอร์หน่วงปิด TOF', 'ไทเมอร์', 'timer', 'KT'],
  ['pulse', 'ไทเมอร์พัลส์ TP', 'ไทเมอร์', 'timer', 'KT'],
  ['flasher', 'รีเลย์กระพริบ', 'ไทเมอร์', 'timer', 'KT'],
  ['counter', 'เคาน์เตอร์นับพัลส์', 'ไทเมอร์', 'counter', 'C'],
  ['lamp', 'หลอดไฟแสดงสถานะ', 'โหลด', 'lamp', 'H'],
  ['blinkLamp', 'หลอดไฟกระพริบ', 'โหลด', 'lamp', 'H'],
  ['buzzer', 'ออดแสดงสถานะ', 'โหลด', 'buzzer', 'BZ'],
  ['motor', 'มอเตอร์ 1 เฟส / DC', 'โหลด', 'motor', 'M'],
  ['motor3', 'มอเตอร์ 3 เฟส', 'โหลด', 'motor3', 'M'],
  ['solenoid', 'โซลินอยด์วาล์ว', 'โหลด', 'solenoid', 'Y'],
  ['breaker', 'เซอร์กิตเบรกเกอร์', 'ป้องกัน', 'breaker', 'Q'],
  ['breaker2', 'เบรกเกอร์ 2 ขั้ว', 'ป้องกัน', 'breaker', 'Q', 2],
  ['breaker3', 'เบรกเกอร์ 3 ขั้ว', 'ป้องกัน', 'breaker', 'Q', 3],
  ['fuse', 'ฟิวส์', 'ป้องกัน', 'fuse', 'F'],
  ['overload', 'โอเวอร์โหลด NC', 'ป้องกัน', 'overload', 'FR'],
  ['diode', 'ไดโอด', 'ป้องกัน', 'diode', 'D'],
  ['junction', 'จุดต่อสาย', 'เครื่องมือ', 'junction', 'X'],
  ['text', 'ข้อความ', 'เครื่องมือ', 'text', 'T'],
];
export const catalog = Object.fromEntries(
  definitions.map(([type, name, group, shape, prefix, poles = 1]) => [
    type,
    {
      type,
      name,
      group,
      shape,
      prefix,
      poles,
      terminals:
        shape === 'text'
          ? []
          : shape === 'source' || shape === 'earth' || shape === 'junction'
            ? one
            : shape === 'changeover' || shape === 'relayChangeover'
              ? [
                  [0, -40],
                  [-24, 40],
                  [24, 40],
                ]
              : shape === 'motor3'
                ? [
                    [-24, -40],
                    [0, -40],
                    [24, -40],
                  ]
                : poles > 1
                  ? Array.from({ length: poles * 2 }, (_, i) => [
                      ((i % poles) - (poles - 1) / 2) * 28,
                      i < poles ? -40 : 40,
                    ])
                  : two,
    },
  ]),
);
// Original variants use the same tested electrical behavior where appropriate.
const variants = [
  ['switchNC', 'สวิตช์ NC', 'buttonNC', 'switch', 'สวิตช์', 1],
  ['buttonChangeover', 'ปุ่มกดเปลี่ยนทาง', 'changeover', 'changeover', 'สวิตช์', 1],
  ['switchMixed', 'สวิตช์ NO + NC', 'mixed', 'mixed', 'สวิตช์', 2],
  ['buttonMixed', 'ปุ่มกด NO + NC', 'mixed', 'mixed', 'สวิตช์', 2],
  ['crossover', 'สวิตช์ครอสโอเวอร์', 'crossover', 'crossover', 'สวิตช์', 2],
  ['buttonCrossover', 'ปุ่มกดครอสโอเวอร์', 'crossover', 'crossover', 'สวิตช์', 2],
  ['nc2', 'หน้าสัมผัส NC 2 ขั้ว', 'nc', 'contactMulti', 'รีเลย์', 2],
  ['nc3', 'หน้าสัมผัส NC 3 ขั้ว', 'nc', 'contactMulti', 'รีเลย์', 3],
  ['nc4', 'หน้าสัมผัส NC 4 ขั้ว', 'nc', 'contactMulti', 'รีเลย์', 4],
  ['contactMixed', 'หน้าสัมผัส NO + NC', 'relayMixed', 'mixed', 'รีเลย์', 2],
  ['noOn', 'หน้าสัมผัส NO หน่วงเปิด', 'no', 'no', 'ไทเมอร์', 1],
  ['ncOn', 'หน้าสัมผัส NC หน่วงเปิด', 'nc', 'nc', 'ไทเมอร์', 1],
  ['noOff', 'หน้าสัมผัส NO หน่วงปิด', 'no', 'no', 'ไทเมอร์', 1],
  ['ncOff', 'หน้าสัมผัส NC หน่วงปิด', 'nc', 'nc', 'ไทเมอร์', 1],
  ['changeoverOn', 'เปลี่ยนทางหน่วงเปิด', 'relayChangeover', 'relayChangeover', 'ไทเมอร์', 1],
  ['changeoverOff', 'เปลี่ยนทางหน่วงปิด', 'relayChangeover', 'relayChangeover', 'ไทเมอร์', 1],
  ['levelNC', 'สวิตช์ระดับ NC', 'limitNC', 'sensorNC', 'เซนเซอร์', 1],
  ['pressureNC', 'สวิตช์แรงดัน NC', 'limitNC', 'sensorNC', 'เซนเซอร์', 1],
  ['temperatureNC', 'สวิตช์อุณหภูมิ NC', 'limitNC', 'sensorNC', 'เซนเซอร์', 1],
  ['flowNC', 'สวิตช์อัตราการไหล NC', 'limitNC', 'sensorNC', 'เซนเซอร์', 1],
  ['fuse2', 'ฟิวส์ 2 ขั้ว', 'fuse', 'fuse', 'ป้องกัน', 2],
  ['fuse3', 'ฟิวส์ 3 ขั้ว', 'fuse', 'fuse', 'ป้องกัน', 3],
  ['fuse4', 'ฟิวส์ 4 ขั้ว', 'fuse', 'fuse', 'ป้องกัน', 4],
  ['fuseSwitch', 'ฟิวส์สวิตช์ 1 ขั้ว', 'breaker', 'fuseSwitch', 'ป้องกัน', 1],
  ['fuseSwitch2', 'ฟิวส์สวิตช์ 2 ขั้ว', 'breaker', 'fuseSwitch', 'ป้องกัน', 2],
  ['fuseSwitch3', 'ฟิวส์สวิตช์ 3 ขั้ว', 'breaker', 'fuseSwitch', 'ป้องกัน', 3],
  ['fuseSwitch4', 'ฟิวส์สวิตช์ 4 ขั้ว', 'breaker', 'fuseSwitch', 'ป้องกัน', 4],
  ['breaker4', 'เบรกเกอร์ 4 ขั้ว', 'breaker', 'breaker', 'ป้องกัน', 4],
  ['motorBreaker', 'มอเตอร์เบรกเกอร์ 1 ขั้ว', 'breaker', 'breaker', 'ป้องกัน', 1],
  ['motorBreaker2', 'มอเตอร์เบรกเกอร์ 2 ขั้ว', 'breaker', 'breaker', 'ป้องกัน', 2],
  ['motorBreaker3', 'มอเตอร์เบรกเกอร์ 3 ขั้ว', 'breaker', 'breaker', 'ป้องกัน', 3],
  ['motorBreaker4', 'มอเตอร์เบรกเกอร์ 4 ขั้ว', 'breaker', 'breaker', 'ป้องกัน', 4],
  ['overload2', 'โอเวอร์โหลด 2 ขั้ว', 'overload', 'overload', 'ป้องกัน', 2],
  ['overload3', 'โอเวอร์โหลด 3 ขั้ว', 'overload', 'overload', 'ป้องกัน', 3],
  ['motorDC', 'มอเตอร์ DC', 'motor', 'motor', 'โหลด', 1],
  ['tontoff', 'ไทเมอร์หน่วงเปิดและปิด', 'tontoff', 'timer', 'ไทเมอร์', 1],
  ['toggleRelay', 'รีเลย์สลับจำค่า', 'toggleRelay', 'coil', 'รีเลย์', 1],
];
for (const [type, name, behavior, shape, group, poles] of variants) {
  const base = catalog[behavior] || catalog.coil;
  catalog[type] = {
    ...base,
    type,
    name,
    group,
    shape,
    behavior,
    poles,
    terminals:
      poles > 1
        ? Array.from({ length: poles * 2 }, (_, i) => [
            ((i % poles) - (poles - 1) / 2) * 28,
            i < poles ? -40 : 40,
          ])
        : base.terminals,
  };
}
catalog.battery = {
  type: 'battery',
  name: 'แบตเตอรี่ DC',
  group: 'แหล่งจ่าย',
  shape: 'battery',
  prefix: 'G',
  poles: 1,
  terminals: two,
};
catalog.generator = {
  type: 'generator',
  name: 'แหล่งจ่าย 3 เฟส + N',
  group: 'แหล่งจ่าย',
  shape: 'generator',
  prefix: 'G',
  poles: 1,
  terminals: [
    [-42, 40],
    [-14, 40],
    [14, 40],
    [42, 40],
  ],
};
catalog.wireJunction = {
  type: 'wireJunction',
  name: 'จุดจั๊มสาย',
  group: 'Others',
  shape: 'junction',
  prefix: 'J',
  poles: 1,
  terminals: [[0, 0]],
  width: 12,
  height: 12,
};
catalog.overloadChangeover = {
  type: 'overloadChangeover',
  name: 'Overload Changeover Contact 11–12–14',
  englishName: 'Overload changeover contact manual trip',
  group: 'Protections',
  shape: 'overloadChangeover',
  behavior: 'changeover',
  prefix: 'F',
  poles: 1,
  terminals: [
    [20, -40],
    [-20, 40],
    [60, 40],
  ],
  nodeLabels: ['11', '12', '14'],
  width: 180,
  height: 120,
  listed: true,
  refName: 'overloadChangeover',
};
catalog.motorSCL4 = {
  type: 'motorSCL4',
  name: 'Single-Phase Motor 4 Terminals · SCL(F)',
  englishName: 'Single-phase motor 4 terminals SCL',
  group: 'Motors',
  shape: 'motorSCL4',
  prefix: 'M',
  poles: 2,
  terminals: [
    [-60, -40],
    [60, -40],
    [-60, 40],
    [60, 40],
  ],
  nodeLabels: ['U1', 'U2', 'Z1', 'Z2'],
  width: 150,
  height: 140,
  listed: true,
  refName: 'meathSCL4',
  sourceDocument: 'MEATH-M-0620-M · หัวข้อ 4.1–4.2 หน้า 4, 6',
};
export const kind = (c) => catalog[c.type].behavior || c.type;
const refGroups = {
  sources: 'Sources',
  others: 'Others',
  coils: 'Coils',
  auxiliaries: 'Auxiliaries',
  switches: 'Switches',
  loads: 'Loads',
  contactors: 'Contactors',
  protections: 'Protections',
  motors: 'Motors',
};
const refPrefixes = {
  sources: 'G',
  switches: 'S',
  coils: 'K',
  timerCoils: 'KT',
  coilsSolenoid: 'Y',
  contacts: 'K',
  contactors: 'KM',
  motors: 'M',
  loads: 'H',
  fuses: 'F',
  breakers: 'Q',
  junctions: 'X',
  arrows: 'X',
  powerSupply: 'PS',
  generators: 'G',
  devices: 'FR',
  none: 'T',
  diodes: 'D',
};
function behaviorFor(name, r) {
  const t = r.info.type,
    tm = r.info.timerType;
  if (t === 'coil')
    return (
      {
        delayOn: 'ton',
        delayOff: 'toff',
        delayOnOff: 'tontoff',
        flash: 'flasher',
        flasher: 'flasher',
        latch: 'toggleRelay',
        phase: 'phase',
      }[tm] || (name === 'coilLatch' ? 'toggleRelay' : 'coil')
    );
  if (t === 'motorDc') return 'motor';
  if (t === 'motor3ph')
    return r.info.motorType === 'singleMotor'
      ? 'motor'
      : r.info.motorType === 'starDelta'
        ? 'motorStar'
        : r.info.motorType === 'dahlander'
          ? 'motorDahlander'
          : r.info.motorType === 'twoSpeeds'
            ? 'motorTwoSpeeds'
            : 'motor3';
  if (t === 'load') return name === 'lampBlink' ? 'blinkLamp' : name === 'lamp' ? 'lamp' : 'buzzer';
  return t;
}
for (const [name, r] of Object.entries(referenceSymbols)) {
  const type = 'sim_' + name,
    nodes = r.nodes[0]?.nodes || [],
    behavior = behaviorFor(name, r);
  catalog[type] = {
    type,
    name: r.info.name,
    englishName: r.info.name,
    group: refGroups[r.info.category] || 'อื่น ๆ',
    shape: 'reference',
    prefix: refPrefixes[r.info.tagType] || 'K',
    poles: Math.max(1, Math.floor(nodes.length / 2)),
    terminals: nodes.map((n) => [(Number(n.dx) * 2) / 3, (Number(n.dy) * 2) / 3]),
    nodeLabels: nodes.map((n) => n.tag),
    nodeIds: nodes.map((n) => n.id),
    reference: r,
    refName: name,
    behavior,
    width: (Number(r.info.width || 120) * 2) / 3,
    height: (Number(r.info.height || 120) * 2) / 3,
    listed: true,
  };
  if (name.startsWith('roller'))
    for (let i = 1; i < r.frames.length; i++) {
      const vt = type + '_v' + i;
      catalog[vt] = {
        ...catalog[type],
        type: vt,
        name:
          ['ลูกกลิ้ง', 'ลิมิตสวิตช์', 'สวิตช์แรงดัน', 'สวิตช์ระดับ', 'สวิตช์การไหล', 'สวิตช์อุณหภูมิ'][i] +
          ' · ' +
          name.replace('roller', ''),
        variant: i,
        group: 'Switches',
        listed: false,
      };
    }
}
// Append the case terminal so saved winding connections retain their port indices.
for (const motor of Object.values(catalog).filter((d) => d.listed && d.group === 'Motors')) {
  const portX = Math.ceil(motor.width / 40) * 20;
  motor.terminals.push([portX, 0]);
  motor.nodeLabels.push('PE');
}
const classroomLoads = [
  ['waterPump', 'ปั๊มน้ำ', 'Water pump', 'AC', 'P', 'สูบน้ำ', 'M-12 8V-8H4L14 0 4 8ZM-4 -5V5L4 0Z'],
  [
    'ventFan',
    'พัดลมระบายอากาศ',
    'Ventilation fan',
    'AC',
    'M',
    'ระบายอากาศ',
    'M0 0Q-18 -2 -9 -12Q-2 -16 0 0Q11 -15 15 -3Q15 5 0 0Q4 17 -8 12Q-16 8 0 0Z',
  ],
  [
    'beltConveyor',
    'สายพานลำเลียง',
    'Belt conveyor',
    'AC',
    'M',
    'ลำเลียง',
    'M-13 3H13Q19 3 19 8T13 13H-13Q-19 13 -19 8T-13 3ZM-8 2V-9H3V2',
  ],
  [
    'tankMixer',
    'เครื่องกวนถังผสม',
    'Tank agitator mixer',
    'AC',
    'M',
    'กำลังกวน',
    'M-14 -7V12H14V-7M0 -14V6M-9 3L8 9M-8 9L9 3',
  ],
  [
    'compressorLoad',
    'เครื่องอัดอากาศ',
    'Air compressor',
    'AC',
    'M',
    'อัดอากาศ',
    'M-13 0H13Q18 0 18 6T13 12H-13Q-18 12 -18 6T-13 0ZM-8 0V-8H3V0M3 -6H11V0',
  ],
  [
    'heatElement',
    'ฮีตเตอร์ถังน้ำ',
    'Tank immersion heater',
    'AC',
    'E',
    'ให้ความร้อน',
    'M-16 10H-12V-7Q-12 -13 -8 -13T-4 -7V6Q-4 12 0 12T4 6V-7Q4 -13 8 -13T12 -7V10H16',
  ],
  [
    'ovenLoad',
    'เตาอบไฟฟ้า',
    'Electric oven',
    'AC',
    'E',
    'ให้ความร้อน',
    'M-16 -12H16V13H-16ZM-11 -6H11M-9 6Q-6 -1 -3 6T3 6T9 6',
  ],
  [
    'coolantPump',
    'ปั๊มน้ำหล่อเย็น',
    'DC coolant pump',
    'DC',
    'P',
    'หมุนเวียนน้ำ',
    'M-15 9V-7H-3L7 1 -3 9ZM8 -2Q8 2 12 2T16 -2M8 5Q8 9 12 9T16 5',
  ],
  [
    'inletValve',
    'วาล์วน้ำเข้า',
    'DC inlet solenoid valve',
    'DC',
    'Y',
    'เปิดวาล์ว',
    'M-16 -3L16 11V-3L-16 11ZM0 4V-6M-6 -13H6V-6H-6Z',
  ],
  [
    'liftMagnet',
    'แม่เหล็กไฟฟ้ายกชิ้นงาน',
    'DC lifting electromagnet',
    'DC',
    'Y',
    'ดูดชิ้นงาน',
    'M-12 8V-5A12 12 0 0 1 12 -5V8H5V-5A5 5 0 0 0 -5 -5V8ZM-14 13H14',
  ],
  [
    'workLight',
    'ไฟส่องชิ้นงาน',
    'DC LED work light',
    'DC',
    'H',
    'ส่องสว่าง',
    'M-12 -8L4 -12 8 1 -8 5ZM-4 5V12H6M9 -9L15 -12M12 -4H18M11 1L17 4',
  ],
  [
    'warningBeacon',
    'ไฟเตือนสีเหลือง',
    'DC amber warning beacon',
    'DC',
    'H',
    'ไฟเตือนติด',
    'M-13 10H13V13H-13ZM-10 10V0A10 10 0 0 1 10 0V10M0 -12V-16M-13 -7L-17 -10M13 -7L17 -10',
  ],
];
for (const [type, title, englishName, supply, prefix, activeText, pictogram] of classroomLoads) {
  const ac = supply === 'AC';
  catalog[type] = {
    type,
    refName: type,
    name: title + ' · ' + supply,
    englishName,
    group: 'Loads',
    shape: 'applicationLoad',
    prefix,
    supply,
    activeText,
    pictogram,
    listed: true,
    poles: 1,
    width: 120,
    height: 100,
    terminals: ac
      ? [
          [-20, -40],
          [20, -40],
          [60, 0],
        ]
      : [
          [-20, -40],
          [20, -40],
        ],
    nodeLabels: ac ? ['L', 'N', 'PE'] : ['+', '−'],
  };
}
for (const baseType of [
  'waterPump',
  'coolantPump',
  'ventFan',
  'beltConveyor',
  'tankMixer',
  'compressorLoad',
]) {
  const base = catalog[baseType],
    type = baseType + '3ph';
  catalog[type] = {
    ...base,
    type,
    refName: type,
    name: base.name.split(' · ')[0] + ' · 3 เฟส',
    englishName: 'Three-phase ' + base.englishName.replace(/^DC /, ''),
    supply: '3~',
    poles: 3,
    width: catalog.sim_motor3ph.width,
    height: catalog.sim_motor3ph.height,
    terminals: catalog.sim_motor3ph.terminals.map((point) => [...point]),
    nodeLabels: ['U', 'V', 'W', 'PE'],
  };
}
catalog.ventFan.name = 'AC Ventilation Fan';
catalog.splitButtonPair = {
  ...catalog.sim_buttonNONC,
  type: 'splitButtonPair',
  refName: 'splitButtonPair',
  shape: 'splitButtonPair',
  reference: null,
  group: 'Switches',
  name: 'ปุ่มกด NO + NC · แยกตำแหน่ง',
  englishName: 'Split push button NO NC linked contacts',
};
for (const poles of [6, 12]) {
  const type = 'terminalBlock' + poles;
  const xs = Array.from({ length: poles }, (_, i) => (2 * i - poles + 1) * 20);
  const name = 'เทอร์มินอลบล็อก ' + poles + ' ช่อง';
  catalog[type] = {
    type,
    name,
    englishName: 'Terminal Block ' + poles + ' Way',
    refName: type,
    group: 'Others',
    shape: 'terminalBlock',
    prefix: 'X',
    poles,
    listed: true,
    width: poles * 40 + 12, // room for the number beside the last line
    height: 90,
    terminals: [...xs.map((x) => [x, -40]), ...xs.map((x) => [x, 40])],
    nodeLabels: ['บน', 'ล่าง'].flatMap((side) => xs.map((_, i) => i + 1 + ' ' + side)),
    note: 'ขั้วบนและล่างของช่องหมายเลขเดียวกันต่อถึงกัน แต่ละช่องแยกจากช่องข้างเคียง',
  };
}
Object.assign(catalog, buildingCatalog, equipment, commercialCatalog);
for (const type of ['ledLampAC', 'emergencyLamp']) catalog[type].group = 'Loads';
catalog.controlTransformer.group = 'Sources';
for (const type of ['panelVoltmeter', 'panelAmmeter', 'currentTransformer', 'voltSelector'])
  catalog[type].group = 'Others';
Object.assign(catalog.counter, {
  listed: true,
  refName: 'counter',
  group: 'Coils',
  nodeLabels: ['IN', 'COM'],
  width: 80,
  height: 100,
});
for (const d of Object.values(catalog))
  if (
    d.group === 'Protections' ||
    [
      'sim_sourceL1',
      'sim_sourceN',
      'sim_sourcePE',
      'sim_sourceGnd',
      'sim_junctionPE',
      'ventFan',
      'sim_buttonNO',
      'sim_ring',
      'sim_buzzer',
    ].includes(d.type)
  )
    d.building = true;
// Library categories follow the path of power: supply, protection, control, sensing, loads, then building work and tools.
export const categoryOrder = [
  'Sources',
  'Circuit Protection',
  'Motor Protection',
  'Switches & Pushbuttons',
  'Contactors',
  'Coils, Relays & Timers',
  'Contacts',
  'Sensors',
  'Motors',
  'Lamps & Signals',
  'Machine Loads',
  'Metering',
  'Building Wiring',
  'Wiring & Annotation',
];
const resourceOrder = {
  Auxiliaries: [
    'contactNODelayOn',
    'contactNCDelayOn',
    'contactNONCDelayOn',
    'contactCONDelayOn',
    'contactNODelayOff',
    'contactNCDelayOff',
    'contactNONCDelayOff',
    'contactCONDelayOff',
    'contactNO',
    'contactNC',
    'contactNONC',
    'contactCON',
  ],
  Switches: [
    'buttonNO',
    'buttonNC',
    'buttonNONC',
    'buttonCON',
    'buttonCrossover',
    'switchNO',
    'switchNC',
    'switchNONC',
    'switchCON',
    'switchCrossover',
    'switch3p0',
    'switch3p',
    'emergencyNO',
    'emergencyNC',
    'emergencyNONC',
    'emergencyCON',
    'rollerNO',
    'rollerNC',
    'rollerNONC',
    'rollerCON',
  ],
  Sources: [
    'sourceNegative',
    'sourcePlus',
    'sourceGnd',
    'sourceN',
    'sourceL1',
    'sourceL2',
    'sourceL3',
    'sourcePE',
    'sourceL1L2L3',
    'sourceL1L2L3N',
    'powerSupply',
    'powerSupply2',
    'battery',
    'generator3ph',
  ],
  Others: [
    'diode',
    'junction2p',
    'junction2p90',
    'junction3p',
    'junction4p',
    'junctionPE',
    'arrowDestination',
    'arrowSource',
    'text',
  ],
  Coils: [
    'coilSolenoid',
    'coil',
    'coilLatch',
    'coilDelayOn',
    'coilDelayOff',
    'coilDelayOnOff',
    'coilFlasher',
  ],
  Motors: [
    'motor1ph',
    'motor3ph',
    'motorStarDelta',
    'motorTwoSpeeds',
    'motorDhalander',
    'motorDC',
    'meathSCL4',
  ],
};
export const listedCatalog = () =>
  Object.values(catalog)
    .filter((d) => d.listed)
    .sort(
      (a, b) =>
        categoryOrder.indexOf(a.group) - categoryOrder.indexOf(b.group) ||
        (a.sourceGroup === b.sourceGroup && resourceOrder[a.sourceGroup]
          ? resourceOrder[a.sourceGroup].indexOf(a.refName) -
            resourceOrder[b.sourceGroup].indexOf(b.refName)
          : 0) ||
        (a.variant || 0) - (b.variant || 0),
    );
export const groups = ['All', ...categoryOrder];

export const interactive = new Set([
  'switch',
  'buttonNO',
  'buttonNC',
  'estop',
  'changeover',
  'switch2',
  'switch3',
  'switch4',
  'limit',
  'limitNC',
  'level',
  'pressure',
  'temperature',
  'flow',
  'breaker',
  'breaker2',
  'breaker3',
  'fuse',
  'overload',
]);
export const coilTypes = new Set([
  'coil',
  'contactor',
  'ton',
  'toff',
  'pulse',
  'flasher',
  'counter',
  'latchSet',
  'latchReset',
]);
coilTypes.add('tontoff');
coilTypes.add('toggleRelay');
for (const d of Object.values(catalog))
  if (d.behavior && (interactive.has(d.behavior) || ['mixed', 'crossover'].includes(d.behavior)))
    interactive.add(d.type);
for (const d of Object.values(catalog))
  if (d.reference) {
    if (['switch', 'button', 'generator'].includes(d.reference.info.type)) interactive.add(d.type);
    if (['coil', 'ton', 'toff', 'tontoff', 'flasher', 'toggleRelay', 'phase'].includes(d.behavior))
      coilTypes.add(d.type);
  }
for (const t of [
  'voltSelector',
  'timeSwitch',
  'pirSwitch',
  'e3z',
  'boosterStation',
  'beamSensor',
  'inductiveSensor',
  'oneWaySwitch',
  'twoWaySwitch',
  'photoSwitch',
  'dimmerSwitch',
  'consumerUnit',
  'consumerUnit6',
  'twoGangSwitch',
  'intermediateSwitch',
])
  interactive.add(t);
export function terminals(c) {
  const r = ((c.rotation || 0) * Math.PI) / 180;
  return catalog[c.type].terminals.map(([x, y], i) => ({
    key: c.id + ':' + i,
    x: c.x + x * Math.cos(r) - y * Math.sin(r),
    y: c.y + x * Math.sin(r) + y * Math.cos(r),
    i,
  }));
}
export function component(type, x, y, existing = []) {
  const d = catalog[type];
  let n = 1;
  const used = new Set(existing.map((c) => c.tag));
  while (used.has(d.prefix + n)) n++;
  return {
    id: crypto.randomUUID(),
    type,
    x,
    y,
    rotation: 0,
    tag: d.shape === 'source' ? d.prefix : d.prefix + n,
    label: kind({ type }) === 'text' ? 'ข้อความ' : d.name,
    delay: 3,
    preset: 3,
    color: '#e7a72f',
    initial:
      type === 'consumerUnit6'
        ? 127
        : type === 'sim_switch3p0'
          ? 1 // I-0-II starts at 0, so that nothing runs by itself
          : d.reference
            ? false
            : ['breaker', 'breaker2', 'breaker3', 'overload', 'fuse', 'estop'].includes(
                d.behavior || type,
              ),
    fontSize: 18,
    variant: d.reference?.info.type === 'relayContact' ? -1 : d.variant || 0,
  };
}
const legacyMap = {
  positive: 'sourcePlus',
  negative: 'sourceNegative',
  l1: 'sourceL1',
  l2: 'sourceL2',
  l3: 'sourceL3',
  neutral: 'sourceN',
  earth: 'sourcePE',
  switch: 'switchNO',
  switchNC: 'switchNC',
  buttonNO: 'buttonNO',
  buttonNC: 'buttonNC',
  estop: 'emergencyNC',
  changeover: 'switchCON',
  switch2: 'isolator2p',
  switch3: 'isolator3p',
  switch4: 'isolator4p',
  coil: 'coil',
  contactor: 'coil',
  no: 'contactNO',
  nc: 'contactNC',
  contact2: 'contactor2p',
  contact3: 'contactor3p',
  contact4: 'contactor4p',
  nc2: 'contactorNC2p',
  nc3: 'contactorNC3p',
  nc4: 'contactorNC4p',
  relayChangeover: 'contactCON',
  contactMixed: 'contactNONC',
  switchMixed: 'switchNONC',
  buttonMixed: 'buttonNONC',
  buttonChangeover: 'buttonCON',
  crossover: 'switchCrossover',
  buttonCrossover: 'buttonCrossover',
  ton: 'coilDelayOn',
  toff: 'coilDelayOff',
  tontoff: 'coilDelayOnOff',
  toggleRelay: 'coilLatch',
  flasher: 'coilFlasher',
  lamp: 'lamp',
  blinkLamp: 'lampBlink',
  motor: 'motor1ph',
  motorDC: 'motorDC',
  motor3: 'motor3ph',
  buzzer: 'buzzer',
  solenoid: 'coilSolenoid',
  breaker: 'breaker1p',
  breaker2: 'breaker2p',
  breaker3: 'breaker3p',
  breaker4: 'breaker4p',
  fuse: 'fuse1p',
  fuse2: 'fuse2p',
  fuse3: 'fuse3p',
  fuse4: 'fuse4p',
  overload: 'overload1p',
  overload2: 'overload2p',
  overload3: 'overload3p',
  diode: 'diode',
  junction: 'junction4p',
  text: 'text',
  battery: 'battery',
  generator: 'sourceL1L2L3N',
  limit: 'rollerNO',
  limitNC: 'rollerNC',
  noOn: 'contactNODelayOn',
  noOff: 'contactNODelayOff',
  ncOn: 'contactNCDelayOn',
  ncOff: 'contactNCDelayOff',
  changeoverOn: 'contactCONDelayOn',
  changeoverOff: 'contactCONDelayOff',
  fuseSwitch: 'fuseSwitch1p',
  fuseSwitch2: 'fuseSwitch2p',
  fuseSwitch3: 'fuseSwitch3p',
  fuseSwitch4: 'fuseSwitch4p',
  motorBreaker: 'motorBreaker1p',
  motorBreaker2: 'motorBreaker2p',
  motorBreaker3: 'motorBreaker3p',
  motorBreaker4: 'motorBreaker4p',
};
export function upgradeDocument(doc) {
  const remaps = new Map();
  for (const c of doc.components) {
    const name = legacyMap[c.type];
    if (!name) continue;
    const old = catalog[c.type],
      type = 'sim_' + name,
      d = catalog[type],
      positions = old.terminals;
    if (old.shape === 'source' && positions.length === 1) {
      const neighbors = doc.wires
        .filter((w) => w.from.startsWith(c.id + ':') || w.to.startsWith(c.id + ':'))
        .map((w) =>
          doc.components.find(
            (x) => x.id === (w.from.startsWith(c.id + ':') ? w.to : w.from).split(':')[0],
          ),
        )
        .filter(Boolean);
      if (neighbors.length && neighbors.reduce((sum, n) => sum + n.y, 0) / neighbors.length > c.y)
        c.rotation = 180;
    }
    let map = positions.map(([x, y], i) => {
      if (old.poles > 1 && positions.length === old.poles * 2)
        return i < old.poles ? 2 * i : 2 * (i - old.poles) + 1;
      return i;
    });
    if (c.type === 'junction') map = [0];
    if (c.type === 'generator') map = [0, 1, 2, 3];
    if (
      ['estop', 'overload', 'overload2', 'overload3', 'fuse', 'fuse2', 'fuse3', 'fuse4'].includes(
        c.type,
      )
    )
      c.initial = !c.initial;
    remaps.set(c.id, map);
    c.type = type;
    c.variant = d.reference?.info.type === 'relayContact' ? -1 : 0;
    if (kind(c) === 'source' && d.nodeLabels.length === 1) c.tag = d.nodeLabels[0];
  }
  for (const w of doc.wires)
    for (const p of ['from', 'to']) {
      const [id, i] = w[p].split(':');
      if (remaps.has(id)) w[p] = id + ':' + (remaps.get(id)[Number(i)] ?? Number(i));
    }
  return doc;
}

// Library names are English for every listed part; the Thai name stays searchable as thaiName.
const englishNames = {
  terminalBlock6: 'Terminal Block 6-Way',
  terminalBlock12: 'Terminal Block 12-Way',
  fluke101: 'Digital Multimeter Fluke 101 · Voltage',
  counter: 'Pulse Counter',
  splitButtonPair: 'Push Button NO + NC · Split Positions',
  waterPump: 'Water Pump · AC',
  beltConveyor: 'Belt Conveyor · AC',
  tankMixer: 'Tank Agitator · AC',
  compressorLoad: 'Air Compressor · AC',
  heatElement: 'Tank Immersion Heater · AC',
  ovenLoad: 'Electric Oven · AC',
  coolantPump: 'Coolant Pump · DC',
  inletValve: 'Inlet Solenoid Valve · DC',
  liftMagnet: 'Lifting Electromagnet · DC',
  workLight: 'LED Work Light · DC',
  warningBeacon: 'Amber Warning Beacon · DC',
  waterPump3ph: 'Water Pump · 3-Phase',
  coolantPump3ph: 'Coolant Pump · 3-Phase',
  ventFan3ph: 'Ventilation Fan · 3-Phase',
  beltConveyor3ph: 'Belt Conveyor · 3-Phase',
  tankMixer3ph: 'Tank Agitator · 3-Phase',
  compressorLoad3ph: 'Air Compressor · 3-Phase',
  chainHoist: 'Electric Chain Hoist · 3-Phase',
  airDamper: 'Air Damper Actuator · DC',
  rollingDoor: 'Rolling Door Motor · 3-Phase',
  stackLight: '3-Color Stack Light · DC',
  beamSensor: 'Through-Beam Sensor · Contacts',
  inductiveSensor: 'Inductive Proximity Sensor · Contacts',
  levelSensor: 'Float Level Switch · Contacts',
  flowSensor: 'Flow Switch',
  thermalSensor: 'Thermostat · Contacts',
  pressureSensor: 'Low-Pressure Switch',
  boosterStation: 'Twin-Pump Pressure Booster Set',
  e3z: 'Photoelectric Sensor OMRON E3Z-T81 2M',
  rm17: 'Phase Monitoring Relay Schneider RM17TG20',
};
for (const [type, name] of Object.entries(englishNames))
  if (catalog[type] && catalog[type].name !== name) {
    catalog[type].thaiName = catalog[type].name;
    catalog[type].name = name;
  }

// Overload relay auxiliary contact 95–96: the NC contact that follows an overload relay with the same tag.
{
  const base = catalog.sim_contactNC,
    reference = structuredClone(base.reference);
  // The drawing with the thermal release beside the contact (EN 60617-07-09-03).
  reference.nodes = [{ ...reference.nodes.at(-1), id: '0' }];
  reference.frames = [{ ...reference.frames.at(-1), id: '0' }];
  reference.nodes[0].nodes.forEach((n, i) => (n.tag = ['95', '96'][i]));
  catalog.overloadNC = {
    ...base,
    type: 'overloadNC',
    name: 'Overload Contact NC 95–96',
    englishName: 'Overload relay auxiliary contact NC 95-96',
    thaiName: 'หน้าสัมผัสโอเวอร์โหลด',
    group: 'Protections',
    prefix: 'F',
    nodeLabels: ['95', '96'],
    reference,
    listed: true,
  };
}
// Same-named variants get a distinguishing suffix.
const distinct = {
  sim_sourceGnd: 'Protection Earth · Ground Symbol',
  sim_sourcePE: 'Protection Earth · PE Label',
  sim_powerSupply: 'Power Supply · LV/HV Input',
  sim_powerSupply2: 'Power Supply · L/N Input',
};
for (const kind of ['NO', 'NC', 'NONC', 'CON']) {
  const label = kind === 'NONC' ? 'NCNO' : kind;
  distinct['sim_switch' + kind] = 'Selector Switch ' + label;
  distinct['sim_emergency' + kind] = 'Emergency Stop ' + label;
  distinct['sim_roller' + kind] = 'Limit Switch · Roller ' + label;
}
distinct.sim_switchCrossover = 'Selector Switch Crossover';
for (const d of Object.values(catalog))
  if (d.listed && /^Switch 3 Positions/.test(d.name)) distinct[d.type] = 'Selector ' + d.name;
for (const [type, name] of Object.entries(distinct)) if (catalog[type]) catalog[type].name = name;
// Regroup the library (the original category is kept in sourceGroup for ordering inside a category).
const meters = new Set([
  'panelVoltmeter',
  'panelAmmeter',
  'currentTransformer',
  'voltSelector',
  'fluke101',
]);
for (const d of Object.values(catalog)) {
  const g = d.group;
  d.sourceGroup = g;
  if (g === 'Protections')
    d.group = /overload|motorBreaker|phaseFailure|rm17/i.test(d.type)
      ? 'Motor Protection'
      : 'Circuit Protection';
  else if (g === 'Loads')
    d.group = /lamp|light|buzzer|ring|siren|beacon/i.test(d.type)
      ? 'Lamps & Signals'
      : 'Machine Loads';
  else if (g === 'Others') d.group = meters.has(d.type) ? 'Metering' : 'Wiring & Annotation';
  else if (g === 'Switches') d.group = 'Switches & Pushbuttons';
  else if (g === 'Coils') d.group = 'Coils, Relays & Timers';
  else if (g === 'Auxiliaries') d.group = 'Contacts';
}
