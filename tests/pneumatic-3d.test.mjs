import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  TYPES,
  defaultsFor,
  example,
  EXAMPLES,
  initialState,
  solve,
  step,
  portEnabled,
} from '../dist/pneumatic-model.js';
import { createKit, buildPart, FRONT } from '../dist/pneumatic-parts3d.js';
import { buildBoard, bindHold } from '../dist/pneumatic-board3d.js';

const read = (name) => readFileSync(new URL('../dist/' + name, import.meta.url), 'utf8');
const part = (type) => ({ type, id: 'c1', x: 0, y: 0, ...defaultsFor(type) });
const colors = { supply: '#007fb6', vent: '#c27b20', trapped: '#8c6bb1', leak: '#d54444' };
const potential = { '+': '#cf3b31', 0: '#2a66c0' };

test('every catalog type has a labelled body and reachable fittings without WebGL', () => {
  const kit = createKit();
  for (const type of Object.keys(TYPES)) {
    const c = part(type),
      p = buildPart(c, kit);
    assert.ok(p.root.isGroup && p.root.children.some((m) => m.isMesh), type);
    // Junctions are drawing aids: no name tag on the board; every device has one.
    if (type === 'tubeNode' || type === 'wireNode') assert.equal(p.labels.length, 0, type);
    else assert.ok(p.labels[0].isSprite, type);
    TYPES[type].ports.forEach((_, i) =>
      assert.equal(p.ports[i]?.z === FRONT, portEnabled(c, i), type),
    );
    p.update(initialState({ components: [c], wires: [] }));
  }
  kit.dispose();
});

test('all example pipes and cables meet their actual mounted ports and bow out from the panel', () => {
  for (const name of Object.keys(EXAMPLES)) {
    const d = example(name),
      board = buildBoard(d);
    assert.equal(board.parts.size, d.components.length);
    assert.equal(board.lines.length, d.wires.length);
    for (const { w, curve, mesh } of board.lines) {
      assert.equal(mesh.geometry.type, 'TubeGeometry');
      for (const [end, t] of [
        [w.a, 0],
        [w.b, 1],
      ]) {
        const p = board.parts.get(end[0]);
        const port = p.root.localToWorld(p.ports[end[1]].clone());
        assert.ok(curve.getPoint(t).distanceTo(port) < 1e-6, name + ' ' + w.id);
      }
      for (const t of [0.01, 0.25, 0.5, 0.75, 0.99]) assert.ok(curve.getPoint(t).z > FRONT);
    }
    board.dispose();
  }
});

test('both cylinder rods follow the same extension and retraction as the model', () => {
  const kit = createKit();
  for (const type of ['single', 'double']) {
    const p = buildPart(part(type), kit);
    const positions = [0, 0.5, 1, 0].map((extension) => {
      p.update({ position: { c1: extension } });
      return p.rod.getWorldPosition(p.root.position.clone()).x;
    });
    assert.ok(positions[2] > positions[0]);
    assert.equal(positions[1], (positions[2] + positions[0]) / 2);
    assert.equal(positions[3], positions[0]);
  }
  kit.dispose();
});

test('pressure, semi-rotary angle and lamp use their own simulation signals', () => {
  const kit = createKit();
  const drive = buildPart(part('semiRotary'), kit);
  drive.update({ position: { c1: 0.5 } });
  assert.equal(drive.root.getObjectByName('arm').rotation.z, Math.PI / 2);
  for (const [type, index] of [
    ['gauge', 0],
    ['serviceUnit', 1],
  ]) {
    const gauge = buildPart(part(type), kit),
      needle = gauge.root.getObjectByName('needle');
    gauge.update({ pressure: { ['c1:' + index]: 0 } });
    const zero = needle.rotation.z;
    gauge.update({ pressure: { ['c1:' + index]: 10 } });
    assert.ok(zero > 0);
    assert.equal(needle.rotation.z, -zero);
  }
  const lamp = buildPart({ ...part('lamp'), label: 'K1' }, kit);
  const illuminated = () => lamp.root.children.some((m) => m.material?.isMeshBasicMaterial);
  lamp.update({ powered: { c1: true } });
  assert.ok(illuminated());
  lamp.update({ powered: { c1: false }, relay: { K1: true } });
  assert.ok(!illuminated());
  kit.dispose();
});

test('a held mesh dispatches the 2D side ID once and releases on up, cancel, leave or close', () => {
  const app = read('pneumatic-app.js');
  assert.match(app, /press: actuate,\s*release,/);
  const board = buildBoard(example('single'));
  const button = board.buttons.find((m) => m.userData.control === 'c2:L');
  assert.ok(button);
  const surface = new EventTarget(),
    calls = [];
  const fire = (type) =>
    surface.dispatchEvent(Object.assign(new Event(type), { pointerId: 7, button: 0 }));
  const unbind = bindHold(
    surface,
    () => button.userData.control,
    (id) => calls.push(id),
    () => calls.push('release'),
  );
  for (const type of ['pointerup', 'pointercancel', 'pointerleave']) {
    fire('pointerdown');
    fire(type);
    fire('pointerup');
  }
  fire('pointerdown');
  unbind();
  fire('pointerdown');
  assert.deepEqual(calls, Array(4).fill(['c2:L', 'release']).flat());
  board.dispose();
});

test('the board follows the real electro-pneumatic simulation and leaves unchanged frames idle', () => {
  const doc = example('ep5'),
    board = buildBoard(doc),
    sim = initialState(doc);
  const frame = { sim, net: solve(doc, sim), colors, potential, running: true };
  assert.ok(board.update(frame));
  assert.equal(board.update(frame), false);
  const find = (label) => doc.components.find((c) => c.label === label);
  const valve = board.parts.get(find('1.1').id),
    coil = board.parts.get(find('Y1.2').id);
  assert.equal(coil.root.position.x, valve.root.position.x - 75);
  const rod = board.parts.get(find('1.0').id).rod;
  const start = rod.position.x;
  sim.active[find('S1.2').id] = true;
  for (let i = 0; i < 60; i++) frame.net = step(doc, sim, 0.05);
  assert.ok(board.update(frame));
  assert.ok(rod.position.x > start);
  assert.ok(valve.root.children.some((m) => m.material?.isMeshBasicMaterial));
  for (const { mesh, w, electric, port } of board.lines) {
    const expected = electric
      ? potential[sim.wire[port]] || '#3f4f57'
      : colors[frame.net.wireStates[w.id]] || '#738f9b';
    assert.equal('#' + mesh.material.color.getHexString(), expected);
  }
  assert.equal(board.update(frame), false);
  board.dispose();
});

test('3D code only loads inside the board button handler', () => {
  const html = read('pneumatics.html'),
    app = read('pneumatic-app.js');
  assert.doesNotMatch(html, /pneumatic-(board|parts)3d|three\.module|OrbitControls/);
  assert.doesNotMatch(app, /^import .*from .*3d|from ['"].*3d\.js/m);
  assert.match(
    app,
    /\$\('boardBtn'\)\.onclick = async [\s\S]*?await import\('\.\/pneumatic-board3d\.js/,
  );
});

test('board shares resources, stays below the triangle budget and releases everything on close', () => {
  for (const name of ['sequence', 'ep5']) {
    const board = buildBoard(example(name)),
      assets = new Set(),
      disposed = new Set();
    let count = 0,
      triangles = 0;
    board.scene.traverse((o) => {
      if (!o.geometry) return;
      count++;
      triangles += (o.geometry.index?.count ?? o.geometry.attributes.position.count) / 3;
      assets.add(o.geometry);
      assets.add(o.material);
      if (o.material.map) assets.add(o.material.map);
    });
    assert.ok(assets.size < count);
    assert.ok(triangles < 60000, name + ' ' + triangles);
    for (const asset of assets) asset.addEventListener('dispose', () => disposed.add(asset));
    board.dispose();
    assert.equal(disposed.size, assets.size);
    assert.equal(board.scene.children.length, 0);
  }
});
