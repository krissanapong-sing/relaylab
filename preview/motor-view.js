// Project the motor housing, cooling fins and keyed shaft from the same camera.
export function drawMotor(canvas, yaw, spin) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const scale = Math.min(devicePixelRatio || 1, 2);
  if (canvas.width !== Math.round(340 * scale)) {
    canvas.width = Math.round(340 * scale);
    canvas.height = Math.round(200 * scale);
  }
  ctx.setTransform(canvas.width / 340, 0, 0, canvas.height / 200, 0, 0);
  ctx.clearRect(0, 0, 340, 200);
  const light = ctx.createRadialGradient(169, 153, 2, 169, 153, 105);
  light.addColorStop(0, '#1a252d55');
  light.addColorStop(1, '#23354100');
  ctx.save();
  ctx.translate(0, 96);
  ctx.scale(1, 0.38);
  ctx.fillStyle = light;
  ctx.fillRect(0, 35, 340, 225);
  ctx.restore();
  const faces = [],
    cs = Math.cos(yaw),
    sn = Math.sin(yaw);
  function project([x, y, z]) {
    const depth = x * sn + z * cs;
    return [168 + (x * cs - z * sn) * 1.32, 117 - y * 1.26 + depth * 0.42, depth * 0.95 + y * 0.31];
  }
  function face(points, hue, sat, lum) {
    const projected = points.map(project);
    faces.push({
      p: projected,
      z: projected.reduce((s, v) => s + v[2], 0) / points.length,
      color: `hsl(${hue} ${sat}% ${lum}%)`,
    });
  }
  function box(x, y, z, w, h, d, hue, sat, l) {
    const p = [
      [x, y, z],
      [x + w, y, z],
      [x + w, y + h, z],
      [x, y + h, z],
    ].map((v) => v);
    const q = p.map(([a, b, c]) => [a, b, c + d]);
    face(p, hue, sat, l - 8);
    face(q, hue, sat, l);
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      face([p[i], p[j], q[j], q[i]], hue, sat, l + [0, 5, 16, -6][i]);
    }
  }
  function cylinder(from, to, r, hue, sat, l, marker = false) {
    const ring = Array.from({ length: 40 }, (_, i) => {
      const a = (i * Math.PI) / 20 + (marker ? spin : 0);
      return [r * Math.cos(a), r * Math.sin(a)];
    });
    for (let i = 0; i < 40; i++) {
      const [y, z] = ring[i],
        [v, w] = ring[(i + 1) % 40];
      face(
        [
          [from, y, z],
          [to, y, z],
          [to, v, w],
          [from, v, w],
        ],
        hue,
        sat,
        l + (12 * y) / r + (5 * z) / r,
      );
      face(
        [
          [to, 0, 0],
          [to, y, z],
          [to, v, w],
        ],
        marker && i < 5 ? 42 : hue,
        marker && i < 5 ? 90 : sat,
        marker && i < 5 ? 56 : l + 5,
      );
      face(
        [
          [from, 0, 0],
          [from, v, w],
          [from, y, z],
        ],
        hue,
        sat,
        l - 5,
      );
    }
  }
  for (const x of [-38, 22]) box(x, -39, -29, 19, 8, 58, 199, 32, 32);
  cylinder(-58, 44, 32, 201, 49, 35);
  for (let x = -46; x <= 32; x += 7) cylinder(x, x + 3, 35, 201, 47, 40);
  cylinder(41, 52, 30, 202, 44, 37);
  cylinder(52, 59, 18, 205, 23, 44);
  cylinder(59, 89, 8.5, 210, 13, 65, true);
  box(-16, 29, -15, 33, 14, 30, 202, 43, 37);
  box(-18, 42, -17, 37, 4, 34, 199, 41, 46);
  faces.sort((a, b) => a.z - b.z);
  for (const { p, color } of faces) {
    ctx.beginPath();
    p.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 0.55;
    ctx.stroke();
  }
}
