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
for (let [k, , title] of ex) {
  const doc = example(k),
    ctrl = doc.components.filter((c) => interactive.has(c.type)),
    loads = doc.components.filter((c) =>
      [
        'incandescentLamp',
        'socketOutlet',
        'sim_lamp',
        'ledLampAC',
        'surgeProtector',
        'glowStarter',
        'fluorescentTube',
      ].includes(c.type),
    );
  let rows = [];
  for (let i = 0; i < (k === 'homeDimmer' ? 3 : 2 ** ctrl.length); i++) {
    let r = initialRuntime();
    ctrl.forEach(
      (c, j) => (r.manual[c.id] = k === 'homeDimmer' ? i : (i >> (ctrl.length - j - 1)) & 1),
    );
    r = step(doc, r);
    let read = () =>
      loads
        .map((c) =>
          ['incandescentLamp', 'fluorescentTube'].includes(c.type)
            ? r.frames[c.id]
            : Number(!!r.powered[c.id]),
        )
        .join('');
    let val = read();
    if (k === 'homeFluorescent') {
      for (let j = 0; j < 130; j++) r = step(doc, r, 0.01);
      val += '→' + read();
    }
    rows.push(val + (r.faults.length ? ' fault' : ''));
  }
  console.log(
    '|' +
      title +
      '|' +
      ctrl.map((c) => c.tag).join(' ') +
      '|' +
      loads.map((c) => c.tag).join(' ') +
      '|' +
      rows.join(' ') +
      '|',
  );
}
