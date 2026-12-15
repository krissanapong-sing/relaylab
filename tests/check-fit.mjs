import assert from 'node:assert/strict';
import { Box3, PerspectiveCamera, Vector3 } from '../dist/vendor/three.module.min.js';
import { fitParts } from '../dist/camera-fit3d.js';

export function checkFit(name, roots, vertical = false) {
  for (const [w, h] of [
    [810, 1080],
    [1080, 810],
  ]) {
    const camera = new PerspectiveCamera(38, w / h, vertical ? 1 : 0.05, 100000);
    const { target } = fitParts(camera, roots, vertical);
    const label = name + ' ' + w + '×' + h;
    const visible = new Box3();
    const point = new Vector3();
    for (const root of roots) {
      if (root.userData.strokeEnd) {
        const end = root.localToWorld(root.userData.strokeEnd.clone()).project(camera);
        assert.ok(Math.abs(end.x) <= 1 && Math.abs(end.y) <= 1, label + ' stroke end');
      }
      const { min, max } = new Box3().setFromObject(root);
      for (const x of [min.x, max.x])
        for (const y of [min.y, max.y])
          for (const z of [min.z, max.z]) {
            point.set(x, y, z).project(camera);
            assert.ok(
              Math.max(Math.abs(point.x), Math.abs(point.y), Math.abs(point.z)) <= 1,
              label + ' clipped ' + root.name,
            );
          }
      // Measure the equipment itself, without label sprites, shadows or the
      // spare space reserved for the cylinder stroke.
      root.traverseVisible((m) => {
        if (!m.isMesh || m.material.depthWrite === false) return;
        const positions = m.geometry.attributes.position;
        for (let i = 0; i < positions.count; i++) {
          visible.expandByPoint(
            point.fromBufferAttribute(positions, i).applyMatrix4(m.matrixWorld).project(camera),
          );
        }
      });
    }
    const fill = (visible.max.x - visible.min.x) / 2;
    const elevation =
      (Math.asin(camera.position.clone().sub(target).normalize().y) * 180) / Math.PI;
    assert.ok(elevation >= 30 && elevation <= 40.001, label + ' elevation ' + elevation);

    assert.ok(fill >= 0.5, label + ' width ' + fill);
  }
}
