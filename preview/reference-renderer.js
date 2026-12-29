import { catalog } from './catalog.js?v=860c7d7e';
const esc = (s) =>
  String(s ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
// Two line weights in every subject: conductors, contacts and outlines 1.8, links, operators and
// marks inside a symbol 1.15. This geometry is drawn at two thirds of its own size.
const MAIN = 2.7,
  FINE = 1.72;
export function referenceSymbol(
  c,
  { frame = 0, variant, preview = false, on = false, labels: labels0 } = {},
) {
  const d = catalog[c.type],
    r = d.reference;
  if (!r) return '';
  const v = variant ?? c.variant ?? d.variant ?? 0,
    fs = r.frames.find((x) => Number(x.id) === Number(v)) || r.frames[0],
    fr = fs?.frames.find((f) => Number(f.id) === Number(frame)) || fs?.frames[0];
  const w = Number(r.info.width || 120),
    h = Number(r.info.height || 120),
    motor = ['motor3ph', 'motorDc'].includes(r.info.type),
    arrowIds = new Set(['pathFill3', 'pathFill4', 'strokePath1']);
  let paths = '';
  if (r.info.type === 'text' && !preview)
    return `<g class="symbol native-symbol"><text class="annotation" text-anchor="middle" style="font-size:${c.fontSize || 18}px;fill:${esc(c.color || '#222222')}">${esc(c.label)}</text></g>`;
  for (const spec of fr?.paths || []) {
    const s = r.shapes[spec.id];
    if (!s || !['path', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon'].includes(s.tag))
      continue;
    const fixed = spec.fixedRotation === 'true' && !preview,
      angle = Number(c.rotation) || 0,
      attrs = Object.entries(s.attrs)
        .filter(([k]) => !fixed || k !== 'transform')
        .map(([k, v]) => `${k}="${esc(v)}"`)
        .join(' '),
      fill = spec.style === 'fill',
      arrow = motor && spec.type === 'simulation' && arrowIds.has(spec.id),
      color = arrow
        ? '#ff0000'
        : motor && spec.type === 'simulation'
          ? spec.indexColor === '1'
            ? '#a7e7bc'
            : spec.indexColor === '2'
              ? '#d62c28'
              : c.color || '#fff541'
          : spec.type === 'simulation'
            ? c.color || '#16ae75'
            : spec.type === 'static' && spec.color
              ? spec.color
              : 'currentColor',
      styles = s.styles || {},
      graphicStyle = Object.entries(styles)
        .filter(([k]) => k !== 'stroke-width')
        .map(([k, v]) => `${k}="${esc(v)}"`)
        .join(' ');
    let extra = '';
    if (fixed) {
      extra = ` data-reference-shape="${d.refName}:${esc(spec.id)}" data-fixed-angle="${angle}"${spec.isCentered === 'true' ? ` data-fixed-center="${w / 2},${h / 2}"` : ''}`;
      const pivot =
        spec.isCentered === 'true'
          ? { x: w / 2, y: h / 2 }
          : s.bounds
            ? { x: s.bounds.x + s.bounds.width / 2, y: s.bounds.y + s.bounds.height / 2 }
            : null;
      const transform =
        (pivot && angle ? `rotate(${-angle} ${pivot.x} ${pivot.y}) ` : '') +
        (s.attrs.transform || '');
      if (transform) extra += ` transform="${esc(transform)}"`;
    }
    paths += `<${s.tag} ${attrs} ${arrow ? 'class="motor-arrow"' : ''} fill="${fill ? esc(color) : 'none'}" stroke="${arrow ? 'none' : fill ? 'none' : esc(color)}" stroke-width="${arrow ? 0 : Number(spec.strokeWidth) || styles['stroke-width'] || MAIN}" ${graphicStyle}${extra}/>`;
    if (s.fine && !fill)
      paths += `<path d="${esc(s.fine)}" fill="none" stroke="${esc(color)}" stroke-width="${FINE}"/>`;
  }
  const baseLabels = !preview
    ? r.nodes.find((n) => Number(n.id) === Number(v))?.nodes || r.nodes[0]?.nodes || []
    : [];
  const labels = labels0
    ? baseLabels.map((n, i) => (labels0[i] ? { ...n, tag: labels0[i] } : n))
    : baseLabels;
  const terminalLabels = labels
    .map((n) => {
      if (
        !n.tag ||
        r.info.type === 'source' ||
        r.info.type === 'arrow' ||
        r.info.type === 'junction'
      )
        return '';
      const x = (Number(n.dx) * 2) / 3,
        y = (Number(n.dy) * 2) / 3,
        dir = Number(n.direction);
      return `<text class="native-terminal-label" x="${x + (dir === 1 ? -6 : 6)}" y="${y + (dir === 0 ? 9 : dir === 2 ? -5 : -5)}">${esc(n.tag)}</text>`;
    })
    .join('');
  const leftmost = Math.min(0, ...d.terminals.map(([x]) => x)),
    control = ['switch', 'button'].includes(r.info.type),
    contact = r.info.type === 'relayContact',
    coil = r.info.type === 'coil' && d.width <= 80,
    load = r.info.type === 'load' && d.width <= 40,
    baseX = control
      ? Math.min(leftmost - 20, -d.width / 2 - 2)
      : contact
        ? leftmost - 18
        : coil || load
          ? -24
          : Math.min(leftmost - 18, -d.width / 2 + 3),
    flipped = ((Number(c.rotation || 0) % 360) + 360) % 360 >= 180,
    labelX = baseX,
    labelAngle = flipped ? 90 : -90,
    tagX = Math.max(22, Math.max(0, ...d.terminals.map(([x]) => x)) + 17);
  const tag =
    !preview && !['source', 'junction', 'text'].includes(r.info.type)
      ? `<text class="component-tag" x="${labelX}" y="0" text-anchor="end" dominant-baseline="central" transform="rotate(${-Number(c.rotation || 0)} 0 0)">${esc(c.tag)}</text>${['ton', 'toff', 'tontoff', 'flasher'].includes(d.behavior) ? `<text class="tiny" x="${tagX}" y="14">${c.delay} s</text>` : ''}`
      : '';
  const rotating = motor && frame > 0 && frame < 5 && r.info.motorType !== 'singleMotor',
    counterClockwise = r.info.type === 'motorDc' ? frame === 1 : frame === 2 || frame === 4,
    direction =
      rotating && !preview
        ? `<text class="motor-direction-label" x="${d.width / 2 + 8}" y="16" transform="rotate(${-Number(c.rotation || 0)} ${d.width / 2 + 8} 16)" aria-label="${counterClockwise ? 'หมุนทวนเข็ม' : 'หมุนตามเข็ม'}">${counterClockwise ? '↺ CCW' : '↻ CW'}</text>`
        : '';
  const polarity = { sourcePlus: 'DC+', sourceNegative: 'DC−' }[d.refName];
  const sourceLabel =
    polarity && !preview
      ? `<text class="dc-source-label" x="24" y="4" font-size="11" fill="currentColor" stroke="none" transform="rotate(${-Number(c.rotation || 0)} 24 4)">${polarity}</text>`
      : '';
  return `<g class="symbol native-symbol ${on ? 'energized' : ''}"><g class="reference-geometry" transform="scale(0.6666666666666666) translate(${-w / 2} ${-h / 2})">${paths}</g>${terminalLabels}${tag}${direction}${sourceLabel}</g>`;
}
