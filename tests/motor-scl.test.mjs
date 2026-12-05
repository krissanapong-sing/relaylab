import { test } from 'node:test';
import assert from 'node:assert/strict';
import { catalog, listedCatalog, component, terminals, upgradeDocument } from '../dist/catalog.js';
import { step, initialRuntime, validateDocument } from '../dist/engine.js';
import { symbol } from '../dist/symbols.js';
import { example } from '../dist/examples.js';
function circuit(nets = ['L1', 'N', 'L1', 'N']) {
  const d = { format: 'relaylab', version: 1, name: 'SCL test', components: [], wires: [] };
  const m = component('motorSCL4', 400, 300);
  d.components.push(m);
  const types = {
    L1: 'sim_sourceL1',
    L2: 'sim_sourceL2',
    L3: 'sim_sourceL3',
    N: 'sim_sourceN',
    PE: 'sim_sourcePE',
    'DC+': 'sim_sourcePlus',
    'DC-': 'sim_sourceNegative',
  };
  nets.forEach((net, i) => {
    if (!net) return;
    const c = component(types[net], 0, i * 100);
    d.components.push(c);
    d.wires.push({ id: crypto.randomUUID(), from: c.id + ':0', to: m.id + ':' + i, points: [] });
  });
  return { d, m, r: step(d, initialRuntime()) };
}
test('SCL manual connections reverse only when one winding is reversed, viewed from drive end', () => {
  for (const [nets, frame] of [
    [['L1', 'N', 'L1', 'N'], 1],
    [['L1', 'N', 'N', 'L1'], 2],
    [['N', 'L1', 'L1', 'N'], 2],
    [['N', 'L1', 'N', 'L1'], 1],
    [['L2', 'N', 'L2', 'N'], 1],
  ]) {
    const { m, r } = circuit(nets);
    assert.equal(r.powered[m.id], true);
    assert.equal(r.frames[m.id], frame);
    assert.match(r.motorStates[m.id], frame === 1 ? /CCW/ : /CW/);
    assert.equal(r.faults.length, 0);
  }
});
test('SCL does not run with a missing winding, DC, earth return or incompatible phases', () => {
  for (const nets of [
    ['L1', 'N', null, null],
    ['L1', 'N', 'L1', null],
    [null, 'N', 'L1', 'N'],
    ['L1', 'N', 'L1', 'L1'],
    ['DC+', 'DC-', 'DC+', 'DC-'],
    ['L1', 'PE', 'L1', 'PE'],
    ['L1', 'L2', 'L1', 'L2'],
    ['L1', 'N', 'L2', 'N'],
  ]) {
    const { m, r } = circuit(nets);
    assert.equal(r.powered[m.id], false, JSON.stringify(nets));
    assert.equal(r.frames[m.id], 0);
  }
});
test('SCL explicit winding links preserve separate supply nets and real supply shorts are detected', () => {
  const d = example('motorSCL4'),
    m = d.components.find((c) => c.type === 'motorSCL4');
  let r = step(d, initialRuntime());
  assert.equal(r.frames[m.id], 1);
  assert.equal(r.faults.length, 0);
  d.wires.push({ id: crypto.randomUUID(), from: m.id + ':0', to: m.id + ':1', points: [] });
  r = step(d, initialRuntime());
  assert.ok(r.faults.some((f) => f.message.includes('ลัดวงจร')));
});
test('SCL four labelled terminals remain ordered and connected after rotation and file round-trip', () => {
  assert.equal(listedCatalog().filter((d) => d.type === 'motorSCL4').length, 1);
  assert.deepEqual(catalog.motorSCL4.nodeLabels, ['U1', 'U2', 'Z1', 'Z2', 'PE']);
  for (const rotation of [0, 90, 180, 270]) {
    const d = example('motorSCL4'),
      m = d.components.find((c) => c.type === 'motorSCL4');
    m.rotation = rotation;
    const reopened = upgradeDocument(validateDocument(JSON.parse(JSON.stringify(d))));
    assert.equal(reopened.components.find((c) => c.id === m.id).type, 'motorSCL4');
    assert.equal(terminals(m).length, 5);
    assert.equal(step(reopened, initialRuntime()).frames[m.id], 1);
    for (const t of terminals(m)) {
      assert.ok(Number.isFinite(t.x) && Number.isFinite(t.y));
      assert.equal(t.key, m.id + ':' + t.i);
    }
  }
});
test('SCL symbols show all four terminals and the correct red direction arrow for each active state', () => {
  const c = component('motorSCL4', 0, 0);
  for (const frame of [0, 1, 2]) {
    const html = symbol(c, { on: frame > 0, frame });
    for (const label of ['U1', 'U2', 'Z1', 'Z2']) assert.ok(html.includes('>' + label + '</text>'));
    assert.ok(!html.includes('undefined'));
    assert.equal(html.includes('motor-arrow'), frame > 0);
    if (frame) assert.ok(html.includes(frame === 1 ? '↺ CCW' : '↻ CW'));
  }
});
