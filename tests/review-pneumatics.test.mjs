// Student circuits from the Pneumatics review (Dec 2026): physics of the 5/3 centres and a
// message that names the cause whenever a circuit stands still.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  TYPES,
  EXAMPLES,
  defaultsFor,
  emptyDoc,
  example,
  initialState,
  step,
  validateDoc,
} from '../dist/pneumatic-model.js';

// parts { name: [type, settings] }, links 'a.P-b.A' (pilots: pilL / pilR), phases [seconds, names]
function run(parts, links, ...phases) {
  const ids = Object.fromEntries(Object.keys(parts).map((n, i) => [n, 'c' + (i + 1)])),
    port = (n, p) => {
      const pilot = p.match(/^pil([LR])$/);
      return TYPES[parts[n][0]].ports.findIndex((q) =>
        pilot ? q[2] === 'pilot' && q[3] === pilot[1] : q[2] === p,
      );
    },
    end = (s) => {
      const [n, p] = s.split('.');
      return [ids[n], port(n, p)];
    };
  const doc = validateDoc({
    ...emptyDoc(),
    components: Object.entries(parts).map(([n, [type, set]], i) => ({
      id: ids[n],
      type,
      x: 200 * i,
      y: 0,
      ...defaultsFor(type),
      ...('label' in defaultsFor(type) ? { label: n } : {}),
      ...set,
    })),
    wires: links.map((l, i) => ({
      id: 'w' + (i + 1),
      a: end(l.split('-')[0]),
      b: end(l.split('-')[1]),
    })),
  });
  const s = initialState(doc);
  let net;
  return phases.map(([t, on = '']) => {
    s.active = Object.fromEntries(
      on
        .split(' ')
        .filter(Boolean)
        .map((n) => [ids[n], true]),
    );
    for (let i = 0; i < Math.round(t / 0.02); i++) net = step(doc, s, 0.02);
    return {
      x: Object.fromEntries(Object.entries(ids).map(([n, id]) => [n, s.position[id]])),
      text: net.warnings.join(' | '),
    };
  });
}
const v52 = (o) => ['valve52', { leftAct: 'pushbutton', rightSpring: true, ...o }],
  v53 = (centre) => [
    'valve53',
    {
      leftAct: 'pushbutton',
      rightAct: 'pushbutton',
      leftSpring: true,
      rightSpring: true,
      centre,
    },
  ],
  button = ['valve32', { leftAct: 'pushbutton', rightSpring: true }],
  s = ['source', {}],
  lines = ['s.P-v.P', 'v.A-c.A', 'v.B-c.B'];

test('5/3 centres: pressurised creeps out by the area difference, exhaust gives way to the load, closed holds', () => {
  const at = (centre, type, force = 0) =>
    run(
      { s, v: v53(centre), c: [type, { stroke: 400, startPos: 200, ...(force ? { force } : {}) }] },
      lines,
      [0.3],
    )[0].x.c;
  assert.ok(at('pressure', 'double') > 0.6);
  for (const equal of ['throughRod', 'slideMagnetic'])
    assert.equal(at('pressure', equal), 0.5, equal);
  assert.equal(at('exhaust', 'double'), 0.5);
  assert.ok(at('exhaust', 'double', 200) < 0.4);
  assert.ok(at('exhaust', 'double', -200) > 0.6);
  assert.equal(at('closed', 'double', 200), 0.5);
});

test('signal overlap on a memory valve is named, and gone when one signal ends', () => {
  const r = run(
    {
      s,
      a: button,
      b: button,
      v: ['valve52', { leftAct: 'pilot', rightAct: 'pilot', rightSpring: false }],
      c: ['double', {}],
    },
    ['s.P-a.P', 's.P-b.P', 'a.A-v.pilL', 'b.A-v.pilR', ...lines],
    [0.3, 'a'],
    [0.3, 'a b'],
    [0.3, 'b'],
  );
  assert.deepEqual(
    r.map((q) => /สัญญาณซ้อนที่วาล์ว v/.test(q.text)),
    [false, true, false],
  );
  assert.deepEqual(
    r.map((q) => q.x.c),
    [1, 1, 0],
  );
});

test('trapped air says what is missing: 2/2 valve, plugged exhaust, pilot check without signal', () => {
  const v22 = ['valve22', { leftAct: 'pushbutton', rightSpring: true }];
  assert.match(
    run({ s, v: v22, c: ['single', {}] }, ['s.P-v.P', 'v.A-c.A'], [0.5, 'v'], [0.5])[1].text,
    /c ค้าง.*3\/2/,
  );
  assert.match(
    run(
      { s, a: v22, v: ['valve52', { leftAct: 'pilot', rightSpring: true }], c: ['double', {}] },
      ['s.P-a.P', 'a.A-v.pilL', ...lines],
      [0.5, 'a'],
      [0.5],
    )[1].text,
    /ลมค้างในท่อไพลอทของวาล์ว v/,
  );
  assert.match(
    run({ s, v: v52({ plugs: { 2: 'plug' } }), c: ['double', {}] }, lines, [0.5, 'v'])[0].text,
    /c ไม่เคลื่อนที่: ลมด้าน B/,
  );
  const check = run(
    { s, v: v52(), k: ['pilotCheck', {}], c: ['double', {}] },
    ['s.P-v.P', 'v.A-k.1', 'k.2-c.A', 'v.B-c.B'],
    [0.5, 'v'],
    [0.5],
  )[1].text;
  assert.match(check, /k: ยังไม่ได้ต่อสัญญาณที่พอร์ต 21/);
  assert.match(check, /ลมด้าน A ระบายออกไม่ได้/);
});

test('an overloaded cylinder gives the pressure it needs, p = F/A', () => {
  const [r] = run({ s, v: v52(), c: ['double', { force: 900 }] }, lines, [0.5, 'v']);
  assert.equal(r.x.c, 0);
  assert.match(r.text, /900 N .* 28\.7 bar/); // 900 N ÷ 3.14 cm²
});

test('a sensor with + and − swapped is reported', () => {
  const parts = (type) => ({ p: ['supply24', {}], z: ['supply0', {}], q: [type, {}] });
  const links = (a, b) => [`p.-q.${a}`, `z.-q.${b}`];
  for (const type of ['proxSensor', 'proxInductive', 'logicModule']) {
    const [plus, minus] = TYPES[type].ports.map((q) => q[2]);
    assert.match(run(parts(type), links(minus, plus), [0.1])[0].text, /สลับขั้ว/, type);
    assert.doesNotMatch(run(parts(type), links(plus, minus), [0.1])[0].text, /สลับขั้ว/, type);
  }
});

test('air on an exhaust port, or no air supply at all, is reported', () => {
  const wrong = run(
    { s, v: v52(), c: ['double', {}] },
    ['s.P-v.S', 'v.A-c.A', 'v.B-c.B'],
    [0.3],
    [0.3, 'v'],
  );
  assert.ok(wrong.some((r) => /วาล์ว v: ลมจ่ายเข้าที่พอร์ตระบาย S/.test(r.text)));
  assert.match(
    run({ v: v52(), c: ['double', {}] }, lines.slice(1), [0.1])[0].text,
    /ยังไม่มีแหล่งจ่ายลม/,
  );
});

test('every example stays free of these messages at rest and in its own cycle', () => {
  for (const name of Object.keys(EXAMPLES)) {
    const doc = example(name),
      st = initialState(doc),
      start = doc.components.filter((c) => c.leftAct === 'pushbutton' || TYPES[c.type].switch)[0];
    for (let i = 0; i < 300; i++) {
      st.active = i > 20 && i < 24 && start ? { [start.id]: true } : {};
      assert.deepEqual(step(doc, st, 0.02).warnings, [], name + ' ' + i);
    }
  }
});
