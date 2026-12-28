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
const M = 'sim_motor3ph',
  A = 'sim_motor1ph',
  C = 'sim_coil',
  B = 'sim_sourceL2',
  F = 'sim_sourceL3',
  P = 'sim_sourcePlus',
  Z = 'sim_sourceNegative',
  X = 'sim_contactNC';
function probe(n, types, w, manual = {}, link = false) {
  let d = build(types, w);
  if (link) d.components[1].tag = d.components[0].tag;
  let r = run(d, manual),
    c = d.components[0],
    id = c.id;
  console.log(
    n,
    !!r.powered[id],
    r.frames[id],
    r.motorStates[id] ?? '',
    [...new Set(r.faults.map((f) => f.message))].join(' / ') || '–',
  );
}
function feed(n, t, ...pins) {
  let links = [],
    types = [t];
  pins.forEach((p, i) => {
    if (p) {
      links.push([0, i, types.length, 0]);
      types.push(p);
    }
  });
  probe(n, types, links);
}
probe(1, [L, B], [[0, 0, 1, 0]]);
feed(2, C, L);
feed(3, C, N, L);
feed(4, C, L, PE);
feed(5, M, L, B, F);
feed(6, M, L, B, null, PE);
feed(7, M, L, L, F, PE);
feed(8, M, L, B, F, L);
feed(9, A, L, PE);
feed(10, A, P, Z);
feed(11, 'motorSCL4', P, Z, P, Z);
feed(12, 'motorSCL4', L, N, L);
feed(13, 'sim_motorStarDelta', L, B, F);
feed(14, 'sim_motorStarDelta', L, B, F, B, F, L);
feed(15, 'sim_motorDhalander', null, null, null, L, B, F);
feed(16, 'sim_contactNO', L);
feed(17, 'airDamper', P, P, Z);
probe(
  18,
  [C, X, L, N],
  [
    [2, 0, 1, 0],
    [1, 1, 0, 0],
    [0, 1, 3, 0],
  ],
  {},
  true,
);
feed(19, 'sim_phaseFailure', B, L, F);
feed(20, 'rm17', L, B);
let d = example('reverse');
for (let c of d.components) if (c.type === 'sim_contactNC') c.type = 'sim_switchNC';
let r = initialRuntime();
for (let tag of ['S1', 'S2']) {
  let c = d.components.find((c) => c.tag === tag);
  r.manual[c.id] = 1;
  r = step(d, r, 0.05);
  r.manual[c.id] = 0;
  console.log(21, tag, r.tags, [...new Set(r.faults.map((f) => f.message))]);
}
for (let t of ['sim_contactNO', 'sim_contactNC', 'overloadNC', 'sim_contactor3p']) {
  let a = build(
    [t, L, H, N],
    [
      [1, 0, 0, 0],
      [0, 1, 2, 0],
      [2, 1, 3, 0],
    ],
  );
  a.components[0].tag = 'ZZ99';
  let s = run(a);
  console.log(22, t, kind(a.components[0]), s.powered[a.components[2].id], s.faults);
}
