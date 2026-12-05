import { test } from 'node:test';
import assert from 'node:assert/strict';
import { catalog, upgradeDocument, component } from '../dist/catalog.js';
import { example } from '../dist/examples.js';
import { initialRuntime, step } from '../dist/engine.js';
import { matchesCatalogSearch } from '../dist/catalog-search.js';
import { runtimeSummary } from '../dist/runtime-display.js';
test('Thai and English names find the intended devices without changing the catalog', () => {
  for (const [type, terms] of Object.entries({
    sim_lamp: ['หลอด', 'หลอดไฟ', 'light'],
    sim_switchNO: ['สวิตช์', 'switch'],
    sim_coil: ['คอยล์', 'รีเลย์'],
    sim_motor3ph: ['มอเตอร์', 'motor'],
    sim_breaker1p: ['เบรกเกอร์'],
    sim_battery: ['แบตเตอรี่'],
    sim_sourceN: ['นิวทรัล'],
    sim_fuse1p: ['ฟิวส์'],
  })) {
    for (const word of terms)
      assert.ok(matchesCatalogSearch(catalog[type], word), type + ' ' + word);
  }
  assert.equal(matchesCatalogSearch(catalog.sim_lamp, 'มอเตอร์'), false);
});
test('live switch status reports contact and terminal potentials without treating switch as an unpowered load', () => {
  const d = upgradeDocument(example('basic')),
    s = d.components.find((c) => c.type === 'sim_switchNO');
  let rt = step(d, initialRuntime());
  let info = runtimeSummary(s, catalog[s.type], rt);
  assert.equal(info.text, 'หน้าสัมผัสเปิด');
  assert.ok(info.terminals[0].potentials.includes('L1'));
  rt.manual[s.id] = 1;
  rt = step(d, rt);
  info = runtimeSummary(s, catalog[s.type], rt);
  assert.equal(info.text, 'หน้าสัมผัสปิด: 13–14');
  assert.ok(info.terminals[1].potentials.includes('L1'));
});
test('NC contacts describe actual closed paths at rest and loads describe powered state', () => {
  const c = component('sim_switchNC', 0, 0),
    rt = initialRuntime();
  rt.frames[c.id] = 0;
  assert.match(runtimeSummary(c, catalog[c.type], rt).text, /ปิด: 11–12/);
  rt.frames[c.id] = 1;
  assert.equal(runtimeSummary(c, catalog[c.type], rt).text, 'หน้าสัมผัสเปิด');
  const m = component('sim_lamp', 0, 0);
  rt.powered[m.id] = true;
  assert.match(runtimeSummary(m, catalog[m.type], rt).text, /มีไฟเลี้ยง/);
});
