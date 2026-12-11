import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { subjects, subjectOf, subjectGroups, inSubject } from '../dist/subjects.js';
import { categoryOrder, listedCatalog } from '../dist/catalog.js';
import { examples, example } from '../dist/examples.js';

const page = (name) => readFileSync(new URL('../dist/' + name, import.meta.url), 'utf8');
const nav = (html) =>
  [
    ...html
      .match(/<nav class="mode-switch"[\s\S]*?<\/nav>/)[0]
      .matchAll(/<a href="([^"]+)"([^>]*)>([^<]+)</g),
  ].map(([, href, attrs, text]) => ({ href, text, current: attrs.includes('aria-current') }));

test('every page shows the same subject tabs, with its own tab marked current', () => {
  const tabs = ['Fundamentals Electrical', 'Motor Control', 'Pneumatics'];
  for (const [file, current] of [
    ['fundamentals.html', 'Fundamentals Electrical'],
    ['index.html', 'Motor Control'],
    ['pneumatics.html', 'Pneumatics'],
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
  const groupsOf = Object.values(subjects).map((s) => subjectGroups(s, categoryOrder));
  for (const d of listedCatalog())
    assert.ok(
      groupsOf.some((g) => inSubject(g, d)),
      d.type,
    );
});

test('fundamentals has house wiring and no motor-control devices; motor control has no house wiring', () => {
  const f = subjectGroups(subjects.fundamentals, categoryOrder);
  const m = subjectGroups(subjects.motor, categoryOrder);
  assert.ok(f.includes('Building Wiring') && !m.includes('Building Wiring'));
  for (const g of ['Contactors', 'Coils, Relays & Timers', 'Motors', 'Motor Protection'])
    assert.ok(!f.includes(g) && m.includes(g), g);
  for (const g of f) assert.ok(categoryOrder.includes(g), g);
});
