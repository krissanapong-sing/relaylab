import { test } from 'node:test';
import assert from 'node:assert/strict';
import { conductorClass, conductorCSS, conductorPath } from '../dist/wire-colors.js';
import { initialRuntime, step } from '../dist/engine.js';
import { catalog } from '../dist/catalog.js';
test('conductor colors apply only in simulation and ambiguous nets have no normal color', () => {
  for (const p of ['L1', 'L2', 'L3', 'N', 'PE']) {
    assert.equal(conductorClass([p], true), 'conductor-' + p);
    assert.equal(conductorClass([p], false), '');
  }
  assert.equal(conductorClass(['G'], true), 'conductor-PE');
  for (const ps of [[], ['L1', 'N'], ['PE', 'L1'], ['DC+', 'DC-']])
    assert.equal(conductorClass(ps, true), '');
});
test('each real catalog source propagates its color through wires', () => {
  for (const name of ['l1', 'l2', 'l3', 'n', 'pe', 'plus', 'negative']) {
    const source = Object.values(catalog).find(
      (d) =>
        d.reference?.info.type === 'source' &&
        d.reference.nodes[0]?.nodes.length === 1 &&
        d.reference.nodes[0].nodes[0].value?.toLowerCase() === name,
    );
    assert.ok(source, name);
    const doc = {
      components: [
        { id: 's', type: source.type },
        { id: 'j', type: 'wireJunction' },
      ],
      wires: [{ id: 'w', from: 's:0', to: 'j:0' }],
    };
    const rt = step(doc, initialRuntime(), 0),
      expected =
        name === 'plus'
          ? 'dc-positive'
          : name === 'negative'
            ? 'dc-negative'
            : name === 'n'
              ? 'N'
              : ['pe', 'gnd'].includes(name)
                ? 'PE'
                : name.toUpperCase();
    assert.equal(conductorClass(rt.potentials['j:0'], true), 'conductor-' + expected);
  }
});
test('PE uses a separate yellow overlay and colors are shared with export', () => {
  assert.match(conductorPath('M0 0L20 0'), /class="pe-stripe"/);
  for (const color of ['#955332', '#202124', '#80858b', '#259cde', '#16843d', '#ffe34b'])
    assert.ok(conductorCSS.includes(color));
  assert.match(conductorCSS, /stroke-dasharray:7 7/);
});
