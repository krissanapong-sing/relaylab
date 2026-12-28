// Logic module: a small programmable controller of the kind used in control cabinets, with
// 8 inputs, 4 transistor outputs (+24 V) and a program of function blocks. The program is
// evaluated in scans, one per simulation step: read the inputs, work out the blocks, set the
// outputs. Block behaviour after the function blocks of FluidSIM's digital module and of
// common logic modules: an unused input of AND / NAND counts as 1, of the other gates as 0.
export const INPUTS = 8,
  OUTPUTS = 4,
  MAX_BLOCKS = 24;
const gate = (name, sign, th, pins = 4) => ({
  name,
  sign,
  th,
  pins: Array.from({ length: pins }, () => ''),
});
export const BLOCKS = {
  and: gate('AND', '&amp;', 'เอาต์พุตเป็น 1 เมื่ออินพุตที่ใช้ทุกช่องเป็น 1'),
  or: gate('OR', '≥1', 'เอาต์พุตเป็น 1 เมื่ออินพุตอย่างน้อยหนึ่งช่องเป็น 1'),
  not: { ...gate('NOT', '1', 'กลับสถานะ: อินพุต 0 ได้ 1 และอินพุต 1 ได้ 0', 1), inverted: true },
  nand: {
    ...gate('NAND', '&amp;', 'ตรงข้ามกับ AND: เป็น 0 เฉพาะเมื่ออินพุตที่ใช้ทุกช่องเป็น 1'),
    inverted: true,
  },
  nor: { ...gate('NOR', '≥1', 'ตรงข้ามกับ OR: เป็น 1 เฉพาะเมื่ออินพุตทุกช่องเป็น 0'), inverted: true },
  xor: gate('XOR', '=1', 'เป็น 1 เมื่ออินพุตสองช่องมีสถานะต่างกัน', 2),
  rs: {
    name: 'RS latch',
    sign: 'RS',
    th: 'S เป็น 1 เอาต์พุตค้างที่ 1 จนกว่า R เป็น 1 · ถ้า S และ R เป็น 1 พร้อมกัน R ชนะ',
    pins: ['S', 'R'],
  },
  ton: {
    name: 'On-delay',
    sign: 'TON',
    th: 'Trg เป็น 1 ต่อเนื่องครบเวลา T เอาต์พุตจึงเป็น 1 · Trg เป็น 0 เอาต์พุตดับทันที',
    pins: ['Trg'],
    time: true,
  },
  tof: {
    name: 'Off-delay',
    sign: 'TOF',
    th: 'Trg เป็น 1 เอาต์พุตเป็น 1 ทันที · Trg กลับเป็น 0 เอาต์พุตค้างต่อจนครบเวลา T · R ดับทันที',
    pins: ['Trg', 'R'],
    time: true,
  },
  pulse: {
    name: 'Pulse',
    sign: '1⎍',
    th: 'Trg เปลี่ยนจาก 0 เป็น 1 เอาต์พุตเป็น 1 นานเท่ากับ T แล้วดับเอง',
    pins: ['Trg'],
    time: true,
  },
  clock: {
    name: 'Clock',
    sign: '⎍⎍',
    th: 'ขณะ En เป็น 1 เอาต์พุตติดนาน T สลับกับดับนาน T (ไฟกะพริบ)',
    pins: ['En'],
    time: true,
  },
  counter: {
    name: 'Up counter',
    sign: 'CTR',
    th: 'นับเพิ่ม 1 ทุกครั้งที่ Cnt เปลี่ยนจาก 0 เป็น 1 · นับถึงค่าที่ตั้ง เอาต์พุตเป็น 1 · R ล้างค่าเป็น 0',
    pins: ['Cnt', 'R'],
    count: true,
  },
};
const REF = /^!?(I[1-8]|Q[1-4]|B([1-9]|1\d|2[0-4])|HI|LO)$/;
export const emptyProgram = () => ({ blocks: [], out: Array(OUTPUTS).fill('') });
export const newBlock = (id, type) => ({
  id,
  type,
  in: BLOCKS[type].pins.map(() => ''),
  ...(BLOCKS[type].time ? { time: 2 } : {}),
  ...(BLOCKS[type].count ? { preset: 3 } : {}),
});
export const freeId = (program) => {
  for (let id = 1; id <= MAX_BLOCKS; id++) if (!program.blocks.some((b) => b.id === id)) return id;
  return null;
};
// A clean copy of a stored program, or undefined when it is not valid.
export function readProgram(raw) {
  if (!raw || !Array.isArray(raw.blocks) || !Array.isArray(raw.out)) return undefined;
  if (raw.blocks.length > MAX_BLOCKS || raw.out.length !== OUTPUTS) return undefined;
  const ids = new Set(raw.blocks.map((b) => b?.id));
  const ref = (v) =>
    v === '' ||
    (typeof v === 'string' &&
      REF.test(v) &&
      (!/B/.test(v) || ids.has(Number(v.replace(/\D/g, '')))));
  const blocks = [];
  for (const b of raw.blocks) {
    if (!b || !Number.isInteger(b.id) || b.id < 1 || b.id > MAX_BLOCKS) return undefined;
    if (!Object.hasOwn(BLOCKS, b.type) || !Array.isArray(b.in)) return undefined;
    const t = BLOCKS[b.type];
    if (b.in.length !== t.pins.length || !b.in.every(ref)) return undefined;
    const block = { id: b.id, type: b.type, in: [...b.in] };
    if (t.time) {
      if (!Number.isFinite(b.time) || b.time < 0.1 || b.time > 3600) return undefined;
      block.time = b.time;
    }
    if (t.count) {
      if (!Number.isInteger(b.preset) || b.preset < 1 || b.preset > 9999) return undefined;
      block.preset = b.preset;
    }
    blocks.push(block);
  }
  if (ids.size !== blocks.length || !raw.out.every(ref)) return undefined;
  return { blocks, out: [...raw.out] };
}
export function removeBlock(program, id) {
  const clean = (v) => (v.replace('!', '') === 'B' + id ? '' : v);
  return {
    blocks: program.blocks.filter((b) => b.id !== id).map((b) => ({ ...b, in: b.in.map(clean) })),
    out: program.out.map(clean),
  };
}
// Blocks in the order of the signal, inputs first. A block fed back from a later one uses that
// block's value of the previous scan.
function scanOrder(blocks) {
  const map = new Map(blocks.map((b) => [b.id, b])),
    seen = new Set(),
    order = [];
  const visit = (b) => {
    if (seen.has(b.id)) return;
    seen.add(b.id);
    for (const v of b.in) if (v.includes('B')) visit(map.get(Number(v.replace(/\D/g, ''))));
    order.push(b);
  };
  blocks.forEach(visit);
  return order;
}
export const freshMemory = () => ({ v: {}, q: Array(OUTPUTS).fill(false), mem: {}, inputs: [] });
// One scan. inputs: 8 booleans; m: the memory of the last scan. Returns the new memory:
// v { blockId: output }, q [outputs], mem { blockId: { t, n, prev } }.
export function scan(program, inputs, m = freshMemory(), dt = 0) {
  const v = { ...m.v },
    mem = {};
  const read = (ref, unused = false) => {
    if (!ref) return unused;
    const not = ref[0] === '!',
      name = not ? ref.slice(1) : ref,
      n = Number(name.slice(1));
    const value =
      name === 'HI'
        ? true
        : name === 'LO'
          ? false
          : name[0] === 'I'
            ? !!inputs[n - 1]
            : name[0] === 'Q'
              ? !!m.q[n - 1]
              : !!v[n];
    return value !== not;
  };
  for (const b of scanOrder(program.blocks)) {
    const old = m.mem[b.id] ?? { t: 0, n: 0, prev: false },
      s = { ...old },
      used = b.in.some(Boolean),
      a = read(b.in[0]),
      r = read(b.in[1]),
      rising = a && !old.prev;
    let out = false;
    switch (b.type) {
      case 'and':
      case 'nand':
        out = used && b.in.every((p) => read(p, true)) !== (b.type === 'nand');
        break;
      case 'or':
      case 'nor':
        out = used && b.in.some((p) => read(p)) !== (b.type === 'nor');
        break;
      case 'xor':
        out = a !== r;
        break;
      case 'not':
        out = used && !a;
        break;
      case 'rs':
        out = !r && (a || !!m.v[b.id]);
        break;
      case 'ton':
        s.t = a ? Math.min(b.time, old.prev ? old.t + dt : 0) : 0;
        out = a && s.t >= b.time - 1e-9;
        break;
      case 'tof':
        s.t = a || !m.v[b.id] ? 0 : old.prev ? 0 : old.t + dt;
        out = !r && (a || (!!m.v[b.id] && s.t < b.time - 1e-9));
        if (!out) s.t = 0;
        break;
      case 'pulse':
        if (rising && !m.v[b.id]) {
          s.t = 0;
          out = true;
        } else if (m.v[b.id]) {
          s.t = old.t + dt;
          out = s.t < b.time - 1e-9;
        }
        if (!out) s.t = 0;
        break;
      case 'clock':
        s.t = a ? (old.prev ? old.t + dt : 0) : 0;
        out = a && Math.floor(s.t / b.time + 1e-9) % 2 === 0;
        break;
      case 'counter':
        if (r) s.n = 0;
        else if (rising) s.n = Math.min(9999, old.n + 1);
        out = s.n >= b.preset;
        break;
    }
    s.prev = a;
    v[b.id] = out;
    mem[b.id] = s;
  }
  return { v, mem, inputs: [...inputs], q: program.out.map((ref) => read(ref)) };
}

// ---- Function block diagram -------------------------------------------------------------
const ON = '#0a8f6e',
  OFF = '#6f8a94',
  INK = '#355761';
const label = (x, y, t, anchor = 'middle', size = 12, fill = INK, weight = 400) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-weight="${weight}" fill="${fill}">${t}</text>`;
// Drawn in columns from the inputs (left) to the outputs (right). A connection between
// neighbouring columns is a line; any other one (over several columns, or fed back) is a name
// tag at the pin, so no line runs through a block.
export function diagram(program, live = null) {
  const map = new Map(program.blocks.map((b) => [b.id, b])),
    depth = new Map();
  // Each block is worked out once; a connection back to a block still in work is feedback.
  const depthOf = (b) => {
    if (depth.has(b.id)) return depth.get(b.id);
    depth.set(b.id, 0);
    let d = 1;
    for (const v of b.in)
      if (v.includes('B')) d = Math.max(d, depthOf(map.get(Number(v.replace(/\D/g, '')))) + 1);
    depth.set(b.id, d);
    return d;
  };
  program.blocks.forEach((b) => depthOf(b));
  const last = Math.max(0, ...depth.values()) + 1,
    W = 92,
    source = new Map(),
    pins = [],
    body = [];
  // Every signal that crosses the gap into column d gets its own vertical lane there, and the gap
  // is made wide enough for all of them, so no lane runs through a box or on another lane.
  const lanes = new Map();
  for (let d = 1; d <= last; d++) {
    const refs =
      d === last
        ? program.out
        : program.blocks.filter((b) => depth.get(b.id) === d).flatMap((b) => b.in);
    lanes.set(d, [
      ...new Set(
        refs
          .filter(Boolean)
          .map((v) => v.replace('!', ''))
          .filter((v) =>
            v[0] === 'I' ? d === 1 : v[0] === 'B' && depth.get(Number(v.slice(1))) === d - 1,
          ),
      ),
    ]);
  }
  const columns = [0];
  for (let d = 1; d <= last; d++) {
    const from = d === 1 ? 46 : columns[d - 1] + W + 8,
      room = 58 + 7 * (lanes.get(d).length - 1);
    columns.push(from + Math.max(d === 1 ? 64 : 100, room));
  }
  const value = (name) =>
    !live
      ? false
      : name === 'HI'
        ? true
        : name[0] === 'I'
          ? !!live.inputs[name.slice(1) - 1]
          : name[0] === 'Q'
            ? !!live.q[name.slice(1) - 1]
            : name[0] === 'B'
              ? !!live.v[name.slice(1)]
              : false;
  const used = [
    ...new Set(
      program.blocks
        .filter((b) => depth.get(b.id) === 1)
        .flatMap((b) => b.in)
        .concat(last === 1 ? program.out : [])
        .map((v) => v.replace('!', ''))
        .filter((v) => v[0] === 'I'),
    ),
  ].sort();
  const box = (x, y, w, h, on, extra = '') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${on ? '#d9f4ea' : '#fff'}" stroke="${on ? ON : INK}" stroke-width="${on ? 2 : 1.4}"/>${extra}`;
  let bottom = 34 + used.length * 40;
  for (let d = 1; d < last; d++) {
    let y = 16;
    for (const b of program.blocks.filter((v) => depth.get(v.id) === d)) {
      const t = BLOCKS[b.type],
        shown = t.pins[0]
          ? t.pins.map((_, i) => i)
          : t.pins
              .map((_, i) => i)
              .filter((i) => b.in[i] || i < Math.max(1, b.in.filter(Boolean).length)),
        h = 34 + shown.length * 22 + (t.time || t.count ? 16 : 0),
        x = columns[d],
        on = value('B' + b.id),
        m = live?.mem[b.id];
      body.push(
        box(x, y, W, h, on) +
          label(x + W / 2, y + 17, t.sign, 'middle', 14, INK, 700) +
          label(x + W - 6, y + 32, 'B' + b.id, 'end', 11, '#08776e', 700) +
          (t.time
            ? label(
                x + W / 2,
                y + h - 7,
                (m?.t ? m.t.toFixed(1) + ' / ' : '') + b.time + ' s',
                'middle',
                11,
              )
            : t.count
              ? label(x + W / 2, y + h - 7, (m?.n || 0) + ' / ' + b.preset, 'middle', 11)
              : ''),
      );
      shown.forEach((i, n) => {
        const py = y + 36 + n * 22;
        pins.push({ ref: b.in[i], x, y: py, d });
        if (t.pins[i]) body.push(label(x + 6, py + 4, t.pins[i], 'start', 11));
      });
      source.set('B' + b.id, { x: x + W + (t.inverted ? 8 : 0), y: y + h / 2, d });
      y += h + 18;
    }
    bottom = Math.max(bottom, y);
  }
  program.out.forEach((ref, i) => {
    const x = columns[last],
      y = 34 + i * 40,
      name = 'Q' + (i + 1);
    pins.push({ ref, x, y, d: last });
    body.push(
      box(x, y - 12, 40, 24, value(name), label(x + 20, y + 4, name, 'middle', 12, INK, 600)),
    );
  });
  bottom = Math.max(bottom, 34 + OUTPUTS * 40);
  used.forEach((name, i) => source.set(name, { x: 46, y: 34 + i * 40, d: 0 }));
  // A signal leaves its box a few units higher or lower when it would lie on the line into
  // another signal's pin.
  for (const [name, s] of source) {
    const others = pins.filter((p) => p.d === s.d + 1 && p.ref && p.ref.replace('!', '') !== name),
      free = (y) => others.every((p) => Math.abs(p.y - y) >= 5);
    s.y = [0, 5, -5, 3, -3, 7, -7].map((o) => s.y + o).find(free) ?? s.y;
    if (s.d === 0)
      body.push(
        box(8, s.y - 12, 38, 24, value(name), label(27, s.y + 4, name, 'middle', 12, INK, 600)),
      );
    else if (BLOCKS[map.get(Number(name.slice(1))).type].inverted)
      body.push(`<circle cx="${s.x - 4}" cy="${s.y}" r="4" fill="#fff" stroke="${INK}"/>`);
  }
  const wires = pins.map(({ ref, x, y, d }) => {
    if (!ref) return `<path d="M${x - 8} ${y}H${x}" stroke="#b9c8ce" stroke-width="1.4"/>`;
    const not = ref[0] === '!',
      name = ref.replace('!', ''),
      from = source.get(name),
      on = value(name),
      colour = on ? ON : OFF,
      end = not ? x - 8 : x,
      circle = not
        ? `<circle cx="${x - 4}" cy="${y}" r="4" fill="#fff" stroke="${INK}" stroke-width="1.4"/>`
        : '';
    if (!from || from.d !== d - 1)
      return (
        `<path d="M${x - 14} ${y}H${end}" stroke="${colour}" stroke-width="${on ? 2.4 : 1.6}"/>` +
        `<rect x="${x - 44}" y="${y - 9}" width="30" height="18" rx="9" fill="${on ? '#d9f4ea' : '#eef3f5'}" stroke="${colour}"/>` +
        label(x - 29, y + 4, name, 'middle', 11) +
        circle
      );
    // One vertical lane per source in the gap between two columns.
    const lane = x - 52 - lanes.get(d).indexOf(name) * 7; // left of the name tags
    return (
      `<path d="M${from.x} ${from.y}H${lane}V${y}H${end}" stroke="${colour}" stroke-width="${on ? 2.4 : 1.6}"/>` +
      circle
    );
  });
  const width = columns[last] + 56;
  return `<svg viewBox="0 0 ${width} ${bottom + 6}" width="${width}" height="${bottom + 6}" fill="none" stroke-linejoin="round" font-family="Inter, IBM Plex Sans Thai, sans-serif" role="img" aria-label="Function block diagram">${wires.join('')}${body.join('')}</svg>`;
}
