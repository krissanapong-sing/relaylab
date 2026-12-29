import { pinName, uprightWords } from './pin-name.js?v=f6329a17';
import { buildingCatalog } from './building-catalog.js?v=7300171a';
const line = (d) => `<path d="${d}"/>`;
// links, operators and marks inside a symbol: the finer of the two line weights
const fine = (d, dash) =>
  `<path d="${d}" stroke-width="1.15"${dash ? ' stroke-dasharray="3.7 2.4"' : ''}/>`;
// parts whose leads are too short (or bend) for a name beside them
const SHORT_LEADS = new Set([
  'fluorescentTube',
  'photoSwitch',
  'timeSwitch',
  'pirSwitch',
  'socketOutlet',
  'neutralBar',
  'earthBar',
  'voltSelector',
  'surgeProtector',
  'panelVoltmeter',
  'panelAmmeter',
]);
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
    if (!preview)
      body += `<text x="28" y="4" font-size="10">${crossed ? 'Crossed' : 'Straight'}</text>`;
  }
  if (t === 'twoGangSwitch')
    body = [-40, 40]
      .map((x, i) => {
        const active = !!(state & (1 << i));
        return `<g data-gang="${i}" style="cursor:pointer"><rect x="${x - 24}" y="-27" width="60" height="106" rx="5" stroke="none" fill="transparent"/>${line(`M${x} -40V-15 M${x} 15V40 M${x} 15L${x - (active ? 0 : 12)} -15`)}<text x="${x}" y="75" text-anchor="middle" font-size="16" font-weight="600">Gang ${i + 1}</text></g>`;
      })
      .join('');
  if (t === 'ledLampAC')
    body =
      line('M0 -40V-20 M0 20V40') +
      `<circle r="20" fill="${on ? '#ffe17b' : 'none'}"/>` +
      fine('M-14 -14L14 14 M14 -14L-14 14') +
      text(37, 4, 'LED');
  if (t === 'emergencyLamp')
    body =
      // EN 60617-11-15-12: self-contained emergency luminaire
      line('M-20 -40V-20 M20 -40V-20') +
      `<rect x="-24" y="-20" width="48" height="48" fill="${on ? '#ffe17b' : 'none'}"/>` +
      fine('M-24 -20L24 28 M24 -20L-24 28') +
      '<circle cy="4" r="6.5" fill="currentColor" stroke="none"/>' +
      text(0, 42, 'EM');
  if (t === 'oneWaySwitch') body = line(`M0 -40V-16 M0 16V40 M0 -16L${closed ? 0 : 18} 16`);
  if (t === 'twoWaySwitch')
    body = line(`M0 -40V-16 M-20 40V16 M20 40V16 M0 -16L${closed ? 20 : -20} 16`);
  if (t === 'incandescentLamp')
    body =
      line('M0 -40V-22 M0 22V40') +
      `<circle r="22" fill="${on ? '#ffe17b' : 'none'}" fill-opacity="${state === 1 ? 0.35 : 1}"/>` +
      fine('M-15.5 -15.5L15.5 15.5 M15.5 -15.5L-15.5 15.5');
  if (t === 'fluorescentTube')
    body =
      `<rect x="-60" y="-25" width="120" height="50" rx="12" fill="${on ? '#fff0a6' : state === 1 ? '#ffdfb5' : 'none'}"/>` +
      line('M-80 -20H-50V-12Q-34 0 -50 12V20H-80 M80 -20H50V-12Q34 0 50 12V20H80') +
      text(0, 4, on ? 'LIGHT' : state === 1 ? 'PREHEAT' : 'FL');
  if (t === 'magneticBallast')
    // EN 60617-04-03-03: inductor with magnetic core
    body = line(`M-40 0H-24${' a6 6 0 0 1 12 0'.repeat(4)} H40`) + fine('M-24 -11H24');
  if (t === 'glowStarter') {
    // EN 60617-07-09-04: gas discharge tube (dot) with a bimetal contact (step on the blade)
    const lift = state === 1 ? 0 : 24;
    body =
      '<circle r="23"/>' +
      line('M-40 0H-13 M13 0H40') +
      `<path transform="rotate(${-lift} -13 0)" d="M-13 0H-5V-6H5V0H14"/>` +
      '<circle cx="8" cy="13" r="2.6" fill="currentColor" stroke="none"/>';
  }
  if (t === 'socketOutlet')
    body =
      // EN 60617-03-03-01: one female contact for each conductor, in one housing
      fine('M-56 -26H56V34H-56Z') +
      line(
        [-40, 0, 40].map((x) => `M${x} -40V-10 M${x - 10} 0A10 10 0 0 1 ${x + 10} 0`).join(' '),
      ) +
      fine('M-30 0H-10 M10 0H30', true) +
      fine('M40 0V7 M33 7H47 M36 11H44 M38.5 15H41.5') +
      text(0, 26, on ? 'L–N ON' : '2P+E');
  if (t === 'photoSwitch')
    body =
      box(-32, -22, 64, 44) +
      line('M-40 -40V-30H-16V-22 M40 -40V-30H16V-22 M0 22V40') +
      // light falling on the sensor
      fine('M-54 -11L-36 -2 M-54 3L-36 12') +
      '<path d="M-36 -2L-43.5 -2.2L-40.6 -8Z M-36 12L-43.5 11.8L-40.6 6Z" fill="currentColor" stroke="none"/>' +
      text(0, 4, state ? 'NIGHT' : 'DAY');
  if (t === 'dimmerSwitch')
    body =
      box(-20, -20, 40, 40) +
      line('M0 -40V-20 M0 20V40') +
      fine('M-14 14L10 -10') +
      '<path d="M14 -14L10.8 -5.6L5.6 -10.8Z" fill="currentColor" stroke="none"/>' +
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
        .map((x) => line(`M${x} -60V-12 M${x} 12V60 M${x} 12L${x - (closed ? 0 : 10)} -12`))
        .join('') +
      line([-40, 40].map((x) => `M${x - 4} -16L${x + 4} -8 M${x + 4} -16L${x - 4} -8`).join(' ')) +
      fine(closed ? 'M-39 0H39' : 'M-44 0H34', true) +
      line('M80 0V40') +
      text(0, 18, '2P');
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
    body += `<g data-cu-breaker="6" style="cursor:pointer"><title>MAIN 2P · ${main ? 'ON' : 'OFF'}</title><rect x="-180" y="-12" width="80" height="64" fill="transparent" stroke="none"/>${[-160, -120].map((x) => line(`M${x} 40V30 L${x - (main ? 0 : 10)} 0 M${x - 3} -3L${x + 3} 3 M${x + 3} -3L${x - 3} 3`)).join('')}<path d="M${-160 - (main ? 0 : 5)} 15H${-120 - (main ? 0 : 5)}" stroke-width="1.15" stroke-dasharray="3 2"/>${text(-140, -24, 'MAIN 2P')}${text(-140, 66, main ? 'ON' : 'OFF')}</g>`;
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
      // EN 60617-08-01-03: integrating instrument (register above, quantity below)
      line('M-70 -14H70') +
      `<text x="0" y="-22" text-anchor="middle" font-size="13" font-family="ui-monospace,monospace" letter-spacing="2">${on ? '00128' : '00127'}</text><text x="0" y="16" text-anchor="middle" font-size="16" font-weight="700">kWh</text>`;
  if (t === 'controlTransformer') {
    // EN 60617-06-09-02: two windings facing each other
    const winding = (y, sweep) =>
      `M-30 ${3.75 * y}V${y}H-24${` a6 6 0 0 ${sweep} 12 0`.repeat(4)} H30V${3.75 * y}`;
    body =
      line(winding(-16, 0)) + line(winding(16, 1)) + text(0, -30, '400 V') + text(0, 38, '230 V');
  }
  if (t === 'panelVoltmeter' || t === 'panelAmmeter') {
    const volts = t === 'panelVoltmeter';
    // EN 60617-08-01-01: indicating instrument, the unit in a circle
    body =
      line('M-20 -40V-15 M20 -40V-15') +
      `<circle r="25" fill="${on ? '#dff3ea' : 'none'}"/>` +
      `<text x="0" y="8" text-anchor="middle" font-size="22" font-weight="600">${volts ? 'V' : 'A'}</text>` +
      text(0, 42, volts ? (frame < 0 ? '— V' : (frame || 0) + ' V') : frame ? 'I > 0' : '0 A');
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
        ? '<circle r="12.5" stroke-width="1.15"/>' + line('M0 0V-8 M0 0H-7')
        : fine('M-12 8A12 12 0 0 1 12 8Z M17 -6A16 16 0 0 1 17 10 M22 -10A22 22 0 0 1 22 14');
    body += text(0, -27, state ? 'ON' : 'OFF');
  }
  if (t === 'surgeProtector')
    body =
      box(-30, -25, 60, 50) +
      line('M-20 -40V-25 M20 -40V-25 M0 25V40') +
      // EN 60617-04-01-04: voltage-dependent resistor (varistor)
      fine('M-2 -25V25') +
      '<rect x="-8" y="-13" width="12" height="26" fill="none"/>' +
      fine('M-17 15H-11L12 -13') +
      `<circle cx="18" cy="-12" r="4" fill="${on ? '#2fae63' : 'none'}"/>`;
  if (t === 'earthRod') body = line('M0 -40V6 M-18 6H18 M-11 13H11 M-4 20H4');
  if (t === 'ceilingFan')
    body =
      line('M-20 -40V-10 M20 -40V-10') +
      `<circle r="22" fill="${on ? '#dff3ea' : 'none'}"/>` +
      `<text x="0" y="-1" text-anchor="middle" font-size="14" font-weight="700">M</text>` +
      text(0, 13, '1~');
  const nameClass = `class="terminal-name" font-size="${t === 'energyMeter' ? 10 : 11}"`,
    side = ([x, y]) =>
      ['fluorescentTube', 'magneticBallast', 'glowStarter'].includes(t) ||
      (t === 'currentTransformer' && x)
        ? x < 0
          ? 3
          : 1
        : t === 'consumerUnit' && x === 80
          ? y
            ? 2
            : 0
          : y < 0
            ? 0
            : 2,
    names = d.terminals
      .map((point, i) => {
        const [x, y] = point,
          name = d.nodeLabels[i];
        if (t === 'twoGangSwitch')
          return pinName(x, y, side(point), c.rotation, i < 2 ? 'C' : 'L1', nameClass);
        if (t !== 'consumerUnit6')
          return pinName(x, y, side(point), c.rotation, name, nameClass, {
            outside: SHORT_LEADS.has(t),
          });
        if (/^L[1-6]$/.test(name)) return '';
        const small = 'class="terminal-name" font-size="9"';
        return y === -80
          ? pinName(x, y, 2, c.rotation, name, small)
          : x === -240
            ? pinName(x, y + 3, 3, c.rotation, name, small, { outside: true })
            : name === 'PE-IN'
              ? pinName(x, y, 3, c.rotation, name, nameClass, { outside: true })
              : pinName(x, y, 0, c.rotation, name, nameClass);
      })
      .join('');
  const tag = preview
    ? ''
    : t === 'consumerUnit6'
      ? `<text class="component-tag" x="-140" y="-94" text-anchor="middle">${escape(c.tag)}</text>`
      : `<text class="component-tag" x="${-d.width / 2 - 10}" y="0" text-anchor="middle" transform="rotate(-90 ${-d.width / 2 - 10} 0)">${escape(c.tag)}</text>`;
  return `<g class="symbol building-symbol ${on ? 'energized' : ''}" style="color:${on ? '#087f6c' : '#202923'}">${uprightWords(body, c.rotation)}${names}${tag}</g>`;
}
