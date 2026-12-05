import { test } from 'node:test';
import assert from 'node:assert/strict';
import { example } from '../dist/examples.js';
import { buildingExamples } from '../dist/building-examples.js';
import { catalog, upgradeDocument } from '../dist/catalog.js';
import { step, initialRuntime, validateDocument } from '../dist/engine.js';
import { symbol } from '../dist/symbols.js';
const find = (d, t) => d.components.find((c) => c.type === t);
const set = (r, c, value) => {
  r.manual[c.id] = value;
  return r;
};
test('all building lessons validate and preserve topology after saving', () => {
  for (const [id] of buildingExamples) {
    const d = example(id);
    validateDocument(d);
    validateDocument(upgradeDocument(JSON.parse(JSON.stringify(d))));
    assert.ok(d.sourceExample.lesson);
    for (const c of d.components) assert.ok(!/undefined|NaN/.test(symbol(c)));
    assert.equal(step(d, initialRuntime()).faults.length, 0, id);
  }
});
test('one-way and two-way switches control lighting with all switch combinations', () => {
  for (const id of ['homeOneWay', 'homeTwoWay']) {
    const d = example(id),
      switches = d.components.filter((c) => c.type.endsWith('WaySwitch')),
      h = find(d, 'incandescentLamp');
    for (let mask = 0; mask < 2 ** switches.length; mask++) {
      const r = initialRuntime();
      switches.forEach((c, i) => set(r, c, !!(mask & (1 << i))));
      const out = step(d, r);
      assert.equal(
        out.powered[h.id],
        switches.length === 1 ? !!mask : mask === 0 || mask === 3,
        id + ' ' + mask,
      );
      assert.equal(out.faults.length, 0);
    }
  }
});
test('fluorescent lamp preheats, starts, resets, and rejects missing or bypassed parts', () => {
  const d = example('homeFluorescent'),
    sw = find(d, 'oneWaySwitch'),
    h = find(d, 'fluorescentTube'),
    b = find(d, 'magneticBallast'),
    st = find(d, 'glowStarter');
  let r = set(initialRuntime(), sw, true);
  r = step(d, r);
  assert.equal(r.frames[h.id], 1);
  assert.equal(r.frames[st.id], 1);
  r = step(d, r, 1.2);
  assert.equal(r.powered[h.id], true);
  assert.equal(r.frames[st.id], 0);
  assert.equal(r.faults.length, 0);
  r = step(d, set(r, sw, false));
  assert.equal(r.powered[h.id], false);
  r = step(d, set(r, sw, true));
  assert.equal(r.frames[h.id], 1);
  for (const target of [b, st, h]) {
    for (const w of d.wires.filter(
      (w) => w.from.startsWith(target.id + ':') || w.to.startsWith(target.id + ':'),
    )) {
      const broken = { ...d, wires: d.wires.filter((x) => x !== w) };
      assert.equal(
        step(broken, step(broken, set(initialRuntime(), sw, true)), 5).powered[h.id],
        false,
      );
    }
  }
  const bypass = {
    ...d,
    wires: [...d.wires, { id: 'bypass', from: b.id + ':0', to: b.id + ':1', points: [] }],
  };
  assert.equal(step(bypass, step(bypass, set(initialRuntime(), sw, true)), 5).powered[h.id], false);
});
test('photo switch needs L and N supply, and only closes at night', () => {
  const d = example('homePhoto'),
    s = find(d, 'photoSwitch'),
    h = find(d, 'incandescentLamp');
  assert.equal(step(d, initialRuntime()).powered[h.id], false);
  assert.equal(step(d, set(initialRuntime(), s, true)).powered[h.id], true);
  const broken = { ...d, wires: d.wires.filter((w) => w.to !== s.id + ':1') };
  assert.equal(step(broken, set(initialRuntime(), s, true)).powered[h.id], false);
});
test('socket detects swapped L/N and missing earth without joining earth to neutral', () => {
  const d = example('homeSocket'),
    x = find(d, 'socketOutlet');
  let r = step(d, initialRuntime());
  assert.equal(r.powered[x.id], true);
  assert.match(r.buildingStates[x.id], /ต่อครบ/);
  const broken = { ...d, wires: d.wires.filter((w) => w.to !== x.id + ':2') };
  assert.match(step(broken, initialRuntime()).buildingStates[x.id], /ยังไม่ได้ต่อ PE/);
  const swapped = JSON.parse(JSON.stringify(d));
  for (const w of swapped.wires) {
    if (w.to === x.id + ':0') w.to = x.id + ':1';
    else if (w.to === x.id + ':1') w.to = x.id + ':0';
  }
  assert.match(step(swapped, initialRuntime()).buildingStates[x.id], /สลับขั้ว/);
});
test('consumer main opens both L and N but never disconnects PE', () => {
  const d = example('homeBoard'),
    cu = find(d, 'consumerUnit'),
    x = find(d, 'socketOutlet');
  let r = step(d, initialRuntime());
  assert.equal(r.powered[x.id], true);
  r = step(d, set(r, cu, false));
  assert.equal(r.powered[x.id], false);
  assert.deepEqual(r.potentials[x.id + ':2'], ['PE']);
  assert.ok(!r.potentials[x.id + ':1']);
});
test('dimmer shows off, dim and full demonstration states', () => {
  const d = example('homeDimmer'),
    s = find(d, 'dimmerSwitch'),
    h = find(d, 'incandescentLamp');
  for (const level of [0, 1, 2])
    assert.equal(step(d, set(initialRuntime(), s, level)).frames[h.id], level);
});
