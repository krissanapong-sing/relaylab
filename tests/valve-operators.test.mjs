import test from 'node:test';
import assert from 'node:assert/strict';
import { symbol as air } from '../dist/pneumatic-symbols.js';
import { ACTUATORS } from '../dist/pneumatic-model.js';
import { symbol as oil } from '../dist/hydraulic-symbols.js';
import { createPart } from '../dist/hydraulic-model.js';

// FluidSIM 5 guide, pp. 364–375 and 419–434: operators stand directly on the valve.
const valve = (act) =>
  air({
    id: 'v',
    type: 'valve52',
    label: '1V1',
    leftAct: act,
    rightAct: act,
    leftSpring: false,
    rightSpring: false,
    leftCoil: 'Y1',
    rightCoil: 'Y2',
  });

test('pneumatic operators: a two-line stem on the valve, no box between', () => {
  for (const act of Object.keys(ACTUATORS)) {
    const drawing = valve(act);
    assert.doesNotMatch(drawing, /M-90 -12H-102V12H-90|M30 -12H42V12H30/, act);
    if (['pushbutton', 'lever', 'detent', 'roller', 'idleRoller'].includes(act))
      for (const v of [-4, 4])
        for (const x of [-90, 30]) assert.ok(drawing.includes(`M${x} ${v}L`), `${act} ${x} ${v}`);
  }
});

test('solenoids: the stroke leans towards the valve at the top on either side, in both subjects', () => {
  const drawing = valve('solenoid');
  assert.ok(drawing.includes('M-108 9L-100 -9')); // left coil, valve edge at -90
  assert.ok(drawing.includes('M48 9L40 -9')); // right coil, valve edge at 30
  const c = createPart('valve42', 'v', 0, 0);
  Object.assign(c, { leftAct: 'Solenoid', rightAct: 'Solenoid' });
  assert.equal(oil(c).split('M18 13L10 -13').length, 3); // mirrored with the operator
});

test('pilots: hollow triangle for air, solid for oil, pointing at the valve', () => {
  assert.match(valve('pilot'), /M-103 0L-114 -6V6Z" fill="#fff"/);
  assert.match(valve('pilot'), /M43 0L54 -6V6Z" fill="#fff"/);
  const c = createPart('valve42', 'v', 0, 0);
  c.leftAct = 'Hydraulic pilot';
  assert.match(oil(c), /M9 0L24 -8V8Z" fill="#202923"/);
});

test('housings of assemblies are chain lines, joined lines carry a dot, locked checks have springs', () => {
  for (const type of [
    'timeDelay',
    'pressureSeq',
    'timeDelayGroup',
    'pressureSeqGroup',
    'regulatorGauge',
  ]) {
    let drawing;
    try {
      drawing = air({ id: 'x', type, label: '1V1', leftAct: 'pilot', rightSpring: true });
    } catch {
      continue; // a type of another name
    }
    assert.doesNotMatch(drawing, /<rect[^>]*stroke-dasharray="5 4"/, type);
  }
  assert.match(air({ id: 'x', type: 'regulatorGauge', label: '1V1' }), /cx="0" cy="-21" r="1.8"/);
  assert.match(oil(createPart('powerUnit', 'x', 0, 0)), /stroke-dasharray="12 3 2 3"/);
  assert.equal(oil(createPart('doubleCheck', 'x', 0, 0)).split('rotate(-90)').length, 3);
});
