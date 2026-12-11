import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';

// All four subject pages use one typeface (Inter, with IBM Plex Sans Thai for Thai) so names
// such as KM1 and S1.3 look the same on every page.
test('no page or symbol uses a typeface other than Inter / IBM Plex Sans Thai', () => {
  const dir = new URL('../dist/', import.meta.url);
  const bad = [];
  for (const f of readdirSync(dir).filter((f) => /\.(js|css|html)$/.test(f))) {
    const text = readFileSync(new URL(f, dir), 'utf8');
    for (const name of ['Tahoma', 'system-ui', 'Arial', 'Helvetica', 'Segoe', 'Roboto'])
      if (text.includes(name)) bad.push(`${f}: ${name}`);
  }
  assert.deepEqual(bad, []);
});
