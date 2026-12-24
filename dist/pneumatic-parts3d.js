import * as T from './vendor/three.module.min.js';
import {
  TYPES,
  isElectric,
  isSwitch,
  isValve,
  key,
  portEnabled,
  sideState,
  tagOf,
} from './pneumatic-model.js?v=3e55cc02';

import {
  steel,
  dark,
  blue,
  brass,
  rubber,
  white,
  V,
  chrome,
  bowl,
  createKit,
} from './realism3d.js?v=38fbf7f1';
export { steel, dark, blue, brass, rubber, white, V, createKit };
const red = 0xe14939,
  teal = 0x009b89;
export function indicator(p, x, y, z, light = 0x54ff9a, r = 4) {
  const m = p.round(p.root, rubber, x, y, z, r, 3);
  return (on) => p.set(m, 'material', p.paint(on ? light : 0x384852, !!on));
}

function screw(p, x, y, z) {
  p.round(p.root, chrome, x, y, z, 3, 2, 'z', 8);
  p.round(p.root, rubber, x, y, z + 1, 1.65, 1, 'z', 6);
}
function grip(p, x, y, z, r, h) {
  p.round(p.root, rubber, x, y, z, r, h, 'y', 20);
  for (let i = 0; i < (p.high ? 18 : 10); i++) {
    const a = (i * 2 * Math.PI) / (p.high ? 18 : 10);
    p.box(p.root, dark, x + r * Math.sin(a), y, z + r * Math.cos(a), 2, h - 2, 1.5).rotation.y = a;
  }
  p.round(p.root, blue, x, y + h / 2, z, r - 1, 2, 'y');
}
function dial(p, x, y, r, port = 0) {
  const { root, round, box, c } = p;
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
  if (p.high)
    for (let i = 0; i < 10; i++) {
      const a = (i - 4.5) * Math.PI * 0.15;
      box(
        root,
        dark,
        x + Math.sin(a) * r * 0.73,
        y + Math.cos(a) * r * 0.73,
        39,
        0.7,
        r * 0.08,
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
  p.live.push((s) => {
    // Independent legacy supplies can be switched off separately. The
    // implied gauge shows the highest pressure still feeding the bank.
    const pressure = c.gaugePorts
      ? Math.max(0, ...c.gaugePorts.map((k) => s.pressure?.[k] ?? 0))
      : (s.pressure?.[key(c.id, port)] ?? 0);
    p.set(needle.rotation, 'z', (5 - Math.min(10, pressure)) * Math.PI * 0.15);
  });
}
// Compact quarter-turn shut-off on the service inlet.
function source(p) {
  const { root, box, round, c } = p;
  round(root, brass, 0, 0, 21, 13, 48, 'x', 8);
  round(root, steel, 0, 0, 21, 17, 23, 'z', 8);
  round(root, dark, 0, 0, 35, 13, 9);
  const lever = box(root, red, 0, 0, 42, 34, 9, 7);
  box(lever, white, 0.31, 0, 0.5, 0.16, 0.22, 0.12);
  p.control(lever, c.id);
  p.live.push((s) => p.set(lever.rotation, 'z', s.off?.[c.id] ? Math.PI / 2 : 0));
}
function distributor(p) {
  const { root, box, round, c } = p;
  const count = c.outlets ?? 6,
    columns = Math.min(count, 12),
    rows = Math.ceil(count / columns);
  const width = columns * 29 + 40;
  box(root, dark, 0, 0, 8, width + 10, rows * 32 + 20, 15);
  box(root, steel, 0, 0, 21, width, rows * 32 + 14, 18);
  box(root, blue, 0, -rows * 16 - 2, 31, width - 6, 5, 3);
  fitting(p, 0, -width / 2 + 13, 0, false, 30);
  for (let i = 1; i <= count; i++) {
    const x = -width / 2 + 41 + ((i - 1) % columns) * 29;
    const y = ((rows - 1) / 2 - Math.floor((i - 1) / columns)) * 32;
    const first = root.children.length;
    fitting(p, i, x, y, false, 30);
    const id = c.taps?.[i];
    if (id) {
      // Legacy source symbols remain independently operable at their fittings.
      const ring = round(root, blue, x, y, 35, 13, 6, 'z', 8);
      p.live.push((s) => p.set(ring, 'material', p.paint(s.off?.[id] ? red : blue)));
      for (const mesh of root.children.slice(first)) p.control(mesh, id);
    }
  }
}
function service(p) {
  const { root, box, round } = p;
  box(root, white, 0, 9, 16, 85, 26, 24);
  for (const x of [-22, 22]) {
    round(root, bowl, x, -20, 19, 12, 38, 'y', 20);
    round(root, x < 0 ? white : brass, x, -14, 19, 6, 25, 'y');
    for (const y of [-36, -5]) round(root, dark, x, y, 19, 13, 6, 'y');
    for (const dx of [-9, 9]) box(root, steel, x + dx, -20, 27, 3, 31, 3);
    round(root, brass, x, -41, 19, 6, 5, 'y');
  }
  round(root, steel, 0, 24, 17, 16, 6, 'y', 6);
  grip(p, 0, 37, 17, 14, 20);
  dial(p, 0, 7, 18, 1);
  if (p.c.type === 'startupValve') {
    round(root, brass, 55, 9, 18, 11, 43, 'x', 8);
    round(root, dark, 56, 9, 29, 12, 13);
    const handle = box(root, red, 56, 9, 39, 30, 9, 7);
    p.control(handle, p.c.id);
    p.live.push((s) => p.set(handle.rotation, 'z', s.off?.[p.c.id] ? Math.PI / 2 : 0));
  }
  if (p.c.impliedShutoff) {
    round(root, brass, -61, 9, 18, 11, 46, 'x', 8);
    round(root, dark, -63, 9, 29, 12, 13);
    box(root, red, -63, 9, 39, 32, 9, 7);
  }
}
function silencer(p) {
  p.round(p.root, brass, 0, -4, 18, 13, 44, 'y');
  p.round(p.root, steel, 0, 12, 18, 15, 9, 'y', 6);
  p.round(p.root, brass, 0, -27, 18, 11, 4, 'y');
  for (let i = 0; i < 5; i++) p.round(p.root, dark, 0, -22 + i * 6, 18, 13.5, 2, 'y');
}
export const rodTip = (extension) => 89 + 96 * extension;
export const flagRadius = 35;
function cylinder(p) {
  const { root, box, round, c } = p;
  const barrel = box(root, 0x145580, 0, 0, 23, 101, 40, 38);
  barrel.name = 'barrel';
  barrel.material.metalness = 0.62;
  barrel.material.roughness = 0.32;
  root.userData.strokeEnd = V(rodTip(1) + 13, 0, 23);
  for (const sign of [-1, 1]) {
    box(root, dark, 0, sign * 10, 42, 100, 3, 1);
    box(root, chrome, 0, sign * 12, 42, 100, 1, 1);
    box(root, 0x145580, 0, sign * 19, 23, 101, 4, 30);
  }
  for (const y of [-16, 16]) round(root, dark, 0, y, 36, 2, 120, 'x', 8);
  for (const x of [-59, 59]) {
    box(root, white, x, 0, 22, 19, 48, 42);
    box(root, dark, x * 0.85, 0, 23, 3, 44, 41);
    box(root, blue, x, 0, 43, 10, 4, 1);
    screw(p, x, 16, 44);
  }
  if (TYPES[c.type].slide) {
    const carriage = (p.carriage = new T.Group());
    root.add(carriage);
    carriage.position.set(-36, 0, 34);
    box(root, chrome, 0, 0, 43, 102, 9, 3);
    box(carriage, steel, 0, 0, 15, 26, 33, 9);
    box(carriage, blue, 0, 0, 21, 22, 20, 4);
    p.live.push((s) => p.set(carriage.position, 'x', -36 + 72 * (s.position?.[c.id] ?? 0)));
    return;
  }
  round(root, dark, 70, 0, 23, 11, 8, 'x');
  round(root, chrome, 73, 0, 23, 9, 5, 'x');
  const rod = new T.Group();
  root.add(rod);
  rod.position.set(74, 0, 23);
  const shaft = round(rod, chrome, 6, 0, 0, 6, 12, 'x');
  const tip = round(rod, brass, 15, 0, 0, 9, 9, 'x', 6);
  const pin = round(rod, chrome, 23, 0, 0, 4, 10, 'x');
  p.carriage = new T.Group();
  root.add(p.carriage);
  p.carriage.position.set(rodTip(0), 0, 34);
  p.rod = tip;
  p.live.push((s) => {
    const x = rodTip(s.position?.[c.id] ?? (c.type === 'reverseSingle' ? 1 : 0));
    p.set(p.carriage.position, 'x', x);
    const length = x - rod.position.x - 3;
    p.set(shaft.scale, 'y', length);
    p.set(shaft.position, 'x', length / 2);
    p.set(tip.position, 'x', length + 3);
    p.set(pin.position, 'x', length + 11);
  });
}
function rotary(p) {
  const { root, box, round, c } = p;
  box(root, blue, 0, 0, 16, 85, 58, 22);
  round(root, steel, 0, 0, 30, 29, 14, 'z', 20);
  const arm = new T.Group();
  arm.name = 'arm';
  root.add(arm);
  arm.position.z = 40;
  box(arm, dark, 17, 0, 0, 44, 10, 6);
  p.flag = round(arm, brass, flagRadius, 0, 4, 5, 8);
  round(root, steel, 0, 0, 45, 7, 5, 'z', 6);
  p.live.push((s) =>
    p.set(
      arm.rotation,
      'z',
      c.type === 'airMotor'
        ? ((s.rotation?.[c.id] || 0) * Math.PI) / 180
        : (s.position?.[c.id] || 0) * Math.PI,
    ),
  );
}
function valve(p) {
  const { root, box, round, c } = p;
  box(root, white, 0, 0, 19, 98, 56, 26);
  box(root, steel, 0, 0, 33, 96, 15, 2);
  box(root, dark, 0, 0, 35, 68, 8, 2);
  for (const x of [-34, 34]) box(root, blue, x, 0, 36, 3, 10, 2);
  for (const x of [-42, 42]) for (const y of [-20, 20]) screw(p, x, y, 33);
  const slide = box(root, 0xffad26, 0, 0, 37, 13, 7, 2);
  p.live.push((s) =>
    p.set(
      slide.position,
      'x',
      ((s.valve?.[c.id] ?? 0) / (c.type === 'valve53' ? 2 : 1) - 0.5) * 48,
    ),
  );
  for (const [side, d] of [
    ['left', -1],
    ['right', 1],
  ]) {
    const kind = c[side + 'Act'],
      hasSpring = c[side + 'Spring'];
    box(root, dark, d * 54, 0, 18, 10, 48, 25);
    if (hasSpring) {
      const y = kind === 'none' ? 0 : -16;
      round(root, steel, d * 71, y, 18, 8, 25, 'x');
      for (let i = 0; i < 4; i++) round(root, dark, d * (62 + i * 6), y, 18, 9, 3, 'x', 8);
    }
    if (!kind || kind === 'none') continue;
    const head = new T.Group();
    root.add(head);
    head.position.set(d * 75, hasSpring ? 8 : 0, 24);
    const control = c.id + (d < 0 ? ':L' : ':R');
    let led;
    if (kind === 'solenoid') {
      box(head, blue, 0, 0, 0, 33, 34, 31);
      round(head, chrome, d * 17, 0, 0, 11, 5, 'x', 6);
      box(head, rubber, 0, 17, 5, 19, 7, 16);
      round(head, dark, 0, 23, 5, 6, 8, 'y');
      box(head, dark, 0, 0, 17, 23, 23, 6);
      led = indicator(p, d * 75, head.position.y, 45);
      p.coils.push({ tag: c[side + 'Coil'], x: d * 75, y: head.position.y });
    } else if (kind === 'pilot') {
      round(head, steel, 0, 0, 0, 14, 32, 'x');
      round(head, dark, d * 12, 0, 0, 15, 4, 'x');
      round(head, brass, d * 17, 0, 0, 10, 6, 'x', 6);
    } else if (kind === 'pushbutton') {
      round(head, steel, 0, 0, 0, 19, 9);
      round(head, rubber, 0, 0, 7, 12, 11);
      round(head, red, 0, 0, 13, 20, 5, 'z', 20);
      p.control(round(head, red, 0, 0, 16, 17, 12, 'z', 20), control);
    } else {
      const roller = kind === 'roller' || kind === 'idleRoller';
      round(head, dark, 0, 0, 1, 11, 12);
      round(head, chrome, 0, 0, 12, 5, 4, 'z', 6);
      const stem = box(head, steel, d * 7, 12, 8, 7, 30, 7);
      stem.rotation.z = -d * 0.52;
      const handle = round(head, roller ? dark : blue, d * 14, 25, 11, roller ? 10 : 13, 12);
      if (roller) round(head, steel, d * 14, 25, 18, 4, 3);
      else {
        p.control(stem, control);
        p.control(handle, control);
      }
    }
    p.live.push((s) => {
      const on = sideState(c, side, s) === 'on';
      if (led) led(on);
      else if (kind === 'pushbutton') p.set(head.position, 'z', on ? 17 : 24);
      else if (kind === 'pilot') p.set(head.position, 'x', d * (on ? 70 : 75));
      else p.set(head.rotation, 'z', on ? d * 0.85 : 0);
    });
  }
}

function inlineValve(p) {
  const { root, box, round, c } = p;
  box(root, steel, 0, 0, 16, 72, 40, 24);
  round(root, dark, 0, 0, 31, 15, 8);
  for (const x of [-26, 26]) screw(p, x, -13, 29);
  if (c.type === 'twoPressure') box(root, blue, 0, 0, 36, 24, 5, 3);
  if (['throttle', 'flowControl'].includes(c.type)) {
    round(root, brass, 0, 24, 18, 8, 14, 'y');
    round(root, chrome, 0, 26, 18, 12, 6, 'y', 6);
    grip(p, 0, 37, 18, 13, 14);
    if (c.type === 'flowControl') box(root, blue, 0, -16, 27, 44, 7, 6);
  } else if (c.type === 'quickExhaust') round(root, brass, 35, 0, 18, 11, 26, 'x');
  else if (c.type === 'nonReturn') round(root, steel, 0, 0, 36, 6, 4);
  else
    for (const x of [-7, 7]) round(root, c.type === 'twoPressure' ? brass : white, x, 0, 36, 5, 5);
}
function pressureSwitch(p) {
  p.box(p.root, blue, 0, 0, 16, 47, 53, 24);
  p.round(p.root, dark, 0, 30, 18, 11, 17, 'y');
  const led = indicator(p, 0, 8, 30);
  p.live.push((s) => led(s.pswitch?.[tagOf(p.c).toUpperCase()]));
}
function electrical(p) {
  const { root, c, box, round } = p,
    t = c.type;
  const supply = t === 'supply24' || t === 'supply0';
  box(root, white, 0, 0, 16, 52, 68, 26);
  box(root, supply ? (t === 'supply24' ? red : blue) : dark, 0, 0, 31, 45, 40, 6);
  for (const x of [-19, 19]) {
    screw(p, x, 26, 30);
    box(root, steel, x, -26, 30, 7, 6, 2);
  }
  if (t === 'lamp' || isSwitch(c)) {
    round(root, rubber, 0, 0, 35, 20, 5, 'z', 24);
    round(root, chrome, 0, 0, 36, 17, 4, 'z', 24);
  }
  if (t === 'relay' || t.startsWith('contact')) {
    for (const y of [-12, 12]) {
      box(root, steel, 0, y, 35, 33, 7, 3);
      for (const x of [-11, 0, 11]) round(root, rubber, x, y, 37, 2.4, 2, 'z', 6);
    }
    box(root, blue, -14, 0, 35, 6, 12, 3);
    box(root, bowl, 0, 0, 41, 44, 39, 5);
  }
  if (isSwitch(c)) {
    round(root, steel, 0, 0, 36, 19, 5);
    const button = round(root, t.endsWith('NC') ? red : teal, 0, 0, 43, 16, 10, 'z', 20);
    p.control(button, c.id + ':L');
    if (c.leftAct === 'detent') {
      const stripe = box(root, white, 0, 0, 50, 5, 22, 3);
      p.live.push((s) => p.set(stripe.rotation, 'z', s.active?.[c.id] ? -Math.PI / 3 : 0));
    } else p.live.push((s) => p.set(button.position, 'z', s.active?.[c.id] ? 38 : 43));
  } else {
    const led = indicator(p, 0, 0, 38, t === 'lamp' ? 0xffda50 : 0x4effb2, t === 'lamp' ? 14 : 5);
    if (t === 'buzzer') for (const y of [-10, -5, 5, 10]) box(root, rubber, 0, y, 36, 28, 2, 3);
    if (t.startsWith('timer') || t === 'counter')
      for (const x of [-12, 12]) round(root, steel, x, -9, 37, 5, 6);
    if (TYPES[t].mech) box(root, blue, 0, -11, 35, 25, 5, 3);
    const name = tagOf(c).toUpperCase();
    p.live.push((s) => {
      if (TYPES[t].mech) led(s.emech?.[c.id]);
      else if (t.startsWith('contact')) led(s.relay?.[name]);
      else if (t.startsWith('press')) led(s.pswitch?.[name]);
      else led(supply || s.powered?.[c.id]);
    });
  }
}
// Logic module: a DIN-rail case with a display, input lamps on top and output lamps below.
function logicModule(p) {
  const { root, c, box, round } = p;
  box(root, white, 0, 0, 18, 238, 74, 30);
  box(root, dark, 0, 0, 34, 226, 30, 5);
  box(root, 0x9fc7a8, -34, 0, 37, 84, 22, 2);
  for (const x of [38, 56, 74, 92]) box(root, steel, x, 0, 38, 12, 10, 4);
  const run = indicator(p, -96, 0, 38);
  const lamps = [];
  for (let i = 0; i < 8; i++) lamps.push(indicator(p, (-140 + i * 40) * 0.58, 20, 35, 0x54ff9a, 3));
  for (let i = 0; i < 4; i++)
    lamps.push(indicator(p, (-120 + i * 80) * 0.58, -20, 35, 0xffb53a, 3));
  round(root, chrome, 108, 0, 37, 4, 3, 'z', 6);
  p.live.push((s) => {
    const m = s.lm?.[c.id];
    run(!!s.powered?.[c.id]);
    lamps.forEach((lamp, i) => lamp(i < 8 ? m?.inputs[i] : m?.q[i - 8]));
  });
}
function block(p) {
  p.box(p.root, blue, 0, 0, 19, 55, 42, 24);
}
function junction(p) {
  if (p.c.type === 'junction') {
    p.box(p.root, steel, 0, 0, 18, 79, 37, 25);
    p.box(p.root, blue, 0, 0, 31, 31, 12, 3);
    for (const x of [-20, 20]) screw(p, x, 12, 31);
  } else p.round(p.root, dark, 0, 0, 16, 8, 22);
}
const builders = {
  source,
  distributor,
  serviceUnit: service,
  serviceDetailed: service,
  startupValve: service,
  gauge: (p) => dial(p, 0, 4, 30),
  exhaust: silencer,
  pressureSwitch,
  logicModule,
  single: cylinder,
  double: cylinder,
  semiRotary: rotary,
  airMotor: rotary,
  throttle: inlineValve,
  flowControl: inlineValve,
  nonReturn: inlineValve,
  shuttle: inlineValve,
  twoPressure: inlineValve,
  quickExhaust: inlineValve,
  junction,
  tubeNode: junction,
  wireNode: junction,
};

// All connections terminate on front-facing push-in collars in one clearance plane.
export const FRONT = 56;
export function fitting(p, i, x, y, electric, base = 25) {
  const { root, round } = p,
    r = electric ? 5 : 8;
  round(root, electric ? dark : steel, x, y, (base + 51) / 2, r, 51 - base, 'z', 8);
  if (!electric) {
    round(root, brass, x, y, base + 5, 10, 8, 'z', 6);
    round(root, dark, x, y, 47, 9, 6);
    if (p.high) round(root, chrome, x, y, 50, 9.4, 1.5);
  }
  round(root, electric ? (i ? rubber : red) : blue, x, y, 52, r + 1, 5);
  round(root, rubber, x, y, 55, r * 0.65, 2);
  p.ports[i] = V(x, y, FRONT);
}
export function buildPart(c, kit, mounted = false, mountDevice) {
  const root = new T.Group(),
    electric = isElectric(c);
  root.name = c.id;
  let dirty = false;
  const p = {
    ...kit,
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
    update(s) {
      dirty = false;
      for (const fn of p.live) fn(s);
      return dirty;
    },
  };
  if (mountDevice) {
    mountDevice(p);
    return p;
  }
  if (c.type === 'shutoff') {
    source(p);
    fitting(p, 0, 23, 0, false);
    fitting(p, 1, -23, 0, false);
    return p;
  }
  const node = c.type === 'tubeNode' || c.type === 'wireNode';
  if (!mounted && !node && c.type !== 'distributor') {
    const wide =
      c.type === 'startupValve' ||
      TYPES[c.type].linear ||
      isValve(c) ||
      ['single', 'double'].includes(c.type);
    kit.box(
      root,
      dark,
      0,
      0,
      4,
      c.type === 'logicModule' ? 270 : wide ? 130 : electric ? 56 : 64,
      electric ? 74 : 54,
      8,
    );
    kit.box(
      root,
      steel,
      0,
      0,
      9,
      c.type === 'logicModule' ? 264 : wide ? 124 : electric ? 53 : 61,
      electric ? 70 : 50,
      4,
    );
  }
  if (!mounted)
    (
      builders[c.type] ??
      (TYPES[c.type].linear ? cylinder : isValve(c) ? valve : electric ? electrical : block)
    )(p);
  TYPES[c.type].ports.forEach(([x, y, kind, side], i) => {
    if (c.type === 'distributor' || !portEnabled(c, i)) return;
    if (mounted) {
      fitting(p, i, i ? 9 : -9, -10, true);
      return;
    }
    if (node) {
      fitting(p, i, 0, 0, electric);
      return;
    }
    if (kind === 'pilot') {
      fitting(
        p,
        i,
        side === 'L' ? -74 : 74,
        c[side === 'L' ? 'leftSpring' : 'rightSpring'] ? 8 : 0,
        false,
      );
      return;
    }
    if (c.type === 'startupValve' && i === 1) {
      fitting(p, i, 80, 9, false, 28);
      return;
    }
    if (['serviceUnit', 'serviceDetailed', 'startupValve'].includes(c.type)) {
      fitting(p, i, i ? 36 : c.impliedShutoff ? -84 : -36, 9, false, 28);
      return;
    }
    const cyl = TYPES[c.type].linear || c.type === 'double' || c.type === 'single';
    const px =
      c.type === 'multiPosition'
        ? x * 0.72
        : x * (cyl ? 1.46 : electric ? 0.58 : isValve(c) ? 1.26 : 0.75);
    const py =
      c.type === 'gauge'
        ? -32
        : c.type === 'source'
          ? 20
          : c.type === 'exhaust'
            ? 17
            : c.type === 'logicModule' && i < 2
              ? i
                ? -12
                : 12
              : -Math.sign(y) * (electric ? 28 : cyl ? 21 : isValve(c) ? 17 : 24);
    fitting(p, i, px, py, electric);
  });
  const name = tagOf(c) || { supply24: '+24 V', supply0: '0 V' }[c.type] || c.id;
  // Tube/wire junctions are drawing aids, not devices on a real board: no name tag.
  if (!node)
    p.labels.push(
      kit.label(
        root,
        name,
        0,
        mounted
          ? -38
          : electric
            ? 51
            : c.type === 'serviceUnit'
              ? 66
              : c.type === 'distributor'
                ? -Math.ceil((c.outlets ?? 6) / 12) * 16 - 25
                : 48,
        FRONT,
      ),
    );
  return p;
}
