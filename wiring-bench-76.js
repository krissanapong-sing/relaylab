import { buildElectricalPart } from "./electrical-parts.js";
import { buildPlantPart, updatePlantPart } from "./plant-parts.js";
import * as T from "./vendor/three.module.min.js";
import { OrbitControls } from "./vendor/OrbitControls.js";
import { SVGRenderer } from "./vendor/SVGRenderer.js";

const V = (x, y, z) => new T.Vector3(x, y, z);
const metal = 0xa4b3bc,
  dark = 0x29343c,
  enamel = 0x266695;
const wireColors = {
  "DC+": 0xcd443a,
  "DC-": 0x333941,
  L1: 0xa66038,
  L2: 0x383e47,
  L3: 0x797e87,
  N: 0x3083ca,
  PE: 0x329853,
};
const contactKinds = new Set(["no", "nc", "contact2", "contact3", "contact4", "relayContact"]);
// A schematic shows a contactor as a coil symbol plus one symbol per contact, all with the
// same tag. On the bench they are one physical device, so group them under the coil.
export function physicalDevices(components, catalog, kind, coilTypes) {
  const isHead = (c) => coilTypes.has(c.type) || catalog[c.type].reference?.info.type === "coil";
  const isContact = (c) =>
    catalog[c.type].reference?.info.type === "relayContact" || contactKinds.has(kind(c));
  const members = new Map(),
    owner = new Map();
  const byTag = new Map();
  for (const c of components) {
    if (!c.tag) continue;
    if (!byTag.has(c.tag)) byTag.set(c.tag, []);
    byTag.get(c.tag).push(c);
  }
  for (const list of byTag.values()) {
    const heads = list.filter(isHead);
    if (heads.length !== 1) continue;
    const contacts = list.filter((c) => c !== heads[0] && isContact(c));
    if (!contacts.length) continue;
    members.set(heads[0].id, contacts);
    for (const c of contacts) owner.set(c.id, heads[0].id);
  }
  return { members, owner };
}
export function createBench(
  host,
  { read, catalog, kind, interactive, coilTypes, manual, portMap, wireRoute, refVariant, icon, terminalTag },
) {
  let renderer;
  try {
    renderer = new T.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  } catch {
    renderer = new SVGRenderer();
    renderer.setQuality("low");
  }
  const surface = renderer.domElement,
    scene = new T.Scene(),
    camera = new T.PerspectiveCamera(38, 1, 0.05, 2000);
  const labels = document.createElement("div");
  labels.className = "bench-labels";
  const status = document.createElement("output");
  status.className = "bench-readout";
  host.replaceChildren(surface, labels, status);
  scene.background = new T.Color(0x25333d);
  scene.add(new T.HemisphereLight(0xffffff, 0x8a9ba8, 1.85));
  const sun = new T.DirectionalLight(0xfff4df, 2.4);
  sun.position.set(-8, 22, 13);
  scene.add(sun);
  const controls = new OrbitControls(camera, surface);
  controls.maxPolarAngle = Math.PI * 0.48;
  controls.minDistance = 2;
  const parts = new Map(),
    ports = new Map(),
    wires = [],
    captions = [],
    pickables = [];
  const mats = new Map(),
    geos = new Map();
  function material(color) {
    if (!mats.has(color)) mats.set(color, new T.MeshPhongMaterial({ color, shininess: 48 }));
    return mats.get(color);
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
  function box(g, x, y, z, w, h, d, color) {
    const m = shape(
      g,
      geometry("box", () => new T.BoxGeometry()),
      color,
      x,
      y,
      z,
    );
    m.scale.set(w, h, d);
    return m;
  }
  function cyl(g, x, y, z, r, h, color, side = false) {
    const m = shape(
      g,
      geometry("cyl", () => new T.CylinderGeometry(1, 1, 1, 20)),
      color,
      x,
      y,
      z,
    );
    m.scale.set(r, h, r);
    if (side) m.rotation.z = Math.PI / 2;
    return m;
  }
  function caption(parent, point, text, terminal = false) {
    const label = document.createElement("span");
    label.textContent = text;
    labels.append(label);
    if (terminal) label.className = "bench-port";
    captions.push({ parent, point, label, terminal });
    return label;
  }
  let traced = null,
    selected = null,
    pressed = null,
    down = null,
    lastTime = read().rt.time;
  const doc = read().doc;
  const diagramPorts = portMap(),
    terminalNames = new Map();
  const physical = doc.components.filter((c) => !["text", "sim_text"].includes(c.type));
  const devices = physicalDevices(physical, catalog, kind, coilTypes);
  const tagOf = (comp, i) => {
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
    const h = top ? Math.max(0.26, g.worldToLocal(top.point.clone()).y + 0.12) : 0.26;
    box(g, x, h - 0.16, z, 0.36, 0.16, 0.36, red ? 0xc44839 : dark);
    cyl(g, x, h - 0.045, z, 0.135, 0.12, 0xbb9a62);
    cyl(g, x, h + 0.02, z, 0.074, 0.025, dark);
    const key = comp.id + ":" + i;
    ports.set(key, g.localToWorld(V(x, h + 0.035, z)));
    terminalNames.set(key, { part: p, label, name: p.tag + " [" + label + "]" });
    caption(g, V(x, h + 0.23, z), label, true);
  }
  // One contactor / relay body carrying the coil and every contact drawn with its tag.
  // Odd terminal numbers (line side) face the back row, even numbers (load side) the front,
  // like a DIN-rail contactor: A1 1 3 5 13 21 … over A2 2 4 6 14 22 …
  function buildAssembly(c, p, g, model, contacts) {
    const timer = ["ton", "toff", "tontoff", "pulse", "flasher"].includes(kind(c));
    const order = (comp) =>
      comp === c ? 0 : catalog[comp.type].terminals.length > 2 ? 1 : kind(comp) === "nc" ? 3 : 2;
    const columns = [];
    for (const comp of [c, ...contacts].sort((a, b) => order(a) - order(b))) {
      const count = catalog[comp.type].terminals?.length || 0;
      for (let i = 0; i + 1 < count; i += 2) {
        const pair = [i, i + 1].map((j) => ({ comp, i: j, label: tagOf(comp, j) }));
        // Keep the line-side (odd / A1) terminal in the back row.
        if (/^\d+$/.test(pair[0].label) && Number(pair[0].label) % 2 === 0) pair.reverse();
        columns.push(pair);
      }
    }
    const pitch = 0.52,
      width = Math.max(1.5, columns.length * pitch + 0.36),
      depth = 1.9,
      row = 0.72;
    box(model, 0, 0.05, 0, width + 0.12, 0.1, depth + 0.1, dark); // DIN mounting base
    box(model, 0, 0.42, 0, width, 0.64, depth, timer ? 0x9fb0b8 : 0xbfc8c9);
    box(model, 0, 0.82, 0, width - 0.5, 0.36, depth - 0.75, timer ? 0x8b9ea7 : 0xb2bcbe);
    box(model, 0, 1.005, 0, 0.83, 0.03, 0.5, dark);
    p.armature = box(model, 0, 1.08, 0, 0.54, 0.14, 0.34, 0x537d91);
    p.armatureOn = 1.0;
    p.armatureOff = 1.08;
    if (timer) {
      cyl(model, width / 2 - 0.42, 1.04, 0, 0.17, 0.1, 0xd9dcdc);
      box(model, width / 2 - 0.42, 1.1, -0.07, 0.04, 0.02, 0.16, dark);
    }
    columns.forEach((pair, n) => {
      const x = (n - (columns.length - 1) / 2) * pitch;
      pair.forEach(({ comp, i, label }, r) => addTerminal(g, model, p, comp, i, x, r ? row : -row, label));
    });
    return 1.2;
  }
  for (const c of physical) {
    if (devices.owner.has(c.id)) continue;
    const contacts = devices.members.get(c.id);
    const d = catalog[c.type],
      k = kind(c),
      g = new T.Group();
    const isMotor = d.group === "Motors" || ["motor", "motor3", "motorSCL4"].includes(k);
    const lamp = /lamp|fluorescentTube/i.test(k + " " + c.type);
    const coil = coilTypes.has(c.type) || d.group === "Contactors";
    const momentary =
      d.reference?.info.type === "button" ||
      ["buttonNO", "buttonNC", "buttonMixed", "buttonChangeover", "buttonCrossover"].includes(c.type);
    const input = interactive.has(c.type);
    const source = d.group === "Sources" || ["source", "earth", "battery", "generator"].includes(d.shape);
    const junction = d.shape === "junction" || c.type === "wireJunction";
    const multi = c.type === "consumerUnit6" ? 7 : c.type === "twoGangSwitch" ? 2 : 0;
    const p = { c, g, isMotor, lamp, coil, input, momentary, multi, levers: [], tag: c.tag || d.name };
    parts.set(c.id, p);
    scene.add(g);
    g.position.set(c.x / 38, 0, c.y / 38);
    g.rotation.y = contacts ? 0 : (-(c.rotation || 0) * Math.PI) / 180;
    const terminals = d.terminals || [],
      width = Math.max(
        isMotor ? 3.15 : junction ? 0.58 : 1.65,
        Math.ceil(terminals.length / 2) * 0.38,
        multi * 0.38,
      );
    const depth = isMotor ? 2 : 1.55;
    const model = new T.Group();
    g.add(model);
    const battery = /battery/i.test(c.type);
    const dcMotor = /motordc/i.test(c.type);
    const terminalLabels =
      d.reference?.nodes?.find((n) => Number(n.id) === refVariant(c))?.nodes?.map((n) => n.tag) ||
      d.nodeLabels ||
      [];
    const name = contacts
      ? { ton: "รีเลย์ตั้งเวลา", toff: "รีเลย์ตั้งเวลา", tontoff: "รีเลย์ตั้งเวลา", counter: "รีเลย์นับ" }[k] || "คอนแทคเตอร์"
      : battery
        ? "แบตเตอรี่"
        : dcMotor
          ? "มอเตอร์ DC"
          : d.refName === "switchCrossover"
            ? "สวิตช์สลับขั้ว"
            : d.name;
    p.name = name;
    const rollerVariant = c.variant >= 0 ? c.variant : (d.variant ?? refVariant(c));
    const fieldTypes = {
      level: "levelSensor",
      pressure: "pressureSensor",
      temperature: "thermalSensor",
      flow: "flowSensor",
      levelNC: "levelSensor",
      pressureNC: "pressureSensor",
      temperatureNC: "thermalSensor",
      flowNC: "flowSensor",
      sim_coilSolenoid: "inletValve",
      solenoid: "inletValve",
    };
    const fieldType =
      (/^sim_roller/.test(c.type) &&
        [null, null, "pressureSensor", "levelSensor", "flowSensor", "thermalSensor"][rollerVariant]) ||
      fieldTypes[c.type] ||
      c.type;
    const fieldHeight = contacts
      ? 0
      : buildPlantPart(fieldType, model, { box, cyl, shape, geometry, material }, p);
    const partHeight = contacts
      ? buildAssembly(c, p, g, model, contacts)
      : fieldHeight || buildElectricalPart(c, d, model, { box, cyl }, p);
    const tall = partHeight || (isMotor ? 1.95 : 1.3);
    if (!partHeight) box(model, 0, 0.09, 0, width, 0.18, depth + 0.34, junction ? metal : dark);
    if (!partHeight) {
      if (isMotor) {
        box(model, -0.15, 0.27, 0, 1.85, 0.32, 1.2, enamel);
        cyl(model, -0.23, 0.82, 0, 0.58, 1.8, enamel, true);
        for (let i = 0; i < 9; i++) cyl(model, -1 + i * 0.19, 0.82, 0, 0.65, 0.045, enamel, true);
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
      } else if (d.group === "Protections" || /breaker|fuse/i.test(k)) {
        box(model, 0, 0.53, 0, width - 0.12, 0.87, 1.32, 0xd5d8d4);
        box(model, 0, 1.0, 0.06, 0.88, 0.07, 0.91, 0x57616a);
        p.handle = box(model, 0, 1.14, 0, 0.62, 0.23, 0.27, 0x293a40);
        p.breaker = true;
      } else if (input) {
        box(model, 0, 0.36, 0, width - 0.18, 0.55, 1.21, 0xc8cdd0);
        if (multi) {
          for (let i = 0; i < multi; i++) {
            const lever = box(model, (i - (multi - 1) / 2) * 0.36, 0.72, 0, 0.26, 0.27, 0.43, dark);
            lever.userData.bit = c.type === "consumerUnit6" ? (i + 6) % 7 : i;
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
            momentary ? (/NC|stop/i.test(c.type + " " + p.tag) ? 0xc54437 : 0x26966b) : dark,
          );
          if (!momentary) p.handle = box(model, 0, 0.98, 0, 0.16, 0.16, 0.65, 0x778b94);
        }
      } else if (lamp) {
        cyl(model, 0, 0.28, 0, 0.47, 0.36, metal);
        p.lens = shape(
          model,
          geometry("bulb", () => new T.SphereGeometry(0.42, 16, 12)),
          0x72776a,
          0,
          0.65,
          0,
        );
      } else if (junction) {
        cyl(model, 0, 0.22, 0, 0.22, 0.23, metal);
      } else {
        box(model, 0, 0.46, 0, width - 0.14, 0.76, 1.2, source ? 0x405569 : 0xbfc8c9);
        if (coil) {
          box(model, 0, 0.86, 0, 0.83, 0.07, 0.74, dark);
          p.armature = box(model, 0, 0.95, 0, 0.54, 0.18, 0.44, 0x537d91);
        } else for (let i = -2; i <= 2; i++) box(model, i * 0.17, 0.856, 0, 0.05, 0.035, 0.65, dark);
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
        box(g, mid, 0.095, rowZ, last - first + 0.45, 0.11, 0.39, metal);
        const cable = new T.CatmullRomCurve3([
          V(0, 0.28, 0),
          V(mid + 0.16, 0.14, rowZ * 0.45),
          V(mid, 0.16, rowZ),
        ]);
        shape(g, new T.TubeGeometry(cable, 12, 0.044, 7, false), dark, 0, 0, 0);
      }
    }
    if (!contacts)
      terminals.forEach(([dx, dz], i) => {
        const label = terminalTag ? tagOf(c, i) : terminalLabels[i] || d.nodeLabels?.[i] || String(i + 1);
        addTerminal(g, model, p, c, i, dx / 38, dz / 38, label, battery && label === "+");
      });
    p.label = caption(g, V(0, tall, 0), p.tag + " · " + name);
    if (!partHeight && !isMotor && !battery && !lamp && !momentary && !junction) {
      const mark = document.createElement("i");
      mark.className = "device-glyph";
      mark.innerHTML = icon(c.type);
      p.label.prepend(mark);
    }
    g.traverse((o) => {
      if (o.isMesh) {
        o.userData.part = p;
        pickables.push(o);
      }
    });
  }
  doc.wires.forEach((w, i) => {
    const a = ports.get(w.from),
      b = ports.get(w.to);
    if (!a || !b || a.distanceToSquared(b) < 0.00001) return;
    const route = wireRoute(w, diagramPorts);
    const merged =
      devices.owner.has(w.from.split(":")[0]) ||
      devices.owner.has(w.to.split(":")[0]) ||
      devices.members.has(w.from.split(":")[0]) ||
      devices.members.has(w.to.split(":")[0]);
    // Wires to an assembled device run above the bodies so they never cut through one.
    const lift = (merged ? 1.28 : 0.37) + (i % 5) * 0.055;
    let vertices = [a, ...route.map((p) => V(p.x / 38, lift, p.y / 38)), b];
    if (merged) {
      // Terminals moved onto the assembled device, so the schematic route no longer applies.
      // Run the wire square like panel wiring: up, along one axis, along the other, down.
      const lane = ((i % 5) - 2) * 0.07;
      vertices = [
        a,
        V(a.x, lift, a.z),
        V(a.x, lift, b.z + lane),
        V(b.x, lift, b.z + lane),
        V(b.x, lift, b.z),
        b,
      ];
    }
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
    const mesh = shape(
      scene,
      new T.TubeGeometry(path, Math.min(250, vertices.length * 10), 0.055, 6, false),
      0x537e90,
      0,
      0,
      0,
    );
    const ends = [terminalNames.get(w.from), terminalNames.get(w.to)];
    wires.push({ w, mesh, ends, description: ends.map((e) => e.name).join(" ↔ ") });
  });
  const bounds = new T.Box3().setFromObject(scene),
    center = bounds.isEmpty() ? V(0, 0, 0) : bounds.getCenter(V()),
    extent = bounds.isEmpty() ? V(4, 2, 4) : bounds.getSize(V());
  const size = Math.max(extent.x, extent.z, 5);
  box(scene, center.x, -0.11, center.z, extent.x + 3, 0.2, extent.z + 3, 0x53626a);
  const grid = new T.GridHelper(Math.ceil(size + 4), Math.min(100, Math.ceil(size + 4)), 0x687a84, 0x687a84);
  grid.position.set(center.x, 0.001, center.z);
  grid.scale.set((extent.x + 3) / Math.ceil(size + 4), 1, (extent.z + 3) / Math.ceil(size + 4));
  scene.add(grid);
  const ray = new T.Raycaster();
  function hit(e) {
    const r = surface.getBoundingClientRect();
    ray.setFromCamera(
      new T.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2),
      camera,
    );
    return ray.intersectObjects(pickables, false)[0]?.object;
  }
  function release() {
    if (pressed) {
      const p = pressed;
      pressed = null;
      manual(p.c, false);
    }
  }
  function select(p) {
    selected = p;
    draw();
  }
  function canAct() {
    const s = read();
    return s.running && !s.rt.faults.length;
  }
  surface.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || !e.isPrimary) return;
    const mesh = hit(e),
      p = mesh?.userData.part;
    down = { x: e.clientX, y: e.clientY, mesh };
    if (p) {
      select(p);
      if (p.momentary && canAct()) {
        pressed = p;
        manual(p.c, true);
      }
    }
  });
  surface.addEventListener("pointerup", (e) => {
    if (!e.isPrimary) return;
    release();
    const mesh = down?.mesh,
      p = mesh?.userData.part;
    if (p?.input && !p.momentary && canAct() && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 6) {
      const c = p.c,
        d = catalog[c.type],
        v = read().rt.manual[c.id] ?? c.initial ?? 0;
      const n = d.positions || d.reference?.info.positions?.split(",").length;
      if (p.multi) {
        if (mesh.userData.bit !== undefined) manual(c, Number(v) ^ (1 << mesh.userData.bit));
      } else manual(c, n ? (Number(v) + 1) % n : !v);
    }
    down = null;
  });
  surface.addEventListener("pointercancel", release);
  window.addEventListener("blur", release);
  function draw() {
    if (!host.clientWidth || !host.clientHeight) return;
    renderer.render(scene, camera);
    const width = host.clientWidth,
      height = host.clientHeight;
    for (const { parent, point, label, terminal } of captions) {
      if (terminal && parent !== selected?.g && !traced?.ends.some((e) => e.part.g === parent)) {
        label.hidden = true;
        continue;
      }
      const pos = parent.localToWorld(point.clone()).project(camera);
      label.hidden = pos.z > 1 || pos.z < 0 || Math.abs(pos.x) > 1 || Math.abs(pos.y) > 1;
      if (!label.hidden) {
        label.style.left = ((pos.x + 1) * width) / 2 + "px";
        label.style.top = ((1 - pos.y) * height) / 2 + "px";
      }
    }
    const { rt } = read();
    status.textContent = traced
      ? traced.description
      : !physical.length
        ? "เพิ่มอุปกรณ์ในแผนผังเพื่อเริ่มจำลอง"
        : selected
          ? selected.tag + " · " + (rt.motorStates[selected.c.id] || selected.name)
          : parts.size + " อุปกรณ์ · " + wires.length + " สาย";
  }
  function fit() {
    const aspect = host.clientWidth / Math.max(host.clientHeight, 1);
    controls.target.copy(center);
    const direction = V(0.17, 1.55, 1).normalize(),
      right = V()
        .crossVectors(V(0, 1, 0), direction)
        .normalize();
    const up = V().crossVectors(direction, right),
      tan = Math.tan((camera.fov * Math.PI) / 360);
    let distance = 5;
    for (const x of [-1, 1])
      for (const y of [-1, 1])
        for (const z of [-1, 1]) {
          const v = V((x * (extent.x + 1)) / 2, (y * (extent.y + 0.8)) / 2, (z * (extent.z + 1)) / 2);
          distance = Math.max(
            distance,
            v.dot(direction) +
              Math.max(Math.abs(v.dot(right)) / (aspect * tan), Math.abs(v.dot(up)) / tan) * 1.15,
          );
        }
    camera.position.copy(center).addScaledVector(direction, distance);
    camera.far = Math.max(2000, distance * 12);
    camera.updateProjectionMatrix();
    controls.maxDistance = distance * 4;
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
  controls.addEventListener("change", draw);
  resize();
  fit();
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
      if (p.rotor) {
        const state = rt.motorStates[id] || (on ? "กำลังหมุน" : "หยุด");
        p.label.textContent = p.tag + " · " + p.name + " · " + state;
        p.label.title = state;
        if (!running && !paused) p.rotor.rotation.x = 0;
        else if (on && !rt.faults.length) p.rotor.rotation.x += dt * 5 * ([2, 4].includes(frame) ? -1 : 1);
      }
      if (p.lens || p.lenses) {
        const lit = on && (kind(p.c) !== "blinkLamp" || Math.floor(rt.time * 2) % 2 === 0);
        for (const lens of p.lenses || [p.lens]) lens.material = material(lit ? 0xffde65 : 0x93978d);
      }
      if (p.breaker) p.handle.rotation.x = value ? -0.5 : 0.5;
      else if (p.handle) p.handle.rotation.y = value ? Math.PI * 0.3 : -Math.PI * 0.3;
      if (p.actuator && p.momentary) p.actuator.position.y = value ? 0.69 : 0.8;
      if (p.armature) p.armature.position.y = on ? (p.armatureOn ?? 0.86) : (p.armatureOff ?? 0.95);
      p.levers.forEach((m) => (m.rotation.x = Number(value) & (1 << m.userData.bit) ? -0.55 : 0.55));
    }
    for (const line of wires) {
      const { w, mesh } = line;
      const net = rt.potentials[w.from] || [];
      mesh.material = material(
        traced
          ? line === traced
            ? 0xffb034
            : 0x667781
          : net.length > 1
            ? 0xff5a49
            : (wireColors[net[0]] ?? 0x537e90),
      );
    }
    draw();
  }
  function dispose() {
    release();
    observer.disconnect();
    controls.dispose();
    window.removeEventListener("blur", release);
    const geometries = new Set();
    scene.traverse((o) => {
      if (o.geometry) geometries.add(o.geometry);
    });
    geometries.forEach((g) => g.dispose());
    mats.forEach((m) => m.dispose());
    grid.material.dispose();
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
    trace(id) {
      traced = wires.find((line) => line.w.id === id);
      update();
    },
  };
}
