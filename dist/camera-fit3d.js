import { Box3, Vector3 } from './vendor/three.module.min.js';

// Use one world-space box per placed part. Empty corners between sparse parts
// should not force the camera back. Leave panel geometry and wiring out.
function partCorners(roots) {
  const points = [];
  for (const root of roots) {
    const bounds = new Box3().setFromObject(root);

    const { min, max } = bounds;
    if (min.x > max.x) continue;
    for (const x of [min.x, max.x])
      for (const y of [min.y, max.y])
        for (const z of [min.z, max.z]) points.push(new Vector3(x, y, z));
  }
  return points;
}

// For a point (x,y,z) in camera axes, the right edge constraint is
// x + z * slope <= targetX + distance * slope. Solve both edges of
// each axis to centre the silhouette, including near-side perspective.
function frame(points, direction, aspect, tan) {
  const right = new Vector3().crossVectors(new Vector3(0, 1, 0), direction).normalize();
  const up = new Vector3().crossVectors(direction, right);
  function axis(basis, slope) {
    let lo = Infinity,
      hi = -Infinity;
    for (const p of points) {
      const x = p.dot(basis),
        z = p.dot(direction) * slope;
      lo = Math.min(lo, x - z);
      hi = Math.max(hi, x + z);
    }
    return { mid: (lo + hi) / 2, distance: (hi - lo) / (2 * slope) };
  }
  const x = axis(right, tan * aspect),
    y = axis(up, tan);
  const distance = Math.max(x.distance, y.distance);
  const target = right.clone().multiplyScalar(x.mid).addScaledVector(up, y.mid);
  let left = Infinity,
    rightmost = -Infinity;
  for (const p of points) {
    const u = (p.dot(right) - x.mid) / ((distance - p.dot(direction)) * tan * aspect);
    left = Math.min(left, u);
    rightmost = Math.max(rightmost, u);
  }
  return { target, direction, distance, width: (rightmost - left) / 2 };
}

export function fitParts(camera, roots, vertical = false) {
  const points = partCorners(roots);
  if (!points.length) return null;
  const size = new Box3().setFromPoints(points).getSize(new Vector3());
  for (const root of roots) {
    const end = root.userData.strokeEnd;
    if (end) points.push(root.localToWorld(end.clone()));
  }
  const centre = new Box3().setFromPoints(points).getCenter(new Vector3());
  points.forEach((p) => p.sub(centre));

  // Tall stacks in landscape need a wider lens to bring the top cylinder
  // forward while keeping the bottom valve in frame at a 40 degree elevation.
  const tall = vertical && size.y > size.x * 1.6 && camera.aspect > 1;
  const elevation = tall ? 40 : 35;
  camera.fov = tall ? 79 : 38;
  const tan = Math.tan((camera.fov * Math.PI) / 360) * (tall ? 0.95 : 0.92);
  // Try both long edges of the bench. Prefer a close view among angles
  // spanning at least 85% of the padded width.
  const angles = tall
    ? [10]
    : vertical
      ? [0, 12, -12]
      : [0, -15, 15, -30, 30, -45, 45, -60, 60, -75, 75, -90];
  let best;
  for (const yaw of angles) {
    const a = (yaw * Math.PI) / 180;
    const direction = new Vector3(
      Math.sin(a),
      Math.tan((elevation * Math.PI) / 180),
      Math.cos(a),
    ).normalize();
    const view = frame(points, direction, camera.aspect, tan);
    if (
      !best ||
      (view.width >= 0.85 && best.width < 0.85) ||
      (view.width >= 0.85 && view.distance < best.distance * 0.98) ||
      (best.width < 0.85 && view.width > best.width)
    )
      best = view;
  }
  best.target.add(centre);
  camera.position.copy(best.target).addScaledVector(best.direction, best.distance);
  // Slide the orbit pivot along the same sight line onto the device plane.
  const axis = vertical ? 'z' : 'y';
  const offset = (centre[axis] - best.target[axis]) / best.direction[axis];
  best.target.addScaledVector(best.direction, offset);
  best.distance -= offset;
  camera.lookAt(best.target);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  return best;
}
