import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  LIBRARY,
  GROUPS,
  TYPES,
  FIELDS,
  createPart,
  withProperty,
  emptyDoc,
  validateDoc,
  saveDraft,
  STORE,
  portPoint,
  portEnabled,
} from '../dist/hydraulic-model.js';
import { symbol, targets } from '../dist/hydraulic-symbols.js';

const ports = {
  powerUnit: 'PT',
  pump: 'PT',
  electricMotor: '',
  tank: 'T',
  gauge: 'P',
  filter: 'AB',
  valve22: 'PA',
  valve32: 'PTA',
  valve42: 'PTAB',
  valve43: 'PTAB',
  check: 'AB',
  pilotCheck: 'ABX',
  throttle: 'AB',
  oneWay: 'AB',
  flowControl: 'AB',
  relief: 'PT',
  reducing: 'PAY',
  sequence: 'PAY',
  single: 'A',
  double: 'AB',
  motor: 'AB',
  accumulator: 'P',
  junction: 'ABP',
  text: '',
};
const active = (c) =>
  TYPES[c.type].ports
    .filter((_, i) => portEnabled(c, i))
    .map((p) => p[2])
    .join('');
const make = (type) => createPart(type, 'c1', 100, 200);
test('the six hydraulic groups contain all 24 parts with descriptions and the expected ports', () => {
  const library = LIBRARY();
  assert.deepEqual([...new Set(library.map((e) => e.group))], GROUPS);
  assert.deepEqual(
    library.map((e) => e.type),
    Object.keys(ports),
  );
  const doc = emptyDoc();
  for (const { type, hint } of library) {
    const c = createPart(type, 'c' + doc.components.length, 0, 0, doc.components);
    assert.match(hint, /[ก-๙]/);
    assert.equal(active(c), ports[type], type);
    assert.doesNotMatch(symbol(c), /undefined|NaN/);
    doc.components.push(c);
  }
  assert.deepEqual(validateDoc(JSON.parse(JSON.stringify(doc))), doc);
});
test('default tags count by function and labels remain editable free text', () => {
  for (const [type, label] of Object.entries({
    single: '1A1',
    valve43: '1V1',
    pump: '0P1',
    powerUnit: '0Z1',
    relief: '0V1',
  }))
    assert.equal(make(type).label, label);
  assert.equal(createPart('double', 'c2', 0, 0, [make('single')]).label, '1A2');
  const c = make('text');
  c.label = 'ถัง <A> & B';
  assert.match(symbol(c), /ถัง &lt;A&gt; &amp; B/);
  assert.equal(validateDoc({ ...emptyDoc(), components: [c] }).components[0].label, c.label);
});
test('4/3 centre paths differ and connect the specified ports', () => {
  const c = make('valve43');
  const modes = ['closed', 'tandem', 'float', 'open'];
  const drawings = modes.map((centre) => symbol({ ...c, centre }));
  assert.equal(new Set(drawings).size, 4);
  assert.doesNotMatch(drawings[0], /M-20 -40V0H20|M-20 40V0H20/);
  assert.match(drawings[1], /M-20 40V0H20/);
  assert.match(drawings[2], /M-20 -40V0H20V-40/);
  assert.doesNotMatch(drawings[2], /M-20 40V0"/);
  assert.match(drawings[3], /M-20 40V0"/);
});
test('each directional valve draws each side independently and only exposes selected pilots', () => {
  for (const type of ['valve22', 'valve32', 'valve42', 'valve43']) {
    const c = make(type);
    for (const side of ['leftAct', 'rightAct']) {
      const values = FIELDS[type][side].values;
      assert.equal(new Set(values.map((v) => symbol({ ...c, [side]: v }))).size, values.length);
      assert.equal(
        active({ ...c, [side]: 'Hydraulic pilot' }),
        ports[type] + (side === 'leftAct' ? 'X' : 'Y'),
      );
    }
    assert.equal(
      active({ ...c, leftAct: 'Hydraulic pilot', rightAct: 'Hydraulic pilot' }),
      ports[type] + 'XY',
    );
  }
});
test('each directional valve can draw a solenoid and an outer spring on either side', () => {
  for (const type of ['valve22', 'valve32', 'valve42', 'valve43']) {
    for (const side of ['left', 'right']) {
      assert.ok(!FIELDS[type][side + 'Act'].values.includes('Spring'));
      const c = withProperty(make(type), side + 'Act', 'Solenoid');
      const without = symbol(withProperty(c, side + 'Spring', false));
      const both = symbol(withProperty(c, side + 'Spring', true));
      assert.match(without, /M0 13L28 -13/);
      assert.doesNotMatch(without, /translate\(28 0\)/);
      assert.match(both, /M0 13L28 -13/);
      assert.match(both, /translate\(28 0\)"><path d="M0 0H4L7 -8/);
      assert.ok(both.includes('>' + c[side + 'Coil'] + '</text>'));
    }
  }
});
test('either 4/3 spring checkbox sets both springs, while two-position springs are independent', () => {
  for (const field of ['leftSpring', 'rightSpring']) {
    let c = make('valve43');
    for (const checked of [false, true]) {
      c = withProperty(c, field, checked);
      assert.deepEqual([c.leftSpring, c.rightSpring], [checked, checked]);
    }
  }
  const v = withProperty(make('valve42'), 'rightSpring', false);
  assert.equal(withProperty(v, 'leftSpring', true).rightSpring, false);
  assert.throws(() => validateDoc({ ...emptyDoc(), components: [{ ...v, leftSpring: 'false' }] }));
});
test('legacy Spring actuators migrate without replacing the opposite control or adding unrequested springs', () => {
  for (const [type, leftAct, rightAct, expected] of [
    ['valve22', 'Spring', 'Pushbutton', ['None', true, 'Pushbutton', false]],
    ['valve32', 'Lever', 'Spring', ['Lever', false, 'None', true]],
    ['valve43', 'Solenoid', 'Spring', ['Solenoid', true, 'None', true]],
    ['valve43', 'Lever', 'Detent', ['Lever', false, 'Detent', false]],
  ]) {
    const legacy = { ...make(type), leftAct, rightAct };
    for (const name of ['leftSpring', 'rightSpring', 'leftCoil', 'rightCoil']) delete legacy[name];
    const doc = validateDoc({ ...emptyDoc(), components: [legacy] });
    const [v] = doc.components;
    assert.deepEqual([v.leftAct, v.leftSpring, v.rightAct, v.rightSpring], expected);
    assert.deepEqual(validateDoc(JSON.parse(JSON.stringify(doc))), doc);
  }
});
test('Double-acting cylinder opens intact with a tandem centre and two spring-return solenoids', () => {
  const file = new URL(
    '../docs/hydraulics-h1/double-acting-cylinder.hydraulic.json',
    import.meta.url,
  );
  const raw = readFileSync(file, 'utf8');
  const d = validateDoc(JSON.parse(raw));
  assert.deepEqual(d, JSON.parse(raw));
  const v = d.components.find((c) => c.type === 'valve43');
  assert.equal(v.centre, 'tandem');
  assert.deepEqual([v.leftAct, v.leftCoil, v.leftSpring], ['Solenoid', 'Y1', true]);
  assert.deepEqual([v.rightAct, v.rightCoil, v.rightSpring], ['Solenoid', 'Y2', true]);
  assert.equal((symbol(v).match(/translate\(28 0\)/g) || []).length, 2);
  assert.equal(d.wires.length, 4);
});
test('motor direction and check spring change the symbol', () => {
  for (const [type, option] of [
    ['motor', { direction: 'Two directions' }],
    ['check', { spring: 'With' }],
  ]) {
    const c = make(type);
    assert.notEqual(symbol(c), symbol({ ...c, ...option }));
  }
});
test('rotated parts and pipe bends round-trip, invalid and disconnected pilot references fail', () => {
  const c = make('valve43');
  c.leftAct = 'Hydraulic pilot';
  c.rotation = 90;
  assert.deepEqual(portPoint(c, 4), { x: 100, y: 40 });
  const doc = {
    ...emptyDoc(),
    components: [c, createPart('pump', 'c2', 200, 300)],
    wires: [{ id: 'w1', a: ['c1', 4], b: ['c2', 0], points: [{ x: 100, y: 240 }] }],
  };
  assert.deepEqual(validateDoc(JSON.parse(JSON.stringify(doc))), doc);
  c.leftAct = 'Spring';
  assert.throws(() => validateDoc(doc));
  doc.wires[0].a[1] = 99;
  assert.throws(() => validateDoc(doc));
  assert.throws(() => validateDoc({ ...emptyDoc(), format: 'relaylab.pneumatic' }));
});
test('hydraulic and pneumatic autosaves use independent keys', () => {
  const source = readFileSync(new URL('../dist/pneumatic-app.js', import.meta.url), 'utf8');
  const pneumatic = source.match(/STORE = '([^']+)'/)[1];
  const storage = new Map([[pneumatic, 'air draft']]);
  saveDraft({ setItem: (k, v) => storage.set(k, v) }, emptyDoc());
  assert.equal(storage.get(pneumatic), 'air draft');
  storage.set(pneumatic, 'new air draft');
  assert.deepEqual(JSON.parse(storage.get(STORE)), emptyDoc());
});
test('symbol audit: letters clear their connection stubs, labels stay outside the drawing and targets scale', () => {
  for (const { type } of LIBRARY()) {
    const c = make(type);
    if (type.startsWith('valve')) c.leftAct = c.rightAct = 'Hydraulic pilot';
    c.label = 'Custom label';
    for (const rotation of [0, 90, 180, 270]) {
      c.rotation = rotation;
      const svg = symbol(c);
      if (type !== 'text') assert.ok(!svg.includes(c.label));
      const letters = [
        ...svg.matchAll(
          /translate\((-?\d+) (-?\d+)\)"><g transform="rotate\((-?\d+)\)"><text [^>]*>([PTABXY])<\/text>/g,
        ),
      ];
      assert.equal(letters.map((m) => m[4]).join(''), active(c), type);
      for (const [, x, y, r, name] of letters) {
        const [px, py] = TYPES[type].ports.find((p) => p[2] === name);
        const horizontal = py === 0 || name === 'Y';
        if (type.startsWith('valve') && horizontal) assert.equal(Number(x), px);
        assert.ok(Math.abs(horizontal ? py - y : px - x) >= 12, type + ' ' + name);
        assert.equal(Number(r) + rotation, 0);
      }
      assert.equal((targets(c, 0.5).match(/r="44"/g) || []).length, active(c).length);
    }
  }
});
