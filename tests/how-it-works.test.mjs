import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { drawingState, liveState, steps, valve52Geometry } from '../dist/how-it-works.js';
import { boxes, TYPES } from '../dist/pneumatic-model.js';
const read = (file) => readFileSync(new URL('../' + file, import.meta.url), 'utf8');

test('the Thai steps are verbatim and ordered as in the technical spec', () => {
  const rows = read('docs/how-it-works/spec.md')
    .split('\n')
    .filter((line) => line.startsWith('|') && /[ก-๙]/.test(line));
  assert.deepEqual(
    Object.values(steps).flat(),
    rows.map((line) => line.split('|').at(-2).trim()),
  );
});

test('3/2 rest, press, release and mirrored 3/2 agree with the page symbol', () => {
  const c = { type: 'valve32', rightSpring: true };
  let d = drawingState(c);
  for (const [cell, step, path, move] of [
    [1, 0, 'AR', -1],
    [0, 1, 'PA', 1],
    [1, 2, 'AR', -1],
  ]) {
    d = drawingState(c, { cell }, d);
    assert.deepEqual([d.step, d.paths, d.move], [step, [path], move]);
  }
  for (const normal of ['NC', 'NO'])
    for (const cell of [0, 1]) {
      const part = { ...c, normal };
      assert.deepEqual(
        drawingState(part, { cell }).paths,
        boxes(part)[cell].map((p) => p.join('')),
      );
    }
});
test('5/2 ports match the symbol and the left actuator shifts both grooves one pitch right', () => {
  const c = { type: 'valve52', rightSpring: true };
  const rest = valve52Geometry(drawingState(c));
  const pressed = valve52Geometry(drawingState(c, { cell: 0, signal: true }));
  assert.equal(rest.ports.map(([name]) => name).join(''), 'RAPBS');
  for (const [name, , top, index] of rest.ports) {
    const [, y, letter] = TYPES.valve52.ports[index];
    assert.deepEqual([name, top], [letter, y < 0]);
  }
  const grooves = ({ lands, shift, ports }) =>
    lands.slice(1).map(([right], i) =>
      ports
        .filter(([, x]) => x > lands[i][0] + shift && x < right + shift)
        .map(([name]) => name)
        .join(''),
    );
  assert.ok(rest.shift < 0 && pressed.shift > 0);
  assert.equal(pressed.shift - rest.shift, rest.ports[1][1] - rest.ports[0][1]);
  assert.deepEqual(grooves(rest), ['RA', 'PB']);
  assert.deepEqual(grooves(pressed), ['AP', 'BS']);
  assert.deepEqual(rest.routes, [
    ['PB', 'M280 176V92H344V42'],
    ['AR', 'M216 42V92H152V176'],
  ]);
  assert.deepEqual(pressed.routes, [
    ['PA', 'M280 176V92H216V42'],
    ['BS', 'M344 42V92H408V176'],
  ]);
});
test('5/2 spring sides, selected cells and bistable release in both directions', () => {
  for (const cell of [0, 1]) {
    const c = { type: 'valve52' };
    const d = drawingState(c, { cell, signal: true });
    assert.deepEqual(d.paths, cell ? ['PB', 'AR'] : ['PA', 'BS']);
    assert.equal(d.move, cell ? -1 : 1);
    const held = drawingState(c, { cell, signal: false }, d);
    assert.equal(held.step, 2);
    assert.deepEqual(held.paths, d.paths);
    assert.deepEqual(valve52Geometry(held), valve52Geometry(d));
    assert.equal(drawingState({ ...c, leftSpring: !cell, rightSpring: !!cell }).cell, cell);
  }
});
test('4/3 all five neutral groups and both solenoids', () => {
  for (const [centre, paths] of Object.entries({
    Closed: [],
    'Pump recirculation': ['PT'],
    H: ['PABT'],
    'Power lines exhausted': ['ABT'],
    'By-pass': ['PAB'],
  })) {
    const c = { type: 'valve43', centre };
    for (const [cell, move, open] of [
      ['C', 0, paths],
      ['L', 1, ['PA', 'BT']],
      ['R', -1, ['PB', 'AT']],
    ]) {
      const d = drawingState(c, { cell });
      assert.deepEqual([d.move, d.paths], [move, open]);
    }
  }
});
test('double cylinder extension, return and end stop', () => {
  for (const [x, v, paths, step] of [
    [0.3, 1, ['A+', 'B-'], 0],
    [0.6, -1, ['B+', 'A-'], 1],
    [1, 0, [], 2],
  ]) {
    const d = drawingState({ type: 'double' }, { x, v });
    assert.deepEqual([d.paths, d.move, d.step], [paths, x, step]);
  }
});
test('flow control throttles forward and permits the parallel check on reverse', () => {
  for (const [type, a, b] of [
    ['oneWay', 'AB', 'BA'],
    ['flowControl', '12', '21'],
  ]) {
    const c = { type, opening: 40 };
    assert.deepEqual(drawingState(c, { q: 1 }).paths, [a + ' needle']);
    assert.deepEqual(drawingState(c, { q: -1 }).paths, [b + ' needle', b + ' check']);
  }
});
test('relief below setting, cracking, full flow and both simulator keys', () => {
  for (const type of ['relief', 'powerUnit']) {
    const c = { type, id: 'v', pressure: 60, flow: 10 };
    assert.deepEqual(drawingState(c, { p: 59 }).paths, []);
    assert.deepEqual(drawingState(c, { p: 60 }).paths, ['PT']);
    for (const q of [0, 3, 10]) {
      const s = liveState(
        'oil',
        c,
        { pressure: { 'v:0': 60 }, flow: { [type === 'relief' ? 'v' : 'v:relief']: q } },
        { components: [{ type: 'pump', flow: 10 }] },
      );
      const d = drawingState(c, s);
      assert.deepEqual([s.p, d.move, d.step], [60, q / 10, q === 0 ? 0 : q === 10 ? 2 : 1]);
    }
  }
});
test('live relay tags, contacts and return on both pages', () => {
  for (const type of ['relay', 'coil', 'contactor']) {
    const c = { type, label: 'k1', tag: 'KM1' };
    let d = {};
    for (const [on, step] of [
      [false, 0],
      [true, 1],
      [false, 2],
    ]) {
      const s =
        type === 'relay'
          ? liveState('air', c, { relay: { K1: on } })
          : liveState('motor', c, { tags: { KM1: on } });
      d = drawingState(c, s, d);
      assert.deepEqual([d.step, d.paths, d.move], [step, [on ? 'NO' : 'NC'], Number(on)]);
    }
  }
});
test('live spool, position, pressure and flow come from the selected part', () => {
  const get = (page, type, s) => liveState(page, { type, id: 'v', stroke: 200 }, s);
  const air = {
    valve: { v: 0 },
    position: { v: 0.3 },
    motion: { v: 1 },
    pressure: { 'v:0': 5, 'v:1': 2 },
  };
  const oil = {
    cell: { v: 'R' },
    x: { v: 70 },
    v: { v: -0.2 },
    pressure: { 'v:0': 60 },
    flow: { v: -6 },
  };
  assert.equal(get('air', 'valve52', air).cell, 0);
  assert.equal(get('air', 'double', air).x, 0.3);
  assert.equal(get('air', 'flowControl', air).q, 3);
  assert.equal(get('oil', 'valve43', oil).cell, 'R');
  assert.equal(get('oil', 'double', oil).x, 0.35);
  assert.equal(get('oil', 'double', oil).v, -0.2);
  assert.equal(get('oil', 'oneWay', oil).q, -6);
  assert.equal(get('oil', 'valve43', oil).pressure[0], 60);
});
test('the renderer is imported only by the launch button click handler', () => {
  for (const f of [
    'app.js',
    'pneumatic-app.js',
    'hydraulic-app.js',
    'pneumatics.html',
    'hydraulics.html',
    'motor.html',
    'index.html',
  ])
    assert.doesNotMatch(read('dist/' + f), /how-it-works\.js/);
  assert.match(
    read('dist/cutaway-buttons.js'),
    /onclick = async [^]*?await import\('\.\/how-it-works\.js/,
  );
});
