import { TYPES, portEnabled, key, localPorts, isMirrored } from './hydraulic-model.js?v=a81e9d33';
import { manual } from './hydraulic-runtime.js?v=730d005f';
export const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch],
  );
const ink = '#202923';
// Two line weights, the same in every subject: 1.8 for lines, housings and flow paths, 1.15 for
// springs, setting arrows, needles, pilot and drain lines.
const FINE = ' stroke-width="1.15"';
const path = (d, dash) => `<path d="${d}"${dash ? ` stroke-dasharray="${dash}"${FINE}` : ''}/>`;
const fine = (d) => `<path d="${d}"${FINE}/>`;
const pilot = (d) => path(d, '8 5');
const drain = (d) => path(d, '3 3');
const circle = (x, y, r, fill = 'white') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const box = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="white"/>`;
const group = (transform, s) => `<g transform="${transform}">${s}</g>`;
const at = (x, y, s) => group(`translate(${x} ${y})`, s);
const solid = (d) => `<path d="${d}" fill="${ink}" stroke="none"/>`;
const text = (x, y, value, size = 12) =>
  `<text x="${x}" y="${y}" fill="${ink}" stroke="none" font-family="Inter, IBM Plex Sans Thai, sans-serif" font-size="${size}" text-anchor="middle">${esc(value)}</text>`;
function arrow(x, y, u, v) {
  const angle = (Math.atan2(v - y, u - x) * 180) / Math.PI;
  return (
    path(`M${x} ${y}L${u} ${v}`) + at(u, v, group('rotate(' + angle + ')', solid('M0 0L-10 -4V4Z')))
  );
}
// w long, h high to each side; drawn to size so that its line keeps its weight
const coil = (w, h) => {
  const k = w / 38,
    f = (v) => +(v * k).toFixed(2);
  return fine(
    `M0 0H${f(4)}L${f(7)} ${-h}L${f(13)} ${h}L${f(19)} ${-h}L${f(25)} ${h}L${f(31)} ${-h}L${f(34)} 0H${f(38)}`,
  );
};
const spring = coil(38, 8);
const setting = (x, y, u, v) => arrow(x, y, u, v).replace('<path', '<path' + FINE);
const shaft = path('M-40 -3H-26M-40 3H-26');
// The body reflects as a unit. Counter-reflect lettering at its own anchor.
function bodyText(c, x, y, value, size) {
  return isMirrored(c) ? group('scale(-1 1)', text(-x, y, value, size)) : text(x, y, value, size);
}
const electric = (c) => circle(0, 0, 26) + bodyText(c, 0, 7, 'M', 21);
const pump = circle(0, 0, 26) + solid('M0 -26L-9 -9H9Z');
const tank = path('M-28 -10V14H28V-10M0 -40V14');
function drive(kind) {
  switch (kind) {
    case 'Lever':
      return path('M0 -4H15M0 4H15M12 11L23 -21') + circle(24.4, -25, 4); // guide p. 364
    case 'Pushbutton':
      return path('M0 -4H26M0 4H26M26 -11V11'); // guide p. 371
    case 'Solenoid':
      // pp. 370-375: the stroke leans towards the valve at the top, on either side
      return box(0, -13, 28, 26) + path('M18 13L10 -13');
    case 'Hydraulic pilot':
      return path('M0 0H10') + solid('M9 0L24 -8V8Z') + pilot('M24 0H40');
    case 'Detent':
      return path('M0 -4H8L12 1L16 -4H26M0 4H26M26 -11V11M12 -17V-8'); // p. 366
    default:
      return '';
  }
}
function valveSide(c, side, x, live) {
  const kind = c[side + 'Act'],
    direction = side === 'left' ? -1 : 1;
  let drawing = drive(kind);
  if (c[side + 'Spring']) {
    // Keep the pilot connection and manual controls clear of the spring.
    if (kind === 'Solenoid') drawing += at(28, 0, spring);
    else if (kind === 'None') drawing += spring;
    else drawing += at(0, 24, spring);
  }
  const coil = kind === 'Solenoid' ? c[side + 'Coil'] : '';
  if (live && manual(kind)) {
    const key = c.id + ':' + side,
      on = !!live.pressed[key],
      latched = live.latched.has(key);
    const size = Math.max(36, 45 / live.scale);
    drawing +=
      `<rect data-act="${side}" aria-pressed="${on}" x="${14 - size / 2}" y="${-size / 2}" width="${size}" height="${size}" fill="transparent" stroke="none" style="cursor:pointer"/>` +
      `<rect x="-3" y="-17" width="34" height="34" rx="5" fill="#12b696" fill-opacity="${on ? 0.48 : 0.12}" stroke="#0caf94" stroke-width="${on ? 3 : 1}" pointer-events="none"/>`;
    if (latched) drawing += path('M10 23h10v8H10ZM12 23v-2a3 3 0 0 1 6 0v2');
  }
  // Mirror only the hardware, never its identifier.
  return (
    at(x, 0, group('scale(' + direction + ' 1)', drawing)) +
    (coil ? bodyText(c, x + direction * 16, coil.length > 4 ? -48 : -21, coil) : '')
  );
}
// During a run a tap on the electric motor switches it (and its pump) off and on again.
function driveSwitch(c, x, y, live) {
  if (!live) return '';
  const on = !live.off?.[c.id],
    size = Math.max(44, 45 / live.scale),
    ink = on ? '#0caf94' : '#c2410c';
  return (
    `<rect data-act="drive" aria-pressed="${on}" x="${x - size / 2}" y="${y - size / 2}" width="${size}" height="${size}" fill="transparent" stroke="none" style="cursor:pointer"/>` +
    `<circle cx="${x}" cy="${y}" r="24" fill="${ink}" fill-opacity="${on ? 0.12 : 0.22}" stroke="${ink}" stroke-width="${on ? 1.5 : 3}" pointer-events="none"/>` +
    bodyText(c, x, y + 40, on ? 'ON' : 'OFF')
  );
}
const blocked = (x, y) => path(`M${x} ${y}v${y > 0 ? -14 : 14}h-7h14`);
function centre(mode) {
  const common = path('M-20 -40V0H20V-40');
  switch (mode) {
    case 'Pump recirculation':
      return blocked(-20, -40) + blocked(20, -40) + path('M-20 40V0H20V31') + arrow(20, 30, 20, 40);
    case 'Power lines exhausted':
      return common + blocked(-20, 40) + arrow(20, 0, 20, 40);
    case 'H':
      return common + path('M-20 40V0') + arrow(20, 0, 20, 40);
    case 'By-pass':
      return common + arrow(-20, 40, -20, 0) + blocked(20, 40);
    default:
      return [-20, 20].map((x) => blocked(x, -40) + blocked(x, 40)).join('');
  }
}
function directional(c, live) {
  const three = c.type === 'valve43',
    two = c.type === 'valve22',
    single = c.type === 'valve32';
  const straight = two
    ? arrow(0, 40, 0, -40)
    : arrow(-20, 40, -20, -40) + (single ? blocked(20, 40) : arrow(20, -40, 20, 40));
  const cross = two
    ? blocked(0, -40) + blocked(0, 40)
    : arrow(-20, -40, 20, 40) + (single ? blocked(-20, 40) : arrow(-20, 40, 20, -40));
  const cell = (x, inside) => at(x, 0, box(-40, -40, 80, 80) + inside);
  const active = live?.state.cell[c.id];
  const shift = active === 'L' ? 80 : three && active === 'R' ? -80 : 0;
  return (
    (live ? `<g data-cell="${active}" transform="translate(${shift} 0)">` : '<g>') +
    cell(-80, straight) +
    (three ? cell(0, centre(c.centre)) : '') +
    cell(three ? 80 : 0, cross) +
    valveSide(c, 'left', -120, live) +
    valveSide(c, 'right', three ? 120 : 40, live) +
    '</g>' +
    (live
      ? '<rect x="-38" y="-38" width="76" height="76" stroke="#0caf94" stroke-width="3" pointer-events="none"/>'
      : '') +
    (shift
      ? TYPES[c.type].ports
          .map(([x, y], i) => (!y && portEnabled(c, i) ? pilot(`M${x} 0v-48h${shift}v48`) : ''))
          .join('')
      : '') +
    TYPES[c.type].ports
      .filter(([, y]) => y)
      .map(([x, y]) => path(`M${x} ${y}V${Math.sign(y) * 40}`))
      .join('')
  );
}
function pressureValve(type) {
  const open = type === 'reducing',
    sense = open ? -40 : 40;
  return (
    path('M0 -60V60') +
    box(-24, -24, 48, 48) +
    // closed: the arrow stands on the pilot side of the line; pressure pushes it towards the spring
    arrow(open ? 0 : -13, 24, open ? 0 : -13, -24) +
    pilot(`M0 ${sense}H-38V0H-24`) +
    circle(0, sense, 2, ink) +
    at(24, 0, spring) +
    setting(27, 17, 58, -17) +
    (type === 'relief' ? '' : drain('M24 14H32V20H80'))
  );
}
function unit(c) {
  return (
    path('M-112 -60H98V68H-112Z', '12 3 2 3') +
    path('M-40 -80V54M40 -80V54M-40 -46H0V54M-56 30V54H56V30M-78 -3H-59M-78 3H-59') +
    circle(-40, -46, 2, ink) +
    circle(0, -30, 1.5, ink) +
    at(-40, 0, group('scale(.72)', pump)) +
    at(-91, 0, group('scale(.62)', electric(c))) +
    box(-14, -14, 28, 28) +
    arrow(-7, -14, -7, 14) +
    pilot('M0 -30H-19V-7H-14') +
    at(14, 0, coil(21.7, 4.6)) +
    setting(16, 10, 34, -10)
  );
}
const check = path('M-13 -5L0 8L13 -5') + circle(0, -4, 8);
const restriction = path('M-15 -12Q-1 0 -15 12M15 -12Q1 0 15 12') + setting(-20, 20, 20, -20);
function body(c, live) {
  if (c.type.startsWith('valve')) return directional(c, live);
  const s = live?.state;
  switch (c.type) {
    case 'powerUnit':
      return unit(c) + driveSwitch(c, -91, 0, live);
    case 'electricMotor':
      return electric(c) + path('M26 -3H40M26 3H40') + driveSwitch(c, 0, 0, live);
    case 'pump':
      return shaft + path('M0 -60V60') + pump;
    case 'tank':
      return tank;
    case 'gauge':
      if (s) {
        const bar = s.pressure?.[c.id + ':0'] || 0;
        const deg = -135 + 270 * Math.min(1, bar / (live.relief * 1.25 || 100));
        return (
          path('M0 26V60') +
          circle(0, 0, 26) +
          group('rotate(' + deg + ')', setting(0, 0, 0, -21)) +
          circle(0, 0, 2, ink)
        );
      }
      return path('M0 26V60') + circle(0, 0, 26) + setting(13, 13, -14, -14);
    case 'filter':
      return path('M0 -60V-28M0 28V60M0 -28L28 0L0 28L-28 0Z') + path('M-28 0H28', '5 4');
    case 'pilotCheck':
      // p. 377: check valve in a box; the pilot line X reaches the seat from the inlet side and opens it.
      return (
        box(-26, -42, 52, 84) +
        path('M0 60V8M0 -60V-36') +
        check +
        group('translate(0 -12) rotate(-90)', coil(23.9, 5)) +
        pilot('M-60 0H-34V24H-16L-5 9')
      );
    case 'check':
      return (
        path('M0 60V8M0 -60V' + (c.spring === 'With' ? -42 : -12)) +
        check +
        (c.spring === 'With' ? group('translate(0 -12) rotate(-90)', coil(29.6, 6.2)) : '')
      );
    case 'throttle':
      return path('M0 -60V60') + restriction;
    case 'oneWay':
      return (
        // p. 392: the throttle on the line, the check valve on a branch beside it, one housing
        box(-26, -44, 76, 88) +
        path('M0 -60V60M0 -32H32V-8M32 12V32H0') +
        group('scale(.82)', restriction) +
        at(32, 0, group('rotate(180)', check)) +
        circle(0, -32, 2.5, ink) +
        circle(0, 32, 2.5, ink)
      );
    case 'flowControl':
      return (
        // p. 393: a restriction in a box; the arrow on the line says that the flow is held constant.
        box(-26, -36, 52, 72) +
        path('M0 -60V60') +
        at(0, 6, group('scale(.85)', restriction)) +
        arrow(0, 0, 0, -36)
      );
    case 'relief':
    case 'sequence':
    case 'reducing':
      return pressureValve(c.type);
    case 'single':
    case 'double':
    case 'doubleCushion':
    case 'throughRod': {
      // left face of the piston; it stops short of both ports (x = ±40)
      const x = -33 + (s ? 46 * Math.min(1, s.x[c.id] / c.stroke) : 0),
        cushioned = c.type === 'doubleCushion' || c.type === 'throughRod';
      return (
        box(-60, -24, 120, 48) +
        path('M-40 24V60' + (c.type !== 'single' ? 'M40 24V60' : '')) +
        (c.type === 'throughRod' ? box(x - 94, -5, 94, 10) : '') +
        box(x, -24, 20, 48) +
        box(x + 20, -5, 94, 10) +
        // p. 402: adjustable end-position cushioning, a pad on both sides of the piston and an arrow.
        (cushioned
          ? box(x - 4, -11, 4, 22) + box(x + 20, -11, 4, 22) + setting(x + 3, 33, x + 17, -35)
          : '') +
        (c.type === 'single' && c.return === 'Spring' ? at(x + 20, 0, coil(40 - x, 23)) : '') +
        // p. 403: the rod chamber breathes to the open air
        (c.type === 'single' ? path('M44 24L50 35L56 24') : '')
      );
    }
    case 'motor':
      return (
        path('M0 -60V60M26 -3H40M26 3H40') +
        circle(0, 0, 26) +
        solid('M0 8L-9 24H9Z' + (c.direction === 'Two directions' ? 'M0 -8L-9 -24H9Z' : '')) +
        (c.direction === 'Two directions'
          ? path('M-32 -14Q-39 0 -32 14') +
            at(-31, -17, group('rotate(-65)', solid('M0 0L-9 -3.5V3.5Z'))) +
            at(-31, 17, group('rotate(65)', solid('M0 0L-9 -3.5V3.5Z')))
          : '') +
        (s
          ? at(
              50,
              0,
              circle(0, 0, 10) +
                group('rotate(' + s.angle[c.id] + ')', path('M0 0V-8') + circle(0, -7, 2, ink)),
            )
          : '')
      );
    case 'accumulator':
      // p. 355: a membrane, with the hollow triangle (gas) above it
      return path(
        'M0 60V34M-20 -14A20 20 0 0 1 20 -14V14A20 20 0 0 1 -20 14ZM-20 0H20M-6 -9H6L0 0Z',
      );
    // --- FluidSIM 5 batch H-1 (own drawings after the guide's symbols) ---
    case 'pumpVariable':
      return shaft + path('M0 -60V60') + pump + setting(-30, 30, 30, -30);
    case 'accumulator2': // p. 354: plain capsule
      return path('M0 60V34M-20 -14A20 20 0 0 1 20 -14V14A20 20 0 0 1 -20 14Z');
    case 'hose': // p. 354: hose between two quick-action couplings
      return (
        path('M0 60V44M0 -60V-44') +
        circle(0, 36, 7) +
        circle(0, -36, 7) +
        path('M-10 34L0 46L10 34M-10 -34L0 -46L10 -34') +
        path('M0 29Q-24 0 0 -29')
      );
    case 'cooler':
    case 'heater': {
      // p. 356: diamond with the line through it; heat arrows across the flow, outward for a cooler,
      // inward for a heater.
      const out = c.type === 'cooler';
      return (
        path('M0 -28L28 0L0 28L-28 0Z M0 -60V60') +
        (out ? arrow(0, 0, 27, 0) + arrow(0, 0, -27, 0) : arrow(27, 0, 1, 0) + arrow(-27, 0, -1, 0))
      );
    }
    case 'shutoff': // p. 376: two triangles tip to tip
      return path('M0 60V22M0 -60V-22M-14 22H14L-14 -22H14Z');
    case 'pilotClose':
    case 'pilotCloseSpring': {
      // p. 378: check valve in a box, pilot X closes it.
      const sprung = c.type === 'pilotCloseSpring';
      return (
        box(-26, -40, 52, 80) +
        path('M0 60V8M0 -60V' + (sprung ? -36 : -12)) +
        check +
        (sprung ? group('translate(0 -12) rotate(-90)', coil(22.8, 4.8)) : '') +
        // X acts on the back of the valve, the outlet side
        pilot('M60 -20H38V-48H22V-40')
      );
    }
    case 'doubleCheck': {
      // p. 378: two sprung checks A1→A2 and B1→B2 with crossed dashed pilots.
      const one = (x) =>
        at(
          x,
          0,
          path('M0 60V8M0 -60V-36') +
            check +
            group('translate(0 -12) rotate(-90)', coil(22.8, 4.8)),
        );
      return (
        box(-40, -40, 80, 80) +
        one(-20) +
        one(20) +
        pilot('M-20 26L18 -8M20 26L-18 -8') +
        circle(-20, 26, 2.5, ink) +
        circle(20, 26, 2.5, ink)
      );
    }
    case 'shuttle':
    case 'twoPressure': {
      if (c.type === 'shuttle')
        // p. 379: housing with a ball between two seats, outlet B on top.
        return (
          box(-40, -16, 80, 32) +
          path('M-60 0H60M0 -40V0M-20 -11L-31 0L-20 11M20 -11L31 0L20 11') +
          circle(-21, 0, 7) +
          circle(0, 0, 2.5, ink)
        );
      return (
        box(-40, -16, 80, 32) +
        path(
          'M-60 0H-40M40 0H60M0 -40V-16M-31 -9V9M31 -9V9M-31 -2.5H31M-31 2.5H31' +
            'M-19 -16V-8M19 -16V-8M-19 16V8M19 16V8',
        )
      );
    }
    case 'nozzle': // p. 391
      return path('M0 -60V60') + path('M-15 -16Q-1 0 -15 16M15 -16Q1 0 15 16');
    case 'orifice': // p. 392: short restriction (chevrons)
      return path('M0 -60V60M-18 -16L-4 0L-18 16M18 -16L4 0L18 16');
    case 'orificeAdjustable':
      return path('M0 -60V60M-18 -16L-4 0L-18 16M18 -16L4 0L18 16') + setting(-20, 22, 20, -22);
    case 'flowDivider': // p. 393: P splits through two measuring orifices to A and B
      return (
        box(-60, -40, 120, 70) +
        path('M0 60V10M0 10H-40V-60M0 10H40V-60') +
        [-40, 40]
          .map((x) => arrow(x, 0, x, -36) + at(x, -10, path('M-14 -9L-4 0L-14 9M14 -9L4 0L14 9')))
          .join('') +
        circle(0, 10, 2.5, ink)
      );
    case 'reliefPilot':
    case 'reliefPilotY': {
      // pp. 382–383: main stage box with the pilot stage drawn beside it.
      const drainY = c.type === 'reliefPilotY';
      return (
        path('M0 -60V60') +
        box(-24, -24, 48, 48) +
        arrow(-13, 24, -13, -24) +
        pilot('M0 40H-38V0H-24') +
        circle(0, 40, 2, ink) +
        box(24, -12, 22, 24) +
        // the triangle points at the main stage for the internal drain, away from it for drain Y
        solid(drainY ? 'M46 0L30 -9V9Z' : 'M24 0L40 -9V9Z') +
        at(46, 0, coil(26.6, 5.6)) +
        setting(48, 14, 74, -14) +
        (drainY ? drain('M46 12V60H80') : drain('M46 -12V-40H0') + circle(0, -40, 2, ink))
      );
    }
    case 'counterbalance':
      // p. 381: in one housing, a relief valve opened by the load (dashed, from P) or by pilot X, its
      // spring chamber drained to T, and a check valve that lets the oil pass freely from T to P.
      return (
        box(-84, -46, 144, 92) +
        path('M0 -60V60M0 39H-64V-39H0') +
        box(-24, -24, 48, 48) +
        arrow(13, 24, 13, -24) +
        [39, -39].map((y) => circle(0, y, 2.5, ink)).join('') +
        pilot('M0 32H40V12H24') +
        box(24, -20, 20, 20) +
        solid('M25 -10L43 -19V-1Z') +
        pilot('M80 0H70V-10H44') +
        at(-24, 0, group('scale(-1 1)', coil(22.8, 8))) +
        setting(-30, 16, -44, -18) +
        drain('M-36 -8V-39') +
        circle(-36, -39, 2, ink) +
        at(-64, 0, group('rotate(180)', check))
      );
    case 'reducing3':
      // p. 384: the double arrow says that oil passes from P to A, or back out of A to T.
      return (
        path('M0 -60V60') +
        box(-24, -24, 48, 48) +
        arrow(0, 0, 0, -24) +
        arrow(0, 0, 0, 24) +
        path('M14 24V42H60V60') +
        pilot('M0 -40H-38V0H-24') +
        circle(0, -40, 2, ink) +
        at(24, -6, coil(22.8, 4.8)) +
        setting(26, 6, 50, -18)
      );
    case 'differentialGauge':
      return path('M-60 0H-26M26 0H60') + circle(0, 0, 26) + setting(13, 13, -14, -14);
    case 'pressureIndicator': {
      const on = s && (s.pressure?.[c.id + ':0'] || 0) > c.pressure;
      return (
        path('M0 26V60') +
        circle(0, 0, 26, on ? '#ffd34d' : 'white') +
        fine('M-18.4 -18.4L18.4 18.4M18.4 -18.4L-18.4 18.4')
      );
    }
    case 'flowMeter': // p. 407: two arcs in a circle
      return (
        path('M0 -60V-26M0 26V60') +
        circle(0, 0, 26) +
        path('M-18 -18Q4 0 -18 18M18 -18Q-4 0 18 18')
      );
    case 'semiRotary': {
      // p. 405: half disc with two inlet arrows and a swing arrow; live: shaft angle.
      const a = s ? s.angle[c.id] || 0 : 0;
      return (
        path('M-80 -20H-40M-80 20H-40') +
        path('M-40 -40A40 40 0 0 1 -40 40Z') +
        solid('M-40 -27L-26 -20L-40 -13Z') +
        solid('M-40 13L-26 20L-40 27Z') +
        path('M0 -6H22V6H0') +
        path('M6 -27Q20 0 6 27') +
        at(5, -29, group('rotate(-115)', solid('M0 0L-10 -4V4Z'))) +
        at(5, 29, group('rotate(115)', solid('M0 0L-10 -4V4Z'))) +
        (s ? at(30, -34, group('rotate(' + a + ')', path('M0 0V-10') + circle(0, -9, 2, ink))) : '')
      );
    }
    case 'junction':
      return path('M-40 0H40M0 0V40') + circle(0, 0, 4, ink);
    case 'tubeNode':
      return circle(0, 0, 5, ink);
    case 'text':
      return bodyText(c, 0, 5, c.label || 'Text', 17);
  }
}
// Letter centres are offset from the connection stubs. Counter-rotate the text only.
export function symbol(c, live) {
  const letters = localPorts(c)
    .map(([x, y, name], i) => {
      if (!name || !portEnabled(c, i)) return '';
      const horizontal = y === 0 || name === 'L';
      const dx = horizontal ? 0 : isMirrored(c) ? -13 : 13,
        dy = horizontal ? (name === 'L' ? 14 : -14) : -Math.sign(y) * 6;
      return at(
        x + dx,
        y + dy,
        group('rotate(' + -c.rotation + ')', text(0, 4, name, 11).replace(ink, '#4f5f58')),
      );
    })
    .join('');
  const drawing = isMirrored(c) ? group('scale(-1 1)', body(c, live)) : body(c, live);
  return `<g transform="rotate(${c.rotation})" fill="none" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${drawing}${letters}</g>`;
}
export function targets(c, scale) {
  return localPorts(c)
    .map(([x, y], i) =>
      portEnabled(c, i)
        ? at(
            x,
            y,
            `<g data-port="${key(c.id, i)}" style="cursor:crosshair"><circle r="${22 / scale}" fill="transparent"/><circle class="port" r="3.5" fill="white" stroke="#547769" stroke-width="1.3"/></g>`,
          )
        : '',
    )
    .join('');
}
