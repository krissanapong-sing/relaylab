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
import { breakerClosed, buildBenchScene, triangleCount } from '../dist/wiring-bench-76.js';
import * as T from '../dist/vendor/three.module.min.js';

function bench(doc, key, quality, manual) {
  const scene = new T.Scene();
  return buildBenchScene(
    scene,
    {
      quality,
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
