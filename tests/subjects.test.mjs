import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  subjects,
  subjectOf,
  subjectGroups,
  inSubject,
  pageGroup,
  adoptHouseWiring,
} from '../dist/subjects.js';
import { catalog, categoryOrder, listedCatalog } from '../dist/catalog.js';
import { examples, example } from '../dist/examples.js';

const page = (name) => readFileSync(new URL('../dist/' + name, import.meta.url), 'utf8');
const nav = (html) =>
  [
    ...html
      .match(/<nav class="mode-switch"[\s\S]*?<\/nav>/)[0]
      .matchAll(/<a href="([^"]+)"([^>]*)>([^<]+)</g),
  ].map(([, href, attrs, text]) => ({ href, text, current: attrs.includes('aria-current') }));

test('every page shows the same subject tabs, with its own tab marked current', () => {
  const tabs = ['Fundamentals Electrical', 'Motor Control', 'Pneumatics', 'Hydraulics'];
  for (const [file, current] of [
    ['fundamentals.html', 'Fundamentals Electrical'],
    ['index.html', 'Motor Control'],
    ['pneumatics.html', 'Pneumatics'],
    ['hydraulics.html', 'Hydraulics'],
  ]) {
    const links = nav(page(file));
    assert.deepEqual(
      links.map((l) => l.text),
      tabs,
      file,
    );
    assert.deepEqual(
      links.filter((l) => l.current).map((l) => l.text),
      [current],
      file,
    );
  }
});

test('the fundamentals page is the electrical page apart from its title, subject and current tab', () => {
  const strip = (html) =>
    html
      .replace(/<title>.*<\/title>/, '')
      .replace(/<body data-subject="\w+">/, '')
      .replace(/<nav class="mode-switch"[\s\S]*?<\/nav>/, '');
  assert.match(page('index.html'), /<body data-subject="motor">/);
  assert.match(page('fundamentals.html'), /<body data-subject="fundamentals">/);
  assert.equal(strip(page('fundamentals.html')), strip(page('index.html')));
});

test('each subject keeps its own autosave and starts from one of its own examples', () => {
  assert.notEqual(subjects.fundamentals.storageKey, subjects.motor.storageKey);
  // Motor Control keeps the original key so existing autosaves still open there.
  assert.equal(subjects.motor.storageKey, 'relaylab.current');
  for (const s of Object.values(subjects)) {
    assert.ok(s.examples(s.startExample));
    assert.ok(example(s.startExample).components.length > 0);
  }
  assert.equal(subjectOf(undefined), subjects.motor);
});

test('every example and every listed device is reachable from at least one subject', () => {
  for (const [key] of examples)
    assert.ok(
      Object.values(subjects).some((s) => s.examples(key)),
      key,
    );
  for (const d of listedCatalog())
    assert.ok(
      Object.values(subjects).some((s) => inSubject(s, subjectGroups(s, categoryOrder), d)),
      d.type,
    );
});

test('fundamentals splits house wiring into small categories; motor control has no house wiring', () => {
  const f = subjects.fundamentals;
  const fg = subjectGroups(f, categoryOrder);
  const m = subjectGroups(subjects.motor, categoryOrder);
  assert.ok(!fg.includes('Building Wiring') && !m.includes('Building Wiring'));
  for (const g of ['Contactors', 'Coils, Relays & Timers', 'Motors', 'Motor Protection'])
    assert.ok(!fg.includes(g) && m.includes(g), g);
  for (const d of listedCatalog().filter((d) => d.group === 'Building Wiring'))
    assert.ok(fg.includes(pageGroup(f, d)), d.type);
  for (const [type, g] of Object.entries(f.regroup))
    assert.ok(catalog[type]?.listed && fg.includes(g), type);
  for (const g of fg)
    assert.ok(
      listedCatalog().some((d) => pageGroup(f, d) === g),
      g,
    );
  assert.equal(pageGroup(subjects.motor, catalog.socketOutlet), 'Building Wiring');
});

test("each page's examples use only devices from that page's library", () => {
  for (const s of Object.values(subjects)) {
    const groups = subjectGroups(s, categoryOrder);
    for (const [key] of examples.filter(([k]) => s.examples(k)))
      for (const c of example(key).components)
        if (catalog[c.type]?.listed)
          assert.ok(inSubject(s, groups, catalog[c.type]), `${s.title}: ${key} uses ${c.type}`);
  }
});

const memoryStorage = (init = {}) => {
  const m = new Map(Object.entries(init));
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, v) };
};

test('fundamentals takes a one-time copy of an old house-wiring autosave, not a motor circuit', () => {
  const house = JSON.stringify(example('homeTwoWay'));
  const motor = JSON.stringify(example('hold'));
  const s1 = memoryStorage({ 'relaylab.current': house });
  assert.equal(adoptHouseWiring(subjects.fundamentals, s1, catalog), true);
  assert.equal(s1.getItem(subjects.fundamentals.storageKey), house);
  assert.equal(s1.getItem('relaylab.current'), house);
  // Never overwrites existing fundamentals work, never runs on Motor Control.
  assert.equal(adoptHouseWiring(subjects.fundamentals, s1, catalog), false);
  assert.equal(
    adoptHouseWiring(subjects.motor, memoryStorage({ 'relaylab.current': house }), catalog),
    false,
  );
  const s2 = memoryStorage({ 'relaylab.current': motor });
  assert.equal(adoptHouseWiring(subjects.fundamentals, s2, catalog), false);
  assert.equal(s2.getItem(subjects.fundamentals.storageKey), null);
  assert.equal(
    adoptHouseWiring(subjects.fundamentals, memoryStorage({ 'relaylab.current': '{bad' }), catalog),
    false,
  );
});

test('the Hydraulics tab is marked as in development and its page says so', () => {
  for (const f of ['index.html', 'fundamentals.html', 'pneumatics.html', 'hydraulics.html'])
    assert.match(page(f), /class="dev-tab" title="อยู่ระหว่างพัฒนา"/, f);
  assert.match(page('hydraulics.html'), /อยู่ระหว่างพัฒนา/);
});
