import { test } from 'node:test';
import assert from 'node:assert/strict';
import { GUIDES, partGuide } from '../dist/pneumatic-guides.js';
import { TYPES } from '../dist/pneumatic-model.js';
import { clean, handInName, titleBlock } from '../dist/student-name.js';

test('Every newer Pneumatics part has a card with reliable sources, and no card names an unknown part', () => {
  const covered = new Set(Object.values(GUIDES).flatMap((g) => g.types));
  for (const [type, t] of Object.entries(TYPES)) if (t.device) assert.ok(covered.has(type), type);
  for (const type of covered) assert.ok(TYPES[type], type);
  for (const [name, g] of Object.entries(GUIDES)) {
    assert.ok(g.what && g.sources.length && g.mistakes?.length, name);
    for (const s of g.sources) assert.match(s?.[1] || '', /^https:\/\//, name);
    assert.match(partGuide(g.types[0]), /แหล่งอ้างอิง/);
  }
  assert.equal(partGuide('double'), '');
});

test('The hand-in strip names the student, is never narrower than its text and escapes markup', () => {
  const who = clean({ name: '  สมชาย  <b>ใจดี</b> ', id: '6601', group: '' });
  assert.equal(who.name, 'สมชาย <b>ใจดี</b>');
  const measure = (text, k) => text.length * 0.6 * k,
    { svg, box } = titleBlock(
      { x: 100, y: 50, w: 120, h: 200 },
      { title: 'งานที่ 1', subject: 'Pneumatics', who, now: new Date(2026, 11, 29, 9, 5) },
      measure,
    );
  assert.match(svg, /สมชาย &lt;b&gt;ใจดี&lt;\/b&gt; · รหัส 6601/);
  assert.doesNotMatch(svg, /<b>/);
  assert.ok(box.w >= 320 && box.y < 50 && Math.abs(box.y + box.h - 250) < 1e-6);
  assert.ok(box.x <= 100 && box.x + box.w >= 220);
  assert.equal(handInName('งาน: 1', who, '.png'), '6601 สมชาย b ใจดี b งาน 1.png');
  assert.equal(handInName('งาน 1', clean(), '.png'), 'งาน 1.png');
});
