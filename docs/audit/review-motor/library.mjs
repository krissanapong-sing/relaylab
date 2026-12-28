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
console.log('|Part / card key|Terminals in engine order|Initial|Probe result|\n|---|---|---|---|');
for (let d of lib) {
  const t = d.type,
    c = component(t, 120, 120),
    a = terminals(c);
  let ok =
    a.length === d.nodeLabels.length &&
    a.every((p) => Number.isFinite(p.x + p.y)) &&
    new Set(a.map((p) => p.x + ',' + p.y)).size === a.length;
  let count =
    { consumerUnit6: 128, twoGangSwitch: 4 }[t] ||
    d.positions ||
    d.reference?.info.positions?.split(',').length ||
    2;
  let trace = [];
  for (let v = 0; v < count; v++) {
    let doc = build([t]),
      id = doc.components[0].id,
      r = run(doc, { 0: v }),
      svg = icon(t) + symbol(c, { frame: r.frames[id], on: r.powered[id] });
    if (/NaN|Infinity/.test(svg) || !svg.includes('<svg')) ok = false;
    let out = [];
    for (let j = 0; j < a.length; j++)
      if (r.potentials[id + ':' + j]?.length) out.push(j + '=' + [...r.potentials[id + ':' + j]]);
    trace.push(out.join(',') || '-');
  }
  let contacts =
    d.reference?.contacts?.length ||
    [
      'overloadChangeover',
      'oneWaySwitch',
      'twoWaySwitch',
      'intermediateSwitch',
      'twoGangSwitch',
      'dimmerSwitch',
      'consumerUnit',
      'consumerUnit6',
      'voltSelector',
      'neutralBar',
      'earthBar',
      'energyMeter',
      'magneticBallast',
      'terminalBlock6',
      'terminalBlock12',
      'sim_diode',
    ].includes(t) ||
    d.behavior === 'junction';
  if (contacts && a.length > 1) {
    trace = [];
    for (let v = 0; v < count; v++) {
      let pairs = [];
      for (let j = 0; j < a.length; j++) {
        let doc = build([t, L], [[1, 0, 0, j]]),
          id = doc.components[0].id,
          r = run(doc, { 0: v });
        if (d.reference?.info.type === 'relayContact') {
          doc = build(
            [t, L, 'sim_coil', N],
            [
              [1, 0, 0, j],
              ...(v
                ? [
                    [1, 0, 2, 0],
                    [3, 0, 2, 1],
                  ]
                : []),
            ],
          );
          doc.components[2].tag = doc.components[0].tag;
          id = doc.components[0].id;
          r = step(doc, run(doc), 3.2);
        }
        for (let k = j + 1; k < a.length; k++)
          if (r.potentials[id + ':' + k]?.includes('L1')) pairs.push(j + '>' + k);
      }
      trace.push(pairs.join(',') || 'open');
    }
  }
  let result = t === 'consumerUnit6' ? '128 masks, all terminals' : [...new Set(trace)].join(' / ');
  if (result === '-') {
    let dc =
      d.supply === 'DC' || ['sim_motorDC', 'workLight', 'warningBeacon', 'stackLight'].includes(t);
    if (a.length >= 2) {
      let doc = build(
          [t, dc ? 'sim_sourcePlus' : L, dc ? 'sim_sourceNegative' : N],
          [
            [1, 0, 0, 0],
            [2, 0, 0, t === 'stackLight' ? 3 : t.startsWith('sim_powerSupply') ? 2 : 1],
          ],
        ),
        id = doc.components[0].id,
        r = run(doc, { 0: 1 });
      result =
        r.buildingStates[id] ||
        r.motorStates[id] ||
        'power ' + !!r.powered[id] + ', frame ' + (r.frames[id] ?? '–');
    } else result = 'isolated, no source';
  }
  if (
    d.supply === '3~' ||
    [
      'sim_motor3ph',
      'sim_phaseFailure',
      'sim_motorTwoSpeeds',
      'sim_motorDhalander',
      'sim_motorStarDelta',
      'chainHoist',
      'rollingDoor',
      'rm17',
    ].includes(t)
  ) {
    result = [
      [0, 1, 2],
      [1, 0, 2],
    ]
      .map((order) => {
        let doc = build(
            [t, L, 'sim_sourceL2', 'sim_sourceL3'],
            [
              ...order.map((p, i) => [i + 1, 0, 0, p]),
              ...(t === 'sim_motorStarDelta'
                ? [
                    [0, 3, 0, 4],
                    [0, 4, 0, 5],
                  ]
                : []),
            ],
          ),
          id = doc.components[0].id,
          r = run(doc);
        return r.motorStates[id] || 'frame ' + r.frames[id];
      })
      .join(' / ');
  }
  if (t === 'motorSCL4') {
    let doc = build(
      [t, L, N],
      [
        [1, 0, 0, 0],
        [2, 0, 0, 1],
        [1, 0, 0, 2],
        [2, 0, 0, 3],
      ],
    );
    result = run(doc).motorStates[doc.components[0].id];
  }
  console.log(
    '|' +
      (ok ? '' : 'CHECK ') +
      t +
      ' · ' +
      (guideKey(t) || '—') +
      '|' +
      d.nodeLabels.map((x) => x || '–').join(' / ') +
      '|' +
      c.tag +
      ' · ' +
      Number(c.initial) +
      '|' +
      result +
      '|',
  );
}
