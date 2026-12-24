import { fitParts } from './camera-fit3d.js?v=1a2eee4a';
import {
  stage,
  studio,
  contactShadows,
  qualityFor,
  rememberQuality,
  chrome,
} from './realism3d.js?v=38fbf7f1';
import * as T from './vendor/three.module.min.js';
import { OrbitControls } from './vendor/OrbitControls.js';
import { sensorMounts, mountDevice, warnUnlinked } from './pneumatic-mounts3d.js?v=a2f20163';
import {
  TYPES,
  MECHANICAL,
  isValve,
  isSwitch,
  portEnabled,
  isElectric,
  key,
} from './pneumatic-model.js?v=2c444142';
import {
  createKit,
  buildPart,
  fitting,
  FRONT,
  V,
  steel,
  dark,
  blue,
  rubber,
  white,
  brass,
} from './pneumatic-parts3d.js?v=6e8f0796';

// Work in panel millimetres. Keep sheet coordinates proportional within each bay.
function layout(components, mounts) {
  const air = components.filter((c) => !isElectric(c)),
    electric = components.filter(isElectric);
  const positions = new Map();
  let width = 0,
    height = 0,
    rail = 0;
  for (const parts of [air, electric]) {
    if (!parts.length) continue;
    const control = parts === electric;
    const scale = control ? 0.88 : 1.04;
    const xs = parts.map((c) => c.x),
      ys = parts.map((c) => c.y);
    const left = Math.min(...xs),
      top = Math.min(...ys);
    const span = (Math.max(...xs) - left) * scale;
    const devices = control ? [] : [...mounts.values()].filter(Boolean);
    const reach = Math.max(0, ...devices.filter((m) => m.rotary).map((m) => Math.abs(m.offset.x)));
    const margin = Math.max(81, reach + 24, ...devices.map((m) => Math.abs(m.offset.y) + 56));
    const padding = Math.max(devices.length ? 440 : 356, 2 * (reach + 86));
    const module = control && parts.some((c) => c.type === 'logicModule');
    const bay = Math.max(control ? 240 : 425, span + (module ? 320 : control ? 154 : padding));
    const tall = Math.max(2 * margin + 203, (Math.max(...ys) - top) * scale + margin * 2);
    if (control) rail = bay;
    for (const c of parts) {
      const offset = (bay - span) / 2 - (control ? 0 : 28);
      positions.set(
        c.id,
        V(width + offset + (c.x - left) * scale, (top - c.y) * scale + (tall - 2 * margin) / 2, 0),
      );
    }
    width += bay;
    height = Math.max(height, tall);
  }
  width = width || 480;
  height = height || 370;
  for (const pos of positions.values()) {
    pos.x -= width / 2;
    pos.y += height / 2 + 100;
  }
  return { width, height, rail, positions };
}
function rack(scene, k, { width: w, height: h, rail }) {
  const { box, round } = k,
    mid = 100 + h / 2;
  box(scene, dark, 0, mid, -15, w, h, 18);
  for (let y = 100; y < h + 100; y += 25) {
    const strip = Math.min(21, h + 100 - y);
    box(scene, steel, 0, y + strip / 2, -3, w, strip, 6);
    box(scene, chrome, 0, y + strip - 0.6, 0, w - 4, 1.2, 1);
  }
  for (const d of [-1, 1]) {
    const x = d * (w / 2 + 11);
    box(scene, dark, x, mid - 41, -11, 24, h + 110, 35);
    box(scene, steel, x, mid - 41, 7, 15, h + 95, 4);
    box(scene, rubber, x, mid - 41, 9, 4, h + 90, 1);
    for (const z of [-85, 85]) {
      round(scene, rubber, x, 4, z, 16, 8, 'y');
      round(scene, chrome, x, 28, z, 7, 6, 'y', 6);
    }
    box(scene, rubber, x, 12, 8, 39, 10, 216);
    box(scene, steel, x, 21, 8, 34, 12, 199);
    for (const y of [104, 96 + h]) round(scene, white, x, y, 11, 5, 4, 'z', 6);
    box(scene, blue, x, h + 110, -11, 25, 9, 36);
  }
  for (const y of [94, 106 + h]) box(scene, dark, 0, y, -9, w, 13, 27);
  if (rail) {
    const x = (w - rail) / 2;
    box(scene, 0x405769, x, mid, 1, rail - 18, h - 22, 4);
    box(scene, 0x152131, x, mid, 3, rail - 31, h - 35, 2);
    for (const y of [135, h + 65]) {
      box(scene, steel, x, y, 6, rail - 50, 12, 5);
      for (let i = 0; i < rail - 64; i += 22) box(scene, dark, w / 2 - 34 - i, y, 9, 10, 4, 2);
    }
  }
}
function compressor(scene, k, width, height) {
  const { box, round } = k,
    body = new T.Group();
  body.name = 'compressor';
  scene.add(body);
  const scale = Math.min(1.65, Math.max(1, height / 550));
  body.scale.setScalar(scale);
  body.position.set(-width / 2 - 158 * scale, 0, 28);
  for (const z of [-30, 30]) {
    round(body, rubber, -64, 22, z, 22, 13, 'z', 20);
    round(body, steel, -64, 22, z + 7, 12, 3);
    box(body, dark, 62, 16, z, 20, 32, 15);
    box(body, rubber, 62, 5, z, 26, 10, 20);
  }
  round(body, blue, 0, 60, 0, 39, 154, 'x', 24);
  const end = k.own(new T.SphereGeometry(1, k.high ? 32 : 14, k.high ? 20 : 8));
  for (const d of [-1, 1]) {
    k.mesh(body, end, blue, d * 77, 60, 0).scale.set(24, 39, 39);
    round(body, chrome, d * 77, 60, 0, 39.5, 3, 'x', 24);
  }
  box(body, dark, 0, 100, 0, 130, 10, 52);
  round(body, dark, -25, 126, 0, 25, 76, 'x', 18);
  for (let x = -58; x < 11; x += 8) round(body, 0x536b77, x, 126, 0, 26, 3, 'x', 16);
  for (let y = 109; y < 158; y += 8) box(body, steel, 37, y, 0, 37, 5, 41);
  box(body, rubber, 37, 159, 0, 38, 8, 43);
  box(body, dark, 0, 165, 0, 111, 9, 12);
  for (const x of [-51, 51]) box(body, dark, x, 148, 0, 9, 36, 12);
  round(body, brass, 79, 108, 0, 7, 39, 'y');
  round(body, dark, 79, 131, 0, 16, 13);
  round(body, white, 79, 131, 7, 13, 3);
  box(body, 0xc73426, 79, 134, 9, 2, 11, 2).rotation.z = -0.5;
  round(body, brass, 92, 106, 0, 6, 24, 'x');
  round(body, rubber, 0, 168, 0, 7, 82, 'x');
  round(body, chrome, -64, 22, 39, 5, 4, 'z', 6);
  for (const x of [25, 49]) round(body, chrome, x, 134, 22, 2, 48, 'y');
  for (let i = -3; i <= 3; i++) {
    const a = i * 0.7;
    box(body, dark, 79 + 10 * Math.sin(a), 131 + 10 * Math.cos(a), 9, 1.2, 3, 1).rotation.z = -a;
  }
  const pipe = new T.CatmullRomCurve3([V(55, 146, 0), V(66, 145, 0), V(68, 110, 0), V(78, 106, 0)]);
  k.mesh(body, k.own(new T.TubeGeometry(pipe, 16, 3, 8)), brass, 0, 0, 0);
  round(body, steel, 101, 106, 0, 8, 6, 'x', 6);
  return { extra: 274 * scale, outlet: body.localToWorld(V(104, 106, 0)), body };
}

export function tubeCurve(a, b, bow = 55, sag = 0) {
  // Both control points are ahead of the clearance plane, including on long runs.
  const z = Math.max(a.z, b.z) + bow;
  return new T.CubicBezierCurve3(a.clone(), V(a.x, a.y - sag, z), V(b.x, b.y - sag, z), b.clone());
}
function mountCoils(parts, components) {
  const map = new Map();
  for (const p of parts.values())
    for (const coil of p.coils) {
      if (coil.tag) map.set(coil.tag.toUpperCase(), { owner: p.c.id, coil });
    }
  const mounts = new Map();
  for (const c of components)
    if (c.type === 'solenoid') {
      const name = c.label?.toUpperCase();
      if (map.has(name)) {
        mounts.set(c.id, map.get(name));
        map.delete(name);
      }
    }
  return mounts;
}
// A physical supply group for the board only. Keep file IDs on real hoses
// so the solver remains the authority for their colours and switch states.
function supplyView(doc) {
  const ofType = (type) => doc.components.filter((c) => c.type === type);
  // Compressors drawn on the circuit are the same physical air supply as the source symbol.
  const sources = doc.components.filter((c) => TYPES[c.type]?.supply),
    services = ofType('serviceUnit'),
    blocks = ofType('distributor');
  const choose = (parts, label) => parts.find((c) => c.label === label) ?? parts[0];
  const service = choose(services, '0Z1'),
    block = choose(blocks, '0Z2');
  const components = doc.components.filter(
    (c) => !TYPES[c.type]?.supply && !['serviceUnit', 'distributor'].includes(c.type),
  );
  const devices = components.filter((c) => !isElectric(c));
  const xs = devices.map((c) => c.x);
  const mid = xs.length ? (Math.min(...xs) + Math.max(...xs)) / 2 : 0;
  const y = devices.length ? Math.max(...devices.map((c) => c.y)) + 175 : 0;
  const unit = {
    type: 'serviceUnit',
    id: '@service',
    ...service,
    label: service?.label || '0Z1',
    x: mid - 225,
    y,
  };
  const bank = {
    type: 'distributor',
    id: '@block',
    ...block,
    label: block?.label || '0Z2',
    y,
    taps: {},
  };
  const map = new Map(),
    used = new Set();
  let count = 0;
  for (const b of [block, ...blocks.filter((c) => c !== block)].filter(Boolean)) {
    map.set(key(b.id, 0), [bank.id, 0]);
    for (let i = 1; i <= (b.outlets ?? 6); i++) map.set(key(b.id, i), [bank.id, ++count]);
  }
  for (const s of services) for (const i of [0, 1]) map.set(key(s.id, i), [unit.id, i]);
  const resolve = (end) => map.get(key(...end)) ?? end;
  const links = doc.wires.map((w) => ({ ...w, a: resolve(w.a), b: resolve(w.b) }));
  const neighbour = (w, id, i) =>
    w.a[0] === id && w.a[1] === i ? w.b : w.b[0] === id && w.b[1] === i ? w.a : null;
  for (const w of links) for (const [id, i] of [w.a, w.b]) if (id === bank.id && i) used.add(i);
  function tap(id) {
    let i = 1;
    while (used.has(i)) i++;
    used.add(i);
    count = Math.max(count, i);
    if (id) bank.taps[i] = id;
    return [bank.id, i];
  }
  let inlet = [unit.id, 0];
  const supply = sources.find((s) =>
    links.some((w) => {
      const to = neighbour(w, s.id, 0);
      return to && to[1] === 0 && (to[0] === unit.id || to[0] === bank.id);
    }),
  );
  if (supply) {
    components.push({ ...supply, type: 'shutoff', x: unit.x - 94, y });
    inlet = [supply.id, 1];
  }
  for (const c of sources) if (c !== supply) map.set(key(c.id, 0), tap(c.id));
  unit.impliedShutoff = !supply;
  if (!service) unit.gaugePorts = sources.map((c) => key(c.id, 0));
  let connected = false;
  const wires = [];
  for (const w of links) {
    const peer = neighbour(w, bank.id, 0);
    if (peer?.[0] === unit.id && peer[1] === 1) connected = true;
    else if (peer && peer[0] === supply?.id) {
      // A source drawn directly on port 1 gets an inline regulator.
      wires.push({ ...w, a: [supply.id, 0], b: [unit.id, 0] });
      continue;
    } else if (neighbour(w, unit.id, 1)) {
      // Existing service unit without a downstream distributor.
      const outlet = tap();
      wires.push({ ...w, a: outlet, b: resolve(neighbour(w, unit.id, 1)) });
      continue;
    }
    wires.push({ ...w, a: resolve(w.a), b: resolve(w.b) });
  }
  if (!connected) wires.push({ id: '@supply', a: [unit.id, 1], b: [bank.id, 0] });
  bank.outlets = Math.max(count, block?.outlets ?? 6);
  bank.x = mid + Math.min(12, bank.outlets) * 14 + 54;
  bank.y += Math.max(0, Math.ceil(bank.outlets / 12) - 1) * 16;
  components.push(unit, bank);
  return { components, wires, inlet };
}
// Keep every solver endpoint, including those whose drawing symbol has no separate housing.
function boardDevices(components) {
  const linked = sensorMounts(components);
  const owner = new Map(),
    members = new Map(),
    warnings = new Set();
  const roller = (c) => isValve(c) && [c.leftAct, c.rightAct].some((a) => MECHANICAL.includes(a));
  const limit = (c) => c.type.startsWith('limit') || roller(c);
  const byTag = new Map();
  for (const c of components) {
    const tag = c.label?.trim().toUpperCase();
    if (!tag && /^(contact|counterReset|press(NO|NC|CO))/.test(c.type)) warnings.add(c.id);
    if (!tag) continue;
    if (!byTag.has(tag)) byTag.set(tag, []);
    byTag.get(tag).push(c);
  }
  for (const list of byTag.values()) {
    function join(head, others) {
      for (const c of others) {
        if (!head) {
          warnings.add(c.id);
          continue;
        }
        if (c === head) continue;
        owner.set(c.id, head.id);
        if (!members.has(head.id)) members.set(head.id, []);
        members.get(head.id).push(c);
      }
    }
    const heads = list.filter((c) => ['relay', 'timerOn', 'timerOff', 'counter'].includes(c.type));
    const head = heads.length === 1 ? heads[0] : null;
    for (const c of list.filter((c) => c.type.startsWith('contact'))) {
      const target = c.type.startsWith('contactCt')
        ? 'counter'
        : c.type.startsWith('contactOn')
          ? 'timerOn'
          : c.type.startsWith('contactOff')
            ? 'timerOff'
            : 'relay';
      join(head?.type === target ? head : null, [c]);
    }
    join(
      head?.type === 'counter' ? head : null,
      list.filter((c) => c.type === 'counterReset'),
    );
    join(
      list.find((c) => c.type === 'pressureSwitch'),
      list.filter((c) => /^press(NO|NC|CO)$/.test(c.type)),
    );
    join(list.find(isSwitch), list.filter(isSwitch));
    const sensors = list.filter((c) => limit(c) && linked.get(c.id));
    const primary = sensors.find(roller) ?? sensors[0];
    join(
      primary,
      sensors.filter(
        (c) =>
          linked.get(c.id).owner === linked.get(primary.id).owner &&
          c.sensorAt === primary.sensorAt,
      ),
    );
  }
  return { owner, members, warnings };
}

function attachContacts(p, contacts, terminals) {
  const { root, box } = p;
  const annotate = (c, ports, names) => {
    terminals.set(c.id, { part: p, ports, names, c });
    ports.forEach(({ x, y }, i) => {
      const mark = p.label(root, names[i], x, y + (y > 0 ? -10 : 10), FRONT + 2);
      mark.scale.set(18, 10, 1);
      p.labels.push(mark);
    });
  };
  if (isElectric(p.c))
    annotate(
      p.c,
      p.ports,
      TYPES[p.c.type].ports.map((v) => v[2]),
    );
  let sequence = isSwitch(p.c) || p.c.type.startsWith('limit') ? 1 : 0;
  let no = 0,
    nc = 0;
  contacts.forEach((c, j) => {
    const electric = isElectric(c),
      reset = c.type === 'counterReset';
    const index = reset ? 0 : ++sequence;
    const aux = c.type.startsWith('contact') && (c.type.endsWith('NC') ? ++nc : ++no) > 2;
    const side = j % 2 ? -1 : 1;
    const x = side * ((isValve(p.c) ? 60 : 36) + Math.floor(j / 2) * 22);
    if (j < 2) box(root, dark, x / 2, 0, 16, Math.abs(x), 20, 10);
    const ports = [],
      names = [];
    const indices = TYPES[c.type].ports.map((_, i) => i).filter((i) => portEnabled(c, i));
    const height = Math.max(66, indices.length * 21);
    box(root, dark, x, 0, 16, 22, height, 24);
    box(root, aux ? blue : white, x, 0, 32, 21, height - 2, 10).name = aux
      ? 'auxiliary'
      : 'contact';
    box(root, c.type.endsWith('NC') ? 0xc44236 : 0x188376, x, 0, 38, 16, 6, 3);
    if (aux) box(root, steel, x, 0, 41, 8, 12, 3);
    indices.forEach((i, n) => {
      const y =
        electric && indices.length === 2 ? (n ? -26 : 26) : ((indices.length - 1) / 2 - n) * 21;
      fitting({ ...p, ports }, i, x, y, electric, 37);
      const number = TYPES[c.type].ports[i][2];
      names[i] =
        electric && !reset && !TYPES[c.type].changeover
          ? index === 1
            ? number
            : String(index) + number.slice(-1)
          : number;
    });
    annotate(c, ports, names);
  });
}

export function buildBoard(input, quality = 'low') {
  input = { ...input, components: input.components.filter((c) => !TYPES[c.type].drawing) };
  const doc = supplyView(input);
  const { owner, members, warnings } = boardDevices(input.components);
  const terminals = new Map();
  doc.components = doc.components.filter((c) => !owner.has(c.id));
  const kit = createKit(quality),
    scene = new T.Scene(),
    parts = new Map(),
    buttons = [],
    labels = [],
    lines = [];
  const { box, paint } = kit;
  const air = doc.components.filter((c) => !isElectric(c));
  const sensors = sensorMounts(input.components.filter((c) => !owner.has(c.id)));
  for (const c of air) if (!sensors.get(c.id)) parts.set(c.id, buildPart(c, kit));
  for (const c of doc.components) {
    const m = sensors.get(c.id);
    if (m)
      parts.set(
        c.id,
        buildPart(c, kit, false, (p) => mountDevice(p, m, parts.get(m.owner))),
      );
  }
  const mounted = mountCoils(parts, doc.components);
  const panel = layout(
    doc.components.filter((c) => !mounted.has(c.id) && !sensors.get(c.id)),
    sensors,
  );
  const { width, height, rail, positions } = panel;
  for (const [id, m] of sensors)
    if (m) positions.set(id, positions.get(m.owner).clone().add(m.offset));
  rack(scene, kit, panel);
  const { extra, outlet, body } = compressor(scene, kit, width, height);
  const shadow = contactShadows(kit);
  shadow(body, 0, 380, 245);
  shadow(scene, 0, width * 2, 350);
  for (const d of [-1, 1]) shadow(scene, d * (width / 2 + 11), 180, 460);
  for (const c of air) parts.get(c.id).root.position.copy(positions.get(c.id));
  const rails = new Set();
  for (const c of doc.components) {
    const electric = isElectric(c);
    const p = parts.get(c.id) ?? buildPart(c, kit, mounted.has(c.id));
    parts.set(c.id, p);
    if (electric) {
      const mount = mounted.get(c.id);
      if (mount)
        p.root.position.copy(positions.get(mount.owner)).add(V(mount.coil.x, mount.coil.y, 0));
      else p.root.position.copy(positions.get(c.id));
      if (!mounted.has(c.id) && !sensors.get(c.id) && c.type !== 'wireNode')
        rails.add(p.root.position.y);
    }
    terminals.set(c.id, { part: p, ports: p.ports, c });
    if (members.has(c.id)) attachContacts(p, members.get(c.id), terminals);
    if (sensors.get(c.id) === null) warnUnlinked(p);
    else if (warnings.has(c.id) || (c.type === 'solenoid' && !mounted.has(c.id)))
      warnUnlinked(p, 'ไม่พบอุปกรณ์ที่มีป้ายกำกับตรงกัน');
    if (!mounted.has(c.id) && !['tubeNode', 'wireNode'].includes(c.type)) {
      const { x, y } = p.root.position;
      shadow(
        scene,
        x + 6,
        electric ? 112 : 210,
        electric ? 142 : 120,
        y - 8,
        electric && !sensors.get(c.id) ? 10.2 : 1.1,
        true,
      );
    }
    scene.add(p.root);
    buttons.push(...p.buttons);
    labels.push(...p.labels);
  }
  for (const y of rails) {
    box(scene, steel, (width - rail) / 2, y, 6, rail - 46, 31, 5);
    box(scene, 0x53636e, (width - rail) / 2, y, 9, rail - 46, 16, 2);
    for (const dy of [-13, 13]) box(scene, chrome, (width - rail) / 2, y + dy, 10, rail - 46, 3, 4);
    for (let i = 0; i < rail - 64; i += 28)
      box(scene, rubber, width / 2 - 34 - i, y, 10.1, 14, 5, 1);
  }
  const byPort = ([id, i]) => {
    const { part, ports } = terminals.get(id);
    return ports[i].clone().add(part.root.position);
  };
  function tube(curve, r, color) {
    const geo = kit.own(new T.TubeGeometry(curve, kit.high ? 48 : 20, r, kit.high ? 12 : 6, false));
    return kit.mesh(scene, geo, color, 0, 0, 0);
  }
  for (const w of doc.wires) {
    const a = byPort(w.a),
      b = byPort(w.b),
      electric = isElectric(terminals.get(w.a[0]).c);
    const bow = Math.min(170, 30 + a.distanceTo(b) * 0.26);
    const sag = Math.min(92, Math.abs(a.x - b.x) * (electric ? 0.18 : 0.09));
    const curve = tubeCurve(a, b, bow, sag);
    const mesh = tube(curve, electric ? 1.85 : 3.8, electric ? 0x3f4f57 : 0x738f9b);
    lines.push({ w, curve, mesh, electric, port: key(...w.a) });
  }
  {
    const to = byPort(doc.inlet);
    const hose = new T.CatmullRomCurve3([
      outlet,
      outlet.clone().add(V(32, 0, 55)),
      V(-width / 2 - 28, 87, 128),
      V(to.x - 40, to.y, 136),
      to.clone().add(V(0, 0, 30)),
      to,
    ]);
    tube(hose, 4.6, rubber).name = 'compressor-hose';
  }
  const span = width + extra + 32;
  stage(scene, kit, span);
  const centre = V(-extra / 2, (height + 120) / 2, 35);
  function tubeState(line, net, sim) {
    if (line.w.id !== '@supply') return net.wireStates[line.w.id];
    return (
      net.ports?.[line.port] ??
      (input.components.some((c) => TYPES[c.type]?.supply && !sim.off?.[c.id]) ? 'supply' : 'vent')
    );
  }
  function update({ sim, net, running, colors, potential }) {
    let changed = false;
    for (const p of parts.values()) if (p.update(sim)) changed = true;
    for (const l of lines) {
      const live = (running || sim.time) && net;
      const color = l.electric
        ? (live && potential[sim.wire?.[l.port]]) || '#3f4f57'
        : (live && colors[tubeState(l, net, sim)]) || '#738f9b';
      const mat = paint(color, false, l.electric ? '' : 'pu');
      if (l.mesh.material !== mat) {
        l.mesh.material = mat;
        changed = true;
      }
    }
    return changed;
  }
  return {
    scene,
    parts,
    terminals,
    press(control, actuate, sim) {
      const [id] = control.split(':');
      const head = parts.get(id)?.c;
      // Set the other poles before the app actuates the head and solves once.
      if (isSwitch(head) && members.has(id)) {
        const on = head.leftAct !== 'detent' || !sim.active[id];
        for (const pole of members.get(id)) {
          if (on) sim.active[pole.id] = true;
          else delete sim.active[pole.id];
        }
      }
      actuate(control);
    },
    buttons,
    labels,
    lines,
    byPort,
    centre,
    span,
    height: height + 130,
    update,
    dispose() {
      scene.clear();
      kit.dispose();
    },
  };
}

// Use the same momentary and detent rules as the diagram. Capture before OrbitControls.
export function bindHold(surface, pick, press, release) {
  let held = null;
  const abort = new AbortController(),
    options = { capture: true, signal: abort.signal };
  function end(e) {
    if (held === null || (e.pointerId !== undefined && e.pointerId !== held)) return;
    held = null;
    release();
  }
  surface.addEventListener(
    'pointerdown',
    (e) => {
      if (e.button !== 0 || e.isPrimary === false || held !== null) return;
      const id = pick(e);
      if (!id) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      held = e.pointerId;
      press(id);
    },
    options,
  );
  for (const type of ['pointerup', 'pointercancel', 'pointerleave', 'lostpointercapture'])
    surface.addEventListener(type, end, options);
  surface.addEventListener(
    'pointermove',
    (e) => {
      if (held === null) return;
      const r = surface.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
        end(e);
    },
    options,
  );
  surface.ownerDocument?.defaultView?.addEventListener('blur', end, options);
  return () => {
    end({});
    abort.abort();
  };
}

export function openBoard(host, { doc, read, press, release, qualityButton }) {
  const renderer = new T.WebGLRenderer({ antialias: true });

  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.76;
  const surface = renderer.domElement;
  host.replaceChildren(surface);
  let quality = qualityFor(navigator);
  let board = buildBoard(doc, quality);
  const { centre, span, height } = board;
  const environment = studio(board.scene, renderer);
  let labelsVisible = true;
  function applyQuality() {
    renderer.setPixelRatio(Math.min(devicePixelRatio, quality === 'high' ? 1.5 : 1));
    if (qualityButton)
      qualityButton.textContent = quality === 'high' ? 'Quality - High' : 'Quality - Low';
  }
  applyQuality();
  const camera = new T.PerspectiveCamera(38, 1, 1, Math.max(span, height) * 40);
  const controls = new OrbitControls(camera, surface);
  controls.minPolarAngle = 0.35;
  controls.maxPolarAngle = Math.PI / 2;
  controls.minAzimuthAngle = -1.17;
  controls.maxAzimuthAngle = 1.17;
  controls.minDistance = 120;
  let dirty = true;
  let targetDepth = centre.z;
  function cameraChanged() {
    const target = controls.target;
    const old = target.clone();
    target.x = T.MathUtils.clamp(target.x, centre.x - span * 0.47, centre.x + span * 0.47);
    target.y = T.MathUtils.clamp(target.y, 45, height - 25);
    target.z = targetDepth;
    camera.position.add(target.clone().sub(old));
    dirty = true;
  }
  controls.addEventListener('change', cameraChanged);
  function reset() {
    const w = Math.max(1, host.clientWidth),
      h = Math.max(1, host.clientHeight);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    const fit = fitParts(
      camera,
      [...board.parts.values()].map((p) => p.root),
      true,
    );
    const distance =
      fit?.distance ??
      (Math.max(span / camera.aspect, height) * 0.56) / Math.tan((camera.fov * Math.PI) / 360) + 90;
    controls.target.copy(fit?.target ?? centre);
    targetDepth = controls.target.z;
    if (!fit) camera.position.copy(centre).add(V(distance * 0.14, distance * 0.125, distance));
    controls.minDistance = Math.min(120, distance * 0.75);
    controls.maxDistance = Math.max(distance * 1.8, span * 2);
    board.scene.fog.near = controls.maxDistance + span;
    board.scene.fog.far = board.scene.fog.near + span * 3;

    controls.update();
    dirty = true;
  }
  const observer = new ResizeObserver(reset);
  observer.observe(host);
  reset();
  const ray = new T.Raycaster(),
    mouse = new T.Vector2();
  function pointRay(e) {
    const rect = surface.getBoundingClientRect();
    mouse.set(
      ((e.clientX - rect.left) * 2) / rect.width - 1,
      1 - ((e.clientY - rect.top) * 2) / rect.height,
    );
    ray.setFromCamera(mouse, camera);
    return rect;
  }
  function pick(e) {
    if (!read().running) return;
    const rect = pointRay(e);
    const hit = ray.intersectObjects(board.buttons, false)[0];
    if (hit) return hit.object.userData.control;
    // Also allow a 44 CSS pixel tap area when zoomed out.
    let best = 22,
      id;
    for (const m of board.buttons) {
      const v = m.getWorldPosition(new T.Vector3()).project(camera);
      const d = Math.hypot(((v.x - mouse.x) * rect.width) / 2, ((v.y - mouse.y) * rect.height) / 2);
      if (d < best) {
        best = d;
        id = m.userData.control;
      }
    }
    return id;
  }
  const unbind = bindHold(surface, pick, (id) => board.press(id, press, read().sim), release);
  const warnings = () => [...board.parts.values()].map((p) => p.warning).filter(Boolean);
  let badges = warnings();
  if (qualityButton)
    qualityButton.onclick = () => {
      quality = quality === 'high' ? 'low' : 'high';
      rememberQuality(quality);
      const next = buildBoard(doc, quality);
      next.scene.environment = environment.texture;
      next.scene.fog = board.scene.fog;
      board.dispose();
      board = next;
      badges = warnings();
      for (const label of board.labels) label.visible = labelsVisible;
      applyQuality();
      dirty = true;
    };
  let tip, hideTip;
  function tooltip(e) {
    if (e.type === 'pointermove' && e.pointerType === 'touch') return;
    const rect = pointRay(e);
    const text = ray.intersectObjects(badges, false)[0]?.object.userData.tooltip || '';
    if (e.pointerType === 'mouse') {
      if (surface.title !== text) surface.title = text;
      return;
    }
    // A touch screen has no native hover tooltip.
    clearTimeout(hideTip);
    tip?.remove();
    if (!text) return;
    tip = document.createElement('div');
    tip.setAttribute('role', 'tooltip');
    tip.textContent = text;
    Object.assign(tip.style, {
      position: 'fixed',
      pointerEvents: 'none',
      background: '#102f43',
      color: '#fff',
      borderRadius: '6px',
      padding: '6px 12px',
      left: rect.left + rect.width / 2 + 'px',
      transform: 'translateX(-50%)',
      top: rect.top + 12 + 'px',
    });
    host.append(tip);
    hideTip = setTimeout(() => tip.remove(), 3500);
  }
  if (badges.length) {
    surface.addEventListener('pointermove', tooltip);
    surface.addEventListener('pointerdown', tooltip);
  }
  return {
    reset,
    labels(on) {
      labelsVisible = on;
      for (const label of board.labels) label.visible = on;
      dirty = true;
    },
    frame() {
      if (board.update(read()) || dirty) {
        renderer.render(board.scene, camera);
        dirty = false;
      }
    },
    dispose() {
      unbind();
      surface.removeEventListener('pointermove', tooltip);
      surface.removeEventListener('pointerdown', tooltip);
      clearTimeout(hideTip);
      tip?.remove();
      observer.disconnect();
      controls.removeEventListener('change', cameraChanged);
      controls.dispose();
      board.dispose();
      if (qualityButton) qualityButton.onclick = null;
      environment.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      surface.remove();
    },
  };
}
