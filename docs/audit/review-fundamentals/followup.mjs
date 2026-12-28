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
import { placeDevice, buttonMembers } from '../../../dist/split-button.js';
for (let [a, b] of [
  [L, N],
  [L, PE],
  [N, PE],
  [L, 'sim_sourceL2'],
]) {
  let d = build(
    [a, b, 'fluke101', 'panelVoltmeter'],
    [
      [0, 0, 2, 0],
      [1, 0, 2, 1],
      [0, 0, 3, 0],
      [1, 0, 3, 1],
    ],
  );
  d.components[2].instrumentMode = 'ac';
  let r = run(validateDocument(d));
  console.log(a, b, r.motorStates[d.components[2].id], r.buildingStates[d.components[3].id]);
}
let d = build(
    [L, N, 'oneWaySwitch', 'emergencyLamp'],
    [
      [0, 0, 2, 0],
      [2, 1, 3, 0],
      [1, 0, 3, 1],
    ],
  ),
  r = initialRuntime();
for (let v of [0, 1, 0, 1]) {
  r.manual[d.components[2].id] = v;
  r = step(d, r, 0.1);
  console.log(r.buildingStates[d.components[3].id]);
}
for (let v = 0; v < 3; v++) {
  let s = build(
    ['sim_sourcePlus', 'sim_sourceNegative', 'stackLight'],
    [
      [0, 0, 2, v],
      [1, 0, 2, 3],
    ],
  );
  console.log(v, run(s).motorStates[s.components[2].id]);
}
for (let same of [true, false]) {
  let s = build(
    [L, N, 'sim_arrowSource', 'sim_arrowDestination', H],
    [
      [0, 0, 2, 0],
      [3, 0, 4, 0],
      [1, 0, 4, 1],
    ],
  );
  if (same) s.components[3].tag = s.components[2].tag;
  console.log('arrow', same, run(s).powered[s.components[4].id]);
}
let s = build([L]);
let first = placeDevice(s, 'splitButtonPair', 440, 320);
s.wires = [1, 2].map((i) => ({
  id: 'wire' + i,
  from: s.components[0].id + ':0',
  to: s.components[i].id + ':0',
  points: [],
}));
for (let v of [0, 1, 0]) {
  let state = run(s, { 1: v, 2: v });
  console.log(
    'linked',
    buttonMembers(s, first).map((c) => state.potentials[c.id + ':1']),
  );
}
