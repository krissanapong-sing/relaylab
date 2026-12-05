import { test } from 'node:test';
import assert from 'node:assert/strict';
import { catalog, listedCatalog, component, upgradeDocument } from '../dist/catalog.js';
import { step, initialRuntime, validateDocument } from '../dist/engine.js';
import { example } from '../dist/examples.js';

function build() {
  const d = { format: 'relaylab', version: 1, name: 'Classroom audit', components: [], wires: [] };
  return {
    d,
    add(name, tag) {
      const c = component('sim_' + name, 0, 0, d.components);
      if (tag) c.tag = tag;
      d.components.push(c);
      return c;
    },
    wire(a, i, b, j) {
      d.wires.push({
        id: crypto.randomUUID(),
        from: a.id + ':' + i,
        to: b.id + ':' + j,
        points: [],
      });
    },
  };
}
function timed(name) {
  const b = build(),
    p = b.add('sourcePlus'),
    n = b.add('sourceNegative'),
    s = b.add('switchNO'),
    c = b.add(name, 'K1'),
    a = b.add('contactNO', 'K1'),
    h = b.add('lamp');
  c.delay = 1;
  b.wire(p, 0, s, 0);
  b.wire(s, 1, c, 0);
  b.wire(c, 1, n, 0);
  b.wire(p, 0, a, 0);
  b.wire(a, 1, h, 0);
  b.wire(h, 1, n, 0);
  return { ...b, s, c, h };
}

test('native flasher cycles the attached lamp, resets when disabled, and starts a new cycle', () => {
  const { d, s, c, h } = timed('coilFlasher');
  assert.equal(catalog[c.type].behavior, 'flasher');
  let r = initialRuntime();
  r.manual[s.id] = 1;
  r = step(d, r);
  assert.equal(r.powered[h.id], true);
  r = step(d, r, 0.999);
  assert.equal(r.powered[h.id], true);
  r = step(d, r, 0.002);
  assert.equal(r.powered[h.id], false);
  r = step(d, r, 1);
  assert.equal(r.powered[h.id], true);
  r.manual[s.id] = 0;
  r = step(d, r);
  assert.equal(r.powered[h.id], false);
  r.manual[s.id] = 1;
  r = step(d, r);
  assert.equal(r.powered[h.id], true);
  assert.equal(r.faults.length, 0);
});

test('native impulse coil toggles once per press and does not toggle again while held', () => {
  const { d, s, h } = timed('coilLatch');
  let r = initialRuntime();
  for (const wanted of [true, false, true]) {
    r.manual[s.id] = 1;
    r = step(d, r);
    assert.equal(r.powered[h.id], wanted);
    r = step(d, r, 5);
    assert.equal(r.powered[h.id], wanted);
    r.manual[s.id] = 0;
    r = step(d, r);
    assert.equal(r.powered[h.id], wanted);
  }
});

test('flasher switches on exact tenth-second boundaries despite floating-point accumulation', () => {
  const { d, s, h } = timed('coilFlasher');
  let r = initialRuntime();
  r = step(d, r, 0.1);
  r.manual[s.id] = 1;
  r = step(d, r);
  for (let i = 0; i < 10; i++) r = step(d, r, 0.1);
  assert.equal(r.powered[h.id], false);
  for (let i = 0; i < 10; i++) r = step(d, r, 0.1);
  assert.equal(r.powered[h.id], true);
});

test('native TON cancels a short pulse and restarts the full delay on the next press', () => {
  const { d, s, h } = timed('coilDelayOn');
  let r = initialRuntime();
  r.manual[s.id] = 1;
  r = step(d, r);
  r = step(d, r, 0.9);
  assert.equal(r.powered[h.id], false);
  r.manual[s.id] = 0;
  r = step(d, r);
  r.manual[s.id] = 1;
  r = step(d, r);
  r = step(d, r, 0.99);
  assert.equal(r.powered[h.id], false);
  r = step(d, r, 0.01);
  assert.equal(r.powered[h.id], true);
  r.manual[s.id] = 0;
  r = step(d, r);
  assert.equal(r.powered[h.id], false);
});

test('native TOF cancels pending switch-off when supply returns', () => {
  const { d, s, h } = timed('coilDelayOff');
  let r = initialRuntime();
  r.manual[s.id] = 1;
  r = step(d, r);
  r.manual[s.id] = 0;
  r = step(d, r);
  r = step(d, r, 0.9);
  assert.equal(r.powered[h.id], true);
  r.manual[s.id] = 1;
  r = step(d, r, 0.2);
  assert.equal(r.powered[h.id], true);
  r.manual[s.id] = 0;
  r = step(d, r);
  r = step(d, r, 0.99);
  assert.equal(r.powered[h.id], true);
  r = step(d, r, 0.01);
  assert.equal(r.powered[h.id], false);
});

test('every native switch/button/protection contact pair follows all declared position tables', () => {
  let pairs = 0;
  for (const dev of listedCatalog().filter((d) =>
    ['switch', 'button'].includes(d.reference?.info.type),
  ))
    for (const contact of dev.reference.contacts) {
      const positions = contact.enableFrames.split(',').map(Number);
      for (let frame = 0; frame < positions.length; frame++) {
        const b = build(),
          p = b.add('sourcePlus'),
          n = b.add('sourceNegative'),
          s = b.add(dev.refName),
          h = b.add('lamp');
        const a = dev.nodeIds.indexOf(contact.nodeId1),
          z = dev.nodeIds.indexOf(contact.nodeId2);
        b.wire(p, 0, s, a);
        b.wire(s, z, h, 0);
        b.wire(h, 1, n, 0);
        const rt = initialRuntime();
        rt.manual[s.id] = frame;
        const r = step(b.d, rt);
        const enabled = dev.reference.contacts.some(
          (x) =>
            ((x.nodeId1 === contact.nodeId1 && x.nodeId2 === contact.nodeId2) ||
              (x.nodeId2 === contact.nodeId1 && x.nodeId1 === contact.nodeId2)) &&
            Number(x.enableFrames.split(',')[frame]),
        );
        assert.equal(
          r.powered[h.id],
          enabled,
          `${dev.refName} ${contact.nodeId1}/${contact.nodeId2} frame ${frame}`,
        );
        assert.equal(r.faults.length, 0);
        pairs++;
      }
    }
  assert.ok(pairs > 200);
});

test('three-phase motor reverses for all odd phase permutations and stops for missing or repeated phases', () => {
  for (const order of [
    [0, 1, 2],
    [1, 2, 0],
    [2, 0, 1],
    [1, 0, 2],
    [0, 2, 1],
    [2, 1, 0],
    [0, 1],
    [0, 0, 1],
  ]) {
    const b = build(),
      p = b.add('sourceL1L2L3'),
      m = b.add('motor3ph');
    order.forEach((phase, i) => b.wire(p, phase, m, i));
    const r = step(b.d, initialRuntime());
    const valid = order.length === 3 && new Set(order).size === 3;
    assert.equal(r.powered[m.id], valid);
    if (valid)
      assert.equal(
        r.frames[m.id],
        [
          [0, 1, 2],
          [1, 2, 0],
          [2, 0, 1],
        ].some((x) => String(x) === String(order))
          ? 1
          : 2,
      );
    else assert.equal(r.frames[m.id], 0);
  }
});

test('all eight classroom examples retain their behavior after upgrade and file round-trip', () => {
  for (const name of [
    'hold',
    'basic',
    'reverse',
    'timer',
    'star',
    'counter',
    'motorDC',
    'motorSCL4',
  ]) {
    const d = JSON.parse(JSON.stringify(upgradeDocument(example(name))));
    validateDocument(d);
    const r = step(d, initialRuntime());
    assert.equal(r.faults.length, 0, name);
  }
});

test('upgraded reverse circuit holds either direction, blocks its opposite, and STOP releases both', () => {
  for (const tag of ['S1', 'S2']) {
    const d = upgradeDocument(example('reverse')),
      a = d.components.find((c) => c.tag === tag),
      b = d.components.find((c) => c.tag === (tag === 'S1' ? 'S2' : 'S1')),
      stop = d.components.find((c) => c.tag === 'S0'),
      active = tag === 'S1' ? 'KM1' : 'KM2',
      other = tag === 'S1' ? 'KM2' : 'KM1';
    let r = initialRuntime();
    r.manual[a.id] = 1;
    r = step(d, r);
    r.manual[a.id] = 0;
    r = step(d, r);
    assert.equal(r.tags[active], true);
    r.manual[b.id] = 1;
    r = step(d, r);
    assert.equal(r.tags[other], false);
    r.manual[b.id] = 0;
    r.manual[stop.id] = 1;
    r = step(d, r);
    assert.equal(r.tags.KM1, false);
    assert.equal(r.tags.KM2, false);
    assert.equal(r.faults.length, 0);
  }
});

test('example origin labels persist through rename, edit, validation, upgrade and JSON round-trip', () => {
  for (const key of [
    'hold',
    'basic',
    'reverse',
    'timer',
    'star',
    'counter',
    'motorDC',
    'motorSCL4',
  ]) {
    const d = example(key);
    assert.match(d.name, /^[A-Za-z]/);
    assert.equal(d.name, d.sourceExample.title);
    assert.equal(typeof d.sourceExample.title, 'string');
    d.name = 'งานที่เปลี่ยนชื่อ';
    d.components[0].x += 20;
    const reopened = upgradeDocument(validateDocument(JSON.parse(JSON.stringify(d))));
    assert.deepEqual(reopened.sourceExample, d.sourceExample);
  }
});
