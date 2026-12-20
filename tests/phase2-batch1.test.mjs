import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TYPES,
  LIBRARY,
  defaultsFor,
  emptyDoc,
  validateDoc,
  initialState,
  solve,
  step,
  portLabel,
  portPressures,
} from '../dist/pneumatic-model.js';
import { symbol } from '../dist/pneumatic-symbols.js';
import { buildBoard } from '../dist/pneumatic-board3d.js';

const supplies = ['compressor', 'compressorAdjustable'];
const inline = [
  'reservoir2',
  'filter',
  'filterManual',
  'filterAuto',
  'separator',
  'separatorAuto',
  'lubricator',
  'cooler',
  'dryer',
];
const relieving = ['regulator3', 'regulator3Adjustable'];
const regulators = ['regulator2', 'regulator2Adjustable', 'regulatorGauge', ...relieving];
const open = ['pilotCheck', 'pilotCheckSpring'],
  close = ['pilotClose', 'pilotCloseSpring'];
const restrictions = ['nozzle', 'orifice', 'orificeAdjustable'];
const drawings = ['text', 'rectangle', 'ellipse'];
const parts = [
  ...supplies,
  'reservoir',
  ...inline,
  ...regulators,
  'springCheck',
  ...open,
  ...close,
  ...restrictions,
  ...drawings,
];
const part = (type, id = 'c' + (10 + parts.indexOf(type)), options = {}) => ({
  type,
  id,
  x: 100,
  y: 100,
  ...defaultsFor(type, true),
  ...options,
});
const wire = (id, a, b) => ({ id, a, b });
const doc = (components, wires = []) => ({ ...emptyDoc(), components, wires });
const roundTrip = (d) => validateDoc(JSON.parse(JSON.stringify(d)));
for (const type of parts)
  test(type + ' defaults, preview and numbered ports', () => {
    const c = part(type);
    assert.ok(LIBRARY().some((e) => e.key === type && e.th && e.hint));
    assert.deepEqual(roundTrip(doc([c])).components[0], c);
    const labels = drawings.includes(type)
      ? []
      : supplies.includes(type) || type === 'reservoir'
        ? ['1']
        : [
            '1',
            '2',
            ...(relieving.includes(type)
              ? ['3']
              : open.includes(type)
                ? ['21']
                : close.includes(type)
                  ? ['10']
                  : []),
          ];
    assert.deepEqual(
      TYPES[type].ports.map((_, i) => portLabel(c, i)),
      labels,
    );
    for (const mini of [true, false]) {
      const svg = symbol(c, {}, mini);
      assert.doesNotMatch(svg, /NaN|undefined/);
      assert.match(svg, /<(path|circle|rect|ellipse|text|line)\b/);
      assert.equal((svg.match(/data-port=/g) || []).length, mini ? 0 : labels.length);
    }
  });
function rig(type, reverse = false, pilot = false, options = {}) {
  const components = [part('source', 'c1'), part(type, 'c2', options), part('gauge', 'c3')],
    wires = [wire('w1', ['c1', 0], ['c2', +reverse]), wire('w2', ['c2', +!reverse], ['c3', 0])];
  if (pilot) {
    components.push(part('compressor', 'c4'));
    wires.push(wire('w3', ['c4', 0], ['c2', 2]));
  }
  return roundTrip(doc(components, wires));
}
function read(d, s = initialState(d)) {
  const net = solve(d, s);
  portPressures(d, s, net);
  return { net, bar: s.pressure['c3:0'], factor: net.air.get('c3:0') };
}
test('compressors supply a single-port reservoir and switch off', () => {
  for (const type of supplies) {
    const d = doc([part(type, 'c1'), part('reservoir', 'c5')], [wire('w1', ['c1', 0], ['c5', 0])]),
      s = initialState(d);
    assert.equal(d.components[0].pressure, 6);
    assert.equal(solve(d, s).supplyPressure.get('c5:0'), 6);
    s.off.c1 = true;
    assert.equal(solve(d, s).ports['c5:0'], 'vent');
    d.components[0].pressure = 11;
    assert.throws(() => roundTrip(d));
  }
});
test('reservoir and treatment stages pass air freely both ways', () => {
  for (const type of inline)
    for (const reverse of [false, true]) assert.equal(read(rig(type, reverse)).factor, 1, type);
});
test('regulators cap forward pressure, allow reverse flow and reject >10 bar', () => {
  for (const type of regulators) {
    const d = rig(type);
    assert.equal(d.components[1].pressure, 4);
    assert.equal(read(d).bar, 4, type);
    d.components[0].pressure = 2;
    assert.equal(read(d).bar, 2);
    assert.equal(
      read(rig(type, true, false, relieving.includes(type) ? { plugs: { 2: 'plug' } } : {})).bar,
      6,
    );
    d.components[1].pressure = 10.1;
    assert.throws(() => roundTrip(d));
  }
});
test('relief path follows port 3 and shuts at the setting', () => {
  for (const type of relieving) {
    const d = rig(type, true);
    assert.equal(read(d).net.out.has('c2:1'), true);
    d.components[0].pressure = 4;
    assert.equal(read(d).net.out.has('c2:1'), false);
    d.components[0].pressure = 6;
    d.components.push(part('gauge', 'c6'));
    d.wires.push(wire('w3', ['c2', 2], ['c6', 0]));
    assert.equal(read(d).net.out.has('c2:1'), false);
    assert.equal(read(d).net.air.has('c6:0'), true);
  }
});
test('check direction, pilot release and blocking', () => {
  for (const type of ['springCheck', ...open, ...close]) {
    assert.equal(read(rig(type)).bar, 6);
    assert.equal(read(rig(type, true)).bar, 0);
    if (type === 'springCheck') continue;
    for (const reverse of [true, false]) {
      const d = rig(type, reverse, true),
        s = initialState(d);
      assert.equal(read(d, s).factor, open.includes(type) ? 1 : undefined, type);
      s.off.c4 = true;
      assert.equal(read(d, s).factor, reverse ? undefined : 1, type);
    }
  }
});
test('restrictions slow cylinder extension relative to a plain tube', () => {
  function travel(type) {
    const d = type
      ? rig(type)
      : doc([part('source', 'c1'), part('single', 'c3')], [wire('w1', ['c1', 0], ['c3', 0])]);
    if (type) d.components[2] = part('single', 'c3');
    const s = initialState(d);
    for (let i = 0; i < 10; i++) step(d, s, 0.01);
    return s.position.c3;
  }
  const full = travel();
  for (const type of restrictions) {
    assert.equal(read(rig(type, true)).factor, 0.3);
    const x = travel(type);
    assert.ok(x > 0 && x < full, type);
  }
  assert.equal(read(rig('orificeAdjustable', false, false, { opening: 75 })).factor, 0.75);
});
test('annotations persist without solver nodes or board bodies', () => {
  const d = doc(drawings.map((t) => part(t)));
  d.components[0].text = 'A < B\nทดสอบ';
  Object.assign(d.components[1], { width: 240, height: 100, dashed: true });
  assert.deepEqual(roundTrip(d).components, d.components);
  assert.match(symbol(d.components[0]), /A &lt; B.*<tspan.*ทดสอบ/);
  assert.match(symbol(d.components[1]), /stroke-dasharray/);
  assert.deepEqual(solve(d, initialState(d)).ports, {});
  const board = buildBoard(doc(parts.map((t) => part(t))));
  try {
    // Drawing parts have no body; compressors join the board's single air supply (like the
    // source symbol), so they get no body of their own either.
    for (const t of parts)
      assert.equal(board.terminals.has(part(t).id), !drawings.includes(t) && !TYPES[t].supply, t);
  } finally {
    board.dispose();
  }
});
test('pilot and working lines round trip, absent line stays absent', () => {
  const d = rig('filter');
  assert.ok(!('line' in roundTrip(d).wires[0]));
  for (const line of ['working', 'pilot']) {
    d.wires[0].line = line;
    assert.equal(roundTrip(d).wires[0].line, line);
    assert.equal(read(d).bar, 6);
  }
  d.wires[0].line = 'invalid';
  assert.throws(() => roundTrip(d));
});
