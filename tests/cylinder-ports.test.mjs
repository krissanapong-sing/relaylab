import test from 'node:test';
import assert from 'node:assert/strict';
import { symbol as air, rodStops } from '../dist/pneumatic-symbols.js';
import { symbol as oil } from '../dist/hydraulic-symbols.js';
import { createPart } from '../dist/hydraulic-model.js';

// Pistons as drawn: rectangles over the whole bore, narrower than the tube itself.
function pistons(drawing, bore) {
  return [...drawing.matchAll(/<rect ([^>]*)>/g)]
    .map(([, a]) => {
      const n = (k) => Number(new RegExp(`(?:^|\\s)${k}="([^"]*)"`).exec(a)?.[1]);
      return { x: n('x'), w: n('width'), h: n('height') };
    })
    .filter((r) => r.h >= bore && r.w <= 20)
    .map((r) => [r.x, r.x + r.w]);
}
const steps = [0, 0.25, 0.5, 0.75, 1];

test('a cylinder port never opens under the piston or into the wrong chamber', () => {
  const bores = { single: 48, double: 48, reverseSingle: 44, throughRod: 44, twinSingle: 80 };
  bores.twinDouble = 80;
  for (const [type, bore] of Object.entries(bores))
    for (const p of steps) {
      const part = { id: 'x', type, label: 'A1', stroke: 200 },
        found = pistons(air(part, { position: { x: p } }), bore);
      assert.equal(found.length, 1, `${type}: one piston`);
      const [left, right] = found[0];
      // the reversed cylinder has a vent, not a port, on the left
      assert.ok(
        (left > -40 || type === 'reverseSingle') && right < 40,
        `${type} at ${p}: piston ${left}…${right}`,
      );
    }
  for (const type of ['single', 'double', 'doubleCushion', 'throughRod'])
    for (const p of steps) {
      const part = createPart(type, 'x', 0, 0),
        [[left, right]] = pistons(
          oil(part, { state: { x: { x: p * part.stroke }, p: {}, angle: {}, flow: {} } }),
          48,
        );
      assert.ok(left > -40 && right < 40, `hydraulic ${type} at ${p}: ${left}…${right}`);
    }
});

test('multiple position cylinder: M feeds the output piston, the wall is on its other side', () => {
  for (const p of steps) {
    const drawing = air(
        { id: 'x', type: 'multiPosition', label: 'A1', stroke: 200, mid: 100 },
        { position: { x: p }, stages: { x: [Math.min(0.5, p), p] } },
      ),
      [stop, output] = pistons(drawing, 36),
      wall = Number(/M(-\d+) -18H(-\d+)V-3/.exec(drawing)[1]);
    assert.ok(stop[0] > -80, 'A opens left of the stop piston');
    assert.ok(stop[1] <= wall, `stop piston stays left of the wall (${stop[1]} ${wall})`);
    assert.ok(wall < -20 && output[0] > -20, 'M opens between the wall and the output piston');
    assert.ok(output[1] < 80, 'B opens right of the output piston');
  }
});

test('limit switch marks stand where the rod tip is drawn', () => {
  const types = ['single', 'double', 'reverseSingle', 'throughRod', 'twinSingle', 'twinDouble'];
  for (const type of [...types, 'multiPosition'])
    for (const p of [0, 1]) {
      const drawing = air(
          { id: 'x', type, label: 'A1', stroke: 200, mid: 100 },
          { position: { x: p }, stages: { x: [p / 2, p] } },
        ),
        tip = Math.max(
          ...[...drawing.matchAll(/<rect x="([^"]+)" y="[^"]+" width="([^"]+)"/g)]
            .map((m) => Number(m[1]) + Number(m[2]))
            .filter((x) => Number.isFinite(x)),
        );
      assert.equal(tip, rodStops(type)[p], `${type} at ${p}`);
    }
});
