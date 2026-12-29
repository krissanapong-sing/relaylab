import { test } from 'node:test';
import assert from 'node:assert/strict';
import { EXAMPLES, example, exampleSession } from '../dist/hydraulic-examples.js';
import {
  LIBRARY,
  TYPES,
  STORE,
  portEnabled,
  portPoint,
  key,
  validateDoc,
  emptyDoc,
} from '../dist/hydraulic-model.js';
import { simulate } from '../dist/hydraulic-sim.js';
import { simulation } from '../dist/hydraulic-runtime.js';
import { wireRoute } from '../dist/wire-routing.js';

const supply = '0Z1.P 1V1.P',
  back = '0Z1.T 1V1.T',
  cap = '1V1.A 1A1.A',
  rod = '1V1.B 1A1.B';
const direct = [supply, back, cap, rod];
const inline = [supply, back, '1V1.A 1V2.A', '1V2.B 1A1.A'];
const expected = {
  power: ['0P1.P 0Z2.P 0V1.P', '0V1.T 0Z3.A', '0P1.T 0T1.T 0Z3.B'],
  single: [supply, back, cap],
  double: direct,
  closed: direct,
  motor: direct,
  holding: [...inline, rod + ' 1V2.X'],
  speed: [...inline, rod],
  constant: ['0Z1.P 1V2.A', '1V2.B 1V1.P', back, cap, rod],
  reducing: [
    '0Z1.P 1V1.P 0V2.P',
    '0V2.A 0Z2.P 2V1.P',
    '0Z1.T 1V1.T 2V1.T 0V2.L',
    cap,
    rod,
    '2V1.A 2A1.A',
    '2V1.B 2A1.B',
  ],
  accumulator: ['0Z1.P 0V2.A', '0V2.B 0Z2.P 0Z3.P 1V1.P', back, cap, rod],
};

// Join pipes only at actual tees. A crossing on the sheet is not a connection.
function networks(doc) {
  const ports = new Map(),
    nodes = new Map(),
    used = new Set();
  for (const c of doc.components) {
    assert.ok(LIBRARY().some((p) => p.type === c.type));
    const tee = [];
    TYPES[c.type].ports.forEach(([, , letter], i) => {
      if (!portEnabled(c, i)) return;
      ports.set(key(c.id, i), portPoint(c, i));
      nodes.set(key(c.id, i), c.type === 'junction' ? tee : [c.label + '.' + letter]);
    });
  }
  for (const w of doc.wires) {
    const from = key(...w.a),
      to = key(...w.b);
    for (const end of [from, to]) {
      assert.ok(ports.has(end) && !used.has(end), end);
      used.add(end);
    }
    const route = wireRoute({ from, to, points: w.points || [] }, ports);
    for (let i = 1; i < route.length; i++) {
      const a = route[i - 1],
        b = route[i];
      assert.ok(a.x === b.x || a.y === b.y, w.id);
    }
    const a = nodes.get(from),
      b = nodes.get(to);
    assert.notEqual(a, b);
    a.push(...b);
    for (const [k, group] of nodes) if (group === b) nodes.set(k, a);
  }
  assert.deepEqual(used, new Set(ports.keys()));
  return [...new Set(nodes.values())].map((group) => group.sort().join(' ')).sort();
}

for (const [name, connections] of Object.entries(expected)) {
  test('Hydraulic example opens, exports and connects every port: ' + name, () => {
    const doc = example(name);
    assert.equal(doc.title, EXAMPLES[name].title);
    assert.match(EXAMPLES[name].th, /[ก-๙]/);
    assert.deepEqual(validateDoc(JSON.parse(JSON.stringify(doc))), doc);
    assert.deepEqual(networks(doc), connections.map((s) => s.split(' ').sort().join(' ')).sort());
    const part = (label) => doc.components.find((c) => c.label === label);
    if (name === 'power') {
      assert.equal(part('0M1').type, 'electricMotor');
      assert.equal(part('0M1').y, part('0P1').y);
      assert.equal(part('0Z3').type, 'filter');
      assert.equal(part('0V1').type, 'relief');
      return;
    }
    const centre = {
      closed: 'Closed',
      motor: 'Pump recirculation',
      holding: 'Power lines exhausted',
      accumulator: 'Closed',
    }[name];
    assert.equal(part('0Z1').type, 'powerUnit');
    assert.equal(
      part('1A1').type,
      name === 'motor' ? 'motor' : name === 'single' ? 'single' : 'double',
    );
    for (const v of [part('1V1'), part('2V1')].filter(Boolean)) {
      assert.equal(v.type, centre ? 'valve43' : name === 'single' ? 'valve32' : 'valve42');
      assert.equal(v.leftAct, 'Solenoid');
      assert.equal(v.leftCoil, v.label === '2V1' ? 'Y2' : 'Y1');
      assert.equal(v.rightSpring, true);
      assert.equal(v.rightAct, centre ? 'Solenoid' : 'None');
      if (centre) {
        assert.equal(v.centre, centre);
        assert.equal(v.leftSpring, true);
        assert.equal(v.rightCoil, 'Y2');
      }
    }
    if (name === 'single') assert.equal(part('1A1').return, 'External force');
    if (name === 'motor') assert.equal(part('1A1').direction, 'Two directions');
    if (name === 'holding') {
      const check = part('1V2'),
        tee = doc.components.find((c) => c.type === 'junction');
      assert.equal(check.type, 'pilotCheck');
      const x = portPoint(check, 2),
        p = portPoint(tee, 2);
      assert.ok(check.x < x.x && x.x < p.x && p.x < tee.x);
      assert.equal(x.y, p.y);
      assert.ok(p.x - x.x <= 100);
      const pilot = doc.wires.find((w) => w.a[0] === check.id && w.a[1] === 2);
      assert.deepEqual(pilot.b, [tee.id, 2]);
      assert.deepEqual(pilot.points ?? [], []);
      assert.ok(portPoint(check, 0).y > portPoint(check, 1).y);
    }
    if (name === 'speed') assert.equal(part('1V2').type, 'oneWay');
    if (name === 'constant') assert.equal(part('1V2').type, 'flowControl');
    if (name === 'reducing') {
      assert.equal(part('2A1').type, 'double');
      assert.equal(part('0V2').type, 'reducing');
      assert.ok(part('0V2').pressure < part('0Z1').pressure);
    }
  });
}

test('Read-only examples preserve the live draft, undo history and autosave until My circuit', () => {
  assert.deepEqual(Object.keys(EXAMPLES), Object.keys(expected));
  const session = exampleSession(),
    writes = [];
  const storage = { setItem: (k, v) => writes.push([k, v]) };
  const current = { doc: emptyDoc(), history: [emptyDoc()] };
  session.save(storage, current.doc);
  for (const name of Object.keys(EXAMPLES)) {
    const doc = session.open(name, session.locked ? { doc: emptyDoc() } : current);
    assert.ok(session.locked);
    assert.throws(() => {
      doc.components[0].label = 'changed';
    }, TypeError);
    assert.throws(() => doc.wires.pop(), TypeError);
    session.save(storage, doc);
  }
  assert.deepEqual(writes, [[STORE, JSON.stringify(current.doc)]]);
  assert.equal(session.restore(), current);
  assert.equal(session.locked, false);
  session.save(storage, current.doc);
  assert.equal(writes.length, 2);
});

test('Hydraulics: a stored-pressure circuit still moves after the pump is switched off', () => {
  const doc = example('accumulator'),
    id = (label) => doc.components.find((c) => c.label === label).id,
    gauge = (s) => s.pressure[id('0Z2') + ':0'],
    off = { [id('0Z1')]: true };
  let s = simulate(doc, 6);
  assert.ok(gauge(s) > 55, 'charged to the relief setting');
  s = simulate(doc, 5, { off }, s);
  assert.ok(gauge(s) > 55, 'the check valve keeps the pressure');
  s = simulate(doc, 3, { off, pressed: { [id('1V1') + ':left']: true } }, s);
  assert.ok(s.x[id('1A1')] > 150, 'the cylinder extends on stored oil');
  assert.ok(gauge(s) < 50 && gauge(s) > 25);

  // The same circuit with the check valve taken out: the oil goes back through the pump.
  const bare = structuredClone(doc),
    check = id('0V2');
  bare.components = bare.components.map((c) =>
    c.id === check ? { ...c, type: 'tubeNode' } : { ...c },
  );
  for (const w of bare.wires) for (const e of [w.a, w.b]) if (e[0] === check) e[1] = 0;
  s = simulate(bare, 6);
  s = simulate(bare, 0.3, { off }, s);
  assert.ok(s.warnings.some((w) => /Check valve/.test(w)));
  s = simulate(bare, 8, { off }, s);
  assert.ok(gauge(s) < 1);
});

test('Hydraulics: the motor switch works only during a run and drops the line pressure', () => {
  const doc = example('power'),
    motor = doc.components.find((c) => c.type === 'electricMotor'),
    gauge = doc.components.find((c) => c.type === 'gauge').id + ':0',
    sim = simulation(doc);
  sim.press(motor, 'drive', 1);
  assert.deepEqual(sim.off, {});
  sim.run();
  for (let i = 0; i < 60; i++) sim.advance(0.05, 1);
  assert.ok(sim.state.pressure[gauge] > 50);
  sim.press(motor, 'drive', 1);
  for (let i = 0; i < 40; i++) sim.advance(0.05, 1);
  assert.ok(sim.state.pressure[gauge] < 1);
  sim.press(motor, 'drive', 1);
  for (let i = 0; i < 40; i++) sim.advance(0.05, 1);
  assert.ok(sim.state.pressure[gauge] > 50);
});
