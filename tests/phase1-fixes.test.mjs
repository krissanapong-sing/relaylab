import test from 'node:test';
import assert from 'node:assert/strict';
import * as M from '../dist/pneumatic-model.js';
import { simulate } from '../dist/hydraulic-sim.js';
import { createPart } from '../dist/hydraulic-model.js';

const pi = (t, l) => M.TYPES[t].ports.findIndex((p) => p[2] === l);
const C = (id, type, x, y, extra = {}) => ({ id, type, x, y, ...M.defaultsFor(type), ...extra });
// Two supplies at different pressures on X and Y of a logic element, a gauge on A.
function logic(type, px, py) {
  const doc = {
    ...M.emptyDoc(),
    components: [
      C('c1', 'source', 0, 200, { pressure: px }),
      C('c2', 'source', 300, 200, { pressure: py }),
      C('c3', type, 150, 100),
      C('c4', 'gauge', 150, 0),
    ],
    wires: [
      { id: 'w1', a: ['c1', 0], b: ['c3', pi(type, 'X')] },
      { id: 'w2', a: ['c2', 0], b: ['c3', pi(type, 'Y')] },
      { id: 'w3', a: ['c3', pi(type, 'A')], b: ['c4', 0] },
    ],
  };
  M.validateDoc(doc);
  return doc;
}
const run = (doc, s = M.initialState(doc)) => {
  for (let i = 0; i < 100; i++) M.step(doc, s, 0.01);
  return s;
};

test('shuttle valve (OR) passes the higher inlet pressure (FluidSIM 5 p. 435)', () => {
  for (const [px, py] of [
    [2, 6],
    [6, 2],
  ]) {
    const s = run(logic('shuttle', px, py));
    assert.equal(s.pressure['c4:0'], 6, `X ${px} Y ${py}`);
  }
});

test('two-pressure valve (AND) passes the lower inlet pressure and keeps the inlets apart', () => {
  for (const [px, py] of [
    [2, 6],
    [6, 2],
  ]) {
    const s = run(logic('twoPressure', px, py));
    assert.equal(s.pressure['c4:0'], 2, `X ${px} Y ${py}`);
    assert.equal(s.pressure['c3:' + pi('twoPressure', 'X')], px, 'X keeps its own pressure');
    assert.equal(s.pressure['c3:' + pi('twoPressure', 'Y')], py, 'Y keeps its own pressure');
  }
});

test('shuttle valve: a higher pressure arriving later takes over the outlet', () => {
  const d = logic('shuttle', 2, 6),
    s = M.initialState(d);
  s.off.c2 = true; // Y arrives later
  run(d, s);
  assert.equal(s.pressure['c4:0'], 2);
  s.off.c2 = false;
  run(d, s);
  assert.equal(s.pressure['c4:0'], 6);
});

test('two accumulators on one line act like one of twice the volume', () => {
  const press = (vols) => {
    const comps = [createPart('powerUnit', 'c1', 0, 0)];
    comps[0].flow = 1;
    comps[0].pressure = 100;
    const wires = [];
    vols.forEach((v, i) => {
      const a = createPart('accumulator', 'c' + (i + 2), 100 * i, -200, comps);
      a.volume = v;
      a.precharge = 10;
      comps.push(a);
      wires.push({ id: 'w' + i, a: ['c1', 0], b: [a.id, 0] });
    });
    return simulate({ format: 'relaylab-hydraulic', version: 1, components: comps, wires }, 2)
      .pressure['c1:0'];
  };
  assert.ok(Math.abs(press([1, 1]) - press([2])) < 0.05);
  assert.ok(press([1]) > press([1, 1]) + 0.1, 'a second accumulator slows the pressure rise');
});

test('port names: ISO numbers by default (FluidSIM), course book letters on request', () => {
  const v52 = { id: 'c1', type: 'valve52', ...M.defaultsFor('valve52', true) },
    names = () => [0, 1, 2, 3, 4].map((p) => M.portLabel(v52, p));
  M.setPortNaming('iso');
  assert.deepEqual(names(), ['1', '2', '3', '4', '5']); // P B S A R
  assert.equal(M.portWords('valve32', 'ปกติ A→R ทำงาน P→A'), 'ปกติ 2→3 ทำงาน 1→2');
  // device names are never touched
  assert.equal(M.portWords('valve52', '1A1 Y1.2 S1.3 A+ A−'), '1A1 Y1.2 S1.3 A+ A−');
  M.setPortNaming('book');
  assert.deepEqual(names(), ['P', 'B', 'S', 'A', 'R']);
  assert.equal(M.portWords('valve32', 'P→A'), 'P→A');
  M.setPortNaming('iso');
});
