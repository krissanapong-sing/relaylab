import {
  steps as moreSteps,
  names as moreNames,
  moreKind,
  stepText,
  moreLive,
  moreState,
  moreControls,
  moreLocal,
  moreReadings,
  moreNote,
  moreDrawings,
  moreSymbol,
} from './how-it-works-more.js?v=fb849156';
// Verbatim teaching steps from docs/how-it-works/spec.md.
export const steps = {
  valve32: [
    'สปริงดันลิ้นไว้ ทางลม P ถูกปิด ลมจาก A ระบายออกที่ R',
    'เมื่อกดตัวขับ ลิ้นเลื่อนอัดสปริง ทาง P ต่อกับ A ลมไปยังอุปกรณ์',
    'ปล่อยตัวขับ สปริงดันลิ้นกลับ ลมที่ค้างใน A ระบายทิ้งที่ R',
  ],
  valve52: [
    'ลมจาก P ไปที่ B อีกด้านของกระบอกสูบ (A) ระบายออกทาง R',
    'ลิ้นเลื่อนไปอีกตำแหน่ง ลม P ไปที่ A และ B ระบายออกทาง S',
    'ไม่มีสปริง ลิ้นจึงค้างตำแหน่งเดิมจนมีสัญญาณจากอีกด้าน (วาล์วหน่วยความจำ)',
  ],
  double: [
    'แรงจากแรงดัน × พื้นที่ด้านหัวลูกสูบ (A) มากกว่าแรงด้านก้านสูบ ลูกสูบจึงเคลื่อนออก ลม/น้ำมันอีกด้านไหลออกทาง B',
    'จ่ายเข้าที่ B ลูกสูบเคลื่อนกลับ พื้นที่ด้านก้านสูบเล็กกว่า จึงหดกลับเร็วกว่า (ไฮดรอลิก) แต่แรงน้อยกว่า',
    'ลูกสูบสุดระยะ แรงดันขึ้นจนเท่าค่าที่ตั้ง (ไฮดรอลิก: วาล์วนิรภัยเปิด)',
  ],
  oneWay: [
    'ลูกบอลกันกลับปิด ลม/น้ำมันต้องผ่านช่องแคบที่ปรับด้วยสกรู จึงไหลช้าลง',
    'ไหลย้อนทาง ลูกบอลถูกดันเปิด ไหลผ่านได้สะดวก ไม่ถูกหรี่',
  ],
  valve43: [
    'ไม่จ่ายไฟ สปริงสองข้างดันลิ้นไว้ตรงกลาง',
    'จ่ายไฟ Y1 ลิ้นเลื่อน น้ำมัน P ไป A และ B ไหลกลับถังทาง T',
    'จ่ายไฟ Y2 น้ำมัน P ไป B และ A ไหลกลับถังทาง T',
  ],
  relief: [
    'แรงดันยังต่ำกว่าแรงสปริง ลิ้นปิด น้ำมันทั้งหมดไปที่วงจร',
    'แรงดัน × พื้นที่ลิ้น เท่ากับแรงสปริง ลิ้นยกเปิด น้ำมันส่วนเกินไหลกลับถัง',
    'ลูกสูบสุดระยะ น้ำมันทั้งหมดจากปั๊มไหลผ่านวาล์วนิรภัย แรงดันค้างที่ค่าที่ตั้ง',
  ],
  relay: [
    'ไม่มีไฟที่คอยล์ สปริงดึงแกนเหล็กไว้ หน้าสัมผัส NO เปิด NC ปิด',
    'จ่ายไฟ A1–A2 เกิดสนามแม่เหล็ก ดึงแกนเหล็ก NO ต่อ NC ตัด (NC ตัดก่อน NO ต่อ)',
    'ตัดไฟ สนามแม่เหล็กหาย สปริงดึงกลับ หน้าสัมผัสกลับสภาพเดิม',
  ],
  shuttle: [
    'ไม่มีลมเข้าทั้งสองทาง ลูกบอลอยู่ที่เดิม ทาง A ไม่มีลม',
    'ลมเข้าที่ X ดันลูกบอลไปปิดทาง Y ลมจาก X ไหลไปที่ A',
    'ลมเข้าที่ Y ดันลูกบอลไปปิดทาง X ลมจาก Y ไหลไปที่ A (เข้าทางใดทางหนึ่งก็ได้ คือฟังก์ชัน OR)',
  ],
  twoPressure: [
    'ลมเข้าทางเดียว (X หรือ Y) ดันแกนเลื่อนไปปิดทางเข้านั้นเอง ทาง A ไม่มีลม',
    'ลมเข้าทั้ง X และ Y แกนเลื่อนปิดได้เพียงทางเดียว ลมอีกทางผ่านไปที่ A (ฟังก์ชัน AND)',
    'ถ้าแรงดันสองทางไม่เท่ากัน ลมทางที่แรงดันต่ำกว่าเป็นทางที่ผ่านไปที่ A',
  ],
  quickExhaust: [
    'ลมจาก P ดันแผ่นซีลปิดทางระบาย R ลมไหลผ่านขอบซีลไปที่ A',
    'ตัดลมที่ P ลมใน A ดันแผ่นซีลกลับไปปิด P และเปิดทาง R ลมจึงระบายออกได้เร็วโดยไม่ต้องย้อนผ่านวาล์ว',
  ],
  timeDelay: [
    'ยังไม่มีสัญญาณนำ ถังเล็กไม่มีลม วาล์ว 3/2 ปิดทาง P และ A ระบายออกที่ R',
    'มีสัญญาณนำ ลมไหลผ่านวาล์วปรับอัตราไหลเข้าถังเล็กทีละน้อย ยิ่งหรี่มากยิ่งใช้เวลานาน',
    'เมื่อแรงดันในถังสูงพอ (ครบเวลาหน่วง) ลิ้นวาล์ว 3/2 เลื่อน ทาง P ต่อกับ A',
    'ตัดสัญญาณนำ ลมในถังระบายออกเร็วผ่านเช็กวาล์ว วาล์วกลับตำแหน่งเดิมเกือบทันที',
  ],
  single: [
    'จ่ายลมหรือน้ำมันเข้าที่ A แรงดัน × พื้นที่ลูกสูบชนะแรงสปริงหรือแรงภาระ ลูกสูบจึงเคลื่อนออก',
    'ระบาย A ออก สปริง (หรือแรงภายนอกในงานไฮดรอลิก) ดันลูกสูบกลับ อากาศหรือน้ำมันไหลออกทาง A',
    'ลูกสูบสุดระยะ ค้างอยู่ตราบที่ยังมีแรงดันที่ A',
  ],
  ...moreSteps,
};
const centres = {
  Closed: [],
  'Pump recirculation': ['PT'],
  H: ['PABT'],
  'Power lines exhausted': ['ABT'],
  'By-pass': ['PAB'],
};
const notes = {
  Closed: 'ปั๊มต้องระบายผ่านวาล์วนิรภัย',
  'Pump recirculation': 'ปั๊มไหลกลับถังแรงดันต่ำ ประหยัดพลังงาน',
  H: 'ลูกสูบเคลื่อนได้อิสระและปั๊มไหลกลับถัง',
  'Power lines exhausted': 'ใช้คู่กับ pilot check ค้างภาระ',
};
const names = {
  valve32: '3/2 directional valve',
  valve52: '5/2 directional valve',
  double: 'Double-acting cylinder',
  oneWay: 'One-way flow control',
  valve43: '4/3 directional valve',
  relief: 'Pressure relief valve',
  relay: 'Relay / contactor',
  shuttle: 'Shuttle valve (OR)',
  twoPressure: 'Two-pressure valve (AND)',
  quickExhaust: 'Quick exhaust valve',
  timeDelay: 'Time delay valve',
  single: 'Single-acting cylinder',
  ...moreNames,
};
export const mechanism = (type) =>
  ({ flowControl: 'oneWay', powerUnit: 'relief', coil: 'relay', contactor: 'relay' })[type] || type;
// A part of the third set (how-it-works-more.js) or a mechanism of the first two sets.
const cardOf = (c) => moreKind(c) || mechanism(c.type);
const clamp = (n) => Math.min(1, Math.max(0, n));
const rest = (c) => (c.leftSpring && !c.rightSpring ? 0 : 1);
export function liveState(page, c, s, doc = {}, net = {}) {
  const id = c.id,
    air = page === 'air',
    p = (i) => s.pressure?.[id + ':' + i] ?? 0;
  const pressure = Array.from({ length: 5 }, (_, i) => p(i));
  const common = {
    pressure,
    ports: net.ports,
    flow: s.flow,
    live: true,
    colours: net.pipeColour ? pressure.map((p) => net.pipeColour(p, true, net.relief)) : null,
  };
  if (moreKind(c)) return moreLive(page, c, s, doc, net, common);
  switch (mechanism(c.type)) {
    case 'relay':
      return { on: !!(air ? s.relay?.[c.label?.toUpperCase()] : s.tags?.[c.tag]) };
    case 'valve32':
    case 'valve52':
      return { ...common, cell: s.valve?.[id] ?? rest(c), signal: net.signal };
    case 'valve43':
      return { ...common, cell: s.cell?.[id] ?? 'C' };
    case 'double':
    case 'single':
      return {
        ...common,
        x: air ? (s.position?.[id] ?? 0) : (s.x?.[id] ?? 0) / c.stroke,
        v: air ? (s.motion?.[id] ?? 0) : (s.v?.[id] ?? 0),
      };
    case 'shuttle':
    case 'twoPressure':
    case 'quickExhaust':
      return { ...common, logic: s.logic?.[id] };
    case 'timeDelay': {
      const pilot = id + ':3'; // left pilot port (12)
      return {
        ...common,
        cell: s.valve?.[id] ?? rest(c),
        fill: clamp((s.timer?.[id] || 0) / (c.delay || 1)),
        pilot: !!s.pilot?.[pilot] && net.ports?.[pilot] !== 'vent',
      };
    }
    case 'relief': {
      const unit = c.type === 'powerUnit';
      const pump = unit
        ? c.flow
        : doc.components?.reduce(
            (q, a) => q + (['pump', 'powerUnit'].includes(a.type) ? (s.flow?.[a.id] ?? a.flow) : 0),
            0,
          );
      const flow = s.flow?.[id + (unit ? ':relief' : '')] || 0;
      return { ...common, p: p(0), lift: pump ? clamp(flow / pump) : 0 };
    }
    case 'oneWay': {
      let q = s.flow?.[id];
      if (air) {
        const w = doc.wires?.find((w) => w.a[0] === id || w.b[0] === id);
        const dir = w && net.wireFlow?.[w.id];
        if (dir) q = dir * ((w.a[0] === id ? w.a[1] === 1 : w.b[1] === 0) ? 1 : -1);
      }
      return { ...common, q: q ?? p(0) - p(1) };
    }
  }
}
function spool(c, d, s, p, ports, lands, shift, paths) {
  let body = rect(54, 44, 452, 128, hatch, 9) + rect(68, 80, 424, 56, paper, 3);
  for (const [name, x, top, index] of ports) {
    const a = top ? 34 : 184,
      b = top ? 81 : 135;
    const group = d.paths.find((g) => g.includes(name));
    const status = s.ports?.[c.id + ':' + index];
    const color = !group
      ? p.idle
      : status
        ? { supply: p.feed, vent: p.out, trapped: p.idle }[status] || p.idle
        : (s.colours?.[index] ?? (group.includes('P') ? p.feed : p.out));
    body +=
      line(`M${x} ${a}V${b}`, ink, 22) +
      line(`M${x} ${a}V${b}`, paper, 18) +
      wash(`M${x} ${a}V${b}`, color, 18) +
      label(x, top ? 24 : 205, portWords(c.type, name));
  }
  const left = 112 + shift,
    right = 448 + shift;
  const rod =
    rect(112, 102, 336, 12) +
    lands
      .map(([x, w]) => rect(x - w / 2, 80, w, 56, steel, 2) + rect(x - w / 2 + 3, 81, 4, 54, seal))
      .join('');
  body += motion(shift, 0, rod);
  if (c.leftSpring) body += spring(69, 108, left - 69);
  if (c.rightSpring) body += spring(right, 108, 491 - right);
  for (const [side, dir, edge] of [
    ['left', -1, left],
    ['right', 1, right],
  ]) {
    const kind = c[side + 'Act'];
    if (!kind || kind === 'none' || kind === 'None') continue;
    body +=
      line(`M${edge} 108H${dir < 0 ? 50 : 510}`, ink, 3) +
      drive(
        kind,
        dir < 0 ? 50 : 510,
        dir,
        (s.signal !== false && d.cell === (dir < 0 ? 0 : 1)) || d.cell === (dir < 0 ? 'L' : 'R'),
      );
  }
  return (
    body +
    paths
      .map(([pair, path]) => {
        const rate = s.flow?.[c.id + ':' + pair];
        const color =
          s.colours?.[ports.find(([letter]) => letter === pair[0])[3]] ??
          (pair.startsWith('P') ? p.feed : p.out);
        const blind =
          s.ports &&
          ports.some(
            ([name, , , index]) => pair.includes(name) && s.ports[c.id + ':' + index] === 'trapped',
          );
        if (blind || Math.abs(rate) < 1e-6) return wash(path, p.idle, 10);
        const bore =
          pair === 'PT' && c.centre === 'Pump recirculation' ? line(path, paper, 10) : '';
        return bore + wash(path, color, 10) + arrow(path, color, rate < 0);
      })
      .join('')
  );
}
function valve32(c, d, s, p) {
  const supply = d.paths.includes('PA');
  return spool(
    c,
    d,
    s,
    p,
    [
      ['P', 224, false, 0],
      ['A', 288, true, 1],
      ['R', 352, false, 2],
    ],
    [
      [160, 28],
      [288, 28],
      [420, 26],
    ],
    d.move * 32,
    [[d.paths[0], supply ? 'M224 173V94H288V42' : 'M288 42V93H352V176']],
  );
}
// Along the bore: R(5), A(4), P(1), B(2), S(3). The last field is the
// simulator port index. Derive the arrows and land pitch from the same ports.
export function valve52Geometry(d) {
  const ports = [
    ['R', 152, false, 4],
    ['A', 216, true, 3],
    ['P', 280, false, 0],
    ['B', 344, true, 1],
    ['S', 408, false, 2],
  ];
  const pitch = ports[1][1] - ports[0][1];
  const lands = ports.filter(([, , top]) => !top).map(([, x]) => [x, 24]);
  const routes = d.paths.map((pair) => {
    const [, x, top] = ports.find(([name]) => name === pair[0]);
    const [, end] = ports.find(([name]) => name === pair[1]);
    return [pair, `M${x} ${top ? 42 : 176}V92H${end}V${top ? 176 : 42}`];
  });
  return { ports, lands, shift: (d.move * pitch) / 2, routes };
}
function valve52(c, d, s, p) {
  const { ports, lands, shift, routes } = valve52Geometry(d);
  return spool(c, d, s, p, ports, lands, shift, routes);
}
function valve43(c, d, s, p) {
  const routes = {
    PA: 'M280 176V92H216V42',
    BT: 'M344 42V92H408V176',
    PB: 'M280 176V92H344V42',
    AT: 'M216 42V92H152V176',
  };
  const centre = c.centre || 'Closed';
  const ports = [
    ['T', 152, false, 1],
    ['A', 216, true, 2],
    ['P', 280, false, 0],
    ['B', 344, true, 3],
    ['T', 408, false, 1],
  ];
  let lands = [
      [152, 26],
      [280, 26],
      [408, 26],
    ],
    paths = d.paths.map((pair) => [pair, routes[pair]]);
  if (!d.move) {
    // Two return windows lead to the common T gallery.
    switch (centre) {
      case 'Closed':
        lands = [
          [184, 96],
          [280, 30],
          [376, 96],
        ];
        break;
      case 'Pump recirculation':
        lands = [
          [216, 32],
          [344, 32],
          [442, 22],
        ];
        paths = [['PT', 'M280 176V108H408V176']];
        break;
      case 'H':
        lands = [
          [120, 22],
          [440, 22],
        ];
        paths = [
          ['PT', 'M280 176V94H408V176'],
          ['PA', 'M280 94H216V42'],
          ['PB', 'M344 94V42'],
          ['AT', 'M216 94H152V176'],
        ];
        break;
      case 'Power lines exhausted':
        paths = [
          ['AT', routes.AT],
          ['BT', routes.BT],
        ];
        lands = [
          [120, 22],
          [280, 32],
          [440, 22],
        ];
        break;
      case 'By-pass':
        paths = [
          ['PA', routes.PA],
          ['PB', 'M280 92H344V42'],
        ];
        lands = [
          [152, 30],
          [408, 30],
        ];
        break;
    }
  }
  return (
    spool(
      { ...c, leftAct: 'Solenoid', rightAct: 'Solenoid', leftSpring: true, rightSpring: true },
      d,
      s,
      p,
      ports,
      lands,
      d.move * 32,
      paths,
    ) +
    label(31, 72, 'Y1') +
    label(529, 72, 'Y2')
  );
}
const positionText = (c, d, page) =>
  page === 'oil' ? (d.move * c.stroke).toFixed(1) + ' mm' : Math.round(d.move * 100) + '%';
function double(c, d, s, p) {
  const pos = 164 * d.move,
    a = 100 + pos,
    b = a + 34;
  const feedA = d.step === 0,
    feedB = d.step === 1;
  const color = (i, feed) =>
    s.live
      ? (s.colours?.[i] ??
        { supply: p.feed, vent: p.out, trapped: p.idle }[s.ports?.[c.id + ':' + i]] ??
        p.idle)
      : feed
        ? p.feed
        : d.paths.length
          ? p.out
          : p.idle;
  const A = color(0, feedA),
    B = color(1, feedB);
  return (
    rect(26, 57, 318, 102, hatch, 6) +
    rect(53, 73, 265, 70, paper) +
    rect(53, 73, a - 53, 70, A + '40').replace('<rect', '<rect class="hi-chamber"') +
    rect(b, 73, 318 - b, 70, B + '40').replace('<rect', '<rect class="hi-chamber"') +
    [74, 306]
      .map(
        (x, i) =>
          line(`M${x} 39V75`, paper, 18) +
          wash(`M${x} 39V75`, i ? B : A) +
          label(x, 26, i ? 'B' : 'A'),
      )
      .join('') +
    rect(321, 90, 14, 36, seal) +
    motion(pos, 0, rect(134, 99, 250, 18) + rect(100, 73, 34, 70) + rect(110, 73, 12, 70, seal)) +
    (d.paths.length
      ? arrow(feedA ? 'M74 40V99' : 'M74 99V40', A) + arrow(feedB ? 'M306 40V94' : 'M306 94V40', B)
      : '') +
    circle(178, 191, 22, A + '77') +
    label(141, 196, 'A') +
    circle(262, 191, 22, B + '77') +
    circle(262, 191, Math.min(21, 22 * (c.rod && c.bore ? c.rod / c.bore : 0.42)), paper) +
    label(299, 196, 'B')
  );
}
function oneWay(c, d, s, p) {
  const air = c.type === 'flowControl',
    back = d.move,
    opening = c.opening ?? 50;
  const color =
    s.live && !s.q
      ? p.idle
      : (s.colours?.[back ? 1 : 0] ?? (s.ports?.[c.id + ':0'] === 'vent' ? p.out : p.feed));
  const needle = 'M100 105V70H252L280 84L308 70H460V105';
  const check = 'M460 105V156H100V105';
  return (
    rect(60, 40, 440, 156, hatch, 9) +
    line('M39 105H100V70H460V105H521M100 105V156H460V105', paper, 30) +
    label(21, 111, air ? '1' : 'A') +
    label(539, 111, air ? '2' : 'B') +
    line('M250 86L280 97L310 86', seal, 6) +
    motion(
      0,
      -opening * 0.28,
      rect(266, 32, 28, 29) +
        rect(250, 30, 60, 9, seal) +
        `<path fill="${steel}" d="M266 61L280 95L294 61Z"/>`,
    ) +
    line('M296 139L280 149M296 173L280 163', seal, 6) +
    spring(152, 156, 100 - back * 40) +
    motion(-back * 40, 0, circle(267, 156, 15)) +
    (opening ? wash(needle, color, 9) : '') +
    (back ? wash(check, color, 9) : '') +
    (s.q === 0
      ? ''
      : (opening ? arrow(back ? 'M405 70H334' : 'M156 70H227', color) : '') +
        (back ? arrow('M410 156H326', color) : '')) +
    label(280, 217, opening + '%', 14)
  );
}
function relief(c, d, s, p) {
  const lift = 34 * d.move;
  return (
    rect(127, 32, 306, 153, hatch, 9) +
    rect(229, 47, 102, 105, paper) +
    line('M280 150V192M328 127H460', paper, 30) +
    wash('M280 159V192', s.colours?.[0] ?? p.feed, 28) +
    wash('M330 127H460', d.move ? p.out : p.idle, 28) +
    rect(260, 14, 40, 35) +
    rect(243, 10, 74, 9, seal) +
    rect(244, 47, 72, 8) +
    spring(280, 55, 53 - lift, true) +
    line('M245 151H265M295 151H315', seal, 6) +
    motion(0, -lift, rect(255, 108, 50, 9) + circle(280, 134, 21)) +
    (d.move ? arrow('M280 186V139H355V127H450', p.out) : '') +
    label(280, 212, 'P') +
    label(480, 132, 'T')
  );
}
function relay(c, d, s, p) {
  const on = d.paths.includes('NO'),
    nc = c.type === 'relay' ? 11 : 21;
  return (
    rect(58, 43, 444, 149, hatch, 6) +
    rect(75, 57, 410, 121, paper) +
    rect(104, 119, 82, 52, seal) +
    rect(129, 87, 32, 67, seal) +
    Array.from({ length: 7 }, (_, i) =>
      rect(100, 94 + i * 8, 90, 8, on ? '#ffb432' : '#c58657', 4),
    ).join('') +
    line('M100 98H39M190 146H203V200H39') +
    label(21, 103, 'A1') +
    label(21, 205, 'A2') +
    spring(222, 67 + 20 * d.move, 96 - 20 * d.move, true) +
    motion(
      0,
      20 * d.move,
      rect(92, 58, 148, 9) +
        rect(304, 68, 9, 38) +
        rect(412, 68, 9, 38) +
        rect(240, 59, 181, 9) +
        rect(268, 105, 81, 6, seal) +
        rect(376, 105, 81, 6, seal),
    ) +
    [280, 338, 388, 446]
      .map(
        (x, i) =>
          (i < 2 ? '' : line(`M${x} 34V101`, ink, 3)) +
          circle(x, i < 2 ? 136 : 100, 5, ink) +
          label(x, 25, [13, 14, nc, nc + 1][i]),
      )
      .join('') +
    line('M280 136H257V34H280M338 136H361V34H338', ink, 3) +
    label(309, 165, 'NO') +
    label(417, 165, 'NC')
  );
}
// --- Second set (22 Dec 2026): shuttle, two-pressure, quick exhaust, time delay, single ---
const portColour = (c, s, p, i, on) =>
  s.live
    ? (s.colours?.[i] ??
      { supply: p.feed, vent: p.out, trapped: p.idle }[s.ports?.[c.id + ':' + i]] ??
      (s.pressure?.[i] > 0 ? p.feed : p.idle))
    : on
      ? p.feed
      : p.idle;
// Horizontal housing with inlets X (left), Y (right) and outlet A on top.
function logicBody(c, s, p, inner, flowX, flowY) {
  const X = portColour(c, s, p, 0, s.px > 0),
    Y = portColour(c, s, p, 1, s.py > 0),
    A = s.live ? portColour(c, s, p, 2) : flowX ? X : flowY ? Y : p.idle;
  return (
    rect(60, 66, 440, 92, hatch, 9) +
    rect(92, 96, 376, 32, paper, 3) +
    line('M20 112H92', paper, 26) +
    wash('M20 112H92', X, 22) +
    line('M468 112H540', paper, 26) +
    wash('M468 112H540', Y, 22) +
    line('M280 24V96', paper, 26) +
    wash('M280 24V96', A, 22) +
    (flowX ? wash('M92 112H280', X, 22) + arrow('M40 112H150', X) + arrow('M280 92V40', X) : '') +
    (flowY ? wash('M468 112H280', Y, 22) + arrow('M520 112H410', Y) + arrow('M280 92V40', Y) : '') +
    inner +
    label(14, 117, portWords(c.type, 'X')) +
    label(548, 117, portWords(c.type, 'Y')) +
    label(300, 22, portWords(c.type, 'A'))
  );
}
function shuttle(c, d, s, p) {
  // Seats at the two inlets; the ball sits on the seat of the inlet without air.
  return logicBody(
    c,
    s,
    p,
    rect(118, 94, 10, 36, seal) +
      rect(432, 94, 10, 36, seal) +
      motion(d.move * 150, 0, circle(280, 112, 17)),
    d.paths.includes('XA'),
    d.paths.includes('YA'),
  );
}
function twoPressure(c, d, s, p) {
  // Seats either side of the outlet; air at one inlet alone pushes its own disc onto its seat.
  const shift = d.move * 16;
  return logicBody(
    c,
    s,
    p,
    rect(222, 94, 8, 36, seal) +
      rect(330, 94, 8, 36, seal) +
      motion(shift, 0, rect(186, 98, 16, 28) + rect(358, 98, 16, 28) + rect(200, 108, 160, 8)),
    d.paths.includes('XA'),
    d.paths.includes('YA'),
  );
}
function quickExhaust(c, d, s, p) {
  // P from the top, the large exhaust R at the bottom, A to the right; the disc seal moves
  // between the exhaust seat (air at P) and the P seat (A exhausting).
  const P = portColour(c, s, p, 0, d.paths.includes('PA')),
    A = s.live ? portColour(c, s, p, 1) : d.paths.length ? p.feed : p.idle,
    down = d.move > 0;
  return (
    rect(150, 40, 260, 150, hatch, 9) +
    rect(190, 70, 180, 90, paper, 3) +
    line('M280 22V70', paper, 30) +
    wash('M280 22V70', P, 26) +
    line('M370 112H540', paper, 30) +
    wash('M370 112H540', A, 26) +
    line('M280 160V214', paper, 40) +
    wash('M280 160V214', d.paths.includes('AR') ? p.out : p.idle, 36) +
    rect(250, 66, 60, 6, seal) +
    rect(240, 156, 80, 6, seal) +
    motion(0, down ? 0 : -76, rect(226, 140, 108, 14, seal, 4)) +
    (d.paths.includes('PA') ? arrow('M280 30V110H350V112H520', P) : '') +
    (d.paths.includes('AR') ? arrow('M520 112H300V128L280 128V206', p.out) : '') +
    label(300, 22, portWords(c.type, 'P')) +
    label(548, 117, portWords(c.type, 'A')) +
    label(312, 214, portWords(c.type, 'R'))
  );
}
function timeDelay(c, d, s, p) {
  // Left: pilot 12 → one-way flow control → small reservoir. Right: pilot-operated 3/2 valve.
  const fill = d.fill ?? 0,
    pilot = d.pilot ? p.feed : d.step === 3 ? p.out : p.idle,
    tank = fill > 0 ? (d.step === 3 ? p.out : p.feed) : p.idle,
    on = d.paths.includes('PA'),
    level = 80 * fill;
  return (
    rect(30, 40, 500, 160, hatch, 9) +
    // pilot line and throttle (needle) with the check valve in parallel
    line('M14 70H150', paper, 20) +
    wash('M14 70H150', pilot, 16) +
    rect(70, 46, 20, 18) +
    `<path fill="${steel}" d="M70 64L80 76L90 64Z"/>` +
    line('M120 70V100H40', paper, 14) +
    circle(64, 100, 8, d.step === 3 ? steel : seal) +
    // reservoir
    rect(120, 90, 110, 96, paper, 8) +
    rect(124, 182 - level, 102, level, tank + '70', 6) +
    line('M150 70V90', paper, 14) +
    // pilot piston of the 3/2 valve
    line('M230 120H296', paper, 14) +
    wash('M230 120H296', fill >= 1 || on ? tank : p.idle, 10) +
    rect(300, 96, 210, 48, paper, 3) +
    motion(
      on ? 24 : 0,
      0,
      rect(300, 100, 18, 40) +
        rect(318, 114, 170, 12) +
        rect(352, 100, 24, 40) +
        rect(432, 100, 24, 40),
    ) +
    spring(470, 120, 38) +
    // ports of the 3/2 valve: A top, P and R bottom
    line('M404 22V96', paper, 20) +
    line('M380 144V218', paper, 20) +
    line('M452 144V218', paper, 20) +
    wash('M404 22V96', on ? p.feed : p.out, 16) +
    wash('M380 144V218', p.feed, 16) +
    wash('M452 144V218', on ? p.idle : p.out, 16) +
    (on ? arrow('M380 210V120H404V30', p.feed) : arrow('M404 30V120H452V210', p.out)) +
    (d.pilot && fill < 1 ? arrow('M20 70H66', pilot) : '') +
    label(18, 60, '12') +
    label(424, 22, portWords(c.type, 'A')) +
    label(362, 214, portWords(c.type, 'P')) +
    label(472, 214, portWords(c.type, 'R')) +
    label(175, 140, Math.round(fill * 100) + '%', 14)
  );
}
function coil(from, to) {
  const n = 9,
    w = (to - from) / n;
  let d = `M${from} 108`;
  for (let i = 0; i < n; i++) d += `L${from + w * (i + 0.5)} ${i % 2 ? 132 : 84}`;
  return line(d + `L${to} 108`, ink, 3);
}
function single(c, d, s, p) {
  const pos = 164 * d.move,
    a = 100 + pos,
    b = a + 34,
    feed = d.step === 0 || d.step === 2,
    A = s.live ? portColour(c, s, p, 0) : feed ? p.feed : d.paths.length ? p.out : p.idle,
    sprung = c.return !== 'External force';
  return (
    rect(26, 57, 318, 102, hatch, 6) +
    rect(53, 73, 265, 70, paper) +
    rect(53, 73, a - 53, 70, A + '40').replace('<rect', '<rect class="hi-chamber"') +
    line('M74 39V75', paper, 18) +
    wash('M74 39V75', A) +
    label(74, 26, portWords(c.type, 'A')) +
    rect(321, 90, 14, 36, seal) +
    motion(pos, 0, rect(134, 99, 250, 18) + rect(100, 73, 34, 70) + rect(110, 73, 12, 70, seal)) +
    // Return spring around the rod, between the piston and the rod-end cap.
    (sprung ? coil(b, 318) : '') +
    (d.paths.length ? arrow(d.step === 1 ? 'M74 99V40' : 'M74 40V99', A) : '') +
    (sprung ? '' : label(470, 196, 'F', 18) + arrow('M500 108H440', ink))
  );
}
const drawings = {
  valve32,
  valve52,
  double,
  oneWay,
  valve43,
  relief,
  relay,
  shuttle,
  twoPressure,
  quickExhaust,
  timeDelay,
  single,
};

// Connected groups are written in flow order. A multi-port centre is one group.
export function drawingState(c, s = {}, previous = {}) {
  if (moreKind(c)) return moreState(c, s, previous);
  const type = mechanism(c.type),
    cell = s.cell ?? (type === 'valve43' ? 'C' : rest(c));
  const result = (step, paths, move) => ({ step, paths, move, cell });
  switch (type) {
    case 'valve32': {
      const supply = cell === (c.normal === 'NO' ? 1 : 0);
      return result(
        supply ? 1 : previous.step > 0 ? 2 : 0,
        [supply ? 'PA' : 'AR'],
        supply ? 1 : -1,
      );
    }
    case 'valve52': {
      const memory =
        !c.leftSpring &&
        !c.rightSpring &&
        s.signal === false &&
        (previous.signal || previous.step === 2);
      return {
        ...result(
          memory ? 2 : cell === 0 ? 1 : 0,
          cell === 0 ? ['PA', 'BS'] : ['PB', 'AR'],
          cell === 0 ? 1 : -1,
        ),
        signal: s.signal,
      };
    }
    case 'valve43':
      return cell === 'L'
        ? result(1, ['PA', 'BT'], 1)
        : cell === 'R'
          ? result(2, ['PB', 'AT'], -1)
          : result(0, centres[c.centre ?? 'Closed'], 0);
    case 'double': {
      const x = clamp(s.x ?? 0),
        v = Math.sign(s.v || 0);
      return result(
        !v
          ? (x === 1 || x === 0) && (!s.live || s.pressure.some((p) => p > 0))
            ? 2
            : -1
          : v > 0
            ? 0
            : 1,
        v > 0 ? ['A+', 'B-'] : v < 0 ? ['B+', 'A-'] : [],
        x,
      );
    }
    case 'oneWay': {
      const reverse = s.q < 0;
      const pair = c.type === 'flowControl' ? '12' : 'AB',
        direction = reverse ? [...pair].reverse().join('') : pair;
      return result(
        s.q === 0 ? -1 : reverse ? 1 : 0,
        [
          ...(c.opening === 0 ? [] : [direction + ' needle']),
          ...(reverse ? [direction + ' check'] : []),
        ],
        reverse ? 1 : 0,
      );
    }
    case 'relief': {
      const lift = s.lift ?? (s.p >= c.pressure ? 0.35 : 0);
      return result(lift >= 0.99999 ? 2 : lift > 0 ? 1 : 0, lift > 0 ? ['PT'] : [], lift);
    }
    case 'relay':
      return result(s.on ? 1 : previous.step > 0 ? 2 : 0, [s.on ? 'NO' : 'NC'], s.on ? 1 : 0);
    case 'shuttle': {
      // move +1: ball on the Y seat (X joined to A); −1: on the X seat.
      if (s.logic === 'X') return result(1, ['XA'], 1);
      if (s.logic === 'Y') return result(2, ['YA'], -1);
      return result(0, [], previous.move ?? 1);
    }
    case 'twoPressure': {
      // logic Y: disc on the X seat (X sealed), A joined to Y; X: the mirror image.
      const [px = 0, py = 0] = s.pressure || [s.px, s.py];
      const both = px > 0 && py > 0;
      if (s.logic === 'Y') return result(both ? (px !== py ? 2 : 1) : 0, both ? ['YA'] : [], 1);
      if (s.logic === 'X') return result(both ? (px !== py ? 2 : 1) : 0, both ? ['XA'] : [], -1);
      return result(-1, [], 0);
    }
    case 'quickExhaust': {
      const [pp = 0, pa = 0] = s.pressure || [];
      if (s.logic === 'R') return result(1, pa > 0 || !s.live ? ['AR'] : [], 0);
      return pp > 0 || !s.live ? result(0, ['PA'], 1) : result(-1, [], previous.move ?? 1);
    }
    case 'timeDelay': {
      const actuated = cell !== rest(c),
        open = c.normal === 'NO' ? !actuated : actuated,
        fill = s.fill ?? 0,
        step = actuated ? 2 : s.pilot ? 1 : fill > 0 ? 3 : 0;
      return { ...result(step, [open ? 'PA' : 'AR'], fill), fill, pilot: !!s.pilot };
    }
    case 'single': {
      const x = clamp(s.x ?? 0),
        v = Math.sign(s.v || 0);
      return result(
        v > 0 ? 0 : v < 0 ? 1 : x >= 1 && (!s.live || s.pressure.some((p) => p > 0)) ? 2 : -1,
        v > 0 ? ['A+'] : v < 0 ? ['A-'] : [],
        x,
      );
    }
  }
}
const hatch = 'url(#hi-hatch)',
  steel = '#77a7c8',
  seal = '#243948',
  paper = '#fcfdfd',
  ink = '#233e50';
const rect = (x, y, w, h, fill = steel, r = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
const circle = (x, y, r, fill = steel) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const line = (d, color = ink, w = 2) =>
  `<path d="${d}" stroke="${color}" stroke-width="${w}" fill="none"/>`;
const label = (x, y, text, size = 15) =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="650" fill="${ink}" text-anchor="middle" stroke="none">${text}</text>`;
const motion = (x, y, body) =>
  `<g class="hi-move" style="transform:translate(${x}px,${y}px)">${body}</g>`;
function spring(x, y, length, vertical = false) {
  const points = Array.from({ length: 11 }, (_, i) => [(length * (i + 1)) / 12, i % 2 ? 8 : -8]);
  return `<g transform="translate(${x} ${y}) rotate(${vertical ? 90 : 0})">${line('M0 0L' + points.join(' ') + 'L' + length + ' 0')}</g>`;
}
const arrow = (d, color, reverse = false) =>
  `<path d="${d}" stroke="${color}" stroke-width="4" fill="none" marker-${reverse ? 'start' : 'end'}="url(#hi-arrow)"/>`;
const wash = (d, color, w = 16) => line(d, color + '50', w);
const palette = (page) =>
  page === 'air'
    ? { feed: '#007fb6', out: '#c27b20', idle: '#8c6bb1' }
    : { feed: '#ef8819', out: '#248bf2', idle: '#84939f' };
function drive(kind, x, dir, on) {
  const k = kind?.toLowerCase();
  const part =
    k === 'solenoid'
      ? rect(0, -20, 38, 40, on ? '#fbc455' : '#dedfe4') +
        line('M0 15L38 -15') +
        rect(11, -12, 16, 24, steel)
      : k?.includes('roller')
        ? line('M0 0H13L29 -30', ink, 6) + circle(30, -32, 11) + circle(30, -32, 3, seal)
        : k === 'pilot'
          ? rect(0, -22, 38, 44, hatch) +
            rect(0, -14, 38, 28, paper) +
            rect(4, -14, 7, 28) +
            arrow('M36 0H17', '#007fb6')
          : k === 'lever' || k === 'detent'
            ? line('M0 0L26 -31', ink, 6) + circle(26, -31, 7)
            : k === 'pushbutton'
              ? rect(0, -6, 25, 12) + rect(25, -20, 9, 40, on ? '#fbc455' : steel, 3)
              : '';
  return `<g transform="translate(${x} 108) scale(${dir} 1)">${part}</g>`;
}

function relaySymbol(c, d) {
  const on = d.move,
    nc = c.type === 'relay' ? 11 : 21;
  return (
    rect(-134, -22, 58, 44, on ? '#fbc455' : paper) +
    line('M-105 -45V-22M-105 22V45') +
    label(-126, -35, 'A1') +
    label(-126, 45, 'A2') +
    [0, 100]
      .map((x, i) => {
        const closed = !!i !== !!on;
        return (
          line(`M${x} -45V-20M${x} 45V20l${closed ? 0 : -22} -40`, closed ? '#08776e' : ink, 3) +
          label(x + 19, -32, i ? nc : 13) +
          label(x + 19, 43, i ? nc + 1 : 14) +
          label(x + 23, 5, i ? 'NC' : 'NO')
        );
      })
      .join('')
  );
}
function iso(c, d, symbol, page) {
  const type = cardOf(c),
    own = moreSymbol(c, d, page, { line, rect, label, circle });
  const part =
    type === 'relief'
      ? { ...c, type }
      : type === 'valve43'
        ? {
            ...c,
            leftAct: 'Solenoid',
            rightAct: 'Solenoid',
            leftCoil: 'Y1',
            rightCoil: 'Y2',
            leftSpring: true,
            rightSpring: true,
          }
        : c;
  const svg =
    own ||
    (type === 'relay'
      ? relaySymbol(c, d)
      : symbol(part, d)
          .replaceAll('airArrow', 'hi-air')
          .replaceAll('data-act=', 'data-hi-side=')
          .replaceAll('data-port=', 'data-hi-port='));
  const w =
    type === 'valve43' ? 284 : type === 'double' ? 185 : type.startsWith('valve') ? 175 : 160;
  const h = type === 'valve43' ? 70 : type === 'relay' ? 58 : 72;
  return `<svg viewBox="${-w} ${-h} ${2 * w} ${2 * h}" fill="none" stroke="${ink}" stroke-width="2">${svg}</svg>`;
}
const defs = `<defs>
<pattern id="hi-hatch" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#dce2e7" stroke="none"/><path d="M-1 1L1 -1M0 8L8 0M7 9L9 7" stroke="#9eaebb" stroke-width="1"/></pattern>
<marker id="hi-arrow" orient="auto-start-reverse" markerWidth="4" markerHeight="4" refX="3.5" refY="2"><path fill="${ink}" stroke="none" d="M0 0L4 2L0 4Z"/></marker>
</defs>`;
function readings(c, s, d, page) {
  if (moreKind(c)) return moreReadings(c, s, page);
  const type = mechanism(c.type);
  if (type === 'relief') return 'P ' + s.p.toFixed(1) + ' bar   ·   Setting ' + c.pressure + ' bar';
  if (!s.live) return '';
  if (type === 'double' && page === 'oil') {
    const a = (Math.PI * c.bore ** 2) / 4,
      b = a - (Math.PI * c.rod ** 2) / 4;
    const [pa, pb] = s.pressure;
    return `Ø ${c.bore} / ${c.rod} mm · A ${pa.toFixed(1)} bar · B ${pb.toFixed(1)} bar\nF = p·A   ·   A ${Math.round((pa * a) / 10)} N   ·   B ${Math.round((pb * b) / 10)} N   ·   v = Q/A   ${s.v.toFixed(3)} m/s`;
  }
  const ports = {
    valve32: 'PAR',
    valve52: 'PBSAR',
    valve43: 'PTAB',
    double: 'AB',
    oneWay: page === 'air' ? '12' : 'AB',
    shuttle: 'XYA',
    twoPressure: 'XYA',
    quickExhaust: 'PA',
    timeDelay: 'PAR',
    single: 'A',
  }[type];
  if (type === 'timeDelay')
    return (
      [...ports]
        .map((name, i) => portWords(c.type, name) + ' ' + s.pressure[i].toFixed(1))
        .join(' · ') +
      ' bar · ' +
      Math.round((s.fill || 0) * (c.delay || 0) * 10) / 10 +
      ' / ' +
      c.delay +
      ' s'
    );
  return ports
    ? [...ports].map((name, i) => name + ' ' + s.pressure[i].toFixed(1)).join(' · ') + ' bar'
    : '';
}
function controls(c, type) {
  const button = (key, text) => `<button type="button" data-try="${key}">${text}</button>`;
  if (moreKind(c)) return moreControls(c, button);
  switch (type) {
    case 'valve32':
      return button('press', 'Press') + button('release', 'Release');
    case 'valve52':
      return (
        (c.leftAct !== 'none' || !c.leftSpring ? button('left', 'Left') : '') +
        (c.rightAct !== 'none' || !c.rightSpring || c.id === 'preview'
          ? button('right', 'Right')
          : '') +
        button('release', 'Release') +
        (c.id === 'preview'
          ? '<select aria-label="Return"><option>Spring</option><option>Memory</option></select>'
          : '')
      );
    case 'valve43':
      return (
        button('left', 'Y1') +
        button('release', 'Off') +
        button('right', 'Y2') +
        '<select aria-label="Centre">' +
        Object.keys(centres)
          .map((k) => `<option ${c.centre === k ? 'selected' : ''}>${k}</option>`)
          .join('') +
        '</select>'
      );
    case 'oneWay':
      return button('controlled', 'Controlled') + button('free', 'Free flow');
    case 'relay':
      return button('on', 'Energise') + button('off', 'Release');
    case 'double':
      return button('extend', 'Extend') + button('retract', 'Retract') + button('end', 'End stop');
    case 'relief':
      return `<input type="range" min="0" max="100" step="1" value="50" aria-label="Pressure"><b>50%</b>${button('full', 'Full flow')}`;
    case 'shuttle':
      return button('x', 'Air at X') + button('y', 'Air at Y') + button('off', 'Off');
    case 'twoPressure':
      return (
        button('x', 'X only') +
        button('y', 'Y only') +
        button('both', 'X and Y') +
        button('uneven', 'X 6 · Y 4 bar')
      );
    case 'quickExhaust':
      return button('supply', 'Air at P') + button('exhaust', 'Exhaust P');
    case 'timeDelay':
      return (
        button('signal', 'Signal on') + button('time', 'Delay over') + button('off', 'Signal off')
      );
    case 'single':
      return button('extend', 'Extend') + button('retract', 'Retract') + button('end', 'End stop');
  }
}
function localState(c, key, prior) {
  if (moreKind(c)) return moreLocal(c, key, prior);
  const r = rest(c);
  switch (mechanism(c.type)) {
    case 'valve32':
      return { cell: key === 'press' ? 1 - r : r };
    case 'valve52':
      return {
        cell:
          key === 'left'
            ? 0
            : key === 'right'
              ? 1
              : c.leftSpring || c.rightSpring
                ? r
                : (prior.cell ?? r),
        signal: ['left', 'right'].includes(key),
      };
    case 'valve43':
      return { cell: key === 'left' ? 'L' : key === 'right' ? 'R' : 'C' };
    case 'double':
      return {
        x: key === 'retract' ? 0.07 : key === 'extend' ? 0.93 : key === 'end' ? 1 : 0.1,
        v: key === 'retract' ? -1 : key === 'end' ? 0 : 1,
      };
    case 'relay':
      return { on: key === 'on' };
    case 'oneWay':
      return { q: key === 'free' ? -1 : 1 };
    case 'shuttle':
      return {
        logic: key === 'x' ? 'X' : key === 'y' ? 'Y' : 'both',
        px: key === 'x' ? 6 : 0,
        py: key === 'y' ? 6 : 0,
      };
    case 'twoPressure': {
      const px = ['x', 'both', 'uneven'].includes(key) ? 6 : 0,
        py = key === 'y' || key === 'both' ? 6 : key === 'uneven' ? 4 : 0;
      // The spool closes the inlet that pushes it alone; with both, the lower one stays open.
      const logic = px && !py ? 'Y' : py && !px ? 'X' : px && py ? (py < px ? 'Y' : 'X') : 'both';
      return { logic, px, py, pressure: [px, py, px && py ? Math.min(px, py) : 0] };
    }
    case 'quickExhaust':
      return key === 'exhaust'
        ? { logic: 'R', pressure: [0, 6] }
        : { logic: 'P', pressure: key === 'supply' ? [6, 6] : [0, 0] };
    case 'timeDelay':
      return key === 'signal'
        ? { cell: r, fill: 0.5, pilot: true }
        : key === 'time'
          ? { cell: 1 - r, fill: 1, pilot: true }
          : key === 'off'
            ? { cell: r, fill: 0.2, pilot: false }
            : { cell: r, fill: 0, pilot: false };
    case 'single':
      return {
        x: key === 'retract' ? 0.07 : key === 'extend' ? 0.93 : key === 'end' ? 1 : 0,
        v: key === 'retract' ? -1 : key === 'extend' ? 1 : 0,
      };
    case 'relief':
      return {
        p: (c.pressure * Math.min(key ?? 50, 100)) / 100,
        lift: key > 100 ? Math.min(1, 0.25 + (key - 100) * 0.0375) : key === 100 ? 0.25 : 0,
      };
  }
}
Object.assign(
  drawings,
  moreDrawings({
    rect,
    circle,
    line,
    label,
    motion,
    spring,
    arrow,
    wash,
    portColour,
    hatch,
    steel,
    seal,
    paper,
    ink,
  }),
);

// Port names follow the page's naming toggle (Pneumatics sets globalThis.relaylabPortWords:
// ISO numbers or the course book letters); other pages keep the letters.
const portWords = (type, text) => (globalThis.relaylabPortWords || ((t, x) => x))(type, text);
export function openCutaway(page, part, read, symbol) {
  document.getElementById('hi-panel')?.remove();
  const type = cardOf(part),
    words = (text) => (moreKind(part) ? stepText(part, text, page) : portWords(part.type, text)),
    live = !!read?.(),
    c = live ? part : { ...part };
  const panel = document.createElement('section');
  panel.id = 'hi-panel';
  panel.dataset.live = live;
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'How it works · หลักการทำงาน');
  panel.innerHTML = `<header><div><small>${live ? 'LIVE' : 'TRY IT'} · How it works · หลักการทำงาน</small><b>${names[type]}</b></div><button type="button" class="hi-close" aria-label="Close">×</button></header>
 <div class="hi-art"><svg viewBox="0 0 560 224" stroke="${ink}" stroke-width="2" stroke-linejoin="round">${defs}<g class="hi-section"></g></svg>
 <div class="hi-iso"><span></span><div></div></div></div>
 <output></output><div class="hi-controls">${live ? '' : controls(c, type)}</div>
 <ol>${steps[type].map((text, i) => (type === 'valve52' && i === 2 && (c.leftSpring || c.rightSpring) ? '' : words(text) === null ? '' : `<li>${words(text)}</li>`)).join('')}</ol><footer></footer>`;
  if (live && document.querySelector('.inspector-floating #hi-inspect'))
    document.getElementById('collapseInspector')?.click();
  document.body.append(panel);
  if (type === 'valve52' && !live && c.id === 'preview') {
    panel
      .querySelector('ol')
      .insertAdjacentHTML(
        'beforeend',
        '<li hidden>' + portWords(part.type, steps.valve52[2]) + '</li>',
      );
    panel.querySelector('[data-try=right]').disabled = true;
  }

  const get = (q) => panel.querySelector(q),
    art = get('.hi-section'),
    meter = get('output'),
    isoBox = get('.hi-iso'),
    note = get('footer');
  isoBox.firstElementChild.style.display = 'contents';
  const close = () => panel.remove();
  get('.hi-close').onclick = close;
  get('.hi-close').focus({ preventScroll: true });
  panel.onkeydown = (e) => {
    if (e.key === 'Escape') close();
    e.stopPropagation();
  };
  // A non-modal floating panel leaves the circuit controls available.
  const handle = get('header');
  handle.onpointerdown = (e) => {
    if (e.target.closest('button')) return;
    const b = panel.getBoundingClientRect(),
      x = e.clientX - b.left,
      y = e.clientY - b.top;
    handle.setPointerCapture(e.pointerId);
    handle.onpointermove = (ev) => {
      if (!handle.hasPointerCapture(ev.pointerId)) return;
      panel.style.margin = '0';
      panel.style.left = Math.max(0, Math.min(innerWidth - b.width, ev.clientX - x)) + 'px';
      panel.style.top = Math.max(0, Math.min(innerHeight - b.height, ev.clientY - y)) + 'px';
    };
  };
  let previous = {},
    last = '',
    lastISO = '',
    local = localState(c, null, {});
  function paint(s) {
    const d = drawingState(c, s, previous);
    previous = d;
    const text = readings(c, s, d, page);
    if (meter.textContent !== text) meter.textContent = text;
    const key = [
      d.cell,
      d.step,
      d.text,
      d.dead,
      s.plastic,
      d.paths.join(),
      live && type === 'double' ? '' : d.move.toFixed(3),
      c.centre,
      c.opening,
      Math.sign(s.q || 0),
      s.colours?.join(),
      s.ports && s.pressure.map((_, i) => s.ports[c.id + ':' + i]).join(),
      s.live &&
        type === 'valve43' &&
        Object.entries(s.flow || {})
          .filter(([id]) => id.startsWith(c.id + ':'))
          .map(([id, q]) => id + Math.sign(q)),
    ].join('/');
    if (key === last) {
      if (type === 'double' && lastISO !== d.move) {
        lastISO = d.move;
        const x = 164 * d.move;
        art.querySelector('.hi-move').style.transform = 'translate(' + x + 'px, 0px)';
        const chambers = art.querySelectorAll('.hi-chamber');
        chambers[0].setAttribute('width', 47 + x);
        chambers[1].setAttribute('width', 184 - x);
        chambers[1].setAttribute('x', 134 + x);
        isoBox.lastElementChild.textContent = positionText(c, d, page);
        isoBox.firstElementChild.innerHTML = iso(c, d, symbol, page);
      }
      return;
    }
    last = key;
    art.dataset.passages = d.paths.join(',');
    const old = Array.from(art.querySelectorAll('.hi-move'), (g) => g.style.transform);
    art.innerHTML = drawings[type](c, d, s, palette(page), page);
    art.querySelectorAll('.hi-move').forEach((g, i) => {
      if (
        old[i] &&
        old[i] !== g.style.transform &&
        (!live ||
          !['double', 'relief', 'single', 'timeDelay', 'reducing', 'compensated'].includes(type))
      )
        g.animate([{ transform: old[i] }, { transform: g.style.transform }], {
          duration: 200,
          easing: 'ease-in-out',
        });
    });
    const isoKey = [
      d.cell,
      c.centre,
      d.step,
      type === 'double' || type === 'single' ? d.move.toFixed(2) : '',
      d.text,
      d.dead,
    ].join('/');
    if (lastISO !== isoKey) {
      lastISO = isoKey;
      isoBox.firstElementChild.innerHTML = iso(c, d, symbol, page);
      isoBox.lastElementChild.textContent =
        d.text !== undefined
          ? d.text
          : type === 'double' || type === 'single'
            ? positionText(c, d, page)
            : type === 'relay'
              ? d.move
                ? 'NO ✓ · NC —'
                : 'NO — · NC ✓'
              : type === 'oneWay'
                ? s.q === 0
                  ? '—'
                  : d.paths
                      .map((x) => x.split(' ')[0].split('').join(' → '))
                      .slice(0, 1)
                      .join('')
                : type === 'valve43' && d.cell === 'C'
                  ? c.centre
                  : d.paths.map((x) => x.split('').join(' → ')).join('   ·   ') || 'Closed';
      panel
        .querySelectorAll('li')
        .forEach((li, i) => li.setAttribute('aria-current', i === d.step));
      note.textContent = moreKind(c)
        ? d.note || moreNote(c)
        : type === 'oneWay'
          ? 'Pneumatics · หรี่ลมออก (meter-out) เพื่อให้ความเร็วสม่ำเสมอ ส่วนตัวอย่าง Hydraulics หรี่น้ำมันเข้า (meter-in) น้ำมันส่วนเกินไหลผ่านวาล์วนิรภัย'
          : type === 'valve43' && d.cell === 'C'
            ? notes[c.centre] || ''
            : '';
    }
  }
  function frame() {
    if (!panel.isConnected) return;
    const input = read();
    if (!input) return close();
    paint(liveState(page, c, input.s, input.doc, input.net));
    requestAnimationFrame(frame);
  }
  if (live) frame();
  else {
    const act = (k) => {
      if (k === 'full') {
        get('input').value = 100;
        get('.hi-controls b').textContent = '100%';
      }
      local = localState(c, k === 'full' ? 120 : k, local);
      paint(local);
      panel
        .querySelectorAll('[data-try]')
        .forEach((b) => b.setAttribute('aria-pressed', b.dataset.try === k));
    };
    get('.hi-controls').onclick = (e) => {
      if (e.target.dataset.try) act(e.target.dataset.try);
    };
    if (get('select'))
      get('select').onchange = (e) => {
        if (type === 'valve52') {
          const memory = e.target.value === 'Memory';
          c.rightSpring = !memory;
          c.rightAct = memory ? 'pushbutton' : 'none';
          get('li:last-child').hidden = !memory;
          get('[data-try=right]').disabled = !memory;
          last = lastISO = '';
        } else c.centre = e.target.value;
        act('release');
      };
    if (get('input'))
      get('input').oninput = (e) => {
        get('.hi-controls b').textContent = e.target.value + '%';
        act(+e.target.value);
      };
    paint(local);
  }
}
