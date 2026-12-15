import { subjects } from '../dist/subjects.js';
import { panelLayout } from '../dist/panel-layout.js';
import { checkFit } from './check-fit.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';

import {
  catalog,
  kind,
  interactive,
  coilTypes,
  terminals,
  upgradeDocument,
} from '../dist/catalog.js';
import { examples, example } from '../dist/examples.js';
import { wireRoute } from '../dist/wire-routing.js';
import {
  breakerClosed,
  buildBenchScene,
  triangleCount,
  fitCabinet,
} from '../dist/wiring-bench-76.js';
import * as T from '../dist/vendor/three.module.min.js';

function bench(doc, key, quality, manual, layout) {
  const scene = new T.Scene();
  return buildBenchScene(
    scene,
    {
      quality,
      layout,
      manual,
      manualGroup(head, contacts, value) {
        for (const pole of [head, ...contacts]) manual(pole, value);
      },
      building: key === 'basic' || key.startsWith('home'),
      read: () => ({ doc }),
      catalog,
      kind,
      interactive,
      coilTypes,
      portMap: () => new Map(doc.components.flatMap((c) => terminals(c).map((t) => [t.key, t]))),
      wireRoute,
      refVariant: (c) => c.variant ?? 0,
    },
    { isWebGLRenderer: true },
    new T.DirectionalLight(),
  );
}

for (const [quality, limit] of [
  ['low', 60000],
  ['high', 200000],
]) {
  test(
    'electrical ' + quality + ' mounts every terminal on its device and fits every built-in scene',
    () => {
      for (const [key] of [...examples, ['catalog']]) {
        const doc =
          key === 'catalog'
            ? {
                components: Object.keys(catalog).map((type, i) => ({
                  id: type,
                  type,
                  x: i * 200,
                  y: 0,
                })),
                wires: [],
              }
            : upgradeDocument(example(key));
        const { ports, wires, kit, parts, terminalNames } = bench(doc, key, quality);
        const scene = [...parts.values()][0].g.parent;
        if (key !== 'catalog') {
          checkFit(
            key,
            [...parts.values()].map((p) => p.g),
          );
          const n = triangleCount(scene);
          assert.ok(n > 0 && n <= limit, key + ' ' + n);
          assert.equal(wires.length, doc.wires.length, key);
          for (const { w, mesh } of wires) {
            const { path } = mesh.geometry.parameters;
            assert.ok(path.getPoint(0).distanceTo(ports.get(w.from)) < 1e-6, key);
            assert.ok(path.getPoint(1).distanceTo(ports.get(w.to)) < 1e-6, key);
          }
        }
        if (key === 'star') {
          const byTag = (tag) => [...parts.values()].find((p) => p.tag === tag);
          assert.ok(byTag('KT1').leds.length && byTag('KT1').armature);
          assert.ok(byTag('M1').rotor && byTag('KM1').armature && byTag('Q1').breaker);
        }
        const byTag = new Map();
        for (const part of parts.values()) {
          if (!part.c.tag) continue;
          assert.ok(!byTag.has(part.tag), key + ' ' + part.tag);
          byTag.set(part.tag, part);
        }
        for (const c of doc.components) {
          if (['text', 'sim_text'].includes(c.type)) continue;
          const part = parts.get(c.id) ?? byTag.get(c.tag);
          const bounds = new T.Box3().setFromObject(part.g);
          catalog[c.type].terminals.forEach((_, i) => {
            const id = c.id + ':' + i;
            const terminal = terminalNames.get(id);
            assert.equal(terminal?.part, part, key + ' ' + id);
            assert.ok(terminal.label && bounds.containsPoint(ports.get(id)), key + ' ' + id);
            const ray = new T.Raycaster(
              ports
                .get(id)
                .clone()
                .add(new T.Vector3(0, 0.01, 0)),
              new T.Vector3(0, -1, 0),
              0,
              0.06,
            );
            assert.ok(ray.intersectObject(part.g, true).length, key + ' ' + id);
          });
        }
        kit.dispose();
      }
    },
  );
}

test('a breaker flips on its own terminal fault and returns to the manual setting on reset', () => {
  const faults = [{ node: 'q10:0' }];
  assert.equal(breakerClosed('q1', true, faults), true);
  assert.equal(breakerClosed('q10', true, faults), false);
  assert.equal(breakerClosed('q10', true, []), true);
  assert.equal(breakerClosed('q10', false, []), false);
});

test('one operator, roller, protection device or coil owns every numbered contact', () => {
  for (const [tag, types] of [
    ['S1', ['sim_buttonNO', 'sim_buttonNC']],
    ['S2', ['sim_switchNO', 'sim_switchNC']],
    ['S1.3', ['sim_rollerNC', 'sim_rollerNO']],
    ['F1', ['sim_overload3p', 'overloadNC', 'sim_contactNO']],
    ['Q1', ['sim_breaker3p', 'sim_contactNC']],
    ['K1', ['sim_coil', 'sim_contactCON', 'sim_contactCON', 'sim_contactCON']],
    ['KM1', ['sim_coil', 'sim_contactor3p', 'sim_contactNO', 'sim_contactNC']],
  ]) {
    const components = types.map((type, i) => ({ id: 'p' + i, tag, type, x: i * 120, y: 0 }));
    const values = new Map();
    const { parts, ports, terminalNames, kit } = bench(
      { components, wires: [] },
      tag,
      'low',
      (c, v) => values.set(c.id, v),
    );
    assert.equal(parts.size, 1, tag);
    const part = parts.get('p0');
    const labels = [...terminalNames.values()].map((t) => t.label);
    assert.equal(new Set(labels).size, labels.length, tag + ' ' + labels);
    assert.equal(
      new Set([...ports.values()].map((v) => v.toArray().join())).size,
      components.reduce((n, c) => n + catalog[c.type].terminals.length, 0),
    );
    if (tag === 'F1') assert.deepEqual(labels.slice(0, 4), ['95', '96', '97', '98']);
    if (tag.startsWith('S')) {
      for (const pressed of [true, false]) {
        part.actuate(pressed);
        assert.deepEqual([...values.values()], [pressed, pressed]);
      }
    } else assert.ok(part.g.getObjectByName('auxiliary'));
    kit.dispose();
  }
});

test('detached contacts without a compatible head retain separate warning badges', () => {
  const components = ['sim_contactNC', 'sim_contactNO'].map((type, i) => ({
    id: 'p' + i,
    type,
    tag: 'K9',
    x: i * 120,
    y: 0,
  }));
  const { parts, kit } = bench({ components, wires: [] }, 'unlinked', 'low');
  assert.equal(parts.size, 2);
  for (const p of parts.values()) assert.ok(p.warning);
  kit.dispose();
});

test('panel layout finds the power feeder through a junction independent of drawing and wire order', () => {
  const devices = ['KM10', 'F2', 'KM2', 'J'].map((tag, i) => ({
    tag,
    id: tag,
    type: ['contactor', 'overload3', 'contactor', 'wireJunction'][i],
    junction: tag === 'J',
    width: 3,
    height: 2,
    terminals: [{ key: tag + ':0', main: tag.startsWith('K'), line: true }],
  }));
  const wires = [
    { from: 'KM10:0', to: 'J:0' },
    { from: 'F2:0', to: 'J:0' },
  ];
  const { positions, feeders } = panelLayout(devices, wires);
  assert.equal(feeders.get('F2'), 'KM10');
  assert.ok(positions.get('KM10').x > positions.get('KM2').x);
  assert.deepEqual(positions, panelLayout(devices.reverse(), wires.reverse()).positions);
});

for (const [quality, budget] of [
  ['low', 60000],
  ['high', 200000],
]) {
  test(
    'Motor Control panel ' +
      quality +
      ' fits all assembled devices and routes every original conductor',
    () => {
      for (const [key] of examples.filter(([k]) => subjects.motor.examples(k))) {
        const doc = upgradeDocument(example(key));
        const { parts, ports, terminalNames, wires, cabinet, kit } = bench(
          doc,
          key,
          quality,
          null,
          'panel',
        );
        const { positions, feeders, width, strip } = cabinet;
        const boxes = [],
          power = [];
        for (const [id, p] of parts) {
          const pos = positions.get(id),
            box = new T.Box3().setFromObject(p.g);
          for (const [tag, other] of boxes)
            assert.ok(!box.intersectsBox(other), key + ' ' + tag + ' overlaps ' + p.tag);
          boxes.push([p.tag, box]);
          if (p.isMotor || /pump|ventFan|oven|chainHoist|rollingDoor|conveyor/i.test(p.c.type)) {
            assert.ok(box.min.x > width, key + ' ' + p.tag);
            assert.ok(
              strip.some((e) => e.device.id === id),
              key + ' ' + p.tag + ' cable',
            );
          }
          if (/button|lamp|selector|panel.*meter/i.test(p.c.type))
            assert.equal(pos.zone, 'door', key + ' ' + p.tag);
          if (/^KM/.test(p.tag) || pos.role === 'contactor') power.push({ ...pos, tag: p.tag });
          if (/overload/.test(p.c.type)) {
            const parent = positions.get(feeders.get(id));
            assert.ok(parent && parent.y > pos.y && parent.x === pos.x, key + ' ' + p.tag);
          }
        }
        power.sort((a, b) => a.x - b.x);
        for (let i = 1; i < power.length; i++) {
          const a = power[i - 1],
            b = power[i];
          assert.equal(a.y, b.y);
          assert.ok(a.tag.localeCompare(b.tag, 'en', { numeric: true }) < 0);
          assert.ok(![...positions.values()].some((p) => p.y === a.y && p.x > a.x && p.x < b.x));
        }
        if (key === 'star') {
          assert.deepEqual(
            cabinet.interlock.map((id) => parts.get(id).tag),
            ['KM2', 'KM3'],
          );
          assert.deepEqual(
            strip.filter((e) => e.device.tag === 'M1').map((e) => e.label),
            ['U1', 'V1', 'W1', 'U2', 'V2', 'W2', 'PE'],
          );
        }
        assert.equal(wires.length, doc.wires.length);
        for (const { mesh, w } of wires) {
          const { path } = mesh.geometry.parameters;
          assert.ok(mesh.geometry.attributes.position.array.every(Number.isFinite));
          for (const [key, t] of [
            [w.from, 0],
            [w.to, 1],
          ]) {
            const point = path.getPoint(t);
            assert.ok(point.distanceTo(ports.get(key)) < 1e-6);
            const part = terminalNames.get(key).part;
            assert.ok(new T.Box3().setFromObject(part.g).containsPoint(point));
          }
        }
        for (const aspect of [810 / 1080, 1080 / 810]) {
          const camera = new T.PerspectiveCamera(38, aspect, 0.05, 2000);
          fitCabinet(camera, cabinet);
          for (const root of cabinet.roots) {
            const { min, max } = new T.Box3().setFromObject(root);
            for (const x of [min.x, max.x])
              for (const y of [min.y, max.y])
                for (const z of [min.z, max.z]) {
                  const v = new T.Vector3(x, y, z).project(camera);
                  assert.ok(Math.max(Math.abs(v.x), Math.abs(v.y), Math.abs(v.z)) <= 1, key);
                }
          }
        }
        const count = triangleCount(cabinet.roots[0].parent);
        assert.ok(count <= budget, key + ' ' + count);
        kit.dispose();
      }
    },
  );
}
test('Diagram keeps the existing placement and Fundamentals ignores Panel', () => {
  for (const [key] of examples) {
    const doc = upgradeDocument(example(key)),
      before = bench(doc, key, 'low'),
      after = bench(doc, key, 'low', null, subjects.motor.examples(key) ? 'diagram' : 'panel');
    assert.equal(after.cabinet, undefined);
    assert.deepEqual(after.ports, before.ports);
    for (const [id, p] of before.parts)
      assert.deepEqual(after.parts.get(id).g.position, p.g.position);
    before.kit.dispose();
    after.kit.dispose();
  }
});
