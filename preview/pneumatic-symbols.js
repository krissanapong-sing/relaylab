import {
  TYPES,
  boxes,
  isValve,
  portEnabled,
  portLabel,
  restPosition,
  sideState,
} from './pneumatic-model.js?v=9b1ffba7';
export const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const line = (x1, y1, x2, y2, extra = '') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${extra}/>`;
const arrow = (x1, y1, x2, y2) => line(x1, y1, x2, y2, 'marker-end="url(#airArrow)"');
// Two line weights, the same in every subject: 1.8 for lines, housings and flow paths, 1.15 for
// springs, setting arrows, needles, links, pilot lines and marks inside a symbol.
const FINE = 'stroke-width="1.15"';
const fineLine = (x1, y1, x2, y2) => line(x1, y1, x2, y2, FINE);
const fine = (d) => `<path d="${d}" ${FINE}/>`;
const setting = (x1, y1, x2, y2) => line(x1, y1, x2, y2, 'marker-end="url(#airArrow)" ' + FINE);
// Return spring drawn outward from a valve edge at x (d = -1 left side, +1 right side).
// Sized like the actuators (about half the 60 px box high) so both sides of a valve balance.
// A compressed spring (valve pushed against it) is drawn shorter.
const spring = (x, y, d = 1, a = 9, k = 1) =>
  `<path d="M${x} ${y}h${4 * d * k}l${3 * d * k} ${-a} ${6 * d * k} ${2 * a} ${6 * d * k} ${-2 * a} ${6 * d * k} ${2 * a} ${3 * d * k} ${-a} ${4 * d * k} 0" ${FINE}/>`;
// Operated actuator: green fill and a heavier outline; pilot air: blue like a pressurised tube.
const ON = 'fill="#bdeedd" stroke="#0a8f6e" stroke-width="2.6"',
  AIR = 'fill="#b9e9fb"';
// Check valve (ball and V seat): free flow left to right, or right to left when reversed.
function checkSymbol(x1, x2, y, reversed = false) {
  const d = reversed ? -1 : 1,
    inlet = reversed ? x2 : x1,
    outlet = reversed ? x1 : x2;
  return (
    line(inlet, y, -12 * d, y) +
    `<path d="M${-2 * d} ${y - 8}L${-12 * d} ${y}L${-2 * d} ${y + 8}"/>` +
    // the ball rests in its seat (FluidSIM 5 guide p. 436)
    `<circle cx="${-4 * d}" cy="${y}" r="5" fill="#fff"/>` +
    line(d, y, outlet, y)
  );
}
// ISO 1219-1 style actuators at a valve edge (stem pointing outward).
// Every operator sits on a small actuator field "[" at the valve end (FluidSIM / ISO 1219-1);
// the operator symbol is drawn outside it.
function actuatorSymbol(act, x, y, d, st = '', coil = '') {
  if (act === 'none') return '';
  const look = st === 'on' ? ON : st === 'air' ? AIR : '';
  // Drawn as normal, then tinted: every shape of this actuator takes the state colours.
  if (look) {
    const shape = actuatorSymbol(act, x, y, d, st === 'on' ? 'pressed' : '', coil).replace(
      / fill="#fff"/g,
      '',
    );
    // Operated: a soft green halo behind the actuator so it shows when zoomed out too.
    const halo =
      st === 'on'
        ? `<g stroke="#2fd39a" stroke-width="9" stroke-opacity="0.35" fill="#2fd39a" fill-opacity="0.18" stroke-linejoin="round">${shape}</g>`
        : '';
    return `${halo}<g ${look}>${shape}</g>`;
  }
  const pressed = st === 'pressed';
  // Drawn as in the FluidSIM 5 guide, pp. 419–434: every operator stands directly on the valve,
  // with a stem of two lines, and reaches about 32 px, the same as the return spring.
  // u counts outward from the valve, v downward from the operator's own centre line.
  const X = (u) => +(x + d * u).toFixed(1),
    Y = (v) => +(y + v).toFixed(1),
    lines = (...pts) =>
      `<path d="${pts.map((run) => 'M' + run.map(([u, v]) => X(u) + ' ' + Y(v)).join('L')).join('')}" fill="none"/>`,
    ring = (u, v, r) => `<circle cx="${X(u)}" cy="${Y(v)}" r="${r}" fill="#fff"/>`,
    stem = (top, bottom = top) =>
      lines(
        [
          [0, -4],
          [top, -4],
        ],
        [
          [0, 4],
          [bottom, 4],
        ],
      );
  // Pneumatic pilot (pp. 431–434): the pilot line with a hollow triangle (air) pointing at the valve.
  if (act === 'pilot')
    return (
      lines([
        [0, 0],
        [13, 0],
      ]) + `<path d="M${X(13)} ${y}L${X(24)} ${y - 6}V${y + 6}Z" fill="#fff"/>`
    );
  if (act === 'solenoid')
    // Solenoid (pp. 427–430): a coil box; its stroke leans towards the valve at the top on either
    // side. Named as in the course book (Y1.2) above it.
    return (
      `<rect x="${Math.min(X(0), X(28))}" y="${y - 9}" width="28" height="18" fill="#fff"/>` +
      lines([
        [18, 9],
        [10, -9],
      ]) +
      (coil
        ? `<text x="${X(14)}" y="${y - 14}" text-anchor="middle" font-family="Inter, IBM Plex Sans Thai, sans-serif" font-size="11" stroke="none" fill="#202923">${esc(coil)}</text>`
        : '')
    );
  if (act === 'roller') {
    const r = pressed ? 6 : 15; // pressed by the cylinder: the roller moves well in
    return stem(r + 1.2) + ring(r + 8, 0, 8) + ring(r + 8, 0, 3.5);
  }
  if (act === 'idleRoller') {
    // Idle-return roller (p. 421): the roller sits on a hinged arm that folds away on the way back.
    const r = pressed ? 5 : 11,
      [u, v] = pressed ? [r + 15, -7] : [r + 13, -14],
      k = Math.hypot(u - r, v),
      [a, b] = [(u - r) / k, v / k],
      arm = (n) => [
        [r + 2 * a - n * b, 2 * b + n * a],
        [u - 6 * a - n * b, v - 6 * b + n * a],
      ];
    return (
      stem(r - 0.5) +
      lines(arm(2.6), arm(-2.6)) +
      ring(r, 0, 3.4) +
      ring(u, v, 6.5) +
      ring(u, v, 2.8)
    );
  }
  if (act === 'pushbutton') {
    const r = pressed ? 15 : 26; // a held button is pushed right in
    return (
      stem(r) +
      lines([
        [r, -10],
        [r, 10],
      ])
    );
  }
  // Lever: a slanted handle with a knob across the end of the stem. With detent, a notch in the
  // upper line and the catch above it hold the lever in position.
  const detent = act === 'detent',
    r = (detent ? 19 : 14) - (pressed ? 6 : 0),
    lean = pressed ? 17 : 9, // operated: pushed in and thrown over
    on = (v) => r + (lean * (10 - v)) / 25;
  return (
    (detent
      ? lines(
          [
            [0, -4],
            [6, -4],
            [9, 0],
            [12, -4],
            [on(-4), -4],
          ],
          [
            [0, 4],
            [on(4), 4],
          ],
          [
            [9, -15],
            [9, -7],
          ],
        )
      : stem(on(-4), on(4))) +
    lines([
      [r, 10],
      [r + lean, -15],
    ]) +
    ring(
      r + lean + (3.5 * lean) / Math.hypot(lean, 25),
      -15 - (3.5 * 25) / Math.hypot(lean, 25),
      3.5,
    )
  );
}
// Way valve: position boxes shift so the box in use lines up with the ports (as in FluidSIM).
function valve(c, state, mini) {
  const b = boxes(c),
    n = b.length,
    a = mini ? restPosition(c) : (state.valve?.[c.id] ?? restPosition(c)),
    ports = TYPES[c.type].ports.filter((q) => q[2] !== 'pilot'),
    px = (letter) => ports.find((q) => q[2] === letter)[0],
    top = (letter) => ports.find((q) => q[2] === letter)[1] < 0;
  let g = '';
  b.forEach((pairs, i) => {
    const ox = (i - a) * 60,
      used = new Set(pairs.flat());
    g += `<rect x="${ox - 30}" y="-30" width="60" height="60" fill="${i === a ? '#d3f3e8' : '#fff'}"/>`;
    for (const [f, t] of pairs) {
      const y1 = top(f) ? -27 : 27,
        y2 = top(t) ? -27 : 27;
      g += arrow(ox + px(f), y1, ox + px(t), y2 === y1 ? y2 + (y2 < 0 ? 12 : -12) : y2);
    }
    for (const [x, y, letter] of ports)
      if (!used.has(letter)) {
        const yy = y < 0 ? -30 : 30,
          end = y < 0 ? -15 : 15;
        g += line(ox + x, yy, ox + x, end) + line(ox + x - 7, end, ox + x + 7, end);
      }
  });
  const left = -a * 60 - 30,
    right = (n - 1 - a) * 60 + 30;
  for (const [side, x, d] of [
    ['left', left, -1],
    ['right', right, 1],
  ]) {
    const act = c[side + 'Act'],
      spr = c[side + 'Spring'],
      both = act !== 'none' && act !== 'pilot' && spr,
      y = both ? -14 : 0;
    const st = mini ? '' : sideState(c, side, state),
      // the spring on this side is squeezed when the valve is shifted towards it
      squeezed =
        !mini &&
        (side === 'right'
          ? a < (n === 3 ? 1 : n - 1) && (n === 3 || !c.leftSpring)
          : a > (n === 3 ? 1 : 0) && (n === 3 || !c.rightSpring)),
      k = squeezed ? 0.6 : 1;
    g += actuatorSymbol(act, x, y, d, st, c[side + 'Coil']);
    // With an actuator on the same side the spring goes below it (smaller beside a pilot field).
    if (spr)
      g +=
        act === 'none'
          ? spring(x, 0, d, 9, k)
          : act === 'pilot'
            ? spring(x, 20, d, 6, k)
            : spring(x, 14, d, 8, k);
  }
  let out = `<g>${g}</g>`;
  // Fixed stubs from the body to the ports, and pilot lines to the pilot ports' triangle.
  for (const [x, y] of ports) out += line(x, y < 0 ? -30 : 30, x, y);
  TYPES[c.type].ports.forEach(([x, , kind, side], p) => {
    if (kind !== 'pilot' || !portEnabled(c, p)) return;
    const edge = side === 'L' ? left - 24 : right + 24;
    out += line(x, 0, edge, 0);
  });
  return out;
}
// Port name beside its circle, on the outer side so it never sits on the symbol: above a
// side port (left of a left port, right of a right port), beside a top or bottom port.
function portText(x, y, label, side = Math.abs(x) > Math.abs(y)) {
  if (!label) return '';
  const [tx, ty, anchor] = side
    ? [x + (x < 0 ? -4 : 4), y - 9, x < 0 ? 'end' : 'start']
    : [x + 9, y + (y < 0 ? -7 : 16), 'start'];
  // A paper-coloured halo keeps the name readable where a tube or wire passes close by.
  return `<text x="${tx}" y="${ty}" text-anchor="${anchor}" stroke="#fff" stroke-width="3" paint-order="stroke" fill="#4f5f58" font-size="11">${label}</text>`;
}
const path = (d, dash = '') => `<path d="${d}" ${dash ? 'stroke-dasharray="' + dash + '"' : ''}/>`;
function serviceSymbol(c, state) {
  const t = TYPES[c.type];
  if (t.supply && c.type !== 'source')
    return (
      `<circle r="25" fill="${state.off?.[c.id] ? '#e5e9ec' : '#fff'}"/>` +
      path('M0 -40V-25L-8 -10H8L0 -25M0 25V38') +
      (c.type === 'compressorAdjustable' ? setting(-37, 37, 37, -37) : '')
    );
  if (c.type === 'reservoir')
    return '<rect x="-14" y="-32" width="28" height="56" rx="14"/>' + line(0, 24, 0, 40);
  if (c.type === 'reservoir2')
    return '<rect x="-32" y="-16" width="64" height="32" rx="16"/>' + path('M-40 0H-32M32 0H40');
  if (!t.passage) return '';
  const auto = c.type.endsWith('Auto'),
    drain = auto || c.type === 'filterManual' || c.type === 'separator';
  let s = path('M-40 0H-28L0 -28L28 0L0 28L-28 0M28 0H40');
  if (c.type.startsWith('filter'))
    s += line(0, -28, 0, auto ? 11 : drain ? 18 : 28, 'stroke-dasharray="3 3"');
  if (drain) s += path(auto ? 'M-17 11H17M-9 11L0 20L9 11M0 28V38' : 'M-10 18H10M0 28V38');
  if (c.type === 'lubricator') s += line(0, -28, 0, -10);
  if (c.type === 'cooler') s += line(-28, 0, 28, 0) + arrow(0, 0, 0, -27) + arrow(0, 0, 0, 27);
  if (c.type === 'dryer') s += path('M-19 -9H19M-19 9H19');
  return s;
}
function regulatorSymbol(c) {
  const gauge = c.type === 'regulatorGauge',
    three = TYPES[c.type].relieving || gauge;
  const body =
    '<rect x="-18" y="-18" width="36" height="36"/>' +
    path('M0 -40V40') +
    arrow(0, 0, 0, -18) +
    (three ? arrow(0, 0, 0, 18) : '') +
    path('M0 -18L-9 -27H-36V9H-18', '3 3') +
    spring(18, 9, 1, 8, 0.8) +
    (c.type.endsWith('Adjustable') || gauge ? setting(28, 28, 38, -11) : '') +
    (three ? path('M5 18L11 28L17 18') : '');
  if (gauge)
    return (
      path('M-38 -35H48V35H-38Z', '8 3 2 3') +
      '<g transform="translate(0 7) scale(.66)">' +
      body +
      '</g>' +
      path('M0 -40V-19M0 -21H17M0 33V40') +
      '<circle cx="0" cy="-21" r="1.8" fill="#202923" stroke="none"/><circle cx="27" cy="-21" r="10"/>' +
      setting(30, -18, 22, -26)
    );
  return body + (three ? path('M11 28V33H20V40') : '');
}
function checkBody(c) {
  if (c.type === 'springCheck')
    return (
      path('M-40 0H40M8 -11L19 0L8 11') +
      spring(-23, 0, 1, 9, 0.9) +
      '<circle cx="10" r="6" fill="#fff"/>'
    );
  return (
    '<rect x="-17" y="-22" width="34" height="44"/>' +
    path('M0 -40V40M-8 7L0 15L8 7') +
    (c.type.endsWith('Spring')
      ? '<g transform="translate(0 -15) rotate(90)">' + spring(0, 0, 1, 6, 0.53) + '</g>'
      : '') +
    (TYPES[c.type].pilotCheck === 'close'
      ? path('M20 -40V-30H12V-22')
      : path('M4 11L20 27V40', '3 3')) +
    '<circle cy="8" r="5" fill="#fff"/>'
  );
}
function annotation(c) {
  if (c.type === 'text') {
    const lines = c.text.split(/\r\n?|\n/);
    return `<text text-anchor="middle" font-size="${c.fontSize}" fill="#202923" stroke="none">${lines.map((l, i) => `<tspan x="0" y="${(i - (lines.length - 1) / 2) * c.fontSize * 1.3 + c.fontSize * 0.35}">${esc(l) || '&#160;'}</tspan>`).join('')}</text>`;
  }
  const dash = c.dashed ? 'stroke-dasharray="8 5"' : '';
  return c.type === 'rectangle'
    ? `<rect x="${-c.width / 2}" y="${-c.height / 2}" width="${c.width}" height="${c.height}" ${dash}/>`
    : `<ellipse rx="${c.width / 2}" ry="${c.height / 2}" ${dash}/>`;
}

const SLIDE_REACH = { slideMagnetic: 22, slideMechanical: 27, slideMechanical2: 21 };
// Where the rod tip (or the carriage) stands as drawn, retracted and extended: the marks of
// limit switches and sensors go there. Keep in step with the drawings below.
export function rodStops(type) {
  if (SLIDE_REACH[type]) return [-SLIDE_REACH[type], SLIDE_REACH[type]];
  return (
    {
      reverseSingle: [84, 144],
      throughRod: [88, 140],
      twinSingle: [89, 139],
      twinDouble: [89, 139],
      multiPosition: [113, 177],
    }[type] || [82, 134]
  );
}
function linearSymbol(c, state) {
  const t = c.type,
    p = state.position?.[c.id] ?? (t === 'reverseSingle' ? 1 : 0);
  const box = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`;
  const barrels = box(-60, -22, 120, 44);
  const ports = path('M-40 22V40M40 22V40');
  // The piston stops short of the ports (x = ±40): a port always opens into its own chamber.
  const x = t === 'reverseSingle' ? -34 + 60 * p : -26 + 52 * p;
  if (t === 'reverseSingle') {
    const dx = (x - 14 + 58) / 6;
    const points = Array.from({ length: 7 }, (_, i) => [
      -58 + i * dx,
      i === 0 || i === 6 ? 0 : i % 2 ? -17 : 17,
    ]);
    return (
      barrels +
      path('M40 22V40M-58 22L-52 32L-46 22') +
      `<polyline points="${points.join(' ')}"/>` +
      box(x - 10, -22, 20, 44) +
      box(x - 14, -11, 4, 22) +
      box(x + 10, -11, 4, 22) +
      box(x + 14, -4, 104, 8) +
      setting(x - 9, 30, x + 7, -33)
    );
  }
  if (t === 'throughRod')
    return (
      barrels +
      ports +
      box(x - 10, -22, 20, 44) +
      box(x - 14, -11, 4, 22) +
      box(x + 10, -11, 4, 22) +
      box(x - 114, -4, 100, 8) +
      box(x + 14, -4, 100, 8) +
      setting(x - 7, 30, x + 7, -33)
    );
  if (t === 'twinSingle' || t === 'twinDouble') {
    const both = t === 'twinDouble',
      center = -25 + 50 * p,
      end = center + 114;
    let s =
      box(-56, -40, 112, 80) +
      path('M-40 40V60M40 40V60') +
      box(center - 8, -40, 16, 80) +
      path('M-56 0H56');
    for (const y of [-20, 20]) {
      s += box(center + 8, y - 5, 106, 10);
      if (both) s += box(center - 114, y - 5, 106, 10);
    }
    return s + box(end - 9, -15, 9, 30) + (both ? box(center - 114, -15, 9, 30) : '');
  }
  if (t === 'multiPosition') {
    // Two tubes on one axis (FluidSIM p. 458): the stop piston on the left, its rod through
    // the dividing wall to the output piston on the right; ports A, M (middle), B.
    // The wall closes round the rod left of M, so M feeds the output piston only.
    const a = state.stages?.[c.id]?.[0] ?? 0,
      xb = -17 + 64 * p,
      xa = Math.min(-43, -76 + 64 * a),
      rodEnd = -17 + 64 * a;
    return (
      box(-90, -18, 180, 36) +
      path('M-80 18V40M-20 18V40M80 18V40') +
      box(xa, -18, 12, 36) +
      box(xa + 12, -3, Math.max(0, rodEnd - xa - 12), 6) +
      '<path fill="#202923" stroke="none" d="M-30 -18H-24V-3H-30ZM-30 3H-24V18H-30Z"/>' +
      box(xb, -18, 12, 36) +
      box(xb + 12, -4, 118, 8)
    );
  }
  const reach = SLIDE_REACH[t],
    carriage = -reach + 2 * reach * p;
  const magnets =
    '<path fill="#202923" stroke="none" d="M-9 -31H9V-25H4V-28H-4V-25H-9ZM-9 -19H-4V-16H4V-19H9V-12H-9Z"/>';
  const shoe =
    t === 'slideMagnetic'
      ? box(-15, -34, 30, 68) +
        magnets +
        '<g transform="scale(1 -1)">' +
        magnets +
        '</g><path fill="#202923" d="M-7 -9H7V-5H-2V5H7V9H-7Z"/>'
      : box(-24, -35, 48, 13) +
        box(-12, -22, 24, 44) +
        (t === 'slideMechanical2'
          ? path('M-12 -11H-18V11H-12M12 -11H18V11H12') + setting(-9, 27, 6, -42)
          : '');
  return barrels + ports + `<g transform="translate(${carriage} 0)">${shoe}</g>`;
}

function serviceAssembly(c, state) {
  const startup = c.type === 'startupValve',
    off = !!state.off?.[c.id];
  const reg = startup ? -14 : 8,
    tap = startup ? 14 : 61;
  const filter =
    path(`M-100 0H-68L-52 -16L-36 0L-52 16L-68 0M-60 8H-44M-52 16V${startup ? 58 : 31}`) +
    path('M-52 -16V8', '3 3');
  const body =
    `<g transform="translate(${reg} 0)">` +
    path('M12 0H21V23H0V12', '3 2') +
    '<rect x="-12" y="-12" width="24" height="24" fill="#fff"/>' +
    arrow(0, 0, 12, 0) +
    arrow(0, 0, -12, 0) +
    // relieving regulator: it vents the outlet when the pressure there is too high
    fine('M-12 -10L-18 -6.5L-12 -3') +
    '<g transform="translate(0 -12) rotate(-90)">' +
    spring(0, 0, 1, 6, 0.7) +
    '</g>' +
    setting(-9, -18, 11, -33) +
    '</g>';
  const gauge =
    line(tap, 0, tap, -17) +
    `<circle cx="${tap}" cy="-27" r="10"/><circle cx="${tap}" r="2" fill="#202923"/>` +
    setting(tap + 4, -23, tap - 5, -32);
  let s =
    path('M-86 -43H86V51H-86Z', '7 3 2 3') +
    filter +
    line(-36, 0, reg - 12, 0) +
    body +
    line(reg + 12, 0, startup ? 40 : 100, 0) +
    gauge;
  if (!startup) return s;
  const cells =
    '<rect x="40" y="-11" width="22" height="44" fill="#fff"/>' +
    path('M40 11H62M40 22H46M46 18V26M40 7H46M46 4V10') +
    arrow(40, 0, 62, 0) +
    arrow(62, 22, 40, 29);
  return (
    s +
    path('M40 7H31V15M26 15H36L31 24ZM62 0H100') +
    `<g transform="translate(0 ${off ? -22 : 0})">${cells}` +
    path('M51 -11V-17M44 -17H58') +
    '<g transform="translate(51 33) rotate(90)">' +
    spring(0, 0, 1, 4, 0.4) +
    '</g></g>'
  );
}

// Original line drawings for the instrument and logic families, FluidSIM 5 pp.440–465,480.
function deviceSymbol(c, state, mini) {
  const t = TYPES[c.type],
    type = c.type,
    d = state.devices?.[c.id] || {},
    p = (i) => state.pressure?.[c.id + ':' + i] ?? 0;
  const circle = (x, y, r, on = false) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${on ? LIVE : '#fff'}"/>`;
  const text = (x, y, str, size = 11) =>
    `<text x="${x}" y="${y}" text-anchor="middle" fill="#202923" stroke="none" font-size="${size}">${str}</text>`;
  const read = (str, y = 57) => (mini ? '' : text(0, y, str));
  const frame = (x, y, w, h) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" stroke-dasharray="12 3 2 3"/>`;
  const dots = (...at) =>
    at
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#202923" stroke="none"/>`)
      .join('');
  const spring = fine('M18 -16h4l3 -8 5 16 5 -16 5 16 5 -8');
  const contact = fine('M-15 -9h4l9 -4m-2 4h4');
  if (type === 'peConverter')
    return (
      path('M0 -40V-24M0 24V40M-24 -24H24V24H-24ZM-24 -12H-34M-24 12H-34M24 0H38') +
      fine('M0 -20L9 -11L0 -2L-9 -11ZM-3 -17V-5M3 -17V-5M-9 6H9M-10 16h5l10 -4M5 16h5') +
      setting(-34, -12, -24, -12) +
      setting(-34, 12, -24, 12) +
      text(-43, -9, 'p1') +
      text(-43, 15, 'p2') +
      `<rect x="-4" y="3" width="8" height="6" fill="${state.pswitch?.[c.label?.toUpperCase()] ? LIVE : '#202923'}"/>`
    );
  if (type === 'differentialGauge')
    return (
      path('M-40 0H40') +
      circle(0, 0, 21) +
      setting(3, 3, -11, -11) +
      read((p(0) - p(1)).toFixed(2) + ' bar', 38)
    );
  if (type === 'pressureIndicator')
    return path('M0 40V20') + circle(0, 0, 20, d.on) + path('M-14 -14L14 14M-14 14L14 -14');
  if (type === 'vacuumSwitch' || type === 'diffPressureSwitch') {
    const diff = type === 'diffPressureSwitch';
    return (
      path('M-18 -18H18V18H-18ZM-18 18L18 -18') +
      (diff
        ? path('M-40 -20H-30V-9H-18M-40 20H-30V9H-18M0 -18V-35M0 18V35') +
          `<g transform="translate(0 16)">${spring}</g>` +
          fine('M12 3V7L7 15M12 14V17') +
          setting(27, 18, 38, -18) +
          text(-10, -5, 'p')
        : path('M18 0H40M18 -18V-38') + setting(34, -20, -2, -36) + contact + text(10, 14, 'P')) +
      (d.signal ? circle(3, 13, 2.5, true) : '')
    );
  }
  if (t.meter || c.sp1 !== undefined) {
    const sensor = c.sp1 !== undefined,
      flow = t.meter,
      dual = type === 'pressureSensorDual';
    let s = '';
    if (flow)
      s =
        `<g transform="translate(${sensor ? -20 : 0} 0)">` +
        path('M0 -40V40') +
        circle(0, 0, 20) +
        path('M-14 -14Q4 0 -14 14M14 -14Q-4 0 14 14') +
        (type === 'flowMeterTotal' ? path('M-10 8V-8L0 0L10 -8V8') : '') +
        '</g>';
    if (sensor)
      s +=
        `<g transform="translate(${flow ? 20 : 0} 0)">` +
        path('M-20 -20H20V40H-20ZM-20 20H20M-20 -20V-40') +
        fine(
          'M-20 -20L20 20M5 25V35M11 25V35M2 28H14M2 32H14M0 -11H4L12 -16M12 -11H17M8 -17V-10' +
            (dual ? '' : 'M4 1V-3A4 4 0 0 1 12 -3V1'),
        ) +
        setting(-37, -22, -4, -38) +
        text(-10, 14, flow ? 'q' : 'p', 14) +
        setting(-4, 37, -15, 24) +
        (dual || flow ? text(-5, -10, '2', 9) : '') +
        // green dots only while an output is switched
        (d.signal ? circle(16.5, 4, 2.5, true) : '') +
        (d.signalB ? circle(16.5, 11, 2.5, true) : '') +
        '</g>';
    if (!flow) s += dual ? path('M-40 -20H-30V-9H-20M-40 20H-30V9H-20') : path('M-40 0H-20');
    const total = type === 'flowMeterTotal' || c.modeA === 'Volume';
    return (
      s +
      read(
        flow
          ? '≈ ' + (total ? d.total || 0 : d.flow || 0).toFixed(2) + (total ? ' l' : ' l/min')
          : p(0).toFixed(2) + (dual ? ' / ' + p(1).toFixed(2) : '') + ' bar',
        69,
      )
    );
  }
  if (t.nozzle) {
    const pulse = type === 'ejectorPulse';
    return (
      (pulse
        ? path(
            'M-44 -47H44V40H-44ZM0 -60V-38M-10 -38H10A9 9 0 0 1 10 -20H-10A9 9 0 0 1 -10 -38M0 -20V-5M-34 20V-5H34V31H0M-22 -14H22V4H-22ZM-8 -10L-13 -5L-8 0M8 -10L13 -5L8 0M-13 -5H13',
          ) +
          circle(-9.6, -5, 2.4) +
          path('M0 -14L5 -18H29V-10H22', '3 2') +
          dots([0, -5], [-34, 20], [0, 31])
        : '') +
      `<g transform="translate(0 ${pulse ? 20 : 0})">` +
      path('M-60 0H46V-5L54 0L46 5V0M-16 -10Q0 1 16 -10M-16 10Q0 -1 16 10M0 5V40') +
      (pulse ? '' : path('M-43 -21H43V21H-43Z')) +
      '</g>'
    );
  }
  if (type === 'suctionCup')
    return (
      path('M0 -40V-10L-28 18L-22 24L-28 30M0 -10L28 18L22 24L28 30') +
      (d.workpiece ? path('M-31 33H31V39H-31Z') : '') +
      read(d.held ? 'held' : 'dropped', 55)
    );
  if (type === 'vacuumSecurityValve')
    return (
      path(
        'M0 -60V-34M-36 -45H36V52H-36ZM-17 -34H17V0H-17ZM0 0V8L-24 30L0 52L24 30L0 8M0 52V60M0 -12H10',
      ) +
      arrow(0, -12, 0, -30) +
      path('M-24 30H24', '3 3')
    );
  if (t.compensator)
    return (
      path('M0 -40V-20M0 20V40M-20 -20H20V20H-20Z') +
      path('M-40 0H-20M20 12H50V20H60', '4 4') +
      `<g transform="translate(2 0)">${spring}</g>` +
      arrow(t.opening ? -11 : 0, 20, t.opening ? -11 : 0, -20) +
      (type.endsWith('Adj') ? setting(25, 2, 41, -32) : '')
    );
  if (type === 'ringSensor')
    return (
      path('M60 0H-42V-20H40V20H-42V0M20 -40V-10H-22M20 20V10H-22') +
      arrow(-22, -10, -41, -4) +
      arrow(-22, 10, -41, 4) +
      arrow(-12, 0, 40, 0) +
      (d.object ? circle(-34, 0, 6, true) : '')
    );
  if (type === 'pneumaticCounter')
    return (
      path(
        'M-80 0H-70M-70 -7V7L-58 0ZM-58 0H-50M-50 -20H50V20H-50ZM14 -20V20M40 -40V-14M40 14V40M50 0H58L70 -7V7L58 0M70 0H80M50 -19H64V-11H50M64 -21V-9',
      ) +
      // the counter field with what is left to count, and the contact between 1 and 2
      circle(-18, 0, 16) +
      arrow(-25, -14.4, -18, -16) +
      text(-18, 4, d.remaining ?? c.preset, 10) +
      circle(40, -12, 2.4) +
      circle(40, 12, 2.4) +
      line(40, 9.6, d.remaining === 0 ? 40 : 30, d.remaining === 0 ? -9.6 : -10)
    );
  if (type === 'quickstepper')
    return (
      path('M-146 -50H134V50H-146Z') +
      t.ports
        .map(([x, y], i) =>
          i < 4
            ? line(x, y, -128, y)
            : line(x, y, x, Math.sign(y) * 28) +
              circle(x, Math.sign(y) * 24, 4, i === 3 + d.step && d.on),
        )
        .join('') +
      text(0, 4, 'Quickstepper  ·  ' + (d.step || 1))
    );
  const valve32 =
    path(
      'M-22 -12H22V12H-22ZM0 -12V12M-6 12V4M-10 4H-2M6 12V4M2 4H10M-34 0L-42 -5V5ZM-34 0H-22M22 0l3 -6 4 12 4 -12 4 12 3 -6',
    ) +
    arrow(-16, 12, -16, -12) +
    arrow(6, -12, 16, 12);
  const tank = path('M-70 -28H-48A8 8 0 0 1 -48 -12H-70A8 8 0 0 1 -70 -28');
  if (t.stepper) {
    // Guide pp. 450–451. A, the lamp, Zn and the supply of the upper valve are one line. The memory
    // valve stands with the working cell on the lines A and P: the right cell (A vented) while the
    // step is off, the left cell (P to A) while it is on. TAB, the last step, starts on.
    const last = type === 'stepperTAB',
      on = d.on ?? c.initial === 'Right',
      m = on ? 15 : -5;
    return (
      frame(-94, -69, 188, 138) +
      text(-78, -55, type.slice(-3), 9) +
      path(
        'M0 -80V-10M-100 20H100M-100 60H100M0 10V20M100 0H88V-64H-47V-55M-80 80V-49H-72M-47 -43V-31' +
          (last ? 'M-100 40H-88V-31H43' : 'M-100 40H-47V-31H43'),
      ) +
      // Double-piloted memory valve with the manual operators at either end.
      `<g transform="translate(${m} 0)">` +
      path(
        'M-20 -10H20V10H-20ZM0 -10V10M-5 10V4M-9 4H-1M5 10V4M1 4H9M-20 -7H-29V-4H-20M20 -7H29V-4H20M-20 0H-29L-36 -4V4L-29 0M20 0H29L36 -4V4L29 0',
      ) +
      arrow(-15, 10, -15, -10) +
      arrow(5, -10, 15, 10) +
      '</g>' +
      '<g transform="translate(-50 -49) scale(.53)">' +
      valve32 +
      '</g>' +
      path('M10 10V13M7 13H13L10 18ZM-41.5 -42.6V-40M-44.5 -40H-38.5L-41.5 -35Z') +
      circle(52, -31, 9, on && !mini) +
      path('M46 -37L58 -25M58 -37L46 -25') +
      (last
        ? path(`M-100 0H-76V35H-27V60M-52 35V0H${m - 36}M${m + 36} 0H66V40H100`)
        : path(`M-100 0H${m - 36}M${m + 36} 0H56V35M30 60V35H78V40H100`)) +
      `<g transform="translate(${last ? -52 : 56} 35)">` +
      path('M-19 -8H19V8H-19ZM-19 0H19M-6 -5L-11 0L-6 5M6 -5L11 0L6 5') +
      circle(-7.5, 0, 2.6) +
      '</g>' +
      dots([0, -31], [-47, -31], [0, 20], last ? [-27, 60] : [30, 60], [last ? -52 : 56, 35])
    );
  }
  if (type === 'twoHandZSB')
    // Guide p. 451: both inputs meet in the two-pressure valve (below), which feeds the 3/2 valve and,
    // through the quick exhaust valve (above), output 2. The shuttle valve on the right lets either
    // hand start the delay (filter, throttle with check valve, reservoir) that closes the 3/2 valve.
    return (
      frame(-90, -45, 180, 90) +
      // two-pressure valve
      path(
        'M-100 20H-58M-12 20H100M-58 11H-12V29H-58ZM-52 15V25M-18 15V25M-52 18.5H-18M-52 21.5H-18M-46 11V15M-24 11V15M-46 29V25M-24 29V25M-47 11V8',
      ) +
      // quick exhaust valve
      path(
        'M-58 -29H-12V-11H-58ZM-40 -60V-20M-47 -8V-9.5H-66V-20H100M-49 -25L-54 -20L-49 -15M-21 -25L-16 -20L-21 -15',
      ) +
      path('M-40 -29L-35 -35H-5V-24H-12', '3 3') +
      circle(-50.5, -20, 3) +
      '<circle cx="-40" cy="-20" r="1.6" fill="#202923" stroke="none"/>' +
      // 3/2 valve: spring on the left, air from the reservoir on the right
      path(
        'M-51 -8H-19V8H-51ZM-35 -8V8M-40 8V3M-43 3H-37M-31 8V3M-34 3H-28M-51 0l-2 -4 3 8 -5 -8 -3 8 -2 -4M-19 0L-13 -4V4ZM-40 8V9.5H-6V34M-10 34H-2L-6 41Z',
      ) +
      arrow(-47, 8, -47, -8) +
      arrow(-31, -8, -23, 8) +
      // reservoir, throttle with check valve, filter
      path(
        'M-6 -7H10A7 7 0 0 1 10 7H-6A7 7 0 0 1 -6 -7M17 0H40M23 -7Q29 0 35 -7M23 7Q29 0 35 7M20 0V13H38V0M28 9L32 13L28 17M40 0L49 -9L58 0L49 9ZM58 0H74',
      ) +
      path('M49 -9V9', '3 3') +
      setting(24, 8, 34, -8) +
      circle(28, 13, 2.4) +
      // shuttle valve
      path('M66 -13H82V13H66ZM74 -13V20M70 -4L74 -9L78 -4M70 4L74 9L78 4') +
      path('M-80 20V-37H74V-13', '3 3') +
      // the outlet of the 3/2 valve also holds it from the spring side
      path('M-66 -9.5V0H-62', '3 2') +
      dots([-80, 20], [74, 20], [-66, -9.5]) +
      circle(74, 6, 2.6) +
      (d.on ? circle(84, -31, 4, true) : '')
    );
  return (
    frame(-88, -36, 176, 70) +
    path('M40 -40V-12M40 12V40M60 40V17H50V12M-28 0H-8') +
    '<g transform="translate(34 0)">' +
    (type === 'timeDelayGroupNO'
      ? path(
          'M-22 -12H22V12H-22ZM0 -12V12M-16 12V4M-20 4H-12M16 12V4M12 4H20M-34 0L-42 -5V5ZM-34 0H-22M22 0l3 -6 4 12 4 -12 4 12 3 -6',
        ) +
        arrow(-16, -12, -6, 12) +
        arrow(6, 12, 6, -12)
      : valve32) +
    '</g>' +
    (t.delayGroup
      ? tank +
        path(
          'M-100 0H-8M-40 -20H-36V0M-74 -10H-46V29H-74ZM-67 -7Q-60 1 -53 -7M-67 7Q-60 -1 -53 7M-70 0V18H-50V0M-62 13L-57 18L-62 23',
        ) +
        circle(-61.2, 18, 3) +
        [-70, -50, -36].map((x) => `<circle cx="${x}" cy="0" r="1.6" fill="#202923"/>`).join('') +
        setting(-67, 11, -54, -9)
      : // p. 449: air from 1 waits at the pressure valve and 12 opens it. The vacuum type opens the other way.
        path(
          'M-60 40V14M-74 -14H-46V14H-74ZM-60 -14V-18L-70 -20L-50 -23L-70 -26L-50 -29L-60 -31M-46 0H-28M-74 0H-82V26H40',
        ) +
        (type === 'vacuumActuatorValve' ? arrow(-74, -7, -46, -7) : arrow(-74, 7, -46, 7)) +
        '<circle cx="40" cy="26" r="1.8" fill="#202923"/>' +
        setting(-77, -17, -44, -33)) +
    (d.on ? circle(74, -22, 4, true) : '')
  );
}

export function symbol(c, state = {}, mini = false) {
  const t = TYPES[c.type];
  let s = serviceSymbol(c, state);
  if (t.regulator) s = regulatorSymbol(c);
  if (t.pilotCheck || c.type === 'springCheck') s = checkBody(c);
  if (t.restriction)
    s =
      path('M0 -40V40') +
      path(
        c.type === 'nozzle'
          ? 'M-21 -30Q-4 0 -21 30M21 -30Q4 0 21 30'
          : 'M-22 -18L-5 0L-22 18M22 -18L5 0L22 18',
      ) +
      (c.type === 'orificeAdjustable' ? setting(-26, 34, 26, -34) : '');
  if (t.linear) s = linearSymbol(c, state);
  if (c.type === 'serviceDetailed' || c.type === 'startupValve') s = serviceAssembly(c, state);
  if (t.drawing) s = annotation(c);
  if (c.type === 'source')
    s = `<path d="M0 -40V-15M0 -15L-19 16H19Z" fill="${state.off?.[c.id] ? '#e5e9ec' : '#d7f3fd'}"/>`;
  if (c.type === 'exhaust') s = '<path d="M0 -20V-6M-17 -6H17L0 16Z"/>';
  if (c.type === 'tubeNode') s = '<circle r="4.5" fill="#202923"/>';
  if (c.type === 'junction') s = '<path d="M-40 0H40M0 0V-40"/><circle r="4" fill="#202923"/>';
  if (c.type === 'single' || c.type === 'double') {
    const p = mini ? -0.3 : state.position?.[c.id] || 0,
      // left face of the piston; it stops short of both ports (x = ±40)
      px = -34 + 52 * Math.max(0, p);
    s = `<rect x="-60" y="-25" width="120" height="50" fill="#fff"/><rect x="-59" y="-24" width="${Math.max(1, px + 59)}" height="48" fill="${state.chambers?.[c.id + ':0'] ? '#b9e9fb' : '#f3f7f9'}" stroke="none"/><rect x="${px}" y="-24.5" width="16" height="49" fill="#fff"/><rect x="${px + 16}" y="-3" width="100" height="6" fill="#fff"/><path d="M-40 25V40"/>`;
    if (c.type === 'double') s += '<path d="M40 25V40"/>';
    else {
      // FluidSIM 5 guide p. 453: the return spring fills the rod chamber, which breathes to the open
      // air through a vent (the small triangle).
      const dx = (43 - px) / 7;
      s +=
        `<path d="M${px + 16} 24l${dx} -48 ${dx} 48 ${dx} -48 ${dx} 48 ${dx} -48 ${dx} 48 ${dx} -48" ${FINE}/>` +
        `<rect x="${px + 16}" y="-3" width="100" height="6" fill="#fff"/><path d="M44 25L50 35L56 25"/>`;
    }
  }
  if (isValve(c)) s = valve(c, state, mini);
  if (c.type === 'pressureSwitch') {
    // Pneumatic-electric converter: air at X (below) acts on the switch; drawn as the book's
    // "P" box with the electrical output marked by a contact stroke. Green while switched.
    const on = !mini && state.pswitch?.[(c.label || '').toUpperCase()];
    s =
      line(0, 40, 0, 14) +
      `<rect x="-16" y="-14" width="32" height="28" fill="${on ? LIVE : '#fff'}" ${on ? 'stroke="#0a8f6e" stroke-width="2.4"' : ''}/>` +
      '<text x="0" y="6" text-anchor="middle" font-family="Inter, IBM Plex Sans Thai, sans-serif" font-size="16" font-weight="600" stroke="none" fill="#202923">P</text>' +
      line(16, 0, 26, 0) +
      line(26, -6, 34, 6);
  }
  if (c.type === 'pressureSeq')
    // FluidSIM pressure sequence valve: on the pilot line an adjustable pressure valve (square,
    // offset arrow, adjustable spring, dashed control line from its inlet) opens at the set
    // pressure and switches the 3/2 valve. One housing (chain line) round both.
    s =
      '<rect x="-160" y="-36" width="292" height="72" fill="none" stroke-dasharray="12 3 2 3"/>' +
      s +
      '<rect x="-148" y="-13" width="26" height="26" fill="#fff"/>' +
      arrow(-143, 6, -127, 6) +
      '<path d="M-135 -13V-16l-5 -2 10 -3 -10 -3 10 -3 -5 -2V-31" fill="none"/>' +
      setting(-143, -16, -127, -30) +
      '<path d="M-153 0V22H-135V13" fill="none" stroke-dasharray="3 2"/>';
  if (c.type === 'timeDelay')
    // FluidSIM time delay valve: pilot air fills a small reservoir through a throttle; a check
    // valve in parallel empties it at once when the signal goes (immediate reset). The housing
    // covers both valve positions.
    s =
      // Laid out apart so each part reads on its own: throttle on the pilot line, the check
      // valve on its own bypass below it, then the reservoir before the valve.
      '<rect x="-172" y="-36" width="304" height="72" fill="none" stroke-dasharray="12 3 2 3"/>' +
      s +
      '<path d="M-157 -8Q-150 0 -143 -8M-157 8Q-150 0 -143 8"/>' +
      setting(-159, 8, -141, -10) +
      '<path d="M-166 0V22H-134V0"/>' +
      '<circle cx="-166" cy="0" r="2" fill="#202923"/><circle cx="-134" cy="0" r="2" fill="#202923"/>' +
      `<g transform="translate(-150 22)">${checkSymbol(-16, 16, 0, true)}</g>` +
      '<rect x="-127" y="10" width="20" height="16" rx="4" fill="#fff"/>' +
      line(-117, 0, -117, 10);
  if (c.type === 'nonReturn') s = checkSymbol(-40, 40, 0);
  if (c.type === 'distributor') {
    const count = c.outlets ?? 6;
    s =
      line(-120, 0, -100, 0) +
      '<rect x="-100" y="-12" width="' +
      count * 40 +
      '" height="24" fill="#fff"/>';
    for (let i = 1; i <= count; i++) {
      const x = TYPES.distributor.ports[i][0];
      s += line(x, -40, x, -12);
      if (!mini)
        s +=
          '<text x="' +
          x +
          '" y="4" font-size="11" text-anchor="middle" stroke="none" fill="#4f5f58">2</text>';
    }
  }
  if (c.type === 'serviceUnit')
    // Simplified air service unit (filter, regulator and gauge in one housing).
    s =
      line(-40, 0, -28, 0) +
      line(28, 0, 40, 0) +
      // Festo simplified symbol: housing with the filter's dashed line and a gauge.
      '<rect x="-28" y="-16" width="56" height="32" fill="#fff"/>' +
      line(-16, -16, -16, 16, 'stroke-dasharray="3 2.5"') +
      setting(-16, 16, -16, 28) +
      '<circle cx="6" cy="0" r="10" fill="#fff"/>' +
      setting(12, 6, 0, -6);
  if (c.type === 'gauge') {
    const p = state.pressure?.[c.id + ':0'],
      on = p !== undefined ? p > 0 : state.ports?.[c.id + ':0'] === 'supply';
    s =
      (p !== undefined
        ? `<text x="22" y="5" font-family="Inter, IBM Plex Sans Thai, sans-serif" font-size="12" fill="#0b6f8c" stroke="none">${p.toFixed(1)} bar</text>`
        : '') +
      line(0, 40, 0, 16) +
      `<circle cx="0" cy="0" r="16" fill="${on ? '#d7f3fd' : '#fff'}"/>` +
      // p. 461: an arrow through the centre, up-left at rest; it swings to the right with pressure
      (on ? setting(-8, 8, 10, -10) : setting(8, 8, -10, -10));
  }
  if (c.type === 'airMotor') {
    const r = state.rotation?.[c.id] || 0,
      rad = (r * Math.PI) / 180;
    s =
      line(-40, 0, -22, 0) +
      line(22, 0, 40, 0) +
      '<circle cx="0" cy="0" r="22" fill="#fff"/>' +
      // Pneumatic motor, both directions: hollow triangles on the A and B lines pointing in
      // (energy flows into the motor); filled would mean hydraulic, outward a pump/compressor.
      '<path d="M-20.5 -8L-9 0L-20.5 8M20.5 -8L9 0L20.5 8"/>' +
      // shaft, the double arrow for both directions, and a marker that turns while the motor runs
      '<rect x="-3" y="-38" width="6" height="16" fill="#fff"/>' +
      '<path d="M-17 23Q0 36 17 23" marker-end="url(#airArrow)" marker-start="url(#airArrow)"/>' +
      (r ? line(0, 0, 8 * Math.cos(rad), 8 * Math.sin(rad), 'stroke="#0a9a81"') : '');
  }
  if (c.type === 'semiRotary') {
    const a = (state.position?.[c.id] || 0) * Math.PI;
    s =
      // FluidSIM 5 guide p. 461: a half disc with the two air inlets (hollow triangles pointing in) on
      // the flat side, the shaft on the round side and a double arrow across it.
      line(-20, 40, -20, 10) +
      line(20, 40, 20, 10) +
      '<path d="M-28 10A28 28 0 0 1 28 10Z" fill="#fff"/>' +
      '<path d="M-25 10L-20 2L-15 10M15 10L20 2L25 10"/>' +
      '<rect x="-3" y="-34" width="6" height="16" fill="#fff"/>' +
      `<path d="M-19 -20Q0 -34 19 -20" marker-end="url(#airArrow)" marker-start="url(#airArrow)"/>` +
      // pointer showing the angle from 0° (left) to 180° (right)
      (mini
        ? ''
        : line(
            0,
            10,
            -20 * Math.cos(a),
            10 - 20 * Math.sin(a),
            'stroke="#0a9a81" stroke-width="2.4"',
          ));
  }
  if (c.type === 'shuttle' || c.type === 'quickExhaust') {
    // FluidSIM 5 guide pp. 435–436: one line runs from seat to seat, the outlet joins it at the dot,
    // and the ball sits in the seat it closes: the other inlet's (shuttle), or P while the quick
    // exhaust valve exhausts. At rest it is drawn in the left seat, as in the guide.
    const st = state.logic?.[c.id],
      bx = st === (c.type === 'shuttle' ? 'X' : 'P') ? 13.6 : -13.6;
    s =
      '<rect x="-26" y="-13" width="52" height="26" fill="#fff"/>' +
      line(-40, 0, c.type === 'shuttle' ? 40 : 26, 0) +
      line(0, -40, 0, 0) +
      '<path d="M-12 -8L-20 0L-12 8M12 -8L20 0L12 8"/>' +
      (c.type === 'shuttle'
        ? ''
        : '<path d="M26 -6H42V6H26M31 -6V0M37 -6V0M34 6V0M42 -5L50 0L42 5"/><path d="M0 -21H36V-10H26" stroke-dasharray="3 2.5"/>') +
      `<circle class="ball" cx="${bx}" cy="0" r="4.5" fill="#fff"/>` +
      '<circle cx="0" cy="0" r="2" fill="#202923"/>';
  }
  if (c.type === 'twoPressure')
    // Two-pressure valve (AND), FluidSIM 5 guide p. 436: a double piston (two plates joined by a
    // rod) between the seats of both inlets; the three lines end at the housing.
    s =
      '<rect x="-26" y="-13" width="52" height="26" fill="#fff"/>' +
      line(-40, 0, -26, 0) +
      line(26, 0, 40, 0) +
      line(0, -40, 0, -13) +
      '<path d="M-19 -7V7M19 -7V7M-19 -2H19M-19 2H19"/>' +
      '<path d="M-12 -13V-7M12 -13V-7M-12 13V7M12 13V7"/>';
  if (c.type === 'throttle' || c.type === 'flowControl') {
    // FluidSIM 5 guide p. 439: the line runs through between two arcs that lie on either side of it,
    // with the adjusting arrow across; the one-way version adds a check valve on a branch below.
    const restriction =
      '<path d="M-10 -11Q0 1 10 -11M-10 11Q0 -1 10 11"/>' + setting(-11, 14, 11, -14);
    if (c.type === 'throttle') s = line(-40, 0, 40, 0) + restriction;
    else
      s =
        '<rect x="-32" y="-20" width="64" height="50" fill="none"/>' +
        line(-40, 0, 40, 0) +
        restriction +
        '<path d="M-24 0V20M24 0V20"/>' +
        `<g transform="translate(0 20)">${checkSymbol(-24, 24, 0, true)}</g>` +
        '<circle cx="-24" cy="0" r="2" fill="#202923"/><circle cx="24" cy="0" r="2" fill="#202923"/>';
  }
  if (TYPES[c.type].electric) s = electricSymbol(c, state, mini);
  if (t.device || c.type === 'peConverter') s = deviceSymbol(c, state, mini);
  // Many small parts in one housing: drawn a little finer so that they stay apart.
  if (t.stepper || /^(twoHandZSB|pressureSeqGroup|vacuumActuatorValve|timeDelayGroup)/.test(c.type))
    s = `<g stroke-width="1.35">${s}</g>`;
  // Dashed lines (pilot lines, links, housings) are fine lines; a drawn rectangle keeps its own.
  if (c.type !== 'rectangle' && c.type !== 'ellipse')
    s = s.replace(
      /<(?:path|rect|line)(?=[^>]*stroke-dasharray)(?![^>]*stroke-width)/g,
      '$& ' + FINE,
    );
  const ports = mini
    ? ''
    : TYPES[c.type].ports
        .map(([x, y], p) => [x, y, portLabel(c, p), p])
        .filter(([, , , p]) => portEnabled(c, p))
        .map(
          ([x, y, label, p]) =>
            `<g data-port="${c.id}:${p}"><circle cx="${x}" cy="${y}" r="14" fill="transparent" stroke="none"/>${c.type === 'tubeNode' || c.type === 'wireNode' ? '' : `<circle class="port" cx="${x}" cy="${y}" r="3.5" fill="#fff" stroke="#547769" stroke-width="1.3"/>${c.type === 'distributor' && p ? '' : c.type === 'quickstepper' && p >= 4 ? `<text x="${x}" y="${y < 0 ? -44 : 48}" font-size="9" text-anchor="middle" stroke="#fff" stroke-width="3" paint-order="stroke" fill="#4f5f58">${label}</text>` : portText(x, y, label, t.logic ? p < 2 : t.linear ? false : undefined)}`}</g>`,
        )
        .join('');
  // Plugged ports: a closing bar across the end of the port (FluidSIM terminator).
  // Exhaust ports: a short stub and an open triangle pointing away from the valve
  // (ISO 1219-1 exhaust without connection), as on the Exhaust Port part.
  if (!mini && c.plugs)
    for (const [k, kind] of Object.entries(c.plugs)) {
      const q = TYPES[c.type].ports[k];
      if (!q) continue;
      const [x, y] = q,
        side = Math.abs(x) > Math.abs(y),
        d = side ? Math.sign(x) : Math.sign(y) || 1;
      if (kind === 'exhaust') {
        // Along the port direction: stub 5→19, base at 19 (half-width 7), tip at 31 — past the
        // port names, so a name never touches the next port's triangle (5/2: R P S 20 apart).
        const at = (along, across) =>
          side ? `${x + d * along} ${y + across}` : `${x + across} ${y + d * along}`;
        s += `<path class="port-exhaust" d="M${at(0, 0)}L${at(19, 0)}M${at(19, -7)}L${at(19, 7)}L${at(31, 0)}Z"/>`;
      } else
        s += side
          ? `<path d="M${x} ${y}H${x + d * 7}"/><path d="M${x + d * 7} ${y - 7}V${y + 7}" stroke-width="4"/>`
          : `<path d="M${x} ${y}V${y + d * 7}"/><path d="M${x - 7} ${y + d * 7}H${x + 7}" stroke-width="4"/>`;
    }
  return `<g fill="none" stroke="#202923" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${s}</g>${ports}`;
}
// Electrical symbols (IEC 60617, upright as in the course book): terminals at y −40 / +40.
// While simulating, a contact is drawn in its actual position and a load with current is
// filled (coil green, lamp yellow).
const LIVE = '#bdeedd';
function electricSymbol(c, state, mini) {
  const t = c.type;
  if (t === 'wireNode') return '<circle r="3.5" fill="#202923"/>';
  if (t === 'supply24' || t === 'supply0') {
    const top = t === 'supply24',
      y = top ? 20 : -20;
    return (
      line(0, y, 0, top ? 5 : -5) +
      `<circle cx="0" cy="0" r="5" fill="#fff"/>` +
      `<text x="10" y="${top ? -2 : 6}" font-family="Inter, IBM Plex Sans Thai, sans-serif" font-size="13" font-weight="bold" stroke="none" fill="${top ? '#b8322a' : '#245fae'}">${top ? '+24 V' : '0 V'}</text>`
    );
  }
  if (TYPES[t].logic) return logicSymbol(c, state, mini);
  if (TYPES[t].sensor) return sensorSymbol(c, state, mini);
  const on = !mini && state.powered?.[c.id];
  if (TYPES[t].timer || TYPES[t].counter) return timerCounterSymbol(c, state, mini, on);
  if (t === 'relay' || t === 'solenoid' || t === 'lamp' || t === 'buzzer') {
    let body;
    if (t === 'lamp')
      body =
        `<circle r="12" fill="${on ? '#ffe680' : '#fff'}"/>` +
        fineLine(-8.5, -8.5, 8.5, 8.5) +
        fineLine(-8.5, 8.5, 8.5, -8.5) +
        (on
          ? '<circle r="19" fill="none" stroke="#f2c230" stroke-width="3" stroke-opacity="0.5"/>'
          : '');
    else if (t === 'buzzer')
      // Buzzer (guide p. 470), as on the electrical pages.
      body = `<path d="M0 -40V-6H5M0 40V6H5M16 -12A12 12 0 0 0 16 12Z" fill="none"/><path d="M16 -12A12 12 0 0 0 16 12Z" fill="${on ? '#ffe680' : '#fff'}"/>`;
    else
      body =
        `<rect x="-15" y="-10" width="30" height="20" fill="${on ? LIVE : '#fff'}" ${on ? 'stroke="#0a8f6e" stroke-width="2.4"' : ''}/>` +
        // valve solenoid: the coil box with a diagonal stroke, as in the course book
        (t === 'solenoid' ? fineLine(-11, 10, 11, -10) : '');
    const top = t === 'lamp' ? -12 : -10,
      bottom = t === 'lamp' ? 12 : 10;
    return (t === 'buzzer' ? '' : line(0, -40, 0, top) + line(0, 40, 0, bottom)) + body;
  }
  // Contacts: fixed contact at the top, moving blade from the bottom terminal.
  const nc = t.endsWith('NC'),
    operated = mini
      ? false
      : t.startsWith('contact')
        ? !!state.relay?.[(c.label || '').toUpperCase()]
        : t.startsWith('press')
          ? !!state.pswitch?.[(c.label || '').toUpperCase()]
          : TYPES[t].mech
            ? !!state.emech?.[c.id]
            : !!state.active?.[c.id],
    isClosed = nc ? !operated : operated;
  const changeover = TYPES[t].changeover;
  const bx = changeover ? (operated ? 10 : -6) : nc ? (isClosed ? 6.5 : -4.5) : isClosed ? 0 : -6;
  let g;
  if (changeover) {
    // The blade pivots at common and touches only the selected fixed terminal.
    g =
      path('M-20 -40V-14H-7M20 -40V-14M0 40V14') +
      line(0, 14, operated ? 20 : -14, operated ? -14 : -18);
  } else {
    g = line(0, -40, 0, -14) + line(0, 40, 0, 14);
    if (nc) g += line(0, -14, 10, -14);
    // Blade: open NO leans left; closed NO stands on the top contact; NC rests against its stop.
    g += nc
      ? isClosed
        ? line(0, 14, 13, -18)
        : line(0, 14, -9, -16)
      : isClosed
        ? line(0, 14, 0, -14, `stroke="#0a8f6e" stroke-width="2.6"`)
        : line(0, 14, -12, -14);
  }
  if (TYPES[t].reed) {
    g +=
      line(bx, 0, -24, 0, 'stroke-dasharray="3 3"') +
      fine('M-24 0L-35 -11L-46 0L-35 11ZM-38 -8V8M-32 -8V8') +
      '<path d="M-51 -11H-60V11H-51V6H-55V-6H-51Z" fill="#202923" stroke="none"/>';
  }
  // Operator for a switch: dashed link from the blade to a pushbutton ("E") or a detent switch.
  if (c.type.startsWith('push') || c.type.startsWith('switch')) {
    const lift = c.type.startsWith('push') && operated ? 4 : 0;
    g +=
      // FluidSIM 5 guide pp. 479–480 (EN 60617-02-13-05): the push-button head is an "E"; a detent
      // switch has the V of the detent in its link (it stays where it is put).
      (c.type.startsWith('switch')
        ? line(bx, 0, -11, 0, 'stroke-dasharray="3 2.5"') +
          fine('M-11 0L-15 6L-19 0') +
          line(-19, 0, -26, 0, 'stroke-dasharray="3 2.5"')
        : line(bx, 0, -26 + lift, 0, 'stroke-dasharray="3 2.5"')) +
      fine(`M${-20 + lift} -7H${-26 + lift}V7H${-20 + lift}`);
  }

  const delay = TYPES[t].timerContact;
  if (delay)
    // Delayed contact (IEC 60617 S00243–S00246): a double link from the blade with the delay
    // arc — on-delay "(" crossed by the link, off-delay ")" with the link ending on it.
    g +=
      fineLine(bx, -1.7, delay === 'on' ? -30 : -23.9, -1.7) +
      fineLine(bx, 1.7, delay === 'on' ? -30 : -23.9, 1.7) +
      (delay === 'on'
        ? `<path ${FINE} d="M-24 -6.3A6.3 6.3 0 0 0 -24 6.3"/>`
        : `<path ${FINE} d="M-30 -6.3A6.3 6.3 0 0 1 -30 6.3"/>`);
  if (t === 'limitCO') g += path(`M${bx} -4l-9 4 12 7`);
  else if (t.startsWith('limit'))
    // Limit switch: roller operator (course book "S1.3 ⊙"). A switch that the cylinder holds
    // pressed in the start position is marked with an arrow (book: S1.4 ▲).
    g +=
      line(bx, 0, -22, 0, 'stroke-dasharray="3 2.5"') +
      '<circle cx="-28" cy="0" r="6" fill="#fff"/>' +
      (c.sensorAt === 'start' ? '<path d="M-28 -19L-32 -11H-24Z" fill="#202923"/>' : '');
  if (t.startsWith('press'))
    // Pressure switch contact: pressure operator, a "P" in a box (course book "S1.3 P").
    g +=
      line(bx, 0, -22, 0, 'stroke-dasharray="3 2.5"') +
      // guide p. 481; the hollow triangle: the signal is compressed air
      '<rect x="-46" y="-9" width="24" height="18" fill="#fff"/><path d="M-52 0H-46M-46 -4L-40 0L-46 4"/>' +
      '<text x="-31" y="4.5" text-anchor="middle" font-family="Inter, IBM Plex Sans Thai, sans-serif" font-size="12" font-weight="bold" stroke="none" fill="#202923">P</text>';
  return g;
}
// Timer relay coil (IEC: relay coil with a delay section — crossed for on-delay, filled for
// off-delay) with the set time beside it, and the time run while timing; counter coil (CTR)
// with its count / preset beside it; counter reset coil marked R.
function timerCounterSymbol(c, state, mini, on) {
  const t = c.type,
    n = (c.label || '').toUpperCase(),
    box = `<rect x="-15" y="-10" width="30" height="20" fill="${on ? LIVE : '#fff'}" ${on ? 'stroke="#0a8f6e" stroke-width="2.4"' : ''}/>`,
    text = (x, y, v, anchor = 'start', size = 11) =>
      `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="Inter, IBM Plex Sans Thai, sans-serif" font-size="${size}" stroke="none" fill="#202923">${v}</text>`;
  let g = line(0, -40, 0, -10) + line(0, 40, 0, 10) + box;
  if (TYPES[t].timer) {
    g +=
      line(-7, -10, -7, 10) +
      (TYPES[t].timer === 'on'
        ? fineLine(-15, -10, -7, 10) + fineLine(-15, 10, -7, -10)
        : '<rect x="-15" y="-10" width="8" height="20" fill="#202923"/>');
    const set = Number(c.delay) || 0,
      run = mini ? 0 : state.tacc?.[n] || 0,
      shown = run > 0 && run < set ? `${run.toFixed(1)} / ${set} s` : `${set} s`;
    g += text(20, 4, shown);
  } else if (t === 'counter') {
    const count = mini ? 0 : state.count?.[n] || 0;
    // guide p. 484: the counting mark (circle) in its own field
    g +=
      line(-6, -10, -6, 10) +
      `<circle cx="-10.5" r="3" ${FINE}/>` +
      text(20, 4, `${count} / ${Number(c.preset) || 1}`);
  } else g += text(0, 4, 'R', 'middle', 11);
  return g;
}
// Logic module: a box with its supply on the left, inputs on top, outputs at the bottom and a
// lamp for each of them; the display shows how many blocks its program has.
function logicSymbol(c, state, mini) {
  const live = mini ? null : state.lm?.[c.id],
    on = !mini && !!state.powered?.[c.id],
    n = c.program?.blocks.length ?? 0;
  const text = (x, y, v, size, weight = 400, fill = '#202923') =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-family="Inter, IBM Plex Sans Thai, sans-serif" font-size="${size}" font-weight="${weight}" stroke="none" fill="${fill}">${v}</text>`;
  let g =
    '<rect x="-200" y="-40" width="400" height="80" rx="4" fill="#fff"/>' +
    `<rect x="-60" y="-13" width="120" height="26" rx="3" fill="${on ? LIVE : '#eef3f5'}"/>` +
    text(0, 4.5, on ? 'RUN' : n ? n + (n === 1 ? ' block' : ' blocks') : 'No program', 12, 600) +
    text(-128, 5, 'LOGIC', 12, 700);
  TYPES.logicModule.ports.forEach(([x, y, port], i) => {
    if (i < 2) {
      g += line(x, y, -200, y);
      return;
    }
    const input = port[0] === 'I',
      lit = input ? live?.inputs[i - 2] : live?.q[port[1] - 1],
      s = input ? -1 : 1;
    g +=
      line(x, y, x, 40 * s) +
      `<circle cx="${x + 10}" cy="${31 * s}" r="3.5" fill="${lit ? '#1fae74' : '#fff'}" stroke-width="1.2"/>`;
  });
  return g;
}
// 3-wire proximity sensor (course book ch. 2 and 4): a square with the diamond of a
// proximity switch, + at the top, − at the bottom, switched output on the right; the type is
// shown under the diamond. Detecting with supply: the square fills green.
function sensorSymbol(c, state, mini) {
  const on = !mini && state.powered?.[c.id],
    kind = TYPES[c.type].sensor;
  // FluidSIM 5 guide p. 482, from top to bottom: the diamond (proximity), the type mark, the contact.
  const mark = {
    generic: '',
    // reed (magnetic): a filled U, the magnet
    magnetic: '<path d="M-7 -2V4H7V-2H4V1H-4V-2Z" fill="#202923" stroke-width="1"/>',
    // inductive: a coil
    inductive:
      '<path stroke-width="1.15" d="M-12 3H-8a2 2.6 0 0 1 4 0a2 2.6 0 0 1 4 0a2 2.6 0 0 1 4 0a2 2.6 0 0 1 4 0H12"/>',
    // capacitive: the plates of a capacitor
    capacitive: '<path stroke-width="1.15" d="M-9 1H-2M-2 -3V5M2 -3V5M2 1H9"/>',
    // optical: a light-emitting diode (two light arrows)
    optical:
      '<path stroke-width="1.15" d="M-9 1H9M-3 -3V5L3 1ZM3 -3V5"/>' +
      '<path d="M5 -4l4 -4M9 -3l4 -4M6.5 -8H9v2.5M10.5 -7H13v2.5" stroke-width="1.15"/>',
  }[kind];
  return (
    line(0, -40, 0, -18) +
    line(0, 40, 0, 18) +
    line(18, -9, 40, -9) +
    line(40, -9, 40, 0) +
    `<rect x="-18" y="-18" width="36" height="36" fill="${on ? LIVE : '#fff'}" ${on ? 'stroke="#0a8f6e" stroke-width="2.4"' : ''}/>` +
    '<path stroke-width="1.15" d="M0 -15.5L5.5 -10L0 -4.5L-5.5 -10ZM-1.8 -13.5V-6.5M1.8 -13.5V-6.5"/>' +
    mark +
    // NO output contact in the lower half: open, or closed while detecting
    line(-13, 12, -6, 12) +
    line(6, 12, 13, 12) +
    (on ? line(-6, 12, 6, 12, 'stroke="#0a8f6e" stroke-width="2.4"') : line(-6, 12, 5, 7))
  );
}
export const defs =
  '<defs><marker id="airArrow" viewBox="0 0 8 8" refX="7" refY="4" markerUnits="userSpaceOnUse" markerWidth="8.5" markerHeight="8.5" orient="auto-start-reverse"><path d="M0 0L8 4L0 8Z" fill="#202923"/></marker></defs>';
