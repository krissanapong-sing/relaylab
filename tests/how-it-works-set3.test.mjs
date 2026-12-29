// How it works, third set: the cards follow the live engines of the three pages and the Try it
// buttons, and the texts name the ports and contacts that the part has.
import test from 'node:test';
import assert from 'node:assert/strict';
import { drawingState, liveState, steps } from '../dist/how-it-works.js';
import {
  moreKind,
  moreControls,
  moreLocal,
  moreDrawings,
  stepText,
} from '../dist/how-it-works-more.js';
import {
  TYPES,
  defaultsFor,
  emptyDoc,
  validateDoc,
  initialState,
  step,
} from '../dist/pneumatic-model.js';
import { createPart } from '../dist/hydraulic-model.js';
import { simulation } from '../dist/hydraulic-runtime.js';

const part = (id, type, f = {}) => ({ id, type, x: 0, y: 0, ...defaultsFor(type), ...f });
const port = (type, name) => TYPES[type].ports.findIndex((q) => q[2] === name);
function run(doc, s, seconds) {
  let net;
  for (let t = 0; t < seconds - 1e-9; t += 0.02) net = step(doc, s, 0.02);
  return net;
}
const card = (doc, s, net, id, previous) => {
  const c = doc.components.find((x) => x.id === id);
  return drawingState(
    c,
    liveState('air', c, s, doc, { ports: net.ports, wireFlow: net.wireFlow }),
    previous,
  );
};

test('every Try it button reaches a drawing with finite geometry and a named step', () => {
  const stub = { hatch: '#4', steel: '#5', seal: '#6', paper: '#7', ink: '#8' };
  for (const k of ['rect', 'circle', 'line', 'label', 'motion', 'spring', 'arrow', 'wash'])
    stub[k] = (...a) => {
      for (const v of a) if (typeof v === 'number') assert.ok(Number.isFinite(v), k);
      return `<i>${a.join(' ')}</i>`;
    };
  stub.portColour = () => '#000000';
  const drawings = moreDrawings(stub),
    parts = [
      ...Object.keys(TYPES)
        .filter((type) => moreKind({ type, ...defaultsFor(type) }))
        .map((type) => ['air', part('p', type)]),
      ...['pilotCheck', 'flowControl', 'reducing'].map((t) => ['oil', createPart(t, 'p', 0, 0)]),
      ...['timerOn', 'timerOff', 'overload', 'rcd', 'mcb'].map((type) => [
        'motor',
        { id: 'p', type, delay: 2 },
      ]),
    ];
  assert.ok(parts.length > 25);
  for (const [page, c] of parts) {
    const kind = moreKind(c),
      keys = [];
    moreControls(c, (key) => (keys.push(key), ''));
    let local = moreLocal(c, null, {}),
      d = {};
    for (const key of keys) {
      local = moreLocal(c, key, local);
      d = drawingState(c, local, d);
      const svg = drawings[kind](c, d, local, { feed: '#1', out: '#2', idle: '#3' }, page);
      assert.doesNotMatch(svg, /NaN|undefined/, `${page} ${c.type} ${key}`);
      assert.ok(d.step >= 0 && d.step < steps[kind].length, `${c.type} ${key} step ${d.step}`);
    }
  }
});

test('step texts use the names on the part', () => {
  const all = (c, page) => steps[moreKind(c)].map((t) => stepText(c, t, page)).filter(Boolean);
  assert.equal(all({ type: 'regulator2' }, 'air').length, 2, 'no relief step without port 3');
  assert.equal(all({ type: 'regulator3' }, 'air').length, 3);
  assert.doesNotMatch(all({ type: 'limitNO' }, 'air').join(), /1–2|ขั้ว 2/);
  assert.doesNotMatch(all({ type: 'limitNC' }, 'air').join(), /1–4|ขั้ว 4/);
  assert.doesNotMatch(all({ type: 'pilotCheck' }, 'air').join(), / [ABX] /);
  assert.match(all({ type: 'pilotCheck' }, 'oil').join(), /จาก B ไป A/);
  assert.doesNotMatch(all({ type: 'timerOn' }, 'motor').join(), /15–1/);
});

test('live regulator: holds the set pressure, stays open when the supply is lower', () => {
  for (const [supply, expected] of [
    [6, 1],
    [3, 0],
  ]) {
    const d = emptyDoc();
    d.components = [
      part('c1', 'source', { pressure: supply }),
      part('c2', 'regulator2', { pressure: 4 }),
      part('c3', 'gauge'),
    ];
    d.wires = [
      { id: 'w1', a: ['c1', 0], b: ['c2', 0] },
      { id: 'w2', a: ['c2', 1], b: ['c3', 0] },
    ];
    const doc = validateDoc(d),
      s = initialState(doc);
    assert.equal(card(doc, s, run(doc, s, 0.2), 'c2').step, expected);
  }
});

test('live control circuit: limit switch, sensor supply and timer follow the solver', () => {
  const d = emptyDoc();
  d.components = [
    part('c1', 'double', { label: '1.0' }),
    part('c2', 'supply24'),
    part('c3', 'supply0'),
    part('c4', 'limitNO', { label: 'S1.3', sensor: '1.0', sensorAt: 'start' }),
    part('c5', 'timerOn', { label: 'K1T', delay: 1 }),
    part('c6', 'proxInductive', { label: 'S2', sensor: '1.0', sensorAt: 'start' }),
  ];
  d.wires = [
    { id: 'w1', a: ['c2', 0], b: ['c4', 0] },
    { id: 'w2', a: ['c4', 1], b: ['c5', 0] },
    { id: 'w3', a: ['c5', 1], b: ['c3', 0] },
  ];
  const doc = validateDoc(d),
    s = initialState(doc);
  let net = run(doc, s, 0.5);
  assert.equal(card(doc, s, net, 'c4').step, 1, 'rod at the switch');
  let timer = card(doc, s, net, 'c5');
  assert.equal(timer.step, 1);
  assert.ok(timer.fill > 0.3 && timer.fill < 0.7);
  const sensor = card(doc, s, net, 'c6');
  assert.ok(sensor.dead && sensor.step === -1, 'object there but no supply');
  assert.match(sensor.note, /ไม่มีไฟเลี้ยง/);
  net = run(doc, s, 0.8);
  timer = card(doc, s, net, 'c5', timer);
  assert.deepEqual([timer.step, timer.paths], [2, ['NO']]);
});

test('live hydraulics: the compensated valve holds the flow and the reducing valve the pressure', () => {
  const c = (type, id, f) => ({ ...createPart(type, id, 0, 0), ...f });
  const flow = { live: true, pressure: [50, 20], flow: { v: 10 } };
  const v = c('flowControl', 'v', { flow: 10 });
  const live = (p, q) =>
    liveState('oil', v, { pressure: { 'v:0': p[0], 'v:1': p[1] }, flow: { v: q } });
  assert.equal(drawingState(v, live(flow.pressure, 10)).step, 1);
  assert.equal(drawingState(v, live([22, 20], 6)).step, 0);
  assert.equal(drawingState(v, live([0, 20], 0)).step, -1);
  const doc = {
    components: [
      c('powerUnit', 'u', { pressure: 100 }),
      c('reducing', 'r', { pressure: 40 }),
      c('gauge', 'g'),
    ],
    wires: [
      { id: 'a', a: ['u', 0], b: ['r', 0] },
      { id: 'b', a: ['r', 1], b: ['g', 0] },
    ],
  };
  const sim = simulation(doc);
  sim.run();
  for (let i = 0; i < 40; i++) sim.advance(0.05, 1);
  const r = drawingState(doc.components[1], liveState('oil', doc.components[1], sim.state, doc));
  assert.equal(r.step, 1);
  assert.match(r.text, /^(39|40) \/ 40 bar$/);
});

test('breakers and overload show the contact position and the residual-current fault', () => {
  const live = (type, net, faults = []) =>
    drawingState({ id: 'q', type }, liveState('motor', { id: 'q', type }, { faults }, {}, net));
  assert.deepEqual(live('mcb', { closed: true }).paths, ['on']);
  assert.equal(live('mcb', { closed: false }).text, 'OFF');
  assert.equal(live('overload', { closed: false }).step, 2);
  assert.equal(live('rcd', { closed: true }).step, 0);
  assert.equal(
    live('rcd', { closed: true }, [{ node: 'q:0', trip: 'q', message: 'Q1 ตัดวงจร: กระแสไม่สมดุล' }])
      .step,
    2,
  );
});

test('a pressurised line without consumption is shown as balanced, a moving cylinder as flow', () => {
  const d = emptyDoc();
  d.components = [
    part('c1', 'source'),
    part('c2', 'regulator2', { pressure: 3 }),
    part('c3', 'single', { label: 'A', stroke: 400 }),
  ];
  d.wires = [
    { id: 'w1', a: ['c1', 0], b: ['c2', 0] },
    { id: 'w2', a: ['c2', 1], b: ['c3', 0] },
  ];
  const doc = validateDoc(d),
    s = initialState(doc);
  const moving = card(doc, s, run(doc, s, 0.08), 'c2');
  assert.ok((s.position.c3 || 0) < 1);
  assert.deepEqual(moving.paths, ['12']);
  const still = card(doc, s, run(doc, s, 4), 'c2');
  assert.equal(s.position.c3, 1);
  assert.deepEqual([still.step, still.paths, still.text], [1, [], 'Balanced']);
});
