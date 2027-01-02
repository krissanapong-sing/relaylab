import {
  many,
  helpIcons,
  exampleCard,
  partHero,
  partTools,
  emptyNote,
  askReplace,
  setupMenu,
  screenSizes,
  nameBesidePort,
  NOTHING_SELECTED,
} from './shared-ui.js?v=cb406239';
import { askStudent, handInName, titleBlock } from './student-name.js?v=da912dda';
import { showExport } from './export-dialog.js?v=ff4418bd';
import { keepCode } from './circuit-code.js?v=8258b0ae';
import { bendsAround, crosses, symbolBoxes } from './wire-avoid.js?v=d2eca98d';
import {
  TYPES,
  FIELDS,
  GROUPS,
  LIBRARY,
  createPart,
  withProperty,
  mirrorPart,
  isMirrored,
  pipeDash,
  coilConflicts,
  nextLabel,
  STORE,
  emptyDoc,
  validateDoc,
  portPoint,
  portEnabled,
  portLabel,
  key,
} from './hydraulic-model.js?v=a81e9d33';
import { symbol, targets, esc } from './hydraulic-symbols.js?v=7b6d0dbf';
import {
  wireRoute,
  routePath,
  dragSegment,
  dragBend,
  addDogleg,
  nearestSegment,
  simplifyRoute,
  snapToGrid,
} from './wire-routing.js?v=cc7fc65c';
import { EXAMPLES, exampleSession } from './hydraulic-examples.js?v=1ac898aa';
import {
  simulation,
  reliefSetting,
  flowingPipes,
  colours,
  pipeColour,
} from './hydraulic-runtime.js?v=730d005f';
const examples = exampleSession();
const $ = (id) => document.getElementById(id),
  svg = $('canvas');
let branching = false;
let sim = null,
  frame,
  previous,
  probe,
  lastPlot,
  lastWarnings = '',
  board = null; // open 3D board
const holds = new Map();
for (const el of document.querySelectorAll('[data-colour]'))
  el.style.setProperty('--colour', colours[el.dataset.colour]);

function simulationControls() {
  const running = sim?.running;
  const label = running ? 'พักจำลอง' : sim ? 'จำลองต่อ' : 'เริ่มจำลอง';
  const button = $('runBtn');
  button.title = label;
  button.setAttribute('aria-label', label);
  button.querySelector('span').textContent = label;
  button.querySelector('use').setAttribute('href', running ? '#ui-pause' : '#ui-play');
  $('legend').hidden = !sim;
  document.body.classList.toggle('simulating', !!sim);
  $('boardRun').textContent = running ? 'Pause' : 'Run';
}
function resetSimulation() {
  cancelAnimationFrame(frame);
  sim = null;
  holds.clear();
  probe = null;
  lastPlot = null;
  lastWarnings = '';
  status('');
  simulationControls();
  plot();
}
$('resetBtn').onclick = () => {
  resetSimulation();
  controls();
  render();
};
// Step: 0.1 s at a time, pausing first, to follow a sequence.
$('stepBtn').onclick = () => {
  if (sim?.running) {
    sim.pause();
    holds.clear();
    cancelAnimationFrame(frame);
  } else if (!sim) startSimulation();
  sim.step(0.1);
  controls();
  render();
  plot();
};
function startSimulation() {
  group.clear();
  if (!doc.components.some((c) => c.id === selection)) selection = null;
  setMode('select');
  status('');
  sim = simulation(doc);
}
$('runBtn').onclick = () => {
  if (sim?.running) {
    sim.pause();
    holds.clear();
    cancelAnimationFrame(frame);
  } else {
    if (!sim) startSimulation();
    sim.run();
    previous = performance.now();
    frame = requestAnimationFrame(tick);
  }
  controls();
  render();
};
function tick(now) {
  const dt = (now - previous) / 1000;
  previous = now;
  sim.advance(dt, Number($('speed').value));
  if (!board) paintSimulation();
  frame = requestAnimationFrame(tick);
}
function paintSimulation() {
  const s = sim.state;
  const live = {
    state: s,
    pressed: sim.pressed,
    latched: sim.latched,
    off: sim.off,
    scale: view.scale,
    relief: reliefSetting(doc),
  };
  const flowing = s.flow ? flowingPipes(doc, s) : new Set();
  // Leave the canvas, hit areas and inspector intact during animation.
  const wires = $('scene').querySelectorAll('[data-wire]');
  doc.wires.forEach((w, i) => {
    const stroke = pipeColour(s.pressure?.[key(...w.a)] || 0, flowing.has(w), live.relief);
    const path = wires[i].lastElementChild;
    if (path.getAttribute('stroke') !== stroke) path.setAttribute('stroke', stroke);
  });
  const parts = $('scene').querySelectorAll('[data-part]');
  doc.components.forEach((c, i) => {
    const id = c.id;
    if (!s.cell[id] && !(id in s.x) && !READOUT.includes(c.type) && !DRIVES.includes(c.type))
      return;
    const el = parts[i];
    const reading =
      c.type === 'gauge'
        ? (s.pressure?.[key(id, 0)] || 0).toFixed(1) + ' bar'
        : c.type === 'motor'
          ? Math.round(s.n[id] || 0) + ' rpm'
          : c.type === 'semiRotary'
            ? Math.round(s.angle[id] || 0) + '°'
            : c.type === 'differentialGauge'
              ? ((s.pressure?.[key(id, 0)] || 0) - (s.pressure?.[key(id, 1)] || 0)).toFixed(1) +
                ' bar'
              : c.type === 'pressureIndicator'
                ? (s.pressure?.[key(id, 0)] || 0) > c.pressure
                  ? 'ON'
                  : 'OFF'
                : c.type === 'flowMeter'
                  ? Math.abs(s.flow?.[id] || 0).toFixed(1) + ' L/min'
                  : id in s.x
                    ? s.x[id].toFixed(1) + ' mm'
                    : '';
    const stamp = [
      reading,
      s.angle[id],
      s.cell[id],
      live.pressed[id + ':left'],
      live.pressed[id + ':right'],
      live.off[id],
    ].join('/');
    if (el.dataset.live === stamp) return;
    el.dataset.live = stamp;
    el.querySelector('.sym').innerHTML = symbol(c, live);
    if (reading) {
      const label = el.querySelector('.part-tag');
      label.textContent = tag(c) + ' · ' + reading;
    }
  });
  $('timeLabel').textContent = `Time ${s.t.toFixed(2)} s`;
  if (probe && !$('status').hidden)
    $('status').textContent =
      probe.label + ' · ' + (s.pressure?.[probe.port] || 0).toFixed(2) + ' bar';
  const warnings = (s.warnings || []).join('\n');
  if (warnings !== lastWarnings) {
    lastWarnings = warnings;
    updateWarnings();
  }
  if (!$('diagram').hidden && lastPlot !== sim.samples.at(-1)) plot();
}
function plot() {
  if ($('diagram').hidden) return;
  const samples = sim?.samples || [];
  lastPlot = samples.at(-1);
  const end = Math.max(20, lastPlot?.t || 0),
    start = end - 20;
  const width = Math.max(300, $('diagramPlot').clientWidth - 24);
  const X = (t) => 56 + ((t - start) * (width - 90)) / 20;
  $('diagramPlot').innerHTML =
    doc.components
      .filter((c) => ['single', 'double'].includes(c.type))
      .map((c) => {
        const y = (x) => 64 - (52 * x) / c.stroke;
        const points = samples
          .map((p) => X(p.t).toFixed(1) + ',' + y(p.x[c.id]).toFixed(1))
          .join(' ');
        return `<div><b>${esc(tag(c))}</b> · ${(lastPlot?.x[c.id] || 0).toFixed(1)} mm</div>
      <svg width="100%" height="86" viewBox="0 0 ${width} 86" fill="currentColor">
      <text x="46" y="16" text-anchor="end">${c.stroke}</text><text x="46" y="68" text-anchor="end">0</text>
      <path d="M56 12H${X(end)}M56 64H${X(end)}" stroke="currentColor" opacity=".35"/>
      ${Array.from({ length: 5 }, (_, i) => {
        const t = start + i * 5;
        return `<path d="M${X(t)} 12v52" stroke="currentColor" opacity=".2"/><text x="${X(t)}" y="81" text-anchor="middle">${t.toFixed(1)} s</text>`;
      }).join('')}
      <polyline points="${points}" fill="none" stroke="#0baa95" stroke-width="2.5"/></svg>`;
      })
      .join('') || 'เพิ่มกระบอกสูบเพื่อดูกราฟระยะเคลื่อนที่';
}
$('diagramBtn').onclick = $('diagramClose').onclick = () => {
  $('diagram').hidden = !$('diagram').hidden;
  $('diagramBtn').setAttribute('aria-pressed', !$('diagram').hidden);
  plot();
};

function release(e) {
  holds.delete(e.pointerId);
  sim?.release(e.pointerId);
}
for (const event of ['pointerup', 'pointercancel', 'lostpointercapture', 'pointerleave'])
  svg.addEventListener(event, release);
svg.addEventListener('pointermove', (e) => {
  // Capture survives a spool shift. Release if the finger leaves its original pad.
  const b = holds.get(e.pointerId);
  if (b && (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom))
    release(e);
});
function operate(e) {
  if (!sim || mode === 'pan' || e.button !== 0) return false;
  const act = e.target.closest('[data-act]'),
    port = e.target.closest('[data-port]');
  if (!act && !port) return false;
  e.preventDefault();
  const c = doc.components.find((c) => c.id === e.target.closest('[data-part]').dataset.part);
  if (port) {
    // Neighbouring 44px touch circles can overlap at fit zoom.
    const p = point(e);
    let nearest = Infinity;
    for (const part of doc.components) {
      TYPES[part.type].ports.forEach((_, i) => {
        if (!portEnabled(part, i)) return;
        const pt = portPoint(part, i),
          distance = Math.hypot(pt.x - p.x, pt.y - p.y);
        if (distance >= nearest) return;
        nearest = distance;
        probe = { port: key(part.id, i), label: tag(part) + ' ' + portLabel(part, i) };
      });
    }
    status(probe.label);
    paintSimulation();
  } else if (sim.running) {
    if (e.isTrusted) svg.setPointerCapture(e.pointerId);
    holds.set(e.pointerId, act.getBoundingClientRect());
    sim.press(c, act.dataset.act, e.pointerId);
  }
  return true;
}
let doc = emptyDoc(),
  mode = 'select',
  placing = null,
  pending = null,
  selection = null,
  group = new Set(), // parts chosen together (box select)
  clipboard = null,
  gesture = null,
  history = [],
  future = [],
  counter = 1,
  view = { x: 0, y: 0, scale: 1 },
  grid = true,
  autosaveBlocked = false,
  startupWarning = '',
  statusTimer = 0;
// Reading window.localStorage itself can throw (e.g. SecurityError when storage is blocked).
const storage = (() => {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
})();
if (!storage) {
  autosaveBlocked = true;
  startupWarning = 'เบราว์เซอร์นี้ไม่อนุญาตให้บันทึกอัตโนมัติ กรุณาส่งออกไฟล์เก็บไว้';
} else
  try {
    const saved = storage.getItem(STORE);
    if (saved) doc = validateDoc(JSON.parse(saved));
  } catch {
    // Keep the unreadable draft; if it can't be copied aside, never autosave over it.
    autosaveBlocked = !backupUnreadable(storage, STORE);
    startupWarning = autosaveBlocked
      ? 'อ่านงานที่บันทึกไว้ไม่ได้ และสำรองไม่ได้ · ปิดบันทึกอัตโนมัติเพื่อไม่ให้งานเดิมหาย กรุณาส่งออกไฟล์เก็บไว้'
      : 'อ่านงานที่บันทึกไว้ไม่ได้ สามารถเปิดไฟล์สำรองได้';
  }
const guard = draftGuard(storage, STORE);
export function backupUnreadable(storage, storeKey) {
  try {
    const raw = storage.getItem(storeKey);
    if (raw === null) return true;
    storage.setItem(storeKey + '-unreadable', raw);
    return storage.getItem(storeKey + '-unreadable') === raw;
  } catch {
    return false;
  }
}
const uid = (p) => {
  let id;
  do {
    id = p + counter++;
  } while (doc.components.some((c) => c.id === id) || doc.wires.some((w) => w.id === id));
  return id;
};
// Messages float over the canvas (visible at every width). Hints fade after a while;
// warnings (save problems, file errors) stay until the next message.
function status(t, sticky = false) {
  const el = $('status');
  clearTimeout(statusTimer);
  el.textContent = t;
  el.hidden = !t;
  el.classList.toggle('warn', sticky);
  if (t && !sticky) statusTimer = setTimeout(() => (el.hidden = true), 7000);
}
// Save state in the top bar; problems are also shown as a sticky message.
function saveState(text, problem = false) {
  $('autosave').textContent = text;
  $('autosave').classList.toggle('save-problem', problem);
  if (problem) status(text, true);
}
const tag = (c) => c.label || '';
const NODE = new Set(['tubeNode']);
import { draftGuard, hideConflict, showConflict } from './draft-guard.js?v=53a6cb6e';
import { fileName, readCircuit } from './circuit-file.js?v=5637f078';
import { cutaways } from './cutaway-buttons.js?v=52e91625';
// Parts that show a live reading next to their tag while simulating.
const DRIVES = ['powerUnit', 'electricMotor'];
const READOUT = [
  'gauge',
  'motor',
  'semiRotary',
  'differentialGauge',
  'pressureIndicator',
  'flowMeter',
];

const LIB = Object.fromEntries(LIBRARY().map((e) => [e.key, e]));
const how = cutaways(
  'oil',
  [
    'valve43',
    'relief',
    'powerUnit',
    'double',
    'oneWay',
    'single',
    'pilotCheck',
    'flowControl',
    'reducing',
  ],
  (k) => createPart(k, 'preview', 0, 0),
  (c) =>
    sim?.running && doc.components.includes(c)
      ? { s: sim.state, doc, net: { pipeColour, relief: reliefSetting(doc) } }
      : null,
  (c, d) =>
    symbol(
      { ...c, rotation: 0, mirrored: false },
      c.type === 'valve43' || c.type === 'double'
        ? {
            state: { cell: { [c.id]: d.cell }, x: { [c.id]: d.move * c.stroke } },
            pressed: {},
            latched: new Set(),
            scale: 2,
          }
        : undefined,
    ),
);
function save() {
  if (examples.locked) return;
  keepCode(doc);
  if (autosaveBlocked) return;
  if (guard.conflict(JSON.stringify(doc))) {
    saveState('ยังไม่ได้บันทึก · งานนี้ถูกบันทึกจากอีกแท็บ', true);
    showConflict({
      openLatest: () => {
        const mine = JSON.stringify(examples.restore()?.doc ?? doc);
        guard.sync();
        load(validateDoc(JSON.parse(storage.getItem(STORE))));
        history.push(mine);
        controls();
      },
      keepThis: () => {
        const latest = storage.getItem(STORE),
          draft = examples.restore();
        if (draft) load(draft.doc, { restored: draft });
        guard.sync();
        save();
        history.push(latest);
        future = [];
        controls();
        status('บันทึกงานในแท็บนี้แล้ว');
      },
    });
    return;
  }
  hideConflict();
  try {
    examples.save(storage, doc);
    guard.sync();
    saveState('Auto-saved in this browser');
  } catch {
    saveState('บันทึกอัตโนมัติไม่ได้ กรุณาส่งออกไฟล์เก็บไว้', true);
  }
}
function snapshot() {
  // Before the first undo step, so undo never leads back to a circuit without its code.
  if (!examples.locked) keepCode(doc);
  history.push(JSON.stringify(doc));
  if (history.length > 60) history.shift();
  future = [];
}
function changed() {
  save();
  controls();
  render();
  plot();
}
function setMode(m) {
  mode = m;
  placing = null;
  pending = null;
  for (const id of ['select', 'wire', 'pan', 'box'])
    $(id + 'Btn').classList.toggle('active', id === m);
  document.body.classList.toggle('wire-mode', m === 'wire');
  if (m === 'wire' || m === 'pan') group.clear();
  if (examples.locked) {
    render();
    return;
  }
  status(
    m === 'box'
      ? 'ลากคลุมเพื่อเลือกหลายชิ้น · แตะอุปกรณ์เพื่อเพิ่ม/เอาออกจากกลุ่ม · ลากกลุ่มเพื่อย้าย'
      : m === 'wire'
        ? 'แตะพอร์ตต้นทาง แล้วแตะพอร์ตปลายทาง · Esc ยกเลิก'
        : m === 'pan'
          ? 'ลากพื้นที่เพื่อเลื่อนวงจร'
          : 'ลากอุปกรณ์เพื่อย้าย · แตะพอร์ตเพื่อต่อท่อ',
  );
  render();
}
let conflicts = [];
const coilOwner = ({ part }) => tag(part) || part.id;
const duplicateCoil = (entry) => 'ชื่อโซลินอยด์ซ้ำกับ ' + coilOwner(entry);
function updateWarnings() {
  conflicts = coilConflicts(doc.components);
  const log = $('coilLog');
  const warnings = sim?.state.warnings || [];
  log.hidden = conflicts.length === 0 && warnings.length === 0;
  if (log.hidden) return;
  const messages = conflicts.flatMap(({ name, entries }) =>
    entries
      .slice(1)
      .map((entry) => coilOwner(entry) + ' (' + name + ') · ' + duplicateCoil(entries[0])),
  );
  messages.push(...warnings);
  $('logPreview').textContent =
    '· ' + messages[0] + (messages.length > 1 ? ' (+' + (messages.length - 1) + ')' : '');
  $('coilMessages').textContent = messages.join('\n');
}
function controls() {
  simulationControls();
  const locked = examples.locked;
  $('docLabel').textContent = doc.title;
  $('modeLabel').textContent = sim
    ? sim.running
      ? 'Simulating'
      : 'Paused'
    : locked
      ? 'Example · read-only'
      : 'Design mode';
  $('exampleBadge').hidden = !locked;
  document.body.classList.toggle('read-only', !!locked);
  const mine = draftParts() > 0;
  $('mineBtn').hidden = !!sim?.running || !mine;
  $('moreMenu').querySelector('[data-action=mineBtn]').hidden = $('mineBtn').hidden;
  $('startOwn').hidden = !locked || !!sim?.running || mine;
  $('timeLabel').textContent = `Time ${(sim?.state.t || 0).toFixed(2)} s`;
  for (const id of ['projectName', 'properties']) $(id).disabled = locked;
  document
    .querySelectorAll('[data-add]')
    .forEach((b) => b.setAttribute('aria-disabled', locked || !!sim));
  for (const b of document.querySelectorAll(
    '#exportBtn,#pngSaveBtn,[data-action="exportBtn"],[data-action="pngSaveBtn"]',
  ))
    b.disabled = locked;
  $('projectName').value = doc.title;
  $('counts').textContent =
    many(doc.components.filter((c) => !NODE.has(c.type)).length, 'component') +
    ' · ' +
    many(doc.wires.length, 'pipe');
  $('undoBtn').disabled = locked || !!sim || !history.length;
  $('redoBtn').disabled = locked || !!sim || !future.length;
  updateWarnings();
  properties();
}
function heroOf(c) {
  const ports = TYPES[c.type].ports.map((_, i) => portLabel(c, i)).filter(Boolean);
  return partHero(
    `<svg viewBox="-60 -60 120 120" aria-hidden="true"><g class="preview">${symbol(c)}</g></svg>`,
    TYPES[c.type].name,
    Object.values(LIB).find((e) => e.type === c.type)?.group || '',
    ports.length ? 'Ports: ' + ports.join(' · ') : '',
  );
}
const exampleNote = () =>
  emptyNote(
    'วงจรตัวอย่าง · อ่านอย่างเดียว',
    `กดเริ่มจำลองเพื่อทดลอง<br>กด “New circuit” เพื่อสร้างวงจรของคุณเอง`,
  ) + `<p class="hyd-sub"><b>${esc(doc.title)}</b><br>${esc(exampleText)}</p>`;
let propsKey = '';
function tubeProperties(w) {
  const k = 'wire' + JSON.stringify(w);
  if (k === propsKey) return;
  propsKey = k;
  const name = (end) => {
      const c = doc.components.find((c) => c.id === end[0]);
      return NODE.has(c.type) ? 'จุดแยกท่อ' : tag(c) + ' ' + portLabel(c, end[1]);
    },
    en = 'Pipe',
    th = 'ท่อน้ำมัน',
    thShort = 'ท่อ';
  $('properties').innerHTML =
    `<p class="hyd-sub"><b>${en} · ${th}</b><br>${esc(name(w.a))} → ${esc(name(w.b))}` +
    (examples.locked
      ? '</p>'
      : `<br>ลากสี่เหลี่ยมบน${thShort}เพื่อขยับช่วง${thShort} · ลากจุดเพื่อย้ายมุม</p>` +
        `<div class="wire-tools"><button data-tube="bend" >＋ เพิ่มช่วงหักมุม</button><button data-tube="auto" >⌁ จัด${thShort}อัตโนมัติ</button><button data-tube="delete" >⌫ ลบ${thShort}นี้</button></div>`);
}
$('properties').addEventListener('click', (e) => {
  const b = e.target.closest('[data-tube]'),
    w = doc.wires.find((w) => w.id === selection);
  if (examples.locked || !b || !w) return;
  if (b.dataset.tube === 'delete') return remove();
  snapshot();
  if (b.dataset.tube === 'auto') {
    delete w.own;
    setBends(w, measureBends()(w));
  } else {
    const pts = addDogleg(route(w)).slice(1, -1);
    if (pts.length > MAX_BENDS) {
      history.pop();
      return status('ท่อเส้นนี้มีจุดหักมุมมากเกินไป · กดจัดท่ออัตโนมัติแล้วเริ่มใหม่', true);
    }
    if (pts.length) w.points = pts;
    markOwn(w);
  }
  changed();
});
function groupProperties() {
  const n = doc.components.filter((c) => group.has(c.id) && !NODE.has(c.type)).length,
    k = 'group' + [...group].join();
  if (k === propsKey) return;
  propsKey = k;
  $('properties').innerHTML =
    emptyNote(`เลือก ${n} รายการ`, 'ลากชิ้นใดชิ้นหนึ่งเพื่อย้ายทั้งกลุ่ม<br>ท่อที่อยู่ในกลุ่มย้ายตาม') +
    partTools(['duplicate', 'delete']);
}
$('properties').addEventListener('click', (e) => {
  const act = e.target.closest('[data-act]')?.dataset.act;
  if (act === 'duplicate') duplicate();
  if (act === 'delete') remove();
  if (act === 'rotate') rotate();
});
function properties() {
  how.properties(group.size > 1 ? null : doc.components.find((c) => c.id === selection));
  if (group.size > 1) return groupProperties();
  const w = doc.wires.find((w) => w.id === selection);
  if (w) return tubeProperties(w);
  const c = doc.components.find((c) => c.id === selection);
  const warnings = [];
  if (c)
    for (const { name, entries } of conflicts) {
      const mine = entries.find((e) => e.part.id === c.id);
      if (mine) warnings.push(name + ' · ' + duplicateCoil(entries.find((e) => e !== mine)));
    }
  const k = JSON.stringify([c, warnings, examples.locked, doc.title]);
  if (k === propsKey) return;
  propsKey = k;
  const panel = $('properties');
  if (!c || NODE.has(c.type)) {
    panel.innerHTML = examples.locked ? exampleNote() : NOTHING_SELECTED;
    return;
  }
  const t = TYPES[c.type];
  const rows = Object.entries(FIELDS[c.type])
    .filter(([name]) => !name.endsWith('Coil') || c[name.replace('Coil', 'Act')] === 'Solenoid')
    .map(([name, f]) => {
      if (typeof f.default === 'boolean')
        return `<label class="prop check"><input type="checkbox" data-field="${name}" ${c[name] ? 'checked' : ''}><span>${f.title}</span></label>`;
      const control = f.values
        ? `<select data-field="${name}">${f.values.map((v) => `<option value="${esc(v)}" ${c[name] === v ? 'selected' : ''}>${esc(f.labels?.[v] ?? v)}</option>`).join('')}</select>`
        : `<input data-field="${name}" value="${esc(c[name])}" ${f.maxLength ? `maxlength="${f.maxLength}" autocapitalize="characters" autocorrect="off" autocomplete="off" spellcheck="false"` : `type="number" min="${f.min}" max="${f.max}" step="any"`}>`;
      return `<label class="prop"><span>${f.title}</span>${control}</label>`;
    })
    .join('');
  const notice = warnings.map((w) => `<p class="coil-warning" role="alert">${esc(w)}</p>`).join('');
  panel.innerHTML = `${heroOf(c)}<p class="hyd-sub">${esc(t.hint)}</p>${notice}${rows}${partTools(['rotate', 'mirror', 'duplicate', 'delete'])}`;
  panel.querySelector('[data-act=mirror]').setAttribute('aria-pressed', isMirrored(c));
  cropPreviews(panel.querySelectorAll('.inspector-hero svg'));
}
$('properties').addEventListener('change', (e) => {
  const el = e.target,
    name = el.dataset.field,
    c = doc.components.find((c) => c.id === selection);
  if (examples.locked || !name || !c) return;
  const value =
    el.type === 'checkbox' ? el.checked : el.type === 'number' ? el.valueAsNumber : el.value;
  if (!el.checkValidity() || (el.type === 'number' && !Number.isFinite(value))) {
    el.value = c[name];
    return status('กรุณาระบุค่าตั้งแต่ ' + el.min + ' ถึง ' + el.max);
  }
  const next = withProperty(c, name, value, doc.components);
  if (doc.wires.some((w) => [w.a, w.b].some(([id, i]) => id === c.id && !portEnabled(next, i)))) {
    el.value = c[name];
    return status('ถอดท่อที่พอร์ตไพลอตก่อนเปลี่ยนตัวขับ');
  }
  snapshot();
  if (sim && name.endsWith('Act')) {
    for (const side of ['left', 'right']) sim.latched.delete(c.id + ':' + side);
    for (const [pointer, k] of sim.held) if (k.startsWith(c.id + ':')) sim.held.delete(pointer);
  }
  Object.assign(c, next);
  changed();
});
function rotate() {
  if (examples.locked) return;
  const c = doc.components.find((c) => c.id === selection);
  if (!c || NODE.has(c.type)) return status('เลือกอุปกรณ์ที่ต้องการหมุน');
  snapshot();
  c.rotation = (c.rotation + 90) % 360;
  changed();
}
$('rotateBtn').onclick = rotate;
$('properties').addEventListener('click', (e) => {
  if (!examples.locked && e.target.closest('[data-act=mirror]')) {
    const c = doc.components.find((c) => c.id === selection);
    if (!c) return;
    snapshot();
    Object.assign(c, mirrorPart(c));
    changed();
  }
});
function size() {
  return { w: Math.max(1, svg.clientWidth), h: Math.max(1, svg.clientHeight) };
}
function point(e) {
  const r = svg.getBoundingClientRect();
  return {
    x: view.x + (e.clientX - r.left) / view.scale,
    y: view.y + (e.clientY - r.top) / view.scale,
  };
}
// Tubes are routed like the electrical page's wires: right angles on the 20 px grid, with
// optional bend points the user sets while drawing or by dragging segments and corners.
function portMap() {
  const m = new Map();
  for (const c of doc.components)
    TYPES[c.type].ports.forEach((_, i) => m.set(key(c.id, i), portPoint(c, i)));
  return m;
}
const MAX_BENDS = 50; // the file format allows 200; keep well inside it
const asRoute = (w) => ({ from: key(...w.a), to: key(...w.b), points: w.points || [] });
function route(w, ports = portMap()) {
  return wireRoute(asRoute(w), ports);
}
function wirePath(w, ports) {
  return routePath(route(w, ports));
}
// Lines joined without bends of the student's own go around the symbols: measureBends() reads
// the drawing once, the function it returns works out the bends of one line.
function boxesOf(wanted) {
  const byId = new Map(doc.components.map((c) => [c.id, c]));
  return symbolBoxes(
    $('scene'),
    [...$('scene').querySelectorAll('[data-part]')].flatMap((g) => {
      const c = byId.get(g.dataset.part);
      if (
        !c ||
        !wanted(c.id) ||
        NODE.has(c.type) ||
        c.type === 'junction' ||
        !TYPES[c.type].ports.length
      )
        return [];
      return [g.querySelector('.sym')].filter(Boolean);
    }),
  );
}
function measureBends(without = new Set()) {
  const ports = portMap(),
    boxes = boxesOf((id) => !without.has(id)),
    terminals = [...ports].filter(([k]) => !without.has(k.split(':')[0])).map(([, p]) => p);
  return (w) => {
    const a = ports.get(key(...w.a)),
      b = ports.get(key(...w.b));
    if (!a || !b) return [];
    return bendsAround(
      a,
      b,
      boxes,
      doc.wires.filter((o) => o.id !== w.id).map((o) => route(o, ports)),
      terminals,
    );
  };
}
// Bends drawn by the student: automatic routing leaves such a line alone.
function markOwn(w) {
  if (w.points?.length) w.own = true;
  else delete w.own;
}
function setBends(w, points) {
  if (points.length) w.points = points;
  else delete w.points;
}
// Lines at the parts being moved whose bends were worked out here: they are worked out again.
function autoWires(ids) {
  const near = doc.wires.filter((w) => ids.has(w.a[0]) !== ids.has(w.b[0]));
  if (!near.length) return [];
  const bends = measureBends(),
    auto = near.filter(
      (w) => !w.own && (!w.points?.length || JSON.stringify(w.points) === JSON.stringify(bends(w))),
    );
  for (const w of auto) delete w.points;
  return auto;
}
function settleWires(auto) {
  if (!auto?.length) return;
  const bends = measureBends();
  for (const w of auto) setBends(w, bends(w));
}
// A part placed or moved onto a line joined without own bends: the line goes around it. Other
// lines stay as they are. The drawing must already show the part.
function makeWay(ids) {
  const parts = boxesOf((id) => ids.has(id)),
    ports = portMap(),
    under = doc.wires.filter(
      (w) => !ids.has(w.a[0]) && !ids.has(w.b[0]) && crosses(route(w, ports), parts),
    );
  if (!under.length) return;
  const before = measureBends(ids),
    now = measureBends();
  for (const w of under)
    if (!w.own && (!w.points?.length || JSON.stringify(w.points) === JSON.stringify(before(w))))
      setBends(w, now(w));
}
const movedParts = (g) =>
  new Set(g.type === 'part' ? [g.c.id] : g.type === 'group' ? g.parts.map(([c]) => c.id) : []);
// Point on a tube nearest to p, on the grid, and where it splits the route.
function splitAt(w, p, ports = portMap()) {
  const r = route(w, ports),
    i = nearestSegment(r, p),
    a = r[i],
    b = r[i + 1];
  if (!a || !b) return null;
  const clamp = (v, l, h) => Math.max(Math.min(l, h), Math.min(Math.max(l, h), v)),
    q =
      a.y === b.y
        ? { x: clamp(snapToGrid(p.x), a.x, b.x), y: a.y }
        : { x: a.x, y: clamp(snapToGrid(p.y), a.y, b.y) };
  return {
    point: q,
    head: simplifyRoute([...r.slice(0, i + 1), q]).slice(1, -1),
    tail: simplifyRoute([q, ...r.slice(i + 1)]).slice(1, -1),
  };
}
// Tapping on a tube while wiring branches it (as in FluidSIM): a branch point is put on the
// tube, the tube is split in two there, and the branch point's connection is returned.
function branchTube(w, p) {
  const ports = portMap(),
    sp = splitAt(w, p, ports);
  if (!sp) return null;
  for (const end of [w.a, w.b]) {
    const q = ports.get(key(...end));
    if (q.x === sp.point.x && q.y === sp.point.y) return end; // tapped right on its end
  }
  const node = {
    id: uid('c'),
    type: 'tubeNode',
    rotation: 0,
    x: sp.point.x,
    y: sp.point.y,
  };
  doc.components.push(node);
  const tail = w.b;
  w.b = [node.id, 0];
  if (sp.head.length) w.points = sp.head;
  else delete w.points;
  doc.wires.push({
    id: uid('w'),
    a: [node.id, 0],
    b: tail,
    ...(sp.tail.length ? { points: sp.tail } : {}),
  });
  return [node.id, 0];
}
// Drag handles on the selected tube: squares move a segment, dots move a corner.
function flip(w) {
  // Same tube drawn the other way round (bend points reversed); the stored tube keeps its id.
  const i = doc.wires.indexOf(w),
    f = { ...w, a: w.b, b: w.a, ...(w.points ? { points: [...w.points].reverse() } : {}) };
  doc.wires[i] = f;
  return f;
}
function wireHandles() {
  if (sim || examples.locked || pending) return '';
  const w = doc.wires.find((w) => w.id === selection);
  if (!w) return '';
  const r = route(w),
    k = 1 / view.scale;
  return (
    r
      .slice(0, -1)
      .map((a, i) => {
        const b = r[i + 1];
        return `<g data-wire-handle="segment" data-index="${i}" transform="translate(${(a.x + b.x) / 2} ${(a.y + b.y) / 2}) scale(${k})" style="cursor:${a.y === b.y ? 'ns-resize' : 'ew-resize'}"><title>ลากเพื่อขยับช่วงท่อ</title><rect x="-22" y="-22" width="44" height="44" fill="transparent"/><rect x="-6" y="-6" width="12" height="12" rx="2" fill="#fff" stroke="#0a9a81" stroke-width="2"/></g>`;
      })
      .join('') +
    r
      .slice(1, -1)
      .map(
        (q, i) =>
          `<g data-wire-handle="bend" data-index="${i + 1}" transform="translate(${q.x} ${q.y}) scale(${k})" style="cursor:move"><title>ลากจุดหักมุม</title><circle r="22" fill="transparent"/><circle r="5" fill="#0a9a81"/></g>`,
      )
      .join('')
  );
}
function drawing(exporting = false) {
  const ports = portMap();
  const partsById = new Map(doc.components.map((c) => [c.id, c]));
  const letter = ([id, i]) => portLabel(partsById.get(id), i);
  const wires = doc.wires
    .map((w) => {
      const d = wirePath(w, ports);
      const dash = pipeDash(letter(w.a), letter(w.b));
      const sel = selection === w.id && !exporting;
      return `<g data-wire="${w.id}">${exporting ? '' : `<path d="${d}" fill="none" stroke="transparent" stroke-width="${44 / view.scale}"/>`}<path d="${d}" fill="none" stroke="${sel ? '#0a9a81' : '#738f9b'}" stroke-width="${sel ? 4 : 2.5}"${dash ? ` stroke-dasharray="${dash}"` : ''}/></g>`;
    })
    .join('');
  const parts = doc.components
    .map(
      (c) =>
        `<g data-part="${c.id}" class="part" transform="translate(${c.x} ${c.y})">${(selection === c.id || group.has(c.id)) && !exporting ? (NODE.has(c.type) ? '<circle r="11" fill="none" stroke="#10a488" stroke-width="2" pointer-events="none"/>' : '<rect class="sel-box" x="-40" y="-40" width="80" height="80" rx="7" fill="none" stroke="#10a488" stroke-dasharray="5 4" pointer-events="none"/>') : ''}${NODE.has(c.type) || c.type === 'text' ? '' : partTag(c)}${NODE.has(c.type) ? '' : hitRect(c)}<g class="sym">${symbol(c)}</g>${exporting ? '' : `<g transform="rotate(${c.rotation})">${targets(c, view.scale)}</g>`}</g>`,
    )
    .join('');
  let selected = '';
  if (pending && !exporting) {
    const p = ports.get(key(...pending.from));
    if (p) {
      // The tube being drawn: from the start port through the bend points to the pointer.
      const to = pending.pointer || p,
        d = routePath(
          wireRoute(
            { from: 's', to: 'e', points: pending.points },
            new Map([
              ['s', p],
              ['e', { x: snapToGrid(to.x), y: snapToGrid(to.y) }],
            ]),
          ),
        );
      selected = `<path d="${d}" fill="none" stroke="#0a9a81" stroke-width="2.5" stroke-dasharray="6 4" pointer-events="none"/>${pending.points.map((q) => `<circle cx="${q.x}" cy="${q.y}" r="4" fill="#0a9a81" pointer-events="none"/>`).join('')}<circle cx="${p.x}" cy="${p.y}" r="11" fill="none" stroke="#0a9a81" stroke-width="3" pointer-events="none"/>`;
    }
  }
  if (!exporting) selected += wireHandles();
  if (gesture?.type === 'marquee' && !exporting) {
    const { a, b } = gesture;
    selected += `<rect x="${Math.min(a.x, b.x)}" y="${Math.min(a.y, b.y)}" width="${Math.abs(a.x - b.x)}" height="${Math.abs(a.y - b.y)}" fill="#10a48814" stroke="#10a488" stroke-width="${1.5 / view.scale}" stroke-dasharray="6 4" pointer-events="none"/>`;
  }
  return wires + parts + selected;
}
// The name tag and the selection frame hug each part's own drawing (measured once per
// configuration), not a fixed box much larger than small parts such as a service unit.
const frameCache = new Map();
function cfgKey(c) {
  const { id, x, y, ...cfg } = c;
  return JSON.stringify(cfg);
}
function partBox(c, g) {
  const k = cfgKey(c);
  let b = frameCache.get(k);
  if (!b) {
    try {
      const r = g.getBBox();
      if (!r.width && !r.height) return null; // not laid out (hidden panel, export)
      b = { x: r.x, y: r.y, w: r.width, h: r.height };
    } catch {
      return null;
    }
    if (frameCache.size > 500) frameCache.clear();
    frameCache.set(k, b);
  }
  return b;
}
// An invisible box over the whole part, under its ports, so a part drawn with thin lines
// (exhaust, tee, hollow symbols) can be grabbed anywhere on it, not only on a line.
function hitRect(c) {
  const b = frameCache.get(cfgKey(c)) || { x: -20, y: -20, w: 40, h: 40 };
  return `<rect class="hit" x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" fill="transparent" stroke="none"/>`;
}
const besidePort = (c) =>
  nameBesidePort(
    TYPES[c.type].ports.flatMap((_, i) => {
      if (!portEnabled(c, i)) return [];
      const p = portPoint(c, i);
      return [{ x: p.x - c.x, y: p.y - c.y }];
    }),
  );
function partTag(c) {
  const b = frameCache.get(cfgKey(c)),
    beside = besidePort(c),
    // a mirrored part has its port letter on this side too
    x = beside ? beside.x - (isMirrored(c) ? 13 : 0) : 0,
    y = beside?.y ?? (b?.y ?? -62) - 8;
  return `<text class="part-tag" x="${x}" y="${y}" text-anchor="${beside ? 'end' : 'middle'}" font-family="Inter, IBM Plex Sans Thai, sans-serif" font-size="14" font-weight="600" fill="#202923">${esc(tag(c))}</text>`;
}
function fitPartFrames() {
  for (const el of $('scene').querySelectorAll('[data-part]')) {
    const c = doc.components.find((c) => c.id === el.dataset.part),
      sym = el.querySelector(':scope > .sym');
    if (!c || !sym || NODE.has(c.type)) continue;
    const b = partBox(c, sym);
    if (!b) continue;
    if (!besidePort(c)) el.querySelector(':scope > .part-tag')?.setAttribute('y', b.y - 8);
    const hit = el.querySelector(':scope > .hit');
    if (hit) {
      const w = Math.max(b.w, 44 / view.scale),
        h = Math.max(b.h, 44 / view.scale);
      hit.setAttribute('x', b.x + (b.w - w) / 2);
      hit.setAttribute('y', b.y + (b.h - h) / 2);
      hit.setAttribute('width', w);
      hit.setAttribute('height', h);
    }
    const box = el.querySelector(':scope > .sel-box');
    if (box) {
      box.setAttribute('x', b.x - 8);
      box.setAttribute('y', b.y - 24);
      box.setAttribute('width', b.w + 16);
      box.setAttribute('height', b.h + 32);
    }
  }
}
// Buttons that need a selection, or a circuit, are grey without one, as on the electrical pages.
function toolState() {
  const free = !examples.locked && !sim,
    part = group.size > 0 || doc.components.some((c) => c.id === selection);
  $('rotateBtn').disabled = !free || !part;
  $('duplicateBtn').disabled = !free || !part;
  $('deleteBtn').disabled = !free || (!part && !doc.wires.some((w) => w.id === selection));
  $('wireBtn').disabled = $('boxBtn').disabled = !free || !doc.components.length;
  $('runBtn').disabled = $('stepBtn').disabled = !doc.components.length;
  $('resetBtn').disabled = !sim;
}
function render() {
  toolState();
  tubeBar();
  markPlacing();
  properties();
  const { w, h } = size();
  svg.setAttribute('viewBox', `${view.x} ${view.y} ${w / view.scale} ${h / view.scale}`);
  screenSizes(svg, view.scale, mode === 'wire' || !!pending);
  $('scene').innerHTML =
    `<rect x="${view.x}" y="${view.y}" width="${w / view.scale}" height="${h / view.scale}" fill="${grid ? 'url(#dots)' : 'none'}"/>` +
    drawing();
  fitPartFrames();
  if (sim) paintSimulation();
  $('zoomLabel').textContent = Math.round(view.scale * 100) + '%';
}
function fit() {
  const b = bounds(),
    s = size(),
    // The zoom bar covers the bottom of the sheet and the note on an example its top.
    top = $('exampleBadge').hidden ? 0 : 62,
    h = doc.components.length || innerWidth <= 600 ? Math.max(120, s.h - 62 - top) : s.h;
  view.scale = Math.min(1.3, Math.max(0.15, Math.min(s.w / b.w, h / b.h) * 0.88));
  // An empty sheet has nothing to fit: start at a size where a finger can wire the parts.
  if (!doc.components.length)
    view.scale = Math.max(0.75, Math.min(1.1, (s.w - 80) / b.w, (s.h - 80) / b.h));
  view.x = b.x + b.w / 2 - s.w / view.scale / 2;
  view.y = b.y + b.h / 2 - (top + h / 2) / view.scale;
  render();
}
function zoom(f) {
  const s = size(),
    cx = view.x + s.w / view.scale / 2,
    cy = view.y + s.h / view.scale / 2;
  view.scale = Math.max(0.15, Math.min(2.5, view.scale * f));
  view.x = cx - s.w / view.scale / 2;
  view.y = cy - s.h / view.scale / 2;
  render();
}
function bounds() {
  if (!doc.components.length) return { x: 0, y: 0, w: 800, h: 600 };
  const pts = doc.wires.flatMap((w) => w.points || []);
  for (const c of doc.components) {
    const b = frameCache.get(cfgKey(c)) || { x: -170, y: -170, w: 340, h: 340 };
    const labelWidth = c.type === 'text' ? 0 : tag(c).length * 6;
    pts.push(
      { x: c.x + Math.min(b.x, -labelWidth), y: c.y + b.y - 24 },
      { x: c.x + Math.max(b.x + b.w, labelWidth), y: c.y + b.y + b.h },
    );
  }
  const xs = pts.map((p) => p.x),
    ys = pts.map((p) => p.y);
  const x = Math.min(...xs) - 32,
    y = Math.min(...ys) - 32;
  return { x, y, w: Math.max(240, Math.max(...xs) - x + 32), h: Math.max(...ys) - y + 32 };
}
let exampleText = ''; // what the open example shows
function load(d, { name, restored } = {}) {
  if (!name && !restored) examples.restore();
  doc = d;
  resetSimulation();
  history = restored?.history ?? [];
  future = restored?.future ?? [];
  gesture = null;
  propsKey = '';
  selection = null;
  group.clear();
  pending = null;
  placing = null;
  if (name) {
    exampleText = EXAMPLES[name].th;
    saveState('Example · not saved');
    dismissFloatingPanels();
  }
  setMode('select');
  controls();
  fit();
  if (name || restored) {
    status('');
    if (restored) saveState(restored.message, restored.problem);
    return;
  }
  save();
  status('เลือกอุปกรณ์เพื่อวาง หรือแตะพอร์ตเพื่อต่อท่อ');
}
function refused(a, b) {
  const pair = [key(...a), key(...b)].sort().join('|');
  return (
    key(...a) === key(...b) ||
    doc.wires.some((w) => [key(...w.a), key(...w.b)].sort().join('|') === pair)
  );
}
function connect(p) {
  if (pending && !doc.components.some((c) => c.id === pending.from[0])) pending = null;
  if (!pending) {
    pending = { from: p, points: [], pointer: null };
    tubeBar();
    status('แตะพอร์ตหรือท่อปลายทาง · แตะพื้นที่ว่างเพื่อเพิ่มจุดหักมุม · ลากพื้นที่ว่างเพื่อเลื่อนมุมมอง');
    render();
    return;
  }
  const start = pending;
  pending = start.from;
  if (key(...p) === key(...pending)) {
    pending = null;
    tubeBar();
    render();
    return false;
  }
  if (
    doc.wires.some(
      (w) =>
        [key(...w.a), key(...w.b)].sort().join('|') ===
        [key(...pending), key(...p)].sort().join('|'),
    )
  ) {
    status('พอร์ตคู่นี้มีท่อเชื่อมอยู่แล้ว');
    pending = null;
    tubeBar();
    render();
    return false;
  }
  if (!branching) snapshot();
  const line = { id: uid('w'), a: pending, b: p };
  setBends(line, start.points.length ? start.points : measureBends()(line));
  if (start.points.length) markOwn(line);
  doc.wires.push(line);
  pending = null;
  tubeBar();
  changed();
  status('ต่อท่อแล้ว · แตะพอร์ตเพื่อเริ่มท่อถัดไป');
  return true;
}
// On-screen buttons while a tube is being drawn (an iPad has no Backspace or Esc key).
function tubeBar() {
  const bar = $('tubeBar');
  bar.hidden = !pending || Array.isArray(pending);
  if (!bar.hidden) $('tubeUndoBend').disabled = !pending.points.length;
}
$('tubeUndoBend').onclick = () => {
  if (pending?.points?.length) pending.points.pop();
  tubeBar();
  render();
};
$('tubeCancel').onclick = () => {
  pending = null;
  tubeBar();
  status('ยกเลิกการต่อท่อ');
  render();
};
// Two-finger pinch to zoom and pan (iPad), as on the electrical page. These listeners run
// first (capture) and keep a second finger away from the one-finger gestures below.
const touches = new Map();
function pinchInfo() {
  const [a, b] = [...touches.values()];
  return {
    distance: Math.hypot(a.x - b.x, a.y - b.y),
    center: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 },
  };
}
svg.addEventListener(
  'pointerdown',
  (e) => {
    if (operate(e)) {
      e.stopImmediatePropagation();
      return;
    }
    if (e.pointerType !== 'touch') return;
    touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (touches.size !== 2) return;
    e.stopImmediatePropagation();
    e.preventDefault();
    // The first finger's gesture stops here: keep a finished move, drop the rest.
    if (['part', 'segment', 'bend', 'group'].includes(gesture?.type) && gesture.moved) {
      settleWires(gesture.auto);
      makeWay(movedParts(gesture));
      changed();
    }
    gesture = { type: 'pinch', ...pinchInfo() };
    render();
  },
  { capture: true },
);
svg.addEventListener(
  'pointermove',
  (e) => {
    if (!touches.has(e.pointerId)) return;
    touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (gesture?.type !== 'pinch' || touches.size !== 2) return;
    e.stopImmediatePropagation();
    const { distance, center } = pinchInfo(),
      box = svg.getBoundingClientRect(),
      cx = center.x - box.left,
      cy = center.y - box.top,
      px = view.x + cx / view.scale,
      py = view.y + cy / view.scale;
    view.scale = Math.max(
      0.15,
      Math.min(2.5, (view.scale * distance) / Math.max(1, gesture.distance)),
    );
    view.x = px - cx / view.scale - (center.x - gesture.center.x) / view.scale;
    view.y = py - cy / view.scale - (center.y - gesture.center.y) / view.scale;
    gesture.distance = distance;
    gesture.center = center;
    render();
  },
  { capture: true },
);
for (const type of ['pointerup', 'pointercancel'])
  // on the window too: a finger can lift off outside the canvas
  window.addEventListener(
    type,
    (e) => {
      touches.delete(e.pointerId);
      if (gesture?.type === 'pinch' && touches.size < 2) gesture = null;
    },
    { capture: true },
  );
svg.addEventListener('pointerdown', (e) => {
  // On narrow screens a tap on the canvas (other than placing a part) closes the library.
  dismissFloatingPanels(
    !!placing || !!e.target.closest('[data-part],[data-wire],[data-wire-handle]'),
  );
  if (e.button !== 0 || e.isPrimary === false || (gesture && gesture.id !== e.pointerId)) return;
  e.preventDefault();
  svg.focus();
  const p = point(e),
    port = e.target.closest('[data-port]'),
    part = e.target.closest('[data-part]'),
    wire = e.target.closest('[data-wire]');
  if (examples.locked || sim) {
    if (probe) {
      probe = null;
      status('');
    }
    selection =
      mode === 'pan' ? null : (part?.dataset.part ?? (sim ? null : wire?.dataset.wire) ?? null);
    if (selection && !panels.inspector) togglePanel('inspector', true);
    gesture = { type: 'pan', id: e.pointerId, x: e.clientX, y: e.clientY, vx: view.x, vy: view.y };
    svg.setPointerCapture(e.pointerId);
    render();
    return;
  }
  if (placing) {
    placePart(placing, p);
    return;
  }
  const handle = e.target.closest('[data-wire-handle]');
  if (handle) {
    const w = doc.wires.find((w) => w.id === selection);
    if (w) {
      gesture = {
        type: handle.dataset.wireHandle,
        id: e.pointerId,
        w,
        index: +handle.dataset.index,
        route: route(w),
        origin: p,
        points: w.points,
        moved: false,
      };
      svg.setPointerCapture(e.pointerId);
      return;
    }
  }
  const nodePort = port && doc.components.find((c) => c.id === port.dataset.port.split(':')[0]);
  if (NODE.has(nodePort?.type) && mode === 'select' && !pending) {
    // A branch point: select or drag it; start a tube from it in tube mode.
    selection = nodePort.id;
    gesture = {
      type: 'part',
      id: e.pointerId,
      c: nodePort,
      px: p.x,
      py: p.y,
      x: nodePort.x,
      y: nodePort.y,
      moved: false,
    };
    svg.setPointerCapture(e.pointerId);
    render();
    return;
  }
  if (mode !== 'pan' && port) {
    // At low zoom, adjacent 44 px port targets can overlap. Prefer the closest port.
    const c = doc.components.find((c) => c.id === part.dataset.part);
    let nearest,
      distance = Infinity;
    TYPES[c.type].ports.forEach((_, i) => {
      if (!portEnabled(c, i)) return;
      const q = portPoint(c, i),
        d = Math.hypot(p.x - q.x, p.y - q.y);
      if (d < distance) {
        distance = d;
        nearest = i;
      }
    });
    connect([c.id, nearest]);
    return;
  }
  // Tap on a tube while drawing one (or in tube mode): branch it there.
  if (mode !== 'pan' && wire && (pending || mode === 'wire')) {
    const w = doc.wires.find((w) => w.id === wire.dataset.wire),
      before = JSON.stringify(doc);
    snapshot();
    const at = branchTube(w, p);
    if (!at || (pending && refused(pending.from, at))) {
      // Nothing to do (or the new tube would be refused): leave the circuit as it was.
      doc = JSON.parse(before);
      history.pop();
      if (pending) status('พอร์ตคู่นี้มีท่อเชื่อมอยู่แล้ว');
      render();
      return;
    }
    if (pending) {
      branching = true;
      try {
        connect(at);
      } finally {
        branching = false;
      }
    } else {
      changed();
      connect(at);
    }
    return;
  }
  if (pending && mode !== 'pan') {
    // Empty canvas while drawing: a tap adds a bend point, a drag pans the view.
    gesture = {
      type: 'pan',
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      vx: view.x,
      vy: view.y,
      bend: { x: snapToGrid(p.x), y: snapToGrid(p.y) },
    };
    svg.setPointerCapture(e.pointerId);
    return;
  }
  if (mode !== 'pan' && part && !pending) {
    const id = part.dataset.part;
    if (mode === 'box' && !group.has(id)) {
      // Box mode: a tap adds a part to the group (and the drag then moves the whole group).
      if (selection && doc.components.some((c) => c.id === selection)) group.add(selection);
      group.add(id);
      selection = null;
    } else if (!group.has(id)) group.clear();
    if (group.has(id) && group.size > 1) {
      startGroupMove(e, p);
      render();
      return;
    }
    group.clear();
    selection = id;
    const c = doc.components.find((c) => c.id === selection);
    gesture = { type: 'part', id: e.pointerId, c, px: p.x, py: p.y, x: c.x, y: c.y, moved: false };
    svg.setPointerCapture(e.pointerId);
    render();
    return;
  }
  if (mode === 'box' && !pending && !wire) {
    gesture = {
      type: 'marquee',
      id: e.pointerId,
      a: p,
      b: p,
      add: e.shiftKey ? new Set(group) : null,
    };
    svg.setPointerCapture(e.pointerId);
    render();
    return;
  }
  if (mode !== 'pan' && wire) {
    group.clear();
    if (!panels.inspector) togglePanel('inspector', true);
    selection = wire.dataset.wire;
    status('เลือกท่อแล้ว · ลากสี่เหลี่ยมเพื่อขยับช่วงท่อ ลากจุดเพื่อย้ายมุม · กดลบเพื่อตัดท่อ');
    render();
    return;
  }
  selection = null;
  group.clear();
  gesture = { type: 'pan', id: e.pointerId, x: e.clientX, y: e.clientY, vx: view.x, vy: view.y };
  svg.setPointerCapture(e.pointerId);
  render();
});
let previewFrame = 0;
svg.addEventListener('pointermove', (e) => {
  if (pending && !gesture) {
    if (e.isPrimary === false) return;
    pending.pointer = point(e);
    if (!previewFrame)
      previewFrame = requestAnimationFrame(() => {
        previewFrame = 0;
        render();
      });
    return;
  }
  if (!gesture || gesture.id !== e.pointerId) return;
  if (gesture.type === 'segment' || gesture.type === 'bend') {
    const p = point(e),
      delta = { x: p.x - gesture.origin.x, y: p.y - gesture.origin.y };
    if (!gesture.moved && Math.hypot(delta.x, delta.y) * view.scale < 3) return;
    const r =
        gesture.type === 'segment'
          ? dragSegment(gesture.route, gesture.index, delta)
          : dragBend(gesture.route, gesture.index, delta),
      pts = r.slice(1, -1);
    if (pts.length > MAX_BENDS) return;
    if (!gesture.moved) snapshot();
    gesture.moved = true;
    if (pts.length) gesture.w.points = pts;
    else delete gesture.w.points;
    markOwn(gesture.w);
    render();
    return;
  }
  if (gesture.type === 'pan') {
    if (gesture.bend && Math.hypot(e.clientX - gesture.x, e.clientY - gesture.y) > 8)
      gesture.bend = null; // dragged: it is a pan, not a bend point
    view.x = gesture.vx - (e.clientX - gesture.x) / view.scale;
    view.y = gesture.vy - (e.clientY - gesture.y) / view.scale;
    render();
  } else if (gesture.type === 'marquee') {
    gesture.b = point(e);
    render();
  } else if (gesture.type === 'group') {
    const p = point(e),
      dx = Math.round((p.x - gesture.px) / 20) * 20,
      dy = Math.round((p.y - gesture.py) / 20) * 20;
    if (!gesture.moved && Math.hypot(p.x - gesture.px, p.y - gesture.py) > 4 / view.scale) {
      snapshot();
      gesture.moved = true;
      gesture.auto = autoWires(new Set(gesture.parts.map(([c]) => c.id)));
    }
    if (gesture.moved) {
      for (const [c, x, y] of gesture.parts) {
        c.x = x + dx;
        c.y = y + dy;
      }
      for (const [w, pts] of gesture.wires)
        w.points = pts.map((q) => ({ x: q.x + dx, y: q.y + dy }));
      render();
    }
  } else if (gesture.type === 'part') {
    const p = point(e),
      dx = p.x - gesture.px,
      dy = p.y - gesture.py;
    if (!gesture.moved && Math.hypot(dx, dy) > 4 / view.scale) {
      snapshot();
      gesture.moved = true;
      gesture.auto = autoWires(new Set([gesture.c.id]));
    }
    if (gesture.moved) {
      gesture.c.x = Math.round((gesture.x + dx) / 20) * 20;
      gesture.c.y = Math.round((gesture.y + dy) / 20) * 20;
      render();
    }
  }
});
// Moving a group: tubes with both ends in the group keep their shape (bend points move too);
// tubes leaving the group re-route from the moved end.
function startGroupMove(e, p) {
  const parts = doc.components.filter((c) => group.has(c.id));
  gesture = {
    type: 'group',
    id: e.pointerId,
    px: p.x,
    py: p.y,
    parts: parts.map((c) => [c, c.x, c.y]),
    wires: doc.wires
      .filter((w) => w.points && group.has(w.a[0]) && group.has(w.b[0]))
      .map((w) => [w, w.points.map((q) => ({ ...q }))]),
    moved: false,
  };
  svg.setPointerCapture(e.pointerId);
}
// Copy / duplicate a group: its parts and the tubes inside it, with new ids, offset on the grid.
function copyGroup() {
  const ids = group.size ? group : new Set(selection ? [selection] : []),
    parts = doc.components.filter((c) => ids.has(c.id));
  if (!parts.length) return null;
  return {
    parts: structuredClone(parts),
    wires: structuredClone(doc.wires.filter((w) => ids.has(w.a[0]) && ids.has(w.b[0]))),
    shift: 0,
  };
}
function pasteGroup(clip) {
  if (examples.locked) return;
  if (!clip) return;
  if (doc.components.length + clip.parts.length > 300)
    return status('วงจรมีอุปกรณ์ได้ไม่เกิน 300 ชิ้น', true);
  clip.shift += 40;
  snapshot();
  const map = new Map();
  for (const c of clip.parts) {
    const n = { ...structuredClone(c), id: uid('c'), x: c.x + clip.shift, y: c.y + clip.shift };
    if (TYPES[n.type].prefix) n.label = nextLabel(n.type, doc.components);
    map.set(c.id, n.id);
    doc.components.push(n);
  }
  for (const w of clip.wires)
    doc.wires.push({
      ...structuredClone(w),
      id: uid('w'),
      a: [map.get(w.a[0]), w.a[1]],
      b: [map.get(w.b[0]), w.b[1]],
      ...(w.points
        ? { points: w.points.map((q) => ({ x: q.x + clip.shift, y: q.y + clip.shift })) }
        : {}),
    });
  selection = null;
  group = new Set(map.values());
  if (group.size === 1) {
    selection = [...group][0];
    group.clear();
  }
  changed();
  status(`วางสำเนา ${map.size} ชิ้นแล้ว · ตั้งชื่อใหม่ได้ในแผงคุณสมบัติ (เช่น 2A1, 2V1)`);
}
function duplicate() {
  pasteGroup(copyGroup());
}
function endGesture() {
  if (gesture?.type === 'pan' && gesture.bend && pending && !Array.isArray(pending)) {
    if (pending.points.length < MAX_BENDS) pending.points.push(gesture.bend);
    pending.pointer = gesture.bend;
    tubeBar();
    render();
  }
  if (['part', 'segment', 'bend', 'group'].includes(gesture?.type) && gesture.moved) {
    settleWires(gesture.auto);
    makeWay(movedParts(gesture));
    changed();
  }
  if (gesture?.type === 'marquee') {
    const { a, b } = gesture,
      l = Math.min(a.x, b.x),
      r = Math.max(a.x, b.x),
      t = Math.min(a.y, b.y),
      btm = Math.max(a.y, b.y),
      inside = doc.components.filter((c) => c.x >= l && c.x <= r && c.y >= t && c.y <= btm);
    group = new Set([...(gesture.add || []), ...inside.map((c) => c.id)]);
    selection = null;
    if (group.size === 1) {
      selection = [...group][0];
      group.clear();
    }
    const n = [...group].filter(
      (id) => !NODE.has(doc.components.find((c) => c.id === id)?.type),
    ).length;
    status(n ? `เลือก ${n} ชิ้น · ลากชิ้นใดชิ้นหนึ่งเพื่อย้ายทั้งกลุ่ม` : 'ไม่มีอุปกรณ์ในกรอบ');
    gesture = null;
    render();
  }
  // iPad portrait: a tap (no drag) on a part with settings opens the panel to show them.
  if (
    gesture?.type === 'part' &&
    !gesture.moved &&
    (narrow() || tabletTouch.matches) &&
    !NODE.has(gesture.c.type) &&
    ws.classList.contains('inspector-hidden')
  ) {
    panel('inspector', true);
    status('ตั้งค่าอุปกรณ์ในแผงด้านขวา · กด × เพื่อปิดแผง');
  }
  gesture = null;
}
svg.addEventListener('pointerup', endGesture);
svg.addEventListener('pointercancel', endGesture);
svg.addEventListener('lostpointercapture', endGesture);
svg.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault();
    zoom(e.deltaY < 0 ? 1.1 : 1 / 1.1);
  },
  { passive: false },
);
window.addEventListener('blur', () => {
  holds.clear();
  sim?.held.clear();
  endGesture();
  render();
});
$('catalog').innerHTML = LIBRARY()
  .map(
    (e) =>
      `<button class="component-card" data-add="${e.key}" title="${esc(e.hint)}"><small>＋</small><svg viewBox="-170 -90 340 180" aria-hidden="true"><g class="preview">${symbol(createPart(e.type, 'preview', 0, 0))}</g></svg><span>${esc(e.name)}</span></button>`,
  )
  .join('');
how.library($('catalog'));
// Crop each library preview to its symbol so small parts (supply, tee) are as legible as valves.
function cropPreviews(list = document.querySelectorAll('#catalog svg')) {
  list.forEach((svgEl) => {
    try {
      const b = svgEl.querySelector('.preview').getBBox();
      if (!b.width || !b.height) return;
      const w = Math.max(b.width, 70) + 16,
        h = Math.max(b.height, 50) + 16;
      svgEl.setAttribute(
        'viewBox',
        `${b.x + b.width / 2 - w / 2} ${b.y + b.height / 2 - h / 2} ${w} ${h}`,
      );
    } catch {}
  });
}
requestAnimationFrame(() => cropPreviews());
function placePart(k, p) {
  if (examples.locked) return;
  if (doc.components.length >= 300) return status('วงจรมีอุปกรณ์ได้ไม่เกิน 300 ชิ้น');
  snapshot();
  const c = createPart(k, uid('c'), snapToGrid(p.x), snapToGrid(p.y), doc.components);
  group.clear();
  doc.components.push(c);
  placing = null;
  selection = c.id;
  render();
  makeWay(new Set([c.id]));
  changed();
  if (!pins.library || innerWidth <= 600) togglePanel('library', false);
  status('วางอุปกรณ์แล้ว · แตะวงกลมพอร์ตเพื่อต่อท่อ');
}
// Drag a card from the library onto the canvas (as on the electrical page). On a touch screen
// a sideways drag picks the part up; an up/down swipe still scrolls the library.
let libDrag = null,
  skipClick = false;
$('catalog').addEventListener('pointerdown', (e) => {
  const b = e.target.closest('[data-add]');
  if (sim || examples.locked || !b || e.button !== 0 || !e.isPrimary || libDrag) return;
  libDrag = {
    b,
    id: e.pointerId,
    x: e.clientX,
    y: e.clientY,
    ghost: null,
    touch: e.pointerType !== 'mouse',
  };
});
window.addEventListener('pointermove', (e) => {
  if (!libDrag || e.pointerId !== libDrag.id) return;
  const dx = e.clientX - libDrag.x,
    dy = e.clientY - libDrag.y;
  if (!libDrag.ghost) {
    if (Math.hypot(dx, dy) < 8 || (libDrag.touch && Math.abs(dx) < Math.abs(dy))) {
      if (libDrag.touch && Math.abs(dy) > 8) libDrag = null; // it is a scroll
      return;
    }
    const g = document.createElement('div');
    g.className = 'hyd-drag-ghost';
    g.innerHTML = libDrag.b.querySelector('svg').outerHTML;
    document.body.append(g);
    libDrag.ghost = g;
    try {
      libDrag.b.setPointerCapture(e.pointerId);
    } catch {}
    status('ลากไปปล่อยบนพื้นที่ทำงานเพื่อวาง ' + LIB[libDrag.b.dataset.add].name);
  }
  libDrag.ghost.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  e.preventDefault();
});
function endLibDrag(e, drop) {
  if (!libDrag || e.pointerId !== libDrag.id) return;
  const d = libDrag;
  libDrag = null;
  if (!d.ghost) return;
  d.ghost.remove();
  skipClick = true;
  setTimeout(() => (skipClick = false), 0);
  // Only a drop on the visible canvas counts (not on a panel lying over it).
  const under = document.elementFromPoint(e.clientX, e.clientY);
  if (drop && under && svg.contains(under)) {
    setMode('select');
    placePart(d.b.dataset.add, point(e));
  } else status('ยกเลิกการวาง');
}
window.addEventListener('pointerup', (e) => endLibDrag(e, true));
window.addEventListener('pointercancel', (e) => endLibDrag(e, false));
$('catalog').addEventListener('click', (e) => {
  const b = e.target.closest('[data-add]');
  if (skipClick || !b) return;
  if (examples.locked)
    return status('วงจรตัวอย่างอ่านอย่างเดียว · กด “งานของฉัน” หรือ “New circuit” เพื่อออกแบบ');
  if (sim) return status('หยุดการจำลองก่อนเพิ่มอุปกรณ์');
  setMode('select');
  placing = b.dataset.add;
  if (!pins.library || narrow()) togglePanel('library', false);
  markPlacing();
  status('แตะพื้นที่เพื่อวาง ' + LIB[placing].name + ' · Esc ยกเลิก');
});
$('exampleList').innerHTML = Object.entries(EXAMPLES)
  .map(([k, e]) => exampleCard(`data-example="${k}"`, e.title, e.th))
  .join('');
$('examplesBtn').onclick = () => {
  const mine = draftParts();
  $('mineCard')?.remove();
  if (mine) {
    $('exampleList').insertAdjacentHTML(
      'afterbegin',
      exampleCard('id="mineCard"', 'งานของฉัน', `กลับไปวงจรที่สร้างไว้ (${mine} ชิ้น)`),
    );
    $('mineCard').onclick = () => $('mineBtn').onclick();
  }
  $('examplesDialog').showModal();
};
// The home page links to <page>#examples to open this list straight away.
if (location.hash === '#examples') setTimeout(() => $('examplesBtn').click(), 0);
$('exampleList').onclick = (e) => {
  const name = e.target.closest('[data-example]')?.dataset.example;
  if (!name) return;
  const d = examples.open(name, {
    doc,
    history,
    future,
    message: $('autosave').textContent,
    problem: $('autosave').classList.contains('save-problem'),
  });
  $('examplesDialog').close();
  load(d, { name });
};
$('mineBtn').onclick = () => {
  $('examplesDialog').close();
  const restored = examples.restore();
  if (restored) load(restored.doc, { restored });
};
const draftParts = () => examples.draft?.doc.components.length || 0;
const workAtRisk = () => (examples.locked ? draftParts() : doc.components.length) > 0;
// New circuit and Open file ask first when they would replace the student's own work.
function replaceWith(d, message) {
  const go = () => {
    load(d);
    if (message) status(message);
  };
  if (!workAtRisk()) return go();
  askReplace({
    keep() {
      if (examples.locked) $('mineBtn').onclick();
      saveFile();
    },
    go,
  });
}
$('newBtn').onclick = () => {
  replaceWith(emptyDoc());
};
for (const m of ['select', 'wire', 'pan', 'box']) $(m + 'Btn').onclick = () => setMode(m);
// Branch points with no tube go; with one tube the tube is a dead end that would plug the
// port at its other end, so both go; with two tubes they are joined back into one tube.
function cleanNodes() {
  for (const n of doc.components.filter((c) => NODE.has(c.type))) {
    const ws = doc.wires.filter((w) => w.a[0] === n.id || w.b[0] === n.id);
    if (ws.length <= 1) {
      doc.wires = doc.wires.filter((w) => !ws.includes(w));
      doc.components = doc.components.filter((c) => c !== n);
    }
    if (ws.length === 2) {
      const [w1, w2] = ws.map((w) => (w.b[0] === n.id ? w : flip(w))),
        // w1 ends at the node, w2 (flipped) also ends at it: join w1 + reversed w2.
        r1 = route(w1),
        r2 = route(w2).reverse(),
        pts = simplifyRoute([...r1, ...r2.slice(1)]).slice(1, -1);
      if (pts.length > MAX_BENDS) continue;
      const pair = [key(...w1.a), key(...w2.a)].sort().join('|');
      if (
        key(...w1.a) === key(...w2.a) ||
        doc.wires.some((w) => [key(...w.a), key(...w.b)].sort().join('|') === pair)
      )
        continue;
      w1.b = w2.a;
      if (pts.length) w1.points = pts;
      else delete w1.points;
      if (w2.own) markOwn(w1);
      doc.wires = doc.wires.filter((w) => w.id !== w2.id);
      doc.components = doc.components.filter((c) => c !== n);
    }
  }
}
function remove() {
  if (examples.locked) return;
  if (!selection && !group.size) return;
  snapshot();
  pending = null;
  tubeBar();
  const gone = group.size ? new Set(group) : new Set([selection]);
  doc.components = doc.components.filter((c) => !gone.has(c.id));
  doc.wires = doc.wires.filter((w) => !gone.has(w.id) && !gone.has(w.a[0]) && !gone.has(w.b[0]));
  cleanNodes();
  selection = null;
  group.clear();
  changed();
}
$('deleteBtn').onclick = remove;
$('duplicateBtn').onclick = duplicate;
function travel(redo = false) {
  if (examples.locked) return;
  const from = redo ? future : history,
    to = redo ? history : future;
  if (!from.length) return;
  to.push(JSON.stringify(doc));
  doc = validateDoc(JSON.parse(from.pop()));
  selection = null;
  group.clear();
  pending = null;
  changed();
}
$('undoBtn').onclick = () => travel();
$('redoBtn').onclick = () => travel(true);
$('projectName').onchange = () => {
  if (examples.locked) return;
  snapshot();
  doc.title = $('projectName').value.trim() || 'New circuit';
  save();
  controls();
};
$('zoomIn').onclick = () => zoom(1.2);
$('zoomOut').onclick = () => zoom(1 / 1.2);
$('fitBtn').onclick = fit;
$('helpIcons').innerHTML = helpIcons({
  wire: 'ต่อท่อ (W)',
  cube: 'ดูแผงฝึก 3D',
});
$('firstComponent').onclick = () => {
  togglePanel('library', true);
  ($('catalog').querySelector('[data-add]:not([hidden])') || $('search')).focus({
    preventScroll: true,
  });
};
$('firstExample').onclick = () => $('examplesBtn').click();
$('startOwn').onclick = () => $('newBtn').click();
$('helpBtn').onclick = $('quickHelp').onclick = () => $('helpDialog').showModal();
document
  .querySelectorAll('dialog [data-close]')
  .forEach((b) => (b.onclick = () => b.closest('dialog').close()));
for (const id of ['helpDialog', 'examplesDialog'])
  $(id).addEventListener('click', (e) => {
    if (e.target === $(id)) $(id).close(); // a tap beside the window
  });
$('gridBtn').onclick = () => {
  grid = !grid;
  $('gridBtn').classList.toggle('active', grid);
  render();
};
$('zoomLabel').onclick = () => zoom(1 / view.scale);
// Panels behave like the electrical page: toggle library / properties panel, or hide both.
const ws = $('workspace');
const narrow = () => matchMedia('(max-width: 900px)').matches;
// Panels work as on the electrical page: open/closed per panel, and a pin (ปักหมุด) that docks
// a panel beside the canvas; unpinned it floats over the canvas and closes when you tap the
// canvas. Panel choices are stored separately for hydraulics.
const touchInput = matchMedia('(any-pointer:coarse)').matches,
  tabletTouch = matchMedia('(any-pointer:coarse) and (min-width:601px) and (max-width:1440px)'),
  panelStorageKey = tabletTouch.matches
    ? 'relaylab.hydraulics.tablet.panels'
    : 'relaylab.hydraulics.panels';
let pins = { library: innerWidth > 900 && !touchInput, inspector: innerWidth > 900 && !touchInput },
  panels = tabletTouch.matches
    ? { library: false, inspector: false }
    : { library: innerWidth > 600, inspector: innerWidth > 900 };
try {
  pins = { ...pins, ...JSON.parse(localStorage.getItem('relaylab.hydraulics.pins') || '{}') };
  panels = { ...panels, ...JSON.parse(localStorage.getItem(panelStorageKey) || '{}') };
} catch {}
let focusMode = false,
  focusPanels = null;
function syncPanels() {
  // The picture of the selected part can only be measured once its panel is on the screen.
  requestAnimationFrame(() =>
    cropPreviews($('properties').querySelectorAll('.inspector-hero svg')),
  );
  if (innerWidth <= 900 && panels.library && panels.inspector) panels.inspector = false;
  const left = innerWidth >= 1600 ? 280 : innerWidth <= 1150 ? 215 : 254,
    right = innerWidth >= 1600 ? 260 : innerWidth <= 1150 ? 195 : 234;
  ws.style.setProperty('--library-size', left + 'px');
  ws.style.setProperty('--inspector-size', right + 'px');
  ws.style.gridTemplateColumns =
    innerWidth > 900
      ? `${panels.library && pins.library ? left : 0}px minmax(0,1fr) ${panels.inspector && pins.inspector ? right : 0}px`
      : '';
  ws.classList.toggle('library-floating', !pins.library);
  ws.classList.toggle('inspector-floating', !pins.inspector);
  for (const [id, k] of [
    ['pinLibrary', 'library'],
    ['pinInspector', 'inspector'],
  ]) {
    $(id).setAttribute('aria-pressed', String(pins[k]));
    $(id).innerHTML =
      `<svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#${pins[k] ? 'ui-pin' : 'ui-unpin'}"/></svg>`;
    $(id).setAttribute('aria-label', pins[k] ? 'ยกเลิกหมุดแผง' : 'ปักหมุดแผง');
    $(id).title = pins[k] ? 'ยกเลิกหมุด ให้แผงลอย' : 'ปักหมุดให้แผงอยู่ค้าง';
  }
  ws.classList.toggle('library-hidden', !panels.library);
  ws.classList.toggle('inspector-hidden', !panels.inspector);
  for (const [id, k] of [
    ['libraryToggle', 'library'],
    ['inspectorToggle', 'inspector'],
  ]) {
    $(id).setAttribute('aria-expanded', String(panels[k]));
    $(id).classList.toggle('active', panels[k]);
  }
  document.body.classList.toggle('focus-mode', focusMode);
  focusLabel(focusMode);
  if (panels.library) requestAnimationFrame(() => cropPreviews());
  try {
    localStorage.setItem(panelStorageKey, JSON.stringify(panels));
  } catch {}
  requestAnimationFrame(render);
}
function togglePin(k) {
  pins[k] = !pins[k];
  try {
    localStorage.setItem('relaylab.hydraulics.pins', JSON.stringify(pins));
  } catch {}
  syncPanels();
}
function dismissFloatingPanels(keepInspector = false) {
  let changed = false;
  for (const k of ['library', 'inspector'])
    if (panels[k] && !pins[k] && !(k === 'inspector' && keepInspector)) {
      panels[k] = false;
      changed = true;
    }
  if (changed) syncPanels();
}
function togglePanel(k, value = !panels[k]) {
  if (!value && $(k + 'Panel').contains(document.activeElement)) document.activeElement.blur();
  panels[k] = value;
  if ((innerWidth <= 900 || (tabletTouch.matches && !pins.library && !pins.inspector)) && value)
    panels[k === 'library' ? 'inspector' : 'library'] = false;
  syncPanels();
}
const panel = (name, show) => togglePanel(name, show);
$('libraryToggle').onclick = () => togglePanel('library');
$('inspectorToggle').onclick = () => togglePanel('inspector');
$('collapseLibrary').onclick = () => togglePanel('library', false);
$('collapseInspector').onclick = () => togglePanel('inspector', false);
$('pinLibrary').onclick = () => togglePin('library');
$('pinInspector').onclick = () => togglePin('inspector');
// Expand mode: hide the top bar, status bar and both panels; pressing again restores them.
$('focusToggle').onclick = () => {
  focusMode = !focusMode;
  if (focusMode) {
    focusPanels = { ...panels };
    panels = { library: false, inspector: false };
  } else if (focusPanels) panels = { ...focusPanels };
  syncPanels();
};
function focusLabel(focus) {
  const b = $('focusToggle'),
    t = focus ? 'แสดงแถบ' : 'ขยายพื้นที่';
  b.setAttribute('aria-pressed', String(focus));
  b.classList.toggle('active', focus);
  b.title = t;
  b.setAttribute('aria-label', t);
  b.innerHTML = `<svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#ui-${focus ? 'collapse' : 'expand'}" /></svg><span>${t}</span>`;
}
syncPanels();
window.addEventListener('resize', syncPanels);
setupMenu();
// Category + search filter, like the electrical library.
$('categorySelect').innerHTML = ['All', ...GROUPS]
  .map((g) => `<option value="${esc(g)}">${g === 'All' ? 'All categories' : esc(g)}</option>`)
  .join('');
$('search').oninput = () => {
  const q = $('search').value.trim().toLowerCase(),
    cat = $('categorySelect').value;
  let n = 0;
  document.querySelectorAll('#catalog [data-add]').forEach((b) => {
    const t = LIB[b.dataset.add],
      hit =
        (cat === 'All' || t.group === cat) &&
        (!q || (t.name + ' ' + t.hint).toLowerCase().includes(q));
    b.hidden = !hit;
    if (b.parentElement.classList.contains('hi-card')) b.parentElement.hidden = !hit;
    n += hit;
  });
  $('categoryLabel').textContent = cat === 'All' ? 'All components' : cat;
  $('catalogCount').textContent = n;
  requestAnimationFrame(() => cropPreviews());
};
$('categorySelect').onchange = $('search').oninput;
$('search').oninput();
function download(blob, name) {
  const u = URL.createObjectURL(blob),
    a = document.createElement('a');
  a.href = u;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(u), 30000);
}
$('exportBtn').onclick = () => {
  if (examples.locked) return;
  showExport({
    title: () => doc.title,
    picture: pictureSVG,
    savePNG,
    saveFile,
    download,
    hasParts: () => doc.components.length > 0,
    status,
  });
};
function saveFile() {
  save();
  download(
    new Blob([JSON.stringify(doc, null, 2)], { type: 'application/json' }),
    fileName(doc.title, '.hydraulic.json'),
  );
  status('ส่งออกไฟล์วงจรแล้ว');
}
$('openBtn').onclick = () => $('file').click();
$('file').onchange = async () => {
  const f = $('file').files[0];
  if (!f) return;
  try {
    if (f.size > 1000000) throw Error('ไฟล์ใหญ่เกิน 1 MB');
    const d = validateDoc(readCircuit(await f.text(), 'Hydraulics'));
    replaceWith(d, 'เปิดไฟล์วงจรไฮดรอลิกส์แล้ว');
  } catch (e) {
    status('เปิดไฟล์ไม่ได้: ' + e.message, true);
  } finally {
    $('file').value = '';
  }
};
// The circuit as a picture of its own, with the strip for name, number and circuit code.
function pictureSVG(who) {
  save();
  const block = titleBlock(bounds(), {
      title: doc.title,
      subject: 'Hydraulics',
      who,
      code: doc.code,
    }),
    b = block.box;
  return {
    box: b,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" font-family="Inter, IBM Plex Sans Thai, sans-serif" width="${b.w}" height="${b.h}" viewBox="${b.x} ${b.y} ${b.w} ${b.h}"><rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" fill="white"/>${block.svg}${drawing(true)}</svg>`,
  };
}
$('pngSaveBtn').onclick = savePNG;
async function savePNG() {
  if (!doc.components.length) {
    status('เพิ่มอุปกรณ์ก่อนส่งออกภาพ');
    return;
  }
  const who = await askStudent();
  if (!who) return;
  try {
    const { svg: picture, box: b } = pictureSVG(who),
      scale = Math.min(2, 4096 / Math.max(b.w, b.h)),
      img = new Image(),
      u = URL.createObjectURL(new Blob([picture], { type: 'image/svg+xml' }));
    try {
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = u;
      });
      const canvas = document.createElement('canvas');
      canvas.width = Math.ceil(b.w * scale);
      canvas.height = Math.ceil(b.h * scale);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise((r) => canvas.toBlob(r, 'image/png'));
      if (!blob) throw Error();
      download(blob, handInName(doc.title, who, '.png'));
      status('ส่งออกภาพ PNG แล้ว');
    } finally {
      URL.revokeObjectURL(u);
    }
  } catch {
    status('ส่งออกภาพไม่สำเร็จ ลองลดขนาดวงจรแล้วส่งออกอีกครั้ง', true);
  }
}
// V, W, H and Space, as on the electrical pages.
function keys(e, k, mod) {
  if (!mod && ['v', 'w', 'h'].includes(k) && !(k === 'w' && (examples.locked || sim)))
    setMode({ v: 'select', w: 'wire', h: 'pan' }[k]);
  if (k === ' ' && !e.target.closest?.('button,summary,a')) {
    e.preventDefault();
    $('runBtn').click();
  }
}
document.addEventListener('keydown', (e) => {
  if (e.target.matches('input,select,textarea') || document.querySelector('dialog[open]')) return;
  if (e.key === 'Escape') {
    pending = null;
    placing = null;
    selection = null;
    group.clear();
    status('ยกเลิกการเลือกแล้ว');
    render();
    if (focusMode) $('focusToggle').click();
  }
  if (e.key === 'Backspace' && pending?.points.length) {
    e.preventDefault();
    pending.points.pop();
    tubeBar();
    render();
    return;
  }
  const mod = e.ctrlKey || e.metaKey,
    k = e.key.toLowerCase();
  if (examples.locked || sim) {
    if (k === 'f' && !mod) fit();
    keys(e, k, mod);
    return;
  }
  if (e.key === 'Delete' || (e.key === 'Backspace' && !pending)) remove();
  if (!mod && k === 'r') rotate();
  if (mod && k === 'c' && (group.size || selection)) clipboard = copyGroup();
  if (mod && k === 'v' && clipboard) {
    e.preventDefault();
    pasteGroup(clipboard);
  }
  if (mod && k === 'd') {
    e.preventDefault();
    duplicate();
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
    e.preventDefault();
    travel(e.shiftKey);
  }
  if (k === 'f' && !mod) fit();
  keys(e, k, mod);
  if (e.key === '/') {
    // as on the electrical page: jump to the library search
    e.preventDefault();
    if (!panels.library) togglePanel('library', true);
    $('search').focus();
  }
});
new ResizeObserver(() => {
  examples.locked ? fit() : render();
  plot();
}).observe(svg);
const showEmpty = () => ($('emptyState').hidden = doc.components.length > 0 || !!placing || !!sim);
function markPlacing() {
  showEmpty();
  document
    .querySelectorAll('#catalog [data-add]')
    .forEach((b) => b.classList.toggle('selected', b.dataset.add === placing));
}
if (startupWarning) saveState(startupWarning, true);
controls();
render();
fit();

// 3D training board: view and play; the circuit is edited in 2D.
const boardDialog = $('boardDialog');
let boardGeneration = 0;
$('boardBtn').onclick = async () => {
  const generation = ++boardGeneration;
  boardDialog.showModal();
  $('boardBtn').setAttribute('aria-expanded', 'true');
  $('boardTitle').textContent = doc.title;
  $('boardHint').textContent = 'กำลังเตรียมแผงฝึก…';
  $('boardLabels').setAttribute('aria-pressed', 'true');
  $('boardRun').disabled = !doc.components.length;
  try {
    const { openBoard } = await import('./hydraulic-board3d.js?v=f5b832f5');
    if (generation !== boardGeneration || !boardDialog.open) return;
    board = openBoard($('boardHost'), {
      doc,
      qualityButton: $('boardQuality'),
      press(control) {
        const [id, side] = control.split(':');
        sim?.press(
          doc.components.find((c) => c.id === id),
          side,
          'board',
        );
      },
      release: () => sim?.release('board'),
      read: () => ({
        state: sim?.state,
        running: !!sim?.running,
        pressed: sim?.pressed,
        off: sim?.off,
      }),
    });
    boardFrame();
    $('boardHint').textContent = doc.components.length
      ? 'กด Run แล้วกดปุ่มหรือคันโยกที่วาล์ว · ลากเพื่อหมุน ใช้สองนิ้วเลื่อนและซูม'
      : 'กลับไปวางอุปกรณ์ในวงจร 2D หรือเปิดตัวอย่างก่อน';
  } catch (err) {
    if (generation !== boardGeneration) return;
    console.error(err);
    $('boardHint').textContent = 'เปิดแผงฝึกไม่ได้ โปรดตรวจสอบการเชื่อมต่อและการรองรับ WebGL';
  }
};
function boardFrame() {
  if (!board) return;
  board.frame();
  requestAnimationFrame(boardFrame);
}
$('boardRun').onclick = () => $('runBtn').click();
$('boardReset').onclick = () => $('resetBtn').click();
$('boardLabels').onclick = () => {
  if (!board) return;
  const on = $('boardLabels').getAttribute('aria-pressed') !== 'true';
  $('boardLabels').setAttribute('aria-pressed', String(on));
  board.labels(on);
};
$('boardView').onclick = () => board?.reset();
$('boardClose').onclick = () => boardDialog.close();
boardDialog.addEventListener('close', () => {
  boardGeneration++;
  sim?.release('board');
  board?.dispose();
  board = null;
  $('boardBtn').setAttribute('aria-expanded', 'false');
  render();
});
svg.addEventListener('pointermove', (e) => {
  const p = point(e);
  $('cursorLabel').textContent = `X: ${Math.round(p.x / 20) * 20}  Y: ${Math.round(p.y / 20) * 20}`;
});
// Everything above has run: tells the guard in the page's head that the page is complete.
document.documentElement.dataset.ready = '1';
