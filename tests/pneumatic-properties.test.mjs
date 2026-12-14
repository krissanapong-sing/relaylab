import test from 'node:test';
import assert from 'node:assert/strict';
import { example, validateDoc } from '../dist/pneumatic-model.js';
import { cylinderLabels, cylinderOptions } from '../dist/pneumatic-properties.js';

test('cylinder choices follow sheet order and reflect renames, additions and deletions', () => {
  const parts = [
    { type: 'double', label: 'B' },
    { type: 'valve32', label: 'V' },
    { type: 'single', label: 'A' },
  ];
  assert.deepEqual(cylinderLabels(parts), ['B', 'A']);
  assert.equal(
    cylinderOptions(cylinderLabels(parts), 'a'),
    '<option value="">— none —</option><option value="B">B</option><option value="A" selected>A</option>',
  );
  parts.shift();
  parts[1].label = 'C';
  parts.push({ type: 'double', label: 'D' });
  assert.deepEqual(cylinderLabels(parts), ['C', 'D']);
  assert.equal(cylinderOptions([], ''), '<option value="" selected>— none —</option>');
});

test('a missing cylinder remains selected with its original stored value', () => {
  assert.equal(
    cylinderOptions(['A'], 'B'),
    '<option value="">— none —</option><option value="A">A</option><option value="B" selected>B (not found)</option>',
  );
});

test('the sequence example retains its roller valve assignments when loaded', () => {
  const { components } = validateDoc(example('sequence'));
  const labels = cylinderLabels(components);
  const rollers = components.filter((c) => c.sensor);
  assert.deepEqual(
    rollers.map((c) => [c.label, c.sensor, c.sensorAt]),
    [
      ['1S2', '1A1', 'end'],
      ['2S1', '2A1', 'start'],
      ['2S2', '2A1', 'end'],
      ['1S1', '1A1', 'start'],
    ],
  );
  for (const c of rollers)
    assert.ok(
      cylinderOptions(labels, c.sensor).includes(
        `value="${c.sensor}" selected>${c.sensor}</option>`,
      ),
    );
});

test('semi-rotary actuators are offered too, since sensors can detect them', () => {
  const parts = [
    { type: 'semiRotary', label: '2A1' },
    { type: 'double', label: '1A1' },
  ];
  assert.deepEqual(cylinderLabels(parts), ['2A1', '1A1']);
});
