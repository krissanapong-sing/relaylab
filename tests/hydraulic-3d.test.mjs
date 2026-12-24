// Hydraulics 3D training board: every part has a body and reachable couplings, the board follows
// the simulation, and the return lines share one manifold and one hose to the power pack.
import { checkFit } from './check-fit.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Box3, Vector3 } from '../dist/vendor/three.module.min.js';
import { createKit } from '../dist/realism3d.js';
import { TYPES, createPart, portEnabled } from '../dist/hydraulic-model.js';
import { EXAMPLES, example } from '../dist/hydraulic-examples.js';
import { colours, simulation } from '../dist/hydraulic-runtime.js';
import { buildPart, FRONT, PACK } from '../dist/hydraulic-parts3d.js';
import { buildBoard } from '../dist/hydraulic-board3d.js';

const ACTS = ['Lever', 'Pushbutton', 'Solenoid', 'Hydraulic pilot', 'Detent', 'None'];
const triangles = (scene) => {
  let n = 0;
  scene.traverse((m) => {
    if (m.isMesh) n += (m.geometry.index?.count ?? m.geometry.attributes.position.count) / 3;
  });
  return n;
};
const colour = (mesh) => '#' + mesh.material.color.getHexString();

test('every panel part has a body and one coupling per port in the clearance plane', () => {
  const kit = createKit();
  for (const type of Object.keys(TYPES)) {
    if (PACK.includes(type) || type === 'text') continue;
    for (const extra of type.startsWith('valve')
      ? ACTS.map((a) => ({ leftAct: a, rightAct: a, rightSpring: false }))
      : [{}, { rotation: 180 }]) {
      const c = { ...createPart(type, 'c1', 0, 0), ...extra },
        p = buildPart(c, kit),
        box = new Box3().setFromObject(p.root);
      assert.ok(box.max.x - box.min.x > 15, type);
      TYPES[type].ports.forEach((_, i) => {
        if (!portEnabled(c, i)) return;
        assert.equal(p.ports[i]?.z, FRONT, `${type} port ${i}`);
        TYPES[type].ports.forEach((_, j) => {
          if (j > i && portEnabled(c, j))
            assert.ok(p.ports[i].distanceTo(p.ports[j]) >= 20, `${type} ports ${i}/${j} apart`);
        });
      });
      assert.equal(
        p.buttons.length > 0,
        ['Lever', 'Pushbutton', 'Solenoid'].includes(extra.leftAct),
        type + ' ' + extra.leftAct,
      );
    }
  }
  kit.dispose();
});

test('every example builds within the iPad budget and fits the view', () => {
  for (const name of Object.keys(EXAMPLES)) {
    const doc = example(name),
      board = buildBoard(doc);
    const n = triangles(board.scene);
    assert.ok(n < 45000, `${name}: ${n} triangles`);
    assert.equal(
      board.lines.length,
      doc.wires.filter((w) => {
        const types = [w.a, w.b].map(([id]) => doc.components.find((c) => c.id === id).type);
        return !types.every((t) => PACK.includes(t));
      }).length,
    );
    for (const l of board.lines) for (const v of [l.a, l.b]) assert.ok(board.byPort(v).z > 30);
    board.scene.updateMatrixWorld(true);
    if (name !== 'power')
      checkFit(
        name,
        [...board.parts.values()].map((p) => p.root),
        true,
      );
    board.dispose();
  }
});

test('pressing the solenoid on the board extends the cylinder and colours the hoses', () => {
  const doc = example('double'),
    board = buildBoard(doc),
    sim = simulation(doc),
    valve = doc.components.find((c) => c.type === 'valve42'),
    cylinder = doc.components.find((c) => c.type === 'double');
  const tip = () =>
    board.parts.get(cylinder.id).root.getObjectByName('rod-tip').getWorldPosition(new Vector3()).x;
  const update = () => {
    board.update({ state: sim.state, running: sim.running, pressed: sim.pressed });
    board.scene.updateMatrixWorld(true);
  };
  update();
  assert.ok(board.lines.every((l) => colour(l.mesh) === colours.idle));
  const rest = tip();
  sim.run();
  const control = board.buttons[0].userData.control;
  assert.equal(control, valve.id + ':left');
  board.press(control, (id) => sim.press(valve, id.split(':')[1], 'board'));
  for (let i = 0; i < 12; i++) sim.advance(0.05, 1);
  update();
  assert.ok(tip() > rest + 20, 'rod moves out');
  assert.ok(board.lines.some((l) => [colours.pressure, colours.high].includes(colour(l.mesh))));
  assert.equal(colour(board.scene.getObjectByName('return-hose')), colours.return);
  sim.release('board');
  for (let i = 0; i < 80; i++) sim.advance(0.05, 1);
  update();
  assert.ok(Math.abs(tip() - rest) < 1, 'rod returns');
});

test('a mirrored valve keeps its left actuator on the mirrored side', () => {
  const kit = createKit();
  const at = (mirrored) =>
    buildPart(
      { ...createPart('valve42', 'c1', 0, 0), mirrored, leftAct: 'Solenoid', rightAct: 'None' },
      kit,
    ).root.getObjectByName('left').position.x;
  assert.ok(at(false) < 0 && at(true) > 0);
  kit.dispose();
});

test('the page loads the board only when it is opened', () => {
  const app = readFileSync(new URL('../dist/hydraulic-app.js', import.meta.url), 'utf8'),
    html = readFileSync(new URL('../dist/hydraulics.html', import.meta.url), 'utf8');
  assert.match(app, /await import\('\.\/hydraulic-board3d\.js/);
  assert.doesNotMatch(app, /^import .*board3d/m);
  assert.match(html, /id="boardDialog"/);
  assert.doesNotMatch(html, /three\.module/);
});

test('a mirrored cylinder is reflected: port A at the cap end, rod out to the other side', () => {
  const kit = createKit();
  for (const type of ['single', 'double', 'doubleCushion', 'throughRod'])
    for (const mirrored of [false, true]) {
      const c = { ...createPart(type, 'c1', 0, 0), mirrored },
        p = buildPart(c, kit),
        side = mirrored ? -1 : 1,
        tip = () => {
          p.root.updateMatrixWorld(true);
          return p.root.getObjectByName('rod-tip').getWorldPosition(new Vector3()).x * side;
        };
      p.update({ x: { c1: 0 } });
      const rest = tip();
      p.update({ x: { c1: c.stroke } });
      assert.ok(tip() > rest + 90, type + ' extends');
      assert.ok(p.ports[0].x * side < 0 && rest > 0, type + ' port A opposite the rod');
      assert.ok(p.root.userData.strokeEnd.x * side > 0);
    }
  kit.dispose();
});

test('a suction filter sits between the tank and the pump, not on the return manifold', () => {
  const at = (type, id) => createPart(type, id, 0, 0);
  const port = (type, name) => TYPES[type].ports.findIndex((p) => p[2] === name);
  const doc = {
    components: [
      at('tank', 't'),
      at('filter', 'f'),
      at('pump', 'p'),
      at('relief', 'r'),
      at('tank', 't2'),
    ],
    wires: [
      { id: 'w1', a: ['t', 0], b: ['f', 0] },
      { id: 'w2', a: ['f', 1], b: ['p', port('pump', 'T')] },
      { id: 'w3', a: ['p', port('pump', 'P')], b: ['r', 0] },
      { id: 'w4', a: ['r', 1], b: ['t2', 0] },
    ],
  };
  const board = buildBoard(doc),
    ends = Object.fromEntries(board.lines.map((l) => [l.w.id, [l.a, l.b]]));
  assert.deepEqual(ends.w1[0], ['@pack', 'tankOut']);
  assert.deepEqual(ends.w2[1], ['@pack', 'pumpIn']);
  assert.equal(ends.w4[1][0], '@return');
  for (const l of board.lines) assert.ok(board.byPort(l.a).distanceTo(board.byPort(l.b)) > 10);
  board.dispose();
});
