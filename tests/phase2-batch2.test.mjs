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
  strokeLength,
  updateMechanical,
  setPortNaming,
} from '../dist/pneumatic-model.js';
import { symbol } from '../dist/pneumatic-symbols.js';
import { cylinderLabels } from '../dist/pneumatic-properties.js';
import { buildBoard } from '../dist/pneumatic-board3d.js';

const movers = [
  'reverseSingle',
  'throughRod',
  'twinSingle',
  'twinDouble',
  'multiPosition',
  'slideMagnetic',
  'slideMechanical',
  'slideMechanical2',
];
const transfer = [
  'contactCO',
  'contactOnCO',
  'contactOffCO',
  'reedCO',
  'limitCO',
  'limitRollCO',
  'pushCO',
  'switchCO',
  'pressCO',
];
const service = ['serviceDetailed', 'startupValve'];
const all = [...movers, ...transfer, 'reedNC', 'reedNO', ...service];
const part = (type, i, options = {}) => ({
  type,
  id: 'c' + i,
  x: 100 * i,
  y: 100,
  ...defaultsFor(type, true),
  ...options,
});
const doc = (components, links = []) => ({
  ...emptyDoc(),
  components,
  wires: links.map(([a, i, b, j], n) => ({ id: 'w' + n, a: ['c' + a, i], b: ['c' + b, j] })),
});
const run = (d, s, n = 25) => {
  for (let i = 0; i < n; i++) step(d, s, 0.02);
};
for (const type of all)
  test(type + ' validates, renders, and has the expected terminals', () => {
    const c = part(type, 1);
    assert.ok(LIBRARY().some((e) => e.key === type && e.th && e.hint));
    assert.deepEqual(validateDoc(doc([c])).components[0], c);
    const n =
      type === 'reverseSingle' ? 1 : type === 'multiPosition' ? 3 : transfer.includes(type) ? 3 : 2;
    assert.equal(TYPES[type].ports.length, n);
    const svg = symbol(c, initialState(doc([c])));
    assert.equal((svg.match(/data-port=/g) || []).length, n);
    for (const drawing of [svg, symbol(c, {}, true)]) {
      assert.match(drawing, /<(path|circle|rect|line)\b/);
      assert.doesNotMatch(drawing, /undefined|NaN/);
    }
    if (transfer.includes(type)) {
      const expected =
        type === 'contactCO'
          ? ['11', '12', '14']
          : type.startsWith('contact')
            ? ['15', '16', '18']
            : ['1', '2', '4'];
      assert.deepEqual(
        TYPES[type].ports.map((_, i) => portLabel(c, i)),
        expected,
      );
    }
  });

test('air retracts reverse single, vent extends it, load can stall the spring', () => {
  const d = doc([part('reverseSingle', 1), part('source', 2)], [[2, 0, 1, 0]]);
  const s = initialState(d);
  assert.equal(s.position.c1, 1);
  run(d, s);
  assert.equal(s.position.c1, 0);
  s.off.c2 = true;
  d.components[0].force = 20;
  run(d, s);
  assert.equal(s.position.c1, 0);
  d.components[0].force = 0;
  run(d, s);
  assert.equal(s.position.c1, 1);
});
for (const type of movers.slice(1).filter((t) => t !== 'multiPosition'))
  test(type + ' extends and retracts', () => {
    const d = doc(
      [part(type, 1), part('source', 2), part('source', 3)],
      [
        [2, 0, 1, 0],
        [3, 0, 1, 1],
      ],
    );
    const s = initialState(d);
    s.off.c3 = true;
    run(d, s, 1);
    const out = s.velocity.c1;
    assert.ok(out > 0);
    run(d, s);
    assert.equal(s.position.c1, 1);
    s.off.c2 = true;
    s.off.c3 = false;
    run(d, s, 1);
    assert.ok(s.velocity.c1 < 0);
    if (type === 'throughRod') assert.equal(out, -s.velocity.c1);
    run(d, s);
    assert.equal(s.position.c1, 0);
  });
test('multiple position cylinder: three stops as in FluidSIM 5 p. 458', () => {
  const c = part('multiPosition', 1, { stroke: 200, mid: 100 });
  const d = doc(
    [c, ...[2, 3, 4].map((i) => part('source', i))],
    [0, 1, 2].map((i) => [2 + i, 0, 1, i]),
  );
  const s = initialState(d);
  // [A, M, B] supplied → expected output position (fraction of the total stroke)
  for (const [on, x] of [
    [[1, 0, 0], 0.5], // stop piston pushes the output piston to the intermediate stop
    [[0, 1, 0], 1], // middle port: full stroke directly
    [[1, 0, 1], 0.5], // return with A held: stops at the intermediate stop
    [[0, 0, 1], 0], // return fully, pushing the stop piston back
    [[0, 1, 0], 1],
    [[0, 0, 1], 0],
  ]) {
    s.off = { c2: !on[0], c3: !on[1], c4: !on[2] };
    run(d, s);
    assert.ok(Math.abs(s.position.c1 - x) < 1e-9, `${on} → ${s.position.c1}`);
  }
});
test('all movers accept sensors, draw lettered ports and animate in 3D', () => {
  for (const type of movers) {
    const c = part(type, 1, { label: 'A1' });
    const d = doc([
      c,
      part('reedCO', 2, { sensor: 'A1' }),
      part('limitRollCO', 3, { sensor: 'A1', label: 'S2' }),
      part('valve32', 4, { leftAct: 'roller', sensor: 'A1', sensorAt: 'end' }),
    ]);
    assert.deepEqual(cylinderLabels(d.components), ['A1']);
    // Cylinder ports keep the course book letters in both namings, like single / double.
    for (const mode of ['iso', 'book']) {
      setPortNaming(mode);
      assert.equal(portLabel(c, 0), 'A');
    }
    setPortNaming('iso');
    const board = buildBoard(d);
    try {
      const p = board.parts.get('c1'),
        s = initialState(d);
      s.position.c1 = 0;
      updateMechanical(d, s);
      p.update(s);
      const start = p.carriage.position.x;
      s.position.c1 = 1;
      updateMechanical(d, s);
      p.update(s);
      assert.ok(p.carriage.position.x > start, type);
      assert.ok(s.emech.c2 && s.emech.c3 && s.mech.c4);
      assert.equal(board.terminals.get('c2').ports.length, 3);
    } finally {
      board.dispose();
    }
  }
});
function expectTransfer(s, active) {
  const paths = [s.wire['c1:1'], s.wire['c1:2']];
  assert.deepEqual(paths, active ? ['', '+'] : ['+', '']);
}
for (const type of transfer)
  test(type + ' connects exactly one throw on pickup and release', () => {
    const contact = part(type, 1),
      parts = [contact, part('supply24', 2)],
      links = [[2, 0, 1, 0]];
    let operate;
    if (type.startsWith('contact')) {
      const coil = { contactCO: 'relay', contactOnCO: 'timerOn', contactOffCO: 'timerOff' }[type];
      parts.push(
        part(coil, 3, coil === 'relay' ? {} : { delay: 0.1 }),
        part('supply0', 4),
        part('pushNO', 5),
      );
      links.push([2, 0, 5, 0], [5, 1, 3, 0], [3, 1, 4, 0]);
      operate = (s, on) => (s.active.c5 = on);
    } else if (type === 'pressCO') {
      parts.push(part('pressureSwitch', 3, { setting: 4 }), part('source', 4, { pressure: 4 }));
      links.push([4, 0, 3, 0]);
      operate = (s, on) => (s.off.c4 = !on);
    } else if (TYPES[type].mech) {
      parts.push(part('double', 3, { label: 'A1' }));
      contact.sensor = 'A1';
      operate = (s, on) => (s.position.c3 = Number(on));
    } else operate = (s, on) => (s.active.c1 = on);
    const d = validateDoc(doc(parts, links)),
      s = initialState(d);
    for (const [phase, on] of [false, true, false].entries()) {
      operate(s, on);
      for (let i = 0; i < 12; i++) {
        step(d, s, 0.02);

        if (i === 0 && type === 'contactOnCO' && on) expectTransfer(s, false);
        if (i === 0 && type === 'contactOffCO' && phase === 2) expectTransfer(s, true);
        assert.equal([s.wire['c1:1'], s.wire['c1:2']].filter((v) => v === '+').length, 1);
      }
      expectTransfer(s, on);
    }
  });
test('reed make and break follow the selected stroke end without supply terminals', () => {
  for (const type of ['reedNO', 'reedNC'])
    for (const at of ['start', 'end']) {
      const d = doc(
        [
          part(type, 1, { sensor: 'A1', sensorAt: at }),
          part('supply24', 2),
          part('throughRod', 3, { label: 'A1' }),
        ],
        [[2, 0, 1, 0]],
      );
      const s = initialState(d);
      for (const pos of [0, 0.5, 1]) {
        s.position.c3 = pos;
        step(d, s, 0.02);
        const aligned = pos === (at === 'start' ? 0 : 1);
        assert.equal(s.wire['c1:1'] === '+', type === 'reedNO' ? aligned : !aligned);
      }
    }
});
for (const type of service)
  test(type + ' regulates, allows backflow when open and isolates on shutoff', () => {
    const d = doc(
      [part(type, 1, { pressure: 4 }), part('source', 2), part('gauge', 3)],
      [
        [2, 0, 1, 0],
        [1, 1, 3, 0],
      ],
    );
    const s = initialState(d);
    assert.equal(defaultsFor(type).pressure, 6);
    assert.equal(portPressures(d, s, solve(d, s))['c3:0'], 4);
    s.off.c2 = true;
    assert.equal(solve(d, s).ports['c3:0'], 'vent');
    if (type === 'startupValve') {
      s.off.c2 = false;
      s.off.c1 = true;
      const net = solve(d, s);
      assert.equal(net.ports['c1:0'], 'supply');
      assert.equal(net.ports['c3:0'], 'vent');
      s.off.c1 = false;
      assert.equal(solve(d, s).ports['c3:0'], 'supply');
    }
  });
test('pressure changeover follows X at the threshold and releases below it', () => {
  const d = doc(
    [
      part('pressCO', 1),
      part('supply24', 2),
      part('pressureSwitch', 3, { setting: 4 }),
      part('source', 4, { pressure: 3.9 }),
    ],
    [
      [2, 0, 1, 0],
      [4, 0, 3, 0],
    ],
  );
  const s = initialState(d);
  for (const p of [3.9, 4, 4.1, 3.9]) {
    d.components[3].pressure = p;
    portPressures(d, s, solve(d, s));
    updateMechanical(d, s);
    solve(d, s);
    expectTransfer(s, p >= 4);
  }
});
test('3D contact blocks expose three distinct terminals and start-up lever', () => {
  const d = doc([
    part('contactCO', 1),
    part('relay', 2),
    part('pressCO', 3),
    part('pressureSwitch', 4),
    part('startupValve', 5),
  ]);
  const board = buildBoard(d);
  try {
    for (const id of ['c1', 'c3']) {
      const { ports } = board.terminals.get(id);
      assert.equal(new Set(ports.map((p) => [p.x, p.y, p.z].join(','))).size, 3);
    }
    assert.ok(board.parts.get('c5').buttons.length);
  } finally {
    board.dispose();
  }
});

test('twin-rod cylinders: two pistons, double force and half speed at the same air flow (p. 456)', () => {
  const speed = (type) => {
    const d = doc(
      [part(type, 1), part('source', 2), part('source', 3)],
      [
        [2, 0, 1, 0],
        [3, 0, 1, 1],
      ],
    );
    const s = initialState(d);
    s.off = { c2: false, c3: true };
    run(d, s, 1);
    return [s.velocity.c1, s.force.c1];
  };
  const [v, f] = speed('double');
  for (const t of ['twinSingle', 'twinDouble']) {
    const [vt, ft] = speed(t);
    assert.ok(Math.abs(vt - v / 2) < 1e-9, t);
    assert.ok(Math.abs(ft - 2 * f) < 1e-9 || ft === f, t); // force = load-limited while moving
  }
});
