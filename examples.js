import { applyExampleLayout } from './example-layouts.js?v=fc40a5b3';
import { plantExample, plantExamples } from './plant-examples.js?v=d0be046c';
import { buildingExample, buildingExamples } from './building-examples.js?v=6b7cdebc';
import { component } from './catalog.js?v=860c7d7e';
import {
  moreExample,
  moreBuildingExamples,
  moreNumberedExamples,
  moreExampleKinds,
} from './more-examples.js?v=4d307f04';
import { upgradeExample } from './example-upgrades.js?v=1dba717c';
const create = (name) => ({
  format: 'relaylab',
  version: 1,
  name: 'วงจรตัวอย่าง · ' + name,
  sourceExample: { title: name },
  components: [],
  wires: [],
});
function builder(name) {
  const d = create(name);
  return {
    d,
    add(type, x, y, tag, props = {}) {
      const c = component(type, x, y, d.components);
      if (tag) c.tag = tag;
      Object.assign(c, props);
      d.components.push(c);
      return c;
    },
    wire(a, i, b, j, points = []) {
      d.wires.push({ id: crypto.randomUUID(), from: a.id + ':' + i, to: b.id + ':' + j, points });
    },
  };
}
function buildExample(kind = 'hold') {
  const plant = plantExample(kind, builder);
  if (plant) return plant;
  const building = buildingExample(kind, builder);
  if (building) return building;
  const more = moreExample(kind, builder);
  if (more) return more;
  if (kind === 'motorSCL4') {
    const { add, wire, d } = builder('มอเตอร์ 1 เฟส 4 ขั้ว SCL(F)');
    const l = add('sim_sourceL1', 120, 160, 'L1'),
      n = add('sim_sourceN', 120, 440, 'N'),
      m = add('motorSCL4', 440, 300, 'M1', { color: '#fff541' }),
      pe = add('sim_sourcePE', 760, 300, 'PE', { rotation: 270 });
    wire(pe, 0, m, 4);
    wire(l, 0, m, 0, [
      { x: 280, y: 160 },
      { x: 280, y: 260 },
    ]);
    wire(n, 0, m, 1, [
      { x: 620, y: 440 },
      { x: 620, y: 260 },
    ]);
    wire(m, 0, m, 2, [
      { x: 340, y: 260 },
      { x: 340, y: 340 },
    ]);
    wire(m, 1, m, 3, [
      { x: 540, y: 260 },
      { x: 540, y: 340 },
    ]);
    add('text', 380, 80, null, {
      label: 'SCL(F) · U1–Z1 / U2–Z2 = CCW (มองด้านเพลาขับ)',
      fontSize: 14,
    });
    add('text', 400, 520, null, { label: 'กลับทิศ: หยุด แล้วสลับเป็น U1–Z2 / U2–Z1', fontSize: 14 });
    return d;
  }
  if (kind === 'motorDC') {
    const { add, wire, d } = builder('มอเตอร์ DC · กลับทิศหมุน');
    const b = add('sim_battery', 160, 300, 'V1'),
      s = add('sim_switchCrossover', 400, 300, 'S1'),
      m = add('sim_motorDC', 700, 300, 'M1', { color: '#fff541' });
    wire(b, 0, s, 0, [{ x: 380, y: 220 }]);
    wire(b, 1, s, 2, [
      { x: 240, y: 380 },
      { x: 240, y: 180 },
      { x: 420, y: 180 },
    ]);
    wire(s, 1, m, 0, [
      { x: 600, y: 380 },
      { x: 600, y: 200 },
      { x: 700, y: 200 },
    ]);
    wire(s, 3, m, 1, [
      { x: 420, y: 440 },
      { x: 700, y: 440 },
    ]);
    add('text', 430, 70, null, { label: 'DC MOTOR · แตะ S1 เพื่อสลับขั้วและทิศหมุน', color: '#536579' });
    return d;
  }
  const b = builder(
    {
      hold: 'วงจร Start / Stop พร้อมค้างหน้าสัมผัส',
      timer: 'หน่วงเปิดหลอดไฟ 3 วินาที',
      reverse: 'วงจรกลับทางหมุนพร้อมอินเตอร์ล็อก',
      star: 'วงจรควบคุมสตาร์–เดลตา',
      basic: 'สวิตช์ควบคุมหลอดไฟ',
      counter: 'เคาน์เตอร์นับพัลส์',
    }[kind],
  );
  const { add, wire, d } = b;
  const l = add('l1', 160, 100, 'L1'),
    n = add('neutral', 160, 680, 'N');
  if (kind === 'basic') {
    const s = add('switch', 160, 240, 'S1'),
      h = add('lamp', 160, 440, 'H1');
    wire(l, 0, s, 0);
    wire(s, 1, h, 0);
    wire(h, 1, n, 0);
  }
  if (kind === 'hold') {
    const stop = add('buttonNC', 160, 220, 'S0'),
      start = add('buttonNO', 160, 360, 'S1'),
      coil = add('contactor', 160, 540, 'KM1'),
      hold = add('no', 360, 360, 'KM1'),
      lamp = add('lamp', 540, 540, 'H1'),
      aux = add('no', 540, 340, 'KM1');
    wire(l, 0, stop, 0);
    wire(stop, 1, start, 0);
    wire(start, 1, coil, 0);
    wire(coil, 1, n, 0);
    wire(stop, 1, hold, 0, [{ x: 360, y: 280 }]);
    wire(hold, 1, coil, 0, [{ x: 360, y: 460 }]);
    wire(l, 0, aux, 0, [{ x: 540, y: 100 }]);
    wire(aux, 1, lamp, 0);
    wire(lamp, 1, n, 0, [{ x: 540, y: 680 }]);
    add('text', 350, 45, null, { label: 'START / STOP · วงจรค้างหน้าสัมผัส', color: '#536579' });
  }
  if (kind === 'timer') {
    const s = add('switch', 160, 240, 'S1'),
      t = add('ton', 160, 460, 'KT1'),
      contact = add('no', 440, 240, 'KT1'),
      h = add('lamp', 440, 460, 'H1');
    wire(l, 0, s, 0);
    wire(s, 1, t, 0);
    wire(t, 1, n, 0);
    wire(l, 0, contact, 0, [{ x: 440, y: 100 }]);
    wire(contact, 1, h, 0);
    wire(h, 1, n, 0, [{ x: 440, y: 680 }]);
  }
  if (kind === 'counter') {
    const s = add('buttonNO', 160, 240, 'S1'),
      t = add('counter', 160, 460, 'C1'),
      contact = add('no', 440, 240, 'C1'),
      h = add('lamp', 440, 460, 'H1');
    wire(l, 0, s, 0);
    wire(s, 1, t, 0);
    wire(t, 1, n, 0);
    wire(l, 0, contact, 0, [{ x: 440, y: 100 }]);
    wire(contact, 1, h, 0);
    wire(h, 1, n, 0, [{ x: 440, y: 680 }]);
  }
  if (kind === 'reverse') {
    const stop = add('buttonNC', 160, 200, 'S0');
    wire(l, 0, stop, 0);
    for (let k = 0; k < 2; k++) {
      const x = 260 + k * 360,
        tag = 'KM' + (k + 1),
        other = 'KM' + (2 - k);
      const s = add('buttonNO', x, 320, 'S' + (k + 1)),
        interlock = add('nc', x, 440, other),
        c = add('contactor', x, 560, tag),
        h = add('no', x + 140, 320, tag);
      wire(stop, 1, s, 0, [{ x, y: 250 }]);
      wire(s, 1, interlock, 0);
      wire(interlock, 1, c, 0);
      wire(c, 1, n, 0, [{ x, y: 680 }]);
      wire(stop, 1, h, 0, [{ x: x + 140, y: 250 }]);
      wire(h, 1, interlock, 0, [{ x: x + 140, y: 390 }]);
    }
    add('text', 420, 40, null, { label: 'FORWARD / REVERSE · อินเตอร์ล็อกทางไฟฟ้า', color: '#536579' });
  }
  if (kind === 'star') {
    const s = add('switch', 160, 220, 'S1'),
      main = add('contactor', 160, 520, 'KM1'),
      timer = add('ton', 380, 520, 'KT1', { delay: 5 });
    wire(l, 0, s, 0);
    wire(s, 1, main, 0);
    wire(main, 1, n, 0);
    wire(s, 1, timer, 0, [{ x: 380, y: 290 }]);
    wire(timer, 1, n, 0, [{ x: 380, y: 680 }]);
    for (let k = 0; k < 2; k++) {
      const x = 600 + k * 220,
        a = add(k === 0 ? 'nc' : 'no', x, 360, 'KT1'),
        c = add('contactor', x, 520, k === 0 ? 'KM2' : 'KM3');
      wire(s, 1, a, 0, [{ x, y: 290 }]);
      wire(a, 1, c, 0);
      wire(c, 1, n, 0, [{ x, y: 680 }]);
    }
    add('text', 480, 45, null, {
      label: 'STAR → DELTA · วงจรควบคุมเชิงตรรกะ (ไม่รวมวงจรกำลัง)',
      color: '#536579',
    });
  }
  return d;
}
export const examples = [
  ...plantExamples,
  ...buildingExamples,
  ...moreBuildingExamples,
  ['motorSCL4', '08', 'Single-phase · 4 terminals', 'ต่อมอเตอร์ 1 เฟส 4 ขั้วตามคู่มือ · กลับทิศหมุน'],
  ['hold', '01', 'Start / Stop', 'วงจรค้างหน้าสัมผัส · วงจรกำลัง DOL พร้อมโอเวอร์โหลด'],
  ['timer', '02', 'On-delay timer', 'ไทเมอร์หน่วงเปิด · ครบเวลาหลอดจึงติด'],
  ['reverse', '03', 'Forward / Reverse', 'กลับทางหมุนมอเตอร์ 3 เฟส · อินเตอร์ล็อกและวงจรกำลังสลับเฟส'],
  ['star', '04', 'Star / Delta control', 'สตาร์ทสตาร์แล้วสลับเป็นเดลตา · วงจรกำลัง 3 คอนแทคเตอร์'],
  ['counter', '05', 'Pulse counter', 'นับพัลส์จากปุ่มกด · ครบค่าตั้งหลอดติด'],
  ['basic', '06', 'Simple lighting', 'วงจรพื้นฐาน สวิตช์คุมหลอด · เริ่มต้นที่นี่'],
  ['motorDC', '07', 'DC Motor · CW / CCW', 'กลับทิศมอเตอร์ DC ด้วยการสลับขั้ว'],
  ...moreNumberedExamples,
];

export function example(kind = 'hold') {
  const doc = buildExample(kind);
  const entry = examples.find(([key]) => key === kind);
  if (entry) {
    doc.name = entry[2];
    doc.sourceExample.title = entry[2];
    doc.sourceExample.kind = kind;
    if (!moreExampleKinds.has(kind)) applyExampleLayout(kind, doc);
    upgradeExample(kind, doc);
  }
  return doc;
}
