import { test } from 'node:test';
import assert from 'node:assert/strict';
import { catalog, component, listedCatalog } from '../dist/catalog.js';
import { step, initialRuntime, validateDocument } from '../dist/engine.js';
import { symbol } from '../dist/symbols.js';
import { guideKey } from '../dist/device-guides.js';

const added = [
  'controlTransformer',
  'panelVoltmeter',
  'panelAmmeter',
  'currentTransformer',
  'voltSelector',
  'timeSwitch',
  'pirSwitch',
  'surgeProtector',
  'earthRod',
  'ceilingFan',
];
let n = 0;
const wire = (a, i, b, j) => ({
  id: 'w' + ++n,
  from: a.id + ':' + i,
  to: b.id + ':' + j,
  points: [],
});
function build(parts, links) {
  const doc = { format: 'relaylab', version: 1, name: 'test', components: parts, wires: links };
  validateDocument(doc);
  return doc;
}
const run = (doc, manual = {}) => {
  const r = initialRuntime();
  Object.assign(r.manual, manual);
  return step(doc, r);
};

test('new panel and building devices are listed, drawn and have a guide card', () => {
  const listed = new Set(listedCatalog().map((d) => d.type));
  for (const t of added) {
    assert.ok(listed.has(t), t + ' listed');
    assert.ok(guideKey(t), t + ' has a card');
    const html = symbol(component(t, 0, 0));
    assert.ok(html.includes('<g') && !/undefined|NaN/.test(html), t + ' symbol');
  }
  assert.equal(catalog.controlTransformer.group, 'Sources');
  assert.equal(catalog.voltSelector.group, 'Metering');
});

test('control transformer needs 400 V phase-to-phase and feeds a 230 V control lamp', () => {
  const l1 = component('sim_sourceL1', 0, 0),
    l2 = component('sim_sourceL2', 0, 0),
    n0 = component('sim_sourceN', 0, 0),
    t = component('controlTransformer', 0, 0),
    h = component('incandescentLamp', 0, 0);
  let doc = build(
    [l1, l2, t, h],
    [wire(l1, 0, t, 0), wire(l2, 0, t, 1), wire(t, 2, h, 0), wire(t, 3, h, 1)],
  );
  let r = run(doc);
  assert.equal(r.powered[t.id], true);
  assert.equal(r.powered[h.id], true);
  doc = build(
    [l1, n0, t, h],
    [wire(l1, 0, t, 0), wire(n0, 0, t, 1), wire(t, 2, h, 0), wire(t, 3, h, 1)],
  );
  r = run(doc);
  assert.equal(r.powered[h.id], false);
  assert.match(r.buildingStates[t.id], /ต่ำกว่าพิกัด/);
});

test('voltmeter selector walks through phase-neutral and phase-phase readings', () => {
  const src = component('sim_sourceL1L2L3N', 0, 0),
    vs = component('voltSelector', 0, 0),
    vm = component('panelVoltmeter', 0, 0);
  const doc = build(
    [src, vs, vm],
    [1, 2, 3, 0]
      .map((s, i) => wire(src, s, vs, i))
      .concat([wire(vs, 4, vm, 0), wire(vs, 5, vm, 1)]),
  );
  const expected = [-1, 230, 230, 230, 400, 400, 400]; // OFF: the meter is not connected
  expected.forEach((volts, pos) => {
    const r = run(doc, { [vs.id]: pos });
    assert.equal(r.frames[vm.id], volts, 'position ' + pos);
  });
});

test('CT warns while its secondary is open and drives the ammeter once closed', () => {
  const l1 = component('sim_sourceL1', 0, 0),
    n0 = component('sim_sourceN', 0, 0),
    ct = component('currentTransformer', 0, 0),
    h = component('incandescentLamp', 0, 0),
    am = component('panelAmmeter', 0, 0);
  const main = [wire(l1, 0, ct, 0), wire(ct, 1, h, 0), wire(n0, 0, h, 1)];
  let r = run(build([l1, n0, ct, h, am], main));
  assert.equal(r.frames[ct.id], 2);
  assert.match(r.buildingStates[ct.id], /อันตราย/);
  assert.equal(r.powered[am.id], false);
  assert.equal(r.powered[h.id], true);
  r = run(build([l1, n0, ct, h, am], [...main, wire(ct, 2, am, 0), wire(ct, 3, am, 1)]));
  assert.equal(r.frames[ct.id], 1);
  assert.equal(r.powered[am.id], true);
});

test('time switch and PIR need L and N, and switch the lamp only when active', () => {
  for (const type of ['timeSwitch', 'pirSwitch']) {
    const l1 = component('sim_sourceL1', 0, 0),
      n0 = component('sim_sourceN', 0, 0),
      s = component(type, 0, 0),
      h = component('incandescentLamp', 0, 0);
    const doc = build(
      [l1, n0, s, h],
      [wire(l1, 0, s, 0), wire(n0, 0, s, 1), wire(s, 2, h, 0), wire(n0, 0, h, 1)],
    );
    assert.equal(run(doc).powered[h.id], false, type + ' off');
    assert.equal(run(doc, { [s.id]: true }).powered[h.id], true, type + ' on');
    const noN = build([l1, n0, s, h], [wire(l1, 0, s, 0), wire(s, 2, h, 0), wire(n0, 0, h, 1)]);
    assert.equal(run(noN, { [s.id]: true }).powered[h.id], false, type + ' without N');
  }
});

test('SPD is ready only with L, N and PE; earth rod provides PE; ceiling fan runs on L-N', () => {
  const l1 = component('sim_sourceL1', 0, 0),
    n0 = component('sim_sourceN', 0, 0),
    rod = component('earthRod', 0, 0),
    spd = component('surgeProtector', 0, 0),
    fan = component('ceilingFan', 0, 0);
  const base = [wire(l1, 0, spd, 0), wire(n0, 0, spd, 1), wire(l1, 0, fan, 0), wire(n0, 0, fan, 1)];
  let r = run(build([l1, n0, rod, spd, fan], base));
  assert.equal(r.powered[spd.id], false);
  assert.match(r.buildingStates[spd.id], /ยังไม่ได้ต่อ PE/);
  assert.equal(r.powered[fan.id], true);
  r = run(build([l1, n0, rod, spd, fan], [...base, wire(rod, 0, spd, 2)]));
  assert.equal(r.powered[spd.id], true);
  assert.deepEqual(r.potentials[spd.id + ':2'], ['PE']);
  assert.equal(r.faults.length, 0);
});
