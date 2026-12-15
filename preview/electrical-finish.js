// Dimensions follow the bench scale. The 35 mm rail spans one 40-unit symbol pitch.
const steel = 0xa9b5bc,
  graphite = 0x263640,
  ivory = 0xf0eee6,
  blue = 0x176297,
  brass = 0xb89b60;
export function mountPanel(scene, c, e, building, box, cyl, high) {
  const w = e.x + 2,
    d = e.z + 2;
  for (const sign of [-1, 1]) {
    const x = c.x + sign * (w / 2 - 0.08),
      z = c.z + sign * (d / 2 - 0.08);
    const edge = building ? 0x918a80 : graphite;
    box(scene, x, 0, c.z, 0.16, building ? 0.09 : 0.4, d, edge);
    box(scene, c.x, 0, z, w - 0.32, building ? 0.09 : 0.4, 0.16, edge);
    for (const end of [-1, 1]) {
      const bx = x - sign * 0.33,
        bz = c.z + end * (d / 2 - 0.42);
      cyl(scene, bx, 0.015, bz, 0.148, 0.05, graphite);
      cyl(scene, bx, 0.067, bz, 0.108, 0.058, steel);
      box(scene, bx, 0.1, bz, 0.15, 0.01, 0.03, graphite).rotation.y = 0.6;
    }
    if (building) continue;
    // Slotted side ducts with fingers and a snap-on cover.
    const mid = x - sign * 0.54;
    box(scene, mid, 0.04, c.z, 0.64, 0.08, d - 1.5, graphite);
    const n = Math.ceil((d - 1.5) / 0.36),
      pitch = (d - 1.5) / n;
    for (let i = 0; i < n; i++) {
      const zz = c.z + (i - (n - 1) / 2) * pitch;
      for (const side of [-1, 1])
        box(scene, mid + side * 0.27, 0.21, zz, 0.06, 0.36, pitch * 0.62, 0xbac5cd);
    }
    box(scene, mid, 0.42, c.z, 0.54, 0.075, d - 1.5, 0xced5d7);
    if (high)
      for (const side of [-1, 1])
        box(scene, mid + side * 0.19, 0.46, c.z, 0.025, 0.012, d - 1.6, 0x8c9ca5);
  }
}

// Crimp sleeves follow the first and last segments, including offset lanes.
export function cableSleeves(scene, points, building, box, cyl) {
  for (const i of [0, points.length - 1]) {
    const start = points[i],
      v = points[i ? i - 1 : 1].clone().sub(start);
    const len = Math.min(0.18, v.length() * 0.65);
    v.normalize();
    const m = cyl(
      scene,
      ...start
        .clone()
        .addScaledVector(v, len / 2)
        .toArray(),
      0.072,
      len,
      steel,
    );
    m.quaternion.setFromUnitVectors(m.up, v);
    const collar = cyl(
      scene,
      ...start.clone().addScaledVector(v, len).toArray(),
      0.083,
      len * 0.42,
      graphite,
    );
    collar.quaternion.copy(m.quaternion);
  }
  if (!building) return;
  for (let i = 2; i < points.length - 1; i++) {
    const a = points[i - 1],
      b = points[i],
      length = a.distanceTo(b);
    if (length < 0.62) continue;
    const angle = Math.atan2(a.z - b.z, b.x - a.x);
    // Shallow open PVC trunking keeps the conductor and trace colour visible.
    const mid = a.clone().lerp(b, 0.5);
    box(scene, mid.x, 0.14, mid.z, length - 0.22, 0.29, 0.29, 0xd9d7cd).rotation.y = angle;
    for (const side of [-0.135, 0.135])
      box(
        scene,
        mid.x + side * Math.sin(angle),
        0.33,
        mid.z + side * Math.cos(angle),
        length - 0.24,
        0.12,
        0.032,
        ivory,
      ).rotation.y = angle;
  }
}

export function dressDevice(
  p,
  {
    box,
    cyl,
    legend,
    high,
    contacts,
    kind,
    width,
    assemblyWidth,
    building,
    shadow,
    terminals,
    fieldHeight,
  },
) {
  const { g, c } = p,
    t = c.type.replace(/^sim_/, '');
  const span =
    Math.max(...terminals.map(([x]) => x / 38), 0) - Math.min(...terminals.map(([x]) => x / 38), 0);
  const screw = (x, y, z) => {
    cyl(g, x, y, z, 0.062, 0.026, steel);
    box(g, x, y + 0.015, z, 0.089, 0.006, 0.016, graphite).rotation.y = 0.65;
  };
  const tag = (text, x, y, z, w, d = 0.18) => legend(g, text, x, y, z, w, d, '#e9ede8', '#152830');
  const timer = ['ton', 'toff', 'tontoff', 'pulse', 'flasher'].includes(kind);
  const relay = contacts && !contacts.some((a) => /contactor|contact[234]/i.test(a.type));
  const bodyWidth = contacts ? assemblyWidth : Math.max(width, span + 0.8);

  const bar = t === 'earthBar' || t === 'neutralBar';
  shadow(
    g,
    0.04,
    bar ? bodyWidth * 1.5 : fieldHeight ? 1.96 : Math.min(6, bodyWidth * 1.67),
    bar ? 1.19 : p.isMotor ? 3.9 : 2.85,
    0.004,
    bar ? terminals[0][1] / 38 : 0.055,
  );
  // Insulating saddles join the exposed terminal blocks to their enclosures.
  if (!contacts && !fieldHeight && !bar && !p.multi) {
    for (const [dx, dz] of terminals) {
      const x = dx / 38,
        z = dz / 38,
        r = Math.hypot(x, z);
      if (r < 0.83 || r > 2.4) continue;
      box(
        g,
        x * 0.68,
        0.053,
        z * 0.68,
        r * 0.64,
        0.108,
        0.32,
        building ? 0xbfc1b9 : graphite,
      ).rotation.y = Math.atan2(-z, x);
    }
  }
  if (!building && (contacts || p.breaker || p.coil || /overload|fuse|contactor/i.test(t))) {
    const length = bodyWidth + 1.24;
    box(g, 0, 0.017, 0, length, 0.05, 0.77, steel);
    for (const side of [-1, 1]) {
      box(g, 0, 0.057, side * 0.36, length, 0.08, 0.05, graphite);
      box(g, 0, 0.099, side * 0.44, length, 0.035, 0.17, steel);
      for (const inset of [0.21, 0.53])
        box(g, side * (length / 2 - inset), 0.045, 0, 0.19, 0.008, 0.11, graphite);
    }
  }
  if (fieldHeight) return;
  if (contacts || p.armature) {
    const y = contacts ? 1 : 0.85;
    if (relay || timer) {
      box(g, 0, 0.16, 0, bodyWidth + 0.09, 0.24, 1.96, graphite);
      for (const side of [-1, 1])
        box(g, side * (bodyWidth / 2 - 0.11), 0.62, 0, 0.08, 0.78, 0.94, blue);
    }
    if (contacts) {
      for (const s of [-1, 1]) {
        box(g, 0, 1, s * 0.52, bodyWidth - 0.44, 0.032, 0.062, blue);
        if (high)
          for (let i = -1; i <= 1; i++)
            box(g, s * (bodyWidth / 2 - 0.25), 1, i * 0.115, 0.075, 0.025, 0.056, graphite);
      }
      box(g, 0, 1.013, -0.245, 0.68, 0.06, 0.052, ivory);
    }
    if (timer) {
      p.leds = [cyl(g, -0.39, y + 0.06, -0.29, 0.066, 0.05, 0x234a33)];
      p.ledMode = 'powered';
      p.ledOn = 0x7dff9a;
      p.ledOff = 0x234a33;
      const x = contacts ? bodyWidth / 2 - 0.42 : 0.43;
      if (!contacts) {
        cyl(g, x, y + 0.1, 0, 0.18, 0.14, ivory);
        box(g, x, y + 0.18, -0.07, 0.037, 0.018, 0.17, graphite);
      }
      for (let i = -3; i <= 3; i++)
        box(
          g,
          x + 0.219 * Math.sin(i * 0.63),
          y + 0.012,
          -0.219 * Math.cos(i * 0.63),
          0.018,
          0.015,
          0.048,
          ivory,
        ).rotation.y = -i * 0.63;
    }
  } else if (p.isMotor && p.rotor && !/motordc/i.test(t)) {
    cyl(g, -1.21, 0.82, 0, 0.61, 0.22, 0x1c4f72, true);
    cyl(g, 0.695, 0.82, 0, 0.535, 0.13, 0x1d5279, true);
    cyl(g, 0.785, 0.82, 0, 0.32, 0.08, steel, true);
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4;
      cyl(
        g,
        0.777,
        0.82 + 0.435 * Math.cos(angle),
        0.435 * Math.sin(angle),
        0.047,
        0.055,
        steel,
        true,
      );
    }
    for (let i = -3; i <= 3; i++)
      box(g, -1.325, 0.82 + i * 0.12, 0, 0.024, 0.052, 0.87 - Math.abs(i) * 0.07, graphite);
    box(g, -0.25, 1.61, 0, 0.79, 0.065, 0.73, 0x194c6a);
    for (const x of [-0.55, 0.05]) for (const z of [-0.27, 0.27]) screw(x, 1.65, z);
    tag('3 ~', -0.25, 1.648, 0, 0.38, 0.23);
    box(p.rotor, 0.005, 0.243, 0, 0.42, 0.035, 0.067, graphite);
    for (const z of [-0.68, 0.68]) {
      box(g, -0.19, 0.27, z, 1.96, 0.16, 0.23, 0x205579);
      for (const x of [-0.99, 0.58]) screw(x, 0.36, z);
    }
  } else if (/^overload/i.test(t)) {
    tag('TEST', 0.34, 0.932, -0.47, 0.46, 0.13);
    tag('RESET', 0.34, 0.932, 0.47, 0.49, 0.13);
    cyl(g, -0.28, 1.09, 0, 0.19, 0.04, ivory);
    box(g, -0.31, 1.117, -0.07, 0.035, 0.024, 0.19, graphite).rotation.y = 0.4;
    for (let i = -4; i <= 4; i++)
      box(
        g,
        -0.28 + 0.31 * Math.sin(i * 0.49),
        0.932,
        -0.31 * Math.cos(i * 0.49),
        0.022,
        0.018,
        0.075,
        graphite,
      ).rotation.y = -i * 0.49;
  } else if (/^consumerUnit/.test(t)) {
    const xs = terminals.map(([x]) => x / 38),
      zs = terminals.map(([, z]) => z / 38);
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2,
      cz = (Math.min(...zs) + Math.max(...zs)) / 2;
    for (const sign of [-1, 1]) {
      box(
        g,
        cx,
        0.46,
        cz + sign * ((Math.max(...zs) - Math.min(...zs)) / 2 + 0.26),
        span + 0.65,
        0.13,
        0.11,
        0xa3aeb2,
      );
      box(
        g,
        cx + sign * (span / 2 + 0.26),
        0.46,
        cz,
        0.11,
        0.13,
        Math.max(...zs) - Math.min(...zs) + 0.5,
        0xa3aeb2,
      );
    }
    for (const lever of p.levers.length ? p.levers : [p.handle]) {
      const { x, z } = lever.position;
      tag(
        lever.userData.bit === undefined || lever.userData.bit === 6
          ? 'MAIN'
          : String(lever.userData.bit + 1),
        x,
        0.835,
        z - 0.26,
        0.35,
        0.16,
      );
      box(g, x, 0.841, z + 0.27, 0.19, 0.025, 0.055, blue);
    }
    if (p.multi) {
      box(g, -240 / 38, 0.453, 30 / 38, 0.25, 0.024, 110 / 38, blue);
      box(g, 80 / 38, 0.453, -80 / 38, 220 / 38, 0.024, 0.25, 0x26843d);
    } else box(g, 80 / 38, 0.457, 20 / 38, 0.22, 0.03, 1.05, brass);
  } else if (p.breaker) {
    const xs = [...new Set(terminals.map(([x]) => x / 38))];
    const residual = /rccb|rcbo/i.test(t);
    for (const x of xs) {
      box(g, x, 0.97, -0.63, 0.85, 0.04, 0.1, blue);
      tag('I', x, 0.972, -0.443, 0.26, 0.15);
      tag('O', x, 0.972, 0.44, 0.26, 0.15);
      box(g, x, 0.972, 0.62, 0.52, 0.027, 0.067, graphite);
    }
    if (residual) {
      cyl(g, xs[0] - 0.29, 1.02, -0.46, 0.114, 0.095, 0xf2b52b);
      tag('T', xs[0] - 0.29, 1.071, -0.46, 0.125, 0.125);
    }
    if (xs.length > 1) box(p.handle, 0, 0.102, 0, span + 0.39, 0.02, 0.062, 0x718692);
  } else if (t === 'socketOutlet') {
    box(g, 0, 0.099, 0, 1.48, 0.19, 1.54, graphite);
    cyl(g, 0, 0.236, 0, 0.55, 0.009, 0xd9d6ca);
    cyl(g, 0, 0.341, 0.32, 0.068, 0.18, brass);
    for (const x of [-0.57, 0.57]) screw(x, 0.245, 0);
  } else if (t === 'energyMeter') {
    tag('kWh', 0, 0.49, -0.48, 0.75, 0.29);
    box(g, 0, 0.455, 0.58, 1.03, 0.08, 0.31, graphite);
    for (const x of [-0.39, -0.13, 0.13, 0.39]) screw(x, 0.505, 0.58);
  } else if (t === 'surgeProtector') {
    tag('SPD', 0, 0.94, 0.22, 0.8, 0.29);
    box(g, -0.34, 0.945, -0.31, 0.34, 0.045, 0.2, 0xd54f29);
  } else if (t === 'earthRod') {
    cyl(g, 0.19, 0.72, 0, 0.077, 0.16, steel, true);
    cyl(g, 0, 0.24, 0, 0.111, 0.29, brass);
  } else if (t === 'neutralBar' || t === 'earthBar') {
    box(
      g,
      0,
      0.082,
      terminals[0][1] / 38,
      span + 1.15,
      0.145,
      0.58,
      t === 'earthBar' ? 0x208641 : blue,
    );
  } else if (t === 'incandescentLamp') {
    for (const y of [0.23, 0.32, 0.41]) cyl(g, 0, y, 0, 0.27, 0.04, 0xd0cbc1);
    for (const x of [-0.45, 0.45]) screw(x, 0.17, 0);
  } else if (p.rocker || t === 'twoGangSwitch' || t === 'dimmerSwitch') {
    for (const sign of [-1, 1]) screw(sign * (p.multi ? 0.76 : 0.55), 0.38, 0);
    if (p.rocker) box(g, 0, 0.37, 0, 0.83, 0.018, 0.99, graphite);
  } else if (p.press && /^emergency|^estop/i.test(t)) {
    cyl(g, 0, 0.407, 0, 0.625, 0.05, 0xffcc05);
    cyl(g, 0, 0.449, 0, 0.34, 0.045, graphite);
    cyl(p.press, 0, 0.595, 0, 0.42, 0.09, 0x8a1415);
  } else if (p.actuator || t === 'lamp' || t === 'lampBlink' || (p.input && p.handle)) {
    for (const x of [-0.54, 0.54]) for (const z of [-0.56, 0.56]) screw(x, 0.711, z);
    if (p.handle) box(p.handle, 0, 0.076, -0.135, 0.047, 0.025, 0.21, ivory);
    if (p.lens) cyl(g, 0, 0.715, -0.08, 0.49, 0.034, graphite);
  } else if (/^sourceL1L2L3/.test(t)) {
    tag('3 ~', 0, 0.885, 0, 1.23, 0.37);
  }
}
