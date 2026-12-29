// Where the name of a connection point goes: always upright on the sheet and beside
// the line, never on it, whichever way the part is turned.
// side: the edge of the part the point is on (0 top, 1 right, 2 bottom, 3 left), before turning.
// outside: the lead is too short to hold the name, so it sits next to the wire instead.
export function pinName(x, y, side, rotation, name, attributes = '', { outside = false } = {}) {
  const quarter = ((Math.round(Number(rotation || 0) / 90) % 4) + 4) % 4,
    seen = (side + quarter) % 4,
    long = String(name).length > 2;
  let dx, dy, anchor;
  if (seen === 0 || seen === 2) {
    dx = String(name).length > 3 ? 5 : 9;
    dy = outside ? (seen === 0 ? -6 : 14) : seen === 0 ? 14 : -8;
    anchor = 'start';
  } else {
    const away = outside || long;
    dx = seen === 3 ? (away ? -6 : 6) : away ? 6 : -6;
    dy = -6;
    anchor = dx < 0 ? 'end' : 'start';
  }
  const [cos, sin] = [
      [1, 0],
      [0, 1],
      [-1, 0],
      [0, -1],
    ][quarter],
    px = x + dx * cos + dy * sin,
    py = y - dx * sin + dy * cos;
  return `<text ${attributes} x="${px}" y="${py}" text-anchor="${anchor}"${quarter ? ` transform="rotate(${-90 * quarter} ${px} ${py})"` : ''}>${name}</text>`;
}
// Words inside a part: short ones stay upright, long ones never read upside down.
export function uprightWords(markup, rotation) {
  const quarter = ((Math.round(Number(rotation || 0) / 90) % 4) + 4) % 4;
  if (!quarter) return markup;
  return markup.replace(/<text\b([^>]*)>([^<]*)<\/text>/g, (whole, attributes, words) => {
    if (/\btransform=|component-tag/.test(attributes)) return whole;
    const read = (name, other) =>
        Number(new RegExp(`(?:^|\\s)${name}="([^"]*)"`).exec(attributes)?.[1] ?? other),
      size = read('font-size', 10),
      middle = /text-anchor="middle"|symbol-letter/.test(attributes),
      turn = quarter === 2 ? 180 : words.length <= 2 ? -90 * quarter : quarter === 1 ? 180 : 0;
    if (!turn) return whole;
    const cx = read('x', 0) + (middle ? 0 : words.length * size * 0.3),
      cy = read('y', 0) - size * 0.36;
    return `<text${attributes} transform="rotate(${turn} ${cx} ${cy})">${words}</text>`;
  });
}
// DC+ and DC−: right of the circle, or above it when the line leaves sideways.
export function sourceName(name, rotation) {
  const quarter = ((Math.round(Number(rotation || 0) / 90) % 4) + 4) % 4,
    [dx, dy, anchor] = quarter % 2 ? [0, -18, 'middle'] : [18, 4, 'start'],
    [cos, sin] = [
      [1, 0],
      [0, 1],
      [-1, 0],
      [0, -1],
    ][quarter],
    px = dx * cos + dy * sin,
    py = 26.3 - dx * sin + dy * cos;
  return `<text class="dc-source-label" x="${px}" y="${py}" text-anchor="${anchor}" font-size="11" fill="currentColor" stroke="none" transform="rotate(${-90 * quarter} ${px} ${py})">${name}</text>`;
}
