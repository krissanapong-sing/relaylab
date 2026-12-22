import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TYPES,
  LIBRARY,
  defaultsFor,
  validateDoc,
  emptyDoc,
  initialState,
  step,
  groupDelay,
  operateDevice,
  example,
  portLabel,
  setPortNaming,
} from '../dist/pneumatic-model.js';
import { symbol } from '../dist/pneumatic-symbols.js';
import { buildBoard } from '../dist/pneumatic-board3d.js';

function rig(types, wires = []) {
  const doc = emptyDoc();
  doc.components = types.map((type, i) => ({
    id: 'c' + i,
    type,
    x: 200 * i,
    y: 100,
    ...defaultsFor(type),
  }));
  doc.wires = wires.map(([a, b, i = 0, j = 0], n) => ({
    id: 'w' + n,
    a: ['c' + a, i],
    b: ['c' + b, j],
  }));
  assert.deepEqual(validateDoc(doc), doc);
  const s = initialState(doc);
  return {
    doc,
    s,
    c: doc.components,
    p: (i, j = 0) => s.pressure['c' + i + ':' + j],
    click: (i) => operateDevice(doc.components[i], s),
    run: (n = 2) => {
      let net;
      while (n-- > 0) net = step(doc, s, 0.02);
      return net;
    },
  };
}
const devices = Object.keys(TYPES).filter((t) => TYPES[t].device || t === 'peConverter');
test('29 additions validate, simulate, render and mount', () => {
  assert.equal(devices.length, 29);
  for (const type of devices) {
    const { doc, c, s, run } = rig([type]);
    run();
    assert.ok(LIBRARY().some((e) => e.key === type && e.th && e.hint));
    const svg = symbol(c[0], s);
    assert.doesNotMatch(svg, /NaN|undefined/);
    assert.equal(svg.match(/data-port=/g).length, TYPES[type].ports.length);
    const board = buildBoard(doc);
    board.dispose();
  }
  try {
    setPortNaming('book');
    assert.equal(portLabel({ type: 'ringSensor' }, 0), 'P');
  } finally {
    setPortNaming('iso');
  }
});
test('vacuum, fractional supply, leak, lifting and drop', () => {
  const { c, s, click, run, p } = rig(
    ['source', 'vacuumNozzle', 'suctionCup', 'vacuumSwitch', 'differentialGauge'],
    [
      [0, 1],
      [1, 2, 1],
      [2, 3],
      [2, 4],
    ],
  );
  assert.equal(run().wireStates.w1, 'vacuum');
  assert.ok(Math.abs(p(2) + 0.085) < 1e-9);
  click(2);
  run();
  assert.equal(p(2), -0.85);
  assert.ok(s.devices.c2.held && s.pswitch['S1.3']);
  assert.match(symbol(c[4], s), /-0.85 bar/);
  click(2);
  run();
  assert.ok(s.devices.c2.held);
  s.off.c0 = true;
  run();
  assert.equal(p(2), 0);
  assert.equal(s.devices.c2.workpiece, false);
  c[0].pressure = 2.125;
  s.off.c0 = false;
  click(2);
  run();
  assert.equal(p(2), -0.425);
});
test('security isolates an open branch, positive supply wins', () => {
  const { click, run, p, s } = rig(
    ['source', 'vacuumNozzle2', 'vacuumSecurityValve', 'suctionCup', 'gauge', 'source'],
    [
      [0, 1],
      [1, 2, 1],
      [2, 3, 1],
      [1, 4, 1],
    ],
  );
  run();
  assert.equal(p(3), 0);
  assert.equal(p(4), -0.85);
  click(3);
  run();
  assert.equal(p(3), -0.85);
  const other = rig(
    ['source', 'vacuumNozzle', 'source', 'gauge'],
    [
      [0, 1],
      [1, 3, 1],
      [2, 3],
    ],
  );
  other.run();
  assert.equal(other.p(3), 6);
});
test('ejector pulse lasts ten 20 ms periods, metered nozzle consumption integrates', () => {
  const { run, p, s } = rig(
    ['source', 'flowMeterTotal', 'ejectorPulse', 'gauge'],
    [
      [0, 1],
      [1, 2, 1],
      [2, 3, 1],
    ],
  );
  run(50);
  assert.ok(Math.abs(s.devices.c1.total - 11.6 / 60) < 1e-9);
  s.off.c0 = true;
  for (let i = 0; i < 10; i++) {
    run(1);
    assert.equal(p(3), 0.5);
  }
  run(1);
  assert.equal(p(3), 0);
});
test('meter only sees downstream moving chambers', () => {
  const { s, c, run, p } = rig(
    ['source', 'flowMeter', 'single', 'single'],
    [
      [0, 1],
      [1, 2, 1],
      [0, 3],
    ],
  );
  run(1);
  assert.equal(
    s.devices.c1.flow,
    (c[2].pistonArea * Math.abs(s.velocity.c2) * 6 * (p(2) + 1.013)) / 1.013,
  );
  run(20);
  assert.equal(s.devices.c1.flow, 0);
});
test('sensor window, independent break channel, hysteresis and strict indicator', () => {
  const { s, c, run } = rig(
    ['source', 'pressureSensorDual', 'pressureIndicator'],
    [
      [0, 1],
      [0, 2],
    ],
  );
  Object.assign(c[1], { switchingFunction: 'Window', hysteresis: 1, outputFunctionB: 'Break' });
  for (const [pressure, on] of [
    [3, true],
    [2.5, true],
    [2, false],
    [10, true],
    [11, false],
  ]) {
    c[0].pressure = pressure;
    run();
    assert.equal(!!s.pswitch['S1.3'], on);
    assert.ok(s.pswitch['S1.4']);
    assert.equal(s.devices.c2.on, pressure > 3);
  }
});
test('differential switch drives the converter contact with P2 at atmosphere', () => {
  const { c, s, run } = rig(
    ['source', 'diffPressureSwitch', 'supply24', 'peConverter', 'lamp', 'supply0'],
    [
      [0, 1],
      [2, 3],
      [3, 4, 1],
      [4, 5, 1],
    ],
  );
  c[1].hysteresis = 1;
  for (const [p, on] of [
    [3, false],
    [4, true],
    [2.5, true],
    [2, false],
  ]) {
    c[0].pressure = p;
    run();
    assert.equal(!!s.powered.c4, on);
  }
});
test('two-hand interlock rejects a late second hand and requires both releases', () => {
  const { s, run, p } = rig(
    ['source', 'source', 'twoHandZSB', 'gauge'],
    [
      [0, 2],
      [1, 2, 0, 1],
      [2, 3, 2],
    ],
  );
  s.off.c1 = true;
  run(26);
  s.off.c1 = false;
  run();
  assert.equal(p(3), 0);
  s.off.c1 = s.off.c0 = true;
  run();
  s.off.c0 = false;
  run(25);
  s.off.c1 = false;
  run();
  assert.equal(p(3), 6);
  s.off.c1 = true;
  run();
  s.off.c1 = false;
  run();
  assert.equal(p(3), 0);
});
test('counter edges, reset and ring operation', () => {
  const { click, run, p, s } = rig(
    ['source', 'ringSensor', 'pneumaticCounter', 'gauge', 'source'],
    [
      [0, 1],
      [1, 2, 1, 1],
      [2, 3],
      [4, 2, 0, 3],
    ],
  );
  for (let n = 2; n >= 0; n--) {
    click(1);
    run(8);
    assert.equal(s.devices.c2.remaining, n);
    click(1);
    run();
  }
  assert.equal(p(3), 6);
  click(2);
  run();
  assert.equal(p(3), 0);
});
test('delay groups use the pilot duration and opposite rest states', () => {
  for (const type of ['timeDelayGroupNC', 'timeDelayGroupNO']) {
    const { run, p, c } = rig(
      ['source', type, 'gauge'],
      [
        [0, 1],
        [0, 1, 0, 3],
        [1, 2, 1],
      ],
    );
    assert.equal(groupDelay(c[1]), 3);
    run(149);
    assert.equal(p(2), type.endsWith('NO') ? 6 : 0);
    run(2);
    assert.equal(p(2), type.endsWith('NO') ? 0 : 6);
    c[1].opening = 0;
    assert.equal(groupDelay(c[1]), 100);
  }
});
test('quickstepper completes twelve steps then waits for a fresh start', () => {
  const { s, run } = rig(
    ['source', 'quickstepper', 'source'],
    [[0, 1], [0, 1, 0, 1], ...Array.from({ length: 12 }, (_, i) => [2, 1, 0, 16 + i])],
  );
  run(1);
  for (let i = 1; i <= 12; i++) {
    assert.equal(s.devices.c1.step, i);
    run(1);
  }
  run(2);
  assert.equal(s.devices.c1.step, 1);
  assert.equal(s.devices.c1.on, false);
});
test('three spring-return cylinders reach successive end stops twice', () => {
  const doc = validateDoc(example('stepperChain')),
    s = initialState(doc),
    order = [];
  for (let i = 0; i < 60; i++) {
    step(doc, s, 0.02);
    for (const [id, p] of Object.entries(s.position))
      if (p === 1 && id !== order.at(-1)) order.push(id);
  }
  assert.deepEqual(order.slice(0, 6), ['c3', 'c13', 'c23', 'c3', 'c13', 'c23']);
});
test('existing switch releases at the lower hysteresis boundary', () => {
  const { s, c, run } = rig(['source', 'pressureSwitch'], [[0, 1]]);
  c[1].hysteresis = 1;
  for (const [p, on] of [
    [4, true],
    [3.5, true],
    [3, false],
  ]) {
    c[0].pressure = p;
    run();
    assert.equal(!!s.pswitch['S1.3'], on);
  }
});
test('sensor A can count free air while B monitors flow', () => {
  const { c, s, run } = rig(
    ['source', 'flowSensor', 'vacuumNozzle'],
    [
      [0, 1],
      [1, 2, 1],
    ],
  );
  Object.assign(c[1], { modeA: 'Volume', volumeSP: 0.01 });
  run(2);
  assert.ok(!s.pswitch['S1.3'] && s.pswitch['S1.4']);
  run(3);
  assert.ok(s.pswitch['S1.3']);
  s.off.c0 = true;
  run();
  assert.ok(s.pswitch['S1.3'] && !s.pswitch['S1.4']);
});
test('vacuum pilot and sequence group switch the 3/2 passage', () => {
  const { run, p, s } = rig(
    ['source', 'vacuumNozzle', 'vacuumActuatorValve', 'pressureSeqGroup', 'gauge'],
    [
      [0, 1],
      [0, 2],
      [1, 2, 1, 3],
      [0, 3],
      [2, 3, 1, 3],
      [3, 4, 1],
    ],
  );
  run(4);
  assert.equal(p(4), 6);
  s.off.c0 = true;
  run(4);
  assert.equal(p(4), 0);
});
test('compensators compare ports 3 and 4 with a strict threshold', () => {
  for (const type of devices.filter((t) => TYPES[t].compensator)) {
    for (const pressure of [4, 5]) {
      const { run, c, p } = rig(
        ['source', type, 'source', 'gauge'],
        [
          [0, 1],
          [2, 1, 0, 2],
          [1, 3, 1],
        ],
      );
      c[2].pressure = pressure;
      run();
      assert.equal(p(3), pressure > 4 === type.includes('Opening') ? 6 : 0);
    }
  }
});
test('reset impulse hands a two-module loop back to TAB', () => {
  const { s, run } = rig(
    ['source', 'stepperTAB', 'stepperTAA', 'source', 'source'],
    [
      [0, 1, 0, 4],
      [1, 2, 5, 4],
      [1, 2, 3, 1],
      [2, 1, 3, 1],
      [1, 2, 8, 9],
      [2, 1, 8, 9],
      [3, 2, 0, 2],
      [4, 1, 0, 2],
    ],
  );
  s.off.c4 = true;
  run(4);
  assert.ok(s.devices.c2.on && !s.devices.c1.on);
  s.off.c3 = true;
  s.off.c4 = false;
  run(4);
  assert.ok(s.devices.c1.on && !s.devices.c2.on);
});
test('nozzle exhaust points away from port 3 without shorting the inlet', () => {
  const { run, p } = rig(
    ['source', 'vacuumNozzle', 'exhaust'],
    [
      [0, 1],
      [2, 1, 0, 2],
    ],
  );
  const net = run();
  assert.equal(net.exhaustFlow.w1, true);
  assert.equal(net.wireFlow.w1, -1);
  assert.equal(p(1), 6);
});
