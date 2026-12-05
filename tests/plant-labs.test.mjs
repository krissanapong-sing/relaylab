import test from 'node:test';
import assert from 'node:assert/strict';
import { example } from '../dist/examples.js';
import { initialRuntime, step, validateDocument } from '../dist/engine.js';

function lab(name) {
  const doc = validateDocument(JSON.parse(JSON.stringify(example(name))));
  let rt = initialRuntime();
  const byTag = (tag) => doc.components.find((c) => c.tag === tag);
  const tick = (seconds = 0) => {
    for (let i = 0; i < Math.max(1, Math.round(seconds * 20)); i++) {
      rt = step(doc, rt, seconds ? 0.05 : 0);
      assert.deepEqual(rt.faults, []);
    }
    return rt;
  };
  const set = (tag, value) => {
    rt.manual[byTag(tag).id] = value;
    return tick();
  };
  return {
    doc,
    byTag,
    tick,
    set,
    active: (tag) => rt.powered[byTag(tag).id],
    state: (tag) => rt.plant[byTag(tag).id],
  };
}
test('five rising edges stop the belt, metal detection excludes plastic', () => {
  const l = lab('labBoxes');
  let metal = false,
    plastic = false;
  for (let i = 0; i < 260; i++) {
    l.tick(0.05);
    const b = l.state('B1');
    if (b.active) {
      assert.equal(l.active('Y1'), b.value === 'เหล็ก');
      if (b.value === 'เหล็ก') metal = true;
      else plastic = true;
    }
  }
  const r = l.tick(2);
  assert.equal(r.devices[l.byTag('C1').id].count, 5);
  assert.equal(l.active('CV1'), false);
  assert.ok(metal && plastic);
});
test('damper position proof starts and stops fan', () => {
  const l = lab('labDamper');
  l.tick();
  assert.equal(l.active('M1'), false);
  l.set('S1', true);
  l.tick(1);
  assert.equal(l.active('M1'), false);
  l.tick(3);
  assert.equal(l.active('M1'), true);
  l.set('S1', false);
  l.tick(0.1);
  assert.equal(l.active('M1'), false);
});
test('hoist limits, release and direction; shutter beam blocks closing', () => {
  for (const kind of ['labHoist', 'labDoor']) {
    const l = lab(kind);
    l.set('UP', true);
    l.tick(4);
    assert.equal(l.state('M1').position, 1);
    l.set('UP', false);
    l.set('DOWN', true);
    l.tick(0.5);
    assert.ok(l.state('M1').position < 1);
    if (kind === 'labDoor') {
      l.set('B1', true);
      const pos = l.state('M1').position;
      l.tick(1);
      assert.equal(l.state('M1').position, pos);
      l.set('B1', false);
    }
    l.tick(4);
    assert.equal(l.state('M1').position, 0);
  }
});
test('booster alternates the lead, assists at high demand and displays measured pressure', () => {
  const l = lab('labBooster');
  l.tick();
  assert.ok(l.active('P1'));
  let second = false;
  for (let i = 0; i < 380; i++) {
    l.tick(0.05);
    if (l.active('P2')) second = true;
  }
  assert.ok(second);
  l.set('PS', true);
  let both = false;
  for (let i = 0; i < 400; i++) {
    l.tick(0.05);
    if (l.active('P1') && l.active('P2')) both = true;
  }
  assert.ok(both);
  assert.ok(l.state('PS').bar > 0);
});
test('float and thermostat cycle automatically; flow follows the water pump', () => {
  for (const [kind, tag] of [
    ['labTank', 'P1'],
    ['labHeat', 'E1'],
  ]) {
    const l = lab(kind);
    l.tick();
    assert.ok(l.active(tag));
    let stopped = false,
      restarted = false;
    for (let i = 0; i < 600; i++) {
      l.tick(0.05);
      if (!l.active(tag)) stopped = true;
      else if (stopped) restarted = true;
    }
    assert.ok(stopped && restarted, kind);
  }
});
test('existing level switch can follow a pump while unlinked switches stay manual', () => {
  const d = example('labTank'),
    relay = d.components.find((c) => c.type === 'levelSensor'),
    pump = d.components.find((c) => c.type === 'waterPump');
  relay.type = 'sim_rollerNC';
  relay.variant = 3;
  // Native NC points are 0 and 1; the three-terminal teaching float uses 0 and 2.
  for (const w of d.wires) if (w.from === relay.id + ':2') w.from = relay.id + ':1';
  let r = initialRuntime();
  for (let i = 0; i < 85; i++) r = step(d, r, 0.05);
  assert.equal(r.plant[relay.id].active, true);
  assert.equal(r.powered[pump.id], false);
  delete relay.processTarget;
  r = step(d, initialRuntime());
  assert.equal(r.plant[relay.id], undefined);
  assert.equal(r.powered[pump.id], true);
});
test('tower light channels independently follow flow and its NC contact', () => {
  const l = lab('labTank');
  const tower = l.byTag('H1');
  assert.equal(l.tick().frames[tower.id], 2);
  assert.equal(l.tick(0.05).frames[tower.id], 4);
});
