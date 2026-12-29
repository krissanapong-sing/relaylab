import test from 'node:test';
import assert from 'node:assert/strict';
import { symbol as air } from '../dist/pneumatic-symbols.js';
import { symbol as oil } from '../dist/hydraulic-symbols.js';
import { createPart } from '../dist/hydraulic-model.js';

test('closed pressure valves: the arrow stands on the pilot side, away from the spring', () => {
  for (const type of ['relief', 'sequence', 'reliefPilot', 'reliefPilotY']) {
    const drawing = oil(createPart(type, 'x', 0, 0));
    assert.match(drawing, /M-13 24L-13 -24|M-13 24V-24|x1="-13"/, type);
    assert.doesNotMatch(drawing, /M13 24L13 -24|M13 24V-24|x1="13" y1="24"/, type);
  }
});

test('stepper modules: the lines A and P meet a port of the working cell', () => {
  for (const type of ['stepperTAA', 'stepperTAB'])
    for (const on of [false, true]) {
      const drawing = air({ id: 'x', type, label: '1V1' }, { devices: { x: { on } } }),
        shift = Number(/translate\((-?\d+) 0\)"><path d="M-20 -10H20/.exec(drawing)[1]);
      // the lines run on x = 0; the left cell has its arrow at -15, the right cell its port at 5
      assert.equal(shift + (on ? -15 : 5), 0, `${type} ${on ? 'on' : 'off'}`);
    }
  // TAB is the last step of a chain and starts switched on
  assert.match(air({ id: 'x', type: 'stepperTAB', initial: 'Right' }), /translate\(15 0\)/);
  assert.match(air({ id: 'x', type: 'stepperTAA', initial: 'Left' }), /translate\(-5 0\)/);
});

test('two-hand block: the two-pressure valve feeds the open way of the 3/2 valve', () => {
  const drawing = air({ id: 'x', type: 'twoHandZSB', label: '1V1' });
  assert.match(drawing, /M-47 11V8/); // out of the two-pressure valve
  assert.match(drawing, /M-47 -8V-9\.5/); // on to the quick exhaust valve
  assert.match(drawing, /x1="-47"[^>]*y1="8"|M-47 8/); // the arrow between them
});
