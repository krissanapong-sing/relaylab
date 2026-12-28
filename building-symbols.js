import { buildingCatalog } from './building-catalog.js?v=7300171a';
const line = (d) => `<path d="${d}"/>`;
export function buildingSymbol(
  c,
  { on = false, closed = false, frame = 0, preview = false } = {},
  escape,
) {
  const d = buildingCatalog[c.type],
    t = c.type,
    state = frame || 0;
  let body = '';
  const box = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/>`;
  const text = (x, y, s) =>
    `<text x="${x}" y="${y}" text-anchor="middle" font-size="10">${s}</text>`;
  if (t === 'intermediateSwitch') {
    const crossed = preview || !!state;
    body =
      line('M-20 -40V-16 M20 -40V-16 M-20 16V40 M20 16V40') +
      line(crossed ? 'M-20 -16L20 16 M20 -16L4 -3 M-4 3L-20 16' : 'M-20 -16V16 M20 -16V16');
    if (!preview) body += text(0, 71, crossed ? 'Crossed' : 'Straight');
  }
  if (t === 'twoGangSwitch')
    body = [-40, 40]
      .map((x, i) => {
        const active = !!(state & (1 << i));
        return `<g data-gang="${i}" style="cursor:pointer"><rect x="${x - 24}" y="-27" width="60" height="106" rx="5" stroke="none" fill="transparent"/>${line(`M${x} -40V-15 M${x} 15V40 M${x} 15L${x + (active ? 0 : 15)} -15`)}<text x="${x}" y="75" text-anchor="middle" font-size="16" font-weight="600">Gang ${i + 1}</text></g>`;
      })
      .join('');
  if (t === 'ledLampAC')
    body =
      line('M0 -40V-20 M0 20V40') +
      `<circle r="20" fill="${on ? '#ffe17b' : 'none'}"/>` +
      line('M-14 -14L14 14 M14 -14L-14 14') +
      text(37, 4, 'LED');
  if (t === 'emergencyLamp')
    body =
      line('M-20 -40V-20 M20 -40V-20') +
      box(-42, -20, 84, 45) +
      `<circle cx="-17" cy="2" r="12" fill="${on ? '#ffe17b' : 'none'}"/>` +
      line('M-25 -6L-9 10 M-25 10L-9 -6 M6 -4H28V9H6Z M28 0H31V5H28') +
      text(0, 40, 'EM');
  if (t === 'oneWaySwitch') body = line(`M0 -40V-16 M0 16V40 M0 -16L${closed ? 0 : 18} 16`);
  if (t === 'twoWaySwitch')
    body = line(`M0 -40V-16 M-20 40V16 M20 40V16 M0 -16L${closed ? 20 : -20} 16`);
  if (t === 'incandescentLamp')
    body =
      line('M0 -40V-22 M0 22V40') +
      `<circle r="22" fill="${on ? '#ffe17b' : 'none'}" fill-opacity="${state === 1 ? 0.35 : 1}"/>` +
      line('M-15 -15L15 15 M15 -15L-15 15');
  if (t === 'fluorescentTube')
    body =
      `<rect x="-60" y="-25" width="120" height="50" rx="12" fill="${on ? '#fff0a6' : state === 1 ? '#ffdfb5' : 'none'}"/>` +
      line('M-80 -20H-50V-12Q-34 0 -50 12V20H-80 M80 -20H50V-12Q34 0 50 12V20H80') +
      text(0, 4, on ? 'LIGHT' : state === 1 ? 'PREHEAT' : 'FL');
  if (t === 'magneticBallast')
    body = line(
      'M-40 0H-24 Q-18 -20 -12 0 Q-6 -20 0 0 Q6 -20 12 0 Q18 -20 24 0 H40 M-24 9H24 M-24 14H24',
    );
  if (t === 'glowStarter')
    body =
      '<circle r="23"/>' +
      line(`M-40 0H-13 M13 0H40 M-13 0L${state === 1 ? 13 : 4} ${state === 1 ? 0 : -12}`) +
      text(0, 17, 'ST');
  if (t === 'socketOutlet')
    body =
      box(-50, -22, 100, 58) +
      line('M-40 -40V-22 M0 -40V-22 M40 -40V-22 M-20 -7V8 M0 -7V8 M22 7V19 M15 19H29 M18 24H26') +
      text(0, 32, on ? 'L–N ON' : '2P+E');
  if (t === 'photoSwitch')
    body =
      box(-32, -22, 64, 44) +
      line('M-40 -40V-30H-16V-22 M40 -40V-30H16V-22 M0 22V40 M-48 -6L-34 1 M-48 7L-34 14') +
      text(0, 4, state ? 'NIGHT' : 'DAY');
  if (t === 'dimmerSwitch')
    body =
      box(-20, -20, 40, 40) +
      line('M0 -40V-20 M0 20V40 M-14 14L14 -14 M5 -14H14V-5') +
      `<text x="26" y="4" font-size="10">${['OFF', 'DIM', 'FULL'][state] || 'OFF'}</text>`;
  if (t === 'neutralBar' || t === 'earthBar')
    body =
      `<rect x="-66" y="-8" width="132" height="16" fill="${t === 'earthBar' ? '#e2f4b5' : '#dcefff'}"/>` +
      [-60, -20, 20, 60].map((x) => line(`M${x} 8V20`)).join('') +
      text(0, -16, t === 'earthBar' ? 'PE' : 'N');
  if (t === 'consumerUnit')
    body =
      box(-60, -38, 120, 76) +
      [-40, 40]
        .map((x) => line(`M${x} -60V-12 M${x} 12V60 M${x} -12L${x + (closed ? 0 : 12)} 12`))
        .join('') +
      line('M80 0V40') +
      text(0, 4, '2P');
  if (t === 'consumerUnit6') {
    const mask = Number(frame ?? c.initial ?? 127),
      main = !!(mask & 64),
      xs = [-20, 20, 60, 100, 140, 180];
    // Phase and neutral cross without joining: the neutral conductor bridges L.
    body =
      '<rect class="consumer-unit-frame" x="-280" y="-155" width="500" height="295" fill="none" stroke="#536f68" stroke-width="1.5" pointer-events="none"/>' +
      line(
        'M-160 -60V0 M-120 -60V0 M-160 40V120H-60V-20H180 M-120 40V100H-152 Q-160 84 -168 100 H-220V90',
      );
    body +=
      `<rect x="-228" y="-30" width="16" height="120" fill="#dcefff"/>` + text(-220, -40, 'N');
    body += [-20, 0, 20, 40, 60, 80].map((y) => line(`M-240 ${y}H-228`)).join('');
    body +=
      `<rect x="-36" y="-120" width="232" height="16" fill="#e2f4b5"/>` +
      text(80, -132, 'PE') +
      line('M-60 -120H-44V-112H-36');
    body += xs.map((x) => line(`M${x} -104V-80`)).join('');
    body += `<g data-cu-breaker="6" style="cursor:pointer"><title>MAIN 2P · ${main ? 'ON' : 'OFF'}</title><rect x="-180" y="-12" width="80" height="64" fill="transparent" stroke="none"/>${[-160, -120].map((x) => line(`M${x} 40V30 L${x - (main ? 0 : 10)} 0 M${x - 3} -3L${x + 3} 3 M${x + 3} -3L${x - 3} 3`)).join('')}<path d="M${-160 - (main ? 0 : 5)} 15H${-120 - (main ? 0 : 5)}" stroke-dasharray="3 2"/>${text(-140, -24, 'MAIN 2P')}${text(-140, 66, main ? 'ON' : 'OFF')}</g>`;
    body += xs
      .map((x, i) => {
        const closed = !!(mask & (1 << i));
        return `<g data-cu-breaker="${i}" style="cursor:pointer"><title>Q${i + 1} · ${closed ? 'ON' : 'OFF'}</title><rect x="${x - 17}" y="-10" width="34" height="60" fill="transparent" stroke="none"/>${line(`M${x} -20V0 M${x} 30V80 M${x} 30L${x - (closed ? 0 : 10)} 0 M${x - 3} -3L${x + 3} 3 M${x + 3} -3L${x - 3} 3`)}<circle cx="${x}" cy="-20" r="2.6" fill="currentColor"/>${text(x - 15, 25, 'Q' + (i + 1))}</g>`;
      })
      .join('');
  }
  if (t === 'energyMeter')
    body =
      box(-70, -40, 140, 75) +
      line('M-60 60V35 M-20 60V35 M20 60V35 M60 60V35') +
      `<text x="0" y="-14" text-anchor="middle" font-size="14" font-weight="700">kWh</text><rect x="-36" y="-4" width="72" height="20" rx="2"/><text x="0" y="11" text-anchor="middle" font-size="13" font-family="ui-monospace,monospace" letter-spacing="2">${on ? '00128' : '00127'}</text>`;
  if (t === 'controlTransformer') {
    const humps = (y, dir) =>
      'M-24 ' + y + Array.from({ length: 6 }, () => ` q4 ${dir * 10} 8 0`).join('');
    body =
      line('M-30 -60V-30H-24 M24 -30H30V-60 M-30 60V30H-24 M24 30H30V60') +
      line(humps(-30, 1)) +
      line(humps(30, -1)) +
      line('M-28 -4H28 M-28 4H28') +
      text(0, -42, '400 V') +
      text(0, 50, '230 V');
  }
  if (t === 'panelVoltmeter' || t === 'panelAmmeter') {
    const volts = t === 'panelVoltmeter',
      f = volts ? Math.min(1, Math.max(0, frame || 0) / 500) : frame ? 0.6 : 0,
      a = Math.PI * (0.85 - 0.7 * f),
      nx = (26 * Math.cos(a)).toFixed(1),
      ny = (26 - 26 * Math.sin(a)).toFixed(1);
    body =
      box(-40, -26, 80, 62) +
      line('M-20 -40V-26 M20 -40V-26 M-24 14A30 30 0 0 1 24 14') +
      `<path d="M0 26L${nx} ${ny}" stroke="${on ? '#c2382f' : 'currentColor'}"/><circle cx="0" cy="26" r="2.5" fill="currentColor"/>` +
      `<text x="0" y="0" text-anchor="middle" font-size="14" font-weight="700">${volts ? 'V' : 'A'}</text>` +
      text(0, 50, volts ? (frame < 0 ? '— V' : (frame || 0) + ' V') : frame ? 'I > 0' : '0 A');
  }
  if (t === 'currentTransformer') {
    body =
      line('M0 -60V-16 M0 16V60 M0 -16V16') +
      '<circle r="14"/>' +
      line('M12 -7L40 -20H60 M12 7L40 20H60');
    if (state === 2)
      body += '<text x="34" y="4" font-size="16" font-weight="700" fill="#c2382f">!</text>';
  }
  if (t === 'voltSelector') {
    const pos = state % 7,
      ang = ((-135 + pos * 45) * Math.PI) / 180,
      px = (17 * Math.sin(ang)).toFixed(1),
      py = (-17 * Math.cos(ang)).toFixed(1);
    body =
      box(-75, -45, 150, 90) +
      line('M-60 -60V-45 M-20 -60V-45 M20 -60V-45 M60 -60V-45 M-20 60V45 M20 60V45') +
      '<circle cy="-4" r="22"/>' +
      `<path d="M0 -4L${px} ${(-4 + Number(py)).toFixed(1)}" stroke-width="3"/>` +
      Array.from({ length: 7 }, (_, i) => {
        const q = ((-135 + i * 45) * Math.PI) / 180;
        return `<circle cx="${(28 * Math.sin(q)).toFixed(1)}" cy="${(-4 - 28 * Math.cos(q)).toFixed(1)}" r="${i === pos ? 2.6 : 1.4}" fill="currentColor"/>`;
      }).join('') +
      text(0, 36, 'VS · ' + ['0', 'L1-N', 'L2-N', 'L3-N', 'L1-L2', 'L2-L3', 'L3-L1'][pos]);
  }
  if (t === 'timeSwitch' || t === 'pirSwitch') {
    body = box(-32, -22, 64, 44) + line('M-40 -40V-30H-16V-22 M40 -40V-30H16V-22 M0 22V40');
    body +=
      t === 'timeSwitch'
        ? '<circle r="12"/>' + line('M0 0V-8 M0 0H6')
        : line('M-12 8A12 12 0 0 1 12 8Z M17 -6A16 16 0 0 1 17 10 M22 -10A22 22 0 0 1 22 14');
    body += text(0, -27, state ? 'ON' : 'OFF');
  }
  if (t === 'surgeProtector')
    body =
      box(-30, -25, 60, 50) +
      line('M-20 -40V-25 M20 -40V-25 M0 25V40 M-8 -12H4V12H-8Z M-14 14H-10L10 -14') +
      `<circle cx="18" cy="-12" r="4" fill="${on ? '#2fae63' : 'none'}"/>`;
  if (t === 'earthRod') body = line('M0 -40V6 M-18 6H18 M-11 13H11 M-4 20H4');
  if (t === 'ceilingFan')
    body =
      line('M-20 -40V-10 M20 -40V-10') +
      `<circle r="22" fill="${on ? '#dff3ea' : 'none'}"/>` +
      `<text x="0" y="-1" text-anchor="middle" font-size="14" font-weight="700">M</text>` +
      text(0, 13, '1~');
  const labels = d.terminals
    .map(([x, y], i) => {
      if (t === 'twoGangSwitch') return text(x, y + (y > 0 ? 15 : -7), i < 2 ? 'C' : 'L1');
      if (t === 'consumerUnit6' && /^L[1-6]$/.test(d.nodeLabels[i])) return '';
      return t === 'consumerUnit6' && y === -80
        ? text(x, -64, d.nodeLabels[i])
        : t === 'consumerUnit6' && x === -240
          ? `<text x="-246" y="${y + 3}" text-anchor="end" font-size="9">${d.nodeLabels[i]}</text>`
          : text(x + (x < 0 ? -3 : 3), y + (y >= 20 ? 15 : -7), d.nodeLabels[i]);
    })
    .join('');
  const tag = preview
    ? ''
    : t === 'consumerUnit6'
      ? `<text class="component-tag" x="-140" y="-94" text-anchor="middle">${escape(c.tag)}</text>`
      : `<text class="component-tag" x="${-d.width / 2 - 10}" y="0" text-anchor="middle" transform="rotate(-90 ${-d.width / 2 - 10} 0)">${escape(c.tag)}</text>`;
  return `<g class="symbol building-symbol ${on ? 'energized' : ''}" style="color:${on ? '#087f6c' : '#263d37'}">${body}${labels}${tag}</g>`;
}
