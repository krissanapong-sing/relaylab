import { test } from 'node:test';
import assert from 'node:assert/strict';
import { component } from '../dist/catalog.js';
import { initialRuntime, step, runStep } from '../dist/engine.js';
import { groupFaults } from '../dist/fault-display.js';

function sheet() {
  const doc = { format: 'relaylab', version: 1, name: 't', components: [], wires: [] };
  const add = (type, tag, options = {}) => {
    const c = Object.assign(component(type, 0, 0, doc.components), { tag, ...options });
    doc.components.push(c);
    return c;
  };
  const wire = (a, i, b, j) =>
    doc.wires.push({
      id: 'w' + doc.wires.length,
      from: a.id + ':' + i,
      to: b.id + ':' + j,
      points: [],
    });
  return { doc, add, wire };
}
// Main breaker Q1 feeds two branches, F1 with a lamp and F2 with a switch S2 that shorts L to N.
function twoBranches(branch = 'sim_breaker1p') {
  const s = sheet(),
    l = s.add('l1', 'L1'),
    n = s.add('neutral', 'N'),
    q1 = s.add('sim_breaker1p', 'Q1', { initial: true }),
    f1 = s.add('sim_breaker1p', 'F1', { initial: true }),
    f2 = s.add(branch, 'F2', { initial: branch !== 'sim_fuse1p' }),
    lamp = s.add('lamp', 'H1'),
    s2 = s.add('switch', 'S2');
  s.wire(l, 0, q1, 0);
  s.wire(q1, 1, f1, 0);
  s.wire(q1, 1, f2, 0);
  s.wire(f1, 1, lamp, 0);
  s.wire(lamp, 1, n, 0);
  s.wire(f2, 1, s2, 0);
  s.wire(s2, 1, n, 0);
  return { ...s, l, n, q1, f1, f2, lamp, s2 };
}

test('Only the breaker nearest the short trips and the other branch stays on', () => {
  const c = twoBranches();
  let rt = runStep(c.doc, initialRuntime(), 0);
  assert.equal(rt.powered[c.lamp.id], true);
  rt.manual[c.s2.id] = true;
  rt = runStep(c.doc, rt, 0);
  assert.deepEqual(rt.faults, []);
  assert.deepEqual(
    rt.trips.map((t) => t.trip),
    [c.f2.id],
  );
  assert.match(rt.trips[0].message, /^F2 ทริป: ลัดวงจร L1 ↔ N/);
  assert.equal(rt.manual[c.f2.id], 0);
  assert.equal(rt.powered[c.lamp.id], true, 'the healthy branch keeps its supply');
  assert.ok(groupFaults(rt.trips)[0].nodes.length > 1, 'the shorted terminals can be shown');
  // Switched on again onto the same short it trips again; with the short gone it holds.
  rt.manual[c.f2.id] = 1;
  rt = runStep(c.doc, rt, 0);
  assert.equal(rt.manual[c.f2.id], 0);
  assert.equal(rt.trips.length, 1);
  rt.manual[c.s2.id] = false;
  rt.manual[c.f2.id] = 1;
  rt = runStep(c.doc, rt, 0);
  assert.equal(rt.manual[c.f2.id], 1);
});

test('A fuse blows; a switch-disconnector does not clear a short, the breaker ahead of it does', () => {
  let c = twoBranches('sim_fuse1p');
  let rt = runStep(c.doc, { ...initialRuntime(), manual: { [c.s2.id]: true } }, 0);
  assert.match(rt.trips[0].message, /^F2 ขาด: .*เปลี่ยนฟิวส์/);
  c = twoBranches('sim_isolator1p');
  rt = runStep(c.doc, { ...initialRuntime(), manual: { [c.s2.id]: true } }, 0);
  assert.equal(rt.trips[0].trip, c.q1.id);
  assert.ok(!rt.powered[c.lamp.id]);
});

test('A short ahead of every breaker is still a fault that pauses the run', () => {
  const c = twoBranches();
  c.wire(c.l, 0, c.n, 0);
  const rt = runStep(c.doc, initialRuntime(), 0);
  assert.equal(rt.status, 'fault');
  assert.ok(!rt.trips?.length);
  assert.ok(rt.faults.some((f) => f.message.startsWith('ลัดวงจร: ')));
});

test('A phase-to-phase short in a motor circuit trips the motor breaker and drops the contactors', () => {
  const s = sheet(),
    src = s.add('sim_sourceL1L2L3', 'X1'),
    q = s.add('sim_motorBreaker3p', 'Q1', { initial: true }),
    k = s.add('switch', 'S9');
  for (let i = 0; i < 3; i++) s.wire(src, i, q, 2 * i);
  s.wire(q, 1, k, 0);
  s.wire(k, 1, q, 3);
  const rt = runStep(s.doc, { ...initialRuntime(), manual: { [k.id]: true } }, 0);
  assert.equal(rt.trips[0].trip, q.id);
  assert.match(rt.trips[0].message, /L1 ↔ L2/);
});

test('An RCD trip also opens the device and lets the rest of the circuit go on', () => {
  const s = sheet(),
    l = s.add('l1', 'L1'),
    n = s.add('neutral', 'N'),
    pe = s.add('sim_sourcePE', 'PE'),
    rcd = s.add('sim_rccbBreaker2p', 'Q2', { initial: true }),
    lamp = s.add('lamp', 'H1'),
    other = s.add('lamp', 'H2');
  s.wire(l, 0, rcd, 0);
  s.wire(n, 0, rcd, 2);
  s.wire(rcd, 1, lamp, 0);
  s.wire(lamp, 1, pe, 0);
  s.wire(l, 0, other, 0);
  s.wire(other, 1, n, 0);
  const first = step(s.doc, initialRuntime());
  assert.equal(first.faults.find((f) => f.trip)?.trip, rcd.id);
  let rt = runStep(s.doc, initialRuntime(), 0);
  rt = runStep(s.doc, rt, 0.5);
  assert.deepEqual(rt.faults, []);
  assert.equal(rt.time, 0.5, 'time goes on');
  assert.equal(rt.manual[rcd.id], 0);
  assert.ok(rt.powered[other.id] && !rt.powered[lamp.id]);
  assert.match(rt.trips[0].message, /รั่วลงดิน/);
});

test('In a six-way consumer unit only the branch of the short trips', () => {
  const s = sheet(),
    l = s.add('sim_sourceL1', 'L1'),
    n = s.add('sim_sourceN', 'N'),
    cu = s.add('consumerUnit6', 'CU1', { initial: 127 }),
    lamp = s.add('sim_lamp', 'H1');
  s.wire(l, 0, cu, 0);
  s.wire(n, 0, cu, 1);
  s.wire(cu, 3, lamp, 0);
  s.wire(lamp, 1, cu, 11);
  s.wire(cu, 4, cu, 12);
  const rt = runStep(s.doc, initialRuntime(), 0);
  assert.deepEqual(rt.faults, []);
  assert.match(rt.trips[0].message, /^CU1 วงจรย่อย 2 ทริป/);
  assert.equal(rt.manual[cu.id], 127 & ~2);
  assert.equal(rt.powered[lamp.id], true);
});

test('Shorts in two branches at once: each branch trips, the main and the healthy branch stay on', () => {
  const s = sheet(),
    l = s.add('sim_sourceL1', 'L1'),
    n = s.add('sim_sourceN', 'N'),
    cu = s.add('consumerUnit6', 'CU1', { initial: 127 }),
    lamp = s.add('sim_lamp', 'H1');
  s.wire(l, 0, cu, 0);
  s.wire(n, 0, cu, 1);
  s.wire(cu, 3, lamp, 0);
  s.wire(lamp, 1, cu, 11);
  s.wire(cu, 4, cu, 12);
  s.wire(cu, 5, cu, 13);
  let rt = runStep(s.doc, initialRuntime(), 0);
  assert.equal(rt.manual[cu.id], 127 - 2 - 4);
  assert.ok(rt.powered[lamp.id]);
  assert.equal(rt.trips.length, 2);

  const t = twoBranches(),
    f3 = t.add('sim_breaker1p', 'F3', { initial: true });
  t.wire(t.q1, 1, f3, 0);
  t.wire(f3, 1, t.n, 0);
  rt = runStep(t.doc, { ...initialRuntime(), manual: { [t.s2.id]: true } }, 0);
  assert.deepEqual(rt.trips.map((x) => x.trip).sort(), [t.f2.id, f3.id].sort());
  assert.ok(rt.powered[t.lamp.id]);
});

test('A fault that the opened device does not clear still pauses the run', () => {
  const s = sheet(),
    l = s.add('l1', 'L1'),
    pe = s.add('sim_sourcePE', 'PE'),
    n = s.add('neutral', 'N'),
    q = s.add('sim_breaker1p', 'F1', { initial: true }),
    lamp = s.add('lamp', 'H9');
  s.wire(l, 0, q, 0);
  s.wire(q, 1, n, 0);
  s.wire(l, 0, lamp, 0);
  s.wire(lamp, 1, pe, 0);
  const rt = runStep(s.doc, initialRuntime(), 0);
  assert.equal(rt.status, 'fault');
  assert.ok(rt.faults.some((f) => /H9/.test(f.message)));
});

test('A short and an earth leak in the same moment: the branch fuse and the RCD open, the run goes on', () => {
  const s = sheet(),
    l = s.add('l1', 'L1'),
    n = s.add('neutral', 'N'),
    pe = s.add('sim_sourcePE', 'PE'),
    q = s.add('sim_breaker1p', 'Q', { initial: true }),
    f = s.add('sim_breaker1p', 'F', { initial: true }),
    healthy = s.add('lamp', 'H1'),
    rcd = s.add('sim_rccbBreaker2p', 'Q2', { initial: true }),
    leak = s.add('lamp', 'H2');
  s.wire(l, 0, q, 0);
  s.wire(q, 1, healthy, 0);
  s.wire(healthy, 1, n, 0);
  s.wire(q, 1, f, 0);
  s.wire(f, 1, n, 0);
  s.wire(l, 0, rcd, 0);
  s.wire(n, 0, rcd, 2);
  s.wire(rcd, 1, leak, 0);
  s.wire(leak, 1, pe, 0);
  let rt = runStep(s.doc, initialRuntime(), 0);
  rt = runStep(s.doc, rt, 0.5);
  assert.equal(rt.time, 0.5);
  assert.deepEqual(rt.faults, []);
  assert.deepEqual(rt.trips.map((t) => t.trip).sort(), [f.id, rcd.id].sort());
  assert.ok(rt.powered[healthy.id]);
  assert.ok(!(q.id in rt.manual));
});

test('Each device names the short that it cleared', () => {
  const s = sheet(),
    src = s.add('sim_sourceL1L2L3', 'X1'),
    n = s.add('neutral', 'N'),
    f = s.add('sim_breaker1p', 'F', { initial: true }),
    g = s.add('sim_breaker1p', 'G', { initial: true }),
    g2 = s.add('sim_breaker1p', 'G2', { initial: true });
  s.wire(src, 0, f, 0);
  s.wire(f, 1, n, 0);
  s.wire(src, 1, g, 0);
  s.wire(g, 1, g2, 0);
  s.wire(g2, 1, src, 2);
  const rt = runStep(s.doc, initialRuntime(), 0),
    of = (d) => rt.trips.find((t) => t.trip === d.id);
  assert.equal(rt.trips.length, 2);
  assert.match(of(f).message, /L1 ↔ N/);
  assert.match(of(g2).message, /L2 ↔ L3/);
  assert.ok(!of(f).nodes.some((x) => of(g2).nodes.includes(x)));
});
