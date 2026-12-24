// Training-board models of the hydraulic parts, built from boxes and cylinders (own designs).
// Units are panel millimetres; every coupling ends in one clearance plane (FRONT).
import * as T from './vendor/three.module.min.js';
import {
  steel,
  dark,
  blue,
  brass,
  rubber,
  white,
  chrome,
  bowl,
  V,
} from './realism3d.js?v=38fbf7f1';
import { TYPES, isMirrored, key, localPorts, portEnabled } from './hydraulic-model.js?v=2a8029ae';
import { CYLINDERS } from './hydraulic-sim.js?v=3a29c5d6';

const cast = 0x2f5f86, // painted cast iron bodies
  castDark = 0x21445f,
  red = 0xe14939,
  yellow = 0xf0b429;
export const FRONT = 56;
export const rodTip = (x) => 84 + 100 * x;
const isValve = (c) => c.type.startsWith('valve');

export function indicator(p, x, y, z, light = 0x54ff9a, r = 4) {
  const m = p.round(p.root, rubber, x, y, z, r, 3);
  return (on) => p.set(m, 'material', p.paint(on ? light : 0x384852, !!on));
}
function screw(p, x, y, z, r = 3.4) {
  p.round(p.root, chrome, x, y, z, r, 3, 'z', 8);
  p.round(p.root, rubber, x, y, z + 1.6, r * 0.55, 1, 'z', 6);
}
// Quick-action coupling with a hexagon and a dust collar.
export function coupling(p, i, x, y, base = 25, colour = blue) {
  const { root, round } = p;
  round(root, steel, x, y, (base + 44) / 2, 8, 44 - base, 'z', 8);
  round(root, brass, x, y, base + 4, 12, 8, 'z', 6);
  round(root, chrome, x, y, 45, 10, 8);
  round(root, colour, x, y, 52, 11, 5);
  round(root, rubber, x, y, 55, 6.5, 2);
  p.ports[i] = V(x, y, FRONT);
}
function knob(p, x, y, z, r = 12, h = 17) {
  p.round(p.root, rubber, x, y, z, r, h, 'y', 18);
  for (let i = 0; i < (p.high ? 16 : 8); i++) {
    const a = (i * 2 * Math.PI) / (p.high ? 16 : 8);
    p.box(p.root, dark, x + r * Math.sin(a), y, z + r * Math.cos(a), 2, h - 2, 1.5).rotation.y = a;
  }
  p.round(p.root, blue, x, y + h / 2, z, r - 1, 2, 'y');
}
function dial(p, x, y, r, read) {
  const { root, round, box } = p;
  round(root, dark, x, y, 23, r, 20, 'z', 24);
  round(root, chrome, x, y, 34, r * 0.96, 4, 'z', 24);
  round(root, white, x, y, 37, r * 0.86, 2, 'z', 24);
  for (let i = 0; i <= 10; i++) {
    const a = (i - 5) * Math.PI * 0.15;
    box(
      root,
      i >= 9 ? red : dark,
      x + Math.sin(a) * r * 0.69,
      y + Math.cos(a) * r * 0.69,
      39,
      1.4,
      r * 0.15,
      1,
    ).rotation.z = -a;
  }
  round(root, bowl, x, y, 43, r * 0.84, 1, 'z', 24);
  const needle = new T.Group();
  needle.name = 'needle';
  root.add(needle);
  needle.position.set(x, y, 40);
  box(needle, red, 0, r * 0.27, 0, 2, r * 0.73, 1);
  round(root, dark, x, y, 41, 2.6, 2);
  // read(s) is the fraction of full scale, 0–1.
  p.live.push((s) =>
    p.set(needle.rotation, 'z', (0.5 - Math.min(1, Math.max(0, read(s)))) * Math.PI * 1.5),
  );
}
const portBar = (s, c, i) => s.pressure?.[key(c.id, i)] ?? 0;

// Tie-rod cylinder: square heads, four tie rods, chromed rod.
function cylinder(p) {
  const { root, box, round, c } = p,
    through = c.type === 'throughRod';
  round(root, castDark, 0, 0, 25, 20, 104, 'x', 24).name = 'barrel';
  root.userData.strokeEnd = V(rodTip(1) + 14, 0, 25);
  for (const y of [-19, 19]) for (const z of [6, 44]) round(root, steel, 0, y, z, 2.4, 132, 'x', 8);
  for (const x of [-58, 58]) {
    box(root, cast, x, 0, 25, 20, 52, 50);
    for (const y of [-19, 19]) round(root, chrome, x + Math.sign(x) * 12, y, 44, 4, 5, 'x', 6);
    if (c.type === 'doubleCushion' || through) screw(p, x, 12, 51);
  }
  round(root, chrome, 71, 0, 25, 12, 7, 'x');
  const rod = new T.Group();
  root.add(rod);
  rod.position.set(74, 0, 25);
  const shaft = round(rod, chrome, 5, 0, 0, 8, 10, 'x'),
    tip = round(rod, brass, 14, 0, 0, 11, 11, 'x', 6);
  tip.name = 'rod-tip';
  const back = through ? round(root, chrome, -80, 0, 25, 8, 100, 'x') : null;
  if (c.type === 'single' && c.return === 'Spring')
    for (let i = 0; i < 4; i++) round(root, steel, 20 + i * 8, 0, 25, 21, 2, 'x', 16);
  p.live.push((s) => {
    const part = (s.x?.[c.id] ?? 0) / (c.stroke || 1),
      length = rodTip(part) - 74;
    p.set(shaft.scale, 'y', length);
    p.set(shaft.position, 'x', length / 2);
    p.set(tip.position, 'x', length + 4);
    // The other rod end goes in as this one comes out.
    if (back) p.set(back.position, 'x', -118 + 100 * part);
  });
  return (x) => [x * 1.44, -24];
}
// Directional valve on a subplate, with the actuators the part has.
function valve(p) {
  const { root, box, round, c } = p,
    flip = isMirrored(c) ? -1 : 1;
  box(root, steel, 0, 0, 12, 112, 62, 8);
  box(root, cast, 0, 0, 29, 98, 48, 26);
  box(root, castDark, 0, 0, 43, 70, 20, 3);
  for (const x of [-42, 42]) for (const y of [-17, 17]) screw(p, x, y, 43);
  const window = box(root, white, 0, 0, 45, 52, 9, 1),
    slide = box(root, yellow, 0, 0, 46, 12, 8, 2);
  window.name = 'position-window';
  slide.name = 'slide';
  p.live.push((s) =>
    // The left cell is active when the spool has moved to the right.
    p.set(slide.position, 'x', flip * ({ L: 18, R: -18 }[s.cell?.[c.id]] ?? 0)),
  );
  for (const [side, sign] of [
    ['left', -1],
    ['right', 1],
  ]) {
    const d = sign * flip,
      kind = c[side + 'Act'];
    round(root, castDark, d * 53, 0, 28, 17, 10, 'x');
    if (c[side + 'Spring']) {
      const y = kind && kind !== 'None' ? -14 : 0;
      round(root, steel, d * 69, y, 28, 9, 24, 'x');
      for (let i = 0; i < 4; i++) round(root, dark, d * (60 + i * 6), y, 28, 10.5, 2.5, 'x', 10);
    }
    if (!kind || kind === 'None') continue;
    const head = new T.Group();
    head.name = side;
    root.add(head);
    head.position.set(d * 78, c[side + 'Spring'] ? 6 : 0, 28);
    const control = c.id + ':' + side;
    let led;
    if (kind === 'Solenoid') {
      const body = round(head, rubber, 0, 0, 0, 18, 42, 'x', 20);
      round(head, chrome, d * 23, 0, 0, 9, 8, 'x', 6);
      const plug = box(head, dark, 0, 0, 20, 24, 24, 9);
      led = indicator(p, d * 78, head.position.y, 54, 0x54ff9a, 5);
      p.control(body, control);
      p.control(plug, control);
      p.coils.push([side, d * 78]);
    } else if (kind === 'Hydraulic pilot') {
      round(head, castDark, 0, 0, 0, 15, 34, 'x');
      round(head, brass, d * 18, 0, 0, 10, 5, 'x', 6);
    } else if (kind === 'Pushbutton') {
      round(head, steel, 0, 0, 0, 17, 26, 'x');
      p.control(round(head, red, 0, 0, 20, 17, 13, 'z', 20), control);
      round(head, rubber, 0, 0, 12, 12, 8);
    } else if (kind === 'Lever' || kind === 'Detent') {
      round(head, castDark, 0, 0, 0, 14, 28, 'x');
      const stem = box(head, chrome, 0, 21, 8, 6, 44, 6),
        ball = round(head, kind === 'Lever' ? rubber : steel, 0, 45, 8, 10, 16, 'y');
      if (kind === 'Lever') {
        p.control(stem, control);
        p.control(ball, control);
      }
    }
    p.live.push((s, pressed) => {
      const on = !!pressed[control];
      if (led) led(on);
      else if (kind === 'Pushbutton') p.set(head.position, 'z', on ? 21 : 28);
      else if (kind === 'Lever') p.set(head.rotation, 'z', on ? d * 0.45 : 0);
    });
  }
  return (x, y, letter) =>
    letter === 'X'
      ? [-flip * 94, c.leftSpring ? 6 : 0]
      : letter === 'Y'
        ? [flip * 94, c.rightSpring ? 6 : 0]
        : [x * 1.35, -Math.sign(y) * 16];
}
// Line-mounted block: checks, throttles and pressure valves.
function inline(p) {
  const { root, box, round, c } = p,
    t = c.type;
  const wide = ['doubleCheck', 'flowDivider'].includes(t);
  box(root, cast, 0, 0, 24, wide ? 86 : 52, 74, 34);
  box(root, castDark, 0, 0, 42, wide ? 70 : 34, 26, 3);
  for (const x of wide ? [-34, 34] : [-19, 19]) for (const y of [-14, 14]) screw(p, x, y, 42, 2.6);
  const adjustable = /^(throttle|oneWay|flowControl|orificeAdjustable)$/.test(t),
    pressure = /^(relief|reducing|sequence|counterbalance)/.test(t);
  if (adjustable) {
    round(root, brass, -31, 0, 24, 8, 14, 'x');
    round(root, rubber, -43, 0, 24, 13, 14, 'x', 18);
    round(root, blue, -51, 0, 24, 12, 2, 'x', 18);
  }
  if (pressure) {
    round(root, steel, 40, 0, 24, 14, 32, 'x', 18);
    round(root, brass, 58, 0, 24, 11, 6, 'x', 6);
    round(root, rubber, 69, 0, 24, 13, 16, 'x', 18);
  }
  // Flow arrow of the free or controlled direction, cast into the face.
  if (!wide) {
    const colour = pressure ? yellow : white;
    box(root, colour, 0, -2, 44, 3, 17, 1);
    for (const d of [-1, 1]) box(root, colour, d * 3, 5, 44, 3, 9, 1).rotation.z = d * 0.7;
  }
  if (/^(check|pilot|doubleCheck|oneWay)/.test(t))
    for (const x of wide ? [-20, 20] : [0]) round(root, steel, x, -11, 44, 5, 3);
  return (x, y) => [
    wide ? x * 1.2 : Math.sign(x) * 38,
    y ? -Math.sign(y) * (Math.abs(y) > 30 ? 28 : 8) : 0,
  ];
}
function gauge(p) {
  dial(p, 0, 6, 31, (s) => portBar(s, p.c, 0) / p.scale);
  return () => [0, -36];
}
function differential(p) {
  dial(p, 0, 4, 29, (s) => 0.5 + (portBar(s, p.c, 0) - portBar(s, p.c, 1)) / p.scale / 2);
  return (x) => [Math.sign(x) * 42, 0];
}
function pressureIndicator(p) {
  p.box(p.root, cast, 0, 0, 24, 44, 60, 32);
  const led = indicator(p, 0, 12, 42, 0xff5a44, 10);
  p.live.push((s) => led(portBar(s, p.c, 0) > p.c.pressure));
  return () => [0, -22];
}
function flowMeter(p) {
  const { root, box, round, c } = p;
  box(root, steel, 0, 0, 18, 46, 84, 20);
  round(root, bowl, 0, 0, 36, 11, 50, 'y', 18);
  for (const y of [-28, 28]) round(root, brass, 0, y, 36, 13, 8, 'y', 6);
  for (let i = 0; i < 6; i++) box(root, dark, 16, -18 + i * 7, 29, i % 2 ? 5 : 9, 1.2, 1);
  const float = round(root, red, 0, -20, 36, 7, 8, 'y');
  float.name = 'float';
  p.live.push((s) =>
    p.set(float.position, 'y', -20 + 38 * Math.min(1, Math.abs(s.flow?.[c.id] || 0) / p.flowScale)),
  );
  return (x, y) => [0, -Math.sign(y) * 40];
}
function filter(p) {
  const { root, box, round } = p;
  box(root, cast, 0, 14, 24, 58, 28, 36);
  round(root, steel, 0, -18, 24, 18, 42, 'y', 20);
  for (let i = 0; i < 4; i++) round(root, chrome, 0, -6 - i * 9, 24, 19, 2, 'y', 20);
  round(root, brass, 0, -41, 24, 8, 6, 'y', 6);
  indicator(p, 0, 16, 43, 0x54ff9a, 4)(true);
  return (x, y) => [y > 0 ? -34 : 34, 14];
}
function exchanger(p) {
  const { root, box, round, c } = p,
    hot = c.type === 'heater';
  box(root, hot ? 0x8b3a2b : steel, 0, 0, 22, 68, 62, 26);
  for (let i = -4; i <= 4; i++) box(root, hot ? red : chrome, i * 7.4, 0, 36, 3, 56, 7);
  if (!hot) round(root, dark, 0, 0, 41, 20, 5, 'z', 20);
  return (x, y) => [0, -Math.sign(y) * 38];
}
function bottle(p) {
  const { root, box, round } = p;
  round(root, 0x9b2d25, 0, 14, 28, 23, 62, 'y', 24);
  const dome = p.own(new T.SphereGeometry(1, p.high ? 28 : 14, p.high ? 16 : 8));
  for (const y of [-17, 45]) p.mesh(root, dome, 0x9b2d25, 0, y, 28).scale.set(23, 15, 23);
  round(root, brass, 0, 62, 28, 6, 10, 'y', 6);
  for (const y of [0, 30]) box(root, steel, 0, y, 26, 54, 6, 50);
  round(root, steel, 0, -34, 28, 10, 12, 'y', 6);
  return () => [0, -42];
}
function ballValve(p) {
  const { root, round, box, c } = p;
  round(root, brass, 0, 0, 24, 15, 66, 'y', 8);
  round(root, steel, 0, 0, 24, 19, 26, 'y', 8);
  round(root, dark, 0, 0, 42, 9, 12);
  // Lever along the pipe = open, across = closed.
  const lever = box(root, c.opening > 0 ? 0x2e9b57 : red, 0, 0, 49, 9, 46, 6);
  lever.rotation.z = c.opening > 0 ? 0 : Math.PI / 2;
  return (x, y) => [0, -Math.sign(y) * 34];
}
function hose(p) {
  const { root, round } = p;
  for (const y of [-32, 32]) round(root, brass, 0, y, 24, 12, 16, 'y', 6);
  const bend = new T.CatmullRomCurve3([
    V(0, -26, 24),
    V(-14, -10, 40),
    V(14, 10, 40),
    V(0, 26, 24),
  ]);
  p.mesh(
    root,
    p.own(new T.TubeGeometry(bend, p.high ? 32 : 14, 7, p.high ? 12 : 7)),
    rubber,
    0,
    0,
    0,
  );
  return (x, y) => [0, -Math.sign(y) * 36];
}
function pipePiece(p) {
  const { root, round } = p;
  round(root, brass, 0, 0, 24, 13, 34, 'y', 6);
  for (const y of [-26, 26]) round(root, steel, 0, y, 24, 9, 22, 'y');
  return (x, y) => [0, -Math.sign(y) * 34];
}
function motor(p) {
  const { root, box, round, c } = p;
  box(root, cast, 0, 0, 20, 78, 62, 26);
  round(root, castDark, 0, 0, 36, 29, 10, 'z', 24);
  for (const x of [-30, 30]) for (const y of [-22, 22]) screw(p, x, y, 34);
  const shaft = new T.Group();
  shaft.name = 'shaft';
  root.add(shaft);
  shaft.position.z = 44;
  round(shaft, chrome, 0, 0, 0, 19, 8, 'z', 20);
  for (let i = 0; i < 3; i++) {
    const a = (i * 2 * Math.PI) / 3;
    round(shaft, i ? dark : red, 12 * Math.sin(a), 12 * Math.cos(a), 5, 3.4, 3, 'z', 10);
  }
  p.live.push((s) => p.set(shaft.rotation, 'z', (-(s.angle?.[c.id] || 0) * Math.PI) / 180));
  return (x, y) => [0, -Math.sign(y) * 40];
}
function semiRotary(p) {
  const { root, box, round, c } = p;
  round(root, cast, 0, 0, 22, 36, 28, 'z', 24);
  box(root, cast, -34, 0, 22, 36, 58, 28);
  const arm = new T.Group();
  arm.name = 'arm';
  root.add(arm);
  arm.position.z = 41;
  box(arm, dark, 0, 19, 0, 10, 46, 6);
  round(arm, brass, 0, 40, 4, 6, 8);
  round(root, chrome, 0, 0, 46, 9, 6, 'z', 6);
  // The symbol's swing goes from left to right over the top.
  p.live.push((s) =>
    p.set(arm.rotation, 'z', (((c.angle || 180) / 2 - (s.angle?.[c.id] || 0)) * Math.PI) / 180),
  );
  return (x, y) => [Math.sign(x || -1) * 42, -Math.sign(y) * 16];
}
function tee(p) {
  p.box(p.root, brass, 0, 0, 22, 76, 26, 24);
  p.box(p.root, brass, 0, -16, 22, 26, 20, 24);
  return (x, y) => [x * 0.72, y ? -22 : 0];
}
function returnManifold(p) {
  const { root, box, c } = p,
    width = c.taps * 30 + 44;
  box(root, dark, 0, 0, 8, width + 10, 50, 15);
  box(root, steel, 0, 0, 24, width, 40, 22);
  box(root, 0x248bf2, 0, -16, 36, width - 8, 5, 2);
  for (let i = 0; i < c.taps; i++) coupling(p, i, (i - (c.taps - 1) / 2) * 30 + 8, 2, 33, 0x248bf2);
  coupling(p, 'out', -width / 2 + 14, 2, 33, 0x248bf2);
}
const BUILDERS = {
  gauge,
  differentialGauge: differential,
  pressureIndicator,
  flowMeter,
  filter,
  cooler: exchanger,
  heater: exchanger,
  accumulator: bottle,
  accumulator2: bottle,
  shutoff: ballValve,
  hose,
  nozzle: pipePiece,
  orifice: pipePiece,
  motor,
  semiRotary,
  junction: tee,
};
// Parts of the power pack stand on the floor, not on the panel (see hydraulic-board3d.js).
export const PACK = ['powerUnit', 'pump', 'pumpVariable', 'electricMotor', 'tank'];
// Bowls, gauges, bottles and sight glasses hang upright however the symbol is turned.
const UPRIGHT = [
  'filter',
  'gauge',
  'differentialGauge',
  'accumulator',
  'accumulator2',
  'flowMeter',
  'pressureIndicator',
];
export function buildPart(c, kit, scales = {}) {
  const root = new T.Group();
  root.name = c.id;
  let dirty = false;
  const p = {
    ...kit,
    scale: 100,
    flowScale: 20,
    ...scales,
    root,
    c,
    ports: [],
    coils: [],
    labels: [],
    live: [],
    buttons: [],
    control(m, control) {
      m.userData.control = control;
      p.buttons.push(m);
    },
    set(obj, k, v) {
      if (obj[k] !== v) {
        obj[k] = v;
        dirty = true;
      }
    },
    update(s, pressed = {}) {
      dirty = false;
      for (const fn of p.live) fn(s, pressed);
      return dirty;
    },
  };
  if (c.type === '@return') {
    returnManifold(p);
    p.labels.push(kit.label(root, 'T', 0, -42, FRONT));
    return p;
  }
  if (c.type === 'tubeNode') {
    p.round(root, brass, 0, 0, 20, 10, 26, 'z', 6);
    coupling(p, 0, 0, 0, 32, steel);
    return p;
  }
  const wide = isValve(c) || CYLINDERS.includes(c.type);
  kit.box(root, dark, 0, 0, 4, wide ? 138 : 72, wide ? 64 : 88, 8);
  kit.box(root, steel, 0, 0, 9, wide ? 132 : 68, wide ? 60 : 84, 4);
  // A mirrored part is built in a reflected group (names and couplings stay outside it), so
  // port A stays at the cap end of a cylinder. The valve swaps its own two sides.
  const reflect = isMirrored(c) && !isValve(c);
  if (reflect) {
    p.root = new T.Group();
    p.root.scale.x = -1;
    root.add(p.root);
  }
  const place = (
    CYLINDERS.includes(c.type) ? cylinder : isValve(c) ? valve : (BUILDERS[c.type] ?? inline)
  )(p);
  if (reflect) {
    const end = p.root.userData.strokeEnd;
    if (end) root.userData.strokeEnd = V(-end.x, end.y, end.z);
    p.root = root;
  }
  const upright = UPRIGHT.includes(c.type),
    turned = upright && c.rotation === 180;
  localPorts(c).forEach(([px, py, letter], i) => {
    // Turned upside down on the sheet: the lines still arrive from the same sides.
    const [x, y] = turned && TYPES[c.type].ports.length > 1 ? [-px, -py] : [px, py];
    if (portEnabled(c, i))
      coupling(
        p,
        i,
        ...place(x, y, letter),
        30,
        letter === 'T' || letter === 'L' ? 0x248bf2 : blue,
      );
  });
  root.rotation.z = upright ? 0 : (-(c.rotation || 0) * Math.PI) / 180;
  if (c.type !== 'junction') {
    // The name stays above the part whatever its rotation.
    const up = V(0, wide ? 50 : 62, FRONT).applyAxisAngle(V(0, 0, 1), -root.rotation.z);
    p.labels.push(kit.label(root, c.label || TYPES[c.type].name, up.x, up.y, up.z));
    for (const [side, x] of p.coils)
      p.labels.push(kit.label(root, c[side + 'Coil'], x, -34, FRONT));
  }
  return p;
}
