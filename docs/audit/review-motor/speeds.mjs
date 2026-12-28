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
let t = 'sim_motorDhalander';
let d = build(
  [L, 'sim_sourceL2', 'sim_sourceL3', t, t, PE],
  [
    [0, 0, 3, 0],
    [1, 0, 3, 1],
    [2, 0, 3, 2],
    [0, 0, 4, 3],
    [1, 0, 4, 4],
    [2, 0, 4, 5],
    [4, 0, 4, 1],
    [4, 1, 4, 2],
    [5, 0, 3, 6],
    [5, 0, 4, 6],
  ],
);
for (let [i, c] of d.components.entries()) {
  c.x = [200, 360, 520, 240, 530, 740][i];
  c.y = i < 3 ? 100 : 360;
}
console.log(JSON.stringify(d));
