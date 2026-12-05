import { test } from 'node:test';
import assert from 'node:assert/strict';
import { catalog, groups, listedCatalog, component } from '../dist/catalog.js';
import { symbol } from '../dist/symbols.js';
import { initialRuntime, step, validateDocument } from '../dist/engine.js';
import { example } from '../dist/examples.js';
test('categories follow the path of power, in this exact order', () =>
  assert.deepEqual(groups, [
    'All',
    'Sources',
    'Circuit Protection',
    'Motor Protection',
    'Switches & Pushbuttons',
    'Contactors',
    'Coils, Relays & Timers',
    'Contacts',
    'Sensors',
    'Motors',
    'Lamps & Signals',
    'Machine Loads',
    'Metering',
    'Building Wiring',
    'Wiring & Annotation',
  ]));
test('the six native motors appear in the order observed in Simurelay', () =>
  assert.deepEqual(
    listedCatalog()
      .filter((d) => d.group === 'Motors' && d.reference)
      .map((d) => d.refName),
    ['motor1ph', 'motor3ph', 'motorStarDelta', 'motorTwoSpeeds', 'motorDhalander', 'motorDC'],
  ));
test('sensor subtypes remain in native Switches category', () => {
  for (const d of listedCatalog().filter((d) => d.refName.startsWith('roller')))
    assert.equal(d.group, 'Switches & Pushbuttons');
});
test('motor DC polarity, frame and textual direction agree with native + to X1 observation', () => {
  const d = example('motorDC');
  validateDocument(d);
  const m = d.components.find((c) => c.type === 'sim_motorDC'),
    s = d.components.find((c) => c.type === 'sim_switchCrossover');
  let r = initialRuntime();
  r.manual[s.id] = 1;
  r = step(d, r);
  assert.equal(r.frames[m.id], 1);
  assert.equal(r.motorStates[m.id], 'หมุนทวนเข็ม');
  assert.ok(symbol(m, { frame: r.frames[m.id], on: true }).includes('↺ CCW'));
  r.manual[s.id] = 0;
  r = step(d, r);
  assert.equal(r.frames[m.id], 2);
  assert.equal(r.motorStates[m.id], 'หมุนตามเข็ม');
  assert.ok(symbol(m, { frame: r.frames[m.id], on: true }).includes('↻ CW'));
  assert.equal(r.faults.length, 0);
});
test('every directional motor frame uses solid red native geometry without layered outlines', () => {
  for (const name of ['motorDC', 'motor3ph', 'motorStarDelta', 'motorDhalander', 'motorTwoSpeeds'])
    for (const frame of name === 'motorDC' || name === 'motor3ph' ? [1, 2] : [1, 2, 3, 4]) {
      const c = component('sim_' + name, 0, 0),
        html = symbol(c, { frame, on: true });
      assert.match(
        html,
        /class="motor-arrow"[^>]*fill="#ff0000"[^>]*stroke="none"[^>]*stroke-width="0"/,
      );
      assert.ok(!html.includes('motor-arrow-halo'));
      assert.ok(html.includes('motor-direction-label'), name + frame);
    }
});
test('rotation keeps arrowheads and arcs on a shared motor-center pivot', () => {
  for (const name of ['motorDC', 'motor3ph', 'motorStarDelta'])
    for (const rotation of [90, 180, 270]) {
      const c = component('sim_' + name, 0, 0);
      c.rotation = rotation;
      const d = catalog[c.type],
        html = symbol(c, { frame: 1, on: true }),
        pivot = `rotate(${-rotation} ${d.reference.info.width / 2} ${d.reference.info.height / 2})`;
      assert.ok(html.includes(pivot), name + rotation);
      assert.ok(html.includes('data-fixed-center='));
    }
});
