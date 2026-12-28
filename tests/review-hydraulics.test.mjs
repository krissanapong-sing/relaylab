// Student circuits from the Hydraulics review (Dec 2026): wrong wiring must give a right result
// and a message that names the cause; right wiring must work and stay quiet.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TYPES, createPart, validateDoc } from '../dist/hydraulic-model.js';
import { initialHydraulicState, simulate } from '../dist/hydraulic-sim.js';
import { EXAMPLES, example } from '../dist/hydraulic-examples.js';

// parts { name: [type, settings] }, links 'a.P-b.A', phases [seconds, 'v:left v:right']
function run(parts, links, ...phases) {
  const by = {},
    components = [];
  for (const [n, [type, set]] of Object.entries(parts)) {
    by[n] = {
      ...createPart(type, 'c' + components.length, 200 * components.length, 0),
      label: n,
      ...set,
    };
    components.push(by[n]);
  }
  const port = (n, p) => TYPES[by[n].type].ports.findIndex((q) => q[2] === p),
    end = (s) => {
      const [n, p] = s.split('.');
      return [by[n].id, port(n, p)];
    };
  const doc = validateDoc({
    format: 'relaylab.hydraulics',
    version: 1,
    title: 't',
    components,
    wires: links.map((l, i) => ({
      id: 'w' + i,
      a: end(l.split('-')[0]),
      b: end(l.split('-')[1]),
    })),
  });
  let s = initialHydraulicState(doc);
  for (const [t, keys = ''] of phases)
    s = simulate(
      doc,
      t,
      {
        pressed: Object.fromEntries(
          keys
            .split(' ')
            .filter(Boolean)
            .map((k) => [by[k.split(':')[0]].id + ':' + k.split(':')[1], true]),
        ),
      },
      s,
    );
  return {
    x: (n) => s.x[by[n].id],
    v: (n) => s.v[by[n].id] * 1000,
    p: (n, q) => s.pressure[by[n].id + ':' + port(n, q)],
    text: s.warnings.join(' | '),
  };
}
const valve = ['valve42', { leftAct: 'Solenoid' }],
  centre = (c) => [
    'valve43',
    { leftAct: 'Solenoid', rightAct: 'Solenoid', rightCoil: 'Y2', centre: c },
  ],
  unit = (o = {}) => ['powerUnit', o],
  cyl = (o = {}) => ['double', o],
  loop = ['u.P-v.P', 'v.T-u.T'],
  lines = ['v.A-c.A', 'v.B-c.B'];
const pumpSet = {
    m: ['electricMotor', {}],
    p: ['pump', {}],
    t: ['tank', {}],
    v: valve,
    c: cyl({ stroke: 1000 }),
  },
  pumpLines = ['p.P-v.P', 'v.T-t.T', ...lines],
  speed = (q, bore) => ((q / 60000 / ((Math.PI * bore ** 2) / 4)) * 1e6 * 1000) | 0;

test('a pump draws oil through a suction filter or an open shutoff valve, not through a closed one', () => {
  const relief = { r: ['relief', {}] },
    r = ['p.P-r.P', 'r.T-t.T'];
  const direct = run({ ...pumpSet, ...relief }, ['t.T-p.T', ...r, ...pumpLines], [0.5, 'v:left']);
  for (const [part, set] of [
    ['filter', {}],
    ['shutoff', { opening: 100 }],
  ]) {
    const via = run(
      { ...pumpSet, ...relief, f: [part, set] },
      ['t.T-f.A', 'f.B-p.T', ...r, ...pumpLines],
      [0.5, 'v:left'],
    );
    assert.ok(Math.abs(via.v('c') / direct.v('c') - 1) < 0.02, part);
    assert.equal(via.text, '');
  }
  const closed = run(
    { ...pumpSet, ...relief, f: ['shutoff', { opening: 0 }] },
    ['t.T-f.A', 'f.B-p.T', ...r, ...pumpLines],
    [0.5, 'v:left'],
  );
  assert.equal(closed.x('c'), 0);
  assert.match(closed.text, /ดูดน้ำมันไม่ได้/);
  const starved = run(
    { ...pumpSet, ...relief, f: ['shutoff', { opening: 5 }] },
    ['t.T-f.A', 'f.B-p.T', ...r, ...pumpLines],
    [0.5, 'v:left'],
  );
  assert.ok(starved.v('c') < 0.5 * direct.v('c'));
  assert.match(starved.text, /cavitation/);
});

test('the electric motor speed sets the pump flow', () => {
  const at = (rpm) =>
    run(
      { ...pumpSet, m: ['electricMotor', { speed: rpm }], r: ['relief', {}] },
      ['t.T-p.T', 'p.P-r.P', 'r.T-t.T', ...pumpLines],
      [0.5, 'v:left'],
    ).v('c');
  assert.ok(Math.abs(at(2900) / at(1450) - 2) < 0.02);
});

test('v = Q/A and the relief setting hold at large pump flows too', () => {
  for (const flow of [10, 60, 200]) {
    const r = run(
      { u: unit({ flow }), v: valve, c: cyl({ bore: 100, rod: 60, stroke: 5000 }) },
      [...loop, ...lines],
      [0.4, 'v:left'],
    );
    assert.ok(Math.abs(r.v('c') / speed(flow, 100) - 1) < 0.04, `${flow}: ${r.v('c')}`);
    const idle = run(
      { u: unit({ flow }), v: centre('Closed'), c: cyl() },
      [...loop, ...lines],
      [1],
    );
    assert.ok(Math.abs(idle.p('u', 'P') - 60) < 1.5, String(idle.p('u', 'P')));
  }
});

test('over 700 bar names the real cause: no relief valve, reversed, or its T port blocked', () => {
  const base = ['t.T-p.T', ...pumpLines],
    relief = { ...pumpSet, c: cyl({ stroke: 100 }), r: ['relief', {}] };
  const none = { ...pumpSet, c: cyl({ stroke: 100 }) };
  assert.match(run(none, base, [4, 'v:left']).text, /วงจรไม่มีวาล์วนิรภัย/);
  assert.match(run(relief, [...base, 'p.P-r.T', 'r.P-t.T'], [4, 'v:left']).text, /r ต่อกลับด้าน/);
  assert.match(run(relief, [...base, 'p.P-r.P'], [4, 'v:left']).text, /พอร์ต T ของ r ไม่มีทางกลับถัง/);
});

test('an actuator that stands still or runs away says why', () => {
  const parts = { u: unit(), v: valve, c: cyl({ load: 9000 }) };
  assert.match(run(parts, [...loop, ...lines], [1, 'v:left']).text, /ยกภาระไม่ไหว.*72 bar.*60 bar/);
  assert.match(
    run({ ...parts, c: cyl() }, [...loop, 'v.A-c.A'], [1, 'v:left']).text,
    /c ยืดออกไม่ได้/,
  );
  const stuck = run(
    { ...parts, c: cyl({ load: 4000 }), k: ['pilotCheck', {}] },
    [...loop, 'v.A-k.A', 'k.B-c.A', 'v.B-c.B'],
    [1, 'v:left'],
    [1],
  );
  assert.match(stuck.text, /c หดกลับไม่ได้/);
  assert.match(stuck.text, /ไม่ได้ต่อสัญญาณนำ X/);
  assert.match(
    run({ ...parts, c: cyl({ load: -3000, stroke: 2000 }) }, [...loop, ...lines], [0.3, 'v:left'])
      .text,
    /ภาระดึง c.*meter-out/,
  );
  const meterOut = run(
    { ...parts, c: cyl({ load: -3000, stroke: 2000 }), o: ['oneWay', { opening: 10 }] },
    [...loop, 'v.A-c.A', 'c.B-o.A', 'o.B-v.B'],
    [0.6, 'v:left'],
  );
  assert.equal(meterOut.text, '');
  const motor = (set, ...l) =>
    run({ u: unit(), v: valve, m: ['motor', set] }, [...loop, ...l], [1, 'v:left']).text;
  assert.match(motor({}, 'v.A-m.B', 'v.B-m.A'), /หมุนทางเดียว/);
  assert.match(motor({ torque: 20 }, 'v.A-m.A', 'v.B-m.B'), /หมุนไม่ไหว.*157 bar/);
});

test('both solenoids together, an open drain L and an impossible rod are reported', () => {
  assert.match(
    run({ u: unit(), v: centre('Closed'), c: cyl() }, [...loop, ...lines], [0.2, 'v:left v:right'])
      .text,
    /Y1 และ Y2.*อินเตอร์ล็อก/,
  );
  const branch = { u: unit(), r: ['reducing', { pressure: 20 }], g: ['gauge', {}] };
  assert.match(run(branch, ['u.P-r.P', 'r.A-g.P'], [0.5]).text, /พอร์ตระบาย L/);
  assert.equal(run(branch, ['u.P-r.P', 'r.A-g.P', 'r.L-u.T'], [0.5]).text, '');
  assert.match(
    run({ u: unit(), v: valve, c: cyl({ rod: 60 }) }, [...loop, ...lines], [0.2]).text,
    /ก้านสูบ Ø60/,
  );
});

test('every example stays quiet through its whole sequence', () => {
  for (const name of Object.keys(EXAMPLES)) {
    const doc = example(name),
      valves = doc.components.filter((c) => c.type.startsWith('valve'));
    let s = initialHydraulicState(doc);
    for (const side of [null, 'left', null, 'right', null])
      for (let i = 0; i < 15; i++) {
        const pressed = side
          ? Object.fromEntries(valves.map((v) => [v.id + ':' + side, true]))
          : {};
        s = simulate(doc, 0.2, { pressed }, s);
        assert.deepEqual(s.warnings, [], `${name} ${side}`);
      }
  }
});
