// Dimensions are in bench units. Terminal indices and positions belong to the catalog.
export function buildElectricalPart(c, d, g, { box, cyl, group, ring }, p) {
  const type = c.type.replace(/^sim_/, '');
  const ivory = 0xd6d9d3,
    ink = 0x303a40,
    steel = 0xa9b5bc,
    red = 0xb93731,
    brass = 0xb89b60;
  const body = (w, h, depth, color = ivory) => box(g, 0, h / 2, 0, w, h, depth, color);
  const columns = [...new Set(d.terminals.map(([x]) => x / 38))].sort((a, b) => a - b);
  // Panel meters, control transformer and building-automation parts.
  const pivot = (x, y, z) => {
    const q = group();
    q.position.set(x, y, z);
    g.add(q);
    return q;
  };
  if (type === 'controlTransformer') {
    box(g, 0, 0.05, 0, 2.1, 0.1, 2.4, steel);
    box(g, 0, 0.62, 0, 1.55, 1.05, 0.95, 0x55606a);
    for (const z of [-0.42, 0.42]) box(g, 0, 0.62, z, 1.05, 0.78, 0.42, 0xc27a3a);
    for (const z of [-1.5, 1.5]) box(g, 0, 0.2, z, 1.9, 0.32, 0.42, ivory);
    return 1.25;
  }
  if (type === 'panelVoltmeter' || type === 'panelAmmeter') {
    box(g, 0, 0.13, 0.15, 1.62, 0.26, 1.62, 0x1d2327);
    box(g, 0, 0.28, 0.15, 1.36, 0.04, 1.36, 0xf6f5ef);
    box(g, 0, 0.12, -1.05, 1.3, 0.24, 0.4, ivory);
    const needle = pivot(0, 0.32, 0.65);
    box(needle, 0, 0, -0.42, 0.04, 0.02, 0.84, red);
    cyl(g, 0, 0.32, 0.65, 0.06, 0.04, ink);
    p.needle = needle;
    p.needleAngle =
      type === 'panelVoltmeter'
        ? (f) => 0.75 - 1.5 * Math.min(1, Math.max(0, f || 0) / 500)
        : (f) => (f ? 0.75 - 1.5 * 0.6 : 0.75);
    return 0.5;
  }
  if (type === 'currentTransformer') {
    box(g, 0, 0.32, 0, 0.18, 0.18, 3.2, 0xc9803e);
    cyl(g, 0, 0.32, 0, 0.62, 0.55, 0x2f3a40).rotation.x = Math.PI / 2;
    cyl(g, 0, 0.32, 0, 0.3, 0.57, 0x161b1e).rotation.x = Math.PI / 2;
    box(g, 1.4, 0.2, 0, 0.5, 0.4, 1.55, ivory);
    return 0.95;
  }
  if (type === 'voltSelector') {
    body(2.3, 0.42, 2.7, 0x8d969b);
    box(g, 0, 0.45, 0, 1.5, 0.05, 1.5, 0x1d2327);
    const knob = pivot(0, 0.56, 0);
    cyl(knob, 0, 0, 0, 0.36, 0.16, 0x23292d);
    box(knob, 0, 0.1, -0.2, 0.1, 0.06, 0.44, 0xf2f2ee);
    p.dial = knob;
    p.dialStep = Math.PI / 4;
    p.dialZero = Math.PI * 0.75;
    return 0.72;
  }
  if (type === 'timeSwitch') {
    body(1.45, 0.76, 1.95);
    cyl(g, 0, 0.8, 0, 0.5, 0.06, 0xf4f4f0);
    cyl(g, 0, 0.8, 0, 0.52, 0.04, 0x2a6fb0);
    const hand = pivot(0, 0.85, 0);
    box(hand, 0, 0, -0.22, 0.06, 0.03, 0.44, ink);
    p.dial = hand;
    p.dialStep = Math.PI;
    p.dialZero = 0;
    return 1.0;
  }
  if (type === 'pirSwitch') {
    box(g, 0, 0.12, 0, 1.2, 0.24, 1.2, 0x3e474d);
    box(g, 0, 0.31, 0, 1.36, 0.12, 1.36, 0xf3f2ec);
    cyl(g, 0, 0.42, 0, 0.34, 0.12, 0xf6f6f2);
    p.lens = cyl(g, 0, 0.52, 0, 0.24, 0.1, ivory);
    return 0.78;
  }
  if (type === 'surgeProtector') {
    body(1.45, 0.86, 1.75);
    box(g, 0, 0.9, 0, 1.1, 0.06, 1.2, 0x57616a);
    p.lens = box(g, 0.32, 0.94, -0.3, 0.26, 0.04, 0.2, ivory);
    return 1.1;
  }
  if (type === 'earthRod') {
    cyl(g, 0, 0.03, 0, 0.6, 0.06, 0x6b5a45);
    cyl(g, 0, 0.5, 0, 0.08, 1.0, 0xc9803e);
    box(g, 0, 0.72, 0, 0.3, 0.2, 0.3, brass);
    return 0.85;
  }
  if (type === 'ceilingFan') {
    cyl(g, 0, 0.1, 0, 0.4, 0.2, ivory);
    cyl(g, 0, 0.55, 0, 0.06, 0.8, steel);
    const spin = pivot(0, 1.02, 0);
    cyl(spin, 0, 0, 0, 0.42, 0.3, 0xf3f2ec);
    for (let i = 0; i < 3; i++) {
      const arm = group();
      arm.rotation.y = (i * Math.PI * 2) / 3;
      spin.add(arm);
      box(arm, 1.0, 0, 0, 1.35, 0.04, 0.34, 0x8a6a48);
    }
    p.spin = spin;
    return 1.25;
  }
  if (/^fuse/i.test(type)) {
    p.leds = [];
    p.ledMode = 'manual';
    p.ledOn = 0xd8402f;
    p.ledOff = ivory;
    for (const x of columns) {
      box(g, x, 0.16, 0, 0.56, 0.32, 1.62, ivory);
      const cartridge = cyl(g, x, 0.43, 0, 0.16, 1.03, ivory);
      cartridge.rotation.x = Math.PI / 2;
      p.leds.push(cartridge);
      for (const z of [-0.49, 0.49]) cyl(g, x, 0.43, z, 0.18, 0.22, brass).rotation.x = Math.PI / 2;
    }
    if (/switch/i.test(type))
      p.handle = box(g, 0, 0.69, 0, columns.at(-1) - columns[0] + 0.42, 0.13, 0.22, ink);
    return 0.97;
  }
  if (/^(rm17|phaseFailure|overload)/i.test(type)) {
    body(1.47, 0.83, 1.47, ink);
    box(g, 0, 0.87, 0, 1.34, 0.1, 1.32, ivory);
    if (/overload/i.test(type)) {
      cyl(g, -0.28, 1, 0, 0.24, 0.16, ink);
      cyl(g, 0.34, 1, -0.22, 0.13, 0.17, red);
      cyl(g, 0.34, 1, 0.21, 0.13, 0.17, 0x3b799b);
      // Trip flag: turns orange and pops up when the relay has tripped.
      p.leds = [box(g, -0.28, 1.1, 0.36, 0.34, 0.05, 0.16, 0x3a4348)];
      p.ledMode = 'manual';
      p.ledOn = 0xff7a1a;
      p.ledOff = 0x3a4348;
      p.press = p.leds[0];
      p.pressUp = 0;
      p.pressDown = 0.07;
      p.pressBase = 1.1;
    } else {
      p.leds = [-0.39, -0.17].map((x) => cyl(g, x, 0.95, -0.35, 0.067, 0.07, 0x2c4a25));
      p.ledMode = 'powered';
      p.ledOn = 0x6dff5a;
      p.ledOff = 0x2c4a25;
      for (const z of [-0.05, 0.15, 0.35]) box(g, 0.06, 0.938, z, 0.76, 0.018, 0.035, ink);
    }
    return 1.22;
  }
  if (type === 'fluke101' || type === 'energyMeter') {
    const handheld = type === 'fluke101';
    body(1.35, 0.38, 1.98, handheld ? 0xf4b921 : ivory);
    box(g, 0, 0.4, 0, 1.14, 0.08, 1.71, handheld ? ink : steel);
    box(g, 0, 0.454, -0.48, 0.92, 0.05, 0.47, 0xa6b8a2);
    if (handheld) {
      cyl(g, 0, 0.52, 0.16, 0.32, 0.16, ink);
      box(g, 0, 0.61, 0.16, 0.09, 0.04, 0.44, steel);
    } else {
      p.leds = [cyl(g, 0.38, 0.46, 0.2, 0.06, 0.05, 0x5a2a26)];
      p.ledMode = 'blink';
      p.ledOn = 0xff4a3a;
      p.ledOff = 0x5a2a26;
    }
    return 0.83;
  }
  if (type === 'e3z') {
    for (const x of [-0.58, 0.58]) {
      box(g, x, 0.47, 0, 0.4, 0.88, 0.55, ink);
      cyl(g, x - Math.sign(x) * 0.214, 0.63, 0, 0.13, 0.05, red, true);
      (p.leds ||= []).push(cyl(g, x, 0.96, 0, 0.055, 0.045, 0x6b5a2a));
    }
    p.ledMode = 'active';
    p.ledOn = 0xffb21e;
    p.ledOff = 0x6b5a2a;
    return 1.2;
  }
  if (type === 'fluorescentTube' || type === 'ledLampAC' || type === 'emergencyLamp') {
    if (type === 'fluorescentTube') {
      body(3.68, 0.19, 0.64);
      for (const x of [-1.72, 1.72]) box(g, x, 0.35, 0, 0.19, 0.44, 0.44, steel);
      p.lens = cyl(g, 0, 0.41, 0, 0.14, 3.35, ivory, true);
    } else if (type === 'ledLampAC') {
      cyl(g, 0, 0.21, 0, 0.69, 0.36, ivory);
      p.lens = cyl(g, 0, 0.42, 0, 0.64, 0.11, ivory);
    } else {
      body(1.49, 0.47, 0.82);
      p.lenses = [-0.48, 0.48].map((x) => cyl(g, x, 0.58, 0, 0.27, 0.28, ivory));
    }
    return 0.94;
  }
  if (type === 'socketOutlet') {
    body(1.36, 0.23, 1.45);
    for (const x of [-0.25, 0.25]) box(g, x, 0.242, -0.15, 0.095, 0.025, 0.34, ink);
    cyl(g, 0, 0.248, 0.32, 0.106, 0.025, ink);
    return 0.56;
  }
  if (type === 'earthBar' || type === 'neutralBar' || d.shape === 'terminalBlock') {
    const block = d.shape === 'terminalBlock',
      z = d.terminals[0][1] / 38;
    for (const x of columns) {
      if (block) box(g, x, 0.16, 0, 0.95, 0.2, 2.38, ivory);
      box(g, x, 0.16, block ? 0 : z, block ? 0.34 : 1.06, 0.11, block ? 2.15 : 0.33, brass);
    }
    return 0.52;
  }
  if (type === 'boosterStation') {
    body(1.84, 0.61, 1.38, ink);
    box(g, 0, 0.64, 0, 1.72, 0.08, 1.24, ivory);
    box(g, 0, 0.7, -0.23, 1.09, 0.06, 0.42, 0x839d9a);
    p.pumpLeds = [-0.38, 0.38].map((x) => cyl(g, x, 0.73, 0.28, 0.12, 0.09, 0x234a33));
    return 1;
  }
  if (/breaker|isolator/i.test(type)) {
    for (const x of columns) {
      box(g, x, 0.48, 0, 0.9, 0.96, 1.52, ivory);
      box(g, x, 1.0, 0, 0.61, 0.09, 0.63, ink);
    }
    p.handle = box(
      g,
      (columns[0] + columns.at(-1)) / 2,
      1.12,
      0,
      columns.at(-1) - columns[0] + 0.56,
      0.19,
      0.28,
      ink,
    );
    p.breaker = true;
    return 1.48;
  }
  if (/^junction|^arrow/i.test(type)) {
    body(0.52, 0.22, 0.52, brass);
    return 0.58;
  }
  if (/^emergency|^estop$/i.test(type)) {
    body(1.28, 0.39, 1.27, 0xe4b332);
    const cap = group();
    g.add(cap);
    cyl(cap, 0, 0.52, 0, 0.22, 0.24, ink);
    // Latched (pressed) mushroom turns darker so the locked-in state is visible from above.
    p.leds = [cyl(cap, 0, 0.72, 0, 0.48, 0.23, red)];
    p.ledMode = 'manual';
    p.ledOn = 0x7d1712;
    p.ledOff = red;
    p.press = cap;
    p.pressUp = 0;
    p.pressDown = -0.2;
    return 1.03;
  }
  if (/^roller|^limit/i.test(type)) {
    body(0.82, 0.46, 0.97, 0x51778a);
    const lever = group();
    g.add(lever);
    lever.position.set(0, 0.57, 0);
    box(lever, 0.38, 0, 0, 0.86, 0.12, 0.12, steel);
    cyl(lever, 0.78, 0.08, 0, 0.18, 0.15, ink);
    p.lever = lever;
    return 0.96;
  }
  if (/buzzer|siren|^ring$/i.test(type)) {
    cyl(g, 0, 0.3, 0, 0.53, 0.57, ink);
    cyl(g, 0, 0.61, 0, 0.58, 0.09, type === 'ring' ? steel : red);
    for (let i = -2; i <= 2; i++) box(g, 0, 0.668, i * 0.13, 0.59, 0.022, 0.05, ink);
    // Sound rings above the device while it is energised.
    p.waves = [0, 1, 2].map((i) => {
      const w = ring(g, 0.8 + i * 0.12, 0.42 + i * 0.2, 0xffc24a);
      w.visible = false;
      return w;
    });
    return 0.89;
  }
  if (/diode/i.test(type)) {
    cyl(g, 0, 0.24, 0, 0.035, 1.98, steel).rotation.x = Math.PI / 2;
    cyl(g, 0, 0.24, 0, 0.17, 0.89, ink).rotation.x = Math.PI / 2;
    cyl(g, 0, 0.24, 0.29, 0.175, 0.09, steel).rotation.x = Math.PI / 2;
    return 0.63;
  }
  if (type === 'magneticBallast' || type === 'glowStarter') {
    if (type === 'glowStarter') {
      cyl(g, 0, 0.38, 0, 0.31, 0.74, ivory);
      p.lens = cyl(g, 0, 0.78, 0, 0.12, 0.06, 0x9a9580);
    } else {
      body(1.47, 0.48, 0.61, steel);
      box(g, 0, 0.51, 0, 0.79, 0.11, 0.62, ivory);
    }
    return 0.96;
  }
  return 0;
}
