import {
  catalog,
  listedCatalog,
  component,
  terminals,
  kind,
  interactive,
  categoryOrder,
} from '../../../dist/catalog.js';
import { subjects, subjectGroups, inSubject, pageGroup } from '../../../dist/subjects.js';
import { example, examples } from '../../../dist/examples.js';
import { step, validateDocument, initialRuntime } from '../../../dist/engine.js';
import { guideCard, guideBody, guideKey } from '../../../dist/device-guides.js';
import { icon, symbol } from '../../../dist/symbols.js';
let sub = { ...subjects.motor, groups: subjectGroups(subjects.motor, categoryOrder) },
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
  H = 'sim_lamp';
import { placeDevice, buttonMembers } from '../../../dist/split-button.js';
const P = 'sim_sourcePlus',
  Z = 'sim_sourceNegative';
for (let [name, d, s] of [
  [
    'beam',
    build(
      ['e3z', P, Z],
      [
        [0, 0, 1, 0],
        [0, 1, 2, 0],
        [0, 2, 1, 0],
        [0, 3, 2, 0],
      ],
    ),
    0,
  ],
  [
    'backup',
    build(
      ['emergencyLamp', L, N, 'sim_switchNO'],
      [
        [1, 0, 3, 0],
        [3, 1, 0, 0],
        [0, 1, 2, 0],
      ],
    ),
    3,
  ],
  [
    'meter',
    build(
      ['fluke101', P, Z],
      [
        [1, 0, 0, 0],
        [2, 0, 0, 1],
      ],
    ),
    0,
  ],
  ['CT', example('panelMeter'), 0],
]) {
  let r = initialRuntime(),
    id = d.components.find((c) => (name === 'CT' ? c.tag === 'T2' : true)).id;
  for (let v of [1, 0, 1]) {
    if (name === 'CT' && !v) d.wires = d.wires.filter((w) => ![w.from, w.to].includes(id + ':2'));
    if (name !== 'CT' && name !== 'meter') r.manual[d.components[s].id] = v;
    r = step(d, r, 0.1);
    console.log(name, r.buildingStates[id] ?? r.motorStates[id], r.potentials[id + ':4']);
  }
}
let doc = build([L]),
  c = placeDevice(doc, 'splitButtonPair', 260, 220),
  pair = buttonMembers(doc, c);
doc.wires = pair.map((p, i) => ({
  from: doc.components[0].id + ':0',
  to: p.id + ':0',
  points: [],
  id: 'w' + i,
}));
for (let v of [0, 1, 0]) {
  let r = run(doc, { 1: v, 2: v });
  console.log(
    'pair',
    pair.map((p) => r.potentials[p.id + ':1']),
  );
}
