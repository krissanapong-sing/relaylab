// Findings of the lecturer review of Motor Control (PR #68).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { catalog, component, listedCatalog, coilTypes, kind } from '../dist/catalog.js';
import { step, initialRuntime, validateDocument } from '../dist/engine.js';
import { guideBody } from '../dist/device-guides.js';

function run(type, links, tag) {
  const components = [];
  for (const t of ['l1', 'l2', 'l3', 'neutral', type, 'coil'])
    components.push(component(t, 200 * components.length, 0, components));
  if (tag) components[4].tag = tag;
  components[5].tag = 'K9';
  const at = { L1: '0:0', L2: '1:0', L3: '2:0', N: '3:0' },
    end = (s) => {
      const [c, i] = (at[s] || '4:' + s).split(':');
      return components[c].id + ':' + i;
    };
  const wires = links.map((l, i) => {
    const [a, b] = l.split('-');
    return { id: 'w' + i, from: end(a), to: end(b), points: [] };
  });
  const rt = step(
      validateDocument({ format: 'relaylab', version: 1, name: 't', components, wires }),
      initialRuntime(),
    ),
    id = components[4].id;
  return {
    on: !!rt.powered[id],
    frame: rt.frames[id],
    text: rt.motorStates[id],
    faults: rt.faults.map((f) => f.message).join(' | '),
  };
}
const low = ['L1-0', 'L2-1', 'L3-2'],
  high = ['L1-3', 'L2-4', 'L3-5'],
  star = ['0-1', '1-2'];

test('MC01: a Dahlander motor runs only in its two standard connections', () => {
  const m = 'sim_motorDhalander';
  assert.deepEqual([run(m, low).frame, run(m, [...high, ...star]).frame], [1, 3]);
  assert.equal(run(m, ['L2-0', 'L1-1', 'L3-2']).frame, 2);
  const bridged = run(m, [...low, '3-4', '4-5']);
  assert.ok(!bridged.on);
  assert.match(bridged.text, /U2, V2, W2 ต่อถึงกัน/);
  assert.ok(!run(m, [...low, '3-4']).on, 'one bridge');
  for (const extra of ['L1-0', 'N-0']) {
    const r = run(m, [...high, ...star, extra]);
    assert.ok(!r.on, extra);
    assert.match(r.faults, /ห้ามป้อนสองชุดพร้อมกัน/);
  }
  assert.match(run(m, high).text, /ลัด U1 V1 W1/);
});

test('MC02: a separate-winding motor reports any supply on the idle winding', () => {
  const m = 'sim_motorTwoSpeeds';
  assert.deepEqual([run(m, low).frame, run(m, high).frame], [1, 3]);
  for (const feed of [['L1-3'], ['L1-3', 'L2-4'], high]) {
    const r = run(m, [...low, ...feed]);
    assert.ok(!r.on);
    assert.equal(r.frame, 5);
    assert.match(r.faults, /U2.*ห้ามป้อนสองชุดพร้อมกัน/);
  }
  assert.match(run(m, [...high, 'L1-0']).faults, /มีไฟที่ U1 /);
});

test('MC03, MC04, MC05: relay and overload cards match the simulated part', () => {
  const swapped = ['L2-0', 'L1-1', 'L3-2'];
  assert.ok(run('sim_phaseFailure', swapped).on);
  assert.ok(!run('rm17', swapped).on);
  assert.match(guideBody('sim_phaseFailure'), /ไม่ตรวจลำดับเฟส/);
  assert.match(guideBody('rm17'), /RM17TG20 ตรวจลำดับเฟสด้วย/);
  assert.match(catalog.rm17.note, /208–440 VAC/);
  assert.deepEqual(catalog.overloadChangeover.nodeLabels, ['11', '12', '14']);
  assert.match(guideBody('overloadChangeover'), /11–14 ต่อ/);
});

test('MC06: every library contact without a matching device is named, a matching tag is not', () => {
  const types = listedCatalog()
    .map((d) => d.type)
    .filter((t) => kind({ type: t }) === 'relayContact' && !coilTypes.has(t));
  assert.ok(types.length > 8, types.join());
  for (const t of types) {
    assert.match(run(t, ['L1-0'], 'ZZ99').faults, /หน้าสัมผัส ZZ99 ไม่มีอุปกรณ์ชื่อ ZZ99/, t);
    assert.equal(run(t, ['L1-0'], 'K9').faults, '', t);
  }
});
