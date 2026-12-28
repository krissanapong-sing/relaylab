// Findings of the lecturer review of Fundamentals Electrical (PR #66).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { catalog, component } from '../dist/catalog.js';
import { step, initialRuntime, validateDocument } from '../dist/engine.js';
import { symbol } from '../dist/symbols.js';
import { guideBody } from '../dist/device-guides.js';
import { moreNote } from '../dist/how-it-works-more.js';

// parts: { name: type }, links: 'name.pin-name.pin'
function run(parts, links, manual = {}, extra = {}) {
  const c = {},
    components = [];
  for (const [name, type] of Object.entries(parts)) {
    c[name] = component(type, 200 * components.length, 0, components);
    Object.assign(c[name], extra[name]);
    components.push(c[name]);
  }
  const end = (s) => c[s.split('.')[0]].id + ':' + s.split('.')[1];
  const wires = links.map((l, i) => {
    const [a, b] = l.split('-');
    return { id: 'w' + i, from: end(a), to: end(b), points: [] };
  });
  const r = initialRuntime();
  for (const [k, v] of Object.entries(manual)) r.manual[c[k].id] = v;
  const rt = step(
    validateDocument({ format: 'relaylab', version: 1, name: 't', components, wires }),
    r,
  );
  return {
    on: (n) => !!rt.powered[c[n].id],
    frame: (n) => rt.frames[c[n].id],
    text: (n) => rt.buildingStates[c[n].id] || rt.motorStates[c[n].id],
    faults: rt.faults.map((f) => f.message).join(' | '),
    c,
  };
}

test('FE-01: a CT reads current only with a complete primary load and a meter in the S1–S2 loop', () => {
  const parts = {
      l: 'l1',
      n: 'neutral',
      ct: 'currentTransformer',
      a: 'panelAmmeter',
      h: 'incandescentLamp',
    },
    primary = ['l.0-ct.0', 'ct.1-h.0', 'h.1-n.0'],
    meter = ['ct.2-a.0', 'a.1-ct.3'];
  assert.ok(run(parts, [...primary, ...meter]).on('a'));
  assert.ok(run(parts, [...primary, 'ct.2-a.1', 'a.0-ct.3']).on('a'), 'reversed leads');
  const open = run(parts, [...meter, 'l.0-ct.0']);
  assert.ok(!open.on('a') && !open.on('ct'));
  assert.match(open.text('ct'), /ยังไม่มีกระแส/);
  assert.ok(!run(parts, [...primary, 'ct.2-ct.3', 'ct.2-a.0']).on('a'), 'one lead');
  assert.ok(!run(parts, [...primary, ...meter, 'ct.2-ct.3']).on('a'), 'bridged meter');
  assert.ok(
    !run(parts, ['l.0-ct.0', 'l.0-h.0', 'h.1-n.0', ...meter]).on('a'),
    'load beside the CT',
  );
  assert.ok(run(parts, ['l.0-h.0', 'h.1-ct.0', 'ct.1-n.0', ...meter]).on('a'), 'CT in the N line');
  assert.match(run(parts, primary).text('ct'), /อันตราย/);
  assert.match(run(parts, ['l.0-ct.0']).text('ct'), /ระวัง/);
});

test('FE-02: a load needs both ends in the same system as the transformer secondary', () => {
  const parts = {
      a: 'l1',
      b: 'l2',
      n: 'neutral',
      pe: 'earthRod',
      t: 'controlTransformer',
      h: 'incandescentLamp',
      v: 'panelVoltmeter',
    },
    primary = ['a.0-t.0', 'b.0-t.1'];
  assert.ok(run(parts, [...primary, 't.2-h.0', 't.3-h.1']).on('h'));
  for (const [x, y] of [
    ['t.2', 'n.0'],
    ['a.0', 't.3'],
    ['t.2', 'pe.0'],
  ]) {
    const r = run(parts, [...primary, `${x}-h.0`, `${y}-h.1`, `${x}-v.0`, `${y}-v.1`]);
    assert.ok(!r.on('h'), x + ' ' + y);
    assert.equal(r.faults, '');
    assert.match(r.text('v'), /คนละระบบไฟ/);
  }
  // Bonding X2 joins the systems.
  assert.ok(run(parts, [...primary, 't.3-n.0', 't.2-h.0', 'n.0-h.1']).on('h'));
  const earthed = run(parts, [...primary, 't.3-pe.0', 't.2-h.0', 't.3-h.1']);
  assert.ok(earthed.on('h'));
  assert.equal(earthed.faults, '');
});

test('FE-03: sources fed from other sources work whatever their order on the sheet', () => {
  const links = ['a.0-t.0', 'b.0-t.1', 't.2-p.0', 't.3-p.2', 'p.1-w.0', 'p.3-w.1'];
  for (const order of ['abtpw', 'wptba']) {
    const types = {
      a: 'l1',
      b: 'l2',
      t: 'controlTransformer',
      p: 'sim_powerSupply2',
      w: 'workLight',
    };
    assert.ok(run(Object.fromEntries([...order].map((k) => [k, types[k]])), links).on('w'), order);
  }
  assert.ok(
    run(
      { h: 'incandescentLamp', s: 'photoSwitch', t: 'controlTransformer', a: 'l1', b: 'l2' },
      ['a.0-t.0', 'b.0-t.1', 't.2-s.0', 't.3-s.1', 's.2-h.0', 't.3-h.1'],
      { s: 1 },
    ).on('h'),
  );
});

test('FE-04, FE-14: an open meter shows no reading, and both meters agree', () => {
  const parts = {
      l: 'l1',
      m: 'l2',
      n: 'neutral',
      pe: 'earthRod',
      v: 'panelVoltmeter',
      f: 'fluke101',
    },
    ac = { f: { instrumentMode: 'ac' } };
  const open = run(parts, ['l.0-v.0', 'l.0-f.0'], {}, ac);
  assert.equal(open.frame('v'), -1);
  assert.match(symbol(open.c.v, { frame: open.frame('v') }), /— V/);
  assert.match(open.text('f'), /^—/);
  for (const [a, b, volts] of [
    ['l', 'n', 230],
    ['l', 'pe', 230],
    ['l', 'm', 400],
    ['n', 'pe', 0],
    ['l', 'l', 0],
  ]) {
    const r = run(parts, [`${a}.0-v.0`, `${b}.0-v.1`, `${a}.0-f.0`, `${b}.0-f.1`], {}, ac);
    assert.equal(r.frame('v'), volts);
    assert.equal(parseFloat(r.text('f')), volts, a + '–' + b);
  }
});

test('FE-05, FE-06, FE-07: cards describe the contacts of the selected variant', () => {
  for (const [type, d] of Object.entries(catalog))
    for (const frame of d.reference?.nodes || []) {
      const tags = frame.nodes.map((n) => n.tag).join();
      assert.notEqual(tags, '11,12,13', type);
    }
  assert.match(guideBody('sim_rollerCON'), /11–14 \(NO\)/);
  assert.match(guideBody('sim_emergencyNO'), /เฉพาะหน้าสัมผัส NO 13–14/);
  assert.match(guideBody('sim_rcboBreaker4p'), /L1 L2 L3 และ N/);
  assert.doesNotMatch(guideBody('sim_rcboBreaker2p'), /รุ่นที่เลือก/);
  assert.match(moreNote({ type: 'rcd', poles: 4 }), /i\(L1\)/);
  assert.doesNotMatch(moreNote({ type: 'rcd', poles: 2 }), /i\(L1\)/);
});

test('FE-10: a phase on any terminal marked PE is reported', () => {
  let checked = 0;
  for (const [type, d] of Object.entries(catalog)) {
    const names = d.nodeLabels || d.reference?.nodes[0]?.nodes.map((n) => n.tag) || [];
    names.forEach((name, i) => {
      if (!/^PE/.test(name || '') || type === 'sim_sourcePE' || type === 'earthRod') return;
      checked++;
      assert.match(run({ l: 'l1', x: type }, [`l.0-x.${i}`]).faults, /อันตราย/, type + ' ' + name);
    });
  }
  assert.ok(checked > 30, String(checked));
});

test('FE-11: an SPD or socket with a wrong PE connection never reports ready', () => {
  const parts = { l: 'l1', n: 'neutral', pe: 'earthRod', f: 'surgeProtector', x: 'socketOutlet' };
  const good = run(parts, ['l.0-f.0', 'n.0-f.1', 'pe.0-f.2', 'l.0-x.0', 'n.0-x.1', 'pe.0-x.2']);
  assert.ok(good.on('f'));
  assert.match(good.text('x'), /ต่อครบ/);
  for (const p of ['f', 'x']) {
    const jumper = run(parts, [`l.0-${p}.0`, `n.0-${p}.1`, `pe.0-${p}.2`, `${p}.1-${p}.2`]);
    assert.match(jumper.text(p), /ต่อผิด/);
    assert.match(jumper.faults, /ห้ามเชื่อม N–PE/);
    assert.match(run(parts, [`l.0-${p}.0`, `n.0-${p}.1`, `l.0-${p}.2`]).text(p), /อันตราย/);
  }
  assert.ok(!run(parts, ['l.0-f.0', 'n.0-f.1', 'pe.0-f.2', 'f.1-f.2']).on('f'));
});
