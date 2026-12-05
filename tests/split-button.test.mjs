import test from 'node:test';
import assert from 'node:assert/strict';
import { component } from '../dist/catalog.js';
import { validateDocument, step, initialRuntime } from '../dist/engine.js';
import { splitButton, buttonMembers, copySelection, placeDevice } from '../dist/split-button.js';

test('separating a rotated button preserves its four wired terminals and independent circuits', () => {
  const d = { format: 'relaylab', version: 1, name: 'S2', components: [], wires: [] };
  const add = (type, x, y) => {
    const c = component(type, x, y, d.components);
    d.components.push(c);
    return c;
  };
  const wire = (a, i, b, j) =>
    d.wires.push({ id: crypto.randomUUID(), from: a.id + ':' + i, to: b.id + ':' + j, points: [] });
  const s = add('sim_buttonNONC', 100, 100);
  s.rotation = 90;
  const lights = ['sim_lamp', 'sim_lamp'].map((t, i) => add(t, i * 200, 300));
  const sources = ['sim_sourceL1', 'sim_sourcePlus'].map((t, i) => add(t, i * 200, 0));
  const returns = ['sim_sourceN', 'sim_sourceNegative'].map((t, i) => add(t, i * 200, 500));
  for (let i = 0; i < 2; i++) {
    wire(sources[i], 0, s, 2 * i);
    wire(s, 2 * i + 1, lights[i], 0);
    wire(lights[i], 1, returns[i], 0);
  }
  const [nc, no] = splitButton(d, s);
  assert.deepEqual([nc.x, nc.y, no.x, no.y], [100, 80, 100, 120]);
  no.x += 400;
  const reopened = validateDocument(JSON.parse(JSON.stringify(d)));
  for (const half of [nc, no])
    for (const pressed of [false, true, false]) {
      const rt = initialRuntime();
      for (const p of buttonMembers(reopened, half)) rt.manual[p.id] = pressed;
      const r = step(reopened, rt);
      assert.deepEqual(r.faults, []);
      assert.deepEqual(
        lights.map((l) => r.powered[l.id]),
        [!pressed, pressed],
      );
    }
  const copies = copySelection(d, new Set([no.id]));
  assert.equal(copies.length, 2);
  assert.equal(copies[0].buttonPair, copies[1].buttonPair);
  assert.notEqual(copies[0].buttonPair, no.buttonPair);
  const independent = placeDevice(d, 'splitButtonPair', 20, 20);
  assert.equal(buttonMembers(d, independent).length, 2);
});
