import { TYPES } from './pneumatic-model.js?v=cbf500c8';
export const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const line = (x1, y1, x2, y2, extra = '') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${extra}/>`;
const arrow = (x1, y1, x2, y2) => line(x1, y1, x2, y2, 'marker-end="url(#airArrow)"');
const spring = (x, y, w = 28) => `<path d="M${x} ${y}l4 0 3 -8 5 16 5 -16 5 16 3 -8 ${w - 25} 0"/>`;
export function symbol(c, state = {}, mini = false) {
  let s = '',
    active = !!state.active?.[c.id];
  if (c.type === 'source')
    s = `<path d="M0 -30V-15M0 -15L-19 16H19Z" fill="${state.off?.[c.id] ? '#e5e9ec' : '#d7f3fd'}"/>`;
  if (c.type === 'exhaust') s = '<path d="M0 -25V-6M-17 -6H17L0 16Z"/>';
  if (c.type === 'junction') s = '<path d="M-30 0H30M0 0V-30"/><circle r="4" fill="#385b66"/>';
  if (c.type === 'single' || c.type === 'double') {
    const p = mini ? -0.3 : state.position?.[c.id] || 0,
      px = -43 + 78 * Math.max(0, p);
    s = `<rect x="-60" y="-25" width="120" height="50" fill="#fff"/><rect x="-59" y="-24" width="${Math.max(1, px + 59)}" height="48" fill="${state.chambers?.[c.id + ':0'] ? '#b9e9fb' : '#f3f7f9'}" stroke="none"/><path d="M${px} -24V24M${px} -3H${px + 115}V3H${px}"/><path d="M-50 25V35"/>`;
    if (c.type === 'double') s += '<path d="M50 25V35"/>';
    else {
      const dx = (58 - px - 4) / 6;
      s += `<path d="M${px + 4} 12l${dx} -5 ${dx} 10 ${dx} -10 ${dx} 10 ${dx} -10 ${dx} 5"/>`;
    }
  }
  if (c.type === 'valve32' || c.type === 'valve52') {
    const shift = active ? 60 : 0;
    s = `<g transform="translate(${shift} 0)"><rect x="-90" y="-30" width="60" height="60" fill="${active ? '#d3f3e8' : '#fff'}"/><rect x="-30" y="-30" width="60" height="60" fill="${active ? '#fff' : '#d3f3e8'}"/>`;
    if (c.type === 'valve32')
      s +=
        arrow(-60, 27, -80, -26) +
        line(-40, 30, -40, 15) +
        line(-47, 15, -33, 15) +
        arrow(-20, -27, 20, 27) +
        line(0, 30, 0, 12) +
        line(-7, 12, 7, 12);
    else
      s +=
        arrow(-60, 27, -80, -26) +
        arrow(-40, -27, -30, 27) +
        line(-90, 30, -90, 15) +
        line(-96, 15, -84, 15) +
        arrow(0, 27, 20, -26) +
        arrow(-20, -27, -30, 27) +
        line(30, 30, 30, 15) +
        line(24, 15, 36, 15);
    s +=
      line(-90, 0, -106, 0) +
      '<path d="M-106 -14V14M-112 -14H-106M-112 14H-106"/>' +
      spring(30, 0) +
      '</g>';
    s += line(0, 30, 0, 45) + line(-20, -30, -20, -45);
    if (c.type === 'valve32') s += line(20, 30, 20, 45);
    else s += line(20, -30, 20, -45) + line(-30, 30, -30, 45) + line(30, 30, 30, 45);
  }
  const ports = mini
    ? ''
    : TYPES[c.type].ports
        .map(
          ([x, y, label], p) =>
            `<g data-port="${c.id}:${p}"><circle cx="${x}" cy="${y}" r="14" fill="transparent" stroke="none"/><circle cx="${x}" cy="${y}" r="5" fill="#fff" stroke="#217b91"/><text x="${x + 9}" y="${y + (y < 0 ? -7 : 16)}" stroke="none" fill="#365c6b" font-size="11">${label}</text></g>`,
        )
        .join('');
  return `<g fill="none" stroke="#355761" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${s}</g>${ports}`;
}
export const defs =
  '<defs><marker id="airArrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L8 4L0 8Z" fill="#355761"/></marker></defs>';
