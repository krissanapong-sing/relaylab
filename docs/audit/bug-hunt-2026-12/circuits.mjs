import { component } from '../../../dist/catalog.js';
import { step, initialRuntime, validateDocument } from '../../../dist/engine.js';
function run(types, links) {
  let components = [];
  for (const t of types)
    components.push(component(t, 100 + 100 * components.length, 200, components));
  let wires = links.map(([a, i, b, j], n) => ({
    id: 'w' + n,
    from: components[a].id + ':' + i,
    to: components[b].id + ':' + j,
    points: [],
  }));
  let d = validateDocument({ format: 'relaylab', version: 1, name: 'audit', components, wires });
  let r = initialRuntime();
  r.manual[components[2].id] = 1;
  let s = step(d, r);
  console.log(
    links,
    components.map((c) => !!s.powered[c.id]),
    Object.values(s.buildingStates),
    s.faults.map((f) => f.message),
  );
}
for (let [l, n] of [
  [0, 2],
  [0, 3],
  [2, 0],
  [2, 1],
])
  for (let bypass of [false, true])
    run(
      ['l1', 'neutral', 'sim_rccbBreaker2p', 'incandescentLamp'],
      [[0, 0, 2, l], [1, 0, 2, n], [2, l ^ 1, 3, 0], bypass ? [1, 0, 3, 1] : [2, n ^ 1, 3, 1]],
    );

run(
  ['l1', 'neutral', 'socketOutlet'],
  [
    [0, 0, 2, 0],
    [1, 0, 2, 1],
  ],
);
run(
  ['l1', 'neutral', 'socketOutlet'],
  [
    [0, 0, 2, 1],
    [1, 0, 2, 0],
  ],
);
run(
  ['l1', 'neutral', 'coil', 'coil'],
  [
    [0, 0, 2, 0],
    [1, 0, 2, 1],
    [0, 0, 3, 0],
    [1, 0, 3, 1],
  ],
);
run(['l1', 'neutral', 'incandescentLamp'], [[0, 0, 2, 0]]);
run(['l1', 'neutral', 'incandescentLamp'], [[0, 0, 1, 0]]);
