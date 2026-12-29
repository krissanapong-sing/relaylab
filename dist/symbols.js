import { pinName, uprightWords } from './pin-name.js?v=f6329a17';
import { plantSymbol } from './plant-symbols.js?v=e3230bed';
import { buildingSymbol } from './building-symbols.js?v=a9f44ee7';
import { catalog } from './catalog.js?v=860c7d7e';
import { referenceSymbol } from './reference-renderer.js?v=fe6822c7';
import { applicationPicture } from './load-pictures.js?v=34f8a6aa';
export const escapeHTML = (s) =>
  String(s ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
function motorEarth(d, rotation) {
  const [x, y] = d.terminals[d.nodeLabels.indexOf('PE')];
  const radius =
    d.shape === 'motorSCL4' ? 26 : d.reference.info.type === 'motorDc' ? 30 : (70 * 2) / 3;
  return `<g class="motor-pe" pointer-events="none"><path d="M${radius} 0H${x}" stroke="#23623c" stroke-width="2"/>${pinName(x, y, 1, rotation, 'PE', 'class="motor-pe-label" font-size="10" font-weight="700" fill="#23623c" stroke="none"', { outside: x - radius < 30 })}</g>`;
}
export function symbol(
  c,
  {
    on = false,
    closed = false,
    preview = false,
    frame,
    variant,
    status,
    count,
    process,
    labels,
  } = {},
) {
  const d = catalog[c.type];
  if (d.shape === 'splitButtonPair')
    return referenceSymbol({ ...c, type: 'sim_buttonNONC' }, { preview, frame: 0 });
  if (d.shape === 'plant')
    return uprightWords(
      plantSymbol(d, escapeHTML(c.tag), frame, preview, escapeHTML(status || '')),
      c.rotation,
    );
  if (d.shape === 'building') return buildingSymbol(c, { on, closed, preview, frame }, escapeHTML);
  if (d.reference) {
    const drawing = referenceSymbol(c, {
      on,
      preview,
      frame: frame ?? (on ? 1 : 0),
      variant,
      labels,
    });
    return d.group === 'Motors' ? drawing + motorEarth(d, c.rotation) : drawing;
  }
  const s = d.shape,
    tag = escapeHTML(c.tag);
  let body = '';
  const path = (v) => `<path d="${v}"/>`,
    line = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`,
    circle = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}"/>`;
  const contact = (x, nc = false) =>
    line(x, -40, x, -14) +
    line(x, 14, x, 40) +
    line(x, -14, x + (closed ? 0 : 20), 14) +
    (nc ? line(x - 8, 8, x + 24, -8) : '');
  if (s === 'terminalBlock') {
    // Dashed outline marks the housing; each vertical line is a separate conductor.
    body =
      '<rect x="' +
      (-d.width / 2 + 4) +
      '" y="-28" width="' +
      (d.width - 8) +
      '" height="56" rx="3" stroke-width="1.15" stroke-dasharray="4 3"/>';
    for (let i = 0; i < d.poles; i++) {
      const [x] = d.terminals[i];
      body +=
        line(x, -40, x, -22) +
        circle(x, -18, 4) +
        line(x, -14, x, 14) +
        circle(x, 18, 4) +
        line(x, 22, x, 40);
      body += '<text x="' + (x + 8) + '" y="4" font-size="11">' + (i + 1) + '</text>';
    }
    body = uprightWords(body, c.rotation);
  } else if (s === 'commercial') {
    const w = d.width;
    body = '<rect x="' + -w / 2 + '" y="-31" width="' + w + '" height="62" rx="4"/>';
    d.terminals.forEach(([x, y], i) => {
      body +=
        line(x, y, x, Math.sign(y) * 31) +
        '<text class="tiny" text-anchor="middle" x="' +
        x +
        '" y="' +
        (y < 0 ? -18 : 26) +
        '">' +
        d.nodeLabels[i] +
        '</text>';
    });
    body += '<text class="tiny" text-anchor="middle" y="-2">' + d.model + '</text>';
    if (!preview && status)
      body += '<text class="tiny" text-anchor="middle" y="12">' + escapeHTML(status) + '</text>';
    body = uprightWords(body, c.rotation);
  } else if (s === 'applicationLoad') {
    const threePhase = d.supply === '3~',
      halfWidth = threePhase ? (70 * 2) / 3 : 28,
      halfHeight = threePhase ? halfWidth : 20;
    body = d.terminals
      .map(([x, y], i) =>
        d.nodeLabels[i] === 'PE' ? line(halfWidth, 0, x, y) : line(x, y, x, -halfHeight),
      )
      .join('');
    body += `<rect x="${-halfWidth}" y="${-halfHeight}" width="${2 * halfWidth}" height="${2 * halfHeight}" rx="5" style="fill:${on ? (c.type === 'warningBeacon' ? '#ffcd51' : '#b4edcf') : '#fff'}"/>${applicationPicture(d, on && !preview, frame, preview ? undefined : process)}`;
    if (d.supply === '3~')
      body += uprightWords('<text class="tiny" x="24" y="-30">3~</text>', c.rotation);
    if (!preview) {
      body += d.terminals
        .map(([x, y], i) =>
          pinName(
            x,
            y,
            y ? 0 : 1,
            c.rotation,
            d.nodeLabels[i],
            'class="terminal-name" font-size="11"',
            { outside: threePhase || !y },
          ),
        )
        .join('');
      body += uprightWords(
        `<text class="tiny" text-anchor="middle" y="${threePhase ? 60 : 35}">${on ? (d.supply === '3~' && frame === 2 ? 'หมุนกลับทิศ' : d.activeText) : d.name.split(' · ')[0]}</text>`,
        c.rotation,
      );
    }
  } else if (s === 'battery')
    body =
      path('M0 -40V-8 M-20 -8H20 M-11 8H11 M0 8V40') + '<text class="tiny" x="27" y="-5">+</text>';
  else if (s === 'motorSCL4') {
    const state = frame ?? (on ? 1 : 0),
      ccw = state === 1,
      active = on || state > 0;
    body =
      path('M-60 -40H-40L-20 -20 M60 -40H40L20 -20 M-60 40H-40L-20 20 M60 40H40L20 20') +
      `<circle r="26" fill="${active ? escapeHTML(c.color) : 'white'}"/>` +
      `<g transform="rotate(${-Number(c.rotation || 0)})"><text class="symbol-letter" x="0" y="1">M</text><text class="tiny" x="0" y="16" text-anchor="middle">1~</text></g>`;
    body += [
      [-60, -40, 'U1'],
      [60, -40, 'U2'],
      [-60, 40, 'Z1'],
      [60, 40, 'Z2'],
    ]
      .map(([x, y, n]) =>
        pinName(x, y, x < 0 ? 3 : 1, c.rotation, n, 'class="terminal-name" font-size="11"'),
      )
      .join('');
    body += motorEarth(d, c.rotation);
    body += uprightWords(
      '<text class="tiny" x="0" y="63" text-anchor="middle">SCL(F) · 4-terminal</text>',
      c.rotation,
    );
    if (active && state)
      body += `<g transform="rotate(${-Number(c.rotation || 0)})"><path class="motor-arrow" d="${ccw ? 'M34 0A34 34 0 0 0 -34 0' : 'M-34 0A34 34 0 0 1 34 0'}" fill="none" stroke="#ff0000" stroke-width="6"/><path class="motor-arrow" d="${ccw ? 'M-44 -8L-34 10L-24 -8Z' : 'M24 -8L34 10L44 -8Z'}" fill="#ff0000" stroke="none"/><text class="motor-direction-label" x="0" y="-57" text-anchor="middle">${ccw ? '↺ CCW' : '↻ CW'}</text></g>`;
  } else if (s === 'overloadChangeover') {
    const tripped = frame === undefined ? closed : frame > 0,
      contactEnd = tripped ? 50 : -10,
      linkEnd = 20 + ((contactEnd - 20) * 16) / 28;
    body =
      '<path stroke-width="1.15" d="M-68 -13.333H-28V13.333H-68Z"/>' +
      path('M-48 -40V-6.667H-34.667V6.667H-48V40 M20 -40V-16 M-20 40V12H-10 M60 40V12H50') +
      `<path stroke-width="1.15" stroke-dasharray="3.7 2.4" d="M-28 0H${linkEnd}"/>` +
      line(20, -16, contactEnd, 12);
    body += [
      [20, -40, '11'],
      [-20, 40, '12'],
      [60, 40, '14'],
    ]
      .map(([x, y, n]) =>
        pinName(x, y, y < 0 ? 0 : 2, c.rotation, n, 'class="terminal-name" font-size="11"'),
      )
      .join('');
  } else if (s === 'generator')
    body =
      '<rect x="-53" y="-26" width="106" height="42" rx="5"/>' +
      [-42, -14, 14, 42]
        .map(
          (x, i) =>
            line(x, 16, x, 40) +
            `<text class="tiny" x="${x}" y="0" text-anchor="middle">${['L1', 'L2', 'L3', 'N'][i]}</text>`,
        )
        .join('');
  else if (s === 'source') {
    body =
      line(0, 0, 0, 24) +
      circle(0, 0, 15) +
      `<text x="0" y="5" class="symbol-letter">${escapeHTML(d.prefix)}</text>`;
  } else if (s === 'earth') body = line(0, 0, 0, 16) + path('M-18 16H18 M-12 22H12 M-5 28H5');
  else if (s === 'junction') body = '<circle r="5" fill="currentColor"/>';
  else if (s === 'text')
    body = `<text class="annotation" style="font-size:${Math.max(10, Math.min(72, c.fontSize || 18))}px;fill:${/^#[0-9a-f]{6}$/i.test(c.color) ? c.color : '#334155'}" text-anchor="middle">${escapeHTML(c.label)}</text>`;
  else if (s === 'changeover' || s === 'relayChangeover')
    body =
      line(0, -40, 0, -12) +
      path('M-24 40V14 M24 40V14') +
      line(0, -12, closed ? 24 : -24, 14) +
      circle(-24, 14, 2) +
      circle(24, 14, 2);
  else if (
    s === 'multi' ||
    s === 'contactMulti' ||
    s === 'breaker' ||
    s === 'fuseSwitch' ||
    s === 'mixed' ||
    s === 'crossover'
  ) {
    for (let i = 0; i < d.poles; i++) {
      if (s === 'mixed') {
        const x = (i - 0.5) * 28;
        body +=
          line(x, -40, x, -14) +
          line(x, 14, x, 40) +
          line(x, -14, x + ((i === 0 ? closed : !closed) ? 0 : 20), 14);
      } else if (s === 'crossover') {
        const x = (i - 0.5) * 28;
        body += line(x, -40, x, -14) + line(x, 14, x, 40) + line(x, -14, closed ? -x : x, 14);
      } else body += contact((i - (d.poles - 1) / 2) * 28, d.behavior === 'nc');
    }
    if (d.poles > 1)
      body += `<path stroke-dasharray="3 3" d="M${-(d.poles - 1) * 14} 0H${(d.poles - 1) * 14}"/>`;
    if (s === 'breaker') body += path('M-12 -20H12V-30H-12Z');
    if (s === 'fuseSwitch') body += '<rect x="-10" y="22" width="20" height="10"/>';
  } else if (
    [
      'switch',
      'no',
      'nc',
      'button',
      'buttonNC',
      'estop',
      'sensor',
      'sensorNC',
      'overload',
    ].includes(s)
  ) {
    body = contact(0, ['nc', 'buttonNC', 'sensorNC', 'overload'].includes(s));
    if (s === 'button' || s === 'buttonNC') body += path('M16 0H29 M29 -12V12');
    if (s === 'estop') body += path('M16 0H28 M28 -15V15 M28 -15H38V15H28');
    if (s.startsWith('sensor'))
      body += `<text class="tiny" x="-22" y="4">${escapeHTML(c.type === 'pressure' ? 'P' : c.type === 'temperature' ? 'ϑ' : c.type === 'level' ? 'L' : c.type === 'flow' ? 'F' : '↗\uFE0E')}</text>`;
    if (s === 'overload') body += path('M-12 -10H-20V10H-12');
  } else if (s === 'coil' || s === 'timer' || s === 'counter' || s === 'solenoid') {
    body =
      line(0, -40, 0, -18) +
      line(0, 18, 0, 40) +
      `<rect x="-19" y="-18" width="38" height="36" rx="${s === 'timer' ? 5 : 0}"/>`;
    if (s === 'timer')
      body += `<text class="symbol-letter" x="0" y="5">${{ ton: 't↑', toff: 't↓', pulse: 'TP', flasher: '↔\uFE0E', tontoff: 't↕\uFE0E' }[c.type]}</text>`;
    else if (s === 'counter')
      // EN 60617-08-05-02: pulse meter, a coil with the counting mark beside it
      body =
        line(0, -40, 0, -9) +
        line(0, 9, 0, 40) +
        `<rect x="-20" y="-9" width="40" height="18"/><rect x="20" y="-9" width="18" height="18"/><circle cx="29" r="4.5" stroke-width="1.15"/><text class="symbol-letter" x="0" y="4.5" style="font-size:12px">${count ?? ''}</text>`;
    else if (s === 'solenoid') body += path('M-19 18L19 -18');
    else if (c.type.startsWith('latch'))
      body += `<text class="symbol-letter" x="0" y="5">${c.type === 'latchSet' ? 'S' : 'R'}</text>`;
    else body += path('M-13 12L13 -12');
  } else if (['lamp', 'buzzer', 'motor', 'motor3'].includes(s)) {
    if (s === 'motor3') body += path('M-24 -40V-18 M0 -40V-25 M24 -40V-18');
    else body += line(0, -40, 0, -23) + line(0, 23, 0, 40);
    body += `<circle r="23" class="load-fill" style="${on && s === 'lamp' ? 'fill:' + c.color + ';fill-opacity:.4' : ''}"/>`;
    if (s === 'lamp') body += path('M-16 -16L16 16 M16 -16L-16 16');
    else
      body += `<text class="symbol-letter" x="0" y="6">${s === 'buzzer' ? '♪\uFE0E' : s === 'motor3' ? 'M3' : 'M'}</text>`;
    if (on && s.startsWith('motor')) body += '<path class="spin" d="M-13 -6L13 6 M6 -13L-6 13"/>';
  } else if (s === 'fuse') {
    for (let i = 0; i < d.poles; i++) {
      const x = (i - (d.poles - 1) / 2) * 28;
      body +=
        line(x, -40, x, 40) +
        `<rect x="${x - 9}" y="-20" width="18" height="40"/>` +
        (closed ? '' : path(`M${x - 10} -10L${x + 10} 10`));
    }
  } else if (s === 'diode')
    body = line(0, -40, 0, -16) + line(0, 16, 0, 40) + path('M-16 -16L0 16L16 -16Z M-18 16H18');
  const leftmost = Math.min(0, ...d.terminals.map(([x]) => x)),
    baseX =
      s === 'overloadChangeover'
        ? -82
        : s === 'motorSCL4'
          ? leftmost - 18
          : Math.min(-26, leftmost - 18),
    flipped = ((Number(c.rotation || 0) % 360) + 360) % 360 >= 180,
    labelX = baseX - (flipped ? 10 : 0),
    labelAngle = flipped ? 90 : -90;
  const label =
    s === 'text' || c.type === 'wireJunction' || preview
      ? ''
      : `<text class="component-tag" x="${labelX}" y="0" text-anchor="middle" transform="rotate(${labelAngle} ${labelX} 0)">${tag}</text>${['timer', 'counter'].includes(s) ? `<text class="tiny" x="${s === 'counter' ? 12 : 32}" y="${s === 'counter' ? 23 : 14}">${s === 'counter' ? '≥ ' + c.preset : c.delay + ' s'}</text>` : ''}`;
  return `<g class="symbol ${on ? 'energized' : ''}" style="--active:${c.color || '#13a88a'}">${body}${label}</g>`;
}
export function icon(type, pad = 8) {
  const d = catalog[type],
    w = d.width || 100,
    h = d.height || 80;
  return `<svg viewBox="${-w / 2 - pad} ${-h / 2 - pad} ${w + pad * 2} ${h + pad * 2}" aria-hidden="true">${symbol({ type, tag: '', color: '#0d9c82', variant: d.variant || 0 }, { preview: true, closed: ['nc', 'buttonNC', 'breaker', 'fuse', 'overload'].includes(type) })}</svg>`;
}
