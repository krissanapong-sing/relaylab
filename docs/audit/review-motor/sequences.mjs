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
const programs = {
  labBoxes: '15 B1+ B1- B2+ B2-',
  labDamper: 'S1+ 1 3 S1- 4',
  labHoist: 'UP+ DOWN+ DOWN- 1 UP- 1 UP+ 4 UP- DOWN+ 4 DOWN-',
  labDoor: 'UP+ 4 UP- DOWN+ .5 B1+ 1 B1- 4 DOWN-',
  labBooster: '20 PS+ 20 PS- 10',
  labTank: '30',
  labHeat: '30',
  motorSCL4: 'swap',
  hold: 'S1 S0 S1 F2+ F2- S1 Q1- Q1+',
  timer: 'S1+ 2 S1- S1+ 2 1.1 S1-',
  reverse: 'S1 S2 S0 S2 S1 S0 S1 F2+ F2-',
  star: 'S1 4.8 .3 S0 S1 F2+ F2-',
  counter: 'S1 S1 S1 S1',
  motorDC: 'S1+ S1-',
  twoStation: 'S2 S0 S1 S3',
  sequence: 'S2 S1 S2 S0',
  offDelay: 'S1+ S1- 3 S1+ 3 S1- 4.9 .2',
  panelMeter: 'S1=1 S1=2 S1=3 S1=4 S1=5 S1=6 S1=0',
};
for (let [k] of ex) {
  let d = example(k),
    r = initialRuntime(),
    last = '',
    trace = [],
    seen = new Set();
  function tick(t = 0) {
    for (let i = 0; i < Math.max(1, Math.round(t * 20)); i++) {
      r = step(d, r, t ? 0.05 : 0);
      let a = [];
      for (let { id, tag, type } of d.components) {
        if (!/^(M1|H[12]|Y1|CV1|P[12]|E1|C1|KM\d|KU|KD)$/.test(tag) || /contact|text/i.test(type))
          continue;
        if (type === 'counter') a.push('c' + (r.devices[id].count ?? 0));
        else if (type === 'panelVoltmeter') a.push(r.buildingStates[id]?.split(' · ')[0]);
        else if (r.powered[id])
          a.push(tag + (['M1', 'H1'].includes(tag) ? '/' + r.frames[id] : ''));
        if (r.plant[id]?.position != null)
          seen.add(tag + ':' + Math.round(r.plant[id].position * 2) / 2);
      }
      let s = a.join(',') || '-';
      if (last !== s) trace.push(s);
      last = s;
      r.faults.forEach((f) => seen.add(JSON.stringify(f)));
    }
  }
  tick();
  for (let op of programs[k].split(' ')) {
    if (!isNaN(+op)) {
      tick(+op);
      continue;
    }
    if (op === 'swap') {
      let [a, b] = d.wires.slice(2);
      [a.to, b.to] = [b.to, a.to];
      r = initialRuntime();
      tick();
      continue;
    }
    let [, tag, v] = op.match(/^(\w+)(.*)$/),
      c = d.components.find((c) => c.tag === tag && interactive.has(c.type));
    r.manual[c.id] = v.startsWith('=') ? +v.slice(1) : v !== '-';
    tick(0.05);
    if (!v) {
      r.manual[c.id] = false;
      tick(0.05);
    }
  }
  console.log(k, trace.join(' '), [...seen].join(' '));
}
