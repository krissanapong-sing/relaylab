// 3D training board for the Hydraulics page: view and play. The circuit is still drawn in 2D.
// As in a real laboratory there is one power pack (tank, motor, pump) on the floor, every return
// line goes to one return manifold, and the other parts sit on the panel where the sheet has them.
import * as T from './vendor/three.module.min.js';
import {
  stage,
  contactShadows,
  createKit,
  steel,
  dark,
  brass,
  rubber,
  white,
  chrome,
  V,
} from './realism3d.js?v=38fbf7f1';
import { rack, tubeCurve, openViewer } from './board-viewer3d.js?v=134dd6e8';
import { buildPart, coupling, FRONT, PACK } from './hydraulic-parts3d.js?v=4a49ff3a';
import { TYPES, key, portLabel } from './hydraulic-model.js?v=97ceffc9';
import {
  colours,
  flowingPipes,
  pipeColour,
  reliefSetting,
} from './hydraulic-runtime.js?v=6a0596d1';

const SCALE = 1.04,
  RETURN = '@return',
  tankBlue = 0x35566f;
const nice = (value) => [60, 100, 160, 250, 400, 700].find((n) => n >= value) ?? 1000;

// Where each drawn port really is: on a board part, on the pack or on the return manifold.
function plumbing(doc) {
  const byId = new Map(doc.components.map((c) => [c.id, c]));
  const inPack = ([id]) => PACK.includes(byId.get(id)?.type);
  // Suction side: from a pump's T port through filters, tees and hoses back to the tank. It has
  // its own couplings on the pack and never touches the return manifold.
  const PASSIVE = /^(filter|junction|tubeNode|hose|cooler|heater|shutoff|flowMeter)$/,
    suction = new Set();
  const walk = (end, path) => {
    for (const w of doc.wires) {
      const far = key(...w.a) === key(...end) ? w.b : key(...w.b) === key(...end) ? w.a : null;
      if (!far || path.includes(w)) continue;
      const part = byId.get(far[0]);
      if (part.type === 'tank') [...path, w].forEach((v) => suction.add(v));
      else if (PASSIVE.test(part.type))
        TYPES[part.type].ports.forEach((_, i) => {
          if (i !== far[1]) walk([far[0], i], [...path, w]);
        });
    }
  };
  for (const c of doc.components)
    if (/^pump/.test(c.type)) walk([c.id, TYPES[c.type].ports.findIndex((p) => p[2] === 'T')], []);
  let taps = 0;
  const lines = [],
    feeds = [];
  const resolve = (end, w) => {
    if (!inPack(end)) return end;
    if (portLabel(byId.get(end[0]), end[1]) === 'P') {
      const port = key(...end);
      if (!feeds.includes(port)) feeds.push(port);
      return ['@pack', port];
    }
    if (suction.has(w)) return ['@pack', byId.get(end[0]).type === 'tank' ? 'tankOut' : 'pumpIn'];
    return [RETURN, taps++];
  };
  for (const w of doc.wires) {
    // The suction line from the tank to the pump runs inside the pack.
    const inside = [w.a, w.b].every(
      (end) => inPack(end) && portLabel(byId.get(end[0]), end[1]) === 'T',
    );
    if (!inside) lines.push({ w, a: resolve(w.a, w), b: resolve(w.b, w) });
  }
  return { lines, taps, feeds, suction: lines.some((l) => suction.has(l.w)) };
}
function layout(components, taps) {
  const xs = components.map((c) => c.x),
    ys = components.map((c) => c.y),
    left = Math.min(...xs, Infinity),
    top = Math.min(...ys, Infinity),
    empty = !components.length;
  const spanX = empty ? 0 : (Math.max(...xs) - left) * SCALE,
    spanY = empty ? 0 : (Math.max(...ys) - top) * SCALE,
    foot = taps ? 105 : 0,
    width = Math.max(460, spanX + 390, taps * 30 + 110),
    height = Math.max(330, spanY + 210 + foot),
    positions = new Map();
  for (const c of components)
    positions.set(
      c.id,
      V(
        (c.x - left) * SCALE - spanX / 2 - 24,
        100 + height - 105 - (c.y - top) * SCALE - (height - foot - 210 - spanY) / 2,
        0,
      ),
    );
  positions.set(RETURN, V(0, 152, 0));
  return { width, height, rail: 0, positions };
}
// Tank with sight glass, filler cap, electric motor, bell housing and pump, and its outlets.
function powerPack(scene, k, units, feeds, suction, width) {
  const { box, round } = k,
    body = new T.Group();
  body.name = 'power-pack';
  scene.add(body);
  const wide = Math.max(230, feeds.length * 44 + 120);
  body.position.set(-width / 2 - wide / 2 - 75, 0, 20);
  box(body, tankBlue, 0, 75, 0, wide, 110, 150);
  box(body, dark, 0, 134, 0, wide + 10, 8, 160);
  for (const x of [-1, 1])
    for (const z of [-55, 55]) {
      round(body, rubber, x * (wide / 2 - 22), 9, z, 9, 14, 'x', 14);
      box(body, dark, x * (wide / 2 - 22), 18, z, 16, 8, 16);
    }
  // sight glass
  box(body, chrome, -wide / 2 + 28, 78, 76, 18, 74, 4);
  box(body, 0xe3b04b, -wide / 2 + 28, 70, 78, 9, 46, 3);
  round(body, dark, wide / 2 - 30, 144, -45, 16, 14, 'y', 18); // filler and breather
  // motor and pump, coupled horizontally
  const motorBody = round(body, 0x5f7480, -38, 176, -8, 34, 92, 'x', 24);
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5;
    box(body, 0x4d606b, -38, 176 + 35 * Math.sin(a), -8 + 35 * Math.cos(a), 84, 4, 4);
  }
  round(body, dark, -90, 176, -8, 35, 14, 'x', 24);
  box(body, dark, -38, 144, -8, 80, 14, 56);
  box(body, dark, -38, 213, -8, 34, 18, 30); // terminal box
  round(body, steel, 22, 176, -8, 27, 30, 'x', 20);
  round(body, 0x2f5f86, 58, 176, -8, 22, 44, 'x', 20);
  const fan = new T.Group();
  fan.name = 'fan';
  body.add(fan);
  fan.position.set(-98, 176, -8);
  for (let i = 0; i < 4; i++) {
    const blade = box(fan, steel, 0, 0, 0, 2, 54, 7);
    blade.rotation.x = (i * Math.PI) / 4;
  }
  // pressure block with one coupling for each pump or power unit, and its gauge
  const y = 98,
    z0 = 75;
  if (feeds.length) box(body, 0x2f5f86, 26, y, z0 + 8, feeds.length * 44 + 26, 44, 24);
  const spot = (i) => V(26 + (i - (feeds.length - 1) / 2) * 44, y, z0 - 12);
  feeds.forEach((port, i) => {
    const holder = new T.Group();
    holder.position.copy(spot(i));
    body.add(holder);
    coupling({ ...k, root: holder, ports: {} }, port, 0, 0, 30);
  });
  // Tank outlet (low) and pump inlet (high) for a suction line with a filter in it.
  const suctionPorts = suction ? { tankOut: V(-52, 48, z0 - 12), pumpIn: V(-52, 98, z0 - 12) } : {};
  for (const [port, at] of Object.entries(suctionPorts)) {
    const holder = new T.Group();
    holder.position.copy(at);
    body.add(holder);
    coupling({ ...k, root: holder, ports: {} }, port, 0, 0, 14, steel);
  }
  const inlet = V(wide / 2 - 30, 60, 76);
  round(body, brass, inlet.x, inlet.y, inlet.z, 13, 16, 'z', 6);
  round(body, 0x248bf2, inlet.x, inlet.y, inlet.z + 9, 12, 5);
  round(body, white, -38, 213, 9, 7, 3);
  body.updateMatrixWorld(true);
  return {
    root: body,
    outlets: Object.fromEntries([
      ...Object.entries(suctionPorts).map(([port, at]) => [
        port,
        body.localToWorld(at.clone().add(V(0, 0, FRONT))),
      ]),
      ...feeds.map((port, i) => [port, body.localToWorld(spot(i).add(V(0, 0, FRONT)))]),
    ]),
    inlet: body.localToWorld(inlet.clone().add(V(0, 0, 12))),
    extra: wide + 150,
    fan,
    motorBody,
    label: k.label(
      body,
      [...new Set(units.map((c) => c.label).filter(Boolean))].join(' · '),
      0,
      244,
      40,
    ),
  };
}

export function buildBoard(input, quality = 'low') {
  const components = input.components.filter((c) => c.type !== 'text'),
    packParts = components.filter((c) => PACK.includes(c.type)),
    panelParts = components.filter((c) => !PACK.includes(c.type));
  const { lines: runs, taps, feeds, suction } = plumbing({ ...input, components });
  const relief = reliefSetting(input),
    flows = packParts.reduce((q, c) => q + (Number(c.flow) || 0), 0);
  const scales = { scale: nice((relief || 80) * 1.2), flowScale: Math.max(10, flows * 1.2) };
  const kit = createKit(quality),
    scene = new T.Scene(),
    parts = new Map(),
    buttons = [],
    labels = [],
    lines = [];
  const panel = layout(panelParts, taps),
    { width, height, positions } = panel;
  rack(scene, kit, panel);
  const shadow = contactShadows(kit);
  shadow(scene, 0, width * 2, 350);
  const add = (c) => {
    const p = buildPart(c, kit, scales);
    p.root.position.copy(positions.get(c.id));
    scene.add(p.root);
    parts.set(c.id, p);
    buttons.push(...p.buttons);
    labels.push(...p.labels.filter(Boolean));
    if (c.type !== 'tubeNode')
      shadow(scene, p.root.position.x + 6, 200, 130, p.root.position.y - 8, 1.1, true);
  };
  for (const c of panelParts) add(c);
  if (taps) add({ id: RETURN, type: '@return', taps });
  // One motor on the floor: a tap switches it off and on, as on the sheet.
  const drives = packParts.filter((c) => ['powerUnit', 'electricMotor'].includes(c.type));
  const pack = packParts.length ? powerPack(scene, kit, packParts, feeds, suction, width) : null;
  if (pack) {
    parts.set('@pack', { root: pack.root, c: {}, ports: pack.outlets, update: () => false });
    labels.push(...[pack.label].filter(Boolean));
    if (drives.length === 1) {
      pack.motorBody.userData.control = drives[0].id + ':drive';
      buttons.push(pack.motorBody);
    }
    shadow(pack.root, 0, 380, 300);
  }
  scene.updateMatrixWorld(true);
  const byPort = ([id, i]) => {
    if (id === '@pack') return pack.outlets[i].clone();
    const p = parts.get(id);
    return p.root.localToWorld(p.ports[i].clone());
  };
  function tube(curve, r, color) {
    const geo = kit.own(new T.TubeGeometry(curve, kit.high ? 48 : 20, r, kit.high ? 12 : 6, false));
    return kit.mesh(scene, geo, color, 0, 0, 0);
  }
  const pilot = (end) => /^[XYL]$/.test(pilotName(input, end));
  for (const { w, a, b } of runs) {
    const from = byPort(a),
      to = byPort(b),
      thin = pilot(w.a) || pilot(w.b);
    const curve = tubeCurve(
      from,
      to,
      Math.min(190, 34 + from.distanceTo(to) * 0.24),
      Math.min(80, Math.abs(from.x - to.x) * 0.1),
    );
    lines.push({ w, a, b, curve, mesh: tube(curve, thin ? 3.2 : 5.4, colours.idle) });
  }
  let drain = null;
  if (pack && taps) {
    const from = parts.get(RETURN).root.localToWorld(parts.get(RETURN).ports.out.clone()),
      to = pack.inlet;
    drain = tube(
      new T.CatmullRomCurve3([
        from,
        from.clone().add(V(-14, -10, 46)),
        V(-width / 2 - 26, 62, 150),
        to.clone().add(V(26, 2, 42)),
        to,
      ]),
      7,
      colours.idle,
    );
    drain.name = 'return-hose';
  }
  const extra = pack?.extra ?? 0,
    span = width + extra + 32;
  stage(scene, kit, span);
  function update({ state, running, pressed = {}, off = {} }) {
    let changed = false;
    const live = !!state?.flow;
    for (const p of parts.values()) if (p.update(state ?? {}, pressed)) changed = true;
    const flowing = live ? flowingPipes(input, state) : new Set();
    const paint = (mesh, color) => {
      const mat = kit.paint(color, false, 'pu');
      if (mesh.material !== mat) {
        mesh.material = mat;
        changed = true;
      }
    };
    let returning = false;
    for (const l of lines) {
      const flows = flowing.has(l.w);
      if (flows && (l.a[0] === RETURN || l.b[0] === RETURN)) returning = true;
      paint(
        l.mesh,
        live ? pipeColour(state.pressure?.[key(...l.w.a)] || 0, flows, relief) : colours.idle,
      );
    }
    if (drain) paint(drain, returning ? colours.return : colours.idle);
    if (pack && running && !(drives.length && drives.every((c) => off[c.id]))) {
      pack.fan.rotation.x += 0.5;
      changed = true;
    }
    return changed;
  }
  return {
    scene,
    parts,
    buttons,
    labels,
    lines,
    byPort,
    press: (control, actuate) => actuate(control),
    centre: V(-extra / 2, (height + 120) / 2, 35),
    span,
    height: height + 130,
    update,
    dispose() {
      scene.clear();
      kit.dispose();
    },
  };
}
function pilotName(doc, [id, i]) {
  const c = doc.components.find((v) => v.id === id);
  return portLabel(c, i);
}
export const openBoard = (host, options) => openViewer(host, { ...options, build: buildBoard });
