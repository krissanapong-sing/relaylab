// Parts work together by name (coil KM1, contact KM1). A tablet keyboard adds a space after a
// word and starts with one capital ("Km1 "), so a typed name loses its outer spaces and takes
// the spelling another part on the sheet already has. Only the capitals of a part's own name
// changed: that is a correction, and every part of that name follows it.
const plain = (name) => name.trim().replace(/\s+/g, ' ');
const same = (a, b) => plain(a).toUpperCase() === plain(b).toUpperCase();
export function rename(part, typed, components) {
  const name = plain(typed),
    others = name ? components.filter((c) => c !== part && same(c.tag, name)) : [];
  if (same(part.tag, name)) for (const c of others) c.tag = name;
  part.tag = others.length ? others[0].tag : name;
  return part.tag;
}
