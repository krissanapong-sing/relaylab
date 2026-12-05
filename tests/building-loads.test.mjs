import { test } from 'node:test';
import assert from 'node:assert/strict';
import { catalog, component } from '../dist/catalog.js';
import { initialRuntime, step } from '../dist/engine.js';

function circuit(types, connections) {
  const components = types.map((type, i) => ({ ...component(type, 0, 0), id: String(i) }));
  return {
    components,
    wires: connections.map(([from, to], i) => ({ id: String(i), from, to, points: [] })),
  };
}
test('two separate rockers independently switch LED branches', () => {
  const doc = circuit(
    ['l1', 'neutral', 'twoGangSwitch', 'ledLampAC', 'ledLampAC'],
    [
      ['0:0', '2:0'],
      ['0:0', '2:1'],
      ['2:2', '3:0'],
      ['2:3', '4:0'],
      ['1:0', '3:1'],
      ['1:0', '4:1'],
    ],
  );
  for (let mask = 0; mask < 4; mask++) {
    const rt = initialRuntime();
    rt.manual['2'] = mask;
    const result = step(doc, rt);
    assert.deepEqual([result.powered['3'], result.powered['4']], [!!(mask & 1), !!(mask & 2)]);
    assert.equal(result.faults.length, 0);
  }
});
test('intermediate switches route each traveler independently in both positions', () => {
  for (const input of [0, 1])
    for (const crossed of [0, 1]) {
      const doc = circuit(['l1', 'intermediateSwitch'], [['0:0', '1:' + input]]);
      const rt = initialRuntime();
      rt.manual['1'] = crossed;
      const result = step(doc, rt);
      assert.deepEqual(result.potentials['1:' + (2 + (input ^ crossed))], ['L1']);
      assert.ok(!result.potentials['1:' + (2 + (input ^ crossed ^ 1))]?.length);
    }
});
test('emergency lamp requires mains first, lights through an outage and resets on restoration', () => {
  const doc = circuit(
    ['l1', 'neutral', 'oneWaySwitch', 'emergencyLamp'],
    [
      ['0:0', '2:0'],
      ['2:1', '3:0'],
      ['1:0', '3:1'],
    ],
  );
  let rt = initialRuntime();
  for (const [mains, lit] of [
    [false, false],
    [true, false],
    [false, true],
    [false, true],
    [true, false],
  ]) {
    rt.manual['2'] = mains;
    rt = step(doc, rt);
    assert.equal(rt.powered['3'], lit);
  }
  for (const type of [
    'emergencyLamp',
    'ledLampAC',
    'ventFan',
    'sim_ring',
    'sim_buzzer',
    'sim_buttonNO',
  ])
    assert.ok(catalog[type].building);
});
