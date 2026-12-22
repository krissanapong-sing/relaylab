import { checkFit } from './check-fit.mjs';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { qualityFor } from '../dist/realism3d.js';
import { readdirSync, readFileSync } from 'node:fs';
import {
  TYPES,
  defaultsFor,
  tagOf,
  example,
  EXAMPLES,
  initialState,
  solve,
  step,
  portEnabled,
  updateMechanical,
} from '../dist/pneumatic-model.js';
import { Box3, Vector3 } from '../dist/vendor/three.module.min.js';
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
    assert.equal(board.terminals.size, d.components.length);
    const tags = new Set();
    for (const p of board.parts.values()) {
      const tag = p.c.type === 'shutoff' ? p.c.label : tagOf(p.c);
      if (!tag) continue;
      assert.ok(!tags.has(tag), name + ' ' + tag);
      tags.add(tag);
    }
    for (const c of d.components) {
      const { part, ports } = board.terminals.get(c.id);
      if (c.type === 'source') assert.equal(part.c.id, c.id);
      else assert.equal(tagOf(part.c), tagOf(c));
      if (
        c.type.startsWith('contact') ||
        c.type === 'counterReset' ||
        (c.type === 'limitNO' && name === 'epC1' && c.label === 'S1.3')
      ) {
        assert.notEqual(part.c.id, c.id);
        assert.equal(ports.length, TYPES[c.type].ports.length);
        assert.ok(board.terminals.get(c.id).names.every(Boolean));
      }
      const bounds = new Box3().setFromObject(part.root);
      ports.forEach((port) =>
        assert.ok(bounds.containsPoint(part.root.localToWorld(port.clone()))),
      );
    }
    assert.equal(board.lines.length, d.wires.length);
    for (const { w, curve, mesh } of board.lines) {
      assert.equal(mesh.geometry.type, 'TubeGeometry');
      for (const [end, t] of [
        [w.a, 0],
        [w.b, 1],
      ]) {
        const { part: p, ports } = board.terminals.get(end[0]);
        const port = p.root.localToWorld(ports[end[1]].clone());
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
    const barrel = p.root.getObjectByName('barrel').material;
    assert.ok(barrel.color.b > barrel.color.r * 3 && barrel.metalness > 0.5);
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
  // Module paths only (a version stamp such as ?v=5e3dd509 may contain "3d").
  assert.doesNotMatch(app, /^import [^;]*?from ['"][^'"?]*3d[^'"?]*\.js/m);
  assert.match(
    app,
    /\$\('boardBtn'\)\.onclick = async [\s\S]*?await import\('\.\/pneumatic-board3d\.js/,
  );
});

test('quality defaults to Low on both iPad user agents and respects saved choices', () => {
  const ipad = { platform: 'MacIntel', maxTouchPoints: 5 };
  const empty = { getItem: () => null };
  assert.equal(qualityFor(ipad, empty), 'low');
  assert.equal(qualityFor({ userAgent: 'iPad' }, empty), 'low');
  assert.equal(qualityFor({ ...ipad, maxTouchPoints: 0 }, empty), 'high');
  assert.equal(qualityFor(ipad, { getItem: () => 'high' }), 'high');
  assert.equal(
    qualityFor(ipad, {
      getItem() {
        throw Error();
      },
    }),
    'low',
  );
});
test('the model inventory covers all assets', () => {
  const credits = read('models/LICENSES.md');
  for (const file of readdirSync(new URL('../dist/models/', import.meta.url), {
    recursive: true,
    withFileTypes: true,
  })) {
    if (file.isFile() && file.name !== 'LICENSES.md')
      assert.ok(credits.includes(file.name), file.name);
  }
});
for (const [quality, budget] of [
  ['low', 60000],
  ['high', 200000],
])
  test(
    quality +
      ' board shares resources, stays below the triangle budget and releases everything on close',
    () => {
      for (const name of ['sequence', 'ep5', 'epC1', 'cascade']) {
        const board = buildBoard(example(name), quality),
          assets = new Set(),
          disposed = new Set();
        let count = 0,
          triangles = 0;
        board.scene.traverse((o) => {
          if (!o.geometry) return;
          count++;
          if (o.isMesh || o.isSprite)
            triangles += (o.geometry.index?.count ?? o.geometry.attributes.position.count) / 3;
          assets.add(o.geometry);
          assets.add(o.material);
          for (const map of [o.material.map, o.material.normalMap, o.material.roughnessMap])
            if (map) {
              assets.add(map);
              assert.ok(map.image.width <= 512 && map.image.height <= 512);
            }
        });
        assert.ok(assets.size < count);
        assert.ok(triangles <= budget, name + ' ' + triangles);
        for (const asset of assets) asset.addEventListener('dispose', () => disposed.add(asset));
        board.dispose();
        assert.equal(disposed.size, assets.size);
        assert.equal(board.scene.children.length, 0);
      }
    },
  );

function fixture(type, devices) {
  const target = { ...part(type), label: '1A1' };
  const doc = {
    components: [
      target,
      ...devices.map((device, i) => ({
        ...part(device.type),
        id: 's' + i,
        x: 700 + i * 160,
        y: 500,
        sensor: '1a1',
        sensorAt: 'end',
        ...device,
      })),
    ],
    wires: [],
  };
  const sim = initialState(doc);
  const board = buildBoard(doc);
  function move(t, dir = 0) {
    sim.position.c1 = t;
    sim.motion = { c1: dir };
    updateMechanical(doc, sim);
    board.update({ sim });
  }
  move(0);
  return {
    board,
    move,
    sim,
    drive: board.parts.get('c1'),
    devices: devices.map((_, i) => board.parts.get('s' + i)),
  };
}
const world = (m) => m.getWorldPosition(new Vector3());
function gap(p) {
  const a = world(p.cam),
    b = world(p.roller);
  assert.ok(Math.abs(a.z - b.z) < (p.cam.scale.y + p.roller.scale.y) / 2);
  return Math.hypot(a.x - b.x, a.y - b.y) - p.cam.scale.x - p.roller.scale.x;
}

test('start and end rollers touch the moving cam only on the model signal, including idle return', () => {
  for (const type of ['single', 'double', 'semiRotary']) {
    for (const sensorAt of ['start', 'end']) {
      for (const device of [
        { type: 'valve32', leftAct: 'roller' },
        { type: 'valve52', leftAct: 'none', rightAct: 'idleRoller' },
        { type: 'limitNO' },
        { type: 'limitNC' },
      ]) {
        const {
          board,
          move,
          sim,
          drive,
          devices: [p],
        } = fixture(type, [{ ...device, sensorAt }]);
        const end = sensorAt === 'end' ? 1 : 0;
        move(end);
        assert.ok(Math.abs(p.root.position.x - world(drive.rod || drive.flag).x) < 0.01);
        const idle = device.rightAct === 'idleRoller';
        assert.equal(p.roller.parent !== p.lever, idle);
        const angles = new Set();
        for (const [t, dir] of [
          [0, 0],
          [0.01, 1],
          [0.02, 1],
          [0.5, 1],
          [0.98, 1],
          [0.99, 1],
          [1, 1],
          [1, 0],
          [0.99, -1],
          [0.02, -1],
          [0.01, -1],
          [0, -1],
          [0, 0],
        ]) {
          move(t, dir);
          const on = sim.mech.s0 ?? sim.emech.s0;
          const distance = gap(p);
          // The cam rides on the roller over the last 10 % of the stroke (pre-travel) and the
          // valve switches near the stop: on ⇒ touching; far from the stop ⇒ clear; never inside.
          const nearStop = Math.abs(t - end) <= 0.1 + 1e-9;
          const why = [type, sensorAt, device.type, t, dir, on, distance].join(' ');
          assert.ok(distance > -1e-6, 'cam inside roller: ' + why);
          if (on) assert.ok(Math.abs(distance) < 1e-6, why);
          if (!nearStop) assert.ok(distance > 1, why);
          angles.add(p.lever.rotation.z);
        }
        assert.ok(angles.size > 1);
        // Pushed AWAY from the cam path at the stop (not reaching towards the rod).
        if (type !== 'semiRotary' && !idle) {
          move(end, 0);
          const pathY = world(p.cam).y,
            pushedOut = Math.abs(world(p.roller).y - pathY);
          move(1 - end, 0);
          const restOut = Math.abs(world(p.roller).y - pathY);
          assert.ok(
            pushedOut > restOut + 1,
            'lever pushed back: ' + [type, sensorAt, device.type, restOut, pushedOut],
          );
        }
        board.dispose();
      }
    }
  }
});

test('linked devices clear one another and face the same stop regardless of sheet position', () => {
  for (const type of ['double', 'semiRotary']) {
    const { board, devices, move } = fixture(type, [
      { type: 'valve32', leftAct: 'roller' },
      { type: 'limitNC' },
      { type: 'valve32', leftAct: 'idleRoller' },
    ]);
    move(0.98, 1);
    assert.ok(Math.abs(gap(devices[2])) < 1e-6, type);
    move(0.99, 1);
    for (const p of devices) assert.ok(Math.abs(gap(p)) < 1e-6, type);
    move(1, 1);
    const bounds = devices.map((p) => new Box3().setFromObject(p.root));
    for (const [i, p] of devices.entries()) {
      assert.ok(Math.abs(gap(p)) < 1e-6);
      for (const b of bounds.slice(i + 1)) assert.ok(!bounds[i].intersectsBox(b));
    }
    board.dispose();
  }
});

test('three-wire probes face the dog and magnetic clamps follow the barrel endpoints', () => {
  for (const type of [
    'proxSensor',
    'proxInductive',
    'proxCapacitive',
    'proxOptical',
    'proxMagnetic',
  ]) {
    const { board, drive, devices, move } = fixture('double', [
      { type, sensorAt: 'start' },
      { type },
    ]);
    for (const [i, p] of devices.entries()) {
      move(i);
      assert.equal(p.ports.length, 3);
      assert.ok(!p.warning);
      if (type === 'proxMagnetic') {
        const x = p.root.position.x - drive.root.position.x;
        assert.ok(Math.abs(x - (i ? 48 : -48)) < 2);
      } else {
        assert.equal(p.root.position.x, world(drive.rod).x);
        assert.equal(world(p.cam).x, p.root.position.x);
      }
    }
    board.dispose();
  }
});

test('empty and unknown targets keep the sheet layout and display an independent warning', () => {
  for (const device of [
    { type: 'valve32', leftAct: 'roller' },
    { type: 'limitNO' },
    { type: 'proxOptical' },
  ]) {
    const { board, devices } = fixture('single', [
      { ...device, sensor: '' },
      { ...device, sensor: 'missing' },
    ]);
    const [a, b] = devices;
    const scale = device.type === 'valve32' ? 1.04 : 0.88;
    assert.ok(Math.abs(b.root.position.x - a.root.position.x - 160 * scale) < 1e-6);
    for (const p of devices) {
      assert.equal(p.warning.userData.tooltip, 'ยังไม่ได้เลือกกระบอกสูบ / ไม่พบกระบอกสูบ');
      assert.ok(!board.labels.includes(p.warning));
      assert.equal(p.cam, undefined);
    }
    board.dispose();
  }
});

test('pneumatic camera fits the equipment in both tablet orientations', () => {
  for (const quality of ['low', 'high'])
    for (const name of Object.keys(EXAMPLES)) {
      const board = buildBoard(example(name), quality);
      checkFit(
        name,
        [...board.parts.values()].map((p) => p.root),
        true,
      );
      board.dispose();
    }
});

test('a shared operator drives both symbols and excess relay contacts clip onto the same body', () => {
  const components = [
    'pushNO',
    'pushNC',
    'relay',
    'contactNO',
    'contactNO',
    'contactNO',
    'contactNC',
  ].map((type, i) => ({
    ...part(type),
    id: 'p' + i,
    label: i < 2 ? 'S1' : i === 6 ? 'K99' : 'K1',
    x: i * 160,
  }));
  const board = buildBoard({ components, wires: [] });
  assert.deepEqual(
    [...board.parts.keys()].filter((id) => id.startsWith('p')),
    ['p0', 'p2', 'p6'],
  );
  const sim = initialState({ components, wires: [] });
  board.press(
    board.buttons[0].userData.control,
    (control) => {
      assert.equal(control, 'p0:L');
      sim.active.p0 = true;
      assert.equal(sim.active.p1, true);
    },
    sim,
  );
  assert.ok(sim.active.p0 && sim.active.p1);
  assert.ok(board.parts.get('p2').root.getObjectByName('auxiliary'));
  assert.ok(board.parts.get('p6').warning);
  assert.deepEqual(board.terminals.get('p5').names, ['33', '34']);
  board.dispose();
});
