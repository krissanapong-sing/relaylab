import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { buildBoard } from '../dist/pneumatic-board3d.js';
import { symbol } from '../dist/pneumatic-symbols.js';

import {
  emptyDoc,
  defaultsFor,
  portEnabled,
  portLabel,
  portPoint,
  EXAMPLES,
  example,
  initialState,
  validateDoc,
  solve,
  step,
} from '../dist/pneumatic-model.js';
// Times in hundredths of a second, following the existing example tests.
const scripts = {
  single: [['c2', 300, 600]],
  double: [['c2', 0, 300]],
  indirect: [['c5', 100, 400]],
  memory: [
    ['c5', 0, 20],
    ['c7', 320, 340],
  ],
  sequence: [['c6', 0, 30]],
  cascade: [['c6', 0, 30]],
  epL3: [['S1.2', 0, 200]],
  epT1: [['S1.2', 0, 50]],
  epC1: [
    ['S1.2', 0, 1001],
    ['S2', 500, 530],
  ],
};
function trace(name) {
  const doc = validateDoc(example(name)),
    s = initialState(doc);
  const script =
    scripts[name] ??
    (/^ep[345]$/.test(name)
      ? [
          ['S1.2', 0, 100],
          ['S1.3', 250, 350],
        ]
      : /^ep[SLP]/.test(name)
        ? [['S1.2', 6, 12]]
        : [['S1.2', 0, 100]]);
  const inputs = script.map(([tag, start, end]) => [
    doc.components.find((c) => c.id === tag || c.label === tag).id,
    start,
    end,
  ]);
  const tracks = {};
  solve(doc, s);
  for (let tick = 0; tick <= 1000; tick++) {
    if (tick % 10 === 0) {
      for (const field of [
        'position',
        'valve',
        'coil',
        'relay',
        'powered',
        'timer',
        'count',
        'wire',
        'emech',
        'pswitch',
      ]) {
        const values = s[field] ?? {};
        for (const id of Object.keys(values))
          tracks[field + '/' + id] ??= [[0, field === 'wire' ? '' : 0]];
        for (const [channel, events] of Object.entries(tracks)) {
          if (!channel.startsWith(field + '/')) continue;
          const value = values[channel.slice(field.length + 1)] ?? (field === 'wire' ? '' : 0);
          const v = typeof value === 'boolean' ? Number(value) : value;
          if (!tick) events[0][1] = v;
          else if (events.at(-1)[1] !== v) events.push([tick / 10, v]);
        }
      }
    }
    if (tick === 1000) break;
    for (const [id, start, end] of inputs) {
      if (tick === start) s.active[id] = true;
      if (tick === end) delete s.active[id];
    }
    step(doc, s, 0.01);
  }
  return tracks;
}
// Recorded from unmodified main (255583e). Lossless change points are
// [sample index, value] pairs. Each index is 0.1 s, from 0 to 100 inclusive.
const reference = JSON.parse(
  readFileSync(new URL('./pneumatic-air-reference.json', import.meta.url), 'utf8'),
);
const valueAt = (events, i) => events.findLast(([t]) => t <= i)[1];
test('10 seconds at 1× matches the pre-manifold cylinder, valve and electrical traces', () => {
  // epG1 (logic module, Dec 2026) is newer than the reference; see logic-module.test.mjs.
  const recorded = Object.keys(EXAMPLES).filter((name) => name !== 'epG1');
  assert.deepEqual(Object.keys(reference).sort(), recorded.sort());
  for (const name of Object.keys(reference)) {
    const actual = trace(name),
      expected = reference[name];
    assert.deepEqual(Object.keys(actual).sort(), Object.keys(expected).sort(), name);
    for (const [channel, events] of Object.entries(expected)) {
      const label = name + ' ' + channel,
        got = actual[channel];
      if (channel.startsWith('position/')) {
        for (let i = 0; i <= 100; i++)
          assert.ok(
            Math.abs(valueAt(events, i) - valueAt(got, i)) <= 0.02,
            label + ' at ' + i / 10,
          );
      } else {
        assert.equal(got.length, events.length, label);
        events.forEach(([sample, value], i) => {
          assert.equal(got[i][1], value, label);
          assert.ok(Math.abs(got[i][0] - sample) / 10 <= 0.15, label + ' at ' + sample / 10);
        });
      }
    }
  }
});
const part = (id, type, extra = {}) => ({ id, type, x: 0, y: 0, ...defaultsFor(type), ...extra });
test('distributor counts, sealed outlets, common pressure and save/load', () => {
  assert.deepEqual(defaultsFor('distributor'), { label: '0Z2', outlets: 6 });
  for (const outlets of [4, 6, 8]) {
    const block = part('c2', 'distributor', { outlets });
    const doc = {
      ...emptyDoc(),
      components: [part('c1', 'source', { pressure: 4.5 }), block],
      wires: [{ id: 'w1', a: ['c1', 0], b: ['c2', 0] }],
    };
    assert.deepEqual(validateDoc(JSON.parse(JSON.stringify(doc))), doc);
    assert.equal(symbol(block).match(/data-port=/g).length, outlets + 1);
    const state = initialState(doc),
      net = step(doc, state, 0.01);
    assert.deepEqual(net.warnings, []);
    for (let p = 0; p <= 8; p++) {
      assert.equal(portEnabled(block, p), p <= outlets);
      if (p > outlets) {
        assert.equal(net.ports['c2:' + p], undefined);
        continue;
      }
      assert.equal(portLabel(block, p), p ? '2' : '1');
      assert.equal(net.ports['c2:' + p], 'supply');
      assert.equal(state.pressure['c2:' + p], 4.5);
    }
    const bad = structuredClone(doc);
    bad.wires[0].b[1] = outlets + 1;
    assert.throws(() => validateDoc(bad));
    // A real open line still vents the whole common node.
    const vent = structuredClone(doc);
    vent.components.push(part('c3', 'exhaust'));
    vent.wires.push({ id: 'w2', a: ['c2', outlets], b: ['c3', 0] });
    assert.equal(solve(vent, initialState(vent)).ports['c2:1'], 'leak');
    block.outlets = 5;
    assert.throws(() => validateDoc(doc), /outlets/);
  }
});
function checkBoard(doc, quality) {
  const board = buildBoard(doc, quality);
  const parts = [...board.parts.values()];
  const ofType = (t) => parts.filter((p) => p.c.type === t);
  assert.equal(ofType('source').length, 0);
  assert.equal(ofType('serviceUnit').length, 1);
  assert.equal(ofType('distributor').length, 1);
  let compressors = 0,
    triangles = 0;
  board.scene.traverse((m) => {
    if (m.name === 'compressor') compressors++;
    if (m.isMesh || m.isSprite)
      triangles += (m.geometry.index ?? m.geometry.attributes.position).count / 3;
  });
  assert.equal(compressors, 1);
  assert.ok(board.scene.getObjectByName('compressor-hose'));
  assert.ok(triangles <= (quality === 'high' ? 200000 : 60000), doc.title + ' ' + triangles);
  const service = ofType('serviceUnit')[0],
    block = ofType('distributor')[0];
  assert.ok(board.lines.some(({ w }) => w.a[0] === service.c.id && w.b[0] === block.c.id));
  return { board, service, block };
}
test('every example has one bottom supply group with a physical chain in both qualities', () => {
  for (const name of Object.keys(EXAMPLES)) {
    const doc = example(name);
    assert.deepEqual(validateDoc(structuredClone(doc)), doc, name);
    const map = new Map(doc.components.map((c) => [c.id, c]));
    const [source, service, block] = ['source', 'serviceUnit', 'distributor'].map((t) => {
      const selected = doc.components.filter((c) => c.type === t);
      assert.equal(selected.length, 1, name);
      return selected[0];
    });
    assert.equal(service.label, '0Z1');
    assert.equal(block.label, '0Z2');
    assert.equal(source.pressure, 6);
    assert.equal(service.pressure, source.pressure);
    assert.ok(source.y > service.y && service.y === block.y);
    const from = (c) => doc.wires.filter((w) => w.a[0] === c.id);
    assert.deepEqual(
      from(source).map((w) => w.b),
      [[service.id, 0]],
    );
    assert.deepEqual(
      from(service).map((w) => w.b),
      [[block.id, 0]],
    );
    const outlets = from(block).map((w) => w.a[1]);
    assert.ok(outlets.length > 0 && !outlets.includes(0));
    assert.equal(new Set(outlets).size, outlets.length);
    const point = ([id, i]) => portPoint(map.get(id), i);
    for (const w of [...from(block), ...from(service), ...from(source)]) {
      const pts = [point(w.a), ...(w.points ?? []), point(w.b)];
      for (let i = 1; i < pts.length; i++)
        assert.ok(pts[i].x === pts[i - 1].x || pts[i].y === pts[i - 1].y, name + ' ' + w.id);
    }
    for (const quality of ['low', 'high']) {
      const { board, service: unit, block: bank } = checkBoard(doc, quality);
      assert.equal(unit.c.id, service.id);
      assert.equal(bank.c.id, block.id);
      assert.ok(board.buttons.some((b) => b.userData.control === source.id));
      board.dispose();
    }
  }
});
test('legacy v1 supplies get separate operable outlets without rewriting the saved circuit', () => {
  const raw = emptyDoc();
  for (let i = 1; i <= 9; i++) {
    raw.components.push(
      { type: 'source', id: 'c' + i, x: i * 120, y: 300 },
      { type: 'gauge', id: 'c' + (i + 10), x: i * 120, y: 100 },
    );
    raw.wires.push({ id: 'w' + i, a: ['c' + i, 0], b: ['c' + (i + 10), 0] });
  }
  const doc = validateDoc(raw),
    copy = structuredClone(doc);
  const { board, service, block } = checkBoard(doc, 'low');
  assert.equal(service.c.label, '0Z1');
  assert.equal(block.c.label, '0Z2');
  const taps = board.lines.filter(({ w }) => w.a[0] === block.c.id);
  assert.equal(new Set(taps.map(({ w }) => w.a[1])).size, 9);
  for (const { w, curve } of taps)
    assert.ok(curve.getPoint(0).distanceTo(board.byPort(w.a)) < 1e-6);
  for (let i = 1; i <= 9; i++) assert.ok(board.buttons.some((b) => b.userData.control === 'c' + i));
  const sim = initialState(doc);
  sim.off.c1 = true;
  const net = step(doc, sim, 0.01);
  board.update({ sim, net, running: true, colors: { vent: 0x123456, supply: 0xabcdef } });
  assert.equal(taps[0].mesh.material.color.getHex(), 0x123456);
  assert.equal(taps[1].mesh.material.color.getHex(), 0xabcdef);
  assert.deepEqual(doc, copy);
  assert.deepEqual(validateDoc(JSON.parse(JSON.stringify(doc))), copy);
  board.dispose();
});

test('partially built student supplies reuse the existing device in either tube direction', () => {
  for (const type of ['serviceUnit', 'distributor']) {
    const doc = emptyDoc();
    doc.components = [part('c1', 'source'), part('c2', type), part('c3', 'gauge')];
    doc.wires = [
      { id: 'w1', a: ['c2', 0], b: ['c1', 0] },
      { id: 'w2', a: ['c3', 0], b: ['c2', 1] },
    ];
    const { board, service, block } = checkBoard(doc, 'high');
    assert.equal((type === 'serviceUnit' ? service : block).c.id, 'c2');
    const feed = board.lines.find((l) => l.w.id === 'w2').w;
    assert.ok([feed.a, feed.b].some(([id, i]) => id === block.c.id && i > 0));
    assert.ok(board.buttons.some((b) => b.userData.control === 'c1'));
    board.dispose();
  }
});
