import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isCode, keepCode, newCode } from '../dist/circuit-code.js';
import { titleBlock } from '../dist/student-name.js';
import { validateDocument } from '../dist/engine.js';
import * as pneumatic from '../dist/pneumatic-model.js';
import * as hydraulic from '../dist/hydraulic-model.js';

test('A circuit gets one code with its first part and keeps it; an empty sheet has none', () => {
  const doc = { components: [] };
  assert.equal(keepCode(doc), undefined);
  doc.components.push({});
  const code = keepCode(doc);
  assert.ok(isCode(code), code);
  doc.components.push({}, {});
  assert.equal(keepCode(doc), code);
  doc.components = [];
  keepCode(doc);
  assert.ok(!('code' in doc));
  assert.equal(new Set(Array.from({ length: 500 }, () => newCode())).size, 500);
});

test('The code survives saving and opening in every editor; anything else in its place is dropped', () => {
  const electric = { format: 'relaylab', version: 1, name: 't', components: [], wires: [] };
  for (const [open, blank] of [
    [validateDocument, () => ({ ...electric })],
    [pneumatic.validateDoc, pneumatic.emptyDoc],
    [hydraulic.validateDoc, hydraulic.emptyDoc],
  ]) {
    assert.equal(open({ ...blank(), code: 'K7M-4QX' }).code, 'K7M-4QX');
    assert.ok(!('code' in open({ ...blank(), code: '<b>' })));
    assert.ok(!('code' in open(blank())));
  }
});

test('The picture shows the code, and nothing when there is none', () => {
  const b = { x: 0, y: 0, w: 400, h: 200 },
    size = (t, k) => t.length * k * 0.5,
    who = { name: 'A', id: '1', group: '' };
  assert.match(titleBlock(b, { subject: 'X', who, code: 'K7M-4QX' }, size).svg, /รหัสวงจร K7M-4QX/);
  assert.doesNotMatch(titleBlock(b, { subject: 'X', who }, size).svg, /รหัสวงจร|undefined/);
});
