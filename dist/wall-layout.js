// "Wall" layout of the Fundamentals Electrical 3D view: the circuit as it is installed in a room.
// The distribution board stands at the left. One open trunking runs from it along the wall and a
// short conduit goes from the trunking to every lamp, switch and socket. Bench units, Y up, the
// wall face at Z = 0. Only the positions change: terminals and wires stay those of the circuit.
const LAMP = /lamp|fluorescentTube|fan|ballast|glowStarter|light|beacon|siren|buzzer|_ring|pir/i,
  BOARD =
    /incomingStrip|breaker|fuse|isolator|consumerUnit|energyMeter|neutralBar|earthBar|surgeProtector|timeSwitch|transformer|powerSupply|battery|generator|meter|voltSelector|fluke|terminalBlock|relay|contact|coil/i;
export function wallZone(type) {
  if (type === 'earthRod') return 'ground';
  if (/socketOutlet/.test(type)) return 'outlet';
  if (/^(wireJunction|sim_(junction|arrow|diode))/.test(type)) return 'box';
  if (type === 'photoSwitch') return 'lamp'; // high on the wall, where it sees the daylight
  if (BOARD.test(type)) return 'board';
  if (LAMP.test(type)) return 'lamp';
  return 'switch';
}
// Order of the board rows from the service entrance down.
const boardRank = (t) =>
  /incomingStrip|battery|generator|transformer|powerSupply/i.test(t)
    ? 0
    : /energyMeter/.test(t)
      ? 1
      : /consumerUnit|isolator|fuseSwitch/i.test(t)
        ? 2
        : /rc(cb|bo)|surge/i.test(t)
          ? 3
          : /breaker|fuse/i.test(t)
            ? 4
            : /Bar$/.test(t)
              ? 6
              : 5;
const GAP = 1.1, // wiring space between the board rows
  COLUMN = 0.7,
  LANE = 0.1;
export function wallLayout(components, wires) {
  const order = (a, b) => (a.x ?? 0) - (b.x ?? 0) || a.id.localeCompare(b.id);
  const devices = components.map((c) => ({ ...c, zone: wallZone(c.type) })).sort(order);
  const zone = (...names) => devices.filter((c) => names.includes(c.zone));
  const positions = new Map(),
    drops = new Map();
  // --- distribution board: rows from the top down, a gutter above, between and below them
  const rows = [];
  for (const c of zone('board').sort(
    (a, b) => boardRank(a.type) - boardRank(b.type) || order(a, b),
  )) {
    const rank = boardRank(c.type),
      last = rows.at(-1);
    if (last?.rank === rank && last.width + c.width < 9) {
      last.items.push(c);
      last.width += c.width + 0.35;
    } else rows.push({ rank, items: [c], width: c.width });
  }
  const tallest = (list, least) => Math.max(least, ...list.map((c) => c.height));
  const boardWidth = rows.length ? Math.max(3.4, ...rows.map((r) => r.width)) + 1 : 0,
    boardHeight = rows.length ? rows.reduce((h, r) => h + tallest(r.items, 0) + GAP, GAP) : 0;
  const switchY = 5,
    outletY = 1.75;
  // The trunking is above the switches and, when there is a board, not above its top.
  const trunkY = switchY + tallest(zone('switch', 'outlet'), 1.8) / 2 + 1.7;
  const lampY = trunkY + 1.45 + tallest(zone('lamp', 'box'), 1.6) / 2;
  const roomTop = lampY + tallest(zone('lamp', 'box'), 1.6) / 2 + 1.1;
  const boardBottom = Math.max(1, Math.min(2.4, (roomTop - boardHeight) / 2)),
    boardTop = boardBottom + boardHeight,
    boardX = 0.8,
    riserX = rows.length ? boardX + boardWidth + 0.75 : 0.6;
  const gutters = [];
  let y = boardTop;
  for (const row of rows) {
    gutters.push(y - GAP / 2);
    y -= GAP;
    const h = tallest(row.items, 0),
      span = row.items.reduce((n, c) => n + c.width + 0.35, -0.35);
    let x = boardX + (boardWidth - span) / 2;
    for (const c of row.items) {
      positions.set(c.id, { zone: 'board', x: x + c.width / 2, y: y - h / 2, z: 0 });
      x += c.width + 0.35;
    }
    y -= h;
  }
  if (rows.length) gutters.push(y - GAP / 2);
  // --- room: a column holds one lamp above the trunking and one switch or socket below it
  const columns = [];
  const put = (list, above) => {
    let at = 0;
    for (const c of list) {
      while (columns[at]?.[above ? 'up' : 'down']) at++;
      (columns[at] ??= {})[above ? 'up' : 'down'] = c;
      at++;
    }
  };
  put([...zone('ground'), ...zone('switch', 'outlet')], false);
  // A lamp keeps the drawing order; an earth rod column has nothing above it.
  if (zone('ground').length) for (let i = 0; i < zone('ground').length; i++) columns[i].up = null;
  let slot = zone('ground').length;
  for (const c of zone('lamp', 'box')) (columns[slot++] ??= {}).up = c;
  let edge = riserX + 1.1;
  for (const { up, down } of columns) {
    const w = Math.max(up?.width || 0, down?.width || 0, 1.4),
      x = edge + w / 2;
    if (up) positions.set(up.id, { zone: up.zone, x, y: lampY, z: 0 });
    if (down)
      positions.set(down.id, {
        zone: down.zone,
        x,
        y: { switch: switchY, outlet: outletY, ground: down.height / 2 + 0.12 }[down.zone],
        z: 0,
      });
    edge += w + COLUMN;
  }
  const width = Math.max(edge + 0.4, 9),
    height = Math.max(roomTop, boardTop + 0.9);
  // Lanes in each conduit: one per wire end at the device.
  const byKey = new Map();
  for (const c of devices) for (const t of c.terminals) byKey.set(t.key, c);
  const lanes = new Map();
  for (const w of wires)
    for (const key of [w.from, w.to]) {
      const c = byKey.get(key);
      if (!c || positions.get(c.id).zone === 'board') continue;
      if (!drops.has(c.id)) drops.set(c.id, { device: c, count: 0 });
      lanes.set(w.id + ':' + key, drops.get(c.id).count++);
    }
  let reach = riserX;
  for (const id of drops.keys()) reach = Math.max(reach, positions.get(id).x + 0.4);
  return {
    kind: 'wall',
    width,
    height,
    positions,
    drops,
    lanes,
    byKey,
    trunkY,
    reach,
    riserX,
    gutters,
    exits: new Map(),
    board: rows.length
      ? {
          x: boardX,
          width: boardWidth,
          bottom: boardBottom,
          top: boardTop,
          supplyOnly: zone('board').every((c) => c.type === 'incomingStrip'),
        }
      : null,
    direction: [0.2, 0.13, 1],
  };
}

const laneOf = (n, count) => (n - (count - 1) / 2) * LANE;
export function wallRoute(layout, w, index, a, b, V) {
  const { positions, drops, lanes, byKey, trunkY, riserX, gutters } = layout;
  const spread = ((index % 6) - 2.5) * 0.095,
    depth = 0.2 + (Math.floor(index / 6) % 3) * 0.1,
    level = trunkY + spread,
    riser = riserX + spread;
  // From a terminal to the trunking, or to the riser beside the board.
  function lead(t, key) {
    const c = byKey.get(key),
      p = positions.get(c.id),
      front = Math.max(t.z + 0.22, 0.6);
    if (p.zone === 'board') {
      const outward = gutters.filter((g) => Math.sign(g - p.y) === Math.sign(t.y - p.y || 1)),
        gutter = (outward.length ? outward : gutters).reduce((n, g) =>
          Math.abs(g - t.y) < Math.abs(n - t.y) ? g : n,
        );
      const y = gutter + spread;
      return {
        board: true,
        gutter,
        run: [t, V(t.x, t.y, front), V(t.x, y, front), V(t.x, y, depth)],
      };
    }
    const side = Math.sign(trunkY - p.y),
      near = p.y + side * (c.height / 2 + 0.3),
      x = p.x + laneOf(lanes.get(w.id + ':' + key), drops.get(c.id).count),
      run = [t, V(t.x, t.y, front)];
    // Terminals on the far side go round the edge of the device.
    if ((t.y - p.y) * side < -0.15) {
      const edge = p.x + (t.x < p.x ? -1 : 1) * (c.width / 2 + 0.16 + Math.abs(x - p.x));
      run.push(V(edge, t.y, front), V(edge, near, front));
    } else run.push(V(t.x, near, front));
    run.push(V(x, near, front), V(x, near, depth), V(x, level, depth));
    return { board: false, run };
  }
  const from = lead(a, w.from),
    to = lead(b, w.to);
  for (const end of [from, to])
    if (end.board && !(from.board && to.board && from.gutter === to.gutter)) {
      end.run.push(V(riser, end.run.at(-1).y, depth));
      if (!(from.board && to.board)) end.run.push(V(riser, level, depth));
    }
  return [...from.run, ...to.run.reverse()];
}

export function drawWall(layout, frame, floor, kit, legend) {
  const { width: w, height: h, positions, drops, trunkY, reach, riserX, board } = layout;
  const plaster = 0xe9e4d8,
    skirting = 0xf6f4ee,
    pvc = 0xf7f7f2,
    pvcShade = 0xd3d2c8,
    metal = 0x9aa8b1;
  const box = (...v) => kit.box(frame, ...v);
  box(plaster, w / 2, h / 2, -0.26, w, h, 0.4).name = 'wall';
  box(skirting, w / 2, 0.24, -0.03, w, 0.48, 0.1);
  box(skirting, w / 2, h - 0.12, 0.02, w, 0.24, 0.2);
  // Floor boards in front of the wall; not part of the camera fit.
  for (let i = 0; i < 6; i++)
    kit.box(floor, i % 2 ? 0x9a7550 : 0xa57f58, w / 2, -0.09, 0.62 + i * 1.02, w, 0.16, 1);
  // Open trunking: a back plate and two lips, so every conductor stays visible.
  function channel(x, y, length, size, vertical) {
    if (length < 0.05) return;
    const put = (color, along, across, z, l, s, d) =>
      box(
        color,
        x + (vertical ? across : along),
        y + (vertical ? along : across),
        z,
        vertical ? s : l,
        vertical ? l : s,
        d,
      );
    put(pvc, 0, 0, -0.02, length, size, 0.08);
    for (const side of [-1, 1])
      put(pvcShade, 0, side * (size / 2 - 0.03), 0.17, length, 0.06, 0.36);
  }
  const start = board ? riserX - 0.42 : riserX;
  if (drops.size) channel((start + reach) / 2, trunkY, reach - start, 0.84, false);
  for (const [id, { device, count }] of drops) {
    const p = positions.get(id),
      side = Math.sign(p.y - trunkY),
      from = trunkY + side * 0.42,
      to = p.y - side * (device.height / 2 + 0.12);
    channel(p.x, (from + to) / 2, Math.abs(to - from), count * LANE + 0.24, true);
  }
  if (board) {
    const mid = (board.top + board.bottom) / 2,
      cx = board.x + board.width / 2,
      bh = board.top - board.bottom;
    box(0x7f8d97, cx, mid, -0.04, board.width, bh, 0.1).name = 'distribution-board';
    for (const s of [-1, 1]) {
      box(metal, cx + (s * board.width) / 2, mid, 0.42, 0.1, bh + 0.1, 1);
      box(metal, cx, mid + (s * bh) / 2, 0.42, board.width, 0.1, 1);
    }
    const plate = legend(
      frame,
      board.supplyOnly ? 'SUPPLY' : 'DISTRIBUTION BOARD',
      cx,
      board.top + 0.32,
      0.06,
      3,
      0.36,
    );
    if (plate) plate.rotation.x = Math.PI / 2;
    const low = Math.min(board.bottom + 0.2, trunkY),
      high = Math.max(board.top - 0.2, trunkY);
    channel(riserX, (low + high) / 2, high - low, 0.84, true);
  }
  for (const [id, { device }] of drops)
    if (device.zone === 'ground') {
      // Inspection pit with soil at the foot of the wall for the earth rod.
      const p = positions.get(id);
      box(0xb9b6ab, p.x, 0.03, 0.55, device.width + 0.9, 0.2, 1.6);
      box(0x6b4f35, p.x, 0.07, 0.55, device.width + 0.5, 0.2, 1.2);
    }
}
