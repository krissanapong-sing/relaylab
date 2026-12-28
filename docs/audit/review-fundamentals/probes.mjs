import {
  catalog,
  listedCatalog,
  component,
  terminals,
  kind,
  interactive,
} from '../../../dist/catalog.js';
import { subjects, inSubject, pageGroup } from '../../../dist/subjects.js';
import { example, examples } from '../../../dist/examples.js';
import { step, validateDocument, initialRuntime } from '../../../dist/engine.js';
import { guideCard, guideBody, guideKey } from '../../../dist/device-guides.js';
import { icon, symbol } from '../../../dist/symbols.js';
let sub = subjects.fundamentals,
  lib = listedCatalog().filter((d) => inSubject(sub, sub.groups, d)),
  ex = examples.filter(([k]) => sub.examples(k));

function build(types, links = []) {
  const components = [];
  for (const t of types)
    components.push(component(t, 100 + components.length * 160, 220, components));
  const wires = links.map(([a, i, b, j], n) => ({
    id: 'W' + n,
    from: components[a].id + ':' + i,
    to: components[b].id + ':' + j,
    points: [],
  }));
  return validateDocument({ format: 'relaylab', version: 1, name: 'Probe', components, wires });
}
function run(d, values = {}, t = 0) {
  let r = initialRuntime();
  for (let [i, v] of Object.entries(values)) r.manual[d.components[i].id] = v;
  return step(d, r, t);
}
const L = 'sim_sourceL1',
  N = 'sim_sourceN',
  PE = 'sim_sourcePE',
  H = 'incandescentLamp';
const cases = [
  [
    'CT open primary',
    [L, 'currentTransformer', 'panelAmmeter'],
    [
      [0, 0, 1, 0],
      [1, 2, 2, 0],
      [1, 3, 2, 1],
    ],
  ],
  [
    'CT loaded',
    [L, 'currentTransformer', 'panelAmmeter', H, N],
    [
      [0, 0, 1, 0],
      [1, 2, 2, 0],
      [1, 3, 2, 1],
      [1, 1, 3, 0],
      [3, 1, 4, 0],
    ],
  ],
  [
    'CT dangling meter',
    [L, 'currentTransformer', 'panelAmmeter', H, N],
    [
      [0, 0, 1, 0],
      [1, 2, 1, 3],
      [1, 2, 2, 0],
      [1, 1, 3, 0],
      [3, 1, 4, 0],
    ],
  ],
  ...[
    [2, 3],
    [2, 0],
    [0, 3],
  ].map(([a, b]) => [
    'transformer ' + a + b,
    [L, 'sim_sourceL2', 'controlTransformer', H],
    [[0, 0, 2, 0], [1, 0, 2, 1], [2, a, 3, 0], b === 0 ? [3, 1, 0, 0] : [2, b, 3, 1]],
  ]),
  [
    'mixed return',
    [L, 'sim_sourceL2', 'controlTransformer', H, N],
    [
      [0, 0, 2, 0],
      [1, 0, 2, 1],
      [2, 2, 3, 0],
      [4, 0, 3, 1],
    ],
  ],
  [
    'cascade',
    [L, 'sim_sourceL2', 'controlTransformer', 'sim_powerSupply2', 'workLight'],
    [
      [0, 0, 2, 0],
      [1, 0, 2, 1],
      [2, 2, 3, 0],
      [2, 3, 3, 2],
      [3, 1, 4, 0],
      [3, 3, 4, 1],
    ],
  ],
  [
    'direct',
    [L, N, 'sim_powerSupply2', 'workLight'],
    [
      [0, 0, 2, 0],
      [1, 0, 2, 2],
      [2, 1, 3, 0],
      [2, 3, 3, 1],
    ],
  ],
  ['open V2', [L, 'panelVoltmeter'], [[0, 0, 1, 0]]],
  [
    'same phase',
    [L, 'panelVoltmeter'],
    [
      [0, 0, 1, 0],
      [0, 0, 1, 1],
    ],
  ],
];
for (let [label, types, links, m] of cases) {
  let d = build(types, links),
    r = run(d, m);
  console.log(
    label,
    d.components
      .map((c) => r.buildingStates[c.id] || r.motorStates[c.id] || Number(!!r.powered[c.id]))
      .join('/'),
    r.faults.map((f) => f.message).join('; '),
  );
}
