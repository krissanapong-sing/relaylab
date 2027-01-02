// Adds what the built-in teaching circuits were missing: power circuits for the motor
// examples, an overload contact in their control circuits, motor circuit breakers for
// the 3-phase plant examples, and contactors where a sensor used to switch a load directly.
// Runs on the finished (laid-out, upgraded) document, so all coordinates are final.
import { component, upgradeDocument } from './catalog.js?v=f8ea7801';

const P = (x, y) => ({ x, y });

function tools(doc) {
  const add = (type, x, y, tag, props = {}) => {
    const c = component(type, x, y, doc.components);
    if (tag) c.tag = tag;
    Object.assign(c, { rotation: 0 }, props);
    doc.components.push(c);
    return c;
  };
  const wire = (a, i, b, j, points = []) =>
    doc.wires.push({
      id: crypto.randomUUID(),
      from: a.id + ':' + i,
      to: b.id + ':' + j,
      points: points.map(([x, y]) => P(x, y)),
    });
  const byTag = (tag, type) =>
    doc.components.find((c) => c.tag === tag && (!type || c.type === type));
  const ends = (c, i) =>
    doc.wires.filter((w) => w.from === c.id + ':' + i || w.to === c.id + ':' + i);
  // Move everything at or below y (texts excepted) down by dy, bends included.
  const shift = (y, dy) => {
    for (const c of doc.components) if (c.type !== 'sim_text' && c.y >= y) c.y += dy;
    for (const w of doc.wires) for (const p of w.points) if (p.y >= y) p.y += dy;
  };
  // Re-point wire ends from one terminal to another.
  const retarget = (from, to) => {
    for (const w of doc.wires) for (const k of ['from', 'to']) if (w[k] === from) w[k] = to;
  };
  return { add, wire, byTag, ends, shift, retarget };
}

// The overload's NC contact 95–96 goes straight after the control supply L1.
function overloadInControl(doc, t, firstTag) {
  const l1 = t.byTag('L1', 'sim_sourceL1'),
    first = t.byTag(firstTag);
  t.shift(161, 120);
  const f = t.add('overloadNC', 160, 220, 'F2');
  const w = doc.wires.find((w) => w.from === l1.id + ':0' && w.to === first.id + ':0');
  w.to = f.id + ':0';
  w.points = [];
  t.wire(f, 1, first, 0);
}

// Supply, motor circuit breaker, contactor and overload drawn as a column at x.
function feeder(t, x, { mainTag = 'KM1' } = {}) {
  const g = t.add('sim_sourceL1L2L3', x, 100, 'G1', { rotation: 180 });
  const q = t.add('sim_motorBreaker3p', x, 300, 'Q1', { initial: true });
  for (let i = 0; i < 3; i++) t.wire(g, i, q, 2 * i);
  return { g, q, mainTag };
}

const upgrades = {
  hold(doc, t) {
    overloadInControl(doc, t, 'S0');
    const x = 900,
      { q } = feeder(t, x);
    const km = t.add('sim_contactor3p', x, 480, 'KM1'),
      f = t.add('sim_overload3p', x, 620, 'F2'),
      m = t.add('sim_motor3ph', x, 800, 'M1', { color: '#fff541' }),
      pe = t.add('sim_sourcePE', 1060, 800, 'PE', { rotation: 270 });
    for (let i = 0; i < 3; i++) {
      t.wire(q, 2 * i + 1, km, 2 * i);
      t.wire(km, 2 * i + 1, f, 2 * i);
      t.wire(f, 2 * i + 1, m, i);
    }
    t.wire(pe, 0, m, 3);
    t.add('text', x, 30, null, { label: 'วงจรกำลัง · DOL', color: '#536579', fontSize: 16 });
  },
  reverse(doc, t) {
    overloadInControl(doc, t, 'S0');
    const x = 900,
      { q } = feeder(t, x);
    const k1 = t.add('sim_contactor3p', x, 520, 'KM1'),
      k2 = t.add('sim_contactor3p', 1100, 520, 'KM2'),
      f = t.add('sim_overload3p', x, 680, 'F2'),
      m = t.add('sim_motor3ph', x, 840, 'M1', { color: '#fff541' }),
      pe = t.add('sim_sourcePE', 1060, 840, 'PE', { rotation: 270 });
    for (let i = 0; i < 3; i++) {
      t.wire(q, 2 * i + 1, k1, 2 * i);
      t.wire(k1, 2 * i + 1, f, 2 * i);
      t.wire(f, 2 * i + 1, m, i);
    }
    // KM2 takes the same three phases but swaps L1 and L3 on its way to the overload.
    t.wire(q, 1, k2, 0, [
      [860, 400],
      [1060, 400],
    ]);
    t.wire(q, 3, k2, 2, [
      [900, 420],
      [1100, 420],
    ]);
    t.wire(q, 5, k2, 4, [
      [940, 440],
      [1140, 440],
    ]);
    t.wire(k2, 1, f, 4, [
      [1060, 600],
      [940, 600],
    ]);
    t.wire(k2, 3, f, 2, [
      [1100, 620],
      [900, 620],
    ]);
    t.wire(k2, 5, f, 0, [
      [1140, 580],
      [860, 580],
    ]);
    t.wire(pe, 0, m, 3);
    t.add('text', 1000, 30, null, {
      label: 'วงจรกำลัง · KM2 สลับ L1 กับ L3',
      color: '#536579',
      fontSize: 16,
    });
  },
  star(doc, t) {
    overloadInControl(doc, t, 'S1');
    // Two-wire switch becomes STOP (NC) + START (NO) with a KM1 holding contact.
    const old = t.byTag('S1', 'sim_switchNO');
    const stop = t.add('sim_buttonNC', old.x, old.y, 'S0');
    t.retarget(old.id + ':0', stop.id + ':0');
    const outs = t.ends(old, 1).map((w) => w);
    doc.components.splice(doc.components.indexOf(old), 1);
    t.shift(old.y + 60, 120);
    const start = t.add('sim_buttonNO', 160, old.y + 120, 'S1'),
      hold = t.add('sim_contactNO', 300, old.y + 120, 'KM1');
    for (const w of outs)
      for (const k of ['from', 'to']) if (w[k] === old.id + ':1') w[k] = start.id + ':1';
    t.wire(stop, 1, start, 0);
    t.wire(stop, 1, hold, 0, [
      [160, old.y + 60],
      [300, old.y + 60],
    ]);
    t.wire(hold, 1, start, 1, [
      [300, old.y + 180],
      [160, old.y + 180],
    ]);
    // Electrical interlock: KM2 and KM3 together would short the three phases, so each coil
    // runs through the other one's NC contact.
    const coils = ['KM2', 'KM3'].map((tag) => t.byTag(tag, 'sim_coil')),
      feeds = coils.map((c) => t.ends(c, 0)[0]);
    t.shift(coils[0].y - 60, 120);
    coils.forEach((c, i) => {
      const nc = t.add('sim_contactNC', c.x, c.y - 120, coils[1 - i].tag),
        w = feeds[i],
        end = w.from === c.id + ':0' ? 'from' : 'to';
      w[end] = nc.id + ':0';
      w.points = [];
      t.wire(nc, 1, c, 0);
    });
    const x = 1120,
      { q } = feeder(t, x);
    const k1 = t.add('sim_contactor3p', x, 460, 'KM1'),
      f = t.add('sim_overload3p', x, 580, 'F2'),
      m = t.add('sim_motorStarDelta', x, 760, 'M1', { color: '#fff541' });
    const k3 = t.add('sim_contactor3p', x + 400, 760, 'KM3'),
      k2 = t.add('sim_contactor3p', x, 1060, 'KM2'),
      pe = t.add('sim_sourcePE', x + 140, 760, 'PE', { rotation: 270 });
    for (let i = 0; i < 3; i++) {
      t.wire(q, 2 * i + 1, k1, 2 * i);
      t.wire(k1, 2 * i + 1, f, 2 * i);
      t.wire(f, 2 * i + 1, m, i);
    }
    // Delta contactor KM3 (right of the motor) feeds W2 ← L1, U2 ← L2, V2 ← L3.
    t.wire(f, 1, k3, 0, [
      [x - 40, 640],
      [x + 360, 640],
    ]);
    t.wire(f, 3, k3, 2, [
      [x, 660],
      [x + 400, 660],
    ]);
    t.wire(f, 5, k3, 4, [
      [x + 40, 680],
      [x + 440, 680],
    ]);
    t.wire(k3, 1, m, 3, [
      [x + 360, 900],
      [x - 40, 900],
    ]);
    t.wire(k3, 3, m, 4, [
      [x + 400, 920],
      [x, 920],
    ]);
    t.wire(k3, 5, m, 5, [
      [x + 440, 940],
      [x + 40, 940],
    ]);
    // Star contactor KM2 (below the motor) joins W2, U2 and V2 into the star point.
    t.wire(m, 3, k2, 0);
    t.wire(m, 4, k2, 2);
    t.wire(m, 5, k2, 4);
    t.wire(k2, 1, k2, 3, [
      [x - 40, 1120],
      [x, 1120],
    ]);
    t.wire(k2, 3, k2, 5, [
      [x, 1120],
      [x + 40, 1120],
    ]);
    t.wire(pe, 0, m, 6);
    const title = doc.components.find((c) => c.type === 'sim_text');
    if (title) title.label = 'STAR → DELTA · START / STOP พร้อมวงจรกำลัง';
    t.add('text', x + 200, 30, null, {
      label: 'วงจรกำลัง · KM1 + KM2 = สตาร์ · KM1 + KM3 = เดลตา',
      color: '#536579',
      fontSize: 16,
    });
  },
};

// 3-phase plant examples: a motor circuit breaker between each supply and its contactors.
function breakerUnderSupplies(doc, t) {
  for (const g of doc.components.filter((c) => c.type === 'sim_sourceL1L2L3')) {
    const y0 = g.y + 40;
    g.y -= 240;
    const q = t.add(
      'sim_motorBreaker3p',
      g.x,
      y0 - 120,
      'Q' + (doc.components.filter((c) => c.type === 'sim_motorBreaker3p').length + 1),
      { initial: true },
    );
    for (let i = 0; i < 3; i++) {
      t.retarget(g.id + ':' + i, q.id + ':' + (2 * i + 1));
      t.wire(g, i, q, 2 * i);
    }
  }
}

// Sensor drives a contactor coil; the contactor's main contact switches the load.
function contactorForLoad(doc, t, sensorTag, loadTag) {
  const l1 = t.byTag('G1', 'sim_sourceL1'),
    n = t.byTag('G2', 'sim_sourceN'),
    s = t.byTag(sensorTag),
    load = t.byTag(loadTag);
  const w = doc.wires.find((w) => w.from === s.id + ':2' && w.to === load.id + ':0');
  const km = t.add('sim_contactor1p', 280, 380, 'KM1'),
    coil = t.add('sim_coil', 480, 380, 'KM1');
  w.to = coil.id + ':0';
  w.points = [P(200, 220), P(480, 220)];
  t.wire(l1, 0, km, 0, [
    [120, 180],
    [280, 180],
  ]);
  t.wire(km, 1, load, 0);
  t.wire(coil, 1, n, 0, [
    [480, 460],
    [320, 460],
  ]);
}

// Contacts of a timer relay are drawn with the delay mark and timer terminal numbers
// (55-56 NC, 67-68 NO), as on a real timer, instead of plain auxiliary contacts.
function timedContactSymbols(doc) {
  for (const coil of doc.components) {
    const timing =
      coil.type === 'sim_coilDelayOn'
        ? 'DelayOn'
        : coil.type === 'sim_coilDelayOff'
          ? 'DelayOff'
          : '';
    if (!timing) continue;
    for (const c of doc.components)
      if (c.tag === coil.tag && (c.type === 'sim_contactNO' || c.type === 'sim_contactNC'))
        c.type = c.type + timing;
  }
}
export function upgradeExample(kind, doc) {
  upgradeDocument(doc);
  const t = tools(doc);
  if (upgrades[kind]) upgrades[kind](doc, t);
  if (['labHoist', 'labDoor', 'labBooster'].includes(kind)) breakerUnderSupplies(doc, t);
  if (kind === 'labHeat') contactorForLoad(doc, t, 'B1', 'E1');
  if (kind === 'labTank') contactorForLoad(doc, t, 'B1', 'P1');
  timedContactSymbols(doc);
  return doc;
}
