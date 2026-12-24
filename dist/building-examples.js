export const buildingExamples = [
  ['homeOneWay', 'B1', 'One-way lighting', 'สวิตช์ทางเดียวคุมหลอด 1 ดวง'],
  ['homeTwoWay', 'B2', 'Two-way lighting', 'คุมหลอดจาก 2 จุดด้วยสวิตช์สองทาง'],
  ['homeSocket', 'B3', 'Socket outlet + PE', 'เต้ารับ 2P+E ต่อ L, N และสายดิน PE'],
  ['homePhoto', 'B4', 'Photo switch', 'สวิตช์แสงแดดเปิดไฟตอนกลางคืน'],
  ['homeFluorescent', 'B5', 'Fluorescent lamp', 'หลอด 4 ขั้วกับบัลลาสต์และสตาร์ตเตอร์'],
  ['homeBoard', 'B6', 'House distribution', 'ตู้ไฟบ้านแยกวงจรแสงสว่างและเต้ารับ'],
  ['homeDimmer', 'B7', 'Dimmer + incandescent', 'ดิมเมอร์หรี่หลอดไส้ OFF / DIM / FULL'],
];
export function buildingExample(kind, builder) {
  const entry = buildingExamples.find((e) => e[0] === kind);
  if (!entry) return null;
  const { d, add, wire } = builder(entry[2]);
  d.sourceExample = { title: entry[2], lesson: entry[3] };
  add('text', 400, 20, null, { label: entry[2], fontSize: 14, color: '#536579' });
  const source = (type, x, y, tag) => add(type, x, y, tag, { rotation: 180 });
  const l = source('sim_sourceL1', 120, 120, 'L1'),
    n = source('sim_sourceN', 120, 600, 'N');
  if (kind === 'homeFluorescent') {
    const sw = add('oneWaySwitch', 240, 220, 'S1'),
      bal = add('magneticBallast', 400, 180, 'B1'),
      tube = add('fluorescentTube', 560, 340, 'H1'),
      st = add('glowStarter', 560, 480, 'ST1');
    wire(l, 0, sw, 0, [{ x: 240, y: 160 }]);
    wire(sw, 1, bal, 0, [
      { x: 300, y: 260 },
      { x: 300, y: 180 },
    ]);
    wire(bal, 1, tube, 0, [{ x: 480, y: 180 }]);
    wire(tube, 2, n, 0, [
      { x: 760, y: 320 },
      { x: 760, y: 640 },
      { x: 120, y: 640 },
    ]);
    wire(tube, 1, st, 0, [{ x: 480, y: 480 }]);
    wire(tube, 3, st, 1, [{ x: 640, y: 480 }]);
    add('text', 500, 560, null, {
      label: 'แตะ S1 → อุ่นไส้หลอด → ติดสว่าง · ระยะเวลาสาธิต',
      fontSize: 13,
    });
  } else if (kind === 'homeTwoWay') {
    const a = add('twoWaySwitch', 260, 260, 'S1'),
      b = add('twoWaySwitch', 520, 260, 'S2', { rotation: 180 }),
      h = add('incandescentLamp', 680, 460, 'H1');
    wire(l, 0, a, 0, [{ x: 260, y: 160 }]);
    wire(a, 1, b, 1, [
      { x: 240, y: 360 },
      { x: 540, y: 360 },
      { x: 540, y: 220 },
    ]);
    wire(a, 2, b, 2, [
      { x: 280, y: 400 },
      { x: 460, y: 400 },
      { x: 460, y: 180 },
      { x: 500, y: 180 },
    ]);
    wire(b, 0, h, 0, [{ x: 680, y: 340 }]);
    wire(h, 1, n, 0, [
      { x: 680, y: 640 },
      { x: 120, y: 640 },
    ]);
  } else if (kind === 'homePhoto') {
    const ps = add('photoSwitch', 360, 280, 'PS1'),
      h = add('incandescentLamp', 600, 440, 'H1');
    wire(l, 0, ps, 0, [{ x: 320, y: 160 }]);
    wire(n, 0, ps, 1, [
      { x: 180, y: 640 },
      { x: 180, y: 200 },
      { x: 400, y: 200 },
    ]);
    wire(ps, 2, h, 0, [{ x: 600, y: 340 }]);
    wire(h, 1, n, 0, [
      { x: 600, y: 640 },
      { x: 120, y: 640 },
    ]);
    add('text', 420, 540, null, { label: 'แตะ PS1 เพื่อสลับ DAY / NIGHT', fontSize: 14 });
  } else if (kind === 'homeSocket') {
    const pe = source('sim_sourcePE', 760, 120, 'PE'),
      q = add('sim_breaker1p', 280, 260, 'Q1', { initial: true }),
      x = add('socketOutlet', 520, 420, 'X1');
    wire(l, 0, q, 0, [{ x: 280, y: 160 }]);
    wire(q, 1, x, 0, [{ x: 480, y: 320 }]);
    wire(n, 0, x, 1, [{ x: 520, y: 640 }]);
    wire(pe, 0, x, 2, [
      { x: 760, y: 240 },
      { x: 560, y: 240 },
    ]);
  } else if (kind === 'homeBoard') {
    const pe = source('sim_sourcePE', 900, 120, 'PE'),
      meter = add('energyMeter', 300, 100, 'EM1'),
      cu = add('consumerUnit', 540, 220, 'CU1', { initial: true }),
      nb = add('neutralBar', 440, 600, 'NB1'),
      eb = add('earthBar', 820, 600, 'EB1'),
      q1 = add('sim_breaker1p', 380, 360, 'Q1', { initial: true }),
      q2 = add('sim_breaker1p', 740, 360, 'Q2', { initial: true }),
      sw = add('oneWaySwitch', 380, 460, 'S1'),
      lamp = add('incandescentLamp', 560, 480, 'H1'),
      socket = add('socketOutlet', 800, 460, 'X1');
    wire(l, 0, meter, 0, [{ x: 240, y: 160 }]);
    wire(n, 0, meter, 2, [
      { x: 120, y: 680 },
      { x: 160, y: 680 },
      { x: 160, y: 200 },
      { x: 320, y: 200 },
    ]);
    wire(meter, 1, cu, 0, [
      { x: 280, y: 200 },
      { x: 500, y: 200 },
    ]);
    wire(meter, 3, cu, 1, [
      { x: 360, y: 180 },
      { x: 580, y: 180 },
    ]);
    wire(cu, 2, q1, 0, [{ x: 380, y: 300 }]);
    wire(cu, 2, q2, 0, [{ x: 740, y: 300 }]);
    wire(cu, 3, nb, 0, [
      { x: 660, y: 280 },
      { x: 660, y: 680 },
      { x: 380, y: 680 },
    ]);
    wire(pe, 0, cu, 4, [{ x: 900, y: 220 }]);
    wire(cu, 5, eb, 0, [
      { x: 960, y: 260 },
      { x: 960, y: 660 },
      { x: 760, y: 660 },
    ]);
    wire(q1, 1, sw, 0);
    wire(sw, 1, lamp, 0, [
      { x: 460, y: 520 },
      { x: 460, y: 420 },
      { x: 560, y: 420 },
    ]);
    wire(lamp, 1, nb, 1, [
      { x: 560, y: 560 },
      { x: 420, y: 560 },
    ]);
    wire(q2, 1, socket, 0);
    wire(socket, 1, nb, 2, [
      { x: 800, y: 400 },
      { x: 700, y: 400 },
      { x: 700, y: 700 },
      { x: 460, y: 700 },
    ]);
    wire(socket, 2, eb, 1, [
      { x: 840, y: 400 },
      { x: 920, y: 400 },
      { x: 920, y: 700 },
      { x: 800, y: 700 },
    ]);
    wire(cu, 1, cu, 4); // N–PE bond at the supply side of the main switch (TN-C-S)
  } else {
    const sw = add(kind === 'homeDimmer' ? 'dimmerSwitch' : 'oneWaySwitch', 340, 260, 'S1'),
      h = add('incandescentLamp', 340, 460, 'H1');
    wire(l, 0, sw, 0, [{ x: 340, y: 160 }]);
    wire(sw, 1, h, 0);
    wire(h, 1, n, 0, [
      { x: 340, y: 640 },
      { x: 120, y: 640 },
    ]);
  }
  return d;
}
