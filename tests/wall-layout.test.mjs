// Fundamentals Electrical 3D, "Wall" layout: every circuit is installed on one wall with the
// board, the trunking and a conduit to each device; no wire or terminal changes.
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
import { subjects, pageGroup } from '../dist/subjects.js';
import { wireRoute } from '../dist/wire-routing.js';
import { buildBenchScene, triangleCount, fitCabinet } from '../dist/wiring-bench-76.js';
import * as T from '../dist/vendor/three.module.min.js';

function bench(doc, layout = 'wall', building = true) {
  const scene = new T.Scene();
  const built = buildBenchScene(
    scene,
    {
      quality: 'low',
      layout,
      manual() {},
      building,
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
  return { scene, ...built };
}
const names = examples.map(([key]) => key).filter(subjects.fundamentals.examples);
const box = (p) => {
  p.g.updateMatrixWorld(true);
  const bounds = new T.Box3();
  p.g.traverse((m) => {
    if (!m.isMesh || m.material.transparent) return;
    m.geometry.computeBoundingBox();
    bounds.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld));
  });
  return bounds;
};

test('each house wiring example keeps all its wires, joined to the right terminals', () => {
  assert.ok(names.length >= 11);
  for (const name of names) {
    const doc = upgradeDocument(example(name)),
      b = bench(doc);
    assert.equal(b.cabinet.kind, 'wall');
    assert.equal(b.wires.length, doc.wires.length, name);
    for (const { w, mesh } of b.wires) {
      const path = mesh.geometry.parameters.path;
      for (const [u, key] of [
        [0, w.from],
        [1, w.to],
      ])
        assert.ok(path.getPointAt(u).distanceTo(b.ports.get(key)) < 0.02, name + ' ' + key);
      // In front of the wall for its whole length.
      for (let i = 0; i <= 40; i++) assert.ok(path.getPointAt(i / 40).z > 0.05, name + ' in wall');
    }
    assert.ok(triangleCount(b.scene) < 60000, name);
    const camera = new T.PerspectiveCamera(38, 810 / 900, 0.05, 2000);
    fitCabinet(camera, b.cabinet);
    for (const p of b.parts.values()) {
      const { min, max } = box(p);
      for (const v of [min, max]) {
        const q = v.clone().project(camera);
        assert.ok(Math.abs(q.x) <= 1 && Math.abs(q.y) <= 1, name + ' ' + p.tag + ' out of view');
      }
    }
  }
});

test('devices never overlap and sit where they belong', () => {
  const { groups } = subjects.fundamentals;
  const types = Object.values(catalog)
    .filter((d) => groups.includes(pageGroup(subjects.fundamentals, d)) && !/text/.test(d.type))
    .map((d) => d.type);
  const docs = names.map((n) => upgradeDocument(example(n)));
  docs.push({
    components: types.map((type, i) => ({
      id: type,
      type,
      x: i * 120,
      y: 0,
      rotation: 0,
      tag: '',
      label: '',
    })),
    wires: [],
  });
  for (const doc of docs) {
    const b = bench(doc),
      { positions, trunkY } = b.cabinet,
      list = [...b.parts.values()].map((p) => [p, box(p)]);
    list.forEach(([p, one], i) => {
      for (const [q, two] of list.slice(i + 1))
        assert.ok(
          one.max.x <= two.min.x + 0.02 ||
            two.max.x <= one.min.x + 0.02 ||
            one.max.y <= two.min.y + 0.02 ||
            two.max.y <= one.min.y + 0.02,
          `${p.c.type} overlaps ${q.c.type}`,
        );
    });
    for (const { c } of b.parts.values()) {
      const { y, zone } = positions.get(c.id);
      if (/Switch$/.test(c.type) && !/^(photo|pir)/.test(c.type) && zone !== 'board')
        assert.ok(y < trunkY, c.type);
      if (/Lamp|fluorescentTube|ceilingFan/.test(c.type)) assert.ok(y > trunkY, c.type);
      if (c.type === 'socketOutlet') assert.ok(y < 3, 'socket near the floor');
      if (/consumerUnit|Breaker|energyMeter|surgeProtector/.test(c.type))
        assert.equal(zone, 'board', c.type);
    }
  }
});

test('Diagram layout and Motor Control are unchanged by the wall option', () => {
  const doc = upgradeDocument(example('homeOneWay'));
  assert.equal(bench(doc, 'diagram').cabinet, undefined);
  const motor = bench(upgradeDocument(example('hold')), 'panel', false);
  assert.ok(motor.cabinet.strip.length);
});
