// Further teaching circuits: two-place control, sequence start, run-on timer, a metered
// 3-phase board, and building circuits for the newer devices. Coordinates are final
// (these examples are not passed through the tidy-layout step).

export const moreBuildingExamples = [
  ['homeIntermediate', 'B8', 'Three-point lighting', 'คุมหลอดจาก 3 จุดด้วยสวิตช์สองทางและสวิตช์กลาง'],
  ['homeTimer', 'B9', 'Time switch + PIR', 'ไทม์สวิตช์คุมไฟป้าย · PIR คุมไฟทางเดิน'],
  ['homeSPD', 'B10', 'RCD, SPD and earth rod', 'เมน → RCCB → MCB → เต้ารับ · SPD และหลักดิน'],
];
export const moreNumberedExamples = [
  ['twoStation', '09', 'Start / Stop · 2 stations', 'ควบคุมมอเตอร์จาก 2 จุด · STOP อนุกรม START ขนาน'],
  ['sequence', '10', 'Sequence start', 'M2 เริ่มได้หลัง M1 ทำงานเท่านั้น'],
  ['offDelay', '11', 'Off-delay run-on fan', 'ไทเมอร์หน่วงปิด · พัดลมเดินต่อหลังปิดเครื่อง'],
  ['panelMeter', '12', 'Metered 3-phase board', 'วัดโวลต์ด้วยสวิตช์เลือก · CT กับแอมมิเตอร์ · หม้อแปลงควบคุม'],
];
export const moreExampleKinds = new Set(
  [...moreBuildingExamples, ...moreNumberedExamples].map(([k]) => k),
);

export function moreExample(kind, builder) {
  if (!moreExampleKinds.has(kind)) return null;
  const { add, wire: raw, d } = builder(kind);
  const wire = (a, i, b, j, pts = []) =>
    raw(
      a,
      i,
      b,
      j,
      pts.map(([x, y]) => ({ x, y })),
    );
  const top = (type, x, tag) => add(type, x, 100, tag, { rotation: 180 });
  const title = (x, label) => add('text', x, 40, null, { label, color: '#536579', fontSize: 16 });

  if (kind === 'twoStation') {
    const l = top('sim_sourceL1', 160, 'L1'),
      n = add('sim_sourceN', 160, 760, 'N');
    const s0 = add('sim_buttonNC', 160, 220, 'S0'),
      s3 = add('sim_buttonNC', 160, 340, 'S3'),
      s1 = add('sim_buttonNO', 160, 460, 'S1'),
      s2 = add('sim_buttonNO', 320, 460, 'S2'),
      hold = add('sim_contactNO', 480, 460, 'KM1'),
      coil = add('sim_coil', 160, 620, 'KM1'),
      h = add('sim_lamp', 320, 620, 'H1');
    wire(l, 0, s0, 0);
    wire(s0, 1, s3, 0);
    wire(s3, 1, s1, 0);
    wire(s1, 1, coil, 0);
    wire(coil, 1, n, 0);
    wire(s3, 1, s2, 0, [
      [160, 400],
      [320, 400],
    ]);
    wire(s2, 1, coil, 0, [
      [320, 540],
      [160, 540],
    ]);
    wire(s3, 1, hold, 0, [
      [160, 400],
      [480, 400],
    ]);
    wire(hold, 1, coil, 0, [
      [480, 540],
      [160, 540],
    ]);
    wire(s2, 1, h, 0);
    wire(h, 1, n, 0, [
      [320, 700],
      [160, 700],
    ]);
    title(340, 'START / STOP 2 จุด · S0, S3 = STOP · S1, S2 = START');
  }
  if (kind === 'sequence') {
    const l = top('sim_sourceL1', 160, 'L1'),
      n = add('sim_sourceN', 160, 760, 'N');
    const s0 = add('sim_buttonNC', 160, 220, 'S0'),
      s1 = add('sim_buttonNO', 160, 340, 'S1'),
      h1 = add('sim_contactNO', 300, 340, 'KM1'),
      k1 = add('sim_coil', 160, 600, 'KM1'),
      l1 = add('sim_lamp', 300, 600, 'H1');
    const s2 = add('sim_buttonNO', 480, 340, 'S2'),
      h2 = add('sim_contactNO', 620, 340, 'KM2'),
      perm = add('sim_contactNO', 480, 480, 'KM1'),
      k2 = add('sim_coil', 480, 600, 'KM2'),
      l2 = add('sim_lamp', 620, 600, 'H2');
    wire(l, 0, s0, 0);
    wire(s0, 1, s1, 0);
    wire(s1, 1, k1, 0);
    wire(k1, 1, n, 0);
    wire(s0, 1, h1, 0, [
      [160, 280],
      [300, 280],
    ]);
    wire(h1, 1, k1, 0, [
      [300, 420],
      [160, 420],
    ]);
    wire(h1, 1, l1, 0);
    wire(l1, 1, n, 0, [
      [300, 700],
      [160, 700],
    ]);
    wire(s0, 1, s2, 0, [
      [160, 280],
      [480, 280],
    ]);
    wire(s2, 1, perm, 0);
    wire(s0, 1, h2, 0, [
      [160, 280],
      [620, 280],
    ]);
    wire(h2, 1, perm, 0, [
      [620, 420],
      [480, 420],
    ]);
    wire(perm, 1, k2, 0);
    wire(k2, 1, n, 0, [
      [480, 700],
      [160, 700],
    ]);
    wire(perm, 1, l2, 0, [
      [480, 540],
      [620, 540],
    ]);
    wire(l2, 1, n, 0, [
      [620, 700],
      [160, 700],
    ]);
    title(400, 'SEQUENCE · KM1 ต้องทำงานก่อน KM2 จึงเริ่มได้');
  }
  if (kind === 'offDelay') {
    const l = top('sim_sourceL1', 160, 'L1'),
      n = add('sim_sourceN', 160, 720, 'N'),
      pe = add('sim_sourcePE', 600, 440, 'PE', { rotation: 270 });
    const s = add('sim_switchNO', 160, 220, 'S1'),
      kt = add('sim_coilDelayOff', 160, 400, 'KT1', { delay: 5 }),
      h = add('sim_lamp', 300, 400, 'H1'),
      c = add('sim_contactNODelayOff', 440, 220, 'KT1'),
      m = add('sim_motor1ph', 460, 440, 'M1', { color: '#fff541' });
    wire(l, 0, s, 0);
    wire(s, 1, kt, 0);
    wire(kt, 1, n, 0);
    wire(s, 1, h, 0, [
      [160, 300],
      [300, 300],
    ]);
    wire(h, 1, n, 0, [
      [300, 620],
      [160, 620],
    ]);
    wire(l, 0, c, 0, [
      [160, 160],
      [440, 160],
    ]);
    wire(c, 1, m, 0);
    wire(m, 1, n, 0, [
      [480, 340],
      [640, 340],
      [640, 660],
      [160, 660],
    ]);
    wire(pe, 0, m, 2);
    title(400, 'OFF-DELAY · ปิด S1 แล้วพัดลม M1 เดินต่ออีก 5 วินาที');
  }
  if (kind === 'panelMeter') {
    const g = add('sim_sourceL1L2L3N', 400, 100, 'G1', { rotation: 180 });
    const vs = add('voltSelector', 300, 340, 'S1'),
      vm = add('panelVoltmeter', 300, 520, 'P1');
    wire(g, 1, vs, 0, [
      [380, 180],
      [240, 180],
    ]);
    wire(g, 2, vs, 1, [
      [420, 200],
      [280, 200],
    ]);
    wire(g, 3, vs, 2, [
      [460, 220],
      [320, 220],
    ]);
    wire(g, 0, vs, 3, [
      [340, 240],
      [360, 240],
    ]);
    wire(vs, 4, vm, 0);
    wire(vs, 5, vm, 1);
    const ct = add('currentTransformer', 600, 340, 'T2'),
      am = add('panelAmmeter', 740, 480, 'P2'),
      m = add('sim_motor3ph', 600, 640, 'M1', { color: '#fff541' }),
      pe = add('sim_sourcePE', 740, 640, 'PE', { rotation: 270 });
    wire(g, 2, ct, 0, [
      [420, 200],
      [600, 200],
    ]);
    wire(ct, 1, m, 1);
    // one step left of the current transformer, so its name T2 has room
    wire(g, 1, m, 0, [
      [380, 180],
      [540, 180],
      [540, 560],
      [560, 560],
    ]);
    wire(g, 3, m, 2, [
      [460, 220],
      [880, 220],
      [880, 560],
      [640, 560],
    ]);
    wire(pe, 0, m, 3);
    wire(ct, 2, am, 0, [[720, 320]]);
    wire(ct, 3, am, 1, [[760, 360]]);
    const tr = add('controlTransformer', 1040, 320, 'T1'),
      h = add('sim_lamp', 1040, 520, 'H1');
    wire(g, 1, tr, 0, [
      [380, 180],
      [1010, 180],
    ]);
    wire(g, 2, tr, 1, [
      [420, 200],
      [1070, 200],
    ]);
    wire(tr, 2, h, 0, [
      [1010, 440],
      [1040, 440],
    ]);
    wire(h, 1, tr, 3, [
      [1040, 600],
      [1120, 600],
      [1120, 420],
      [1070, 420],
    ]);
    title(620, 'ตู้ 3 เฟสพร้อมมิเตอร์ · แตะ S1 เพื่อเลือกคู่สายที่วัด');
  }
  if (kind === 'homeIntermediate') {
    const l = top('sim_sourceL1', 160, 'L'),
      n = add('sim_sourceN', 640, 960, 'N');
    const s1 = add('twoWaySwitch', 160, 260, 'S1'),
      s2 = add('intermediateSwitch', 400, 440, 'S2'),
      s3 = add('twoWaySwitch', 640, 620, 'S3', { rotation: 180 }),
      h = add('incandescentLamp', 640, 780, 'H1');
    wire(l, 0, s1, 0);
    wire(s1, 1, s2, 0, [
      [140, 360],
      [380, 360],
    ]);
    wire(s1, 2, s2, 1, [
      [180, 340],
      [420, 340],
    ]);
    wire(s2, 2, s3, 2, [
      [380, 520],
      [620, 520],
    ]);
    wire(s2, 3, s3, 1, [
      [420, 500],
      [660, 500],
    ]);
    wire(s3, 0, h, 0);
    wire(h, 1, n, 0);
    title(400, 'THREE-POINT LIGHTING · สองทาง + สวิตช์กลาง + สองทาง');
  }
  if (kind === 'homeTimer') {
    const l = top('sim_sourceL1', 160, 'L'),
      n = top('sim_sourceN', 720, 'N');
    const kt = add('timeSwitch', 240, 300, 'KT1'),
      pir = add('pirSwitch', 560, 300, 'B1'),
      h1 = add('incandescentLamp', 240, 500, 'H1'),
      h2 = add('ledLampAC', 560, 500, 'H2');
    wire(l, 0, kt, 0, [
      [160, 200],
      [200, 200],
    ]);
    wire(l, 0, pir, 0, [
      [160, 200],
      [520, 200],
    ]);
    wire(n, 0, kt, 1, [
      [720, 220],
      [280, 220],
    ]);
    wire(n, 0, pir, 1, [
      [720, 220],
      [600, 220],
    ]);
    wire(kt, 2, h1, 0);
    wire(pir, 2, h2, 0);
    wire(h1, 1, n, 0, [
      [240, 600],
      [760, 600],
      [760, 180],
      [720, 180],
    ]);
    wire(h2, 1, n, 0, [
      [560, 600],
      [760, 600],
      [760, 180],
      [720, 180],
    ]);
    title(440, 'แตะ KT1 = ช่วงเวลาเปิด · แตะ B1 = มีคนเดินผ่าน');
  }
  if (kind === 'homeSPD') {
    const l = top('sim_sourceL1', 240, 'L'),
      n = top('sim_sourceN', 320, 'N');
    const q0 = add('consumerUnit', 280, 280, 'Q0', { initial: true }),
      rcd = add('sim_rccbBreaker2p', 300, 460, 'F1', { initial: true }),
      q1 = add('sim_breaker1p', 240, 600, 'Q1', { initial: true }),
      x = add('socketOutlet', 280, 780, 'X1');
    const spd = add('surgeProtector', 480, 480, 'F2'),
      rod = add('earthRod', 540, 300, 'E1');
    wire(l, 0, q0, 0);
    wire(n, 0, q0, 1);
    wire(q0, 2, rcd, 0, [
      [240, 380],
      [280, 380],
    ]);
    wire(q0, 3, rcd, 2);
    wire(rcd, 1, q1, 0, [
      [280, 540],
      [240, 540],
    ]);
    wire(q1, 1, x, 0);
    wire(rcd, 3, x, 1, [
      [320, 700],
      [280, 700],
    ]);
    wire(rod, 0, q0, 4, [
      [540, 240],
      [460, 240],
      [460, 280],
    ]);
    wire(q0, 5, x, 2, [
      [420, 320],
      [420, 720],
      [320, 720],
    ]);
    wire(q0, 2, spd, 0, [
      [240, 360],
      [460, 360],
    ]);
    wire(q0, 3, spd, 1, [
      [320, 400],
      [500, 400],
    ]);
    wire(spd, 2, q0, 5, [
      [480, 560],
      [420, 560],
      [420, 320],
    ]);
    // N–PE bond at the supply side of the main switch, before the RCCB (TN-C-S).
    wire(q0, 1, q0, 4, [
      [320, 200],
      [360, 200],
    ]);
    title(400, 'ตู้ไฟบ้าน · เมน → RCCB 30 mA → MCB → เต้ารับ · SPD ลง PE · หลักดิน');
  }
  return d;
}
