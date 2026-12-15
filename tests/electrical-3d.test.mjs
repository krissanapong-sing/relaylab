import { checkFit } from './check-fit.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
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

for (const [quality, limit] of [
  ['low', 60000],
  ['high', 200000],
]) {
  test(
    'electrical ' + quality + ' preserves terminal anchors and fits every built-in scene',
    () => {
      const coords = {};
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
        const scene = new T.Scene();
        const { ports, wires, kit, parts } = buildBenchScene(
          scene,
          {
            quality,
            building: key === 'basic' || key.startsWith('home'),
            read: () => ({ doc }),
            catalog,
            kind,
            interactive,
            coilTypes,
            portMap: () =>
              new Map(doc.components.flatMap((c) => terminals(c).map((t) => [t.key, t]))),
            wireRoute,
            refVariant: (c) => c.variant ?? 0,
          },
          { isWebGLRenderer: true },
          new T.DirectionalLight(),
        );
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
        for (const [id, v] of ports) {
          const [part, index] = id.split(':');
          const i = doc.components.findIndex((c) => c.id === part);
          coords[key + ' ' + i + ' ' + doc.components[i].type + ':' + index] = v
            .toArray()
            .map((x) => +x.toFixed(6))
            .join();
        }
        kit.dispose();
      }
      // Frozen at d47a3d8. Use component order because example IDs are generated at load time.
      assert.equal(
        createHash('sha256')
          .update(JSON.stringify(Object.entries(coords).sort()))
          .digest('hex'),
        '1f45839b8257959c88ab413fd237a890b132a323abaed7551606938d4907deaf',
      );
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
