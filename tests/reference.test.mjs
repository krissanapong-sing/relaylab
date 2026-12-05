import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  catalog,
  listedCatalog,
  referenceSymbols,
  component,
  upgradeDocument,
} from '../dist/catalog.js';
import { step, initialRuntime, validateDocument } from '../dist/engine.js';
import { symbol } from '../dist/symbols.js';
import { example } from '../dist/examples.js';
function build() {
  const d = { format: 'relaylab', version: 1, name: 'reference', components: [], wires: [] };
  return {
    d,
    add(name, tag) {
      const c = component('sim_' + name, 0, 0, d.components);
      if (tag) c.tag = tag;
      d.components.push(c);
      return c;
    },
    wire(a, i, b, j) {
      d.wires.push({
        id: crypto.randomUUID(),
        from: a.id + ':' + i,
        to: b.id + ':' + j,
        points: [],
      });
    },
  };
}
test('all 116 reference assets (115 + overload contact 95-96) are visible, with sensor variants in properties', () => {
  assert.equal(Object.keys(referenceSymbols).length, 115);
  assert.equal(
    new Set(
      listedCatalog()
        .filter((d) => d.reference)
        .map((d) => d.refName),
    ).size,
    115,
  );
  assert.equal(listedCatalog().filter((d) => d.reference).length, 116);
  assert.ok(
    !listedCatalog()
      .filter((d) => d.reference)
      .some((d) => d.refName.startsWith('icon')),
  );
});
test('every reference terminal position, order and number match its metadata', () => {
  for (const d of listedCatalog().filter((d) => d.reference)) {
    const nodes = d.reference.nodes[0]?.nodes || [];
    assert.equal(d.terminals.length, nodes.length + (d.group === 'Motors' ? 1 : 0), d.type);
    if (d.group === 'Motors') assert.equal(d.nodeLabels.at(-1), 'PE');
    nodes.forEach((n, i) => {
      assert.deepEqual(d.terminals[i], [(Number(n.dx) * 2) / 3, (Number(n.dy) * 2) / 3]);
      assert.equal(d.nodeLabels[i], n.tag);
    });
  }
});
test('renderer retains path geometry for every supported state and subtype', () => {
  let count = 0;
  for (const d of listedCatalog().filter((d) => d.reference)) {
    for (const group of d.reference.frames) {
      for (const frame of group.frames) {
        const html = symbol(
          { ...component(d.type, 0, 0), variant: Number(group.id) },
          { preview: true, frame: Number(frame.id) },
        );
        assert.ok(!html.includes('undefined'), d.type);
        for (const p of frame.paths) {
          const shape = d.reference.shapes[p.id];
          if (shape?.attrs.d) {
            assert.ok(html.includes(shape.attrs.d), `${d.type}/${group.id}/${frame.id}/${p.id}`);
            count++;
          }
        }
      }
    }
  }
  assert.ok(count > 0);
});
test('migrated starter circuit retains hold and stop behavior with native terminals', () => {
  const d = upgradeDocument(example('hold'));
  validateDocument(d);
  const start = d.components.find((c) => c.tag === 'S1'),
    stop = d.components.find((c) => c.tag === 'S0');
  let r = initialRuntime();
  r.manual[start.id] = true;
  r = step(d, r);
  assert.equal(r.tags.KM1, true);
  r.manual[start.id] = false;
  r = step(d, r);
  assert.equal(r.tags.KM1, true);
  r.manual[stop.id] = true;
  r = step(d, r);
  assert.equal(r.tags.KM1, false);
  assert.equal(r.faults.length, 0);
});
test('native NO, NC and every multipole NO/NC contact have correct rest/active behavior', () => {
  for (const name of [
    'switchNO',
    'switchNC',
    'buttonNO',
    'buttonNC',
    'contactor1p',
    'contactor2p',
    'contactor3p',
    'contactor4p',
    'contactorNC1p',
    'contactorNC2p',
    'contactorNC3p',
    'contactorNC4p',
  ])
    for (const active of [0, 1]) {
      const b = build(),
        p = b.add('sourcePlus'),
        n = b.add('sourceNegative'),
        s = b.add(name, 'K1'),
        h = b.add('lamp');
      b.wire(p, 0, s, 0);
      b.wire(s, 1, h, 0);
      b.wire(h, 1, n, 0);
      let r = initialRuntime();
      if (name.startsWith('contactor')) {
        const c = b.add('coil', 'K1');
        if (active) {
          b.wire(p, 0, c, 0);
          b.wire(c, 1, n, 0);
        }
      } else r.manual[s.id] = active;
      r = step(b.d, r);
      const nc = name.includes('NC');
      assert.equal(r.powered[h.id], nc ? !active : !!active, name + active);
      assert.equal(r.faults.length, 0);
    }
});
test('native changeover switch routes common to the matching labelled throw', () => {
  for (const active of [0, 1]) {
    const b = build(),
      p = b.add('sourcePlus'),
      n = b.add('sourceNegative'),
      s = b.add('switchCON'),
      h1 = b.add('lamp'),
      h2 = b.add('lamp');
    b.wire(p, 0, s, 0);
    b.wire(s, 1, h1, 0);
    b.wire(s, 2, h2, 0);
    b.wire(h1, 1, n, 0);
    b.wire(h2, 1, n, 0);
    const r = initialRuntime();
    r.manual[s.id] = active;
    const out = step(b.d, r);
    assert.equal(out.powered[h1.id], !active);
    assert.equal(out.powered[h2.id], !!active);
  }
});
test('native on/off delay coils operate on elapsed simulation time', () => {
  for (const name of ['coilDelayOn', 'coilDelayOff', 'coilDelayOnOff']) {
    const b = build(),
      p = b.add('sourcePlus'),
      n = b.add('sourceNegative'),
      s = b.add('switchNO'),
      c = b.add(name, 'KT1');
    b.wire(p, 0, s, 0);
    b.wire(s, 1, c, 0);
    b.wire(c, 1, n, 0);
    let r = initialRuntime();
    r.manual[s.id] = 1;
    r = step(b.d, r);
    assert.equal(r.tags.KT1, name === 'coilDelayOff');
    r = step(b.d, r, 3);
    assert.equal(r.tags.KT1, true);
    r.manual[s.id] = 0;
    r = step(b.d, r);
    assert.equal(r.tags.KT1, name !== 'coilDelayOn');
    r = step(b.d, r, 3);
    assert.equal(r.tags.KT1, false);
  }
});
test('native power supply produces DC only while its AC input is supplied', () => {
  const b = build(),
    l = b.add('sourceL1'),
    n = b.add('sourceN'),
    s = b.add('switchNO'),
    ps = b.add('powerSupply2'),
    h = b.add('lamp');
  b.wire(l, 0, s, 0);
  b.wire(s, 1, ps, 0);
  b.wire(n, 0, ps, 2);
  b.wire(ps, 1, h, 0);
  b.wire(ps, 3, h, 1);
  let r = step(b.d, initialRuntime());
  assert.equal(r.powered[h.id], false);
  r.manual[s.id] = 1;
  r = step(b.d, r);
  assert.equal(r.powered[h.id], true);
  assert.equal(r.faults.length, 0);
});
test('native star/delta motor recognizes labelled winding connections', () => {
  for (const delta of [false, true]) {
    const b = build(),
      src = b.add('sourceL1L2L3'),
      m = b.add('motorStarDelta');
    [0, 1, 2].forEach((i) => b.wire(src, i, m, i));
    if (delta)
      [
        [0, 3],
        [1, 4],
        [2, 5],
      ].forEach(([a, z]) => b.wire(m, a, m, z));
    else {
      b.wire(m, 3, m, 4);
      b.wire(m, 4, m, 5);
    }
    const r = step(b.d, initialRuntime());
    assert.equal(r.powered[m.id], true);
    assert.equal(r.frames[m.id], delta ? 3 : 1);
    assert.equal(r.faults.length, 0);
  }
});
test('native two-speed and Dahlander distinguish low and high terminal configurations', () => {
  for (const name of ['motorTwoSpeeds', 'motorDhalander'])
    for (const high of [false, true]) {
      const b = build(),
        src = b.add('sourceL1L2L3'),
        m = b.add(name);
      for (let i = 0; i < 3; i++) b.wire(src, i, m, i + (high ? 3 : 0));
      if (high && name === 'motorDhalander') {
        b.wire(m, 0, m, 1);
        b.wire(m, 1, m, 2);
      }
      const r = step(b.d, initialRuntime());
      assert.equal(r.powered[m.id], true, name);
      assert.equal(r.frames[m.id], high ? 3 : 1, name);
    }
});
test('native generator supports ON, OFF, and AUTO remote bridging', () => {
  for (const position of [0, 1, 2])
    for (const bridge of [false, true]) {
      const b = build(),
        g = b.add('generator3ph'),
        h = b.add('lamp');
      b.wire(g, 0, h, 0);
      b.wire(g, 3, h, 1);
      if (bridge) b.wire(g, 4, g, 5);
      const r = initialRuntime();
      r.manual[g.id] = position;
      const result = step(b.d, r);
      assert.equal(result.powered[h.id], position === 1 || (position === 0 && bridge));
    }
});

test('single phase AC motor checks winding supplies independently of case earth', () => {
  for (const [first, second, powered, fault] of [
    ['sourceL1', 'sourceN', true, false],
    ['sourceN', 'sourceL2', true, false],
    ['sourceL1', null, false, false],
    ['sourceL1', 'sourceL1', false, false],
    ['sourceN', 'sourcePE', false, true],
    ['sourcePE', 'sourceL1', false, true],
    ['sourcePlus', 'sourceNegative', false, true],
  ]) {
    const b = build(),
      motor = b.add('motor1ph'),
      earth = b.add('sourcePE');
    b.wire(earth, 0, motor, 2);
    [first, second].forEach((source, i) => {
      if (source) b.wire(b.add(source), 0, motor, i);
    });
    const result = step(b.d, initialRuntime());
    assert.equal(result.powered[motor.id], powered);
    assert.equal(result.frames[motor.id], Number(powered));
    assert.equal(result.faults.length > 0, fault);
    assert.ok(result.faults.every((f) => [motor.id + ':0', motor.id + ':1'].includes(f.node)));
  }
});
test('application loads switch on only with their specified supply and survive reopening', () => {
  const loads = listedCatalog().filter((d) => d.shape === 'applicationLoad' && d.supply !== '3~');
  assert.equal(loads.length, 12);
  for (const d of loads) {
    const b = build(),
      ac = d.supply === 'AC',
      load = component(d.type, 100, 100);
    b.d.components.push(load);
    const supply = b.add(ac ? 'sourceL1' : 'sourcePlus'),
      returnPath = b.add(ac ? 'sourceN' : 'sourceNegative');
    if (ac) b.wire(b.add('sourcePE'), 0, load, 2);
    b.wire(supply, 0, load, 0);
    assert.equal(step(b.d, initialRuntime()).powered[load.id], false);
    b.wire(returnPath, 0, load, 1);
    const reopened = upgradeDocument(validateDocument(JSON.parse(JSON.stringify(b.d))));
    assert.equal(step(reopened, initialRuntime()).powered[load.id], true, d.type);
    assert.ok(symbol(load, { on: true }).includes(d.activeText));
    b.d.wires.at(-1).from = b.add(ac ? 'sourcePE' : 'sourceN').id + ':0';
    assert.equal(step(b.d, initialRuntime()).powered[load.id], false, d.type);
  }
});
test('three-phase machinery checks all winding inputs, sequence and separate case earth', () => {
  const loads = listedCatalog().filter((d) => d.supply === '3~');
  assert.equal(loads.length, 6);
  for (const d of loads) {
    assert.deepEqual(d.nodeLabels, ['U', 'V', 'W', 'PE']);
    const b = build(),
      load = component(d.type, 200, 200);
    b.d.components.push(load);
    const source = b.add('sourceL1L2L3'),
      earth = b.add('sourcePE');
    b.wire(earth, 0, load, 3);
    for (const [order, frame] of [
      [[0, 1, 2], 1],
      [[1, 2, 0], 1],
      [[0, 2, 1], 2],
      [[0, 1, 1], 0],
      [[0, 1], 0],
    ]) {
      b.d.wires.splice(1);
      order.forEach((phase, i) => b.wire(source, phase, load, i));
      const reopened = upgradeDocument(validateDocument(JSON.parse(JSON.stringify(b.d))));
      const r = step(reopened, initialRuntime());
      assert.equal(r.frames[load.id], frame, d.type);
      assert.equal(r.powered[load.id], frame !== 0);
      if (frame === 2) assert.match(symbol(load, { on: true, frame }), /หมุนกลับทิศ/);
    }
    b.wire(earth, 0, load, 2);
    assert.equal(step(b.d, initialRuntime()).powered[load.id], false);
  }
});
