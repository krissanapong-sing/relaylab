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
const D = 'sim_motorDhalander',
  S = 'sim_motorTwoSpeeds',
  T = 'sim_motorStarDelta';
let top = [
    [0, 0, 3, 0],
    [1, 0, 3, 1],
    [2, 0, 3, 2],
  ],
  bottom = top.map(([a, b, c, i]) => [a, b, c, i + 3]),
  lo = [
    [3, 3, 3, 4],
    [3, 4, 3, 5],
  ],
  hi = [
    [3, 0, 3, 1],
    [3, 1, 3, 2],
  ];
for (let [name, t, links] of [
  ['D low', D, top],
  ['D bridged', D, [...top, ...lo]],
  ['D high', D, [...bottom, ...hi]],
  ['D high plus L1', D, [...bottom, ...hi, [0, 0, 3, 0]]],
  ['S low', S, top],
  ['S partial high', S, [...top, ...bottom.slice(0, 2)]],
  ['S both', S, [...top, ...bottom]],
  ['T star', T, [...top, ...lo]],
  ['T high', T, [...top, ...bottom]],
  ['T none', T, top],
]) {
  let d = build([L, 'sim_sourceL2', 'sim_sourceL3', t], links),
    r = run(d),
    id = d.components[3].id;
  console.log(name, r.frames[id], r.powered[id], r.motorStates[id], r.faults);
}
for (let t of [
  'counter',
  'sim_coilLatch',
  'sim_coilDelayOn',
  'sim_coilDelayOff',
  'sim_coilDelayOnOff',
  'sim_coilFlasher',
  'sim_coil',
]) {
  let d = build(
    [L, N, 'sim_switchNO', t, 'sim_contactNO', H],
    [
      [0, 0, 2, 0],
      [2, 1, 3, 0],
      [3, 1, 1, 0],
      [0, 0, 4, 0],
      [4, 1, 5, 0],
      [5, 1, 1, 0],
    ],
  );
  d.components[4].tag = d.components[3].tag;
  let r = initialRuntime(),
    seq = [];
  for (let [v, dt] of [
    [0, 0],
    [1, 0],
    [1, 2.99],
    [1, 0.01],
    [0, 0],
    [0, 3],
    [1, 0],
    [0, 0.1],
    [1, 0.1],
    [0, 0.1],
  ]) {
    r.manual[d.components[2].id] = v;
    r = step(d, r, dt);
    seq.push(+!!r.powered[d.components[5].id]);
  }
  console.log(t, seq.join(''), r.faults);
}
