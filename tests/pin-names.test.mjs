import test from 'node:test';
import assert from 'node:assert/strict';
import { catalog } from '../dist/catalog.js';
import { symbol } from '../dist/symbols.js';
import { example } from '../dist/examples.js';

test('names of connection points stay upright and off the line, whichever way a part is turned', () => {
  let seen = 0;
  for (const [type, d] of Object.entries(catalog))
    for (const rotation of [0, 90, 180, 270]) {
      const drawing = symbol({ type, tag: 'X1', rotation }, { frame: 0 });
      for (const [whole, attributes, name] of drawing.matchAll(
        /<text ([^>]*class="(?:terminal-name|native-terminal-label|motor-pe-label)"[^>]*)>([^<]*)</g,
      )) {
        const at = (key) => Number(new RegExp(`(?:^|\\s)${key}="([^"]*)"`).exec(attributes)[1]),
          turned = Number(/rotate\((-?\d+)/.exec(attributes)?.[1] || 0),
          [x, y] = [at('x'), at('y')],
          where = `${type} ${name} ${rotation}: ${whole}`;
        assert.equal((rotation + turned) % 360, 0, `upright: ${where}`);
        const near = Math.min(...d.terminals.map(([a, b]) => Math.hypot(a - x, b - y)));
        assert.ok(near >= 6 && near < 20, `beside its point (${near}): ${where}`);
        seen++;
      }
    }
  assert.ok(seen > 1000, `${seen} names looked at`);
});

test('the four-terminal motor example: the earth wire runs straight to the motor', () => {
  const doc = example('motorSCL4'),
    earth = doc.components.find((c) => c.type === 'sim_sourcePE'),
    wire = doc.wires.find((w) => JSON.stringify(w).includes(earth.id));
  assert.deepEqual(wire.points || [], []);
});
