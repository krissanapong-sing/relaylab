import test from 'node:test';
import assert from 'node:assert/strict';
import { example } from '../dist/hydraulic-examples.js';
import { symbol } from '../dist/hydraulic-symbols.js';
import {
  simulation,
  reliefSetting,
  flowingPipes,
  pipeColour,
  colours,
} from '../dist/hydraulic-runtime.js';

test('Run, speed scaling, frame cap, pause and fresh reset preserve the drawing', () => {
  const d = example('closed'),
    before = JSON.stringify(d),
    sim = simulation(d);
  sim.advance(1, 1);
  assert.equal(sim.state.t, 0);
  sim.run();
  sim.advance(0.1, 0.1);
  assert.ok(Math.abs(sim.state.t - 0.01) < 1e-9);
  sim.advance(1, 0.5);
  assert.ok(Math.abs(sim.state.t - 0.06) < 1e-9);
  sim.pause();
  sim.advance(0.03, 1);
  assert.equal(sim.samples.length, 2);
  assert.equal(sim.samples[1].t, sim.state.t);
  assert.equal(simulation(d).samples.length, 0);
  assert.equal(JSON.stringify(d), before);
});

test('held solenoids move the selected cell between fixed ports and record displacement', () => {
  const d = example('closed'),
    sim = simulation(d),
    c = d.components.find((c) => c.type === 'valve43');
  const drawing = () => symbol(c, { ...sim, scale: 0.5 });
  sim.run();
  sim.press(c, 'left', 1);
  sim.advance(0.05, 1);
  assert.equal(sim.pressed[c.id + ':left'], true);
  assert.match(drawing(), /data-cell="L" transform="translate\(80 0\)"/);
  assert.ok(sim.samples.at(-1).x[d.components.find((p) => p.type === 'double').id] > 0);
  sim.release(1);
  sim.advance(0.05, 1);
  assert.deepEqual(sim.pressed, {});
  assert.match(drawing(), /data-cell="C" transform="translate\(0 0\)"/);
  sim.press(c, 'right', 2);
  sim.advance(0.05, 1);
  assert.match(drawing(), /data-cell="R" transform="translate\(-80 0\)"/);
  sim.pause();
  assert.deepEqual(sim.pressed, {});
});

test('lever and detent latch until a second tap, pilot and detent symbols are passive', () => {
  for (const [leftAct, rightAct] of [
    ['Lever', 'None'],
    ['Pushbutton', 'Detent'],
    ['Solenoid', 'Detent'],
  ]) {
    const d = example('double'),
      c = d.components.find((c) => c.type === 'valve42');
    Object.assign(c, { leftAct, rightAct });
    const sim = simulation(d);
    sim.run();
    sim.press(c, 'left', 5);
    sim.release(5);
    sim.advance(0.02, 1);
    assert.equal(sim.state.cell[c.id], 'L');
    assert.ok(sim.latched.has(c.id + ':left'));
    sim.press(c, 'left', 6);
    sim.press(c, 'right', 7);
    c.leftAct = 'Hydraulic pilot';
    sim.press(c, 'left', 8);
    assert.deepEqual(sim.pressed, {});
  }
});

test('pressure thresholds, relief selection, return circulation and idle gauge branch', () => {
  const limit = reliefSetting({
    components: [
      { type: 'relief', pressure: 40 },
      { type: 'powerUnit', pressure: 100 },
      { type: 'reducing', pressure: 200 },
    ],
  });
  assert.equal(limit, 100);
  assert.equal(pipeColour(90, false, limit), colours.high);
  assert.equal(pipeColour(89, true, limit), colours.pressure);
  assert.equal(pipeColour(1.9, true, limit), colours.pressure); // unloaded cylinder supply
  assert.equal(pipeColour(1, true, limit), colours.return);
  assert.equal(pipeColour(1, false, limit), colours.idle);
  assert.equal(pipeColour(3, false, 0), colours.pressure);
  for (const [name, count] of [
    ['motor', 2],
    ['closed', 0],
    ['power', 5],
  ]) {
    const d = example(name),
      sim = simulation(d);
    sim.run();
    for (let i = 0; i < 10; i++) sim.advance(0.05, 1);
    const flowing = flowingPipes(d, sim.state);
    assert.equal(flowing.size, count);
    const gauge = d.components.find((c) => c.type === 'gauge');
    if (gauge) assert.ok(![...flowing].some((w) => [w.a, w.b].some(([id]) => id === gauge.id)));
  }
});

test('Double speed moves twice as far in the same small steps; Step moves on while paused', () => {
  const run = (speed, frames) => {
    const sim = simulation(example('closed'));
    sim.run();
    for (let i = 0; i < frames; i++) sim.advance(0.05, speed);
    return sim;
  };
  const fast = run(2, 10),
    slow = run(1, 20);
  assert.ok(Math.abs(fast.state.t - 1) < 1e-9 && Math.abs(slow.state.t - 1) < 1e-9);
  assert.deepEqual(fast.state.x, slow.state.x);
  fast.pause();
  fast.step(0.1);
  assert.ok(Math.abs(fast.state.t - 1.1) < 1e-9);
  assert.equal(fast.running, false);
});
