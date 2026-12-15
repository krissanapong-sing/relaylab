import { test } from 'node:test';
import assert from 'node:assert/strict';
import { catalog, coilTypes, kind, upgradeDocument } from '../dist/catalog.js';
import { examples, example } from '../dist/examples.js';
import { contactTerminalTags } from '../dist/terminal-numbers.js';
import { physicalDevices } from '../dist/wiring-bench-76.js';

// Same rule the app uses: contacts follow the frame of the coil that shares their tag.
function variantOf(doc) {
  return (c) => {
    const d = catalog[c.type];
    if (!d.reference) return 0;
    if (c.variant >= 0) return c.variant;
    const coil = doc.components.find(
      (x) => x.tag === c.tag && catalog[x.type].reference?.info.indexAuxFrame !== undefined,
    );
    return Number(catalog[coil?.type]?.reference?.info.indexAuxFrame) || 0;
  };
}
function tagsFor(doc) {
  const rv = variantOf(doc),
    numbered = contactTerminalTags(doc, catalog, rv);
  return (c, i) =>
    numbered.get(c.id)?.[i] ||
    (catalog[c.type].reference?.nodes.find((n) => Number(n.id) === rv(c))?.nodes ||
      catalog[c.type].reference?.nodes[0]?.nodes)?.[i]?.tag ||
    catalog[c.type].nodeLabels?.[i] ||
    String(i + 1);
}

test('start/stop: the two KM1 auxiliary contacts get 13-14 and 23-24', () => {
  const doc = upgradeDocument(example('hold')),
    tag = tagsFor(doc);
  const contacts = doc.components.filter((c) => c.tag === 'KM1' && c.type === 'sim_contactNO');
  assert.equal(contacts.length, 2);
  assert.deepEqual(
    contacts.map((c) => [tag(c, 0), tag(c, 1)]),
    [
      ['13', '14'],
      ['23', '24'],
    ],
  );
});

test('forward/reverse: NO and NC on one contactor use different sequence digits', () => {
  const doc = upgradeDocument(example('reverse')),
    tag = tagsFor(doc);
  for (const t of ['KM1', 'KM2']) {
    const firsts = doc.components
      .filter((c) => c.tag === t && c.type.startsWith('sim_contactN'))
      .map((c) => tag(c, 0)[0]);
    assert.equal(new Set(firsts).size, firsts.length, t + ' reuses a sequence digit');
  }
});

test('every example: no physical device repeats a terminal number', () => {
  for (const [key] of examples) {
    const doc = upgradeDocument(example(key)),
      tag = tagsFor(doc);
    const { members } = physicalDevices(doc.components, catalog, kind, coilTypes);
    for (const [headId, contacts] of members) {
      const head = doc.components.find((c) => c.id === headId);
      const labels = [head, ...contacts].flatMap((c) =>
        catalog[c.type].terminals.map((_, i) => tag(c, i)),
      );
      assert.equal(new Set(labels).size, labels.length, `${key} ${head.tag}: ${labels.join(' ')}`);
    }
  }
});

test('a contactor coil and its contacts become one physical device', () => {
  const doc = upgradeDocument(example('hold'));
  const { members, owner } = physicalDevices(doc.components, catalog, kind, coilTypes);
  const coil = doc.components.find((c) => c.tag === 'KM1' && c.type === 'sim_coil');
  // coil + hold contact 13-14 + main poles in the DOL power circuit
  assert.equal(members.get(coil.id).length, 3);
  assert.equal(owner.size, 4);
  assert.equal(
    owner.get(doc.components.find((c) => c.type === 'overloadNC').id),
    doc.components.find((c) => c.type === 'sim_overload3p').id,
  );
});
