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
import { partGuide } from './pneumatic-guides.js?v=88f64154';
import { askStudent, handInName, titleBlock } from './student-name.js?v=da912dda';
import { showExport } from './export-dialog.js?v=ff4418bd';
import { keepCode } from './circuit-code.js?v=8258b0ae';
import { bendsAround, crosses, symbolBoxes } from './wire-avoid.js?v=d2eca98d';
import { fileName, readCircuit } from './circuit-file.js?v=5637f078';
import { cylinderLabels, cylinderOptions } from './pneumatic-properties.js?v=8a010c51';
import {
  TYPES,
  MOVERS,
  strokeLength,
  key,
  portPoint,
  initialState,
  solve,
  step,
  validateDoc,
  defaultsFor,
  isValve,
  boxes,
  portEnabled,
  portLabel,
  valveProblems,
  valveMissing,
  FIELDS,
  groupDelay,
  operateDevice,
  backupUnreadable,
  emptyDoc,
  example,
  EXAMPLES,
  GROUPS,
  LIBRARY,
  MECHANICAL,
  tagOf,
  isElectric,
  isSwitch,
  portWords,
  setPortNaming,
  getPortNaming,
  PORT_NAMING_KEY,
} from './pneumatic-model.js?v=559c7823';
import { symbol, defs, esc, rodStops } from './pneumatic-symbols.js?v=a62df3bc';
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
const $ = (id) => document.getElementById(id),
  svg = $('canvas'),
  STORE = 'relaylab-pneumatic-v1',
  colors = {
    vacuum: '#8e6bd1',
    supply: '#007fb6',
    vent: '#c27b20',
    trapped: '#8c6bb1',
    leak: '#d54444',
  };
let showPressure = false,
  board = null,
  branching = false;
let doc = emptyDoc(),
  locked = false,
  sim,
  running = false,
  net,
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
  last = 0,
  lastPaint = 0,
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
// Student work that New circuit or Open file would replace: on the sheet, or saved while an example is open.
const draftParts = () => (locked ? guard.parts() : 0);
const workAtRisk = () => (locked ? draftParts() : doc.components.length) > 0;
sim = initialState(doc);
net = solve(doc, sim);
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
// Label set by the user (e.g. A, 1V1) or the default short tag (A3, V2).
const tag = tagOf;
// Branch points: on a tube (air) or on a wire (control circuit).
const NODE = new Set(['tubeNode', 'wireNode']);
const partOf = (id) => doc.components.find((c) => c.id === id);
const electricWire = (w) => isElectric(partOf(w.a[0]));
const hasSwitches = () => doc.components.some(isSwitch);
// Potential colours of the control circuit while simulating (+24 V red, 0 V blue).
const POTENTIAL = { '+': '#cf3b31', 0: '#2a66c0' };
import { draftGuard, hideConflict, showConflict } from './draft-guard.js?v=53a6cb6e';
import { cutaways } from './cutaway-buttons.js?v=52e91625';
import { sideState } from './pneumatic-model.js?v=559c7823';
const LIB = Object.fromEntries(LIBRARY().map((e) => [e.key, e]));
const how = cutaways(
  'air',
  [
    'valve32',
    'valve52',
    'double',
    'flowControl',
    'relay',
    'shuttle',
    'twoPressure',
    'quickExhaust',
    'timeDelay',
    'single',
    // third set
    'regulator2',
    'regulator2Adjustable',
    'regulatorGauge',
    'regulator3',
    'regulator3Adjustable',
    'serviceUnit',
    'serviceDetailed',
    'limitNO',
    'limitNC',
    'limitCO',
    'limitRollCO',
    'proxMagnetic',
    'proxInductive',
    'proxCapacitive',
    'proxOptical',
    'reedNO',
    'reedNC',
    'reedCO',
    'pilotCheck',
    'pilotCheckSpring',
    'timerOn',
    'timerOff',
  ],
  (k) => ({
    id: 'preview',
    type: LIB[k].type,
    ...defaultsFor(LIB[k].type),
    ...LIB[k].preset,
  }),
  (c) =>
    running && doc.components.includes(c)
      ? {
          s: sim,
          doc,
          net: {
            ports: net.ports,
            wireFlow: net.wireFlow,
            signal: ['left', 'right'].some((side) => sideState(c, side, sim) === 'on'),
          },
        }
      : null,
  (c, d) => {
    const name = (c.label || '').toUpperCase(),
      e = d.symbol || {};
    return (
      defs +
      symbol(c, {
        valve: { [c.id]: d.cell },
        position: { [c.id]: d.move },
        emech: { [c.id]: e.emech },
        powered: { [c.id]: e.powered },
        relay: { [name]: e.relay },
        tacc: { [name]: e.tacc || 0 },
      })
    );
  },
);
function save() {
  if (locked) return;
  keepCode(doc);
  if (autosaveBlocked) return;
  try {
    validateDoc(JSON.parse(JSON.stringify(doc))); // never store a draft that would not reopen
  } catch (err) {
    saveState('บันทึกอัตโนมัติไม่ได้: ' + err.message, true);
    return;
  }
  const other = guard.conflict(JSON.stringify(doc));
  if (other) {
    saveState('ยังไม่ได้บันทึก · งานนี้ถูกบันทึกจากอีกแท็บ', true);
    showConflict({
      openLatest: () => {
        const mine = JSON.stringify(doc);
        guard.sync();
        load(validateDoc(JSON.parse(storage.getItem(STORE))));
        history.push(mine);
        controls();
      },
      keepThis: () => {
        const latest = storage.getItem(STORE);
        guard.sync();
        save();
        history.push(latest);
        future = [];
        controls();
        status('บันทึกงานในแท็บนี้แล้ว');
      },
    });
    return false;
  }
  hideConflict();
  try {
    storage.setItem(STORE, JSON.stringify(doc));
    guard.sync();
    saveState('Auto-saved in this browser');
  } catch {
    saveState('บันทึกอัตโนมัติไม่ได้ กรุณาส่งออกไฟล์เก็บไว้', true);
  }
}
function snapshot() {
  // Before the first undo step, so undo never leads back to a circuit without its code.
  if (!locked) keepCode(doc);
  history.push(JSON.stringify(doc));
  if (history.length > 60) history.shift();
  future = [];
}
function changed() {
  trace = [];
  sim = initialState(doc);
  net = solve(doc, sim);
  save();
  controls();
  render();
}
function editable() {
  if (locked) {
    status('วงจรตัวอย่างอ่านอย่างเดียว · กด “งานของฉัน” หรือ “New circuit” เพื่อออกแบบ');
    return false;
  }
  if (running) {
    status('หยุดพักการจำลองก่อนแก้ไขวงจร');
    return false;
  }
  return true;
}
function stop() {
  running = false;
  release();
  runLabel();
}
// Manual actuators on a valve: momentary (push button, lever) or latching (detent).
const MANUAL = ['pushbutton', 'lever', 'detent'];
const manualSides = (c) =>
  ['L', 'R'].filter((s) => MANUAL.includes(c[s === 'L' ? 'leftAct' : 'rightAct']));
const sideSignals = (side) => (side === 'L' ? sim.active : sim.activeRight);
function manualLabel(c, side) {
  const act = c[side === 'L' ? 'leftAct' : 'rightAct'],
    arrow = manualSides(c).length > 1 ? (side === 'L' ? '◀\uFE0E ' : '▶\uFE0E ') : '';
  if (act === 'detent')
    return arrow + (sideSignals(side)[c.id] ? 'Release · ปลดค้าง' : 'Switch · โยกค้าง');
  return arrow + 'Hold · กดค้าง';
}
// Middle of a valve body at its current position (the boxes shift with the position).
function valveMid(c) {
  if (!isValve(c)) return 0;
  const n = boxes(c).length,
    a = sim.valve?.[c.id] ?? 0;
  return (n - 1 - 2 * a) * 30;
}
const sourceLabel = (id) => (sim.off[id] ? 'Turn air on · เปิดลม' : 'Turn air off · ปิดลม');
function runLabel() {
  $('boardRun').textContent = running ? 'Pause' : 'Run';
  const b = $('runBtn'),
    t = running ? 'พักจำลอง' : sim.time ? 'จำลองต่อ' : 'เริ่มจำลอง';
  b.innerHTML = `<svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#ui-${running ? 'pause' : 'play'}" /></svg><span>${t}</span>`;
  b.title = t;
  b.setAttribute('aria-label', t);
  b.classList.toggle('running', running);
}
function setMode(m) {
  mode = m;
  placing = null;
  pending = null;
  for (const id of ['select', 'wire', 'pan', 'box'])
    $(id + 'Btn').classList.toggle('active', id === m);
  document.body.classList.toggle('wire-mode', m === 'wire');
  if (m === 'wire' || m === 'pan') group.clear();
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
const showMode = () =>
  ($('modeLabel').textContent = running
    ? 'Simulating'
    : sim.time
      ? 'Paused'
      : locked
        ? 'Example · read-only'
        : 'Design mode');
function controls() {
  $('projectName').value = doc.title;
  $('projectName').disabled = locked || running;
  $('docLabel').textContent = doc.title;
  $('exampleBadge').hidden = !locked;
  document.body.classList.toggle('read-only', !!locked);
  const mine = locked && draftParts() > 0;
  $('mineBtn').hidden = running || !mine;
  $('moreMenu').querySelector('[data-action=mineBtn]').hidden = $('mineBtn').hidden;
  $('startOwn').hidden = !locked || running || mine;
  $('simPanel').hidden = !running && !sim.time;
  showMode();
  runLabel();
  $('statusDot').classList.toggle('running', running);
  document.body.classList.toggle('simulating', running || !!sim.time);
  $('counts').textContent = [
    many(
      doc.components.filter((c) => !NODE.has(c.type) && !TYPES[c.type].drawing).length,
      'component',
    ),
    many(doc.wires.filter((w) => !electricWire(w)).length, 'tube'),
    many(doc.wires.filter(electricWire).length, 'wire'),
  ].join(' · ');
  for (const id of ['undoBtn', 'redoBtn']) $(id).disabled = locked || running;
  $('undoBtn').disabled = locked || running || !history.length;
  $('redoBtn').disabled = locked || running || !future.length;
  for (const b of document.querySelectorAll(
    '#exportBtn,#pngSaveBtn,[data-action="exportBtn"],[data-action="pngSaveBtn"]',
  ))
    b.disabled = locked;
  document
    .querySelectorAll('[data-add]')
    .forEach((b) => b.setAttribute('aria-disabled', locked || running));
  $('controls').innerHTML =
    doc.components
      .flatMap((c) => {
        const btn = (control, text) =>
          `<button data-control="${control}" ${running ? '' : 'disabled'}><b>${esc(tag(c))}</b><span>${text}</span></button>`;
        if (TYPES[c.type].supply || c.type === 'startupValve')
          return [btn(c.id, sourceLabel(c.id))];
        if (TYPES[c.type].logic)
          return [
            `<button data-logic-open="${c.id}"><b>${esc(tag(c))}</b><span>Program · ดูโปรแกรม</span></button>`,
          ];
        if (!isValve(c) && !isSwitch(c)) return [];
        return manualSides(c).map((side) => btn(c.id + ':' + side, manualLabel(c, side)));
      })
      .join('') || '<p class="pneu-sub">เพิ่มแหล่งจ่ายลมและวาล์ว หรือเปิดวงจรตัวอย่าง</p>';
  properties();
}
function heroOf(c) {
  const ports = TYPES[c.type].ports.map((_, i) => portLabel(c, i)).filter(Boolean);
  return partHero(
    `<svg viewBox="-60 -60 120 120" aria-hidden="true"><g class="preview">${symbol(c, {}, true)}</g></svg>`,
    TYPES[c.type].name,
    Object.values(LIB).find((e) => e.type === c.type)?.group || '',
    ports.length ? 'Ports: ' + ports.join(' · ') : '',
  );
}
const exampleNote = () =>
  emptyNote(
    'วงจรตัวอย่าง · อ่านอย่างเดียว',
    `กดเริ่มจำลองเพื่อทดลอง<br>กด “New circuit” เพื่อสร้างวงจรของคุณเอง`,
  ) + `<p class="pneu-sub"><b>${esc(doc.title)}</b><br>${esc(exampleText)}</p>`;
// Properties of the selected part (design mode): label, valve body options, actuators.
const FIELD_LABELS = {
  text: 'Text · ข้อความ',
  fontSize: 'Font size · ขนาดตัวอักษร',
  width: 'Width · ความกว้าง',
  height: 'Height · ความสูง',
  dashed: 'Dashed · เส้นประ',
  outlets: 'Outlets · จำนวนช่องจ่ายลม',
  label: 'Tag · ชื่ออุปกรณ์',
  normal: 'Normal position · สภาวะปกติ',
  centre: 'Centre position · ตำแหน่งกลาง',
  leftAct: 'Left actuator · ตัวขับซ้าย',
  leftSpring: 'Left spring return · สปริงซ้าย',
  rightAct: 'Right actuator · ตัวขับขวา',
  rightSpring: 'Right spring return · สปริงขวา',
  force: 'Load force (N) · แรงภาระ (+ ต้านการยืด, − ช่วยยืด)',
  s1: 'Stroke 1 (mm) · ช่วงชักที่ 1',
  s2: 'Stroke 2 (mm) · ช่วงชักที่ 2',
  stroke: 'Max. stroke (mm) · ระยะชักสูงสุด',
  pistonArea: 'Piston area (cm²) · พื้นที่ลูกสูบ',
  ringArea: 'Piston ring area (cm²) · พื้นที่ด้านก้านสูบ',
  pressure: 'Operating pressure (bar) · ความดันใช้งาน',
  hysteresis: 'Hysteresis (bar) · ส่วนต่างก่อนคืนสวิตช์',
  setting: 'Switching pressure (bar) · ความดันที่ทำให้สลับ',
  delay: 'Delay (s) · เวลาหน่วง',
  preset: 'Preset (counts) · จำนวนนับที่ตั้ง',
  sensor: 'Cylinder · กระบอกสูบที่กด/ตรวจจับ',
  leftCoil: 'Left solenoid name · ชื่อโซลินอยด์ซ้าย',
  rightCoil: 'Right solenoid name · ชื่อโซลินอยด์ขวา',
  sensorAt: 'At · ตำแหน่งที่กด',
  initial: 'Initial position · ตำแหน่งเริ่มต้น',
  startPos: 'Piston start position (mm) · ตำแหน่งลูกสูบเริ่มต้น',
  plugs: 'Unconnected ports · ปลายพอร์ตที่ไม่ได้ต่อท่อ',
  opening: 'Opening (%) · ความเปิดรูหรี่',
};
let propsKey = '';
function tubeProperties(w) {
  const k = 'wire' + JSON.stringify(w) + locked + running;
  if (k === propsKey) return;
  propsKey = k;
  const name = (end) => {
      const c = doc.components.find((c) => c.id === end[0]);
      if (c.type === 'wireNode') return 'จุดแยกสายไฟ';
      return NODE.has(c.type) ? 'จุดแยกท่อ' : tag(c) + ' ' + portLabel(c, end[1]);
    },
    dis = locked || running ? 'disabled' : '',
    // A control-circuit wire is a wire (สายไฟ), not a tube.
    el = electricWire(w),
    [en, th] = el ? ['Wire', 'สายไฟ'] : ['Tube', 'ท่อลม'],
    thShort = el ? 'สาย' : 'ท่อ';
  $('properties').innerHTML =
    `<p class="pneu-sub"><b>${en} · ${th}</b><br>${esc(name(w.a))} → ${esc(name(w.b))}<br>ลากสี่เหลี่ยมบน${thShort}เพื่อขยับช่วง${thShort} · ลากจุดเพื่อย้ายมุม</p>` +
    (el
      ? ''
      : `<label class="prop"><span>Line · ชนิดเส้น</span><select data-line ${dis}><option value="working">Working line · เส้นงาน</option><option value="pilot" ${w.line === 'pilot' ? 'selected' : ''}>Pilot line · เส้นไพลอต</option></select></label>`) +
    `<div class="wire-tools"><button data-tube="bend" ${dis}>＋ เพิ่มช่วงหักมุม</button><button data-tube="auto" ${dis}>⌁ จัด${thShort}อัตโนมัติ</button><button data-tube="delete" ${dis}>⌫ ลบ${thShort}นี้</button></div>`;
}
// Program window of a logic module, loaded when it is first opened.
async function openLogic(id) {
  const { openLogicEditor } = await import('./logic-editor.js?v=c9931a3d');
  openLogicEditor(
    () => {
      const part = doc.components.find((c) => c.id === id);
      return part && { part, locked, running, live: running || sim.time ? sim.lm?.[id] : null };
    },
    (program) => {
      if (!editable()) return false;
      try {
        const checked = validateDoc({
          ...doc,
          components: doc.components.map((c) => (c.id === id ? { ...c, program } : c)),
        });
        snapshot();
        doc = checked;
        changed();
        return true;
      } catch (err) {
        status(err.message, true);
        return false;
      }
    },
  );
}
$('properties').addEventListener('click', (e) => {
  if (e.target.closest('[data-logic]')) openLogic(selection);
  const b = e.target.closest('[data-tube]'),
    w = doc.wires.find((w) => w.id === selection);
  if (!b || !w || !editable() || running) return;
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
    k = 'group' + [...group].join() + locked + running;
  if (k === propsKey) return;
  propsKey = k;
  const dis = locked || running ? 'disabled' : '';
  $('properties').innerHTML =
    emptyNote(`เลือก ${n} รายการ`, 'ลากชิ้นใดชิ้นหนึ่งเพื่อย้ายทั้งกลุ่ม<br>ท่อที่อยู่ในกลุ่มย้ายตาม') +
    partTools(['duplicate', 'delete'], dis);
}
$('properties').addEventListener('click', (e) => {
  const act = e.target.closest('[data-act]')?.dataset.act;
  if (act === 'duplicate') duplicate();
  if (act === 'delete') remove();
});
function properties() {
  how.properties(group.size > 1 ? null : doc.components.find((c) => c.id === selection));
  if (group.size > 1) return groupProperties();
  const tube = doc.wires.find((w) => w.id === selection);
  if (tube && !running) return tubeProperties(tube);
  const c = doc.components.find((c) => c.id === selection),
    cylinders = c && !running && FIELDS[c.type].sensor ? cylinderLabels(doc.components) : null,
    k =
      c && (!running || TYPES[c.type].meter || TYPES[c.type].logic)
        ? JSON.stringify([c, locked, cylinders, running])
        : '';
  if ((k || 'none' + [locked, running, doc.title]) === propsKey) return; // unchanged: keep the form (and any focus) as it is
  propsKey = k || 'none' + [locked, running, doc.title];
  if (!k) {
    $('properties').innerHTML = running ? '' : locked ? exampleNote() : NOTHING_SELECTED;
    return;
  }
  const t = TYPES[c.type],
    roller = MECHANICAL.includes(c.leftAct) || MECHANICAL.includes(c.rightAct) || !!t.mech,
    rows = running
      ? []
      : Object.entries(FIELDS[c.type])
          .filter(
            ([name, f]) =>
              f.kind !== 'fixed' &&
              f.kind !== 'program' &&
              !f.hidden &&
              (roller || !name.startsWith('sensor')) &&
              // a solenoid name only on a side driven by a solenoid
              (!/^(left|right)Coil$/.test(name) || c[name.replace('Coil', 'Act')] === 'solenoid'),
          )
          .map(([name, f]) => {
            const lab = esc(
                name === 'startPos' && c.type === 'semiRotary'
                  ? 'Start angle (°) · มุมเริ่มต้น'
                  : t.device && f.hint
                    ? (name === 'label' && c.sp1 !== undefined
                        ? 'Out A'
                        : name === 'outB'
                          ? 'Out B'
                          : name) +
                      ' · ' +
                      f.hint +
                      (f.unit ? ' (' + f.unit + ')' : '')
                    : FIELD_LABELS[name] || f.hint || name,
              ),
              dis = locked || f.readOnly ? 'disabled' : '';
            if (name === 'text')
              return `<label class="prop"><span>${lab}</span><textarea rows="4" data-field="text" maxlength="${f.max}" ${dis}>${esc(c.text)}</textarea></label>`;
            if (f.kind === 'plugs') {
              // One row per working port: open to atmosphere, plugged or marked as an exhaust (only
              // when no tube is on it).
              const ports = TYPES[c.type].ports
                .map((q, i) => [q, i])
                .filter(([q, i]) => q[2] !== 'pilot' && !(t.pilotCheck && i === 2));
              return `<div class="prop"><span>${lab}</span><div class="plug-grid">${ports
                .map(([q, i]) => {
                  const tubed = doc.wires.some(
                    (w) => key(...w.a) === key(c.id, i) || key(...w.b) === key(c.id, i),
                  );
                  return `<label><b>${esc(portLabel(c, i))}</b><select data-plug="${i}" ${dis || (tubed ? 'disabled' : '')}><option value="">${tubed ? 'Tube connected · ต่อท่อแล้ว' : 'Open · เปิดสู่บรรยากาศ'}</option><option value="plug" ${c.plugs?.[i] === 'plug' && !tubed ? 'selected' : ''}>Plug · อุดปิด</option><option value="exhaust" ${c.plugs?.[i] === 'exhaust' && !tubed ? 'selected' : ''}>Exhaust · ทางระบายลม ▽</option></select></label>`;
                })
                .join('')}</div></div>`;
            }
            if (name === 'sensor')
              return `<label class="prop"><span>${lab}</span><select data-field="sensor" ${dis}>${cylinderOptions(cylinders, c.sensor)}</select></label>`;
            if (f.kind === 'enum')
              return `<label class="prop"><span>${lab}</span><select data-field="${name}" ${dis}>${f.values.map((v) => `<option value="${v}" ${c[name] === v ? 'selected' : ''}>${esc(f.labels?.[v] || v)}</option>`).join('')}</select></label>`;
            if (f.kind === 'bool')
              return `<label class="prop check"><input type="checkbox" data-field="${name}" ${c[name] ? 'checked' : ''} ${dis}><span>${lab}</span></label>`;
            if (f.kind === 'number')
              return `<label class="prop"><span>${lab}</span><input type="number" data-field="${name}" min="${f.min}" max="${f.max}" step="${f.step || 0.1}" value="${c[name]}" ${dis}></label>`;
            return `<label class="prop"><span>${lab}</span><input data-field="${name}" maxlength="${f.max}" value="${esc(c[name])}" placeholder="${esc(tag(c))}" autocapitalize="characters" autocorrect="off" autocomplete="off" spellcheck="false" ${dis}></label>`;
          });
  $('properties').innerHTML =
    heroOf(c) +
    partGuide(c.type) +
    `<p class="pneu-sub">${esc(portWords(c.type, t.hint))}</p>` +
    (valveMissing(c).length
      ? `<p class="pneu-sub warn-note">ยังต้องกำหนด: ${esc(valveMissing(c).join(' · '))}</p>`
      : '') +
    (t.delayGroup ? '<p>เวลาหน่วง ' + groupDelay(c).toFixed(2) + ' s</p>' : '') +
    (['flowMeterTotal', 'flowSensor'].includes(c.type)
      ? '<button data-reset-volume>Reset · ล้างปริมาตรสะสม</button>'
      : '') +
    rows.join('') +
    (t.logic
      ? `<div class="prop-buttons"><button data-logic>${running || locked ? 'Program · ดูโปรแกรม' : 'Edit program · แก้โปรแกรม'}</button></div>`
      : '') +
    (running || NODE.has(c.type)
      ? ''
      : partTools(['duplicate', 'delete'], locked ? 'disabled' : ''));
  cropPreviews($('properties').querySelectorAll('.inspector-hero svg'));
}
$('properties').addEventListener(
  'toggle',
  (e) => {
    if (!e.target.matches('.guide-card')) return;
    try {
      localStorage.setItem('relaylab.guideOpen', String(e.target.open));
    } catch {}
  },
  true,
);
$('properties').addEventListener('click', (e) => {
  if (e.target.closest('[data-reset-volume]') && sim.devices?.[selection])
    sim.devices[selection].total = 0;
});
$('properties').addEventListener('change', (e) => {
  if (e.target.matches('[data-line]')) {
    const tube = doc.wires.find((w) => w.id === selection);
    if (!tube || electricWire(tube) || !editable() || running) return;
    snapshot();
    tube.line = e.target.value;
    changed();
    return;
  }
  const plug = e.target.closest('[data-plug]');
  const el = plug || e.target.closest('[data-field]'),
    c = doc.components.find((c) => c.id === selection);
  if (!el || !c || !editable()) return;
  let next;
  if (plug) {
    const plugs = { ...c.plugs };
    if (plug.value === 'plug' || plug.value === 'exhaust') plugs[plug.dataset.plug] = plug.value;
    else delete plugs[plug.dataset.plug];
    next = { ...c, plugs };
  } else {
    const f = FIELDS[c.type][el.dataset.field],
      value =
        f.kind === 'bool'
          ? el.checked
          : f.kind === 'number' || el.dataset.field === 'outlets'
            ? Number(el.value)
            : el.dataset.field === 'text'
              ? el.value
              : el.value.trim();
    next = { ...c, [el.dataset.field]: value };
    // A 5/3 valve is spring-centred (springs on both sides) or has none: the two go together.
    if (c.type === 'valve53' && /^(left|right)Spring$/.test(el.dataset.field))
      next.leftSpring = next.rightSpring = value;
  }
  const problems = valveProblems(next);
  if (problems.length) {
    status(problems.join(' · '), true);
    propsKey = '';
    properties();
    return;
  }
  try {
    // Validate the whole document with the change; tubes on removed pilot ports go too.
    const trial = structuredClone(doc);
    trial.components = trial.components.map((x) => (x.id === c.id ? next : x));
    trial.wires = trial.wires.filter((w) =>
      [w.a, w.b].every(([id, p]) => {
        const part = trial.components.find((x) => x.id === id);
        return portEnabled(part, p);
      }),
    );
    const removed = doc.wires.length - trial.wires.length;
    const checked = validateDoc(trial);
    snapshot();
    doc = checked;
    if (removed) cleanNodes();
    changed();
    status(removed ? `เปลี่ยนค่าแล้ว · ลบท่อที่ต่อพอร์ตซึ่งไม่มีแล้ว ${removed} เส้น` : 'เปลี่ยนค่าแล้ว');
  } catch (err) {
    status(err.message, true);
    propsKey = '';
    properties();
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
    TYPES[c.type].ports.forEach((_, i) => {
      if (portEnabled(c, i)) m.set(key(c.id, i), portPoint(c, i));
    });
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
    type: electricWire(w) ? 'wireNode' : 'tubeNode',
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
    ...(w.line ? { line: w.line } : {}),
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
  if (running || locked || pending) return '';
  const w = doc.wires.find((w) => w.id === selection);
  if (!w) return '';
  const r = route(w),
    k = 1 / view.scale;
  return (
    r
      .slice(0, -1)
      .map((a, i) => {
        const b = r[i + 1];
        return `<g data-wire-handle="segment" data-index="${i}" transform="translate(${(a.x + b.x) / 2} ${(a.y + b.y) / 2}) scale(${k})" style="cursor:${a.y === b.y ? 'ns-resize' : 'ew-resize'}"><title>ลากเพื่อขยับช่วงท่อ</title><rect x="-16" y="-16" width="32" height="32" fill="transparent"/><rect x="-6" y="-6" width="12" height="12" rx="2" fill="#fff" stroke="#0a9a81" stroke-width="2"/></g>`;
      })
      .join('') +
    r
      .slice(1, -1)
      .map(
        (q, i) =>
          `<g data-wire-handle="bend" data-index="${i + 1}" transform="translate(${q.x} ${q.y}) scale(${k})" style="cursor:move"><title>ลากจุดหักมุม</title><circle r="15" fill="transparent"/><circle r="5" fill="#0a9a81"/></g>`,
      )
      .join('')
  );
}
// Like on the electrical pages: open circles mark the ports on the screen, not on pictures.
const PORT_MARK = /<circle class="port"[^>]*\/>/g;
function drawing(exporting = false) {
  const ports = portMap(),
    // The scene is redrawn many times a second: a negative delay keeps the pulses moving on
    // from where they were instead of restarting.
    flowPhase = -((performance.now() / 1000) % 0.9).toFixed(3);
  const wires = doc.wires.map((w) => {
    const d = wirePath(w, ports);
    if (electricWire(w)) {
      // Control-circuit wire: thin and dark; red at +24 V, blue at 0 V while simulating.
      const pot = running || sim.time ? sim.wire?.[key(...w.a)] : '',
        sel = selection === w.id && !exporting;
      return `<g data-wire="${w.id}">${exporting ? '' : `<path d="${d}" fill="none" stroke="transparent" stroke-width="${16 / view.scale}"/>`}<path d="${d}" fill="none" stroke="${sel ? '#0a9a81' : POTENTIAL[pot] || '#3f4f57'}" stroke-width="${sel ? 3.5 : pot ? 2 : 1.6}"/></g>`;
    }
    const color = running || sim.time ? colors[net.wireStates[w.id]] : '#738f9b';
    return `<g data-wire="${w.id}">${exporting ? '' : `<path d="${d}" fill="none" stroke="transparent" stroke-width="${16 / view.scale}"/>`}<path d="${d}" fill="none" stroke="${selection === w.id && !exporting ? '#0a9a81' : color}" stroke-width="${selection === w.id && !exporting ? 4 : 2.5}" ${w.line === 'pilot' ? 'stroke-dasharray="10 5"' : ''}/>${
      // Air on the move (as the current flow on the electrical page): light pulses run along
      // a pressurised tube from the supply side while the simulation runs.
      running &&
      !exporting &&
      (net.wireStates[w.id] === 'supply' || net.exhaustFlow?.[w.id]) &&
      net.wireFlow?.[w.id]
        ? `<path class="air-flow${net.wireFlow[w.id] < 0 ? ' rev' : ''}" d="${d}" fill="none" pointer-events="none" style="animation-delay:${flowPhase}s"/>`
        : ''
    }</g>`;
  });
  const view2 = { ...sim, ports: net.ports };
  const parts = doc.components.map(
    (c) =>
      `<g data-part="${c.id}" class="part" transform="translate(${c.x} ${c.y})">${(selection === c.id || group.has(c.id)) && !exporting ? (NODE.has(c.type) ? '<circle r="11" fill="none" stroke="#10a488" stroke-width="2" pointer-events="none"/>' : '<rect class="sel-box" x="-40" y="-40" width="80" height="80" rx="7" fill="none" stroke="#10a488" stroke-dasharray="5 4" pointer-events="none"/>') : ''}${NODE.has(c.type) ? '' : partTag(c)}${NODE.has(c.type) ? '' : hitRect(c)}<g class="sym">${exporting ? symbol(c, view2).replace(PORT_MARK, '') : symbol(c, view2)}</g></g>`,
  );
  // Distance-rule marks: label each roller valve at the rod-tip position that trips it.
  const marks = [];
  // Limit switches and sensors on the control circuit are marked the same way (S1.3 at the end).
  for (const v of doc.components.filter((c) => (isValve(c) || TYPES[c.type].mech) && c.sensor)) {
    if (!TYPES[v.type].mech && !MECHANICAL.includes(v.leftAct) && !MECHANICAL.includes(v.rightAct))
      continue;
    const cyl = doc.components.find(
      (c) =>
        (TYPES[c.type].linear || ['single', 'double'].includes(c.type)) &&
        tag(c).toUpperCase() === v.sensor.toUpperCase(),
    );
    if (!cyl) continue;
    const end = v.sensorAt === 'end',
      stops = rodStops(cyl.type),
      x = cyl.x + stops[Number(end)],
      on = TYPES[v.type].mech ? sim.emech?.[v.id] : sim.mech?.[v.id];
    marks.push(
      `<g pointer-events="none"><line x1="${x}" y1="${cyl.y - 4}" x2="${x}" y2="${cyl.y - 30}" stroke="${on ? '#0a9a81' : '#7c97a1'}" stroke-width="${on ? 2.5 : 1.5}" stroke-dasharray="3 2"/><text x="${x}" y="${cyl.y - 34}" text-anchor="middle" font-family="Inter, IBM Plex Sans Thai, sans-serif" font-size="11" fill="${on ? '#0a9a81' : '#4f5f58'}">${esc(tag(v))}</text></g>`,
    );
  }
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
  // Pressure display (FluidSIM "show pressures"): the bar value next to every working port.
  const pressures = [];
  if (showPressure && (running || sim.time) && !exporting)
    for (const c of doc.components)
      TYPES[c.type].ports.forEach((q, i) => {
        if (['junction', 'tubeNode', 'wireNode'].includes(c.type) || !portEnabled(c, i)) return;
        const p = sim.pressure?.[key(c.id, i)];
        if (p === undefined) return;
        const pt = portPoint(c, i);
        pressures.push(
          `<text x="${pt.x + 6}" y="${pt.y - 5}" font-family="Inter, IBM Plex Sans Thai, sans-serif" font-size="10" font-weight="bold" fill="${p > 0 ? '#0b6f8c' : '#7c97a1'}" stroke="#fff" stroke-width="3" paint-order="stroke" pointer-events="none">${p.toFixed(1)}</text>`,
        );
      });
  // One entry per element, so that paintScene can replace a single one.
  return [defs, ...wires, ...parts, ...marks, ...pressures, `<g>${selected}</g>`];
}
const READING_NAME = {
  single: 'Single-acting',
  double: 'Double-acting',
  semiRotary: 'Semi-rotary',
  airMotor: 'Air motor',
  timeDelay: 'Time delay valve',
  gauge: 'Pressure gauge',
  pressureSeq: 'Pressure sequence valve',
};
const bar = (p) => (p ?? 0).toFixed(1) + ' bar';
function reading(c) {
  if (c.type === 'gauge') {
    const p = sim.pressure?.[key(c.id, 0)] ?? 0;
    return `<strong>${bar(p)}</strong> <small>Pressure · ความดัน</small><progress max="10" value="${Math.min(p, 10)}"></progress>`;
  }
  if (c.type === 'pressureSeq') {
    const k = key(
        c.id,
        TYPES.pressureSeq.ports.findIndex((q) => q[2] === 'pilot' && q[3] === 'L'),
      ),
      p = sim.pressure?.[k] ?? 0;
    return `<strong>${bar(p)} / ${bar(c.setting)}</strong> <small>Pilot · ความดันไพลอท / ค่าที่ตั้ง</small><progress max="${c.setting}" value="${Math.min(p, c.setting)}"></progress>`;
  }
  if (c.type === 'timeDelay') {
    const t = Math.min(sim.timer?.[c.id] || 0, c.delay);
    return `<strong>${t.toFixed(1)} / ${c.delay.toFixed(1)} s</strong> <small>Delay · เวลาหน่วง</small><progress max="${c.delay}" value="${t}"></progress>`;
  }
  if (c.type === 'airMotor') {
    const v = sim.speed?.[c.id] || 0;
    return `<strong>${v > 0 ? '↻' : v < 0 ? '↺' : '■'}</strong> <small>${v > 0 ? 'Turning (A→B) · หมุนไป' : v < 0 ? 'Turning (B→A) · หมุนกลับ' : 'Stopped · หยุด'}</small><br>`;
  }
  const p = sim.position[c.id] || 0,
    value = c.type === 'semiRotary' ? Math.round(p * 180) + '°' : Math.round(p * 100) + '%',
    what = c.type === 'semiRotary' ? 'Angle · มุมหมุน' : 'Extended · ระยะยืด';
  let extra = '';
  if (c.type !== 'semiRotary') {
    const v = sim.velocity?.[c.id] || 0,
      f = sim.force?.[c.id],
      stall = sim.load?.[c.id] === 'stall';
    extra =
      `<br><small>v = ${Math.abs(v).toFixed(2)} m/s${v ? (v > 0 ? ' (ยืด)' : ' (หด)') : ''}` +
      (f ? ` · F = ${Math.abs(Math.round(f))} N ${f > 0 ? '(ดัน)' : '(ดึง)'}` : '') +
      ` · ${Math.round(p * strokeLength(c))} mm</small>` +
      (stall ? '<br><small class="warn">Stalled · แรงไม่พอ: ภาระมากกว่าแรงจากความดัน</small>' : '') +
      '<br>';
  }
  return `<strong>${value}</strong> <small>${what}</small><progress max="1" value="${p}"></progress>${extra}`;
}
// Displacement–time diagram (FluidSIM "state diagram"): one row per cylinder / semi-rotary,
// 0 = retracted (start) and 1 = extended (end), recorded while the simulation runs.
let trace = [];
function record() {
  const movers = doc.components.filter((c) => MOVERS.includes(c.type));
  if (!movers.length) return;
  const last = trace[trace.length - 1];
  if (last && sim.time - last.t < 0.05) return;
  trace.push({
    t: sim.time,
    p: Object.fromEntries(movers.map((c) => [c.id, sim.position[c.id] || 0])),
  });
  if (trace.length > 2400) trace.shift();
}
function plot() {
  if ($('diagram').hidden) return;
  const movers = doc.components.filter((c) => MOVERS.includes(c.type));
  if (!movers.length) {
    $('diagramPlot').innerHTML = '<p class="pneu-sub">เพิ่มกระบอกสูบ แล้วเริ่มจำลองเพื่อดูแผนภาพ</p>';
    return;
  }
  const W = 420,
    L = 48,
    row = 46,
    H = movers.length * row + 22,
    t1 = Math.max(10, sim.time),
    t0 = Math.max(0, t1 - 30),
    x = (t) => L + ((t - t0) / (t1 - t0)) * (W - L - 8);
  let g = '';
  movers.forEach((c, i) => {
    const y0 = 8 + i * row + 34,
      y1 = 8 + i * row + 6,
      y = (p) => y0 - p * (y0 - y1);
    g += `<text x="4" y="${(y0 + y1) / 2 + 4}" font-size="11" fill="currentColor">${esc(tag(c))}</text><text x="${L - 6}" y="${y1 + 4}" font-size="9" text-anchor="end" fill="#7c97a1">1</text><text x="${L - 6}" y="${y0 + 3}" font-size="9" text-anchor="end" fill="#7c97a1">0</text><line x1="${L}" y1="${y0}" x2="${W - 8}" y2="${y0}" stroke="#c9d8de"/><line x1="${L}" y1="${y1}" x2="${W - 8}" y2="${y1}" stroke="#e3ecef" stroke-dasharray="3 3"/>`;
    const pts = trace.filter((s) => s.t >= t0 && s.p[c.id] !== undefined);
    if (pts.length)
      g += `<polyline fill="none" stroke="#087f8d" stroke-width="2" points="${pts.map((s) => x(s.t).toFixed(1) + ',' + y(s.p[c.id]).toFixed(1)).join(' ')}"/>`;
  });
  const tick = t1 - t0 > 15 ? 5 : 1;
  for (let t = Math.ceil(t0 / tick) * tick; t <= t1; t += tick)
    g += `<text x="${x(t)}" y="${H - 2}" font-size="9" text-anchor="middle" fill="#7c97a1">${t}s</text>`;
  $('diagramPlot').innerHTML =
    `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="แผนภาพการเคลื่อนที่ของกระบอกสูบตามเวลา">${g}</svg>`;
}
$('diagramBtn').onclick = () => {
  const show = $('diagram').hidden;
  $('diagram').hidden = !show;
  $('diagramBtn').classList.toggle('active', show);
  $('diagramBtn').setAttribute('aria-pressed', String(show));
  plot();
};
$('diagramClose').onclick = () => $('diagramBtn').onclick();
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
  // A frame must leave the devices and tubes it surrounds selectable.
  if (c.type === 'rectangle' || c.type === 'ellipse') return '';
  const b = frameCache.get(cfgKey(c)) || { x: -20, y: -20, w: 40, h: 40 };
  return `<rect class="hit" x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" fill="transparent" stroke="none"/>`;
}
// Name of a part: above it; for control-circuit parts on the left, as in the course book.
const besidePort = (c) =>
  nameBesidePort(
    TYPES[c.type].ports.filter((_, i) => portEnabled(c, i)).map(([x, y]) => ({ x, y })),
  );
function partTag(c) {
  if (TYPES[c.type].drawing) return '';
  if (c.type === 'distributor')
    return (
      '<text class="part-tag" x="' +
      (c.outlets * 20 - 100) +
      '" y="32" text-anchor="middle" fill="#202923" font-size="14" font-weight="600">' +
      esc(tag(c)) +
      '</text>'
    );

  const b = frameCache.get(cfgKey(c)),
    beside = !isElectric(c) && besidePort(c);
  if (beside)
    return `<text class="part-tag" x="${beside.x}" y="${beside.y}" text-anchor="end" font-family="Inter, IBM Plex Sans Thai, sans-serif" font-size="14" font-weight="600" fill="#202923">${esc(tag(c))}</text>`;
  return isElectric(c)
    ? `<text class="part-tag" x="${(b?.x ?? -16) - 10}" y="5" text-anchor="end" font-family="Inter, IBM Plex Sans Thai, sans-serif" font-size="14" font-weight="600" fill="#202923">${esc(tag(c))}</text>`
    : `<text class="part-tag" x="0" y="${(b?.y ?? -62) - 8}" text-anchor="middle" font-family="Inter, IBM Plex Sans Thai, sans-serif" font-size="14" font-weight="600" fill="#202923">${esc(tag(c))}</text>`;
}
function fitPartFrames(parts) {
  for (const el of parts) {
    const c = doc.components.find((c) => c.id === el.dataset.part),
      sym = el.querySelector(':scope > .sym');
    if (!c || !sym || NODE.has(c.type)) continue;
    const b = partBox(c, sym);
    if (!b) continue;
    if (isElectric(c)) el.querySelector(':scope > .part-tag')?.setAttribute('x', b.x - 6);
    else if (c.type !== 'distributor' && !besidePort(c))
      el.querySelector(':scope > .part-tag')?.setAttribute('y', b.y - 8);
    const hit = el.querySelector(':scope > .hit');
    if (hit) {
      hit.setAttribute('x', b.x);
      hit.setAttribute('y', b.y);
      hit.setAttribute('width', b.w);
      hit.setAttribute('height', b.h);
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
// Only the pieces that changed are rebuilt: redrawing every symbol many times a second made
// larger circuits stutter on an iPad.
let painted = [];
const unphased = (piece) => piece.replace(/animation-delay:[^"]*/g, '');
function paintScene(pieces) {
  const scene = $('scene'),
    keys = pieces.map(unphased);
  if (painted.length !== pieces.length || scene.children.length !== pieces.length) {
    scene.innerHTML = pieces.join('');
    fitPartFrames(scene.querySelectorAll('[data-part]'));
  } else {
    const box = document.createElementNS('http://www.w3.org/2000/svg', 'g'),
      fresh = [];
    keys.forEach((k, i) => {
      if (k === painted[i]) return;
      box.innerHTML = pieces[i];
      const node = box.firstElementChild;
      scene.children[i].replaceWith(node);
      if (node.dataset.part) fresh.push(node);
    });
    fitPartFrames(fresh);
  }
  painted = keys;
}
// Buttons that need a selection, or a circuit, are grey without one, as on the electrical pages.
function toolState() {
  const free = !locked && !running,
    part = group.size > 0 || doc.components.some((c) => c.id === selection);
  $('duplicateBtn').disabled = !free || !part;
  $('deleteBtn').disabled = !free || (!part && !doc.wires.some((w) => w.id === selection));
  $('wireBtn').disabled = $('boxBtn').disabled = !free || !doc.components.length;
  $('runBtn').disabled = $('stepBtn').disabled = !doc.components.length;
  $('resetBtn').disabled = !running && !(sim.time > 0);
}
function render() {
  toolState();
  if (board) return;
  tubeBar();
  markPlacing();
  plot();
  properties();
  const { w, h } = size();
  svg.setAttribute('viewBox', `${view.x} ${view.y} ${w / view.scale} ${h / view.scale}`);
  screenSizes(svg, view.scale, mode === 'wire' || !!pending);
  paintScene([
    `<rect x="${view.x}" y="${view.y}" width="${w / view.scale}" height="${h / view.scale}" fill="${grid ? 'url(#dots)' : 'none'}"/>`,
    ...drawing(),
  ]);
  $('zoomLabel').textContent = Math.round(view.scale * 100) + '%';
  $('timeLabel').textContent = `Time ${sim.time.toFixed(2)} s`;
  $('readings').innerHTML =
    (doc.components
      .filter((c) => [...MOVERS, 'airMotor', 'timeDelay', 'gauge', 'pressureSeq'].includes(c.type))
      .map(
        (c) =>
          `<div class="reading"><b>${esc(tag(c))} · ${READING_NAME[c.type] ?? TYPES[c.type].name}</b>${reading(c)}<span>${TYPES[
            c.type
          ].ports
            .map((p, i) => i)
            .filter((i) => portEnabled(c, i))
            .map(
              (i) =>
                portLabel(c, i) +
                ': ' +
                { supply: 'มีแรงดัน', vent: 'ระบาย', trapped: 'กักลม', leak: 'ลมรั่ว' }[
                  net.ports[key(c.id, i)]
                ],
            )
            .join(' · ')}</span></div>`,
      )
      .join('') || '<p class="pneu-sub">ยังไม่มีกระบอกสูบหรือตัวขับในวงจร</p>') +
    (running && net.warnings.length
      ? `<p class="warning">${esc(net.warnings.join(' · '))}</p>`
      : '');
}
function bounds() {
  if (!doc.components.length) return { x: 0, y: 0, w: 800, h: 600 };
  const pts = [
      ...doc.components,
      ...doc.components
        .filter((c) => TYPES[c.type].drawing)
        .flatMap((c) => {
          const b =
            frameCache.get(cfgKey(c)) ??
            (c.width ? { x: -c.width / 2, y: -c.height / 2, w: c.width, h: c.height } : null);
          return b
            ? [
                { x: c.x + b.x, y: c.y + b.y },
                { x: c.x + b.x + b.w, y: c.y + b.y + b.h },
              ]
            : [];
        }),
      ...doc.components.filter((c) => c.type === 'distributor').map((c) => portPoint(c, c.outlets)),
      ...doc.components
        .filter((c) => c.type === 'logicModule')
        .flatMap((c) => [portPoint(c, 0), { x: c.x + 200, y: c.y }]),
      ...doc.wires.flatMap((w) => w.points || []),
    ],
    xs = pts.map((c) => c.x),
    ys = pts.map((c) => c.y);
  const x = Math.min(...xs) - 155,
    y = Math.min(...ys) - 100;
  return { x, y, w: Math.max(...xs) + 210 - x, h: Math.max(...ys) + 110 - y };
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
let exampleText = ''; // what the open example shows
function load(d, isExample = false) {
  stop();
  doc = d;
  locked = isExample;
  history = [];
  future = [];
  selection = null;
  group.clear();
  pending = null;
  placing = null;
  trace = [];
  sim = initialState(doc);
  net = solve(doc, sim);
  controls();
  fit();
  if (!locked) save();
  else saveState('Example · not saved');
  status(
    locked && doc.components.some((c) => TYPES[c.type].stepper)
      ? 'ตัวอย่างอ่านอย่างเดียว · เริ่มจำลองเพื่อดูลำดับอัตโนมัติ'
      : locked
        ? `ตัวอย่างอ่านอย่างเดียว · เริ่มจำลอง แล้ว${hasSwitches() ? 'กดสวิตช์ S1.2 ค้าง' : 'กดปุ่มวาล์วค้าง'}เพื่อทดลอง`
        : 'เลือกอุปกรณ์เพื่อวาง หรือแตะพอร์ตเพื่อต่อท่อ',
  );
}
// Releasing lets momentary actuators (push button, plain lever) go; detents stay latched.
function release() {
  for (const c of doc.components.filter((c) => isValve(c) || isSwitch(c)))
    for (const side of ['L', 'R'])
      if (c[side === 'L' ? 'leftAct' : 'rightAct'] !== 'detent') delete sideSignals(side)[c.id];
  document.querySelectorAll('[data-control]').forEach((b) => {
    const [id, side] = b.dataset.control.split(':'),
      latched = side && sideSignals(side)[id];
    b.classList.toggle('held', !!latched);
  });
  net = solve(doc, sim);
}
function actuate(control, preferSide) {
  if (!running) return;
  let [id, side] = control.split(':');
  const c = doc.components.find((c) => c.id === id);
  if (!c) return;
  if (TYPES[c.type].device) {
    operateDevice(c, sim);
    return;
  }
  if ((isValve(c) || isSwitch(c)) && !side) {
    // Tapping the symbol: use the side that was tapped, or the only manual side.
    const sides = manualSides(c);
    side = sides.includes(preferSide) ? preferSide : sides[0];
    control = id + ':' + side;
  }
  if (TYPES[c.type].supply || c.type === 'startupValve') {
    sim.off[id] = !sim.off[id];
    // Update the label in place: rebuilding the buttons would drop a held pointer.
    const b = document.querySelector(`[data-control="${id}"] span`);
    if (b) b.textContent = sourceLabel(id);
  } else {
    if (!side) return;
    const act = c[side === 'L' ? 'leftAct' : 'rightAct'];
    if (act === 'detent') {
      const on = !sideSignals(side)[c.id];
      sideSignals(side)[c.id] = on;
      if (on) delete sideSignals(side === 'L' ? 'R' : 'L')[c.id]; // the other detent lets go
      if (!on) delete sideSignals(side)[c.id];
      document.querySelectorAll(`[data-control^="${c.id}:"]`).forEach((b) => {
        const s2 = b.dataset.control.split(':')[1];
        b.classList.toggle('held', !!sideSignals(s2)[c.id]);
        b.querySelector('span').textContent = manualLabel(c, s2);
      });
      net = solve(doc, sim);
      render();
      return;
    }
    sideSignals(side)[c.id] = true;
  }
  document.querySelector(`[data-control="${control}"]`)?.classList.add('held');
  net = solve(doc, sim);
  render();
}
// A tube cannot join an electrical terminal, nor a wire an air port.
const mixed = (a, b) => isElectric(partOf(a[0])) !== isElectric(partOf(b[0]));
const MIXED = 'ต่อสายไฟกับพอร์ตลมไม่ได้ · ขั้วไฟฟ้าต่อสายไฟ พอร์ตลมต่อท่อ';
// Whether a tube from port a to port b would be refused (same port, already joined, or
// an air port and an electrical terminal).
function refused(a, b) {
  const pair = [key(...a), key(...b)].sort().join('|');
  return (
    key(...a) === key(...b) ||
    mixed(a, b) ||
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
  if (mixed(pending, p)) {
    status(MIXED, true);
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
  // A tube on a plugged port replaces the plug.
  for (const [id, n] of [pending, p]) {
    const part = doc.components.find((c) => c.id === id);
    if (part?.plugs?.[n]) delete part.plugs[n];
  }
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
    if (gesture?.type === 'hold') release();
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
// A finger is wider than a port: beside a part, the closest port within 22 px of the touch
// counts. On the body of a part only a direct hit does, so the part can still be dragged.
function touchedPort(e, p) {
  if (e.pointerType !== 'touch' || placing || e.target.closest('[data-wire-handle]')) return null;
  if (e.target.closest('[data-part]') && !e.target.closest('[data-port]')) return null;
  let best = null,
    distance = 22 / view.scale;
  for (const c of doc.components)
    TYPES[c.type].ports.forEach((_, i) => {
      if (!portEnabled(c, i)) return;
      const q = portPoint(c, i),
        d = Math.hypot(p.x - q.x, p.y - q.y);
      if (d < distance) [best, distance] = [key(c.id, i), d];
    });
  return best;
}
svg.addEventListener('pointerdown', (e) => {
  // On narrow screens a tap on the canvas (other than placing a part) closes the library.
  dismissFloatingPanels(
    !!placing || !!e.target.closest('[data-part],[data-wire],[data-wire-handle]'),
  );
  if (e.button !== 0 || e.isPrimary === false || (gesture && gesture.id !== e.pointerId)) return;
  e.preventDefault();
  svg.focus();
  const p = point(e),
    part = e.target.closest('[data-part]'),
    wire = e.target.closest('[data-wire]'),
    port = touchedPort(e, p) || e.target.closest('[data-port]')?.dataset.port;
  if (running) {
    if (part) {
      const c = doc.components.find((c) => c.id === part.dataset.part);
      selection = c?.id;
      properties();
      actuate(part.dataset.part, c && p.x < c.x + valveMid(c) ? 'L' : 'R');
      svg.setPointerCapture(e.pointerId);
      gesture = { type: 'hold', id: e.pointerId };
    }
    return;
  }
  if (placing && editable()) {
    placePart(placing, p);
    return;
  }
  const handle = e.target.closest('[data-wire-handle]');
  if (handle && editable()) {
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
  const nodePort = port && doc.components.find((c) => c.id === port.split(':')[0]);
  if (NODE.has(nodePort?.type) && mode === 'select' && !pending && editable()) {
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
  if (mode !== 'pan' && port && editable()) {
    const [id, n] = port.split(':');
    connect([id, +n]);
    return;
  }
  // Tap on a tube while drawing one (or in tube mode): branch it there.
  if (mode !== 'pan' && wire && editable() && (pending || mode === 'wire')) {
    const w = doc.wires.find((w) => w.id === wire.dataset.wire),
      before = JSON.stringify(doc);
    snapshot();
    const at = branchTube(w, p);
    if (!at || (pending && refused(pending.from, at))) {
      // Nothing to do (or the new tube would be refused): leave the circuit as it was.
      doc = JSON.parse(before);
      history.pop();
      if (pending) status(at && mixed(pending.from, at) ? MIXED : 'พอร์ตคู่นี้มีท่อเชื่อมอยู่แล้ว');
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
  if (pending && mode !== 'pan' && editable()) {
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
  if (mode !== 'pan' && part && editable() && !pending) {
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
  if (mode === 'box' && editable() && !pending && !wire) {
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
  if (!clip || !editable()) return;
  if (doc.components.length + clip.parts.length > 300)
    return status('วงจรมีอุปกรณ์ได้ไม่เกิน 300 ชิ้น', true);
  clip.shift += 40;
  snapshot();
  const map = new Map();
  for (const c of clip.parts) {
    const n = { ...structuredClone(c), id: uid('c'), x: c.x + clip.shift, y: c.y + clip.shift };
    if (c.label?.match(/^(0Z|0V|1V)\d+$/)) assignAccessoryLabel(n);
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
    narrow() &&
    Object.keys(FIELDS[gesture.c.type]).length > 1 &&
    ws.classList.contains('inspector-hidden')
  ) {
    panel('inspector', true);
    status('ตั้งค่าอุปกรณ์ในแผงด้านขวา · กด × เพื่อปิดแผง');
  }
  if (gesture?.type === 'hold') {
    release();
    render();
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
$('controls').addEventListener('click', (e) => {
  const b = e.target.closest('[data-logic-open]');
  if (b) openLogic(b.dataset.logicOpen);
});
$('controls').addEventListener('pointerdown', (e) => {
  const b = e.target.closest('[data-control]');
  if (!b || !running) return;
  e.preventDefault();
  b.focus();
  b.setPointerCapture(e.pointerId);
  actuate(b.dataset.control);
});
for (const event of ['pointerup', 'pointercancel', 'lostpointercapture'])
  $('controls').addEventListener(event, () => {
    release();
    render();
  });
$('controls').addEventListener('keydown', (e) => {
  if ([' ', 'Enter'].includes(e.key) && e.target.dataset.control) {
    e.preventDefault();
    if (!e.repeat) actuate(e.target.dataset.control);
  }
});
$('controls').addEventListener('keyup', (e) => {
  if ([' ', 'Enter'].includes(e.key)) {
    e.preventDefault();
    release();
    render();
  }
});
window.addEventListener('blur', () => {
  endGesture();
  release();
  render();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    release();
    last = 0;
  }
});
// Port names: ISO numbers (FluidSIM, default) or the course book letters; remembered per browser.
try {
  setPortNaming(localStorage.getItem(PORT_NAMING_KEY) || 'iso');
} catch {
  setPortNaming('iso');
}
globalThis.relaylabPortWords = portWords;
// Kept outside the library cards: a search hides cards, and a marker inside a hidden card
// would take the arrow heads of all other cards with it.
document.body.insertAdjacentHTML(
  'beforeend',
  `<svg width="0" height="0" style="position:absolute" aria-hidden="true">${defs.replace('airArrow', 'airArrowLib')}</svg>`,
);
$('catalog').innerHTML = LIBRARY()
  .sort((a, b) => GROUPS.indexOf(a.group) - GROUPS.indexOf(b.group))
  .map((e) =>
    // Library previews get their own arrow marker id: the library can be hidden, and a marker
    // inside a hidden panel would make the canvas arrows disappear.
    `<button class="component-card" data-add="${e.key}" title="${esc(portWords(e.type, e.hint))}"><small>＋</small><svg viewBox="-145 -75 345 150" aria-hidden="true"><g class="preview">${symbol({ type: e.type, id: 'preview', ...defaultsFor(e.type, true), ...e.preset }, {}, true)}</g></svg><span>${esc(['distributor', 'flowMeter', 'flowMeterTotal'].includes(e.type) ? e.name + ' · ' + e.th : e.name)}</span></button>`.replace(
      /airArrow/g,
      'airArrowLib',
    ),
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
function assignAccessoryLabel(c) {
  const prefix = TYPES[c.type].short;
  if (!['0Z', '0V', '1V'].includes(prefix)) return;
  const used = new Set(doc.components.map((x) => tag(x).toUpperCase()));
  let n = 1;
  while (used.has(prefix + n)) n++;
  c.label = prefix + n;
}
function placePart(k, p) {
  snapshot();
  const c = {
    id: uid('c'),
    type: LIB[k].type,
    x: Math.round(p.x / 20) * 20,
    y: Math.round(p.y / 20) * 20,
    ...defaultsFor(LIB[k].type, true),
    ...LIB[k].preset,
  };
  assignAccessoryLabel(c);
  doc.components.push(c);
  placing = null;
  selection = c.id;
  render();
  makeWay(new Set([c.id]));
  changed();
  if (!pins.library || innerWidth <= 600) togglePanel('library', false);
  status(
    TYPES[c.type].drawing
      ? 'ปรับขนาดและรูปแบบในแผงคุณสมบัติ'
      : isValve(c) && valveMissing(c).length
        ? 'วางวาล์วแล้ว · กำหนดตัวขับและสปริงในแผงคุณสมบัติ · แตะวงกลมพอร์ตเพื่อต่อท่อ'
        : isElectric(c)
          ? 'วางอุปกรณ์แล้ว · แตะวงกลมที่ขั้วเพื่อต่อสายไฟ'
          : 'วางอุปกรณ์แล้ว · แตะวงกลมพอร์ตเพื่อต่อท่อ',
  );
}
// Drag a card from the library onto the canvas (as on the electrical page). On a touch screen
// a sideways drag picks the part up; an up/down swipe still scrolls the library.
let libDrag = null,
  skipClick = false;
$('catalog').addEventListener('pointerdown', (e) => {
  const b = e.target.closest('[data-add]');
  if (!b || e.button !== 0 || !e.isPrimary || libDrag || locked || running) return;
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
    g.className = 'pneu-drag-ghost';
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
  if (drop && editable() && under && svg.contains(under)) {
    setMode('select');
    placePart(d.b.dataset.add, point(e));
  } else status('ยกเลิกการวาง');
}
window.addEventListener('pointerup', (e) => endLibDrag(e, true));
window.addEventListener('pointercancel', (e) => endLibDrag(e, false));
$('catalog').addEventListener('click', (e) => {
  const b = e.target.closest('[data-add]');
  if (skipClick) return;
  if (!b || !editable()) return;
  setMode('select');
  placing = b.dataset.add;
  if (!pins.library || narrow()) togglePanel('library', false);
  markPlacing();
  status('แตะพื้นที่เพื่อวาง ' + LIB[placing].name + ' · Esc ยกเลิก');
});
$('exampleList').innerHTML = Object.entries(EXAMPLES)
  .map(([k, e]) => exampleCard(`data-example="${k}"`, e.title, e.th))
  .join('');
document.querySelectorAll('[data-example]').forEach(
  (b) =>
    (b.onclick = () => {
      $('examplesDialog').close();
      // An example would replace the sheet: choose between the two tabs' work first.
      if (!locked && save() === false) return;
      exampleText = EXAMPLES[b.dataset.example].th;
      load(example(b.dataset.example), true);
    }),
);
// New circuit and Open file ask first when they would replace the student's own work.
function replaceWith(d, message) {
  const go = () => {
    if (locked) guard.sync(); // the student has just chosen to replace the stored draft
    load(d);
    if (message) status(message);
  };
  if (!workAtRisk()) return go();
  askReplace({
    keep() {
      if (locked) $('mineBtn').onclick();
      saveFile();
    },
    go,
  });
}
$('newBtn').onclick = () => {
  replaceWith(emptyDoc());
};
$('mineBtn').onclick = () => {
  $('examplesDialog').close();
  if (!locked) return; // already on the sheet
  try {
    const data = storage.getItem(STORE);
    guard.sync();
    load(data ? validateDoc(JSON.parse(data)) : emptyDoc());
  } catch {
    status('เปิดงานในเบราว์เซอร์ไม่ได้ กรุณาเปิดไฟล์สำรอง');
  }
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
      if ((ws[0].line ?? 'working') !== (ws[1].line ?? 'working')) continue;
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
  if (!editable() || (!selection && !group.size)) return;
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
// Step: advance the simulation 0.1 s (pausing it first), to follow a sequence step by step.
$('stepBtn').onclick = () => {
  if (!doc.components.length) return;
  if (running) {
    stop();
    controls();
  }
  for (let i = 0; i < 10; i++) net = step(doc, sim, 0.01);
  record();
  controls();
  render();
  status(`เดินเวลา 0.1 s · เวลา ${sim.time.toFixed(1)} s`);
};
function travel(redo = false) {
  if (!editable()) return;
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
  if (!editable()) return;
  snapshot();
  doc.title = $('projectName').value.trim() || 'New circuit';
  save();
  controls();
};
$('runBtn').onclick = () => {
  if (running) {
    stop();
    controls();
    render();
    status('หยุดพัก · แก้ไขวงจรได้');
    return;
  }
  if (!doc.components.length) {
    status('เพิ่มอุปกรณ์ หรือเลือกวงจรตัวอย่างก่อนเริ่มจำลอง');
    return;
  }
  running = true;
  shownWarning = nextWarning = '';
  placing = null;
  pending = null;
  selection = null;
  group.clear();
  last = 0;
  runLabel();
  controls();
  status(
    hasSwitches()
      ? 'กำลังจำลอง · กดสวิตช์ค้าง (แผงควบคุมหรือแตะที่สัญลักษณ์) · สวิตช์ค้างตำแหน่งแตะครั้งเดียว'
      : 'กำลังจำลอง · กดปุ่มวาล์วค้าง แล้วปล่อยเพื่อคืนสปริง',
  );
  render();
};
$('resetBtn').onclick = () => {
  stop();
  trace = [];
  sim = initialState(doc);
  net = solve(doc, sim);
  controls();
  render();
  status('รีเซ็ตการจำลองแล้ว');
};
$('zoomIn').onclick = () => zoom(1.2);
$('zoomOut').onclick = () => zoom(1 / 1.2);
$('fitBtn').onclick = fit;
$('helpIcons').innerHTML = helpIcons({
  wire: 'ต่อท่อ / สายไฟ (W)',
  rotate: null,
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
document
  .querySelectorAll('dialog [data-close]')
  .forEach((b) => (b.onclick = () => b.closest('dialog').close()));
for (const id of ['helpDialog', 'examplesDialog'])
  $(id).addEventListener('click', (e) => {
    if (e.target === $(id)) $(id).close(); // a tap beside the window
  });
$('pressureBtn').onclick = () => {
  showPressure = !showPressure;
  $('pressureBtn').classList.toggle('active', showPressure);
  $('pressureBtn').setAttribute('aria-pressed', showPressure);
  render();
};
function showPortNaming() {
  const iso = getPortNaming() === 'iso';
  $('portNamesBtn').textContent = iso ? '1·2' : 'P·A';
  $('portNamesBtn').title = iso
    ? 'ชื่อพอร์ต: ตัวเลข ISO แบบ FluidSIM (แตะเพื่อใช้ตัวอักษร P A B R S ตามหนังสือ)'
    : 'ชื่อพอร์ต: ตัวอักษรตามหนังสือ (แตะเพื่อใช้ตัวเลข ISO แบบ FluidSIM)';
  $('portNamesBtn').setAttribute('aria-pressed', String(!iso));
  const byKey = new Map(LIBRARY().map((e) => [e.key, e]));
  for (const card of $('catalog').querySelectorAll('[data-add]')) {
    const e = byKey.get(card.dataset.add);
    if (e) card.title = portWords(e.type, e.hint);
  }
}
$('portNamesBtn').onclick = () => {
  setPortNaming(getPortNaming() === 'iso' ? 'book' : 'iso');
  try {
    localStorage.setItem(PORT_NAMING_KEY, getPortNaming());
  } catch {}
  frameCache.clear();
  showPortNaming();
  render();
};
showPortNaming();
$('gridBtn').onclick = () => {
  grid = !grid;
  $('gridBtn').classList.toggle('active', grid);
  render();
};
$('zoomLabel').onclick = () => zoom(1 / view.scale);
// Panels behave like the electrical page: toggle library / simulation panel, or hide both.
const ws = $('workspace');
const narrow = () => matchMedia('(max-width: 900px)').matches;
// Panels work as on the electrical page: open/closed per panel, and a pin (ปักหมุด) that docks
// a panel beside the canvas; unpinned it floats over the canvas and closes when you tap the
// canvas. Pins are shared with the electrical page; open panels are remembered per page.
const touchInput = matchMedia('(any-pointer:coarse)').matches,
  tabletTouch = matchMedia('(any-pointer:coarse) and (min-width:601px) and (max-width:1440px)'),
  panelStorageKey = tabletTouch.matches ? 'relaylab.pneu.tablet.panels' : 'relaylab.pneu.panels';
let pins = { library: innerWidth > 900 && !touchInput, inspector: innerWidth > 900 && !touchInput },
  panels = tabletTouch.matches
    ? { library: false, inspector: false }
    : { library: innerWidth > 600, inspector: innerWidth > 900 };
try {
  pins = { ...pins, ...JSON.parse(localStorage.getItem('relaylab.pins') || '{}') };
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
    localStorage.setItem('relaylab.pins', JSON.stringify(pins));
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
        (!q || (t.name + ' ' + t.th + ' ' + t.hint).toLowerCase().includes(q));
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
  if (locked) {
    status('วงจรตัวอย่างใช้สำหรับฝึก · กด “New circuit” เพื่อสร้างวงจรส่งงาน');
    return;
  }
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
    fileName(doc.title, '.pneumatic.json'),
  );
  status('ส่งออกไฟล์วงจรแล้ว');
}
$('openBtn').onclick = () => $('file').click();
$('file').onchange = async () => {
  const f = $('file').files[0];
  if (!f) return;
  try {
    if (f.size > 1000000) throw Error('ไฟล์ใหญ่เกิน 1 MB');
    const d = validateDoc(readCircuit(await f.text(), 'Pneumatics'));
    replaceWith(d, 'เปิดไฟล์วงจรนิวเมติกส์แล้ว');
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
      subject: 'Pneumatics',
      who,
      code: doc.code,
    }),
    b = block.box;
  return {
    box: b,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" font-family="Inter, IBM Plex Sans Thai, sans-serif" width="${b.w}" height="${b.h}" viewBox="${b.x} ${b.y} ${b.w} ${b.h}"><rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" fill="white"/>${block.svg}${drawing(true).join('')}</svg>`,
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
  if (e.key === 'Delete' || (e.key === 'Backspace' && !pending)) remove();
  const mod = e.ctrlKey || e.metaKey,
    k = e.key.toLowerCase();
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
  if (!mod && ['v', 'w', 'h'].includes(k) && !(k === 'w' && (locked || running)))
    setMode({ v: 'select', w: 'wire', h: 'pan' }[k]);
  if (k === ' ' && !e.target.closest?.('button,summary,a,[data-control]')) {
    e.preventDefault();
    $('runBtn').click();
  }
  if (k === 'f' && !mod) fit();
  if (e.key === '/') {
    // as on the electrical page: jump to the library search
    e.preventDefault();
    if (!panels.library) togglePanel('library', true);
    $('search').focus();
  }
});
new ResizeObserver(() => render()).observe(svg);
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
    const { openBoard } = await import('./pneumatic-board3d.js?v=75aa64dc');
    if (generation !== boardGeneration || !boardDialog.open) return;
    board = openBoard($('boardHost'), {
      doc,
      qualityButton: $('boardQuality'),
      press: actuate,
      release,
      read: () => ({
        sim,
        net,
        running,
        colors,
        potential: POTENTIAL,
      }),
    });
    $('boardHint').textContent = doc.components.length
      ? 'กด Run แล้วกดปุ่มค้าง · ลากเพื่อหมุน ใช้สองนิ้วเลื่อนและซูม'
      : 'กลับไปวางอุปกรณ์ในวงจร 2D หรือเปิดตัวอย่างก่อน';
  } catch (err) {
    if (generation !== boardGeneration) return;
    console.error(err);
    $('boardHint').textContent = 'เปิดแผงฝึกไม่ได้ โปรดตรวจสอบการเชื่อมต่อและการรองรับ WebGL';
  }
};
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
  board?.dispose();
  board = null;
  $('boardBtn').setAttribute('aria-expanded', 'false');
  render();
});
// The reason a circuit does not work belongs on the canvas: the Properties panel, where the
// full list stands, is closed on phones and on a new iPad.
// A message has to last a moment: a cylinder passing a sensor must not make it flicker.
let shownWarning = '',
  nextWarning = '',
  warningSince = 0;
function showWarnings(now) {
  const w = net.warnings,
    text = w.length ? '⚠\uFE0E ' + w[0] + (w.length > 1 ? ` (+${w.length - 1})` : '') : '';
  if (text !== nextWarning) {
    nextWarning = text;
    warningSince = now;
  }
  if (text === shownWarning || now - warningSince < 400) return;
  shownWarning = text;
  status(text, !!text);
}
function frame(now) {
  if (running && !document.hidden) {
    const dt = last ? Math.min(0.1, (now - last) / 1000) : 0;
    net = step(doc, sim, dt * Number($('speed').value));
    showWarnings(now);
    record();
    if (now - lastPaint > 65) {
      render();
      lastPaint = now;
    }
  }
  last = now;
  board?.frame();
  requestAnimationFrame(frame);
}
const showEmpty = () =>
  ($('emptyState').hidden = doc.components.length > 0 || !!placing || running);
function markPlacing() {
  showEmpty();
  document
    .querySelectorAll('#catalog [data-add]')
    .forEach((b) => b.classList.toggle('selected', b.dataset.add === placing));
}
runLabel();
if (startupWarning) saveState(startupWarning, true);
controls();
fit();
requestAnimationFrame(frame);
svg.addEventListener('pointermove', (e) => {
  const p = point(e);
  $('cursorLabel').textContent = `X: ${Math.round(p.x / 20) * 20}  Y: ${Math.round(p.y / 20) * 20}`;
});
// Everything above has run: tells the guard in the page's head that the page is complete.
document.documentElement.dataset.ready = '1';
