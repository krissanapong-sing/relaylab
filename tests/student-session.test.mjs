// What a student meets in a lesson (night review, 29 Dec 2026).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { component } from '../dist/catalog.js';
import { initialRuntime, step } from '../dist/engine.js';
import { example, examples } from '../dist/examples.js';
import { fileName, readCircuit } from '../dist/circuit-file.js';
import { placeDevice } from '../dist/split-button.js';

// parts [name, type, tag], links 'a0-b1'
function run(parts, links) {
  const d = { format: 'relaylab', version: 1, name: 't', components: [], wires: [] },
    by = {};
  for (const [name, type, tag] of parts) {
    const c = component(type, 0, 0, d.components);
    if (tag) c.tag = tag;
    d.components.push((by[name] = c));
  }
  links.split(' ').forEach((l, i) => {
    const [from, to] = l.split('-').map((s) => by[s.slice(0, -1)].id + ':' + s.at(-1));
    d.wires.push({ id: 'w' + i, from, to, points: [] });
  });
  const r = step(d, step(d, initialRuntime()), 0.1);
  assert.deepEqual(r.faults, []);
  return {
    text: r.notices.map((n) => n.message).join(' | '),
    powered: (n) => !!r.powered[by[n].id],
  };
}
const supply = [
    ['l', 'sim_sourceL1'],
    ['n', 'sim_sourceN'],
  ],
  lamps = [
    ['a', 'sim_lamp', 'H1'],
    ['b', 'sim_lamp', 'H2'],
  ];

test('two lamps in series are explained, two in parallel light without a message', () => {
  const series = run([...supply, ...lamps], 'l0-a0 a1-b0 b1-n0');
  assert.match(series.text, /H1 กับ H2 ต่ออนุกรมกัน/);
  assert.equal(series.powered('a'), false);
  const parallel = run([...supply, ...lamps], 'l0-a0 l0-b0 a1-n0 b1-n0');
  assert.equal(parallel.text, '');
  assert.ok(parallel.powered('a') && parallel.powered('b'));
});

test('a load wired on one side and a motor without PE are pointed out; the circuit still runs', () => {
  assert.match(run([...supply, lamps[0]], 'l0-a0').text, /H1 ต่อสายไว้ขั้วเดียว/);
  const motor = run(
    [
      ['s', 'sim_sourceL1L2L3'],
      ['m', 'sim_motor3ph', 'M1'],
    ],
    's0-m0 s1-m1 s2-m2',
  );
  assert.ok(motor.powered('m'));
  assert.match(motor.text, /M1 เดินอยู่แต่ยังไม่ได้ต่อ PE/);
});

test('no built-in example gives such a message, at rest or while it is operated', () => {
  for (const [kind] of examples) {
    const d = example(kind);
    let r = initialRuntime();
    for (let i = 0; i < 40; i++) {
      if (i % 8 === 4) {
        const c = d.components[(i * 7) % d.components.length];
        r.manual[c.id] = !r.manual[c.id];
      }
      r = step(d, r, 0.2);
      assert.deepEqual(r.notices, [], kind);
    }
  }
});

test('star and delta coils are interlocked: a stuck timer contact cannot pull both', () => {
  const d = example('star'),
    of = (tag, type) => d.components.find((c) => c.tag === tag && c.type === type),
    ends = (c, i) => c.id + ':' + i,
    joined = (a, b) =>
      d.wires.some((w) => (w.from === a && w.to === b) || (w.from === b && w.to === a));
  for (const [coil, other] of [
    ['KM2', 'KM3'],
    ['KM3', 'KM2'],
  ])
    assert.ok(
      joined(ends(of(other, 'sim_contactNC'), 1), ends(of(coil, 'sim_coil'), 0)),
      coil + ' runs through ' + other + ' NC',
    );
});

test('live supplies are placed with the terminal down, N and PE as drawn', () => {
  const d = { components: [], wires: [] };
  for (const [type, turn] of [
    ['sim_sourceL1', 180],
    ['sim_sourcePlus', 180],
    ['sim_sourceL1L2L3', 180],
    ['sim_sourceN', 0],
    ['sim_sourceNegative', 0],
    ['sim_sourcePE', 0],
  ])
    assert.equal(placeDevice(d, type, 0, 0).rotation, turn, type);
});

test('a broken file and a file of another subject are answered in plain Thai', () => {
  assert.throws(() => readCircuit('{oops', 'Pneumatics'), /ไฟล์เสียหาย/);
  assert.throws(
    () => readCircuit('{"format":"relaylab-pneumatic"}', 'Hydraulics'),
    /วิชา Pneumatics/,
  );
  assert.equal(
    readCircuit('{"format":"relaylab"}', 'Fundamentals Electrical / Motor Control').format,
    'relaylab',
  );
  assert.equal(fileName('งานที่ 1: A/B', '.png'), 'งานที่ 1 A B.png');
  assert.equal(fileName('', '.png'), 'RelayLab.png');
});

test('opening an example keeps the student circuit aside, and Pneumatics shows its reasons on the canvas', () => {
  const app = readFileSync(new URL('../dist/app.js', import.meta.url), 'utf8');
  assert.match(app, /onclick = \(\) => openExample\(b\.dataset\.example\)/);
  assert.match(app, /localStorage\.setItem\(MINE, snapshot\(\)\)/);
  for (const page of ['motor', 'fundamentals'])
    assert.match(
      readFileSync(new URL(`../dist/${page}.html`, import.meta.url), 'utf8'),
      /id="mineBtn"/,
    );
  const pneu = readFileSync(new URL('../dist/pneumatic-app.js', import.meta.url), 'utf8');
  assert.match(pneu, /net = step\(doc, sim, [^;]+;\s*showWarnings\(now\);/);
});
