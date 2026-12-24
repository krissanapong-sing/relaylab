import test from 'node:test';
import assert from 'node:assert/strict';
import { component } from '../dist/catalog.js';
import { initialRuntime, step } from '../dist/engine.js';
function circuit(type, sources) {
  const device = component(type, 0, 0);
  const components = [device],
    wires = [];
  function connect(source, pin) {
    const s = component(source, 0, 0);
    components.push(s);
    wires.push({ from: s.id + ':0', to: device.id + ':' + pin });
  }
  sources.forEach(([s, p]) => connect(s, p));
  const run = (rt = initialRuntime()) => step({ components, wires }, rt, 0);
  return { device, wires, run };
}
test('E3Z dark/light operation supplies a PNP output and counts a held obstruction once', () => {
  const { device, wires } = circuit('e3z', []);
  const p = component('positive', 0, 0),
    n = component('negative', 0, 0),
    counter = component('counter', 0, 0);
  const link = (a, i, b, j) => wires.push({ from: a.id + ':' + i, to: b.id + ':' + j });
  link(p, 0, device, 0);
  link(n, 0, device, 1);
  link(p, 0, device, 2);
  link(n, 0, device, 3);
  link(device, 4, counter, 0);
  link(n, 0, counter, 1);
  const doc = { components: [device, p, n, counter], wires };
  let rt = step(doc, initialRuntime());
  assert.equal(rt.powered[device.id], false);
  rt.manual[device.id] = true;
  rt = step(doc, rt);
  rt = step(doc, rt);
  assert.equal(rt.devices[counter.id].count, 1);
  device.instrumentMode = 'light';
  rt = step(doc, rt);
  assert.equal(rt.powered[device.id], false);
  rt.manual[device.id] = false;
  rt = step(doc, rt);
  assert.equal(rt.powered[device.id], true);
  wires.splice(2, 1);
  assert.equal(step(doc, rt).powered[device.id], false);
});
test('RM17 switches both independent poles and releases on loss or reversal', () => {
  const { device, wires, run } = circuit('rm17', [
    ['l1', 0],
    ['l2', 1],
    ['l3', 2],
    ['positive', 3],
    ['negative', 6],
  ]);
  let rt = run();
  const pin = (i) => rt.potentials[device.id + ':' + i];
  assert.deepEqual(pin(5), ['DC+']);
  assert.deepEqual(pin(8), ['DC-']);
  [wires[0].to, wires[1].to] = [wires[1].to, wires[0].to];
  rt = run(rt);
  assert.deepEqual(pin(4), ['DC+']);
  assert.deepEqual(pin(7), ['DC-']);
  // Data sheet: phase failure is detected for two or more phases cut, not for a single one.
  wires.shift();
  rt = run(rt);
  assert.equal(rt.powered[device.id], true);
  assert.match(rt.motorStates[device.id], /ขาด 1 เฟส/);
  wires.shift();
  rt = run(rt);
  assert.equal(rt.powered[device.id], false);
});
test('Fluke reads signed DC, line-line AC, line-neutral AC and floating pins', () => {
  for (const [red, black, mode, value] of [
    ['negative', 'positive', 'dc', '-24.0'],
    ['l1', 'l2', 'ac', '400.0'],
    ['l2', 'neutral', 'ac', '230.0'],
  ]) {
    const { device, wires, run } = circuit('fluke101', [
      [red, 0],
      [black, 1],
    ]);
    device.instrumentMode = mode;
    let rt = run();
    assert.deepEqual(rt.faults, []);
    assert.equal(rt.motorStates[device.id], value + ' V ' + mode.toUpperCase());
    wires.pop();
    rt = run();
    assert.match(rt.motorStates[device.id], /—/);
  }
});
