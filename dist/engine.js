import { isCode } from './circuit-code.js?v=8258b0ae';
import { commercialState, commercialEdges } from './commercial-devices.js?v=186e2fd9';
import { buildingEdges, solveBuilding } from './building-engine.js?v=eb5f8b5b';
import { catalog, coilTypes, kind } from './catalog.js?v=860c7d7e';
import { resolveBond } from './earthing.js?v=057799ee';
import { supplySystems } from './supply-systems.js?v=9622e551';
import { circuitNotices } from './circuit-notices.js?v=de442796';
import { clearShort } from './short-circuit.js?v=b630ec45';
import { checkProtection, peTerminals } from './protection-checks.js?v=40c3d17f';
import { advancePlant, plantContacts, solvePlant, equipment } from './plant-model.js?v=a4237a3a';
const sourceNames = {
  positive: 'DC+',
  negative: 'DC-',
  l1: 'L1',
  l2: 'L2',
  l3: 'L3',
  neutral: 'N',
  earthRod: 'PE',
};
export function initialRuntime() {
  return {
    time: 0,
    tags: Object.create(null),
    manual: {},
    devices: {},
    powered: {},
    potentials: {},
    frames: {},
    motorStates: {},
    faults: [],
    notices: [],
    events: [],
    status: 'stopped',
  };
}
const key = (c, i) => c.id + ':' + i;
function closed(c, rt, tags) {
  const v = rt.manual[c.id] ?? c.initial ?? false;
  switch (kind(c)) {
    case 'no':
    case 'contact2':
    case 'contact3':
    case 'contact4':
      return !!tags[c.tag];
    case 'nc':
      return !tags[c.tag];
    case 'buttonNC':
    case 'limitNC':
      return !v;
    default:
      return !!v;
  }
}
function graph(doc, rt, tags, instrumentOutputs) {
  const adj = new Map(),
    frames = {},
    timedDevices = {},
    plantDrive = {}; // A timer relay's contacts are timed by its coil: a delayed contact under a timer coil must not add a second delay.
  const timerCoilTags = new Set(
    doc.components.filter((x) => ['ton', 'toff', 'tontoff'].includes(kind(x))).map((x) => x.tag),
  );
  const edge = (a, b, directed = false) => {
    if (!adj.has(a)) adj.set(a, new Set());
    adj.get(a).add(b);
    if (!directed) edge(b, a, true);
  };
  for (const c of doc.components)
    for (let i = 0; i < catalog[c.type].terminals.length; i++) adj.set(key(c, i), new Set());
  for (const w of doc.wires) if (adj.has(w.from) && adj.has(w.to)) edge(w.from, w.to);
  const arrowGroups = new Map();
  for (const c of doc.components) {
    const d = catalog[c.type],
      k = kind(c);
    if (d.shape === 'terminalBlock') {
      for (let i = 0; i < d.poles; i++) edge(key(c, i), key(c, i + d.poles));
    }
    if (d.shape === 'commercial')
      commercialEdges(c, instrumentOutputs[c.id], (a, b, directed) =>
        edge(key(c, a), key(c, b), directed),
      );
    buildingEdges(c, rt, edge);
    plantContacts(c, rt.plant, edge);
    if (d.reference) {
      const r = d.reference,
        t = r.info.type;
      let frame = Number(rt.plant?.[c.id]?.active ?? rt.manual[c.id] ?? c.initial ?? 0);
      if (t === 'relayContact') {
        frame = tags[c.tag] ? 1 : 0;
        if (r.info.timerType && !timerCoilTags.has(c.tag)) {
          timedDevices[c.id] = output(
            { ...c, type: r.info.timerType === 'delayOn' ? 'ton' : 'toff' },
            !!tags[c.tag],
            rt.devices[c.id] || {},
            rt.time,
          );
          frame = timedDevices[c.id].output ? 1 : 0;
        }
      }
      frames[c.id] = frame;
      for (const contact of r.contacts) {
        const enabled = contact.enableFrames?.split(',').map(Number) || [1];
        if (enabled[frame]) {
          const a = d.nodeIds.indexOf(contact.nodeId1),
            b = d.nodeIds.indexOf(contact.nodeId2);
          if (a >= 0 && b >= 0) edge(key(c, a), key(c, b));
        }
      }
      if (t === 'junction') for (let i = 1; i < d.terminals.length; i++) edge(key(c, 0), key(c, i));
      if (t === 'diode') edge(key(c, 0), key(c, 1), true);
      if (t === 'arrow') {
        const first = arrowGroups.get(c.tag);
        if (first) edge(first, key(c, 0));
        else arrowGroups.set(c.tag, key(c, 0));
      }
      continue;
    }
    if (['changeover', 'relayChangeover'].includes(k)) {
      const on = k === 'changeover' ? (rt.manual[c.id] ?? c.initial) : tags[c.tag];
      edge(key(c, 0), key(c, on ? 2 : 1));
    } else if (['mixed', 'relayMixed', 'crossover'].includes(k)) {
      const on = k === 'relayMixed' ? tags[c.tag] : (rt.manual[c.id] ?? c.initial);
      if (k === 'crossover') {
        edge(key(c, 0), key(c, on ? 3 : 2));
        edge(key(c, 1), key(c, on ? 2 : 3));
      } else edge(key(c, on ? 0 : 1), key(c, on ? 2 : 3));
    } else if (k === 'diode') edge(key(c, 0), key(c, 1), true);
    else if (
      [
        'switch',
        'buttonNO',
        'buttonNC',
        'estop',
        'limit',
        'limitNC',
        'level',
        'pressure',
        'temperature',
        'flow',
        'no',
        'nc',
        'overload',
        'fuse',
        'breaker',
        'breaker2',
        'breaker3',
        'switch2',
        'switch3',
        'switch4',
        'contact2',
        'contact3',
        'contact4',
      ].includes(k) &&
      closed(c, rt, tags)
    )
      for (let i = 0; i < d.poles; i++) edge(key(c, i), key(c, i + d.poles));
  }
  const potentials = {},
    sourceSeeds = [];
  const reverse = new Map([...adj.keys()].map((k) => [k, new Set()]));
  for (const [a, bs] of adj) for (const b of bs) reverse.get(b)?.add(a);
  const reach = (a, b) => {
    const seen = new Set(),
      q = [a];
    while (q.length) {
      const p = q.pop();
      if (p === b) return true;
      if (seen.has(p)) continue;
      seen.add(p);
      q.push(...(adj.get(p) || []));
    }
    return false;
  };
  for (const c of doc.components) {
    const d = catalog[c.type],
      r = d.reference;
    if (r) {
      if (r.info.type === 'source')
        for (const [i, n] of (r.nodes[0]?.nodes || []).entries()) {
          const name = {
            plus: 'DC+',
            negative: 'DC-',
            l1: 'L1',
            l2: 'L2',
            l3: 'L3',
            n: 'N',
            pe: 'PE',
            gnd: 'PE',
          }[n.value?.toLowerCase()];
          if (name) sourceSeeds.push([key(c, i), name]);
        }
      if (r.info.type === 'generator') {
        const position = Number(rt.manual[c.id] ?? c.initial ?? 0),
          on = position === 1 || (position === 0 && reach(key(c, 4), key(c, 5)));
        frames[c.id] = on ? 1 : 0;
        if (on) ['L1', 'L2', 'L3', 'N'].forEach((v, i) => sourceSeeds.push([key(c, i), v]));
      }
      continue;
    }
    const sources =
      c.type === 'battery'
        ? ['DC+', 'DC-']
        : c.type === 'generator'
          ? ['L1', 'L2', 'L3', 'N']
          : sourceNames[c.type]
            ? [sourceNames[c.type]]
            : [];
    sources.forEach((name, i) => sourceSeeds.push([key(c, i), name]));
  }
  const propagate = (node, name) => {
    const network = ['DC-', 'N'].includes(name) ? reverse : adj;
    const seen = new Set(),
      queue = [node];
    while (queue.length) {
      const node = queue.pop();
      if (seen.has(node)) continue;
      seen.add(node);
      (potentials[node] ??= new Set()).add(name);
      for (const next of network.get(node) || []) queue.push(next);
    }
  };
  sourceSeeds.forEach(([node, name]) => propagate(node, name));
  // Sources that depend on other sources: DC supplies, control transformers and the outputs of
  // timed switches. Any of them can feed another, so they are worked out together.
  const derived = [], // [terminal, potential] of every energised output
    secondaries = []; // [X1, X2] of every energised control transformer
  const mains = sourceSeeds.filter(([, n]) => !/^DC/.test(n)).map(([k]) => k);
  let sameSystem = supplySystems(adj, reverse, mains, secondaries);
  const single = (k) => (potentials[k]?.size === 1 ? [...potentials[k]][0] : null),
    isPhase = (p) => /^L[123]$/.test(p || '');
  const AC = ['L1', 'L2', 'L3', 'N', 'PE'];
  const across = (a, b) => {
    for (const x of potentials[a] || [])
      for (const y of potentials[b] || [])
        if (
          x !== y &&
          ((x === 'DC+' && y === 'DC-') ||
            (x === 'DC-' && y === 'DC+') ||
            (AC.includes(x) &&
              AC.includes(y) &&
              // TN-C-S: N and PE are bonded at the main board, so there is no voltage between them.
              !(['N', 'PE'].includes(x) && ['N', 'PE'].includes(y)) &&
              sameSystem(a, b)))
        )
          return true;
    return false;
  };
  const enabledSupplies = new Set(),
    done = new Set();
  const energise = (outputs) => {
    derived.push(...outputs);
    outputs.forEach(([k, name]) => propagate(k, name));
  };
  for (let changed = true; changed;) {
    changed = false;
    for (const c of doc.components) {
      if (done.has(c.id)) continue;
      const t = catalog[c.type].reference?.info.type,
        at = (i) => key(c, i);
      if (['photoSwitch', 'timeSwitch', 'pirSwitch'].includes(c.type)) {
        if (
          !(rt.manual[c.id] ?? c.initial) ||
          !isPhase(single(at(0))) ||
          single(at(1)) !== 'N' ||
          !sameSystem(at(0), at(1))
        )
          continue;
        edge(at(0), at(2));
        reverse.get(at(0)).add(at(2));
        reverse.get(at(2)).add(at(0));
        [...sourceSeeds, ...derived].forEach(([k, name]) => propagate(k, name));
      } else if (t === 'powerSupply2') {
        if (!across(at(0), at(2))) continue;
        enabledSupplies.add(c.id);
        energise([
          [at(1), 'DC+'],
          [at(3), 'DC-'],
        ]);
      } else if (t === 'powerSupply') {
        if (!across(at(0), at(2)) && !across(at(4), at(2))) continue;
        enabledSupplies.add(c.id);
        energise([
          [at(1), 'DC+'],
          [at(3), 'DC+'],
          [at(5), 'DC-'],
          [at(7), 'DC-'],
        ]);
      } else if (c.type === 'controlTransformer') {
        // A 400 V phase-to-phase primary feeds an isolated 230 V secondary: X1 = L1, X2 = N.
        const a = single(at(0)),
          b = single(at(1));
        if (!isPhase(a) || !isPhase(b) || a === b || !sameSystem(at(0), at(1))) continue;
        secondaries.push([at(2), at(3)]);
        energise([
          [at(2), 'L1'],
          [at(3), 'N'],
        ]);
      } else continue;
      done.add(c.id);
      changed = true;
      sameSystem = supplySystems(adj, reverse, mains, secondaries);
    }
  }
  const acSeeds = [...sourceSeeds, ...derived.filter(([, n]) => !/^DC/.test(n))];
  const faults = resolveBond(doc, { adj, potentials, sourceSeeds: acSeeds }),
    bonded = new Set(faults.map((f) => f.node.split(':')[0]));
  for (const [node, p] of Object.entries(potentials))
    if (p.size > 1) faults.push({ node, message: 'ลัดวงจร: ' + [...p].join(' ↔ ') });
  const powered = {},
    motorStates = {};
  for (const c of doc.components) {
    const d = catalog[c.type],
      k = kind(c),
      a = potentials[key(c, 0)] || new Set(),
      b = potentials[key(c, 1)] || new Set();
    let on = across(key(c, 0), key(c, 1));
    if (c.type === 'motor3') {
      const ps = [0, 1, 2].map((i) => potentials[key(c, i)] || new Set());
      on =
        ['L1', 'L2', 'L3'].every((p) => ps.some((s) => s.has(p))) && ps.every((p) => p.size === 1);
    }
    // A terminal in another AC system than the part's first live AC terminal supplies nothing.
    const first = d.terminals.map((_, i) => key(c, i)).find((k) => AC.includes(single(k))),
      phaseAt = (i) => {
        const p = single(key(c, i));
        return AC.includes(p) && !sameSystem(first, key(c, i)) ? null : p;
      },
      validPhaseSet = (ids) =>
        new Set(ids.map(phaseAt)).size === 3 &&
        ids.every((i) => ['L1', 'L2', 'L3'].includes(phaseAt(i))),
      direction = (ids) => {
        const nums = ids.map((i) => ['L1', 'L2', 'L3'].indexOf(phaseAt(i)));
        let inv = 0;
        for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) if (nums[i] > nums[j]) inv++;
        return inv % 2 ? 2 : 1;
      };
    if (d.shape === 'commercial') {
      const state = commercialState(c, phaseAt, rt.plant?.[c.id]?.active);
      powered[c.id] = state.on;
      motorStates[c.id] = state.text;
    } else if (equipment[c.type])
      solvePlant(c, rt.plant, phaseAt, plantDrive, frames, powered, motorStates, faults);
    else if (d.supply === '3~') {
      const phases = [0, 1, 2];
      on = validPhaseSet(phases);
      const frame = on ? direction(phases) : 0;
      powered[c.id] = on;
      frames[c.id] = frame;
      motorStates[c.id] = on
        ? frame === 1
          ? d.activeText + ' · หมุนตามลำดับเฟส'
          : 'หมุนกลับทิศ'
        : 'หยุด · ต้องมี L1, L2, L3 ครบที่ U/V/W';
    } else if (d.shape === 'applicationLoad') {
      const validPair = (first, second) => phaseAt(0) === first && phaseAt(1) === second;
      on =
        d.supply === 'DC'
          ? validPair('DC+', 'DC-')
          : ['L1', 'L2', 'L3'].some((phase) => validPair(phase, 'N'));
      powered[c.id] = on;
      frames[c.id] = Number(on);
    }
    if (k === 'motorSCL4') {
      // The manual's U1-Z1 / U2-Z2 connection is CCW viewed from the drive end.
      // Windings are loads, never graph edges: joining opposite supply nets would short them.
      const [u1, u2, z1, z2] = [0, 1, 2, 3].map(phaseAt),
        valid = ([x, y]) =>
          !!x && !!y && ((/^L[123]$/.test(x) && y === 'N') || (x === 'N' && /^L[123]$/.test(y)));
      const same = u1 === z1 && u2 === z2,
        opposite = u1 === z2 && u2 === z1;
      on = valid([u1, u2]) && valid([z1, z2]) && (same || opposite);
      frames[c.id] = on ? (same ? 1 : 2) : 0;
      motorStates[c.id] = on
        ? same
          ? 'ทวนเข็ม CCW · มองจากด้านเพลาขับ'
          : 'ตามเข็ม CW · มองจากด้านเพลาขับ'
        : 'หยุด · ต้องจ่าย AC ครบทั้งขดหลัก U1/U2 และขดช่วย Z1/Z2';
    }
    if (d.reference) {
      const t = d.reference.info.type;
      if (t === 'motorDc') {
        on = across(key(c, 0), key(c, 1)) && [...a, ...b].every((p) => p.startsWith('DC'));
        frames[c.id] = on ? (a.has('DC+') ? 1 : 2) : 0;
        motorStates[c.id] = on ? (a.has('DC+') ? 'หมุนทวนเข็ม' : 'หมุนตามเข็ม') : 'หยุด';
      }
      if (t === 'motor3ph' && d.reference.info.motorType !== 'singleMotor') {
        const top = validPhaseSet([0, 1, 2]),
          bottom = validPhaseSet([3, 4, 5]),
          lowerJoined = reach(key(c, 3), key(c, 4)) && reach(key(c, 4), key(c, 5)),
          upperJoined = reach(key(c, 0), key(c, 1)) && reach(key(c, 1), key(c, 2));
        // Terminals of a winding end that carry any potential: they are not floating.
        const names = d.reference.nodes[0].nodes.map((n) => n.tag),
          live = (ids) => ids.filter((i) => potentials[key(c, i)]?.size),
          list = (ids) => ids.map((i) => names[i]).join(', '),
          links = (ids) =>
            ids.filter((i) => ids.some((j) => j !== i && reach(key(c, i), key(c, j))));
        // Two-speed motors: feeding one set of ends while the other set is live is never a speed.
        const bothFed = (idle) =>
          faults.push({
            node: key(c, live(idle)[0]),
            message: `${c.tag || d.name}: มีไฟที่ ${list(live(idle))} ขณะป้อนไฟที่ ${list([0, 1, 2, 3, 4, 5].filter((i) => !idle.includes(i)))} · ห้ามป้อนสองชุดพร้อมกัน ปลดสายที่ ${list(live(idle))}`,
          });
        let state = 0;
        if (k === 'motor3') state = top ? direction([0, 1, 2]) : 0;
        if (k === 'motorStar') {
          const star = top && lowerJoined && [3, 4, 5].every((i) => !phaseAt(i)),
            delta =
              top &&
              bottom &&
              [
                [0, 4],
                [1, 5],
                [2, 3],
              ].every(([i, j]) => across(key(c, i), key(c, j)));
          state = star ? direction([0, 1, 2]) : delta ? direction([0, 1, 2]) + 2 : 0;
          motorStates[c.id] = star
            ? 'STAR · สตาร์'
            : delta
              ? 'DELTA · เดลตา'
              : 'หยุด / ต่อขดลวดยังไม่ครบ';
        }
        if (k === 'motorTwoSpeeds') {
          const spare = top ? [3, 4, 5] : [0, 1, 2],
            clash = (top || bottom) && live(spare).length > 0;
          state = clash ? 5 : top ? direction([0, 1, 2]) : bottom ? direction([3, 4, 5]) + 2 : 0;
          if (clash) bothFed(spare);
          motorStates[c.id] =
            state === 5
              ? 'จ่ายไฟสองชุดพร้อมกัน'
              : state > 2
                ? 'ความเร็วสูง'
                : state
                  ? 'ความเร็วต่ำ'
                  : 'หยุด';
        }
        if (k === 'motorDahlander') {
          const spare = top ? [3, 4, 5] : [0, 1, 2],
            clash = (top || bottom) && live(spare).length > 0,
            low = top && !clash && !links([3, 4, 5]).length,
            high = bottom && !clash && upperJoined;
          if (clash) bothFed(spare);
          state = low ? direction([0, 1, 2]) : high ? direction([3, 4, 5]) + 2 : 0;
          motorStates[c.id] = low
            ? 'ความเร็วต่ำ Δ'
            : high
              ? 'ความเร็วสูง YY'
              : clash
                ? 'หยุด · มีไฟทั้งสองชุดพร้อมกัน'
                : top
                  ? `หยุด · ความเร็วต่ำต้องปล่อย U2 V2 W2 ลอย · ${list(links([3, 4, 5]))} ต่อถึงกันอยู่`
                  : bottom
                    ? 'หยุด · ความเร็วสูงต้องลัด U1 V1 W1 เข้าด้วยกัน'
                    : 'หยุด / ตรวจการต่อขดลวด';
        }
        on = state > 0 && state < 5;
        frames[c.id] = state;
      }
      if (k === 'phase') {
        on = validPhaseSet([0, 1, 2]);
        frames[c.id] = on ? 1 : 0;
      }
      if (['powerSupply', 'powerSupply2'].includes(t)) on = enabledSupplies.has(c.id);
      if (t === 'generator') on = frames[c.id] === 1;
      if (
        ![
          'switch',
          'button',
          'relayContact',
          'source',
          'junction',
          'arrow',
          'text',
          'diode',
          'generator',
          'motorDc',
          'motor3ph',
        ].includes(t)
      )
        frames[c.id] = on ? 1 : 0;
      if (t === 'motor3ph' && d.reference.info.motorType === 'singleMotor') {
        const windings = [phaseAt(0), phaseAt(1)];
        const ac = (value) => ['L1', 'L2', 'L3', 'N'].includes(value);
        on = windings.every(ac) && windings[0] !== windings[1];
        frames[c.id] = on ? 1 : 0;
        windings.forEach((value, i) => {
          if (value === 'PE')
            faults.push({ node: key(c, i), message: 'ขดลวดมอเตอร์ 1 เฟสต่อกับ PE · ตรวจสายที่ขั้วขดลวด' });
          if (value === 'DC+' || value === 'DC-')
            faults.push({
              node: key(c, i),
              message: 'ขดลวดมอเตอร์ AC 1 เฟสได้รับไฟ DC · ตรวจแหล่งจ่าย',
            });
        });
      }
      if (k === 'blinkLamp')
        frames[c.id] = on && Math.floor(rt.time / Math.max(0.05, c.delay || 0.5)) % 2 === 0 ? 1 : 0;
      if (
        coilTypes.has(c.type) ||
        ['load', 'motor3ph', 'motorDc', 'generator', 'powerSupply', 'powerSupply2'].includes(t)
      )
        powered[c.id] = on;
    } else if (
      coilTypes.has(c.type) ||
      ['lamp', 'blinkLamp', 'buzzer', 'motor', 'motor3', 'motorSCL4', 'solenoid'].includes(k)
    )
      powered[c.id] = on;
  }
  const buildingStates = solveBuilding(doc, rt, {
    adj,
    potentials,
    reach,
    powered,
    frames,
    timedDevices,
    sourceSeeds: acSeeds,
    sameSystem,
    bonded,
  });
  // After solveBuilding: building loads set powered[] there.
  checkProtection(doc, {
    adj,
    potentials,
    powered,
    faults,
    kind,
    sourceSeeds: acSeeds,
    sameSystem,
  });
  return {
    notices: circuitNotices(doc, { adj, potentials, powered, kind, peTerminals }),
    buildingStates,
    plantDrive,
    potentials: Object.fromEntries(Object.entries(potentials).map(([k, v]) => [k, [...v]])),
    powered,
    faults,
    frames,
    motorStates,
    timedDevices,
  };
}
function output(c, powered, previous, time) {
  c = { ...c, type: kind(c) };
  const d = { ...previous };
  const rising = powered && !d.input;
  if (powered && !d.input) d.since = time;
  if (!powered && d.input) d.fell = time;
  let value = powered;
  const delay = Math.max(0.05, Number(c.delay) || 0.05);
  if (c.type === 'ton') value = powered && time - (d.since ?? time) >= delay - 1e-8;
  if (c.type === 'toff') value = powered || (d.fell !== undefined && time - d.fell < delay - 1e-8);
  if (c.type === 'tontoff') {
    if (powered) value = time - (d.since ?? time) >= delay - 1e-8;
    else value = !!d.held && d.fell !== undefined && time - d.fell < delay - 1e-8;
    if (powered) d.held = value;
  }
  if (c.type === 'toggleRelay') value = rising ? !d.output : !!d.output;
  if (c.type === 'pulse') {
    if (rising) d.until = time + delay;
    value = time < (d.until ?? 0);
  }
  if (c.type === 'flasher')
    value = powered && Math.floor((time - (d.since ?? time) + 1e-8) / delay) % 2 === 0;
  if (c.type === 'counter') {
    if (rising) d.count = (d.count || 0) + 1;
    value = (d.count || 0) >= Math.max(1, c.preset || 1);
  }
  d.input = powered;
  d.output = !!value;
  return d;
}
export function step(doc, rt, dt = 0) {
  rt = { ...rt, plant: advancePlant(doc, rt, Math.max(0, dt)) };
  const time = rt.time + Math.max(0, dt);
  let tags = Object.assign(Object.create(null), rt.tags),
    solved,
    devices = {},
    stable = false;
  const seen = new Set();
  let faults = [];
  const instruments = doc.components.filter((c) => c.type === 'rm17' || c.type === 'e3z');
  let instrumentOutputs = Object.fromEntries(instruments.map((c) => [c.id, !!rt.powered[c.id]]));
  for (let iteration = 0; iteration < 64; iteration++) {
    solved = graph(doc, { ...rt, time }, tags, instrumentOutputs);
    const nextOutputs = Object.fromEntries(instruments.map((c) => [c.id, !!solved.powered[c.id]]));
    const outputsStable = instruments.every((c) => instrumentOutputs[c.id] === nextOutputs[c.id]);
    instrumentOutputs = nextOutputs;
    if (outputsStable && solved.faults.length) {
      // Breakers and fuses ahead of a short circuit and tripped RCDs open, all in the same
      // moment; what one of them leaves behind may still trip the next.
      const trips = [];
      let manual = rt.manual;
      const solve = (m) => graph(doc, { ...rt, time, manual: m }, tags, instrumentOutputs);
      for (let k = 0; k < 8 && solved.faults.length; k++) {
        const found = (clearShort(doc, { ...rt, time, manual }, solved, solve) || []).map((d) => ({
          node: d.nodes[0],
          nodes: d.nodes,
          trip: d.id,
          way: d.way,
          value: d.value,
          message: `${d.name} ${d.fuse ? 'ขาด' : 'ทริป'}: ลัดวงจร ${d.text} · หยุดจำลองแล้วแก้จุดที่ลัด${d.fuse ? 'ก่อนเปลี่ยนฟิวส์' : 'ก่อนสับขึ้นใหม่'}`,
        }));
        found.push(...solved.faults.filter((f) => f.trip && !found.some((x) => x.trip === f.trip)));
        if (!found.length) break;
        trips.push(...found);
        manual = { ...manual, ...Object.fromEntries(found.map((f) => [f.trip, f.value ?? 0])) };
        solved = solve(manual); // the circuit behind the opened devices has lost its supply
      }
      // The last setting of a device counts for all its messages (two ways of a consumer unit).
      for (const f of trips) f.value = manual[f.trip];
      // Faults that the opened devices have cleared are over; the others still stop the run.
      faults = [...trips, ...solved.faults.filter((f) => !f.trip)];
      break;
    }
    const next = Object.create(null);
    devices = { ...solved.timedDevices };
    for (const c of doc.components)
      if (coilTypes.has(c.type)) {
        const p = !!solved.powered[c.id];
        devices[c.id] = output(c, p, rt.devices[c.id] || {}, time);
        if (c.type === 'latchSet' || c.type === 'latchReset') continue;
        next[c.tag] = !!next[c.tag] || devices[c.id].output;
      }
    for (const c of doc.components) {
      const r = catalog[c.type].reference;
      if (r?.info.type === 'switch' && r.info.indexAuxFrame !== undefined)
        next[c.tag] = !!(rt.plant?.[c.id]?.active ?? rt.manual[c.id] ?? c.initial ?? 0);
    }
    const latches = doc.components.filter((c) => c.type === 'latchSet' || c.type === 'latchReset');
    for (const c of latches) next[c.tag] = tags[c.tag] ?? false;
    for (const c of latches) if (solved.powered[c.id] && c.type === 'latchSet') next[c.tag] = true;
    for (const c of latches)
      if (solved.powered[c.id] && c.type === 'latchReset') next[c.tag] = false;
    const signature = JSON.stringify(Object.entries(next).sort());
    if (outputsStable && signature === JSON.stringify(Object.entries(tags).sort())) {
      tags = next;
      stable = true;
      break;
    }
    const combined = signature + JSON.stringify(nextOutputs);
    if (seen.has(combined)) {
      faults = [{ message: 'วงจรสั่น: หน้าสัมผัสสลับสถานะไม่คงที่ โปรดตรวจวงจรป้อนกลับ' }];
      break;
    }
    seen.add(combined);
    tags = next;
  }
  if (!stable && !faults.length) faults = [{ message: 'วงจรไม่ลู่เข้าสู่สถานะคงที่' }];
  const events = [...rt.events];
  for (const c of doc.components)
    if (
      coilTypes.has(c.type) &&
      !!rt.tags[c.tag] !== !!tags[c.tag] &&
      !events.some((e) => e.time === time && e.tag === c.tag)
    )
      events.push({ time, tag: c.tag, on: !!tags[c.tag] });
  return {
    ...rt,
    time,
    tags,
    devices,
    plantDrive: solved?.plantDrive || {},
    powered: solved?.powered || {},
    potentials: solved?.potentials || {},
    frames: solved?.frames || {},
    motorStates: solved?.motorStates || {},
    buildingStates: solved?.buildingStates || {},
    faults,
    notices: faults.length ? [] : solved?.notices || [],
    events: events.slice(-120),
    status: faults.length ? 'fault' : 'running',
  };
}
// The student's run: a device that trips opens by itself and the rest of the circuit goes on.
// rt.trips keeps the message until the device is switched on again or the run is reset.
export function runStep(doc, rt, dt = 0) {
  let next = step(doc, rt, dt);
  for (let i = 0; i < 6 && next.faults.length && next.faults.every((f) => f.trip); i++) {
    const trips = next.faults;
    next = step(
      doc,
      {
        ...next,
        manual: {
          ...next.manual,
          ...Object.fromEntries(trips.map((f) => [f.trip, f.value ?? 0])),
        },
        trips: [
          ...(next.trips || []).filter(
            (t) => !trips.some((f) => f.trip === t.trip && f.way === t.way),
          ),
          ...trips,
        ],
      },
      0,
    );
  }
  return next;
}
export function validateDocument(doc) {
  if (
    !doc ||
    doc.format !== 'relaylab' ||
    doc.version !== 1 ||
    typeof doc.name !== 'string' ||
    doc.name.length > 100 ||
    !Array.isArray(doc.components) ||
    !Array.isArray(doc.wires)
  )
    throw Error('ไฟล์นี้ไม่ใช่โครงการ RelayLab เวอร์ชัน 1');
  if (doc.components.length > 5000 || doc.wires.length > 20000)
    throw Error('ไฟล์ใหญ่เกินขีดจำกัดการนำเข้าเพื่อป้องกันเบราว์เซอร์ค้าง');
  const ids = new Set(),
    ports = new Set();
  for (const c of doc.components) {
    if (
      !Object.hasOwn(catalog, c.type) ||
      typeof c.id !== 'string' ||
      c.id.length > 100 ||
      c.id.includes(':') ||
      ids.has(c.id) ||
      !Number.isFinite(c.x) ||
      !Number.isFinite(c.y) ||
      Math.abs(c.x) > 1e6 ||
      Math.abs(c.y) > 1e6 ||
      !Number.isFinite(c.rotation) ||
      typeof c.tag !== 'string' ||
      c.tag.length > 100 ||
      typeof c.label !== 'string' ||
      c.label.length > 1000 ||
      !Number.isFinite(c.delay) ||
      c.delay < 0 ||
      !Number.isFinite(c.preset) ||
      c.preset < 1 ||
      !/^#[0-9a-f]{6}$/i.test(c.color) ||
      (c.fontSize !== undefined &&
        (!Number.isFinite(c.fontSize) || c.fontSize < 10 || c.fontSize > 72)) ||
      (c.initial !== undefined &&
        typeof c.initial !== 'boolean' &&
        (!Number.isInteger(c.initial) ||
          c.initial < 0 ||
          c.initial > (c.type === 'consumerUnit6' ? 127 : c.type === 'twoGangSwitch' ? 3 : 2)))
    )
      throw Error('ข้อมูลอุปกรณ์ไม่ถูกต้อง');
    ids.add(c.id);
    catalog[c.type].terminals.forEach((_, i) => ports.add(key(c, i)));
  }
  for (const w of doc.wires) {
    if (
      typeof w.id !== 'string' ||
      ids.has(w.id) ||
      !ports.has(w.from) ||
      !ports.has(w.to) ||
      w.from === w.to ||
      !Array.isArray(w.points) ||
      w.points.some(
        (p) =>
          !Number.isFinite(p.x) ||
          !Number.isFinite(p.y) ||
          Math.abs(p.x) > 1e6 ||
          Math.abs(p.y) > 1e6,
      )
    )
      throw Error('ข้อมูลสายไฟไม่ถูกต้อง');
    ids.add(w.id);
    if (w.own !== true || !w.points.length) delete w.own;
  }
  if (!isCode(doc.code)) delete doc.code;
  return doc;
}
