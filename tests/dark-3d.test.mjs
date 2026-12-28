// Night mode turns the text light everywhere, so every light surface of the 3D window needs a
// dark pair (Dec 2026: the "How it works" table was light grey on white on a phone).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('every light surface of the 3D window has a night-mode colour', () => {
  const css = readFileSync(new URL('../dist/equipment-view.css', import.meta.url), 'utf8').replace(
      /\/\*[\s\S]*?\*\//g,
      '',
    ),
    rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => [m[1].trim(), m[2]]),
    night = rules
      .filter(([sel, body]) => sel.startsWith("html[data-theme='dark']") && /background/.test(body))
      .map(([sel]) => sel)
      .join(' ');
  for (const surface of [
    '#equipmentDialog',
    '.eq-head',
    '.bench-tools',
    '.bench-tools button',
    '.bench-guide',
    '#benchCompare',
    '.eq-state',
    "[data-state='running']",
    "[data-state='paused']",
    "[data-state='fault']",
  ])
    assert.ok(night.includes(surface), surface);
});
