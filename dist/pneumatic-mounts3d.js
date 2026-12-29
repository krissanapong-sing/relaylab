import { Group } from './vendor/three.module.min.js';
import {
  TYPES,
  MOVERS,
  MECHANICAL,
  isValve,
  tagOf,
  portEnabled,
  sideState,
} from './pneumatic-model.js?v=d056a71d';
import {
  V,
  steel,
  dark,
  blue,
  brass,
  rubber,
  white,
  rodTip,
  flagRadius,
  fitting,
  indicator,
  FRONT,
} from './pneumatic-parts3d.js?v=80afea6c';

const warning = 'ยังไม่ได้เลือกกระบอกสูบ / ไม่พบกระบอกสูบ';
const lanePitch = 112;

export function sensorMounts(components) {
  const movers = components.filter((c) => MOVERS.includes(c.type));
  const mounts = new Map(),
    counts = new Map();
  for (const c of components) {
    const side = isValve(c) && ['left', 'right'].find((s) => MECHANICAL.includes(c[s + 'Act']));
    if (!side && !TYPES[c.type].mech) continue;
    const target =
      c.sensor && movers.find((m) => tagOf(m).toUpperCase() === c.sensor.toUpperCase());
    if (!target) {
      mounts.set(c.id, null);
      continue;
    }
    const rotary = target.type === 'semiRotary',
      end = c.sensorAt === 'end';
    const slide = TYPES[target.type].slide,
      reed = !rotary && (c.type === 'proxMagnetic' || TYPES[c.type].reed === true);
    const key = JSON.stringify([target.id, end, reed]);
    const slot = counts.get(key) || 0;
    counts.set(key, slot + 1);
    const sign = end ? 1 : -1;
    // Use opposite sides of the stroke first. Leave a channel behind the
    // housings for a longer crossbar when a third follower shares a stop.
    const d = rotary ? -1 : slot % 2 ? 1 : -1;
    const lane = rotary ? slot : Math.floor(slot / 2);
    // The piston traverses 96 mm inside the barrel. Seat the clamp just
    // inside the end cap, with any extra terminals above the air fittings.
    const x = rotary
      ? -sign * (flagRadius + lane * 96)
      : reed
        ? sign * 47
        : slide
          ? sign * 36
          : rodTip(+end);
    const y = reed ? slot * 22 : rotary ? -54 : d * (64 + lane * lanePitch);
    mounts.set(c.id, {
      owner: target.id,
      side,
      rotary,
      end,
      reed,
      slide,
      d,
      lane,
      offset: V(x, y, 0),
    });
  }
  return mounts;
}

export function warnUnlinked(p, message = warning) {
  const badge = p.label(p.root, '⚠\uFE0E', isValve(p.c) ? 44 : 22, 30, FRONT + 3);
  badge.scale.set(36, 18, 1);
  badge.material.color.setHex(0xffc044);
  badge.renderOrder = 6;
  badge.userData.tooltip = message;
  p.warning = badge;
}

function dog(target, m) {
  if (m.rotary) {
    if (!m.lane) return target.flag;
    // Extra followers share a longer flag, with a stud at each radius.
    const arm = target.flag.parent;
    for (let i = 1; i <= m.lane; i++) {
      if (arm.getObjectByName('stud' + i)) continue;
      const radius = flagRadius + i * 96;
      target.box(arm, dark, radius - 48, 0, 0, 96, 9, 6);
      target.round(arm, brass, radius, 0, 4, 5, 8).name = 'stud' + i;
    }
    return arm.getObjectByName('stud' + m.lane);
  }
  const { carriage, box, round } = target;
  const y = m.d * (10 + m.lane * lanePitch);
  const existing = carriage.getObjectByName('dog' + y);
  if (existing) return existing;
  if (m.lane) {
    // A rear extension clears both the first lever and the front fittings.
    box(carriage, steel, 0, y / 2, -30, 6, Math.abs(y), 4);
    box(carriage, steel, 0, y, -15, 6, 6, 30);
    box(carriage, steel, 0, 0, -15, 6, 6, 30);
  } else box(carriage, brass, 0, y / 2, -2, 10, Math.abs(y) + 4, 12);
  const cam = round(carriage, 0xf49a24, 0, y, 0, 6, 11, 'z', 16);
  cam.name = 'dog' + y;
  return cam;
}

function follower(p, m) {
  const { root, box, round, c } = p;
  const { d, rotary, side } = m;
  const idle = side && c[side + 'Act'] === 'idleRoller';
  // Hinge on the side the cam comes from, so the cam folds the lever back towards the valve.
  const dx = m.end ? -18 : 18;
  const z = rotary ? 46 : 34;
  const lever = new Group();
  root.add(lever);
  lever.position.set(dx, -d * 24, z);
  p.lever = lever;
  round(root, dark, dx, -d * 24, z - 7, 7, 14);
  box(root, steel, dx, -d * 19, z - 10, 10, 14, 8);
  const angle = Math.atan2(-d * 16, -dx);
  const length = Math.hypot(dx, 16);
  const arm = idle ? length * 0.55 : length;
  let link = box(lever, steel, arm / 2, 0, 0, arm, 6, 5);
  round(lever, brass, 0, 0, 4, 4, 4);
  let wheel = lever;
  if (idle) {
    wheel = new Group();
    lever.add(wheel);
    wheel.position.x = arm;
    link = box(wheel, blue, (length - arm) / 2, 0, 0, length - arm, 7, 6);
    round(wheel, brass, 0, 0, 4, 4, 4);
    box(lever, dark, arm - 2, d * 4, 0, 8, 3, 5);
  }
  const x = idle ? length - arm : length;
  p.roller = round(wheel, rubber, x, 0, 0, 8, 9, 'z', 16);
  const axle = round(wheel, steel, x, 0, 5, 4, 2);
  const turn = -d * Math.sign(dx);
  const light = indicator(p, 0, -d * 15, 32, 0x58ff8a, 3);
  // Real roller valve: at rest the lever leans INTO the path of the rod-end cam. Over the last
  // part of the stroke the cam runs onto the roller and pushes the lever back towards the valve;
  // the valve switches near the end of that travel (the simulator's signal lights the LED).
  const PRE_TRAVEL = 0.1; // fraction of the stroke during which the cam is pushing the roller
  const camAt = (t) => {
    const reach = Math.abs(m.offset.x);
    return [
      (rotary ? reach * Math.cos(t * Math.PI) : m.slide ? -36 + 72 * t : rodTip(t)) -
        m.offset.x -
        dx,
      -d * 30 + (rotary ? reach * Math.sin(t * Math.PI) : 0),
    ];
  };
  const radius = () => p.cam.scale.x + p.roller.scale.x;
  const span = length;
  const gapAt = (q, [cx, cy]) =>
    Math.hypot(span * Math.cos(q) - cx, span * Math.sin(q) - cy) - radius();
  const stopCam = () => camAt(m.end ? 1 : 0),
    firstCam = () => camAt(m.end ? 1 - PRE_TRAVEL : PRE_TRAVEL);
  // Direction the cam travels while it closes on the stop.
  const travel = () => {
    const [ax, ay] = firstCam(),
      [bx, by] = stopCam();
    return [bx - ax, by - ay];
  };
  // Lever angle that keeps the roller tangent to the cam and AHEAD of it: the cam pushes it along.
  function pushed([cx, cy]) {
    const distance = Math.hypot(cx, cy);
    const cos = (span ** 2 + distance ** 2 - radius() ** 2) / (2 * span * distance);
    const base = Math.atan2(cy, cx),
      spread = Math.acos(Math.max(-1, Math.min(1, cos)));
    const [tx, ty] = travel();
    const ahead = (q) => (span * Math.cos(q) - cx) * tx + (span * Math.sin(q) - cy) * ty;
    return ahead(base + spread) > ahead(base - spread) ? base + spread : base - spread;
  }
  let rest = null;
  // Rest: where the roller first meets the cam, PRE_TRAVEL before the stop.
  function restAngle() {
    return pushed(firstCam());
  }
  p.live.push((s) => {
    const pressed = side ? sideState(c, side, s) === 'on' : !!s.emech?.[c.id];
    light(pressed);
    let a,
      extension = 0,
      contact = false;
    if (rotary) {
      // Semi-rotary flags sweep an arc: keep the tangent-on-signal follower.
      a = angle + turn * 0.29;
      if (pressed) {
        const [cx, cy] = camAt(s.position?.[m.owner] ?? 0);
        const distance = Math.hypot(cx, cy);
        extension = Math.max(0, distance - radius() - length);
        const reachLen = length + extension;
        const cos = (reachLen ** 2 + distance ** 2 - radius() ** 2) / (2 * reachLen * distance);
        a = Math.atan2(cy, cx) + turn * Math.acos(Math.max(-1, Math.min(1, cos)));
      }
    } else {
      rest ??= restAngle();
      const cam = camAt(s.position?.[m.owner] ?? 0);
      contact = gapAt(rest, cam) < 0;
      a = contact ? pushed(cam) : rest;
    }
    p.set(lever.rotation, 'z', a);
    if (rotary && m.lane) {
      p.set(link.scale, 'x', x + extension);
      p.set(link.position, 'x', (x + extension) / 2);
      p.set(p.roller.position, 'x', x + extension);
      p.set(axle.position, 'x', x + extension);
    }
    // Idle-return roller: rigid while the cam pushes it, folded out of the way otherwise.
    if (idle) p.set(wheel.rotation, 'z', contact || pressed ? 0 : turn * 0.58);
  });
}

function reedClamp(p, m) {
  const { root, box, round } = p;
  if (!m.offset.y) round(root, dark, 0, 0, 23, 21.5, 5, 'x', 20);
  else box(root, steel, 0, -11, 41, 5, 22, 4);
  box(root, blue, 0, 0, 45, 40, 15, 6);
  const led = indicator(p, 0, 6, 49, 0x58ff8a, 2);
  // Output LED = the switched electrical output (needs + and − supply), not just the magnet position.
  p.live.push((s) => led(TYPES[p.c.type].reed ? s.emech?.[p.c.id] : s.powered?.[p.c.id]));
}

export function mountDevice(p, m, target) {
  const { root, box, round, c } = p;
  const { d, side, reed, rotary } = m;
  const name = tagOf(c) || c.id;
  if (reed) reedClamp(p, m);
  else {
    p.cam = dog(target, m);
    const width = side ? 64 : 52;
    // Stand the housing off the panel, keeping the moving crossbar clear.
    const foot = m.end ? 1 : -1;
    box(root, steel, foot * (width / 2 - 5), 0, 4, 9, 38, 8);
    box(root, dark, 0, 0, 10, width + 4, 42, 6);
    box(root, side ? steel : white, 0, 0, 21, width, 38, 18);
    box(root, blue, 0, -d * 15, 31, width, 7, 3);
    for (const x of [-1, 1]) round(root, dark, x * (width / 2 - 4), -d * 15, 33, 2, 2, 'z', 6);
    if (!side)
      for (const x of [-20, 20]) {
        round(root, steel, x, d * 14, 31, 3, 2, 'z', 8);
        box(root, dark, x, d * 14, 32, 4, 1, 1);
      }
    if (side || c.type.startsWith('limit')) follower(p, m);
    else {
      const z = rotary ? 44 : 34;
      box(root, steel, 0, -d * 22, z - 10, 22, 12, 18);
      round(root, c.type === 'proxCapacitive' ? white : brass, 0, -d * 30, z, 7, 24, 'y');
      for (const y of [28, 36]) round(root, steel, 0, -d * y, z, 9, 4, 'y', 6);
      round(root, c.type === 'proxOptical' ? 0xff5434 : dark, 0, -d * 43, z, 6, 3, 'y');
      const led = indicator(p, 14, -d * 15, 33);
      // Output LED follows the switched output: an unpowered sensor stays dark.
      p.live.push((s) => led(s.powered?.[c.id]));
    }
    if (side) {
      const other = side === 'left' ? 'right' : 'left',
        kind = c[other + 'Act'],
        x = other === 'left' ? -39 : 39;
      if (kind === 'solenoid') {
        box(root, blue, x, 0, 23, 16, 38, 28);
        box(root, dark, x, 0, 38, 14, 20, 4);
        const coilLight = indicator(p, x, 5, 41, 0xffbb30, 3);
        p.live.push((s) => coilLight(sideState(c, other, s) === 'on'));
        p.coils.push({ tag: c[other + 'Coil'], x, y: 0 });
      } else if (['lever', 'pushbutton', 'detent'].includes(kind)) {
        p.control(round(root, blue, x, 0, 29, 8, 16), c.id + (x < 0 ? ':L' : ':R'));
      } else if (c[other + 'Spring']) {
        for (let i = 0; i < 4; i++)
          round(root, dark, Math.sign(x) * (33 + i * 3), 0, 20, 7, 2, 'x', 8);
      }
    }
  }
  const ports = TYPES[c.type].ports.map((_, i) => i).filter((i) => portEnabled(c, i));
  ports.forEach((i, j) => {
    const cols = Math.min(3, ports.length);
    const x = ((j % cols) - (cols - 1) / 2) * (side ? 21 : 14);
    const y = reed ? 0 : ports.length <= 3 ? d * 4 : d * (j < 3 ? 10 : -10);
    fitting(p, i, x, y, !side, reed ? 48 : 29);
  });
  const label = p.label(root, name, 0, reed ? 34 : d * 36, FRONT);
  label.scale.multiplyScalar(0.8);
  p.labels.push(label);
}
