// Cabinet coordinates are in bench units, with Y up and the door hinged at X = 0.
// Each input is one assembled device, including the terminal keys of its detached contacts.
const compare = (a, b) => a.tag.localeCompare(b.tag, 'en', { numeric: true }) || a.x - b.x;
function role(c) {
  const t = c.type.replace(/^sim_/, '');
  if (/^source(L|N$|PE|Gnd)|^earth$/.test(t)) return 'incoming';
  if (/breaker|fuse|isolator/i.test(t)) return 'protection';
  if (/^overload/i.test(t)) return 'overload';
  if (c.main || /^KM/i.test(c.tag) || /^contactor/i.test(t)) return 'contactor';
  if (/button|emergency|^switch|selector|^changeover$|splitButton/i.test(t)) return 'operator';
  if (/lamp|pilot|stackLight|beacon/i.test(t)) return 'lamp';
  if (/meter/i.test(t)) return 'meter';
  if (
    c.load ||
    /motor|pump|fan|heater|oven|load|hoist|conveyor|damper|rollingDoor|magnet|boosterStation/i.test(
      t,
    )
  )
    return 'load';
  return 'control';
}
const pitch = 0.61;
export const doorAngle = (100 * Math.PI) / 180;
const bottom = 2,
  hinge = 2.05;
export function doorPoint(u, y, depth = 0) {
  return [
    u * Math.cos(doorAngle) + depth * Math.sin(doorAngle),
    y,
    hinge + u * Math.sin(doorAngle) - depth * Math.cos(doorAngle),
  ];
}
export function panelLayout(components, wires) {
  const devices = components.map((c) => ({ ...c, role: role(c) })).sort(compare);
  const group = (name) => devices.filter((c) => c.role === name);
  const positions = new Map(),
    ports = new Map(),
    feeders = new Map(),
    exits = new Map();
  for (const c of devices) for (const t of c.terminals) ports.set(t.key, { c, t });
  const power = group('contactor'),
    used = new Set();
  // Walk the line-side net through junctions. Auxiliary contacts on the same
  // housing must never be mistaken for the three power poles.
  const nets = new Map();
  const link = (a, b) => {
    if (!nets.has(a)) nets.set(a, []);
    nets.get(a).push(b);
  };
  for (const w of wires) {
    link(w.from, w.to);
    link(w.to, w.from);
  }
  for (const f of group('overload')) {
    const queue = new Set(f.terminals.filter((t) => t.line).map((t) => t.key));
    for (const k of queue) {
      const peer = ports.get(k);
      if (!peer) continue;
      if (peer.c.role === 'contactor' && peer.t.main && !used.has(peer.c.id)) {
        feeders.set(f.id, peer.c.id);
        used.add(peer.c.id);
        break;
      }
      if (peer.c.junction) for (const t of peer.c.terminals) queue.add(t.key);
      for (const key of nets.get(k) ?? []) queue.add(key);
    }
  }
  const overloads = group('overload'),
    unpaired = overloads.filter((c) => !feeders.has(c.id));
  function region(c) {
    return ['operator', 'lamp', 'meter'].includes(c.role)
      ? 'door'
      : c.role === 'load'
        ? 'outside'
        : 'plate';
  }
  const strip = [],
    clamps = new Map();
  for (const w of wires) {
    const ends = [ports.get(w.from), ports.get(w.to)];
    if (ends.some((e) => !e)) continue;
    const [a, b] = ends.map((e) => region(e.c));
    if (a === b && (a !== 'outside' || ends[0].c === ends[1].c)) continue;
    for (const { c, t } of ends)
      if (region(c) !== 'plate') {
        if (!clamps.has(t.key)) {
          const e = { key: t.key, device: c, label: t.label, index: t.index };
          clamps.set(t.key, e);
          strip.push(e);
        }
        exits.set(w.id + ':' + t.key, clamps.get(t.key));
      }
  }
  strip.sort(
    (a, b) =>
      region(a.device).localeCompare(region(b.device)) ||
      compare(a.device, b.device) ||
      terminalOrder(a) - terminalOrder(b),
  );
  function terminalOrder(e) {
    const i = ['U1', 'V1', 'W1', 'U2', 'V2', 'W2'].indexOf(e.label);
    return i < 0 ? e.index : i;
  }
  const rowSpan = (row) => row.reduce((n, c) => n + c.width + 0.42, 0);
  const incoming = group('incoming').sort((a, b) => rank(a) - rank(b));
  function rank(c) {
    return /L1L2L3/.test(c.type) ? 0 : /PE|Gnd|earth/.test(c.type) ? 4 : /N$/.test(c.type) ? 3 : 1;
  }
  const protection = group('protection').sort(
    (a, b) => Number(/^Q/.test(b.tag)) - Number(/^Q/.test(a.tag)),
  );
  const controls = group('control').sort((a, b) => order(a) - order(b));
  function order(c) {
    return /^KT|Delay/.test(c.tag + c.type)
      ? 0
      : /^K/.test(c.tag)
        ? 1
        : /counter/.test(c.type)
          ? 2
          : 3;
  }
  const doors = [group('meter'), group('lamp'), group('operator')].filter((row) => row.length);
  const loomU = Math.max(1.55, Math.max(...doors.map(rowSpan), 0) / 2 + 0.48);
  const columns = power.map((c) => ({
    ...c,
    width: Math.max(c.width, overloads.find((f) => feeders.get(f.id) === c.id)?.width || 0),
  }));
  const banks = [incoming, protection, columns, controls].filter((r) => r.length);
  const width = Math.max(
    11,
    strip.length * pitch + 4,
    ...[...banks, unpaired, ...doors].map((r) => rowSpan(r) + 3.6),
  );
  const rows = [],
    ducts = [],
    rails = [];
  let cursor = 1.55;
  function addRow(row, clearance = 1.3) {
    if (!row.length) return;
    const height = Math.max(...row.map((c) => c.height));
    const y = cursor + height / 2;
    let left = (width - rowSpan(row)) / 2;
    for (const c of row) {
      rows.push([c, left + c.width / 2 + 0.21, y]);
      left += c.width + 0.42;
    }
    rails.push(y);
    cursor += height + clearance;
  }
  addRow(incoming);
  if (incoming.length && protection.length) ducts.push(cursor - 0.65);
  addRow(protection);
  if (incoming.length || protection.length) ducts.push(cursor - 0.65);
  addRow(columns, overloads.length ? 0.66 : 1.3);
  if (overloads.length) {
    const assigned = overloads.filter((c) => feeders.has(c.id));
    if (assigned.length) {
      const height = Math.max(...assigned.map((c) => c.height));
      for (const c of assigned)
        rows.push([c, rows.find(([d]) => d.id === feeders.get(c.id))[1], cursor + height / 2]);
      cursor += height + 1.3;
    }
    addRow(unpaired);
  }
  if (columns.length || overloads.length) ducts.push(cursor - 0.65);
  addRow(controls);
  if (controls.length || !ducts.length) ducts.push(cursor - 0.65);
  const height = Math.max(
    cursor + 2.3,
    12,
    doors.reduce((n, row) => n + Math.max(...row.map((c) => c.height)) + 1.1, 3),
  );
  const top = height + bottom;
  for (const [c, x, y] of rows)
    positions.set(c.id, { zone: 'plate', role: c.role, x, y: top - y, z: 0 });
  let dy = top - 2.5;
  for (const row of doors) {
    const h = Math.max(...row.map((c) => c.height));
    let u = (width + rowSpan(row)) / 2;
    for (const c of row) {
      const offset = u - c.width / 2 - 0.21;
      const [x, y, z] = doorPoint(offset, dy - h / 2);
      positions.set(c.id, { zone: 'door', role: c.role, x, y, z, u: offset });
      u -= c.width + 0.42;
    }
    dy -= h + 1.1;
  }
  let edge = width + 1.6;
  for (const c of group('load')) {
    positions.set(c.id, {
      zone: 'outside',
      role: c.role,
      x: edge + c.width / 2,
      y: 0.65,
      z: 3 + c.height / 2,
      width: c.width,
      height: c.height,
    });
    edge += c.width + 1;
  }
  strip.forEach((e, i) => {
    e.x = width / 2 + (i - (strip.length - 1) / 2) * pitch;
    e.y = bottom + 1.35;
    e.number = i + 1;
  });
  const bundles = new Map();
  for (const e of strip) {
    const id = e.device.id;
    if (!bundles.has(id)) bundles.set(id, []);
    bundles.get(id).push(e);
  }
  for (const group of bundles.values())
    group.forEach((e, i) => {
      e.gland = (group[0].x + group.at(-1).x) / 2;
      e.lane = (i - (group.length - 1) / 2) * 0.065;
    });
  const pair = power.filter((c) => /^KM[23]$/i.test(c.tag));
  const interlock =
    pair.length === 2 && devices.some((c) => /starDelta/i.test(c.type))
      ? pair.map((c) => c.id)
      : [];
  return {
    width,
    height,
    bottom,
    hinge,
    loomU: width / 2 + loomU,
    positions,
    feeders,
    strip,
    exits,
    interlock,
    ducts: ducts.map((y) => top - y),
    rails: rails.map((y) => top - y),
  };
}

export function drawCabinet(layout, frame, door, kit, legend) {
  const {
    width: w,
    height: h,
    bottom: b,
    positions,
    hinge,
    ducts,
    rails,
    strip,
    interlock,
  } = layout;
  const steel = 0x98a9b5,
    ink = 0x263844,
    ivory = 0xd7dfe0,
    blue = 0x1c6087;
  const box = (...a) => kit.box(frame, ...a);
  const mid = b + h / 2;
  box(ink, w / 2, mid, -0.32, w, h, 0.44);
  box(steel, w / 2, mid, -0.08, w - 0.32, h - 0.32, 0.15);
  for (const x of [0, w]) {
    box(ivory, x, mid, 0.86, 0.14, h, 2.1);
    box(ink, x, mid, 1.94, 0.17, h, 0.06);
    box(ink, x ? x - 0.6 : 0.6, b / 2, 0.32, 0.6, b, 1.1);
  }
  for (const y of [b, b + h]) {
    box(ivory, w / 2, y, 0.86, w, 0.14, 2.1);
    box(ink, w / 2, y, 1.94, w, 0.17, 0.06);
  }
  door.position.set(0, 0, hinge);
  door.rotation.y = Math.PI - doorAngle;
  kit.box(door, 0xb9c6cc, -w / 2, mid, -0.1, w, h, 0.2);
  for (const x of [-w + 0.3, -0.3]) kit.box(door, ink, x, mid, 0.06, 0.09, h - 0.55, 0.12);
  for (const y of [b + 0.3, b + h - 0.3]) kit.box(door, ink, -w / 2, y, 0.06, w - 0.5, 0.09, 0.12);
  for (const y of [b + 1.1, mid, b + h - 1.1]) {
    kit.round(frame, ink, 0, y, hinge, 0.17, 1.26, 'y');
    kit.round(frame, steel, 0, y, hinge, 0.19, 0.62, 'y');
  }
  for (const y of [...rails, b + 1.35]) {
    box(0x5f737e, w / 2, y, 0.02, w - 2.3, 0.63, 0.06);
    for (const s of [-1, 1]) box(ivory, w / 2, y + s * 0.33, 0.09, w - 2.3, 0.065, 0.1);
  }
  function duct(x, y, length, vertical) {
    function piece(color, i, j, z, l, d, t) {
      box(
        color,
        x + (vertical ? j : i),
        y + (vertical ? i : j),
        z,
        vertical ? d : l,
        vertical ? l : d,
        t,
      );
    }
    piece(ink, 0, 0, 0.11, length, 0.78, 0.2);
    for (const side of [-1, 1]) {
      for (let i = 0.18; i < length; i += 0.4)
        piece(steel, i - length / 2, side * 0.34, 0.43, 0.24, 0.09, 0.57);
      piece(ivory, 0, side * 0.34, 0.74, length, 0.12, 0.07);
    }
  }
  for (const x of [0.7, w - 0.7]) duct(x, mid, h - 0.8, true);
  for (const y of ducts) duct(w / 2, y, w - 2.2, false);
  function mark(text, x, y, z, width, height) {
    const m = legend(frame, text, x, y, z, width, height);
    m.rotation.x = Math.PI / 2;
  }
  // Incoming terminal strip including spare ways in single-phase cabinets.
  for (const [i, name] of ['L1', 'L2', 'L3', 'N', 'PE'].entries()) {
    const x = w / 2 + (i - 2) * 0.81;
    box(i === 4 ? 0x24855f : i === 3 ? blue : ivory, x, b + h - 0.8, 0.26, 0.78, 0.91, 0.52);
    kit.round(frame, ink, x, b + h - 1, 0.56, 0.13, 0.12, 'z', 8);
    mark(name, x, b + h - 0.61, 0.55, 0.69, 0.32);
  }
  if (interlock.length) {
    const [a, c] = interlock.map((id) => positions.get(id));
    const x = (a.x + c.x) / 2;
    box(ink, x, a.y, 0.6, c.x - a.x - 2.36, 1.15, 1.18);
    box(0xe6aa37, x, a.y, 1.22, 0.55, 0.22, 0.1);
  }
  mark('X1', 1.35, b + 1.35, 0.95, 0.66, 0.46);
  const glands = new Set();
  const doorCables = strip.filter((e) => positions.get(e.device.id).zone === 'door');
  if (doorCables.length) {
    // Retaining clips around the service loop at the hinge.
    for (const [x, y, z] of [
      [1.05, b + 1.7, 3.3],
      [1.18, b + 1.38, 2.5],
      [1.45, b + 1.3, 1.4],
    ]) {
      box(ink, x, y, z, 0.22, 0.24 + 0.075 * doorCables.length, 0.17);
    }
  }
  for (const e of strip) {
    const { x, y, label, device, gland } = e;
    const pe = label === 'PE',
      external = positions.get(device.id).zone === 'outside';
    box(pe ? 0x26865d : external ? ivory : blue, x, y, 0.4, pitch - 0.022, 1.55, 0.7);
    if (pe) box(0xf6d24c, x - 0.15, y, 0.76, 0.13, 1.5, 0.04);
    for (const sign of [-1, 1])
      kit.round(frame, ink, x, y + sign * 0.47, 0.78, 0.145, 0.13, 'z', 8);
    mark(external ? label : device.tag + '.' + label, x, y, 0.88, 0.56, 0.29);
    if (external && !glands.has(gland)) {
      glands.add(gland);
      kit.round(frame, ink, gland, b, 1.18, 0.36, 0.46, 'y', 8);
      kit.round(frame, steel, gland, b - 0.19, 1.18, 0.38, 0.16, 'y', 6);
    }
  }
  for (const p of positions.values())
    if (p.zone === 'outside') {
      for (const x of [w + 0.68, p.x - 0.8]) box(ink, x, 0.85, 1.18, 0.14, 0.58, 0.57);
      box(ink, p.x, 0.51, p.z, p.width + 0.6, 0.25, p.height + 0.55);
      box(steel, p.x, 0.63, p.z, p.width + 0.55, 0.04, p.height + 0.5);
      for (const side of [-1, 1])
        box(ink, p.x + side * p.width * 0.4, 0.2, p.z, 0.28, 0.4, p.height + 0.44);
    }
}

// Return one continuous run per schematic wire so tracing and live colours
// extend through the X1 clamp and the hinge or gland to the original terminal.
export function cabinetRoute(layout, w, index, ends, a, b, V) {
  const { width, bottom, ducts, positions, exits, feeders } = layout;
  const pa = positions.get(ends[0].part.c.id),
    pb = positions.get(ends[1].part.c.id);
  const lane = ((index % 7) - 3) * 0.078,
    depth = 0.45 + (Math.floor(index / 7) % 4) * 0.09;
  const door = (u, y, d) => V(...doorPoint(u, y, d));
  const doorU = (p) => p.x * Math.cos(doorAngle) + (p.z - hinge) * Math.sin(doorAngle);
  if (pa.zone === 'door' && pb.zone === 'door') {
    const u = doorU(a),
      v = doorU(b),
      y = (a.y + b.y) / 2;
    return [a, door(u, a.y, 1.25), door(u, y, 1.25), door(v, y, 1.25), door(v, b.y, 1.25), b];
  }
  if (pa === pb && pa.zone === 'outside')
    return [a, V(a.x, 2.6, a.z), V(b.x, 2.6, a.z), V(b.x, 2.6, b.z), b];
  if (
    feeders.get(ends[0].part.c.id) === ends[1].part.c.id ||
    feeders.get(ends[1].part.c.id) === ends[0].part.c.id
  ) {
    if (Math.abs(a.y - b.y) < 1.6)
      return [
        a,
        V(a.x, a.y, 1.2),
        V(a.x, (a.y + b.y) / 2, 1.2),
        V(b.x, (a.y + b.y) / 2, 1.2),
        V(b.x, b.y, 1.2),
        b,
      ];
  }
  function lead(p, t, key) {
    const e = exits.get(w.id + ':' + key);
    if (!e) {
      const outward = ducts.filter((d) => Math.sign(d - p.y) === Math.sign(t.y - p.y));
      const candidates = outward.length ? outward : ducts;
      const y = candidates.reduce((n, d) => (Math.abs(d - t.y) < Math.abs(n - t.y) ? d : n)) + lane;
      const z = Math.max(t.z + 0.24, 1.14);
      return [t, V(t.x, t.y, z), V(t.x, y, z), V(t.x, y, depth)];
    }
    const { x, y, gland, lane: l } = e;
    const run = [t];
    if (p.zone === 'door') {
      const u = doorU(t),
        level = bottom + 2.1 + l;
      const trunk = layout.loomU + l;
      run.push(
        door(u, t.y, 1.25),
        door(trunk, t.y, 1.25),
        door(trunk, t.y, 0.43),
        door(trunk, level, 0.43),
        door(trunk, level, 1.25),
        door(1.65, level, 1.25),
        V(1.05, level - 0.4, 3.3),
        V(1.18, level - 0.72, 2.5),
        V(1.45, level - 0.8, 1.4),
        V(1.45, y - 0.65 + l, 1.22),
      );
    } else {
      const z = p.z - p.height / 2 - 0.65;
      run.push(
        V(t.x, t.y + 0.28, t.z),
        V(t.x, t.y + 0.28, z),
        V(t.x, 0.85 + l, z),
        V(t.x, 0.85 + l, 1.18 + l),
        V(gland + l, 0.85 + l, 1.18 + l),
        V(gland + l, bottom + 0.7 + l, 1.18 + l),
        V(x, bottom + 0.7 + l, 1.18 + l),
      );
    }
    run.push(
      V(x, y - 0.65 + l, 1.18 + l),
      V(x, y - 0.47, 1.18 + l),
      V(x, y - 0.47, 0.85),
      V(x, y + 0.47, 0.85),
      V(x, y + 0.47, 1.12),
      V(x, ducts.at(-1) + lane, 1.12),
      V(x, ducts.at(-1) + lane, depth),
    );
    return run;
  }
  const start = lead(pa, a, w.from),
    end = lead(pb, b, w.to);
  const s = start.at(-1),
    t = end.at(-1);
  if (s.y !== t.y) {
    const x = (s.x + t.x < width ? 0.7 : width - 0.7) + lane;
    start.push(V(x, s.y, depth), V(x, t.y, depth));
  }
  return [...start, ...end.reverse()];
}
