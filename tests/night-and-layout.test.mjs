// Survey of the four subjects on phones, iPad and PC (29 Dec 2026).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (name) => readFileSync(new URL('../dist/' + name, import.meta.url), 'utf8');

test('night mode: every dark ink used by the fluid symbols and pages has a light pair', () => {
  const luminance = (hex) => {
    const n = hex.length === 4 ? [...hex.slice(1)].map((c) => c + c) : hex.slice(1).match(/../g);
    return n
      .map((v) => parseInt(v, 16) / 255)
      .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
      .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
  };
  const night = read('pneumatics.css');
  for (const file of ['pneumatic-symbols.js', 'pneumatic-app.js'])
    for (const [, colour] of read(file).matchAll(/fill="(#[0-9a-f]{3,6})"/g))
      if (luminance(colour) < 0.13)
        assert.ok(night.includes(`[fill='${colour}']`), file + ' ' + colour);
});

test('night mode: the part picture in Properties keeps its light card', () => {
  const css = read('dark.css');
  assert.match(css, /\.inspector-hero svg \{\s*background: #e9eeec !important/);
  assert.doesNotMatch(css, /:is\([^)]*\.inspector-hero svg/);
});

test('port list in Properties uses the same port names as the drawing', () => {
  assert.match(
    read('pneumatic-app.js'),
    /<label><b>\$\{esc\(portLabel\(c, i\)\)\}<\/b><select data-plug/,
  );
});
