import * as T from './vendor/three.module.min.js';

// Models are selected by catalog type. Electrical ports remain at the diagram coordinates.
export function buildPlantPart(
  type,
  group,
  { box, cyl, shape, geometry, material, high = true },
  state,
) {
  const ink = 0x27333b,
    steel = 0xc1cbd0,
    brass = 0xb89958,
    blue = 0x246398;
  function ellipsoid(parent, x, y, z, a, b, c, color) {
    const mesh = shape(
      parent,
      geometry('ellipsoid', () => new T.SphereGeometry(1, high ? 24 : 12, high ? 16 : 8)),
      color,
      x,
      y,
      z,
    );
    mesh.scale.set(a, b, c);
    return mesh;
  }
  function tube(parent, points, r, color) {
    const path = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)));
    return shape(
      parent,
      new T.TubeGeometry(path, high ? 20 : 10, r, high ? 8 : 5, false),
      color,
      0,
      0,
      0,
    );
  }
  function nut(parent, x, y, z, r, h, color) {
    const mesh = shape(
      parent,
      geometry('hex-nut', () => new T.CylinderGeometry(1, 1, 1, 6)),
      color,
      x,
      y,
      z,
    );
    mesh.scale.set(r, h, r);
    return mesh;
  }
  function flange(x, y, z, r, axis) {
    const holder = new T.Group();
    holder.position.set(x, y, z);
    group.add(holder);
    if (axis === 'x') holder.rotation.z = -Math.PI / 2;
    cyl(holder, 0, 0, 0, r, 0.09, steel);
    cyl(holder, 0, 0.052, 0, r * 0.54, 0.02, ink);
    for (let n = 0; n < 6; n++) {
      const angle = (n * Math.PI) / 3;
      nut(
        holder,
        Math.sin(angle) * r * 0.78,
        0.056,
        Math.cos(angle) * r * 0.78,
        0.033,
        0.035,
        steel,
      );
    }
  }
  if (['waterPump', 'waterPump3ph', 'coolantPump', 'coolantPump3ph'].includes(type)) {
    box(group, 0, 0.12, 0, 2.85, 0.14, 1.13, 0x374650);
    for (const x of [-1.08, -0.22, 0.78])
      for (const z of [-0.4, 0.4]) {
        box(group, x, 0.24, z, 0.3, 0.19, 0.25, blue);
        nut(group, x, 0.3, z, 0.07, 0.05, steel);
      }
    cyl(group, -0.61, 0.67, 0, 0.42, 1.27, blue, true);
    for (let n = 0; n < 14; n++) {
      const a = (n * Math.PI) / 7,
        fin = box(
          group,
          -0.6,
          0.67 + 0.423 * Math.cos(a),
          0.423 * Math.sin(a),
          1.03,
          0.08,
          0.047,
          blue,
        );
      fin.rotation.x = a;
    }
    ellipsoid(group, -1.24, 0.67, 0, 0.19, 0.43, 0.43, blue);
    box(group, -0.67, 1.14, 0, 0.53, 0.25, 0.43, blue);
    box(group, -0.67, 1.285, 0, 0.57, 0.045, 0.47, 0x467ca3);
    cyl(group, 0.18, 0.67, 0, 0.11, 0.47, steel, true);
    const coupling = new T.Group();
    group.add(coupling);
    coupling.position.set(0.18, 0.67, 0);
    cyl(coupling, 0, 0, 0, 0.15, 0.23, 0xd3972c, true);
    box(coupling, 0, 0.15, 0, 0.2, 0.055, 0.055, ink);
    state.rotor = coupling;
    ellipsoid(group, 0.74, 0.66, 0, 0.38, 0.54, 0.52, blue);
    cyl(group, 1.14, 0.65, 0, 0.2, 0.48, blue, true);
    flange(1.42, 0.65, 0, 0.32, 'x');
    cyl(group, 0.69, 1.19, 0, 0.19, 0.48, blue);
    flange(0.69, 1.44, 0, 0.31, 'y');
    return 1.68;
  }
  if (type === 'levelSensor') {
    // Horizontal float switch with a buoyant ball on a hinged stainless lever.
    cyl(group, -0.68, 0.34, 0, 0.26, 0.35, steel, true);
    nut(group, -0.73, 0.37, 0, 0.29, 0.14, brass).rotation.z = Math.PI / 2;
    box(group, -0.54, 0.47, 0, 0.26, 0.35, 0.26, steel);
    const arm = new T.Group();
    group.add(arm);
    arm.position.set(-0.45, 0.49, 0);
    cyl(arm, 0.47, 0, 0, 0.043, 0.94, steel, true);
    ellipsoid(arm, 1.1, 0, 0, 0.42, 0.31, 0.31, 0xf0a936);
    cyl(arm, 1.1, 0, 0, 0.313, 0.044, 0x88622d, true);
    tube(
      group,
      [
        [-0.83, 0.4, 0],
        [-1.03, 0.45, 0.05],
        [-1.12, 0.16, 0.38],
        [-0.79, 0.13, 0.69],
      ],
      0.045,
      ink,
    );
    state.floatArm = arm;
    return 1.35;
  }
  if (type === 'flowSensor') {
    // Paddle beneath a weatherproof switch head, visible in a cutaway pipe section.
    for (const x of [-0.79, 0.79]) {
      cyl(group, x, 0.42, 0, 0.29, 0.5, steel, true);
      flange(x + Math.sign(x) * 0.29, 0.42, 0, 0.35, 'x');
    }
    const shell = shape(
      group,
      geometry(
        'flow-pipe-cutaway',
        () => new T.CylinderGeometry(1, 1, 1, 28, 1, true, Math.PI * 0.6, Math.PI * 1.15),
      ),
      0x68858e,
      0,
      0.42,
      0,
    );
    shell.scale.set(0.29, 1.15, 0.29);
    shell.rotation.z = Math.PI / 2;
    const paddle = new T.Group();
    paddle.position.set(0, 0.83, 0);
    group.add(paddle);
    box(paddle, 0, -0.22, 0, 0.045, 0.43, 0.05, steel);
    box(paddle, 0, -0.43, 0, 0.07, 0.28, 0.32, brass);
    state.paddle = paddle;
    nut(group, 0, 0.8, 0, 0.2, 0.2, brass);
    cyl(group, 0, 0.98, 0, 0.105, 0.22, steel);
    box(group, 0, 1.23, 0, 0.67, 0.39, 0.45, 0xa74224);
    box(group, 0, 1.44, 0, 0.7, 0.055, 0.48, 0xb95430);
    for (const x of [-0.24, 0.24])
      for (const z of [-0.15, 0.15]) nut(group, x, 1.48, z, 0.031, 0.024, steel);
    cyl(group, 0.42, 1.25, 0, 0.084, 0.19, ink, true);
    return 1.7;
  }
  if (type === 'stackLight') {
    cyl(group, 0, 0.19, 0, 0.39, 0.16, ink);
    cyl(group, 0, 0.52, 0, 0.095, 0.58, steel);
    cyl(group, 0, 0.85, 0, 0.26, 0.12, ink);
    const bands = [];
    for (let n = 0; n < 3; n++) {
      const y = 1.04 + (2 - n) * 0.35;
      const lens = cyl(group, 0, y, 0, 0.252, 0.31, [0x9a2523, 0xbc7a12, 0x248558][n]);
      const rings = [];
      for (let j = -2; j <= 2; j++)
        rings.push(cyl(group, 0, y + j * 0.052, 0, 0.263, 0.016, lens.material.color.getHex()));
      cyl(group, 0, y + 0.17, 0, 0.263, 0.038, ink);
      bands.push([lens, ...rings]);
    }
    cyl(group, 0, 1.96, 0, 0.265, 0.08, ink);
    ellipsoid(group, 0, 2.0, 0, 0.26, 0.046, 0.26, ink);
    state.tower = bands;
    return 2.18;
  }
  const family = type.replace(/3ph$/, '');
  if (family === 'ventFan') {
    const face = new T.Group();
    group.add(face);
    face.position.y = 0.89;
    face.rotation.x = Math.PI / 2;
    const rim = shape(
      face,
      geometry('fan-ring', () => new T.TorusGeometry(0.72, 0.08, 8, 36)),
      steel,
      0,
      0,
      0,
    );
    rim.rotation.x = Math.PI / 2;
    const blades = new T.Group();
    face.add(blades);
    cyl(blades, 0, 0, 0, 0.15, 0.2, ink);
    for (let n = 0; n < 5; n++) {
      const a = (n * Math.PI * 2) / 5,
        b = ellipsoid(blades, 0.34 * Math.cos(a), 0, 0.34 * Math.sin(a), 0.34, 0.065, 0.16, blue);
      b.rotation.y = -a - 0.22;
    }
    box(group, 0, 0.12, 0, 1.36, 0.2, 0.68, ink);
    state.fan = blades;
    return 1.82;
  }
  if (family === 'beltConveyor') {
    for (const x of [-0.95, 0.95])
      for (const z of [-0.42, 0.42]) box(group, x, 0.35, z, 0.12, 0.7, 0.12, steel);
    box(group, 0, 0.79, 0, 2.35, 0.18, 0.91, ink);
    for (const z of [-0.53, 0.53]) box(group, 0, 0.72, z, 2.45, 0.2, 0.08, blue);
    for (const x of [-1.16, 1.16])
      cyl(group, x, 0.77, 0, 0.15, 0.98, steel).rotation.x = Math.PI / 2;
    state.parcel = box(group, 0, 1.04, 0, 0.39, 0.33, 0.38, 0xae824d);
    return 1.45;
  }
  if (family === 'tankMixer') {
    cyl(group, 0, 0.52, 0, 0.63, 0.9, steel);
    cyl(group, 0, 0.99, 0, 0.59, 0.015, 0x577e8b);
    box(group, 0, 1.12, 0, 1.48, 0.13, 0.21, ink);
    cyl(group, 0, 1.32, 0, 0.23, 0.35, blue);
    state.fan = box(group, 0, 1.015, 0, 0.88, 0.05, 0.11, steel);
    return 1.65;
  }
  if (family === 'compressorLoad') {
    ellipsoid(group, 0, 0.55, 0, 1.08, 0.45, 0.45, 0xa84032);
    for (const x of [-0.7, 0.7]) box(group, x, 0.14, 0, 0.23, 0.25, 0.77, ink);
    cyl(group, -0.4, 1.13, 0, 0.26, 0.65, ink, true);
    cyl(group, 0.34, 1.12, 0, 0.22, 0.35, steel);
    for (let n = 0; n < 4; n++) cyl(group, 0.34, 1.12 + n * 0.067, 0, 0.26, 0.026, ink);
    tube(
      group,
      [
        [0.34, 1.39, 0],
        [0.7, 1.43, 0],
        [0.89, 0.88, 0],
      ],
      0.047,
      brass,
    );
    // Fan pulley on the motor end turns while the compressor runs.
    const pulley = new T.Group();
    group.add(pulley);
    pulley.position.set(-0.76, 1.13, 0);
    cyl(pulley, 0, 0, 0, 0.3, 0.06, steel, true);
    box(pulley, 0, 0.2, 0, 0.05, 0.18, 0.06, ink);
    state.rotor = pulley;
    return 1.65;
  }
  if (type === 'heatElement') {
    box(group, -0.73, 0.3, 0, 0.41, 0.48, 0.75, ink);
    // The element glows red-orange while energised.
    state.leds = [
      tube(
        group,
        [
          [-0.53, 0.39, -0.23],
          [0.66, 0.39, -0.23],
          [0.79, 0.39, 0],
          [0.65, 0.39, 0.24],
          [-0.54, 0.39, 0.24],
        ],
        0.067,
        steel,
      ),
    ];
    state.ledMode = 'powered';
    state.ledOn = 0xff5a1f;
    state.ledOff = steel;
    return 0.78;
  }
  if (type === 'ovenLoad') {
    box(group, 0, 0.65, 0, 1.44, 1.25, 1.1, steel);
    state.leds = [box(group, 0, 0.63, 0.57, 1.2, 0.84, 0.055, ink)];
    state.ledMode = 'powered';
    state.ledOn = 0xff7a2e;
    state.ledOff = ink;
    box(group, 0, 1.07, 0.64, 1.05, 0.08, 0.1, steel);
    return 1.51;
  }
  if (type === 'inletValve') {
    cyl(group, 0, 0.38, 0, 0.19, 1.43, brass, true);
    flange(0.75, 0.38, 0, 0.26, 'x');
    nut(group, 0, 0.6, 0, 0.32, 0.32, brass);
    box(group, 0, 0.96, 0, 0.49, 0.51, 0.44, ink);
    cyl(group, 0, 1.27, 0, 0.12, 0.13, steel);
    state.leds = [cyl(group, 0.18, 1.0, 0.23, 0.06, 0.04, 0x5a4a1e)];
    state.leds[0].rotation.x = Math.PI / 2;
    state.ledMode = 'powered';
    state.ledOn = 0xffd23a;
    state.ledOff = 0x5a4a1e;
    return 1.53;
  }
  if (type === 'warningBeacon' || type === 'workLight') {
    cyl(group, 0, 0.18, 0, 0.43, 0.19, ink);
    const lens =
      type === 'warningBeacon'
        ? ellipsoid(group, 0, 0.51, 0, 0.35, 0.43, 0.35, 0xc78223)
        : box(group, 0, 0.66, 0, 0.86, 0.58, 0.18, 0xe0dbba);
    if (type === 'workLight') cyl(group, 0, 0.38, 0, 0.08, 0.34, steel);
    state.light = lens;
    return 1.12;
  }
  if (type === 'beamSensor' || type === 'inductiveSensor') {
    if (type === 'inductiveSensor') {
      cyl(group, 0, 0.53, 0, 0.22, 1.25, steel, true);
      cyl(group, 0.64, 0.53, 0, 0.216, 0.055, 0x288fbc, true);
      state.leds = [cyl(group, -0.62, 0.53, 0, 0.2, 0.06, 0x6b5a2a, true)];
      for (const x of [-0.26, 0.18])
        nut(group, x, 0.53, 0, 0.3, 0.12, steel).rotation.z = Math.PI / 2;
    } else {
      box(group, 0, 0.57, 0, 0.55, 0.98, 0.5, 0xbc8a35);
      for (const y of [0.49, 0.78])
        cyl(group, 0, y, 0.27, 0.116, 0.07, 0x56231f).rotation.x = Math.PI / 2;
      state.leds = [cyl(group, 0, 1.08, 0.12, 0.07, 0.05, 0x6b5a2a)];
    }
    // Output indicator: amber while the sensor's output is switched.
    state.ledMode = 'active';
    state.ledOn = 0xffb21e;
    state.ledOff = 0x6b5a2a;
    tube(
      group,
      [
        [-0.36, 0.4, 0],
        [-0.72, 0.22, 0.05],
        [-0.88, 0.13, 0.38],
      ],
      0.045,
      ink,
    );
    return 1.24;
  }
  if (type === 'pressureSensor' || type === 'thermalSensor') {
    nut(group, 0, 0.37, 0, 0.22, 0.26, brass);
    cyl(group, 0, 0.65, 0, 0.11, 0.33, steel);
    box(group, 0, 1.0, 0, 0.64, 0.55, 0.43, 0x496b81);
    cyl(group, 0, 1.02, 0.24, 0.21, 0.05, 0xe5e2cf).rotation.x = Math.PI / 2;
    const needle = box(group, 0.04, 1.06, 0.28, 0.035, 0.19, 0.02, ink);
    needle.rotation.z = -0.64;
    if (type === 'thermalSensor') {
      tube(
        group,
        [
          [0.22, 0.8, 0],
          [0.54, 0.36, 0.13],
          [0.78, 0.21, 0.33],
          [1, 0.22, 0.36],
        ],
        0.035,
        brass,
      );
      state.gauge = needle;
    }
    state.leds = [cyl(group, 0.24, 1.3, 0.1, 0.06, 0.05, 0x6b5a2a)];
    state.ledMode = 'active';
    state.ledOn = 0xffb21e;
    state.ledOff = 0x6b5a2a;
    return 1.53;
  }
  if (type === 'airDamper' || type === 'rollingDoor') {
    const door = type === 'rollingDoor';
    for (const x of [-0.84, 0.84]) box(group, x, 0.89, 0, 0.14, 1.75, 0.35, steel);
    box(group, 0, 1.72, 0, 1.82, 0.16, 0.37, steel);
    const slats = [];
    for (let i = 0; i < 7; i++)
      slats.push(box(group, 0, 0.23 + i * 0.21, 0, 1.56, 0.185, 0.085, door ? 0x88999e : 0x447a8b));
    if (door) cyl(group, 0, 1.79, 0, 0.2, 1.88, ink, true);
    box(group, 0.99, 1.42, 0, 0.28, 0.51, 0.4, blue);
    state.slats = slats;
    state.door = door;
    return 2.16;
  }
  if (type === 'chainHoist') {
    cyl(group, 0, 1.51, 0, 0.35, 0.99, 0xc48228, true);
    // Chain falls from the drum to the hook block; the hook and its load move with the hoist position
    // and only the links above the hook are shown.
    const links = [];
    for (const x of [-0.31, 0.31])
      for (let i = 0; i < 8; i++) {
        const y = 1.21 - i * 0.145,
          link = shape(
            group,
            geometry(
              'hoist-link',
              () => new T.TorusGeometry(0.08, 0.019, high ? 6 : 4, high ? 12 : 8),
            ),
            steel,
            x,
            y,
            0,
          );
        link.scale.y = 1.22;
        link.rotation.y = i % 2 ? 0.9 : 0;
        links.push({ link, y });
      }
    const hook = new T.Group();
    group.add(hook);
    box(hook, 0, 0.5, 0, 0.78, 0.07, 0.16, ink);
    tube(
      hook,
      [
        [-0.31, 0.48, 0],
        [-0.39, 0.28, 0],
        [-0.27, 0.18, 0],
        [-0.14, 0.29, 0],
      ],
      0.058,
      ink,
    );
    box(hook, -0.27, 0.09, 0, 0.42, 0.16, 0.34, 0x9b7a4c);
    state.hoistLinks = links;
    state.hoistHook = hook;
    return 2.0;
  }
  if (type === 'liftMagnet') {
    cyl(group, 0, 0.45, 0, 0.54, 0.38, 0xd99027);
    cyl(group, 0, 0.23, 0, 0.56, 0.09, steel);
    state.leds = [cyl(group, 0.3, 0.66, 0, 0.07, 0.04, 0x5a4a1e)];
    state.ledMode = 'powered';
    state.ledOn = 0xffd23a;
    state.ledOff = 0x5a4a1e;
    const ring = shape(
      group,
      geometry('lift-eye', () => new T.TorusGeometry(0.17, 0.046, 8, 18)),
      ink,
      0,
      0.76,
      0,
    );
    tube(
      group,
      [
        [0.29, 0.67, 0],
        [0.55, 0.77, 0.11],
        [0.76, 0.28, 0.28],
      ],
      0.043,
      ink,
    );
    return 1.18;
  }
  const sourceCode = {
    sim_sourceL1: 'L1',
    sim_sourceL2: 'L2',
    sim_sourceL3: 'L3',
    sim_sourceN: 'N',
    sim_sourcePE: 'PE',
    sim_sourceGnd: 'PE',
    sim_sourcePlus: '+',
    sim_sourceNegative: '−',
    l1: 'L1',
    l2: 'L2',
    l3: 'L3',
    neutral: 'N',
    earth: 'PE',
    positive: '+',
    negative: '−',
  }[type];
  if (sourceCode) {
    const color = {
      L1: 0x9b6545,
      L2: 0x33373a,
      L3: 0x899499,
      N: 0x3183b6,
      PE: 0x378e51,
      '+': 0xb64238,
      '−': 0x36434c,
    }[sourceCode];
    box(group, 0, 0.15, 0, 0.98, 0.1, 1.55, steel);
    box(group, 0, 0.35, 0, 0.62, 0.33, 1.14, color);
    box(group, 0, 0.61, 0, 0.59, 0.27, 0.77, color);
    if (sourceCode === 'PE') box(group, 0, 0.753, 0, 0.16, 0.023, 0.68, 0xf3cf3d);
    for (const z of [-0.23, 0.23]) {
      cyl(group, 0, 0.754, z, 0.13, 0.022, ink);
      cyl(group, 0, 0.773, z, 0.089, 0.027, steel);
      box(group, 0, 0.792, z, 0.135, 0.012, 0.023, ink);
    }
    return 0.98;
  }
  return 0;
}
export function updatePlantPart(p, rt, material) {
  const plant = rt.plant?.[p.c.id];
  if (p.floatArm)
    p.floatArm.rotation.z = -0.22 + Math.max(0, Math.min(100, plant?.level ?? 30)) * 0.006;
  if (p.slats)
    p.slats.forEach((slat, i) => {
      const pos = plant?.position ?? 0;
      if (p.door) slat.position.y = 0.23 + i * 0.21 + (1.48 - i * 0.21) * pos;
      else slat.rotation.x = pos * 1.45;
    });
  if (p.hoistHook) {
    // position 0 = hook down at the floor, 1 = hook up under the drum
    const pos = Math.max(0, Math.min(1, plant?.position ?? 0.5)),
      lift = pos * 0.62;
    p.hoistHook.position.y = lift;
    for (const { link, y } of p.hoistLinks) link.visible = y >= 0.5 + lift - 0.02;
  }
  if (p.paddle) p.paddle.rotation.z = plant?.active ? 0.47 : 0;
  if (p.fan && rt.powered[p.c.id]) p.fan.rotation.y = rt.time * 5;
  if (p.parcel) p.parcel.position.x = ((plant?.phase ?? 0) - 0.5) * 1.9;
  if (p.light)
    p.light.material = material(
      rt.powered[p.c.id] ? 0xffdb70 : p.c.type === 'warningBeacon' ? 0xb46a23 : 0xbcb9a9,
    );
  if (p.tower) {
    const mask = rt.frames[p.c.id] || 0;
    p.tower.forEach((band, i) => {
      const lit = !!(mask & (1 << i)),
        color = (lit ? [0xff4637, 0xffca31, 0x53f395] : [0x922c2c, 0xa87220, 0x28714e])[i];
      band.forEach((mesh) => (mesh.material = material(color)));
    });
  }
}
