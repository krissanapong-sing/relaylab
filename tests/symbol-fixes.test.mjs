import test from 'node:test';
import assert from 'node:assert/strict';
import { EXAMPLES, TYPES, example, isValve, defaultsFor } from '../dist/pneumatic-model.js';
import { symbol } from '../dist/pneumatic-symbols.js';
import { symbol as hydraulicSymbol } from '../dist/hydraulic-symbols.js';
import { defaultsFor as hydraulicDefaults } from '../dist/hydraulic-model.js';
import { referenceSymbols } from '../dist/reference-symbols.js';
import { symbol as electricalSymbol } from '../dist/symbols.js';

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

// The other symbols that differed from the FluidSIM 5 guide (Tawan, 29 Dec: "are any others wrong?").
const hydraulic = (type) =>
  hydraulicSymbol({ id: 'v', type, x: 0, y: 0, rotation: 0, ...hydraulicDefaults(type) });

test('throttle (p. 439): the line runs through, with one arc on either side of it', () => {
  const s = symbol({ id: 'v', type: 'throttle', opening: 50 }, {}, true);
  assert.match(s, /<line x1="-40" y1="0" x2="40" y2="0"/);
  assert.match(s, /M-10 -11Q0 1 10 -11M-10 11Q0 -1 10 11/);
});

test('single-acting cylinders (pp. 403, 453) show the vent of the rod chamber', () => {
  assert.match(symbol({ id: 'v', type: 'single' }, {}, true), /M44 25L50 35L56 25/);
  assert.match(hydraulic('single'), /M44 24L50 35L56 24/);
  assert.doesNotMatch(hydraulic('double'), /M44 24L50 35L56 24/);
});

test('pilot-operated relief valve (p. 382): the spring chamber drains to T (top), not to P', () => {
  assert.match(hydraulic('reliefPilot'), /M46 -12V-40H0/);
  assert.doesNotMatch(hydraulic('reliefPilotY'), /M46 -12V-40H0/);
});

test('two-hand block (p. 451): output 2 leaves the quick exhaust valve at the top, 3 on the right', () => {
  const at = Object.fromEntries(TYPES.twoHandZSB.ports.map(([x, y, n]) => [n, [x, y]]));
  assert.deepEqual(at['2'], [-40, -60]);
  assert.deepEqual(at['3'], [100, -20]);
  // saved circuits keep their connections: the order of the ports is unchanged
  assert.deepEqual(
    TYPES.twoHandZSB.ports.map((p) => p[2]),
    ['11', '12', '2', '3'],
  );
});

// 29 Dec, Tawan: symbols must be right in every subject. The electrical ones were compared with the
// EN 60617 collection of QElectroTech (sorted by clause number), the fluid ones with the FluidSIM 5 guide.
const reference = (type) => referenceSymbols[type].shapes;
test('RCCB is a switch-disconnector tripped by a summation transformer, without the breaker cross', () => {
  const cross = (x) => `M ${x - 5},32 L ${x + 5},42`;
  assert.ok(reference('breaker2p').mainPath1.attrs.d.includes(cross(30)));
  assert.ok(reference('rcboBreaker2p').mainPath1.attrs.d.includes(cross(60)));
  for (const type of ['rccbBreaker2p', 'rccbBreaker4p'])
    for (const shape of Object.values(reference(type))) {
      assert.doesNotMatch(shape.attrs.d, /32 L [\d.]+,42/, type);
      assert.match(shape.attrs.d, /A [\d.]+,5\.5/, type + ' transformer');
    }
});

test('emergency stop has its detent, and positive opening on break contacts', () => {
  const detent = /L [\d.-]+,67 L/;
  for (const kind of ['NO', 'NC', 'CON', 'NONC'])
    assert.match(reference('emergency' + kind).mainPath1.fine, detent, kind);
  assert.match(reference('emergencyNC').mainPath1.fine, /A 8,8/);
  assert.doesNotMatch(reference('emergencyNO').mainPath1.fine, /A 8,8/);
});

test('coolers and heaters: the line runs through and the heat arrows stand across it', () => {
  for (const type of ['cooler', 'heater']) {
    const s = hydraulic(type);
    assert.match(s, /M0 -60V60/, type);
    assert.match(s, /M(0|27) 0L(27|1) 0/, type);
  }
});

test('two line weights, the same in all four subjects', () => {
  const widths = (s) =>
    [...s.matchAll(/stroke-width="([\d.]+)"/g)].map((m) => Number(m[1])).filter((w) => w < 3);
  for (const type of ['throttle', 'single', 'gauge', 'nonReturn', 'pushNO', 'contactTonNO'])
    if (TYPES[type])
      for (const w of widths(symbol({ id: 'v', type, ...defaultsFor(type) }, {}, true)))
        assert.ok([1.8, 1.15].includes(w), type + ' ' + w);
  for (const type of ['throttle', 'relief', 'pilotCheck', 'cooler', 'gauge'])
    for (const w of widths(hydraulic(type))) assert.ok([1.8, 1.15].includes(w), type + ' ' + w);
  // the electrical set is drawn at two thirds of its size
  const drawn = widths(electricalSymbol({ type: 'sim_emergencyNC', tag: 'S0' }, { preview: true }));
  assert.deepEqual([...new Set(drawn)].sort(), [1.72, 2.7]);
});
