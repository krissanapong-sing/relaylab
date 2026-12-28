// Findings of the December 2026 bug hunt (docs/audit/bug-hunt-2026-12/report.md, PR #64).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { component } from '../dist/catalog.js';
import { step, initialRuntime, validateDocument } from '../dist/engine.js';
import { diagram } from '../dist/logic-module.js';
import { draftGuard } from '../dist/draft-guard.js';

function rccb(links, types = ['l1', 'neutral', 'sim_rccbBreaker2p', 'incandescentLamp']) {
  const components = [];
  for (const t of types)
    components.push(component(t, 100 + 100 * components.length, 200, components));
  const wires = links.map(([a, i, b, j], n) => ({
    id: 'w' + n,
    from: components[a].id + ':' + i,
    to: components[b].id + ':' + j,
    points: [],
  }));
  const d = validateDocument({ format: 'relaylab', version: 1, name: 't', components, wires }),
    r = initialRuntime();
  r.manual[components[2].id] = 1;
  return step(d, r).faults.map((f) => f.message);
}

test('RL-02, RL-03: an RCCB sums the signed currents of both poles, whichever pole carries L', () => {
  for (const l of [0, 1, 2, 3])
    for (const n of l < 2 ? [2, 3] : [0, 1]) {
      const feed = [
          [0, 0, 2, l],
          [1, 0, 2, n],
          [2, l ^ 1, 3, 0],
        ],
        through = rccb([...feed, [2, n ^ 1, 3, 1]]),
        bypass = rccb([...feed, [1, 0, 3, 1]]),
        same = l % 2 === n % 2; // both fed from the same side
      if (same) assert.deepEqual(through, [], `L on ${l}, N on ${n}`);
      else assert.match(through.join(), /ทิศเดียวกัน/, `L on ${l}, N on ${n}`);
      assert.match(bypass.join(), /นอกอุปกรณ์/, `bypass, L on ${l}, N on ${n}`);
    }
});

test('a load on two left-hand poles of a 4-pole RCCB is balanced', () => {
  const types = ['l1', 'neutral', 'sim_rccbBreaker4p', 'incandescentLamp'],
    feed = [
      [0, 0, 2, 0],
      [1, 0, 2, 2],
      [2, 1, 3, 0],
    ];
  assert.deepEqual(rccb([...feed, [2, 3, 3, 1]], types), []);
  assert.match(rccb([...feed, [1, 0, 3, 1]], types).join(), /นอกอุปกรณ์/);
});

test('leakage to PE trips the RCCB when L runs through the right-hand pole', () => {
  const types = ['l1', 'neutral', 'sim_rccbBreaker2p', 'incandescentLamp', 'earthRod'];
  for (const l of [0, 1, 2, 3])
    assert.match(
      rccb(
        [
          [0, 0, 2, l],
          [2, l ^ 1, 3, 0],
          [3, 1, 4, 0],
        ],
        types,
      ).join(),
      /ไฟรั่วลงดิน/,
    );
});

// Routed wires as [x1, y1, x2, y2] pieces; boxes as rectangles.
const geometry = (svg) => ({
  wires: [...svg.matchAll(/<path d="M([\d.]+) ([\d.]+)H([\d.]+)V([\d.]+)H([\d.]+)"/g)].map((m) => {
    const [x, y, lane, py, end] = m.slice(1).map(Number);
    return { from: x + ',' + y, x, y, lane, py, end };
  }),
  boxes: [
    ...svg.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)" rx="4"/g),
  ].map((m) => m.slice(1).map(Number)),
});
function assertReadable(program, name) {
  const { wires, boxes } = geometry(diagram(program));
  for (const w of wires) {
    assert.ok(w.lane > w.x && w.lane < w.end, `${name}: lane left of its source`);
    for (const [x, y, wd, h] of boxes)
      assert.ok(
        w.lane <= x || w.lane >= x + wd || Math.max(w.y, w.py) <= y || Math.min(w.y, w.py) >= y + h,
        `${name}: a wire runs through a box`,
      );
    for (const v of wires.filter((v) => v.from !== w.from)) {
      const vertical =
        v.lane === w.lane &&
        Math.max(Math.min(v.y, v.py), Math.min(w.y, w.py)) <
          Math.min(Math.max(v.y, v.py), Math.max(w.y, w.py));
      assert.ok(!vertical, `${name}: two signals share a lane`);
      const along = v.y === w.py && Math.max(v.x, w.lane) < Math.min(v.lane, w.end);
      assert.ok(!along, `${name}: two signals lie on one line`);
    }
  }
  return wires.length;
}
test('RL-01: every logic diagram wire can be traced from its own box', () => {
  const permute = (a) =>
    a.length < 2 ? [a] : a.flatMap((v, i) => permute(a.toSpliced(i, 1)).map((r) => [v, ...r]));
  for (const pins of permute(['I1', 'I2', 'I3', 'I4']))
    assert.equal(
      assertReadable(
        { blocks: [{ id: 1, type: 'and', in: pins }], out: ['B1', '', '', ''] },
        pins.join(),
      ),
      5,
    );
  const wide = [1, 2, 3, 4].map((id) => ({
    id,
    type: id % 2 ? 'and' : 'nand',
    in: [0, 1, 2, 3].map((k) => 'I' + (((id * 3 + k * 5) % 8) + 1)),
  }));
  assertReadable(
    {
      blocks: [
        ...wide,
        { id: 5, type: 'or', in: ['B4', 'B2', '!B3', 'B1'] },
        { id: 6, type: 'or', in: ['B3', 'B4', 'B1', 'B2'] },
      ],
      out: ['B6', 'B5', '', 'B5'],
    },
    'two levels',
  );
});

test('RL-05: a draft saved by another tab is noticed, own saves and empty sheets are not', () => {
  const data = {},
    storage = { getItem: (k) => data[k] ?? null },
    save = (parts, extra) =>
      (data.k = JSON.stringify({ components: Array(parts).fill({}), ...extra }));
  save(5);
  const a = draftGuard(storage, 'k'),
    b = draftGuard(storage, 'k');
  save(2);
  a.sync();
  assert.equal(a.conflict('mine'), null);
  assert.equal(b.conflict('mine'), data.k);
  assert.equal(b.conflict(data.k), null);
  b.sync();
  assert.equal(b.conflict('mine'), null);
  save(0);
  assert.equal(b.conflict('mine'), null);
  assert.equal(b.hasWork(), false);
  save(3, { sourceExample: { title: 'x' } });
  assert.equal(b.conflict('mine'), null);
  data.k = '{broken';
  assert.equal(b.conflict('mine'), null);
  assert.equal(draftGuard(null, 'k').conflict('mine'), null);
});
