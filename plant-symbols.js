const box = (x, y, w, h, fill = 'none') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
const path = (d) => `<path d="${d}" fill="none"/>`;
const fine = (d, dash) =>
  `<path d="${d}" fill="none" stroke-width="1.15"${dash ? ' stroke-dasharray="3.7 2.4"' : ''}/>`;
const ACTIVE = '#bfeedd';
// What moves the contact of a sensor (IEC 60617 actuators), centred on -18, 0; tinted while it acts.
const actuator = {
  beam: (f) =>
    box(-21, -8, 12, 16, f) +
    fine('M-37 -8L-25 -3M-37 1L-25 6M-29.5 -7.5L-25 -3L-31 -2.6M-29.5 1.5L-25 6L-31 6.4'),
  metal: (f) => `<path d="M-19 -10L-9 0L-19 10L-29 0Z" fill="${f}"/>` + fine('M-22 -7V7M-16 -7V7'),
  level: (f) => `<ellipse cx="-19" rx="11" ry="6" fill="${f}"/>` + fine('M-19 -6V-13'),
  thermal: (f) => `<ellipse cx="-16" rx="7" ry="10" fill="${f}"/>` + fine('M-23 0H-9'),
  flow: (f) => box(-28, -9, 18, 18, f) + path('M-10 -9H-4'),
  pressure: (f) =>
    box(-28, -9, 18, 18, f) +
    '<text x="-19" y="4.5" text-anchor="middle" stroke="none" fill="currentColor" font-size="13">p</text>',
};
// Changeover contact between COM (left), NO (middle) and NC (right): at rest COM joins NC.
const sensorContact = (glyph, on) => {
  const tip = on ? 9 : 31;
  return (
    path('M-40 -50V22H20V12M0 -50V-14H12M40 -50V-14H28') +
    path(`M20 12L${tip} -18`) +
    actuator[glyph](on ? ACTIVE : '#fff') +
    fine(`M-9 0H${on ? 15 : 24}`, true)
  );
};
const text = (x, y, value) =>
  `<text x="${x}" y="${y}" text-anchor="middle" stroke="none" fill="currentColor" font-size="10">${value}</text>`;
export function plantSymbol(d, tag, frame, preview, status) {
  const n = Number(frame) || 0;
  let drawing = '';
  switch (d.glyph) {
    case 'hoist': {
      const y = -2 + n * 0.18;
      drawing =
        path('M-62 -24H62') +
        box(-14, -24, 28, 9, '#dfe8ec') +
        path('M-9 -15V-12M9 -15V-12') +
        path('M0 -15V' + y) +
        path('M0 ' + y + 'v6a6 6 0 1 0 6 6');
      break;
    }

    case 'door': {
      const h = 46 * (1 - n / 100);
      drawing =
        path('M-44 26V-24H44V26') +
        box(-40, -22, 80, h, '#b7cbd5') +
        Array.from({ length: Math.max(0, Math.floor(h / 8)) }, (_, i) =>
          path('M-40 ' + (-22 + 8 * (i + 1)) + 'H40'),
        ).join('');
      break;
    }
    case 'damper': {
      drawing =
        box(-46, -16, 92, 32) +
        path('M-62 0H-46M46 0H62') +
        `<g transform="rotate(${n * 0.85})">${path('M-13 0H13')}<circle r="2.5" fill="currentColor"/></g>`;
      break;
    }
    case 'tower':
      drawing = ['#ce4848', '#f1bd32', '#27a172']
        .map((color, i) => box(-9, -24 + i * 15, 18, 14, n & (1 << i) ? color : '#e0e7e7'))
        .join('');
      break;
    case 'booster':
      drawing =
        path('M-23 12a23 23 0 0 1 46 0') +
        `<g transform="rotate(${-90 + n * 3.6} 0 12)">${path('M0 12V-5')}</g>`;
      break;
    default:
      drawing = sensorContact(d.glyph, !!n);
  }
  const earth = d.nodeLabels.indexOf('PE');
  const half = earth >= 0 ? d.terminals[earth][0] - 10 : Math.max(44, d.width / 2 - 3);
  const top = -50;
  const leads = d.terminals
    .map(([x, y], i) =>
      d.nodeLabels[i] === 'PE' ? path('M' + half + ' 0H' + x) : path('M' + x + ' ' + y + 'V' + top),
    )
    .join('');
  const labels = preview
    ? ''
    : d.terminals
        .map(([x], i) => {
          if (i === earth) return text(half - 13, -7, 'PE');
          // Keep outer labels inside the body too, including the last limit-switch terminal.
          const labelX = Math.max(-half + 17, Math.min(half - 17, x));
          if (actuator[d.glyph])
            // the last name goes left of its line: on the right it would touch the frame
            return `<text x="${x > half - 20 ? x - 17 : x + 4}" y="${top + 12}" stroke="none" fill="currentColor" font-size="9">${d.nodeLabels[i]}</text>`;
          return text(labelX, top + 15, d.nodeLabels[i]);
        })
        .join('');
  return `<g class="symbol plant-symbol" fill="none" stroke="currentColor" stroke-width="1.8">${leads}${box(-half, top, 2 * half, 32 - top, '#f6faf9').replace('/>', ' stroke-width="1.15"/>')}${drawing}${labels}${preview ? '' : text(0, 48, tag + ' · ' + d.name.split(' · ')[0]) + text(0, 62, status || '')}</g>`;
}
