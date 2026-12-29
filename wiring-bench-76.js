import { panelLayout, drawCabinet, cabinetRoute, doorAngle } from './panel-layout.js?v=42adcd46';
import { wallLayout, wallRoute, drawWall } from './wall-layout.js?v=c4075075';
import { fitParts } from './camera-fit3d.js?v=1a2eee4a';
import {
  createKit,
  studio,
  steel,
  brass,
  chrome,
  contactShadows,
  qualityFor,
  rememberQuality,
} from './realism3d.js?v=38fbf7f1';
import { mountPanel, dressDevice, cableSleeves } from './electrical-finish.js?v=726e90b5';
import { buildElectricalPart } from './electrical-parts.js?v=f83f7bbb';
import { buildPlantPart, updatePlantPart } from './plant-parts.js?v=49989a0d';
import * as T from './vendor/three.module.min.js';
import { orbitControls } from './orbit-controls3d.js?v=eafb7846';
import { SVGRenderer } from './vendor/SVGRenderer.js';

export { qualityFor, rememberQuality };

const V = (x, y, z) => new T.Vector3(x, y, z);
const metal = 0xa4b3bc,
  dark = 0x29343c,
  enamel = 0x266695;
const wireColors = {
  'DC+': 0xc62828,
  'DC-': 0x299c80,
  L1: 0x955332,
  L2: 0x202124,
  L3: 0x80858b,
  N: 0x259cde,
  PE: 0x16843d,
  G: 0x16843d,
};
const idleWire = 0x46525a;
const contactKinds = new Set([
  'no',
  'nc',
  'contact2',
  'contact3',
  'contact4',
  'relayContact',
  'relayMixed',
  'relayChangeover',
]);
const overload = (c) => /^(sim_)?overload(\d+p?)?$/.test(c.type);
const breaker = (c) => /breaker|fuseSwitch/i.test(c.type);
const operator = (c) =>
  /^(sim_)?(button|switch|roller|limit)|^splitButtonPair|^changeover$/.test(c.type);

// Resolve only compatible symbols. An orphan contact cannot supply a missing head.
export function physicalDevices(components, catalog, kind, coilTypes) {
  const isHead = (c) => coilTypes.has(c.type) || catalog[c.type].reference?.info.type === 'coil';
  const isContact = (c) =>
    catalog[c.type].reference?.info.type === 'relayContact' ||
    contactKinds.has(kind(c)) ||
    c.type === 'overloadChangeover';
  const members = new Map(),
    owner = new Map(),
    warnings = new Set(),
    byTag = new Map();
  for (const c of components) {
    if (isContact(c)) warnings.add(c.id);
    if (!c.tag) continue;
    if (!byTag.has(c.tag)) byTag.set(c.tag, []);
    byTag.get(c.tag).push(c);
  }
  for (const list of byTag.values()) {
    const heads = list.filter((c) => isHead(c) || overload(c) || breaker(c));
    const head = heads.length ? heads[0] : list.find(operator);
    if (!head || heads.length > 1) continue;
    const contacts = list.filter(
      (c) => c !== head && (isContact(c) || (operator(head) && operator(c))),
    );
    if (!contacts.length) continue;
    members.set(head.id, contacts);
    for (const c of contacts) {
      owner.set(c.id, head.id);
      warnings.delete(c.id);
    }
  }
  return { members, owner, warnings };
}
// The handle drops only when the solver trips this device, as in the 2D symbol; another fault on
// its terminals just pauses the simulation. The manual setting is kept, so a reset restores it.
export function breakerClosed(id, value, faults) {
  return Boolean(value) && !faults.some((f) => f.trip === id);
}
// A sight line between the plate and the open door keeps both inside faces visible.
// Fit the projected corners of the actual assemblies, including floor-mounted loads.
export function fitCabinet(camera, cabinet) {
  const direction = V(...(cabinet.direction ?? [0.62, 0.31, 1])).normalize(),
    right = V(0, 1, 0).cross(direction).normalize(),
    up = direction.clone().cross(right);
  const bounds = new T.Box3();
  const points = [];
  for (const root of cabinet.roots) {
    const { min, max } = new T.Box3().setFromObject(root);
    for (const x of [min.x, max.x])
      for (const y of [min.y, max.y])
        for (const z of [min.z, max.z]) {
          const p = V(x, y, z);
          const projected = V(p.dot(right), p.dot(up), p.dot(direction));
          points.push(projected);
          bounds.expandByPoint(projected);
        }
  }
  const mid = bounds.getCenter(V());
  const target = right
    .multiplyScalar(mid.x)
    .addScaledVector(up, mid.y)
    .addScaledVector(direction, mid.z);
  const tan = Math.tan((camera.fov * Math.PI) / 360) * 0.91;
  let distance = 0;
  for (const p of points)
    distance = Math.max(
      distance,
      p.z - mid.z + Math.max(Math.abs(p.x - mid.x) / camera.aspect, Math.abs(p.y - mid.y)) / tan,
    );
  camera.position.copy(target).addScaledVector(direction, distance);
  camera.lookAt(target);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  return { distance, target };
}
// The host outlives the bench. A listener written inside createBench would keep every closed bench
// (scene, textures) in memory, about 3 MB each time.
const noSelection = (e) => e.preventDefault();
export function createBench(host, options) {
  const { read, kind, manual, catalog } = options;
  const quality = options.quality ?? qualityFor(navigator);
  const high = quality === 'high';
  let renderer;
  try {
    renderer = new T.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, high ? 2 : 1));
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.74;
    renderer.shadowMap.enabled = high;
    renderer.shadowMap.type = T.PCFSoftShadowMap;
  } catch {
    renderer = new SVGRenderer();
    renderer.setQuality('low');
  }
  const surface = renderer.domElement,
    scene = new T.Scene(),
    camera = new T.PerspectiveCamera(38, 1, 0.05, 2000);
  const labels = document.createElement('div');
  labels.className = 'bench-labels';
  const status = document.createElement('output');
  status.className = 'bench-readout';
  host.replaceChildren(surface, labels, status);
  scene.background = new T.Color(0x101925);
  scene.add(new T.HemisphereLight(0xffffff, 0x6f7f88, 0.38));
  const sun = new T.DirectionalLight(0xfff4df, 2.1);
  sun.position.set(-8, 22, 13);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.02;
  scene.add(sun, sun.target);
  const environment = renderer.isWebGLRenderer ? studio(scene, renderer) : null;

  const controls = orbitControls(camera, surface);
  controls.maxPolarAngle = Math.PI * 0.48;
  controls.minDistance = 2;
  const captions = [];
  function caption(parent, point, text, terminal = false) {
    const label = document.createElement('span');
    label.textContent = text;
    labels.append(label);
    if (terminal) label.className = 'bench-port';
    captions.push({ parent, point, label, terminal });
    return label;
  }
  let traced = null,
    selected = null,
    pressed = null,
    down = null,
    lastTime = read().rt.time;
  const {
    parts,
    cabinet,
    wires,
    pickables,
    mats,
    material,
    physical,
    center,
    kit,
    wireSupply,
    wireMaterial,
  } = buildBenchScene(
    scene,
    { ...options, quality, building: document.body.dataset.subject === 'fundamentals' },
    renderer,
    sun,
    caption,
  );
  const ray = new T.Raycaster();
  function hit(e) {
    const r = surface.getBoundingClientRect();
    ray.setFromCamera(
      new T.Vector2(
        ((e.clientX - r.left) / r.width) * 2 - 1,
        1 - ((e.clientY - r.top) / r.height) * 2,
      ),
      camera,
    );
    return ray.intersectObjects(pickables, false)[0]?.object;
  }
  function release() {
    if (pressed) {
      const p = pressed;
      pressed = null;
      p.actuate(false);
    }
  }
  function select(p) {
    selected = p;
    draw();
    options.onSelect?.(p ? p.c : null);
  }
  function canAct() {
    const s = read();
    return s.running && !s.rt.faults.length;
  }
  surface.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || !e.isPrimary) return;
    const mesh = hit(e),
      p = mesh?.userData.part;
    down = { x: e.clientX, y: e.clientY, mesh };
    if (p) {
      select(p);
      if (p.momentary && canAct()) {
        pressed = p;
        p.actuate(true);
      }
    }
  });
  surface.addEventListener('pointerup', (e) => {
    if (!e.isPrimary) return;
    release();
    const mesh = down?.mesh,
      p = mesh?.userData.part;
    if (
      p?.input &&
      !p.momentary &&
      canAct() &&
      Math.hypot(e.clientX - down.x, e.clientY - down.y) < 6
    ) {
      const c = p.c,
        d = catalog[c.type],
        v = read().rt.manual[c.id] ?? c.initial ?? 0;
      const n = d.positions || d.reference?.info.positions?.split(',').length;
      if (p.multi) {
        if (mesh.userData.bit !== undefined) manual(c, Number(v) ^ (1 << mesh.userData.bit));
      } else p.actuate(n ? (Number(v) + 1) % n : !v);
    }
    down = null;
  });
  surface.addEventListener('pointercancel', release);
  // A long press on a phone would otherwise open the system menu instead of holding the button.
  surface.addEventListener('contextmenu', (e) => e.preventDefault());
  host.addEventListener('selectstart', noSelection);
  window.addEventListener('blur', release);
  function draw() {
    if (!host.clientWidth || !host.clientHeight) return;
    renderer.render(scene, camera);
    const width = host.clientWidth,
      height = host.clientHeight;
    const close = camera.position.distanceTo(controls.target) < fitDistance * 0.62;
    const placed = [];
    for (const { parent, point, label, terminal } of captions) {
      if (
        terminal &&
        !close &&
        parent !== selected?.g &&
        !traced?.ends.some((e) => e.part.g === parent)
      ) {
        label.hidden = true;
        continue;
      }
      const pos = parent.localToWorld(point.clone()).project(camera);
      label.hidden = pos.z > 1 || pos.z < 0 || Math.abs(pos.x) > 1 || Math.abs(pos.y) > 1;
      if (!label.hidden) {
        label.style.left = ((pos.x + 1) * width) / 2 + 'px';
        label.style.top = ((1 - pos.y) * height) / 2 + 'px';
        if (!terminal)
          placed.push({ label, x: ((pos.x + 1) * width) / 2, y: ((1 - pos.y) * height) / 2 });
      }
    }
    // Part names must not sit on top of each other: lift a label above any it would cover.
    placed.sort((a, b) => b.y - a.y);
    const boxes = [];
    for (const item of placed) {
      const w = item.label.offsetWidth + 4,
        h = item.label.offsetHeight + 2;
      let y = item.y;
      for (let guard = 0; guard < 12; guard++) {
        const hit = boxes.find(
          (b) => Math.abs(b.x - item.x) < (b.w + w) / 2 && y > b.y - b.h && y - h < b.y,
        );
        if (!hit) break;
        y = hit.y - hit.h;
      }
      if (y !== item.y) item.label.style.top = y + 'px';
      boxes.push({ x: item.x, y, w, h });
    }
    const { rt } = read();
    status.textContent = traced
      ? traced.description
      : !physical.length
        ? 'เพิ่มอุปกรณ์ในแผนผังเพื่อเริ่มจำลอง'
        : selected
          ? selected.tag + ' · ' + (rt.motorStates[selected.c.id] || selected.name)
          : parts.size + ' parts · ' + wires.length + ' wires';
  }
  let fitDistance = 20;
  function fit() {
    camera.aspect = Math.max(host.clientWidth, 1) / Math.max(host.clientHeight, 1);
    const view = cabinet
      ? fitCabinet(camera, cabinet)
      : fitParts(
          camera,
          [...parts.values()].map((p) => p.g),
        );
    const distance = view?.distance ?? 10;
    controls.target.copy(view?.target ?? center);
    if (!view) camera.position.copy(center).add(V(0, 6, 8));
    camera.far = Math.max(2000, distance * 12);
    camera.updateProjectionMatrix();
    controls.minDistance = Math.min(2, distance * 0.75);
    controls.maxDistance = distance * 4;
    fitDistance = distance;
    controls.update();
    draw();
  }
  function resize() {
    if (!host.clientWidth) return;
    camera.aspect = host.clientWidth / host.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(host.clientWidth, host.clientHeight);
    draw();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  controls.addEventListener('change', draw);
  resize();
  fit();
  const stateTypes = new Set([
    'photoSwitch',
    'timeSwitch',
    'pirSwitch',
    'energyMeter',
    'panelVoltmeter',
    'panelAmmeter',
    'voltSelector',
    'currentTransformer',
    'surgeProtector',
    'emergencyLamp',
    'dimmerSwitch',
    'consumerUnit6',
  ]);
  function update() {
    const { rt, running, paused } = read(),
      dt = Math.max(0, rt.time - lastTime);
    lastTime = rt.time;
    for (const p of parts.values()) {
      const id = p.c.id,
        on = !!rt.powered[id],
        frame = rt.frames[id] || 0,
        value = rt.manual[id] ?? p.c.initial ?? 0;
      updatePlantPart(p, rt, material);
      {
        const state =
          rt.motorStates[id] ||
          (stateTypes.has(p.c.type) ? rt.buildingStates?.[id] : '') ||
          (p.rotor ? (on ? 'กำลังหมุน' : 'หยุด') : '');
        const show = !!state && (running || paused);
        p.stateEl.hidden = !show;
        if (show && p.stateEl.textContent !== state) p.stateEl.textContent = state;
        p.label.title = show ? state : '';
      }
      if (p.rotor) {
        if (!running && !paused) p.rotor.rotation.x = 0;
        else if (on && !rt.faults.length)
          p.rotor.rotation.x +=
            dt *
            5 *
            ([2, 4].includes(frame) ? -1 : 1) *
            // High speed of a two-speed motor: half the poles, twice the speed.
            (frame > 2 && /motor(TwoSpeeds|Dahlander)/.test(kind(p.c)) ? 2 : 1);
      }
      if (p.spin && on && running && !rt.faults.length) p.spin.rotation.y += dt * 9;
      if (p.needle) p.needle.rotation.y = p.needleAngle(frame);
      if (p.dial) p.dial.rotation.y = p.dialZero - (Number(value) || 0) * p.dialStep;
      if (p.lens || p.lenses) {
        const dim = p.c.type === 'incandescentLamp' && frame === 1; // through a dimmer at DIM
        const lit = on && (kind(p.c) !== 'blinkLamp' || Math.floor(rt.time * 2) % 2 === 0);
        for (const lens of p.lenses || [p.lens])
          lens.material = material(lit ? (dim ? 0xc7ad5c : 0xffde65) : 0x9a9580);
        if (p.glow) p.glow.intensity = lit ? (dim ? 2 : 6) : 0;
      }
      if (p.breaker) p.handle.rotation.x = breakerClosed(id, value, rt.faults) ? -0.5 : 0.5;
      else if (p.handle && p.c.type === 'dimmerSwitch')
        p.handle.rotation.y = (Number(value) - 1) * Math.PI * 0.3; // OFF · DIM · FULL
      else if (p.handle) p.handle.rotation.y = value ? Math.PI * 0.3 : -Math.PI * 0.3;
      if (p.actuator && p.momentary)
        p.actuator.position.y = value ? (p.actuatorDown ?? 0.69) : (p.actuatorUp ?? 0.8);
      if (p.armature) p.armature.position.y = on ? (p.armatureOn ?? 0.86) : (p.armatureOff ?? 0.95);
      p.levers.forEach(
        (m) =>
          (m.rotation.x = (Number(value) & (1 << m.userData.bit) ? -1 : 1) * (p.leverTilt ?? 0.55)),
      );
      if (p.rocker) p.rocker.rotation.x = value ? -0.2 : 0.2;
      // Status shown on the model itself: pressed / tripped / swung parts and indicator LEDs.
      if (p.press) p.press.position.y = (p.pressBase ?? 0) + (value ? p.pressDown : p.pressUp);
      if (p.lever) p.lever.rotation.z = value ? -0.42 : 0;
      if (p.leds) {
        const plantState = rt.plant?.[id];
        const lit =
          p.ledMode === 'active'
            ? !!(plantState?.active ?? value)
            : p.ledMode === 'manual'
              ? !!value
              : p.ledMode === 'blink'
                ? on && Math.floor(rt.time * 2) % 2 === 0
                : on;
        for (const m of p.leds) m.material = material(lit ? p.ledOn : p.ledOff);
      }
      if (p.waves)
        p.waves.forEach((w, i) => {
          w.visible = on && running && !rt.faults.length && Math.floor(rt.time * 6 - i) % 3 !== 0;
        });
      if (p.pumpLeds) {
        const s = rt.plant?.[id];
        p.pumpLeds.forEach(
          (m, i) =>
            (m.material = material(s?.run && (s.lead === i || s.assist) ? 0x6dff5a : 0x234a33)),
        );
      }
      if (p.gauge)
        p.gauge.rotation.z =
          -0.64 + ((Math.min(120, Math.max(25, rt.plant?.[id]?.temp ?? 25)) - 25) / 95) * 1.28;
    }
    for (const line of wires) {
      const { w, mesh } = line;
      const net = rt.potentials[w.from] || [];
      // Insulation keeps its colour (a switched-live conductor is still brown when the switch is
      // off). While simulating, a conductor carrying a phase / DC+ glows; a phase-coloured
      // conductor with no voltage on it is dimmed, so a student sees the switch cut the supply.
      const sim = running || paused,
        energised = net.some((p) => !['N', 'DC-', 'PE', 'G'].includes(p)),
        insulation = wireColors[wireSupply.get(w.id)],
        phaseColoured = !['N', 'DC-', 'PE', 'G', undefined].includes(wireSupply.get(w.id));
      if (cabinet) mesh.renderOrder = line === traced ? 2 : 0;
      mesh.material = traced
        ? wireMaterial(line === traced ? 0xffb034 : 0x5d6970)
        : net.length > 1
          ? wireMaterial(0xff5a49)
          : wireMaterial(
              wireColors[net[0]] ?? insulation ?? idleWire,
              !sim ? 'normal' : energised ? 'live' : phaseColoured ? 'dead' : 'normal',
            );
    }
    draw();
  }
  function dispose() {
    release();
    observer.disconnect();
    controls.dispose();
    window.removeEventListener('blur', release);
    const geometries = new Set();
    scene.traverse((o) => {
      if (o.geometry) geometries.add(o.geometry);
    });
    geometries.forEach((g) => g.dispose());
    mats.forEach((m) => {
      m.map?.dispose();
      m.dispose();
    });
    kit.dispose();
    environment?.dispose();
    sun.shadow.dispose();
    renderer.dispose?.();
    renderer.forceContextLoss?.();
    host.replaceChildren();
  }
  return {
    update,
    fit,
    dispose,
    release,
    connections: wires,
    triangles: () => triangleCount(scene),
    view: () => ({
      eye: camera.position.clone(),
      target: controls.target.clone(),
      selected: selected?.c.id,
      traced: traced?.w.id,
    }),
    restore(view) {
      camera.position.copy(view.eye);
      controls.target.copy(view.target);
      selected = parts.get(view.selected);
      traced = wires.find((l) => l.w.id === view.traced);
      controls.update();
      update();
    },
    // Which moving or lit features each part has (used by the audit tests).
    features() {
      const keys = [
        'rotor',
        'spin',
        'needle',
        'dial',
        'lens',
        'lenses',
        'glow',
        'breaker',
        'handle',
        'actuator',
        'armature',
        'rocker',
        'slats',
        'paddle',
        'fan',
        'parcel',
        'light',
        'tower',
        'floatArm',
        'hoistHook',
        'press',
        'lever',
        'leds',
        'waves',
        'pumpLeds',
        'gauge',
      ];
      return [...parts.values()].map((p) => ({
        type: p.c.type,
        tag: p.tag,
        features: keys.filter((k) => p[k]).concat(p.levers.length ? ['levers'] : []),
      }));
    },
    trace(id) {
      traced = wires.find((line) => line.w.id === id);
      update();
    },
  };
}

export function triangleCount(scene) {
  let total = 0;
  scene.traverse((m) => {
    if (m.isMesh) total += (m.geometry.index ?? m.geometry.attributes.position).count / 3;
  });
  return total;
}

export function buildBenchScene(scene, options, renderer, sun, caption) {
  const {
    read,
    catalog,
    kind,
    interactive,
    coilTypes,
    portMap,
    wireRoute,
    refVariant,
    icon,
    terminalTag,
  } = options;
  const kit = createKit(options.quality),
    high = kit.high,
    shadow = contactShadows(kit);
  const building = options.building;
  // Panel: the control cabinet of Motor Control. Wall: the room of Fundamentals Electrical.
  const wall = options.layout === 'wall' && building,
    panel = wall || (options.layout === 'panel' && !building);
  const parts = new Map(),
    ports = new Map(),
    wires = [],
    pickables = [];
  const mats = new Map(),
    geos = new Map();
  // Physically based materials: metals (terminals, steel, brass) reflect the room, plastics are satin,
  // and the lit-lamp colours glow on their own.
  const metals = new Set([
      0xa4b3bc, 0xa9b5bc, 0xb89b60, 0xbb9a62, 0xc7a744, 0xc1cbd0, 0xb89958, 0xd4d9dc, 0x9aa4aa,
    ]),
    glowing = new Set([0xffde65, 0xffdb70, 0xff6a3d, 0x7dff9a]);
  function material(color) {
    if (!mats.has(color)) {
      if (renderer.isWebGLRenderer) {
        if (metals.has(color))
          return kit.paint(
            [0xbb9a62, 0xb89b60, 0xb89958, 0xc7a744].includes(color)
              ? brass
              : color === 0xd4d9dc
                ? chrome
                : steel,
          );
        if (!glowing.has(color)) return kit.paint(color);
      }
      const m = renderer.isWebGLRenderer
        ? new T.MeshStandardMaterial({
            color,
            emissive: color,
            emissiveIntensity: 1.15,
            roughness: 0.23,
          })
        : new T.MeshPhongMaterial({ color, shininess: 48 });
      mats.set(color, m);
    }
    return mats.get(color);
  }
  function wireMaterial(color, state = 'normal') {
    if (!renderer.isWebGLRenderer) return material(color);
    if (state !== 'normal' && color !== wireColors.PE) {
      const key = 'wire:' + color + ':' + state;
      if (!mats.has(key)) {
        const base = new T.Color(color);
        mats.set(
          key,
          new T.MeshStandardMaterial(
            state === 'live'
              ? { color: base, emissive: base, emissiveIntensity: 0.75, roughness: 0.35 }
              : { color: base.clone().lerp(new T.Color(0x4a5257), 0.65), roughness: 0.6 },
          ),
        );
      }
      return mats.get(key);
    }
    if (color !== wireColors.PE) return kit.paint(color, false, 'pu');
    if (!mats.has('earth')) {
      const map = new T.DataTexture(new Uint8Array([22, 132, 61, 255, 255, 227, 75, 255]), 1, 2);
      map.colorSpace = T.SRGBColorSpace;
      map.wrapT = T.RepeatWrapping;
      map.repeat.y = 2;
      map.needsUpdate = true;
      mats.set('earth', new T.MeshStandardMaterial({ map, roughness: 0.29 }));
    }
    return mats.get('earth');
  }
  function shape(parent, geometry, color, x, y, z) {
    const mesh = new T.Mesh(geometry, material(color));
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }
  function geometry(key, create) {
    if (!geos.has(key)) geos.set(key, create());
    return geos.get(key);
  }
  // Moulded parts have softened edges; very thin parts (slots, plates) stay square.
  function roundedBox(w, h, d) {
    const r = Math.min(0.05, Math.min(w, h, d) * 0.18),
      sw = w / 2 - r,
      sd = d / 2 - r;
    const outline = new T.Shape();
    outline.moveTo(-sw, -sd);
    outline.lineTo(sw, -sd);
    outline.lineTo(sw, sd);
    outline.lineTo(-sw, sd);
    outline.lineTo(-sw, -sd);
    const solid = new T.ExtrudeGeometry(outline, {
      depth: Math.max(0.001, h - 2 * r),
      bevelEnabled: true,
      bevelThickness: r,
      bevelSize: r,
      bevelSegments: 2,
      curveSegments: 1,
    });
    solid.rotateX(-Math.PI / 2);
    solid.translate(0, -(h - 2 * r) / 2, 0);
    solid.computeVertexNormals();
    return solid;
  }
  function box(g, x, y, z, w, h, d, color) {
    if (Math.min(w, h, d) < 0.09) {
      const m = shape(
        g,
        geometry('box', () => new T.BoxGeometry()),
        color,
        x,
        y,
        z,
      );
      m.scale.set(w, h, d);
      return m;
    }
    const key = ['rbox', w, h, d].map((v) => (typeof v === 'number' ? v.toFixed(3) : v)).join(':');
    return shape(
      g,
      geometry(key, () => roundedBox(w, h, d)),
      color,
      x,
      y,
      z,
    );
  }
  function cyl(g, x, y, z, r, h, color, side = false) {
    const segments = r < 0.16 ? (high ? 16 : 8) : high ? 32 : 12;
    const m = shape(
      g,
      geometry('cyl' + segments, () => new T.CylinderGeometry(1, 1, 1, segments)),
      color,
      x,
      y,
      z,
    );
    m.scale.set(r, h, r);
    if (side) m.rotation.z = Math.PI / 2;
    return m;
  }
  // Engraved legend plate: white text on black, lying on a top face.
  function legend(parent, text, x, y, z, w, d, bg = '#1d2327', fg = '#f2f2ee') {
    if (typeof document === 'undefined') {
      const face = shape(
        parent,
        geometry('plane', () => new T.PlaneGeometry().rotateX(-Math.PI / 2)),
        0xeeeeee,
        x,
        y,
        z,
      );
      face.scale.set(w, 1, d);
      return face;
    }
    if (!document.createElement('canvas').getContext) return null;
    const key = ['plate', text, bg, fg, w.toFixed(2), d.toFixed(2)].join(':');
    if (!mats.has(key)) {
      const canvas = document.createElement('canvas'),
        ratio = w / d;
      canvas.width = 256;
      canvas.height = Math.max(32, Math.round(256 / ratio));
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = fg;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      let size = canvas.height * 0.62;
      ctx.font = `700 ${size}px Inter, 'IBM Plex Sans Thai', sans-serif`;
      while (ctx.measureText(text).width > canvas.width * 0.88 && size > 8) {
        size -= 2;
        ctx.font = `700 ${size}px Inter, 'IBM Plex Sans Thai', sans-serif`;
      }
      ctx.fillText(text, canvas.width / 2, canvas.height / 2 + 1);
      const texture = new T.CanvasTexture(canvas);
      texture.colorSpace = T.SRGBColorSpace;
      texture.anisotropy = 4;
      mats.set(
        key,
        renderer.isWebGLRenderer
          ? new T.MeshStandardMaterial({ map: texture, roughness: 0.6 })
          : new T.MeshBasicMaterial({ map: texture }),
      );
    }
    const mesh = new T.Mesh(
      geometry('plane', () => new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2)),
      mats.get(key),
    );
    mesh.scale.set(w, 1, d);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }
  const doc = read().doc;
  const diagramPorts = portMap(),
    terminalNames = new Map();
  const physical = doc.components.filter((c) => !['text', 'sim_text'].includes(c.type));
  const devices = physicalDevices(physical, catalog, kind, coilTypes);
  // Long empty stretches of wire in the drawing become short on the bench: gaps between parts
  // are capped, while the order of parts and the run of every wire stay as drawn.
  const anchorOf = (c) => {
    const contacts = devices.members.get(c.id);
    return contacts
      ? [c, ...contacts].reduce((best, m) =>
          (catalog[m.type].terminals?.length || 0) > (catalog[best.type].terminals?.length || 0)
            ? m
            : best,
        )
      : c;
  };
  const compact = (() => {
    const anchors = physical.filter((c) => !devices.owner.has(c.id)).map(anchorOf);
    const axis = (key) => {
      const spans = anchors
        .map((c) => [c[key] - 50, c[key] + 50])
        .sort((a, b) => a[0] - b[0])
        .reduce((all, s) => {
          const last = all[all.length - 1];
          if (last && s[0] <= last[1]) last[1] = Math.max(last[1], s[1]);
          else all.push([...s]);
          return all;
        }, []);
      const maxGap = 70;
      return (v) => {
        let out = v,
          removed = 0;
        for (let i = 1; i < spans.length; i++) {
          const from = spans[i - 1][1],
            to = spans[i][0],
            gap = to - from;
          if (gap <= maxGap) continue;
          if (v >= to) removed += gap - maxGap;
          else if (v > from) removed += ((v - from) / gap) * (gap - maxGap);
        }
        out = v - removed;
        return out / 38;
      };
    };
    return { x: axis('x'), z: axis('y') };
  })();
  const legacy = {
    coil: ['A1', 'A2'],
    no: ['13', '14'],
    nc: ['21', '22'],
    buttonNO: ['13', '14'],
    buttonNC: ['21', '22'],
    limit: ['13', '14'],
    limitNC: ['21', '22'],
    switch: ['13', '14'],
    switchNC: ['21', '22'],
    relayChangeover: ['11', '12', '14'],
  };
  const tagOf = (comp, i) => {
    if (legacy[comp.type] && (devices.members.has(comp.id) || devices.owner.has(comp.id)))
      return legacy[comp.type][i];
    if (terminalTag) return terminalTag(comp, i);
    const d = catalog[comp.type];
    return (
      d.reference?.nodes?.find((n) => Number(n.id) === refVariant(comp))?.nodes?.[i]?.tag ||
      d.nodeLabels?.[i] ||
      String(i + 1)
    );
  };
  const topRay = new T.Raycaster();
  function addTerminal(g, model, p, comp, i, x, z, label, red = false) {
    model.updateWorldMatrix(true, true);
    topRay.set(g.localToWorld(V(x, 10, z)), V(0, -1, 0));
    const top = topRay.intersectObject(model, true)[0];
    const h = Math.max(0.26, g.worldToLocal(top.point.clone()).y + 0.12);
    box(g, x, h - 0.16, z, 0.36, 0.16, 0.36, red ? 0xc44839 : dark);
    cyl(g, x, h - 0.045, z, 0.135, 0.12, 0xbb9a62);
    cyl(g, x, h + 0.02, z, 0.091, 0.025, metal);
    box(g, x, h + 0.034, z, 0.15, 0.009, 0.024, dark).rotation.y = 0.52;
    if (high) box(g, x, h + 0.034, z, 0.024, 0.009, 0.1, dark).rotation.y = 0.52;
    const key = comp.id + ':' + i;
    ports.set(key, g.localToWorld(V(x, h + 0.035, z)));
    p.numbers ??= new Set();
    if (p.numbers.has(label) && /^\d\d$/.test(label)) {
      while (p.numbers.has(label)) label = String(Number(label) + 10);
    }
    p.numbers.add(label);
    terminalNames.set(key, { part: p, label, name: p.tag + ' [' + label + ']' });
    caption?.(g, V(x, h + 0.23, z), label, true);
  }
  // One contactor / relay body carrying the coil and every contact drawn with its tag.
  // Odd terminal numbers (line side) face the back row, even numbers (load side) the front,
  // like a DIN-rail contactor: A1 1 3 5 13 21 … over A2 2 4 6 14 22 …
  function buildAssembly(c, p, g, model, contacts) {
    const timer = ['ton', 'toff', 'tontoff', 'pulse', 'flasher'].includes(kind(c));
    const order = (comp) =>
      comp === c ? 0 : catalog[comp.type].terminals.length > 2 ? 1 : kind(comp) === 'nc' ? 3 : 2;
    const columns = [];
    const main = (comp) => /contactor|^contact[234]$/i.test(comp.type);
    const power = contacts.some(main);
    let poles = 0,
      no = 0,
      nc = 0;
    const excess = (comp, i) => {
      if (comp === c) return false;
      if (main(comp)) return ++poles > 3;
      if (power) return ++no > 1;
      if (catalog[comp.type].terminals.length === 3) {
        // A changeover consumes one of each function on the socket.
        no++;
        nc++;
        return no > 2 || nc > 2;
      }
      const ncContact =
        (/NC/i.test(comp.type) && (!/NONC/.test(comp.type) || i === 0)) ||
        comp.type === 'nc' ||
        (comp.type === 'contactMixed' && i === 0);
      return ncContact ? ++nc > 2 : ++no > 2;
    };
    for (const comp of [c, ...contacts].sort((a, b) => order(a) - order(b))) {
      const count = catalog[comp.type].terminals?.length || 0;
      for (let i = 0; i < count; i += 2) {
        const pair = [i, i + 1]
          .filter((j) => j < count)
          .map((j) => ({ comp, i: j, label: tagOf(comp, j) }));
        // Keep the line-side (odd / A1) terminal in the back row.
        if (/^\d+$/.test(pair[0].label) && Number(pair[0].label) % 2 === 0) pair.reverse();
        const aux = i && count === 3 ? columns.at(-1).aux : excess(comp, i);
        columns.push({ pair, aux });
      }
    }
    const pitch = 0.52,
      width = Math.max(1.5, columns.length * pitch + 0.36),
      depth = 1.9,
      row = 0.72;
    p.assemblyWidth = width;
    // Moulded body with a captive indicator.

    box(model, 0, 0.42, 0, width, 0.66, depth, timer ? 0x9aa6ad : 0xd9dcda);
    box(model, 0, 0.84, 0, width - 0.36, 0.3, depth - 0.72, timer ? 0x55606a : 0x60686d);
    box(model, 0, 1.0, -0.02, 0.62, 0.04, 0.36, 0x1d2327); // flag window
    p.armature = box(model, 0, 1.06, -0.02, 0.4, 0.1, 0.22, 0xe7c23a);
    legend(model, p.tag, 0, 0.995, 0.28, Math.min(width - 0.6, 0.9), 0.2, '#f2f2ee', '#1d2327');
    p.armatureOn = 0.99;
    p.armatureOff = 1.06;
    if (timer) {
      cyl(model, width / 2 - 0.42, 1.04, 0, 0.17, 0.1, 0xd9dcdc);
      box(model, width / 2 - 0.42, 1.1, -0.07, 0.04, 0.02, 0.16, dark);
    }
    columns.sort((a, b) => Number(a.aux) - Number(b.aux));
    columns.forEach(({ pair, aux }, n) => {
      const x = (n - (columns.length - 1) / 2) * pitch;
      if (aux) {
        box(model, x, 1.02, 0, 0.5, 0.56, depth, 0x455866).name = 'auxiliary';
        box(model, x, 1.32, 0, 0.42, 0.05, 0.85, 0xe6e5da);
        box(model, x, 1.38, 0, 0.26, 0.1, 0.15, enamel);
      }
      pair.forEach(({ comp, i, label }, r) =>
        addTerminal(g, model, p, comp, i, x, r ? row : -row, label),
      );
    });
    return 1.2;
  }
  const homeTypes = new Set([
    'oneWaySwitch',
    'twoWaySwitch',
    'intermediateSwitch',
    'twoGangSwitch',
    'dimmerSwitch',
    'incandescentLamp',
    'consumerUnit',
    'consumerUnit6',
    'photoSwitch',
  ]);
  const wallWhite = 0xf3f2ec,
    wallShade = 0xe2e1da,
    backBox = 0x3e474d;
  function wallPlate(model, w = 1.36, d = 1.36) {
    box(model, 0, 0.12, 0, w - 0.16, 0.24, d - 0.16, backBox); // flush box in the wall
    box(model, 0, 0.31, 0, w, 0.12, d, wallWhite); // cover plate
  }
  function rocker(model, x, w, d) {
    const pivot = new T.Group();
    pivot.position.set(x, 0.4, 0);
    model.add(pivot);
    box(pivot, 0, 0.04, 0, w, 0.11, d, wallShade);
    box(pivot, 0, 0.1, -d * 0.28, w * 0.7, 0.012, 0.05, 0xc9c8c0); // "on" mark ridge
    return pivot;
  }
  function buildHomePart(c, model, p) {
    const t = c.type;
    if (/Switch$/.test(t) && t !== 'photoSwitch') {
      wallPlate(model, t === 'twoGangSwitch' ? 1.7 : 1.56, 2.02);
      if (t === 'twoGangSwitch') {
        for (let i = 0; i < 2; i++) {
          const r = rocker(model, (i - 0.5) * 0.62, 0.54, 0.86);
          r.userData.bit = i;
          r.children.forEach((m) => (m.userData.bit = i));
          p.levers.push(r);
        }
        p.leverTilt = 0.16;
      } else if (t === 'dimmerSwitch') {
        cyl(model, 0, 0.42, 0, 0.36, 0.1, wallShade);
        p.handle = cyl(model, 0, 0.53, 0, 0.27, 0.16, 0xfafaf6);
        box(p.handle, 0, 0.6, -0.55, 0.12, 0.3, 0.35, 0x7d8a90);
      } else {
        p.rocker = rocker(model, 0, 0.74, 0.9);
        if (t === 'intermediateSwitch') box(model, 0, 0.375, 0.58, 0.32, 0.01, 0.06, 0x7d8a90);
        if (t === 'twoWaySwitch') box(model, 0, 0.375, 0.58, 0.2, 0.01, 0.06, 0x7d8a90);
      }
      return;
    }
    if (t === 'photoSwitch') {
      box(model, 0, 0.32, 0, 1.2, 0.64, 1.0, wallWhite);
      const dome = shape(
        model,
        geometry(
          'photo-dome',
          () =>
            new T.SphereGeometry(
              0.3,
              high ? 24 : 12,
              high ? 12 : 6,
              0,
              Math.PI * 2,
              0,
              Math.PI / 2,
            ),
        ),
        0x2c3a44,
        0,
        0.64,
        0,
      );
      dome.scale.y = 0.8;
      // Output LED: on while it is night and the lamp output is switched on.
      p.leds = [cyl(model, 0.42, 0.66, 0.36, 0.06, 0.04, 0x5a4a1e)];
      p.ledMode = 'powered';
      p.ledOn = 0xffd23a;
      p.ledOff = 0x5a4a1e;
      return;
    }
    if (t === 'incandescentLamp') {
      // Ceiling rose with a lamp holder and a clear bulb that glows when powered.
      cyl(model, 0, 0.08, 0, 0.62, 0.16, wallWhite);
      cyl(model, 0, 0.32, 0, 0.24, 0.36, wallWhite);
      cyl(model, 0, 0.55, 0, 0.17, 0.14, 0xb89b60);
      p.lens = shape(
        model,
        geometry('bulb-glass', () => new T.SphereGeometry(0.42, high ? 32 : 12, high ? 20 : 8)),
        0x9a9580,
        0,
        0.98,
        0,
      );
      p.lens.scale.set(1, 1.08, 1);
      if (renderer.isWebGLRenderer) {
        p.glow = new T.PointLight(0xffc75a, 0, 5, 2);
        p.glow.position.set(0, 1.1, 0);
        model.add(p.glow);
      }
      return;
    }
    if (t === 'consumerUnit' || t === 'consumerUnit6') {
      // Consumer unit: white enclosure spanning its terminals, DIN row of breakers with toggles.
      const six = t === 'consumerUnit6',
        pts = catalog[t].terminals.map(([x, z]) => [x / 38, z / 38]),
        x0 = Math.min(...pts.map((q) => q[0])) - 0.35,
        x1 = Math.max(...pts.map((q) => q[0])) + 0.35,
        z0 = Math.min(...pts.map((q) => q[1])) - 0.35,
        z1 = Math.max(...pts.map((q) => q[1])) + 0.35,
        cx = (x0 + x1) / 2,
        cz = (z0 + z1) / 2;
      box(model, cx, 0.22, cz, x1 - x0, 0.44, z1 - z0, wallWhite);
      const count = six ? 7 : 1,
        rowW = Math.min(x1 - x0 - 0.6, count * 0.5 + 0.3);
      box(model, cx, 0.47, cz, rowW + 0.2, 0.05, 1.0, 0x5b646a);
      for (let i = 0; i < count; i++) {
        const main = i === 0,
          x = count === 1 ? cx : cx - rowW / 2 + 0.3 + i * 0.5 + (main ? 0 : 0.08),
          mw = main ? 0.56 : 0.42;
        box(model, x, 0.66, cz, mw, 0.34, 0.8, 0xfbfbf7);
        const lever = box(
          model,
          x,
          0.88,
          cz,
          main ? 0.36 : 0.18,
          0.15,
          0.24,
          main ? 0x2a6fb0 : 0x2c3338,
        );
        if (six) {
          lever.userData.bit = (i + 6) % 7;
          p.levers.push(lever);
        } else {
          p.handle = lever;
          p.breaker = true;
        }
      }
      p.leverTilt = 0.45;
      return;
    }
  }
  // Supply symbols keep their solver keys but have no individual enclosure in Panel.
  const incoming = new Map();
  for (const c of physical) {
    if (devices.owner.has(c.id)) continue;
    if (
      panel &&
      /^(sim_)?(source(L1L2L3N?|L[123]?|N|PE|Gnd|Plus|Negative)|battery|earth)$/.test(c.type)
    ) {
      catalog[c.type].terminals.forEach((_, i) => {
        const raw = tagOf(c, i);
        const label = /Gnd|earth/.test(c.type)
          ? 'PE'
          : raw === '+'
            ? 'DC+'
            : raw === '-' || raw === '−'
              ? 'DC-'
              : raw;
        incoming.set(c.id + ':' + i, { c, i, label });
      });
      continue;
    }
    const attached = devices.members.get(c.id) ?? [];
    const contacts =
      attached.length && (coilTypes.has(c.type) || catalog[c.type].reference?.info.type === 'coil')
        ? attached
        : null;
    const d = catalog[c.type],
      k = kind(c),
      g = new T.Group();
    const isMotor = d.group === 'Motors' || ['motor', 'motor3', 'motorSCL4'].includes(k);
    const lamp = /lamp|fluorescentTube/i.test(k + ' ' + c.type);
    const coil = coilTypes.has(c.type) || d.group === 'Contactors';
    const momentary =
      d.reference?.info.type === 'button' ||
      ['buttonNO', 'buttonNC', 'buttonMixed', 'buttonChangeover', 'buttonCrossover'].includes(
        c.type,
      );
    const input = interactive.has(c.type);
    const source =
      d.group === 'Sources' || ['source', 'earth', 'battery', 'generator'].includes(d.shape);
    const junction = d.shape === 'junction' || c.type === 'wireJunction';
    const multi = c.type === 'consumerUnit6' ? 7 : c.type === 'twoGangSwitch' ? 2 : 0;
    // House wiring parts look like what is fitted in a home, not like panel control devices.
    const home = homeTypes.has(c.type);
    const p = {
      c,
      g,
      isMotor,
      lamp,
      coil,
      input,
      momentary,
      multi,
      levers: [],
      tag: c.tag || d.name,
      warning: devices.warnings.has(c.id),
      actuate(value) {
        const poles = attached.filter(operator);
        if (poles.length && options.manualGroup) return options.manualGroup(c, poles, value);
        options.manual(c, value);
        for (const pole of poles) options.manual(pole, value);
      },
    };
    parts.set(c.id, p);
    scene.add(g);
    // An assembled contactor sits where its main (most-terminal) part is drawn, so the heavy
    // power wiring stays short and only the thin control wires travel to it.
    const anchor = anchorOf(c);
    if (!panel) g.position.set(compact.x(anchor.x), 0, compact.z(anchor.y));
    g.rotation.y = contacts || panel ? 0 : (-(c.rotation || 0) * Math.PI) / 180;
    const terminals = d.terminals || [],
      width = Math.max(
        isMotor ? 3.15 : junction ? 0.58 : 1.65,
        Math.ceil(terminals.length / 2) * 0.38,
        multi * 0.38,
      );
    const depth = isMotor ? 2 : 1.55;
    const model = new T.Group();
    g.add(model);
    p.model = model;
    const battery = /battery/i.test(c.type);
    const dcMotor = /motordc/i.test(c.type);
    const terminalLabels =
      d.reference?.nodes?.find((n) => Number(n.id) === refVariant(c))?.nodes?.map((n) => n.tag) ||
      d.nodeLabels ||
      [];
    const name = contacts
      ? {
          ton: 'Timer relay',
          toff: 'Timer relay',
          tontoff: 'Timer relay',
          counter: 'Counter relay',
        }[k] || 'Contactor'
      : battery
        ? 'Battery'
        : dcMotor
          ? 'DC motor'
          : d.refName === 'switchCrossover'
            ? 'Crossover switch'
            : d.englishName || d.name;
    p.name = name;
    const rollerVariant = c.variant >= 0 ? c.variant : (d.variant ?? refVariant(c));
    const fieldTypes = {
      level: 'levelSensor',
      pressure: 'pressureSensor',
      temperature: 'thermalSensor',
      flow: 'flowSensor',
      levelNC: 'levelSensor',
      pressureNC: 'pressureSensor',
      temperatureNC: 'thermalSensor',
      flowNC: 'flowSensor',
      sim_coilSolenoid: 'inletValve',
      solenoid: 'inletValve',
    };
    const fieldType =
      (/^sim_roller/.test(c.type) &&
        [null, null, 'pressureSensor', 'levelSensor', 'flowSensor', 'thermalSensor'][
          rollerVariant
        ]) ||
      fieldTypes[c.type] ||
      c.type;
    const fieldHeight = contacts
      ? 0
      : buildPlantPart(fieldType, model, { box, cyl, shape, geometry, material, high }, p);
    const partHeight = contacts
      ? buildAssembly(c, p, g, model, contacts)
      : fieldHeight ||
        buildElectricalPart(
          c,
          d,
          model,
          {
            box,
            cyl,
            group: () => new T.Group(),
            ring: (parent, y, r, color) =>
              shape(
                parent,
                new T.TorusGeometry(r, 0.03, high ? 6 : 4, high ? 40 : 16).rotateX(Math.PI / 2),
                color,
                0,
                y,
                0,
              ),
          },
          p,
        );
    const tall = partHeight || (isMotor ? 1.95 : 1.3);
    if (!partHeight && !home)
      box(model, 0, 0.09, 0, width, 0.18, depth + 0.34, junction ? metal : dark);
    if (!partHeight) {
      if (isMotor) {
        box(model, -0.15, 0.27, 0, 1.85, 0.32, 1.2, enamel);
        cyl(model, -0.23, 0.82, 0, 0.58, 1.8, enamel, true);
        for (const x of [-1.05, 0.57]) cyl(model, x, 0.82, 0, 0.65, 0.085, enamel, true);
        const fins = high ? 24 : 16;
        for (let i = 0; i < fins; i++) {
          const a = (i * 2 * Math.PI) / fins;
          box(
            model,
            -0.24,
            0.82 + 0.607 * Math.cos(a),
            0.607 * Math.sin(a),
            1.56,
            0.118,
            0.039,
            enamel,
          ).rotation.x = a;
        }
        box(model, -0.25, 1.43, 0, 0.73, 0.32, 0.68, enamel);
        cyl(model, 0.82, 0.82, 0, 0.18, 0.67, metal, true);
        const wheel = new T.Group();
        model.add(wheel);
        wheel.position.set(1.07, 0.82, 0);
        p.rotor = wheel;
        cyl(wheel, 0, 0, 0, 0.25, 0.48, metal, true);
        box(wheel, 0.25, 0.13, 0, 0.045, 0.21, 0.085, 0xeebc4c);
        if (dcMotor) {
          model.scale.set(0.77, 0.86, 0.83);
          box(model, -0.65, 1.51, 0, 0.32, 0.08, 0.42, 0x25333c);
        }
      } else if (battery) {
        box(model, 0, 0.5, 0, 1.52, 0.8, 1.28, 0x334854);
        box(model, 0, 0.94, 0, 1.59, 0.12, 1.34, 0x202d34);
        box(model, 0, 1.04, 0, 0.72, 0.09, 0.2, metal);
      } else if (/Protection$/.test(d.group) || /breaker|fuse/i.test(k)) {
        box(model, 0, 0.53, 0, width - 0.12, 0.87, 1.32, 0xd5d8d4);
        box(model, 0, 1.0, 0.06, 0.88, 0.07, 0.91, 0x57616a);
        p.handle = box(model, 0, 1.14, 0, 0.62, 0.23, 0.27, 0x293a40);
        p.breaker = true;
      } else if (home) {
        buildHomePart(c, model, p);
      } else if (input && !multi) {
        // Single-hole control station (with a gasket): grey case, darker lid, chrome bezel.
        const stop = momentary && /NC|stop/i.test(c.type + ' ' + p.tag);
        box(model, 0, 0.36, 0, 1.3, 0.56, 1.34, 0x8d969b);
        box(model, 0, 0.67, 0, 1.36, 0.07, 1.4, 0x5b646a);
        shape(
          model,
          geometry('bezel', () =>
            new T.TorusGeometry(0.4, 0.06, high ? 8 : 4, high ? 32 : 16).rotateX(Math.PI / 2),
          ),
          0xd4d9dc,
          0,
          0.73,
          -0.08,
        );
        if (momentary) {
          const cap = new T.Group();
          model.add(cap);
          cap.position.set(0, 0.8, -0.08);
          const color = stop ? 0xc8302a : 0x1f9a5c;
          cyl(cap, 0, 0, 0, 0.33, 0.16, color);
          const dome = shape(
            cap,
            geometry(
              'cap-dome',
              () =>
                new T.SphereGeometry(
                  0.33,
                  high ? 28 : 12,
                  high ? 10 : 5,
                  0,
                  Math.PI * 2,
                  0,
                  Math.PI / 2,
                ),
            ),
            color,
            0,
            0.08,
            0,
          );
          dome.scale.y = 0.28;
          p.actuator = cap;
          p.actuatorUp = 0.8;
          p.actuatorDown = 0.72;
        } else {
          cyl(model, 0, 0.78, -0.08, 0.32, 0.12, 0x23292d);
          p.handle = box(model, 0, 0.9, -0.08, 0.15, 0.14, 0.58, 0x23292d);
        }
        legend(model, p.tag, 0, 0.705, 0.5, 0.78, 0.22);
      } else if (input) {
        box(model, 0, 0.36, 0, width - 0.18, 0.55, 1.21, 0xc8cdd0);
        if (multi) {
          for (let i = 0; i < multi; i++) {
            const lever = box(model, (i - (multi - 1) / 2) * 0.36, 0.72, 0, 0.26, 0.27, 0.43, dark);
            lever.userData.bit = c.type === 'consumerUnit6' ? (i + 6) % 7 : i;
            p.levers.push(lever);
          }
        } else {
          cyl(model, 0, 0.67, 0, 0.48, 0.11, metal);
          p.actuator = cyl(
            model,
            0,
            0.8,
            0,
            0.385,
            0.25,
            momentary ? (/NC|stop/i.test(c.type + ' ' + p.tag) ? 0xc54437 : 0x26966b) : dark,
          );
          if (!momentary) p.handle = box(model, 0, 0.98, 0, 0.16, 0.16, 0.65, 0x778b94);
        }
      } else if (lamp) {
        box(model, 0, 0.36, 0, 1.3, 0.56, 1.34, 0x8d969b);
        box(model, 0, 0.67, 0, 1.36, 0.07, 1.4, 0x5b646a);
        shape(
          model,
          geometry('bezel', () =>
            new T.TorusGeometry(0.4, 0.06, high ? 8 : 4, high ? 32 : 16).rotateX(Math.PI / 2),
          ),
          0xd4d9dc,
          0,
          0.73,
          -0.08,
        );
        p.lens = shape(
          model,
          geometry(
            'lens',
            () =>
              new T.SphereGeometry(
                0.36,
                high ? 28 : 12,
                high ? 14 : 6,
                0,
                Math.PI * 2,
                0,
                Math.PI / 2,
              ),
          ),
          0x9a9580,
          0,
          0.7,
          -0.08,
        );
        p.lens.scale.y = 0.7;
        if (renderer.isWebGLRenderer) {
          p.glow = new T.PointLight(0xffc75a, 0, 4, 2);
          p.glow.position.set(0, 1.2, -0.08);
          model.add(p.glow);
        }
        legend(model, p.tag, 0, 0.705, 0.5, 0.78, 0.22);
      } else if (junction) {
        cyl(model, 0, 0.22, 0, 0.22, 0.23, metal);
      } else {
        box(model, 0, 0.46, 0, width - 0.14, 0.76, 1.2, source ? 0x405569 : 0xbfc8c9);
        if (/powerSupply/i.test(c.type)) {
          // "DC OK" LED on the front of the supply
          p.leds = [cyl(model, width / 2 - 0.35, 0.86, 0.42, 0.07, 0.05, 0x234a33)];
          p.ledMode = 'powered';
          p.ledOn = 0x6dff5a;
          p.ledOff = 0x234a33;
        }
        if (coil) {
          box(model, 0, 0.86, 0, 0.83, 0.07, 0.74, dark);
          p.armature = box(model, 0, 0.95, 0, 0.54, 0.18, 0.44, 0x537d91);
        } else
          for (let i = -2; i <= 2; i++) box(model, i * 0.17, 0.856, 0, 0.05, 0.035, 0.65, dark);
      }
    }
    if (fieldHeight && terminals.length) {
      // Mount field terminals on a strip and bring a cable from the device to the strip.
      const rows = new Map();
      for (const [dx, dz] of terminals) {
        const z = dz / 38;
        if (!rows.has(z)) rows.set(z, []);
        rows.get(z).push(dx / 38);
      }
      for (const [rowZ, xs] of rows) {
        const first = Math.min(...xs),
          last = Math.max(...xs),
          mid = (first + last) / 2;
        box(model, mid, 0.095, rowZ, last - first + 0.45, 0.11, 0.39, metal);
        const cable = new T.CatmullRomCurve3([
          V(0, 0.28, 0),
          V(mid + 0.16, 0.14, rowZ * 0.45),
          V(mid, 0.16, rowZ),
        ]);
        shape(g, new T.TubeGeometry(cable, 12, 0.044, 7, false), dark, 0, 0, 0);
      }
    }
    if (!contacts && attached.length) {
      // A common backing plate carries the operator and its stacked contact blocks.
      const edge = Math.max(width / 2, ...terminals.map(([x]) => Math.abs(x / 38) + 0.22));
      box(model, 0, 0.09, 0, edge * 2, 0.18, 2.5, dark);
      let next = edge;
      for (const member of attached) {
        const count = catalog[member.type].terminals.length;
        for (let i = 0; i < count; i += 2) {
          const x = next + 0.25;
          next += 0.5;
          const stack = operator(c);
          box(model, x, 0.32, 0, 0.5, 0.58, 1.94, 0x435563).name = stack
            ? 'contact-stack'
            : 'auxiliary';
          box(model, x, 0.63, 0, 0.47, 0.08, 1.86, 0xd5dad7);
          box(model, x, 0.69, 0, 0.36, 0.06, 0.22, /NC/.test(member.type) ? 0xc54639 : 0x16846b);
          if (stack) {
            box(model, x / 2, 0.24, 0, x, 0.16, 0.42, dark);
            box(model, x, 0.37, 0, 0.51, 0.06, 1.95, metal);
          }
          for (let j = i; j < Math.min(count, i + 2); j++) {
            const label =
              overload(c) && count === 2
                ? String((/NC|^nc/.test(member.type) ? 95 : 97) + j)
                : tagOf(member, j);
            addTerminal(g, model, p, member, j, x, j === i ? -0.72 : 0.72, label);
          }
        }
      }
    }
    if (!contacts && terminals.length) {
      const pads = terminals.map(([dx, dz]) => {
        const x = dx / 38;
        const wall = home && /Switch$/.test(c.type) && c.type !== 'photoSwitch';
        const z = wall ? Math.sign(dz) * 0.77 : p.breaker && !home ? Math.sign(dz) * 0.94 : dz / 38;
        return [x, z];
      });
      if (p.breaker && !home) {
        // One continuous insulated case per pole, with shoulders clear of the toggle.
        for (const x of new Set(pads.map(([x]) => x)))
          box(model, x, 0.39, 0, 0.9, 0.78, 2.34, 0xd6d9d3);
      }
      // Where a catalogue footprint is wider than the case, extend the
      // moulded base to carry the entire terminal row, including its edges.
      model.updateWorldMatrix(true, true);
      const exposed = pads.some(([x, z]) => {
        topRay.set(g.localToWorld(V(x, 10, z)), V(0, -1, 0));
        return !topRay.intersectObject(model, true).length;
      });
      if (exposed) {
        const xs = pads.map(([x]) => x),
          zs = pads.map(([, z]) => z);
        const left = Math.min(-0.32, ...xs) - 0.23,
          right = Math.max(0.32, ...xs) + 0.23;
        const top = Math.min(-0.32, ...zs) - 0.23,
          bottom = Math.max(0.32, ...zs) + 0.23;
        const { x: sx, z: sz } = model.scale;
        box(
          model,
          (left + right) / (2 * sx),
          0.1,
          (top + bottom) / (2 * sz),
          (right - left) / sx,
          0.2,
          (bottom - top) / sz,
          home ? wallWhite : 0xa6b1b7,
        );
      }
      pads.forEach(([x, z], i) => {
        const label =
          terminalTag || attached.length
            ? tagOf(c, i)
            : terminalLabels[i] || d.nodeLabels?.[i] || String(i + 1);
        addTerminal(g, model, p, c, i, x, z, label, battery && label === '+');
      });
    }
    // Keep decorative geometry out of the terminal-height raycast.
    dressDevice(p, {
      box,
      cyl,
      legend,
      high,
      contacts,
      kind: k,
      assemblyWidth: p.assemblyWidth,
      width,
      building,
      shadow,
      terminals,
      fieldHeight,
    });
    if (caption) {
      p.label = caption(g, V(0, tall, 0), (p.warning ? '⚠\uFE0E ' : '') + p.tag + ' · ' + name);
      // Live reading or state (motor direction, meter value, sensor value) on a second line.
      p.stateEl = document.createElement('b');
      p.stateEl.className = 'bench-state';
      p.stateEl.hidden = true;
      p.label.append(p.stateEl);
      if (!partHeight && !isMotor && !battery && !lamp && !momentary && !junction) {
        const mark = document.createElement('i');
        mark.className = 'device-glyph';
        mark.innerHTML = icon(c.type);
        p.label.prepend(mark);
      }
    }
    g.traverse((o) => {
      if (o.isMesh) {
        o.userData.part = p;
        pickables.push(o);
      }
    });
  }
  let cabinet;
  if (panel) {
    const symbols = new Map(physical.map((c) => [c.id, c]));
    const entries = new Map();
    for (const p of parts.values()) {
      const bounds = new T.Box3();
      p.g.updateMatrixWorld();
      p.g.traverse((m) => {
        if (!m.isMesh || m.material.transparent) return;
        if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();
        bounds.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrixWorld));
      });
      // Keep the soft contact shadow inside its mounting footprint.
      for (const m of p.g.children)
        if (m.material?.transparent && m.geometry.type === 'PlaneGeometry') {
          m.scale.x = Math.min(m.scale.x, bounds.max.x - bounds.min.x + 0.16);
          m.scale.y = Math.min(m.scale.y, bounds.max.z - bounds.min.z + 0.12);
        }
      const { c } = p;
      entries.set(c.id, {
        ...c,
        tag: p.tag,
        width: 2 * Math.max(-bounds.min.x, bounds.max.x),
        height: 2 * Math.max(-bounds.min.z, bounds.max.z),
        load: p.isMotor || catalog[c.type].shape === 'applicationLoad',
        junction: catalog[c.type].shape === 'junction' || c.type === 'wireJunction',
        terminals: [],
      });
    }
    // Give repeated phase symbols their own clamps. Sharing a rail must
    // never join independent schematic nets or discard one of their wires.
    const strip = {
      c: { id: '@incoming', type: 'incomingStrip' },
      tag: 'Incoming',
      g: new T.Group(),
      model: new T.Group(),
    };
    if (incoming.size) {
      strip.g.add(strip.model);
      const order = ['L1', 'L2', 'L3', 'N', 'PE', 'DC+', 'DC-'];
      const ways = [...incoming.values()].sort(
        (a, b) => order.indexOf(a.label) - order.indexOf(b.label),
      );
      for (const [n, { c, i, label }] of ways.entries()) {
        const x = (n - (ways.length - 1) / 2) * 0.81;
        const color =
          { PE: 0x24855f, N: 0x1c6087, 'DC+': 0xb64238, 'DC-': 0x36434c }[label] ?? 0xd7dfe0;
        kit.box(strip.model, color, x, 0.26, 0, 0.78, 0.52, 1.2);
        legend(strip.g, label, x, 0.54, -0.28, 0.68, 0.33);
        addTerminal(strip.g, strip.model, strip, c, i, x, 0.26, label);
      }
      entries.set(strip.c.id, {
        ...strip.c,
        tag: strip.tag,
        width: ways.length * 0.81,
        height: 1.2,
        terminals: [],
      });
    }
    for (const [key, { part, label }] of terminalNames) {
      const [id, n] = key.split(':'),
        c = symbols.get(id),
        index = Number(n);
      const device = entries.get(part.c.id);
      const main = /contactor|^contact[234]$/i.test(c.type);
      if (main) device.main = true;
      const line = id === part.c.id && catalog[c.type].terminals[index][1] < 0;
      const pe =
        device.load &&
        index >= 2 &&
        index === catalog[c.type].terminals.length - 1 &&
        !catalog[c.type].reference?.nodes?.[0]?.nodes?.[index] &&
        !catalog[c.type].nodeLabels?.[index];
      device.terminals.push({ key, index, main, line, label: pe ? 'PE' : label });
    }
    cabinet = (wall ? wallLayout : panelLayout)([...entries.values()], doc.wires);
    const frame = new T.Group(),
      door = new T.Group();
    scene.add(frame, door);
    if (wall) drawWall(cabinet, frame, door, kit, legend);
    else drawCabinet(cabinet, frame, door, kit, legend);
    cabinet.roots = wall ? [frame] : [frame, door];
    if (incoming.size) {
      const pos = cabinet.positions.get(strip.c.id);
      strip.g.position.set(pos.x, pos.y, pos.z);
      strip.g.rotation.x = Math.PI / 2;
      scene.add(strip.g);
      cabinet.roots.push(strip.g);
      cabinet.incoming = strip;
    }
    for (const p of parts.values()) {
      const pos = cabinet.positions.get(p.c.id);
      p.g.position.set(pos.x, pos.y, pos.z);
      if (pos.zone !== 'outside')
        p.g.rotation.set(Math.PI / 2, pos.zone === 'door' ? Math.PI - doorAngle : 0, 0, 'YXZ');
      // Plates face +Z. The inside face of the open door faces +X.

      if (pos.zone !== 'outside')
        legend(p.g, p.tag, 0, 0.29, -entries.get(p.c.id).height / 2 - 0.1, 1.24, 0.32);
      cabinet.roots.push(p.g);
    }
    for (const [key, t] of terminalNames) t.part.g.localToWorld(ports.get(key));
  }
  // Conductor colour while idle: wires tied (through other wires) to a supply take its colour.
  const supplyOf = new Map(),
    wireSupply = new Map();
  {
    const parent = new Map(),
      find = (k) => {
        if (!parent.has(k)) parent.set(k, k);
        while (parent.get(k) !== k) k = parent.get(k);
        return k;
      };
    for (const w of doc.wires) parent.set(find(w.from), find(w.to));
    for (const c of physical) {
      const t = c.type.replace(/^sim_/, '');
      if (building) {
        catalog[c.type].nodeLabels?.forEach((label, i) => {
          const role = /^PE/.test(label)
            ? 'PE'
            : /^N/.test(label)
              ? 'N'
              : /^L/.test(label)
                ? 'L1'
                : null;
          if (role && !supplyOf.has(find(c.id + ':' + i))) supplyOf.set(find(c.id + ':' + i), role);
        });
      }
      const roles = /L1L2L3/.test(t)
        ? ['L1', 'L2', 'L3', 'N'].slice(0, catalog[c.type].terminals.length)
        : /sourceL[23]$/.test(t)
          ? [t.slice(-2)]
          : /sourceL1$|^sourceL$/.test(t)
            ? ['L1']
            : /sourceN$/.test(t)
              ? ['N']
              : /sourcePE$|sourceGnd$|^earth$|^earthRod$|^earthBar$/.test(t)
                ? ['PE']
                : /sourcePlus$/.test(t)
                  ? ['DC+']
                  : /sourceNegative$/.test(t)
                    ? ['DC-']
                    : /battery/i.test(t)
                      ? ['DC+', 'DC-']
                      : [];
      roles.forEach((role, i) => {
        const key = c.id + ':' + i;
        supplyOf.set(find(key), incoming.get(key)?.label ?? role);
      });
    }
    for (const w of doc.wires) wireSupply.set(w.id, supplyOf.get(find(w.from)));
  }

  // Plan view of each wire (x, z on the plate). Wires to an assembled contactor no longer follow
  // the schematic, because its contacts moved onto one body: they run square like panel wiring.
  const isMerged = (key) => {
    const id = key.split(':')[0];
    return devices.owner.has(id) || devices.members.has(id);
  };
  const plans = panel
    ? []
    : doc.wires.map((w) => {
        const a = ports.get(w.from),
          b = ports.get(w.to);
        if (!a || !b || a.distanceToSquared(b) < 0.00001) return null;
        if (isMerged(w.from) || isMerged(w.to))
          return [
            { x: a.x, z: a.z },
            { x: a.x, z: b.z },
            { x: b.x, z: b.z },
          ];
        return wireRoute(w, diagramPorts).map((p) => ({ x: compact.x(p.x), z: compact.z(p.y) }));
      });
  // Lanes: stretches of different wires on the same line are spread side by side,
  // the way separate conductors lie next to each other in a duct.
  const lanes = new Map();
  {
    const runs = new Map(),
      key3 = (v) => v.toFixed(3);
    plans.forEach((r, i) => {
      if (!r) return;
      for (let j = 0; j < r.length - 1; j++) {
        const a = r[j],
          b = r[j + 1];
        const vertical = Math.abs(a.x - b.x) < 1e-6,
          horizontal = Math.abs(a.z - b.z) < 1e-6;
        if (vertical === horizontal) continue;
        const key = vertical ? 'v' + key3(a.x) : 'h' + key3(a.z);
        const lo = vertical ? Math.min(a.z, b.z) : Math.min(a.x, b.x),
          hi = vertical ? Math.max(a.z, b.z) : Math.max(a.x, b.x);
        if (!runs.has(key)) runs.set(key, []);
        runs.get(key).push({ i, j, lo, hi });
      }
    });
    for (const list of runs.values()) {
      list.sort((a, b) => a.lo - b.lo);
      let cluster = [],
        end = -Infinity;
      const flush = () => {
        const ids = [...new Set(cluster.map((s) => s.i))];
        cluster.forEach((s) =>
          lanes.set(s.i + ':' + s.j, ids.length > 1 ? ids.indexOf(s.i) - (ids.length - 1) / 2 : 0),
        );
      };
      for (const seg of list) {
        if (seg.lo >= end - 1e-6 && cluster.length) {
          flush();
          cluster = [];
        }
        cluster.push(seg);
        end = Math.max(end, seg.hi);
      }
      if (cluster.length) flush();
    }
  }
  const laneGap = 0.13;
  doc.wires.forEach((w, i) => {
    const a = ports.get(w.from),
      b = ports.get(w.to),
      plan = plans[i];
    if ((!panel && !plan) || !a || !b) return;
    const ends = [terminalNames.get(w.from), terminalNames.get(w.to)];
    const merged = isMerged(w.from) || isMerged(w.to);
    // Wires to an assembled device run above the bodies so they never cut through one.
    const lift = merged ? 1.32 : 0.37;
    // Shift every corner by the lanes of the segments meeting there.
    const shifted = panel
      ? []
      : plan.map((p, j) => {
          let dx = 0,
            dz = 0;
          for (const s of [j - 1, j]) {
            if (s < 0 || s >= plan.length - 1) continue;
            const lane = lanes.get(i + ':' + s) || 0,
              q = plan[s],
              r = plan[s + 1];
            if (Math.abs(q.x - r.x) < 1e-6) dx = lane * laneGap;
            else if (Math.abs(q.z - r.z) < 1e-6) dz = lane * laneGap;
          }
          return V(p.x + dx, lift, p.z + dz);
        });
    let vertices = wall
      ? wallRoute(cabinet, w, i, a, b, V)
      : panel
        ? cabinetRoute(cabinet, w, i, ends, a, b, V)
        : [a, ...shifted, b];
    vertices = vertices.filter((p, j, all) => !j || p.distanceToSquared(all[j - 1]) > 0.000001);
    const path = new T.CurvePath();
    let last = vertices[0];
    for (let j = 1; j < vertices.length - 1; j++) {
      const corner = vertices[j],
        before = vertices[j - 1],
        after = vertices[j + 1];
      const radius = Math.min(0.13, corner.distanceTo(before) / 3, corner.distanceTo(after) / 3);
      const u = corner.clone().addScaledVector(before.clone().sub(corner).normalize(), radius);
      const v = corner.clone().addScaledVector(after.clone().sub(corner).normalize(), radius);
      path.add(new T.LineCurve3(last, u));
      path.add(new T.QuadraticBezierCurve3(u, corner, v));
      last = v;
    }
    path.add(new T.LineCurve3(last, b));
    cableSleeves(scene, vertices, building && !wall, box, cyl);
    // Sample each straight once and each bend twice, independent of run length.
    // Uniform arc-length sampling would cut across corners on long duct runs.
    if (panel) {
      const steps = path.curves.flatMap((c) =>
        c.isLineCurve3 ? [c.getPoint(0)] : [c.getPoint(0), c.getPoint(0.5)],
      );
      steps.push(b);
      path.getPointAt = (u, target = V()) => {
        const t = u * (steps.length - 1),
          k = Math.min(Math.floor(t), steps.length - 2);
        return target.lerpVectors(steps[k], steps[k + 1], t - k);
      };
      path.getTangentAt = (u, target = V()) => {
        const k = Math.round(u * (steps.length - 1));
        return target
          .subVectors(steps[Math.min(k + 1, steps.length - 1)], steps[Math.max(k - 1, 0)])
          .normalize();
      };
    }
    const mesh = shape(
      scene,
      new T.TubeGeometry(
        path,
        panel ? 3 * vertices.length - 5 : Math.min(250, vertices.length * (high ? 12 : 6)),
        panel ? 0.039 : 0.055,
        high ? 8 : 5,
        false,
      ),
      wireColors[wireSupply.get(w.id)] ?? idleWire,
      0,
      0,
      0,
    );
    mesh.castShadow = true;
    const via = panel
      ? [w.from, w.to]
          .map((key) => cabinet.exits.get(w.id + ':' + key))
          .filter(Boolean)
          .map((e) => 'X1:' + e.number)
      : [];
    wires.push({
      w,
      mesh,
      ends,
      description: [ends[0].name, ...via, ends[1].name].join(' ↔\uFE0E '),
    });
  });
  const bounds = new T.Box3().setFromObject(scene),
    center = bounds.isEmpty() ? V(0, 0, 0) : bounds.getCenter(V()),
    extent = bounds.isEmpty() ? V(4, 2, 4) : bounds.getSize(V());

  scene.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = !o.material.transparent;
      o.receiveShadow = true;
    }
  });

  if (!panel) {
    const plate = box(
      scene,
      center.x,
      -0.11,
      center.z,
      extent.x + 2,
      0.2,
      extent.z + 2,
      building ? 0xccc9bf : 0x83939f,
    );
    plate.receiveShadow = true;
  }
  const shadowSpan = Math.max(extent.x, extent.z) / 2 + 3;
  Object.assign(sun.shadow.camera, {
    left: -shadowSpan,
    right: shadowSpan,
    top: shadowSpan,
    bottom: -shadowSpan,
    near: 1,
    far: 80,
  });
  sun.position.set(center.x - 8, 22, center.z + 13);
  sun.target.position.copy(center);
  sun.shadow.camera.updateProjectionMatrix();
  if (!panel) mountPanel(scene, center, extent, building, box, cyl, high);
  return {
    parts,
    cabinet,
    ports,
    terminalNames,
    wires,
    pickables,
    mats,
    material,
    physical,
    center,
    extent,
    kit,
    wireSupply,
    wireMaterial,
  };
}
