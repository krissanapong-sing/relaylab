import test from 'node:test';
import assert from 'node:assert/strict';
import { EXAMPLES, TYPES, example, isValve, defaultsFor } from '../dist/pneumatic-model.js';
import { symbol } from '../dist/pneumatic-symbols.js';

test('every free R / S port of a way valve in the examples carries the exhaust mark', () => {
  for (const k of Object.keys(EXAMPLES)) {
    const d = example(k),
      wired = new Set(d.wires.flatMap((w) => [w.a.join(':'), w.b.join(':')]));
    for (const c of d.components.filter(isValve))
      TYPES[c.type].ports.forEach(([, , letter], p) => {
        if ((letter === 'R' || letter === 'S') && !wired.has(`${c.id}:${p}`))
          assert.equal(c.plugs?.[p], 'exhaust', `${k} ${c.id} port ${letter}`);
      });
  }
});

test('basic pneumatic examples use Festo designations 1A1 / 1V1 / 1S1', () => {
  const tags = (k) =>
    example(k)
      .components.map((c) => c.label)
      .filter(Boolean);
  for (const k of ['single', 'double', 'indirect', 'memory']) {
    assert.ok(tags(k).includes('1A1'), k);
    assert.ok(tags(k).includes('1V1'), k);
  }
  assert.ok(tags('indirect').includes('1S1'));
  assert.ok(tags('memory').includes('1S1') && tags('memory').includes('1S2'));
});

test('a pneumatic pilot actuator is drawn with the hollow triangle (ISO 1219-1, FluidSIM)', () => {
  const c = { id: 'c1', type: 'valve52', ...defaultsFor('valve52', true), leftAct: 'pilot' };
  // the field "[" plus a closed triangle path pointing at the valve
  assert.match(symbol(c, {}, true), /<path d="M-\d+ 0L-\d+ -6V6Z" fill="#fff"\/>/);
});

// FluidSIM 5 User's Guide pp. 435–436 (Tawan, 29 Dec: the ball floated between the seats).
test('shuttle and quick exhaust: the ball sits in the seat of the closed inlet, on a line through both seats', () => {
  const ball = (type, logic) =>
    Number(
      symbol({ id: 'v', type }, { logic: { v: logic } }, true).match(
        /class="ball" cx="(-?[\d.]+)" cy="0" r="4.5"/,
      )[1],
    );
  // Seat at ±20 with 45° sides: the ball touches both sides when its centre is r·√2 from the tip.
  const seated = 20 - 4.5 * Math.SQRT2;
  for (const [type, left, right] of [
    ['shuttle', 'Y', 'X'],
    ['quickExhaust', 'R', 'P'],
  ]) {
    assert.ok(Math.abs(ball(type, left) + seated) < 0.1, type + ' left');
    assert.ok(Math.abs(ball(type, right) - seated) < 0.1, type + ' right');
    assert.ok(Math.abs(ball(type, undefined) + seated) < 0.1, type + ' at rest');
  }
});
