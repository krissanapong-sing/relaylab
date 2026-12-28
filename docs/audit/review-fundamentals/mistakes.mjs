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
const X = 'socketOutlet',
  R = 'sim_rccbBreaker2p',
  F = 'ventFan',
  A = 'surgeProtector',
  B = 'sim_breaker2p';
const ln = [
    [0, 0, 2, 0],
    [1, 0, 2, 1],
  ],
  swap = [
    [0, 0, 2, 1],
    [1, 0, 2, 0],
  ],
  feed = [
    [0, 0, 2, 0],
    [1, 0, 2, 2],
  ],
  on = { 2: 1 };
let cases = [
  ['short', [L, N], [[0, 0, 1, 0]]],
  ['open N', [L, H], [[0, 0, 1, 0]]],
  [
    'switched N',
    [L, N, H, 'oneWaySwitch'],
    [
      [0, 0, 2, 0],
      [1, 0, 3, 0],
      [3, 1, 2, 1],
    ],
  ],
  ['socket reversed', [L, N, X], swap],
  ['socket no earth', [L, N, X], ln],
  ['socket live earth', [L, N, X], [...ln, [0, 0, 2, 2]]],
  ['SPD no PE', [L, N, A], ln],
  ['SPD live PE', [L, N, A], [...ln, [0, 0, 2, 2]]],
  ['fan live PE', [L, N, F], [...ln, [0, 0, 2, 2]]],
  ['lamp PE return', [L, PE, H], ln],
  ['lamp wrong phase', [L, 'sim_sourceL2', H], ln],
  [
    'photo no N',
    [L, N, 'photoSwitch', H],
    [
      [0, 0, 2, 0],
      [2, 2, 3, 0],
      [1, 0, 3, 1],
    ],
    on,
  ],
  [
    'timer no N',
    [L, N, 'timeSwitch', H],
    [
      [0, 0, 2, 0],
      [2, 2, 3, 0],
      [1, 0, 3, 1],
    ],
    on,
  ],
  [
    'PIR no N',
    [L, N, 'pirSwitch', H],
    [
      [0, 0, 2, 0],
      [2, 2, 3, 0],
      [1, 0, 3, 1],
    ],
    on,
  ],
  ['N bypass', [L, N, R, H], [...feed, [2, 1, 3, 0], [1, 0, 3, 1]], on],
  ['L bypass', [L, N, R, H], [...feed, [0, 0, 3, 0], [2, 3, 3, 1]], on],
  [
    'backwards N',
    [L, N, R, H],
    [
      [0, 0, 2, 0],
      [1, 0, 2, 3],
      [2, 1, 3, 0],
      [2, 2, 3, 1],
    ],
    on,
  ],
  ['leak', [L, N, R, H, PE], [...feed, [2, 1, 3, 0], [4, 0, 3, 1]], on],
  ['N PE bridge', [L, N, X, PE], [...ln, [3, 0, 2, 2], [2, 1, 2, 2]]],
  [
    'CT open',
    [L, N, 'currentTransformer', H],
    [
      [0, 0, 2, 0],
      [2, 1, 3, 0],
      [1, 0, 3, 1],
    ],
  ],
  ['ammeter parallel', [L, N, 'panelAmmeter'], ln],
  ['low primary', [L, N, 'controlTransformer'], ln],
  ['LED reverse', [L, N, 'ledLampAC'], swap],
  ['fan PE return', [L, PE, F], ln],
  [
    'RCD DC supply N bypass',
    [L, N, R, 'sim_powerSupply2', 'workLight'],
    [...feed, [2, 1, 3, 0], [1, 0, 3, 2], [3, 1, 4, 0], [3, 3, 4, 1]],
    on,
  ],
  ['emergency N bypass', [L, N, R, 'emergencyLamp'], [...feed, [2, 1, 3, 0], [1, 0, 3, 1]], on],
  [
    'PE on power supply',
    [L, N, 'sim_powerSupply'],
    [
      [0, 0, 2, 0],
      [1, 0, 2, 2],
      [0, 0, 2, 6],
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
for (let [k, t] of [
  ['homeBoard', 'socketOutlet'],
  ['homeSPD', 'surgeProtector'],
]) {
  for (let action of ['swap', 'removePE', 'livePE', 'jumper']) {
    let d = example(k),
      c = d.components.find((c) => c.type === t),
      n = c.id + ':1',
      p = c.id + ':2',
      l = c.id + ':0';
    if (action === 'swap')
      for (let w of d.wires)
        for (let a of ['from', 'to']) w[a] = w[a] === n ? p : w[a] === p ? n : w[a];
    else if (action === 'jumper') d.wires.push({ id: 'extra', from: n, to: p, points: [] });
    else {
      d.wires = d.wires.filter((w) => ![w.from, w.to].includes(p));
      if (action === 'livePE') d.wires.push({ id: 'extra', from: l, to: p, points: [] });
    }
    let r = run(validateDocument(d));
    console.log(
      k,
      action,
      r.buildingStates[c.id],
      r.faults.map((f) => f.message),
    );
  }
}
for (let t of ['earthBar', 'consumerUnit6', 'consumerUnit', 'sim_junctionPE']) {
  let d = build([L, t], [[0, 0, 1, t === 'consumerUnit6' ? 2 : t === 'consumerUnit' ? 4 : 0]]);
  let r = run(d);
  console.log(t, r.faults);
}
