// Names typed on a tablet, coils with one name, and loads that get no current (2 Jan 2027).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { catalog, component } from '../dist/catalog.js';
import { symbol } from '../dist/symbols.js';
import { examples, example } from '../dist/examples.js';
import { runStep, initialRuntime, validateDocument } from '../dist/engine.js';
import { rename } from '../dist/shared-name.js';
import * as P from '../dist/pneumatic-model.js';

test('a typed name takes the spelling that is already on the sheet', () => {
  const coil = { tag: 'KM1' },
    contact = { tag: 'K2' },
    sheet = [coil, contact];
  assert.equal(rename(contact, 'Km1 ', sheet), 'KM1');
  assert.equal(rename(contact, ' K7', sheet), 'K7');
  assert.equal(rename(contact, '', sheet), '');
  assert.equal(coil.tag, 'KM1');
});
test('correcting the capitals of a name corrects every part of that name', () => {
  const sheet = [{ tag: 'Km1' }, { tag: 'Km1' }, { tag: 'KM10' }];
  rename(sheet[0], 'KM1', sheet);
  assert.deepEqual(
    sheet.map((c) => c.tag),
    ['KM1', 'KM1', 'KM10'],
  );
});

function notices(...tags) {
  const components = [];
  for (const [type, tag] of [['l1'], ['neutral'], ...tags]) {
    const c = component(type, 200 * components.length, 0, components);
    if (tag) c.tag = tag;
    components.push(c);
  }
  const wires = tags.flatMap((_, i) => [
    { id: 'a' + i, from: components[0].id + ':0', to: components[i + 2].id + ':0', points: [] },
    { id: 'b' + i, from: components[i + 2].id + ':1', to: components[1].id + ':0', points: [] },
  ]);
  const doc = validateDocument({ format: 'relaylab', version: 1, name: 't', components, wires });
  return runStep(doc, initialRuntime())
    .notices.map((n) => n.message)
    .join('|');
}
test('two coils with one name are named, a set and a reset coil are not', () => {
  assert.match(notices(['coil', 'KM1'], ['coil', 'KM1']), /คอยล์ชื่อ KM1 ซ้ำกัน 2 ตัว/);
  assert.equal(notices(['coil', 'KM1'], ['coil', 'KM2']), '');
  assert.doesNotMatch(notices(['latchSet', 'K1'], ['latchReset', 'K1']), /ซ้ำกัน/);
});
test('no example has two coils of one name', () => {
  for (const e of examples) {
    const kind = e.kind ?? e.id ?? e[0],
      rt = runStep(validateDocument(example(kind)), initialRuntime());
    assert.ok(!rt.notices.some((n) => /ซ้ำกัน/.test(n.message)), kind);
  }
});

// +24 V, 0 V and one current path per list of [type, label]; open: the last end stays free.
function control(...paths) {
  const d = { format: 'relaylab-pneumatic', version: 1, components: [], wires: [] };
  const add = (type, f = {}) => {
    const id = 'c' + (d.components.length + 1);
    d.components.push({ id, type, x: 0, y: 0, ...P.defaultsFor(type), ...f });
    return id;
  };
  const wire = (a, b) => d.wires.push({ id: 'w' + (d.wires.length + 1), a, b });
  const plus = add('supply24'),
    zero = add('supply0');
  for (const { open, path } of paths) {
    let at = [plus, 0];
    for (const [type, label] of path) {
      const id = add(type, { label });
      wire(at, [id, 0]);
      at = [id, 1];
    }
    if (!open) wire(at, [zero, 0]);
  }
  const doc = P.validateDoc(d);
  return P.step(doc, P.initialState(doc), 0.05).warnings.join('|');
}
const K1 = ['relay', 'K1'],
  H1 = ['lamp', 'H1'];
test('control circuit of Pneumatics: loads in series and one-sided loads are named', () => {
  assert.match(control({ path: [K1, H1] }), /K1 กับ H1 ต่ออนุกรมกัน/);
  assert.match(control({ path: [H1], open: true }), /H1 ต่อสายไว้ขั้วเดียว/);
  assert.equal(control({ path: [K1] }, { path: [H1] }), '');
  assert.equal(control({ path: [['pushNO', 'S1'], K1] }, { path: [H1] }), '');
});
test('the air examples get no such message at any moment', () => {
  for (const name of Object.keys(P.EXAMPLES)) {
    const doc = P.example(name),
      st = P.initialState(doc);
    for (let i = 0; i < 120; i++) {
      if (i % 20 === 10)
        st.active = Object.fromEntries(
          doc.components
            .filter((c, n) => P.isSwitch(c) && (n + i / 20) % 2 < 1)
            .map((c) => [c.id, true]),
        );
      assert.doesNotMatch(P.step(doc, st, 0.05).warnings.join('|'), /อนุกรม|ขั้วเดียว/, name);
    }
  }
});
test('a logic module with its supply reversed is told once', () => {
  const d = { format: 'relaylab-pneumatic', version: 1, components: [], wires: [] };
  ['supply24', 'supply0', 'logicModule'].forEach((type, i) =>
    d.components.push({ id: 'c' + (i + 1), type, x: 0, y: 0, ...P.defaultsFor(type) }),
  );
  d.wires.push({ id: 'w1', a: ['c1', 0], b: ['c3', 1] }, { id: 'w2', a: ['c2', 0], b: ['c3', 0] });
  const doc = P.validateDoc(d),
    { warnings } = P.step(doc, P.initialState(doc), 0.05);
  assert.equal(warnings.filter((w) => /สลับขั้ว/.test(w)).length, 1);
});

test('a three-position switch I-0-II starts at 0 and gives no current to either side', () => {
  const components = [];
  for (const type of ['l1', 'neutral', 'sim_switch3p0', 'lamp', 'lamp'])
    components.push(component(type, 200 * components.length, 0, components));
  const id = (n, p) => components[n].id + ':' + p,
    wires = [
      [id(0, 0), id(2, 0)],
      [id(2, 1), id(3, 0)],
      [id(2, 2), id(4, 0)],
      [id(3, 1), id(1, 0)],
      [id(4, 1), id(1, 0)],
    ].map(([from, to], i) => ({ id: 'w' + i, from, to, points: [] }));
  const lit = (position) => {
    const rt = initialRuntime();
    if (position !== undefined) rt.manual = { [components[2].id]: position };
    const { powered } = runStep(
      validateDocument({ format: 'relaylab', version: 1, name: 't', components, wires }),
      rt,
    );
    return [3, 4].map((n) => !!powered[components[n].id]);
  };
  assert.deepEqual(lit(), [false, false]);
  assert.deepEqual(lit(0), [true, false]);
  assert.deepEqual(lit(2), [false, true]);
});
test('the last number of a terminal block stays inside its housing', () => {
  for (const type of ['terminalBlock6', 'terminalBlock12']) {
    const svg = symbol(component(type, 0, 0, [])),
      [, x, width] = svg.match(/<rect x="(-?[\d.]+)" y="-28" width="([\d.]+)"/).map(Number),
      last = catalog[type].terminals[catalog[type].poles - 1][0];
    // 11 px digits are at most 7 px wide
    assert.ok(last + 8 + 7 * String(catalog[type].poles).length <= x + width, type);
  }
});
