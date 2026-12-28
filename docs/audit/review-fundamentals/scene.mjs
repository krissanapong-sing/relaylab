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
import { buildBenchScene } from '../../../dist/wiring-bench-76.js';
import { wireRoute } from '../../../dist/wire-routing.js';
import { coilTypes } from '../../../dist/catalog.js';
import * as T from '../../../dist/vendor/three.module.min.js';
for (let [k, , title] of ex)
  for (let layout of ['wall', 'diagram']) {
    let doc = example(k),
      scene = new T.Scene(),
      pins = doc.components.flatMap((c) => terminals(c)),
      mapped = new Map(pins.map((p) => [p.key, p])),
      seen = new Set();
    let b = buildBenchScene(
      scene,
      {
        read: () => ({ doc }),
        catalog,
        kind,
        interactive,
        coilTypes,
        wireRoute,
        refVariant: (c) => c.variant ?? 0,
        manual: (c) => seen.add(c.id),
        manualGroup: (c) => seen.add(c.id),
        portMap: () => mapped,
        building: true,
        layout,
        quality: 'low',
      },
      { isWebGLRenderer: true },
      new T.DirectionalLight(),
    );
    let missing = pins.filter((p) => !b.ports.has(p.key)).length;
    let bad = doc.wires.filter((w) => {
      let line = b.wires.find((l) => l.w.id === w.id);
      if (!line) return true;
      let path = line.mesh.geometry.parameters.path;
      return [w.from, w.to].some(
        (key, i) => !b.ports.has(key) || !(path.getPointAt(i).distanceTo(b.ports.get(key)) < 0.001),
      );
    });
    let states = [];
    for (let p of b.parts.values()) {
      if (p.actuate && interactive.has(p.c.type)) p.actuate(true);
      let features = [
        'handle',
        'rocker',
        'lens',
        'glow',
        'lenses',
        'breaker',
        'leds',
        'lever',
        'dial',
        'light',
        'needle',
      ].filter((key) => p[key]);
      if (features.length) states.push(p.tag + ' ' + features.join('+'));
    }
    console.log(
      '|' +
        [
          title,
          layout,
          b.parts.size,
          pins.length - missing + '/' + pins.length,
          b.wires.length + '/' + doc.wires.length,
          bad.length,
          states.join(', '),
        ].join('|') +
        '|',
    );
    b.kit.dispose();
  }
import { breakerClosed } from '../../../dist/wiring-bench-76.js';
let components = ['sim_sourceL1', 'sim_sourceN', 'sim_rccbBreaker2p'].map((t, i) =>
  component(t, 120 + 180 * i, 200),
);
components[2].initial = 1;
let id = components[2].id;
let doc = validateDocument({
  format: 'relaylab',
  version: 1,
  name: 'Short',
  components,
  wires: [0, 1].map((i) => ({
    id: 'w' + i,
    from: components[i].id + ':0',
    to: id + ':' + i,
    points: [],
  })),
});
let r = step(doc, initialRuntime());
console.log(
  'FE-13',
  r.frames[id],
  breakerClosed(id, 1, r.faults),
  r.faults.map((f) => f.trip || f.message),
);
