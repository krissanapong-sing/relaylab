export const plantExamples = [
  [
    'labBoxes',
    'P1',
    'Five-Box Conveyor Counter',
    'นับกล่องด้วยลำแสง · พร็อกซิมิตีแยกชิ้นเหล็ก · ครบ 5 ชิ้นสายพานหยุด',
  ],
  ['labDamper', 'P2', 'AHU Damper and Fan', 'เปิดแดมเปอร์ก่อน แล้วจึงสั่งพัดลม · แตะสวิตช์เพื่อเริ่ม'],
  ['labHoist', 'P3', 'Chain Hoist Control', 'กดปุ่มค้างเพื่อยก/ลง · อินเตอร์ล็อกและลิมิตปลายทาง'],
  ['labDoor', 'P4', 'Rolling Door with Safety Beam', 'กดปุ่มค้างเพื่อเปิด/ปิด · เซนเซอร์นิรภัยตัดคำสั่งลง'],
  ['labBooster', 'P5', 'Duplex Booster Pump Control', 'ปั๊มหลักและปั๊มช่วย · แตะเกจเพื่อเปลี่ยนความต้องการน้ำ'],
  [
    'labTank',
    'P6',
    'Tank Level and Flow Control',
    'ลูกลอยสั่งปั๊มผ่านคอนแทคเตอร์ · เติมถึง 80% หยุด ลดถึง 25% เริ่มใหม่',
  ],
  [
    'labHeat',
    'P7',
    'Thermostatic Oven Control',
    'เทอร์โมสตัทสั่งฮีตเตอร์ผ่านคอนแทคเตอร์ · ตัดที่ 65 °C ต่อที่ 48 °C',
  ],
];

export function plantExample(kind, builder) {
  const entry = plantExamples.find((row) => row[0] === kind);
  if (!entry) return null;
  const { add, wire, d } = builder(entry[2]);
  const src = (type, x, y) => add('sim_source' + type, x, y);
  function supply(ac, x, y) {
    return [src(ac ? 'L1' : 'Plus', x, y), src(ac ? 'N' : 'Negative', x + 140, y)];
  }
  function controlled(pair, contact, i, j, load) {
    wire(pair[0], 0, contact, i);
    wire(contact, j, load, 0);
    wire(pair[1], 0, load, 1);
  }
  function phaseMotor(type, x, y, relay, tag) {
    const m = add(type, x, y, tag),
      three = src('L1L2L3', x, y - 320);
    const poles = add('sim_contactor3p', x, y - 160, relay);
    for (let i = 0; i < 3; i++) {
      wire(three, i, poles, i * 2);
      wire(poles, i * 2 + 1, m, i);
    }
    wire(src('PE', x + 140, y + 80), 0, m, type === 'chainHoist' || type === 'rollingDoor' ? 7 : 3);
    return m;
  }
  if (kind === 'labBoxes') {
    const dc = supply(false, 120, 100),
      ac = supply(true, 820, 100);
    const belt = add('beltConveyor', 820, 480, 'CV1'),
      photo = add('beamSensor', 180, 285, 'B1', { processTarget: belt.id });
    const counter = add('counter', 180, 520, 'C1', { preset: 5 });
    controlled(dc, photo, 0, 1, counter);
    controlled(ac, add('sim_contactNC', 820, 280, 'C1'), 0, 1, belt);
    wire(src('PE', 1040, 500), 0, belt, 2);
    const prox = add('inductiveSensor', 490, 285, 'B2', { processTarget: belt.id });
    controlled(dc, prox, 0, 1, add('liftMagnet', 490, 520, 'Y1'));
  } else if (kind === 'labDamper') {
    const dc = supply(false, 120, 100),
      ac = supply(true, 660, 100);
    const sw = add('sim_switchCON', 160, 265, 'S1'),
      damper = add('airDamper', 320, 490, 'Y1');
    wire(dc[0], 0, sw, 0);
    wire(sw, 1, damper, 1);
    wire(sw, 2, damper, 0);
    wire(dc[1], 0, damper, 2);
    const fan = add('ventFan', 730, 500, 'M1');
    controlled(ac, damper, 3, 4, fan);
    wire(src('PE', 890, 530), 0, fan, 2);
  } else if (kind === 'labBooster') {
    const p1 = phaseMotor('waterPump3ph', 260, 600, 'KM1', 'P1'),
      p2 = phaseMotor('waterPump3ph', 680, 600, 'KM2', 'P2');
    const ctl = add('boosterStation', 1130, 310, 'PS', {
      processTarget: p1.id,
      secondTarget: p2.id,
    });
    const dc = supply(false, 1000, 100);
    for (const [i, tag] of ['KM1', 'KM2'].entries())
      controlled(dc, ctl, 2 * i, 2 * i + 1, add('sim_coil', 1000 + i * 240, 590, tag));
    const pressure = add('pressureSensor', 1550, 310, 'B1', { processTarget: ctl.id });
    controlled(dc, pressure, 0, 1, add('warningBeacon', 1550, 590, 'H1'));
  } else if (kind === 'labTank' || kind === 'labHeat') {
    const tank = kind === 'labTank',
      ac = supply(true, 160, 100);
    const load = add(tank ? 'waterPump' : 'ovenLoad', 300, 530, tank ? 'P1' : 'E1');
    const regulator = add(tank ? 'levelSensor' : 'thermalSensor', 340, 300, 'B1', {
      processTarget: load.id,
    });
    controlled(ac, regulator, 0, 2, load);
    wire(src('PE', 510, 540), 0, load, 2);
    if (tank) {
      const flow = add('flowSensor', 740, 300, 'B2', { processTarget: load.id }),
        dc = supply(false, 680, 100);
      const tower = add('stackLight', 800, 540, 'H1');
      wire(dc[0], 0, flow, 0);
      wire(flow, 1, tower, 2);
      wire(flow, 2, tower, 1);
      wire(dc[1], 0, tower, 3);
    }
  } else {
    const door = kind === 'labDoor',
      load = add(door ? 'rollingDoor' : 'chainHoist', 470, 770, 'M1');
    const source = src('L1L2L3', 470, 150),
      dc = supply(false, 1080, 110);
    wire(src('PE', 740, 750), 0, load, 7);
    for (const [i, tag] of ['KU', 'KD'].entries()) {
      const x = 250 + i * 420,
        contactor = add('sim_contactor3p', x, 415, tag);
      for (const [j, k] of (i ? [1, 0, 2] : [0, 1, 2]).entries()) {
        wire(source, k, contactor, j * 2);
        wire(contactor, j * 2 + 1, load, j);
      }
      const col = 1000 + i * 300,
        button = add('sim_buttonNO', col, 300, i ? 'DOWN' : 'UP');
      const lock = add('sim_contactNC', col, 460, i ? 'KU' : 'KD'),
        coil = add('sim_coil', col, 820, tag);
      wire(dc[0], 0, button, 0);
      wire(button, 1, lock, 0);
      wire(dc[1], 0, coil, 1);
      if (i && door) {
        const beam = add('beamSensor', col, 630, 'B1');
        wire(lock, 1, beam, 0);
        wire(beam, 2, coil, 0);
      } else wire(lock, 1, coil, 0);
    }
    const tower = add('stackLight', 900, 1040, 'H1');
    wire(dc[1], 0, tower, 3);
    wire(dc[0], 0, load, 3);
    wire(load, 4, tower, 2);
    wire(dc[0], 0, load, 5);
    wire(load, 6, tower, 1); // yellow: red is kept for emergencies (IEC 60204-1)
  }
  return d;
}
