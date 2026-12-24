// Logic module: function blocks, stored programs, the module in the 24 V circuit and the example.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  BLOCKS,
  diagram,
  emptyProgram,
  freshMemory,
  newBlock,
  readProgram,
  removeBlock,
  scan,
} from '../dist/logic-module.js';
import {
  TYPES,
  defaultsFor,
  emptyDoc,
  example,
  initialState,
  portPoint,
  step,
  validateDoc,
} from '../dist/pneumatic-model.js';

const one = (type, pins, extra = {}) => ({
  blocks: [{ ...newBlock(1, type), in: pins, ...extra }],
  out: ['B1', '', '', ''],
});
// Runs a program over [inputs string, seconds] stages; returns Q1 after each stage.
function play(program, stages, dt = 0.02) {
  let m = freshMemory();
  return stages.map(([bits, seconds]) => {
    for (let t = 0; t < seconds - 1e-9; t += dt)
      m = scan(
        program,
        [...bits].map((b) => b === '1'),
        m,
        dt,
      );
    return Number(m.q[0]);
  });
}
const truth = (type, pins) =>
  ['00', '01', '10', '11'].map((b) => play(one(type, pins), [[b, 0.02]])[0]).join('');

test('gates follow their truth tables; unused inputs do not count', () => {
  const p = ['I1', 'I2', '', ''];
  assert.equal(truth('and', p), '0001');
  assert.equal(truth('nand', p), '1110');
  assert.equal(truth('or', p), '0111');
  assert.equal(truth('nor', p), '1000');
  assert.equal(truth('xor', ['I1', 'I2']), '0110');
  assert.equal(truth('not', ['I1']), '1100');
  assert.equal(truth('and', ['I1', '!I2', '', '']), '0010', 'negated input');
  assert.equal(truth('and', ['', '', '', '']), '0000', 'an unwired gate stays off');
});

test('latch, timers, pulse, clock and counter', () => {
  const S = 0.02;
  assert.deepEqual(
    play(one('rs', ['I1', 'I2']), [
      ['10', S],
      ['00', S],
      ['11', S],
      ['00', S],
    ]),
    [1, 1, 0, 0],
  );
  const time = { time: 1 };
  assert.deepEqual(
    play(one('ton', ['I1'], time), [
      ['1', 0.9],
      ['1', 0.2],
      ['0', S],
      ['1', 0.5],
    ]),
    [0, 1, 0, 0],
  );
  assert.deepEqual(
    play(one('tof', ['I1', 'I2'], time), [
      ['10', S],
      ['00', 0.9],
      ['00', 0.2],
      ['10', S],
      ['01', S],
    ]),
    [1, 1, 0, 1, 0],
  );
  assert.deepEqual(
    play(one('pulse', ['I1'], time), [
      ['1', 0.9],
      ['1', 0.2],
      ['1', 2],
      ['0', S],
      ['1', S],
    ]),
    [1, 0, 0, 0, 1],
  );
  assert.deepEqual(
    play(one('clock', ['I1'], time), [
      ['1', 0.9],
      ['1', 1],
      ['1', 1],
      ['0', S],
    ]),
    [1, 0, 1, 0],
  );
  const count = one('counter', ['I1', 'I2'], { preset: 2 });
  assert.deepEqual(
    play(count, [
      ['10', 0.2],
      ['00', S],
      ['10', S],
      ['01', S],
    ]),
    [0, 0, 1, 0],
  );
});

test('a block may stand before its source and may feed back to itself', () => {
  const program = {
    blocks: [
      { id: 1, type: 'and', in: ['B2', 'HI', '', ''] },
      { id: 2, type: 'or', in: ['I1', 'B2', '', ''] },
    ],
    out: ['B1', '!B1', 'Q1', ''],
  };
  let m = scan(program, [true], freshMemory(), 0.02);
  assert.deepEqual(m.q, [true, false, false, false], 'one scan, Q1 read back in the next');
  m = scan(program, [false], m, 0.02);
  assert.deepEqual(m.q, [true, false, true, false], 'seal-in holds');
});

test('stored programs are checked; removing a block frees its connections', () => {
  const good = one('ton', ['I3'], { time: 2 });
  assert.deepEqual(readProgram(JSON.parse(JSON.stringify(good))), good);
  for (const bad of [
    null,
    {},
    { ...good, out: ['B2', '', '', ''] },
    { ...good, out: ['B1'] },
    one('ton', ['I9'], { time: 2 }),
    one('ton', ['I1'], { time: 0 }),
    { blocks: [{ id: 1, type: 'constructor', in: [] }], out: good.out },
    one('counter', ['I1', ''], { preset: 1.5 }),
    { blocks: [good.blocks[0], good.blocks[0]], out: good.out },
    { ...good, out: ['<b>', '', '', ''] },
  ])
    assert.equal(readProgram(bad), undefined, JSON.stringify(bad));
  assert.deepEqual(removeBlock(good, 1), emptyProgram());
});

test('the diagram draws every block and marks live states', () => {
  const program = {
    blocks: Object.keys(BLOCKS).map((type, i) => {
      const b = newBlock(i + 1, type);
      b.in[0] = i ? 'B' + i : 'I1';
      return b;
    }),
    out: ['B12', '!I2', 'Q1', ''],
  };
  const svg = diagram(program, scan(program, [true], freshMemory(), 0.02));
  assert.doesNotMatch(svg, /NaN|undefined/);
  for (let i = 1; i <= 12; i++) assert.match(svg, new RegExp('>B' + i + '<'));
  assert.match(svg, /#0a8f6e/);
  assert.ok(diagram(emptyProgram()).includes('Q4'));
});

test('ports are on the wiring grid and a new module has its own empty program', () => {
  for (const [x, y] of TYPES.logicModule.ports) assert.ok(x % 20 === 0 && y % 20 === 0);
  const a = defaultsFor('logicModule'),
    b = defaultsFor('logicModule');
  a.program.out[0] = 'I1';
  assert.equal(b.program.out[0], '');
});

function run(doc, s, seconds, dt = 0.02) {
  let net;
  for (let t = 0; t < seconds - 1e-9; t += dt) net = step(doc, s, dt);
  return net;
}
test('example: runs out, waits two seconds at the end and returns; stop returns it at once', () => {
  const doc = validateDoc(JSON.parse(JSON.stringify(example('epG1')))),
    s = initialState(doc),
    id = (label) => doc.components.find((c) => c.label === label).id,
    x = () => s.position[id('1.0')];
  let net = run(doc, s, 0.2);
  assert.deepEqual(net.warnings, []);
  assert.equal(x() || 0, 0);
  s.active[id('S1.2')] = true;
  run(doc, s, 0.1);
  delete s.active[id('S1.2')];
  run(doc, s, 0.5);
  assert.equal(x(), 1, 'out, held by the latch');
  assert.ok(s.powered[id('H1')] && s.relay && s.coil['Y1.2']);
  run(doc, s, 1);
  assert.equal(x(), 1, 'dwell');
  run(doc, s, 1.5);
  assert.equal(x(), 0, 'back after the timer');
  s.active[id('S1.2')] = true;
  run(doc, s, 0.1);
  delete s.active[id('S1.2')];
  run(doc, s, 0.4);
  s.active[id('S1.1')] = true;
  run(doc, s, 0.4);
  assert.equal(x(), 0, 'stop button');
});

test('without its supply the module switches nothing, forgets and tells the student', () => {
  const doc = example('epG1');
  const plus = portPoint(
    doc.components.find((c) => c.type === 'logicModule'),
    0,
  );
  assert.ok(plus);
  doc.wires = doc.wires.filter((w) => !(w.b[0] === 'c6' && w.b[1] === 0));
  const s = initialState(doc);
  s.active.c7 = true;
  const net = run(doc, s, 0.5);
  assert.ok(!s.powered.c6 && !s.lm.c6.q.some(Boolean));
  assert.ok(net.warnings.some((w) => /โมดูลลอจิก A1 ไม่มีไฟเลี้ยง/.test(w)));
});

test('an output joined straight to 0 V is a short circuit', () => {
  const part = (id, type, f = {}) => ({ id, type, x: 0, y: 0, ...defaultsFor(type), ...f });
  const doc = {
    ...emptyDoc(),
    components: [
      part('c1', 'supply24'),
      part('c2', 'supply0'),
      part('c3', 'logicModule', { program: { blocks: [], out: ['HI', '', '', ''] } }),
    ],
    wires: [
      { id: 'w1', a: ['c1', 0], b: ['c3', 0] },
      { id: 'w2', a: ['c2', 0], b: ['c3', 1] },
      { id: 'w3', a: ['c2', 0], b: ['c3', 10] },
    ],
  };
  const net = run(validateDoc(doc), initialState(doc), 0.1);
  assert.ok(net.warnings.some((w) => /ลัดวงจร/.test(w)));
});

test('a dense program is still drawn at once', () => {
  const program = {
    blocks: Array.from({ length: 24 }, (_, i) => ({
      id: i + 1,
      type: 'and',
      in: [1, 2, 3, 4].map((n) => (i + 1 + n <= 24 ? 'B' + (i + 1 + n) : '')),
    })),
    out: ['B1', '', '', ''],
  };
  const start = performance.now();
  for (let i = 0; i < 10; i++) diagram(program);
  assert.ok(performance.now() - start < 500);
  const ring = one('or', ['B1', 'I1', '', '']);
  assert.doesNotMatch(diagram(ring), /NaN|undefined/);
});

test('a supply with + and − swapped is named', () => {
  const doc = example('epG1');
  for (const w of doc.wires)
    if (w.b[0] === 'c6' && w.b[1] === 0) w.b = ['c6', 1];
    else if (w.a[0] === 'c6' && w.a[1] === 1) w.a = ['c6', 0];
  const net = run(doc, initialState(doc), 0.1);
  assert.ok(net.warnings.some((w) => /สลับขั้ว/.test(w)));
});
