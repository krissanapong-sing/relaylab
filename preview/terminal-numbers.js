// Terminal numbers for contacts that share one device tag (EN 60947 / IEC 61346 style).
// A schematic draws each contact of a contactor or relay as its own symbol, but on the
// real device every auxiliary contact has its own sequence digit: 13-14, 21-22, 33-34...
// The first digit is the sequence number, the second is the function
// (1-2 NC, 3-4 NO, 5-6 time-delayed NC, 7-8 time-delayed NO).

const isAuxContact = (d) =>
  d?.reference?.info?.type === 'relayContact' && d.terminals?.length === 2;

// variantOf(c) must return the reference frame the diagram draws for c (0 = plain relay contact).
export function contactTerminalTags(doc, catalog, variantOf) {
  const result = new Map();
  const byTag = new Map();
  for (const c of doc.components) {
    const d = catalog[c.type];
    if (!c.tag || !isAuxContact(d)) continue;
    const v = Number(variantOf(c)) || 0;
    const tags =
      (d.reference.nodes.find((n) => Number(n.id) === v) || d.reference.nodes[0])?.nodes?.map(
        (n) => n.tag,
      ) || [];
    if (tags.length !== 2 || !/^\d\d$/.test(tags[0]) || !/^\d\d$/.test(tags[1])) continue;
    if (!byTag.has(c.tag)) byTag.set(c.tag, []);
    byTag.get(c.tag).push({ c, v, tags });
  }
  for (const contacts of byTag.values()) {
    if (contacts.length < 2) continue;
    const used = new Set();
    let sequence = 0;
    for (const { c, v, tags } of contacts) {
      const functions = tags.map((t) => t[1]);
      let pair;
      if (v === 0) {
        // Plain auxiliary contacts: number them in drawing order, 1x, 2x, 3x...
        do {
          sequence++;
          pair = functions.map((f) => String(sequence % 10) + f);
        } while (sequence < 9 && (used.has(pair[0]) || used.has(pair[1])));
      } else {
        // Timer and overload contacts keep their own numbers unless one repeats.
        pair = tags;
        for (let s = Number(tags[0][0]); used.has(pair[0]) || used.has(pair[1]); s++)
          pair = functions.map((f) => String((s + 1) % 10) + f);
      }
      pair.forEach((t) => used.add(t));
      result.set(c.id, pair);
    }
  }
  return result;
}
