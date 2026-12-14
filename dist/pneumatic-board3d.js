import * as T from './vendor/three.module.min.js';
import { OrbitControls } from './vendor/OrbitControls.js';
import { sensorMounts, mountDevice, warnUnlinked } from './pneumatic-mounts3d.js?v=06fb3031';
import { isElectric, key } from './pneumatic-model.js?v=a84b6113';
import {
  createKit,
  buildPart,
  V,
  steel,
  dark,
  blue,
  rubber,
  white,
  brass,
} from './pneumatic-parts3d.js?v=550bac7c';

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
    const bay = Math.max(control ? 240 : 425, span + (control ? 154 : padding));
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
  box(scene, steel, 0, mid, -12, w, h, 24);
  for (let y = 117; y < h + 95; y += 25) {
    box(scene, 0x617887, 0, y, 0.3, w - 10, 4, 1);
    box(scene, white, 0, y - 3, 0.4, w - 10, 1.6, 1);
  }
  for (const d of [-1, 1]) {
    const x = d * (w / 2 + 11);
    box(scene, dark, x, mid - 41, -11, 24, h + 110, 35);
    box(scene, steel, x, mid - 41, 7, 15, h + 95, 4);
    box(scene, rubber, x, 9, 8, 39, 16, 216);
    box(scene, dark, x, 19, 8, 34, 12, 199);
    for (const y of [104, 96 + h]) round(scene, white, x, y, 11, 5, 4, 'z', 6);
    box(scene, blue, x, h + 110, -11, 25, 9, 36);
  }
  for (const y of [94, 106 + h]) box(scene, dark, 0, y, -9, w, 13, 27);
  if (rail) {
    const x = (w - rail) / 2;
    box(scene, 0x405769, x, mid, 1, rail - 18, h - 22, 4);
    box(scene, 0x263b4a, x, mid, 3, rail - 31, h - 35, 2);
    for (const y of [135, h + 65]) {
      box(scene, steel, x, y, 6, rail - 50, 12, 5);
      for (let i = 0; i < rail - 64; i += 22) box(scene, dark, w / 2 - 34 - i, y, 9, 10, 4, 2);
    }
  }
}
function compressor(scene, k, width, height) {
  const { box, round } = k,
    body = new T.Group();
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
  const end = k.own(new T.SphereGeometry(1, 18, 12));
  for (const d of [-1, 1]) {
    k.mesh(body, end, blue, d * 77, 60, 0).scale.set(24, 39, 39);
    round(body, dark, d * 77, 60, 0, 39.5, 3, 'x', 24);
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
  return { extra: 274 * scale, outlet: body.localToWorld(V(104, 106, 0)), body };
}

// A shared, soft contact shadow under the tank and feet, without a shadow pass.
function groundShadows(scene, kit, width, body) {
  const size = 64,
    data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const distance = Math.hypot(x - 31.5, y - 31.5) / 32;
      data[(y * size + x) * 4 + 3] = Math.round(100 * Math.max(0, 1 - distance * distance) ** 3);
    }
  const texture = kit.own(new T.DataTexture(data, size, size));
  texture.magFilter = T.LinearFilter;
  texture.needsUpdate = true;
  const material = kit.own(
    new T.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false }),
  );
  const plane = kit.own(new T.PlaneGeometry());
  function shadow(parent, x, w, d) {
    const mesh = new T.Mesh(plane, material);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, 0, 0);
    mesh.scale.set(w, d, 1);
    parent.add(mesh);
  }
  shadow(body, 0, 380, 245);
  shadow(scene, 0, width * 2, 350);
  for (const d of [-1, 1]) shadow(scene, d * (width / 2 + 11), 180, 460);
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
export function buildBoard(doc) {
  const kit = createKit(),
    scene = new T.Scene(),
    parts = new Map(),
    buttons = [],
    labels = [],
    lines = [];
  const { box, paint } = kit;
  const air = doc.components.filter((c) => !isElectric(c));
  const sensors = sensorMounts(doc.components);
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
  groundShadows(scene, kit, width, body);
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
    if (sensors.get(c.id) === null) warnUnlinked(p);
    scene.add(p.root);
    buttons.push(...p.buttons);
    labels.push(...p.labels);
  }
  for (const y of rails) {
    box(scene, steel, (width - rail) / 2, y, 6, rail - 46, 31, 5);
    box(scene, 0x657f90, (width - rail) / 2, y, 9, rail - 46, 16, 2);
  }
  const byPort = ([id, i]) => parts.get(id).ports[i].clone().add(parts.get(id).root.position);
  function tube(curve, r, color) {
    const geo = kit.own(new T.TubeGeometry(curve, 22, r, 6, false));
    return kit.mesh(scene, geo, color, 0, 0, 0);
  }
  for (const w of doc.wires) {
    const a = byPort(w.a),
      b = byPort(w.b),
      electric = isElectric(parts.get(w.a[0]).c);
    const bow = Math.min(170, 30 + a.distanceTo(b) * 0.26);
    const sag = Math.min(92, Math.abs(a.x - b.x) * (electric ? 0.18 : 0.09));
    const curve = tubeCurve(a, b, bow, sag);
    const mesh = tube(curve, electric ? 1.85 : 3.8, electric ? 0x3f4f57 : 0x738f9b);
    lines.push({ w, curve, mesh, electric, port: key(...w.a) });
  }
  const inlet = air.filter((c) => c.type === 'source').sort((a, b) => b.y - a.y || a.x - b.x)[0];
  if (inlet) {
    const to = byPort([inlet.id, 0]);
    const hose = new T.CatmullRomCurve3([
      outlet,
      outlet.clone().add(V(32, 0, 55)),
      V(-width / 2 - 28, 87, 128),
      V(to.x - 40, to.y, 136),
      to.clone().add(V(0, 0, 30)),
      to,
    ]);
    tube(hose, 4.6, rubber);
  }
  scene.add(new T.HemisphereLight(0xffffff, 0x6f7f88, 1.5));
  const sun = new T.DirectionalLight(0xfff4df, 2.1);
  sun.position.set(-8, 22, 13);
  scene.add(sun);
  const fill = new T.DirectionalLight(0xd5edff, 1);
  fill.position.set(6, 3, 14);
  scene.add(fill);
  const span = width + extra + 32;
  const floor = box(scene, 0xdce5e9, 0, -6, 0, span * 16, 10, span * 16);
  scene.fog = new T.Fog(0xe9f0f4, span * 3, span * 6);
  const centre = V(-extra / 2, (height + 120) / 2, 35);
  const lightBG = new T.Color(0xe9f0f4),
    darkBG = new T.Color(0x182431);
  function update({ sim, net, running, colors, potential, darkMode }) {
    let changed = false;
    const bg = darkMode ? darkBG : lightBG;
    if (scene.background !== bg) {
      scene.background = bg;
      scene.fog.color.copy(bg);
      floor.material = paint(darkMode ? 0x293c4d : 0xd9e5ec, true);
      changed = true;
    }
    for (const p of parts.values()) if (p.update(sim)) changed = true;
    for (const l of lines) {
      const live = running || sim.time;
      const color = l.electric
        ? (live && potential[sim.wire?.[l.port]]) || '#3f4f57'
        : (live && colors[net.wireStates[l.w.id]]) || '#738f9b';
      const mat = paint(color);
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

export function openBoard(host, { doc, read, press, release }) {
  const renderer = new T.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const surface = renderer.domElement;
  host.replaceChildren(surface);
  const board = buildBoard(doc),
    { scene, centre, span, height } = board;
  const camera = new T.PerspectiveCamera(38, 1, 1, Math.max(span, height) * 40);
  const controls = new OrbitControls(camera, surface);
  controls.minPolarAngle = 0.35;
  controls.maxPolarAngle = Math.PI / 2;
  controls.minAzimuthAngle = -1.17;
  controls.maxAzimuthAngle = 1.17;
  controls.minDistance = 120;
  let dirty = true;
  function cameraChanged() {
    const target = controls.target;
    const old = target.clone();
    target.x = T.MathUtils.clamp(target.x, centre.x - span * 0.47, centre.x + span * 0.47);
    target.y = T.MathUtils.clamp(target.y, 45, height - 25);
    target.z = centre.z;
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
    const distance =
      (Math.max(span / camera.aspect, height) * 0.56) / Math.tan((camera.fov * Math.PI) / 360) + 90;
    controls.maxDistance = distance * 1.8;
    scene.fog.near = controls.maxDistance + span;
    scene.fog.far = scene.fog.near + span * 3;
    controls.target.copy(centre);
    camera.position.copy(centre).add(V(distance * 0.14, distance * 0.125, distance));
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
  const unbind = bindHold(surface, pick, press, release);
  const badges = [...board.parts.values()].map((p) => p.warning).filter(Boolean);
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
      for (const label of board.labels) label.visible = on;
      dirty = true;
    },
    frame() {
      if (board.update(read()) || dirty) {
        renderer.render(scene, camera);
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
      renderer.dispose();
      renderer.forceContextLoss();
      surface.remove();
    },
  };
}
