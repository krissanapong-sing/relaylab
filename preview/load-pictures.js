const outline = (d) => `<path d="${d}"/>`;
const rotor = '<path class="load-spin" d="M0 -5V0L4 3M0 0L-4 3"/>';
const flow = '<path class="load-flow" d="M-13 0H13" stroke-dasharray="3 3"/>';
const heat =
  '<g class="load-heat" stroke="#b64416"><path d="M-10 4q-3 -3 0 -6t0 -6M0 4q-3 -3 0 -6t0 -6M10 4q-3 -3 0 -6t0 -6"/></g>';

function pump(d) {
  const casing = d.type.startsWith('coolantPump')
    ? 'M-12 -8H2L9 0 2 8H-12ZM10 3q3 3 6 0'
    : 'M-12 -8H3L13 0 3 8H-12Z';
  return outline(casing) + '<g transform="translate(-3 0)">' + rotor + '</g>';
}

function conveyor(d, process) {
  const phase = process?.phase ?? 0.5;
  const x = -14 + 20 * phase;
  const fill = process ? (process.metal ? '#536575' : '#c69a56') : 'none';
  return (
    outline('M-14 2H14a5 5 0 0 1 0 10H-14a5 5 0 0 1 0 -10Z') +
    `<rect class="belt-item" x="${x}" y="-8" width="8" height="9" fill="${fill}"/>` +
    `<path d="M-13 7H13" stroke-dasharray="3 3" stroke-dashoffset="${-12 * phase}"/>`
  );
}

const operatingPictures = {
  waterPump: pump,
  coolantPump: pump,
  ventFan: (d) => `<path class="load-spin" d="${d.pictogram}"/>`,
  beltConveyor: conveyor,
  tankMixer: () =>
    outline('M-14 -7V12H14V-7M0 -14V3') +
    '<g transform="translate(0 5) scale(1 .45)"><path class="load-spin" d="M-11 0H11M0 -9V9M6 -3L11 0"/></g>',
  compressorLoad: () =>
    outline('M-13 0H13Q18 0 18 6T13 12H-13Q-18 12 -18 6T-13 0ZM-9 0V-11H2V0M2 -8H11V0') +
    '<path class="load-piston" d="M-8 -7H1M-4 -7V-2"/><g transform="translate(4 6) scale(.7)">' +
    rotor +
    '</g>',
  heatElement: (d) => `<path class="load-heat" d="${d.pictogram}" stroke="#b64416"/>`,
  ovenLoad: () =>
    outline('M-16 -12H16V13H-16ZM-11 -6H11') +
    '<g transform="translate(0 6) scale(.8)">' +
    heat +
    '</g>',
  inletValve: () => outline('M-16 -3L0 4 -16 11ZM16 -3L0 4 16 11ZM0 -2V-9M-6 -15H6V-9H-6Z') + flow,
  liftMagnet: () =>
    outline('M-12 8V-5A12 12 0 0 1 12 -5V8H5V-5A5 5 0 0 0 -5 -5V8Z') +
    '<path d="M-14 9H14" stroke="#23623c" stroke-width="3"/>',
  workLight: (d) =>
    `<path d="${d.pictogram}" fill="#ffdf76"/><path d="M12 -8L18 -11M13 -2H20M12 3L18 6" stroke="#b57900"/>`,
  warningBeacon: (d) => `<path class="load-beacon" d="${d.pictogram}" fill="#ffb52c"/>`,
};

export function applicationPicture(d, on, frame, process) {
  const type = d.type.replace(/3ph$/, '');
  const draw = operatingPictures[type];
  const active = on && draw;
  const picture =
    type === 'beltConveyor' && process
      ? conveyor(d, process)
      : active
        ? draw(d)
        : outline(d.pictogram);
  return `<g class="load-picture${active ? ' operating' : ''}${frame === 2 ? ' reversed' : ''}" transform="scale(${d.supply === '3~' ? 1.8 : 1})" fill="none" stroke="currentColor" stroke-width="${d.supply === '3~' ? 0.85 : 1.5}">${picture}</g>`;
}
