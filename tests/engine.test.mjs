import { test } from 'node:test';
import assert from 'node:assert/strict';
import { component, terminals, catalog } from '../dist/catalog.js';
import { step, initialRuntime, validateDocument } from '../dist/engine.js';
import { example } from '../dist/examples.js';
// Examples now load already upgraded to native sim_* parts.
const native = (type) => 'sim_' + ({ contactor: 'coil' }[type] || type);
const find = (d, type) => d.components.find((c) => c.type === type || c.type === native(type));
const wire = (d, a, i, b, j) =>
  d.wires.push({ id: crypto.randomUUID(), from: a.id + ':' + i, to: b.id + ':' + j, points: [] });
function rung(type) {
  const d = { format: 'relaylab', version: 1, name: 'test', components: [], wires: [] };
  const add = (type, x = 0, y = 0) => {
    const c = component(type, x, y, d.components);
    d.components.push(c);
    return c;
  };
  const p = add('positive'),
    n = add('negative'),
    s = add('switch'),
    load = add(type);
  wire(d, p, 0, s, 0);
  wire(d, s, 1, load, 0);
  wire(d, load, 1, n, 0);
  return { d, p, n, s, load, add };
}
test('start/stop latches after releasing START and resets on STOP', () => {
  const d = example('hold'),
    start = find(d, 'buttonNO'),
    stop = find(d, 'buttonNC'),
    coil = find(d, 'contactor'),
    lamp = find(d, 'lamp');
  let r = step(d, initialRuntime());
  assert.equal(r.tags.KM1, false);
  r.manual[start.id] = true;
  r = step(d, r);
  assert.equal(r.powered[coil.id], true);
  assert.equal(r.powered[lamp.id], true);
  r.manual[start.id] = false;
  r = step(d, r);
  assert.equal(r.tags.KM1, true);
  r.manual[stop.id] = true;
  r = step(d, r);
  assert.equal(r.tags.KM1, false);
  assert.equal(r.powered[lamp.id], false);
  assert.equal(r.faults.length, 0);
});
test('TON switches at configured elapsed time and immediately resets on power loss', () => {
  const { d, s, load } = rung('ton');
  load.tag = 'KT1';
  let r = initialRuntime();
  r.manual[s.id] = true;
  r = step(d, r);
  r = step(d, r, 2.9);
  assert.equal(r.tags.KT1, false);
  r = step(d, r, 0.1);
  assert.equal(r.tags.KT1, true);
  r.manual[s.id] = false;
  r = step(d, r);
  assert.equal(r.tags.KT1, false);
});
test('TOF retains output until delay expires after loss of supply', () => {
  const { d, s, load } = rung('toff');
  load.tag = 'KT1';
  let r = initialRuntime();
  r.manual[s.id] = true;
  r = step(d, r);
  assert.equal(r.tags.KT1, true);
  r.manual[s.id] = false;
  r = step(d, r);
  r = step(d, r, 2.9);
  assert.equal(r.tags.KT1, true);
  r = step(d, r, 0.1);
  assert.equal(r.tags.KT1, false);
});
test('pulse is triggered once per input rising edge', () => {
  const { d, s, load } = rung('pulse');
  load.tag = 'TP';
  let r = initialRuntime();
  r.manual[s.id] = true;
  r = step(d, r);
  assert.equal(r.tags.TP, true);
  r = step(d, r, 3);
  assert.equal(r.tags.TP, false);
  r = step(d, r, 2);
  assert.equal(r.tags.TP, false);
  r.manual[s.id] = false;
  r = step(d, r);
  r.manual[s.id] = true;
  r = step(d, r);
  assert.equal(r.tags.TP, true);
});
test('counter counts rising edges rather than simulation ticks', () => {
  const { d, s, load } = rung('counter');
  load.tag = 'C1';
  let r = initialRuntime();
  for (let i = 1; i <= 3; i++) {
    r.manual[s.id] = true;
    r = step(d, r, 0.1);
    r = step(d, r, 1);
    assert.equal(r.devices[load.id].count, i);
    assert.equal(r.tags.C1, i === 3);
    r.manual[s.id] = false;
    r = step(d, r);
  }
});
test('direct power-source short is reported', () => {
  const { d, p, n } = rung('lamp');
  wire(d, p, 0, n, 0);
  const r = step(d, initialRuntime());
  assert.equal(r.status, 'fault');
  assert.match(r.faults[0].message, /ลัดวงจร/);
});
test('self-interrupting NC feedback is detected as oscillation', () => {
  const { d, s, load, add } = rung('coil');
  load.tag = 'K1';
  const nc = add('nc');
  nc.tag = 'K1';
  d.wires = d.wires.filter((w) => w.to !== load.id + ':0');
  wire(d, s, 1, nc, 0);
  wire(d, nc, 1, load, 0);
  const r = initialRuntime();
  r.manual[s.id] = true;
  const out = step(d, r);
  assert.equal(out.status, 'fault');
  assert.match(out.faults[0].message, /วงจรสั่น/);
});
test('forward/reverse electrical interlock prevents second coil energizing', () => {
  const d = example('reverse'),
    ss = d.components
      .filter((c) => c.type === 'sim_buttonNO')
      .sort((a, b) => a.tag.localeCompare(b.tag));
  let r = initialRuntime();
  r.manual[ss[0].id] = true;
  r = step(d, r);
  assert.equal(r.tags.KM1, true);
  r.manual[ss[0].id] = false;
  r = step(d, r);
  r.manual[ss[1].id] = true;
  r = step(d, r);
  assert.equal(r.tags.KM1, true);
  assert.equal(r.tags.KM2, false);
  assert.equal(r.faults.length, 0);
});
test('three-phase motor requires three distinct phases', () => {
  const d = { format: 'relaylab', version: 1, name: 'motor', components: [], wires: [] };
  for (const type of ['l1', 'l2', 'l3', 'motor3'])
    d.components.push(component(type, 0, 0, d.components));
  const m = d.components[3];
  d.components.slice(0, 3).forEach((c, i) => wire(d, c, 0, m, i));
  assert.equal(step(d, initialRuntime()).powered[m.id], true);
  d.components[2].type = 'l2';
  assert.equal(step(d, initialRuntime()).powered[m.id], false);
});
test('diode conducts only forward, including when placed in return path', () => {
  for (const returnPath of [false, true]) {
    const { d, p, n, s, load, add } = rung('lamp'),
      diode = add('diode');
    s.initial = true;
    d.wires = d.wires.filter((w) =>
      returnPath ? w.from !== load.id + ':1' : w.to !== load.id + ':0',
    );
    if (returnPath) {
      wire(d, load, 1, diode, 0);
      wire(d, diode, 1, n, 0);
    } else {
      wire(d, s, 1, diode, 0);
      wire(d, diode, 1, load, 0);
    }
    assert.equal(step(d, initialRuntime()).powered[load.id], true);
    const oldP = p.type;
    p.type = n.type;
    n.type = oldP;
    assert.equal(step(d, initialRuntime()).powered[load.id], false);
  }
});
test('all examples validate and solve without startup faults', () => {
  for (const kind of ['hold', 'timer', 'reverse', 'star', 'basic', 'counter']) {
    const d = example(kind);
    assert.equal(validateDocument(d), d);
    assert.equal(step(d, initialRuntime()).faults.length, 0, kind);
  }
});
test('reject malformed imported circuits without mutating current work', () => {
  const d = example();
  d.components[0].x = Infinity;
  assert.throws(() => validateDocument(d));
  const bad = example();
  bad.wires[0].to = 'missing:0';
  assert.throws(() => validateDocument(bad));
  const proto = example();
  proto.components[0].type = '__proto__';
  assert.throws(() => validateDocument(proto));
});
test('rotation preserves terminal identity and transforms connection positions', () => {
  const c = component('lamp', 100, 100);
  c.rotation = 90;
  assert.equal(terminals(c)[0].key, c.id + ':0');
  assert.ok(Math.abs(terminals(c)[0].x - 140) < 1e-6);
  assert.ok(Math.abs(terminals(c)[0].y - 100) < 1e-6);
});
test('all catalog component types can be serialized and imported', () => {
  const d = {
    format: 'relaylab',
    version: 1,
    name: 'catalog',
    components: Object.keys(catalog).map((t) => component(t, 0, 0)),
    wires: [],
  };
  assert.equal(
    validateDocument(JSON.parse(JSON.stringify(d))).components.length,
    Object.keys(catalog).length,
  );
});
