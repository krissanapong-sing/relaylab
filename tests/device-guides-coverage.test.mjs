import { test } from 'node:test';
import assert from 'node:assert/strict';
import { listedCatalog } from '../dist/catalog.js';
import { guideKey, guideKeys, guideSources, guideCard } from '../dist/device-guides.js';

test('every listed device except text has a guide card with references', () => {
  const keys = new Set(guideKeys());
  for (const d of listedCatalog()) {
    if (d.type === 'sim_text') continue;
    const k = guideKey(d.type);
    assert.ok(k && keys.has(k), d.type + ' → ' + k);
    assert.ok(guideSources(k).length > 0, k + ' sources');
    assert.ok(guideCard(d.type).includes('guide-card'), d.type);
  }
});

test('confusable devices get their own cards', () => {
  const pairs = [
    ['sim_sourceL1', 'sim_sourceN'],
    ['sim_sourceN', 'sim_sourcePE'],
    ['sim_sourcePlus', 'sim_sourceNegative'],
    ['sim_coil', 'sim_contactNO'],
    ['sim_contactor3p', 'sim_contactNO'],
    ['sim_coilDelayOn', 'sim_contactNODelayOn'],
    ['sim_breaker1p', 'sim_rcboBreaker2p'],
    ['sim_buttonNC', 'sim_emergencyNC'],
    ['sim_motor3ph', 'sim_motorDhalander'],
    ['socketOutlet', 'neutralBar'],
  ];
  for (const [a, b] of pairs) assert.notEqual(guideKey(a), guideKey(b), a + ' vs ' + b);
});
