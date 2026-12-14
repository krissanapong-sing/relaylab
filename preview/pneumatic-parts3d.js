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
} from './pneumatic-model.js?v=a9d51e6d';

export const steel = 0xbfcdd4,
  dark = 0x253747,
  blue = 0x0877ad,
  brass = 0xd49749,
  rubber = 0x17232c,
  white = 0xe8eef1;
const red = 0xe14939,
  teal = 0x009b89;
export const V = (x, y, z) => new T.Vector3(x, y, z);

// One cache per open board, including materials currently switched off.
export function createKit() {
  const resources = new Set(),
    cache = new Map();
  function own(resource) {
    resources.add(resource);
    return resource;
  }
  function shared(id, make) {
    if (!cache.has(id)) cache.set(id, own(make()));
    return cache.get(id);
  }
  const paint = (color, lit = false) =>
    shared((lit ? 'light' : 'paint') + color, () =>
      lit
        ? new T.MeshBasicMaterial({ color, toneMapped: false })
        : new T.MeshStandardMaterial({
            color,
            roughness: 0.52,
            metalness: color === steel ? 0.32 : 0.07,
          }),
    );
  function mesh(parent, geo, color, x, y, z) {
    const m = new T.Mesh(geo, paint(color));
    parent.add(m);
    m.position.set(x, y, z);
    return m;
  }
  function box(parent, color, x, y, z, w, h, d) {
    const m = mesh(
      parent,
      shared('box', () => new T.BoxGeometry()),
      color,
      x,
      y,
      z,
    );
    m.scale.set(w, h, d);
    return m;
  }
  function round(parent, color, x, y, z, r, length, axis = 'z', segments = 12) {
    const m = mesh(
      parent,
      shared('round' + segments, () => new T.CylinderGeometry(1, 1, 1, segments)),
      color,
      x,
      y,
      z,
    );
    m.scale.set(r, length, r);
    if (axis === 'z') m.rotation.x = Math.PI / 2;
    if (axis === 'x') m.rotation.z = Math.PI / 2;
    return m;
  }
  function label(parent, value, x, y, z) {
    if (!value) return;
    const width = Math.min(184, Math.max(48, 18 + value.length * 10));
    const material = shared('tag:' + value, () => {
      let map = null;
      if (typeof document !== 'undefined') {
        const canvas = document.createElement('canvas');
        canvas.width = width * 4;
        canvas.height = 96;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#102f43';
        ctx.fillRect(0, 0, canvas.width, 96);
        ctx.fillStyle = '#ffffff';
        ctx.font = '600 60px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(value, width * 2, 50, canvas.width - 24);
        map = own(new T.CanvasTexture(canvas));
        map.colorSpace = T.SRGBColorSpace;
      }
      return new T.SpriteMaterial({ map, depthTest: false, depthWrite: false, toneMapped: false });
    });
    const sprite = new T.Sprite(material);
    own(sprite.geometry);
    sprite.position.set(x, y, z);
    sprite.scale.set(width, 24, 1);
    sprite.renderOrder = 5;
    parent.add(sprite);
    return sprite;
  }
  return {
    own,
    paint,
    box,
    round,
    label,
    mesh,
    dispose() {
      for (const r of resources) r.dispose();
      resources.clear();
      cache.clear();
    },
  };
}
export function indicator(p, x, y, z, light = 0x54ff9a, r = 4) {
  const m = p.round(p.root, rubber, x, y, z, r, 3);
  return (on) => p.set(m, 'material', p.paint(on ? light : 0x384852, !!on));
}
function dial(p, x, y, r, port = 0) {
  const { root, round, box, c } = p;
  round(root, dark, x, y, 23, r, 20, 'z', 24);
  round(root, steel, x, y, 34, r * 0.96, 4, 'z', 24);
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
  const needle = new T.Group();
  needle.name = 'needle';
  root.add(needle);
  needle.position.set(x, y, 40);
  box(needle, red, 0, r * 0.27, 0, 2, r * 0.73, 1);
  round(root, dark, x, y, 41, 2.6, 2);
  p.live.push((s) =>
    p.set(
      needle.rotation,
      'z',
      (5 - Math.min(10, s.pressure?.[key(c.id, port)] ?? 0)) * Math.PI * 0.15,
    ),
  );
}
function source(p) {
  const { root, box, round, c } = p;
  box(root, blue, 0, 0, 15, 74, 54, 23);
  round(root, dark, 0, -5, 29, 20, 10);
  const knob = box(root, red, 0, -5, 39, 35, 11, 10);
  p.control(knob, c.id);
  const led = indicator(p, 27, 15, 29);
  p.live.push((s) => {
    const off = !!s.off?.[c.id];
    p.set(knob.rotation, 'z', off ? Math.PI / 2 : 0);
    led(!off);
  });
}
function service(p) {
  const { root, box, round } = p;
  box(root, blue, 0, 9, 16, 85, 24, 20);
  for (const x of [-22, 22]) {
    round(root, steel, x, -20, 19, 12, 38, 'y');
    round(root, brass, x, -41, 19, 6, 5, 'y');
    box(root, blue, x, -19, 31, 5, 24, 2);
  }
  round(root, rubber, 0, 34, 17, 14, 20, 'y');
  dial(p, 0, 7, 18, 1);
}
function silencer(p) {
  p.round(p.root, brass, 0, -4, 18, 13, 44, 'y');
  for (let i = 0; i < 5; i++) p.round(p.root, dark, 0, -22 + i * 6, 18, 13.5, 2, 'y');
}
export const rodTip = (extension) => 89 + 96 * extension;
export const flagRadius = 35;
function cylinder(p) {
  const { root, box, round, c } = p;
  round(root, steel, 0, 0, 23, 20, 120, 'x', 20);
  for (const y of [-16, 16]) round(root, dark, 0, y, 36, 2, 120, 'x', 8);
  for (const x of [-59, 59]) {
    box(root, blue, x, 0, 22, 19, 48, 42);
    for (const y of [-17, 17]) round(root, steel, x, y, 44, 3, 3, 'z', 8);
  }
  round(root, dark, 70, 0, 23, 11, 8, 'x');
  const rod = new T.Group();
  root.add(rod);
  rod.position.set(74, 0, 23);
  const shaft = round(rod, white, 6, 0, 0, 6, 12, 'x');
  const tip = round(rod, brass, 15, 0, 0, 9, 9, 'x', 6);
  const pin = round(rod, steel, 23, 0, 0, 4, 10, 'x');
  p.carriage = new T.Group();
  root.add(p.carriage);
  p.carriage.position.set(rodTip(0), 0, 34);
  p.rod = tip;
  p.live.push((s) => {
    const x = rodTip(s.position?.[c.id] ?? 0);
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
  box(root, steel, 0, 0, 19, 98, 56, 26);
  box(root, blue, 0, 0, 34, 98, 14, 4);
  for (const x of [-42, 42]) for (const y of [-20, 20]) round(root, dark, x, y, 33, 3, 3, 'z', 6);
  const slide = box(root, white, 0, 0, 37, 13, 7, 2);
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
      box(head, rubber, 0, 0, 0, 33, 32, 31);
      box(head, dark, 0, 0, 17, 27, 24, 4);
      led = indicator(p, d * 75, head.position.y, 45);
      p.coils.push({ tag: c[side + 'Coil'], x: d * 75, y: head.position.y });
    } else if (kind === 'pilot') {
      round(head, brass, 0, 0, 0, 13, 32, 'x');
    } else if (kind === 'pushbutton') {
      round(head, dark, 0, 0, 3, 21, 17);
      p.control(round(head, red, 0, 0, 16, 17, 12, 'z', 20), control);
    } else {
      const roller = kind === 'roller' || kind === 'idleRoller';
      round(head, dark, 0, 0, 1, 11, 12);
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
  round(root, blue, 0, 0, 31, 15, 8);
  if (['throttle', 'flowControl'].includes(c.type)) {
    round(root, brass, 0, 24, 18, 8, 14, 'y');
    round(root, rubber, 0, 36, 18, 15, 11, 'y');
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
function block(p) {
  p.box(p.root, blue, 0, 0, 19, 55, 42, 24);
}
function junction(p) {
  p.round(p.root, dark, 0, 0, 16, p.c.type === 'junction' ? 24 : 8, 22);
}
const builders = {
  source,
  serviceUnit: service,
  gauge: (p) => dial(p, 0, 4, 30),
  exhaust: silencer,
  pressureSwitch,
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
  const node = c.type === 'tubeNode' || c.type === 'wireNode';
  if (!mounted && !node) {
    const wide = isValve(c) || ['single', 'double'].includes(c.type);
    kit.box(root, dark, 0, 0, 4, wide ? 130 : electric ? 56 : 64, electric ? 74 : 54, 8);
    kit.box(root, steel, 0, 0, 9, wide ? 124 : electric ? 53 : 61, electric ? 70 : 50, 4);
  }
  if (!mounted) (builders[c.type] ?? (isValve(c) ? valve : electric ? electrical : block))(p);
  TYPES[c.type].ports.forEach(([x, y, kind, side], i) => {
    if (!portEnabled(c, i)) return;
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
    const cyl = c.type === 'double' || c.type === 'single';
    const px = x * (cyl ? 1.46 : electric ? 0.58 : isValve(c) ? 1.26 : 0.75);
    const py =
      c.type === 'gauge'
        ? -32
        : c.type === 'source'
          ? 20
          : c.type === 'exhaust'
            ? 17
            : -Math.sign(y) * (electric ? 28 : cyl ? 21 : isValve(c) ? 17 : 24);
    fitting(p, i, px, py, electric);
  });
  const name = tagOf(c) || { supply24: '+24 V', supply0: '0 V' }[c.type] || c.id;
  // Tube/wire junctions are drawing aids, not devices on a real board: no name tag.
  if (!node) p.labels.push(kit.label(root, name, 0, mounted ? -38 : electric ? 51 : 48, FRONT));
  return p;
}
