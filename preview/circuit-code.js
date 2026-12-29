// The circuit code on pictures that are handed in: drawn at random when the first part is placed,
// kept in the saved circuit and its file. Pictures with the same code come from one circuit,
// whatever name stands on them; editing the circuit does not change it. It is a hint for the
// teacher, not proof: a circuit rebuilt by hand has a code of its own, and a file can be edited.
const LETTERS = 'ACDEFGHJKMNPQRTUVWXY34679'; // none that look alike: B 8, I 1 L, O 0, S 5, Z 2
const FORM = new RegExp(`^[${LETTERS}]{3}-[${LETTERS}]{3}$`);
export const isCode = (code) => typeof code === 'string' && FORM.test(code);

export function newCode(random = (n) => crypto.getRandomValues(new Uint32Array(1))[0] % n) {
  const s = Array.from({ length: 6 }, () => LETTERS[random(LETTERS.length)]).join('');
  return s.slice(0, 3) + '-' + s.slice(3);
}
// Called whenever a circuit is saved. An empty sheet has no code, so clearing it starts afresh.
export function keepCode(doc) {
  if (!doc.components.length) delete doc.code;
  else if (!isCode(doc.code)) doc.code = newCode();
  return doc.code;
}
