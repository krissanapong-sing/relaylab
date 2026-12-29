import { readCircuit } from './circuit-file.js?v=5637f078';
import { draftGuard, hideConflict, showConflict } from './draft-guard.js?v=ee82e645';
import { guideCard } from './device-guides.js?v=bb8ead93';
import { exampleGuideCard } from './example-guides.js?v=66be384b';
import { conductorClass, conductorCSS, conductorPath } from './wire-colors.js?v=ba5e9a69';
import { createSound } from './sound.js?v=14b157fb';
const sound = createSound();
const conductorStyle = document.createElement('style');
conductorStyle.textContent = conductorCSS;
document.head.append(conductorStyle);
import {
  enclosedComponents,
  groupWirePositions,
  translateGroupWires,
} from './group-selection.js?v=1fd10517';
import { groupFaults, textForm } from './fault-display.js?v=e86907fc';
import { matchesCatalogSearch } from './catalog-search.js?v=0c0fed6a';
import { runtimeSummary } from './runtime-display.js?v=c4d63eb8';
import {
  crossingPlan,
  bridgeArc,
  branchDots,
  splitsAtTerminal,
} from './wire-crossings.js?v=688768bc';
import {
  placeDevice,
  splitButton,
  isLinkedButton,
  buttonMembers,
  copySelection,
} from './split-button.js?v=6776857e';
import { targetOptions, equipment, sensorType } from './plant-model.js?v=a4237a3a';
import {
  catalog,
  categoryOrder,
  component,
  terminals,
  interactive,
  coilTypes,
  kind,
  listedCatalog,
  upgradeDocument,
  referenceSymbols,
} from './catalog.js?v=69e9bb87';
import {
  askStudent,
  codeText,
  dateText,
  handInName,
  nameLine,
  titleBlock,
} from './student-name.js?v=da912dda';
import { keepCode } from './circuit-code.js?v=8258b0ae';
import { bendsAround, crosses, symbolBoxes } from './wire-avoid.js?v=d2eca98d';
import {
  nearestPort,
  nearestWire,
  overlappingWires,
  insertWireJunction,
} from './editor-geometry.js?v=1e18b5a8';
import { initialRuntime, runStep, validateDocument } from './engine.js?v=c2fe6119';
import { symbol, icon, escapeHTML as esc } from './symbols.js?v=3bf479a4';
import { contactTerminalTags } from './terminal-numbers.js?v=c4ccdba3';
import { example, examples as allExamples } from './examples.js?v=0b67a65e';
import {
  subjectOf,
  subjectGroups,
  inSubject,
  pageGroup,
  adoptHouseWiring,
} from './subjects.js?v=5f350cbf';
import {
  wireRoute,
  routePath,
  dragSegment,
  dragBend,
  nearestSegment,
  addDogleg,
  snapToGrid,
} from './wire-routing.js?v=cc7fc65c';
import { setupEquipment } from './wiring-view-76.js?v=cacb9dad';
// Fundamentals Electrical and Motor Control share this editor; the page's <body data-subject> picks one.
import { cutaways } from './cutaway-buttons.js?v=c593c40c';
// Wire junction dots: small and in the wire colour, like the Pneumatics page (screen px).
const JUNCTION_R = 3;
const subject = subjectOf(document.body.dataset.subject);
const polesOf = (type) => Number(type.match(/(\d)p$/)?.[1]) || undefined;
function cutawayType(type) {
  if (type.startsWith('sim_contactor')) return 'contactor';
  if (type === 'sim_coil') return 'coil';
  if (type === 'ton' || type === 'sim_coilDelayOn') return 'timerOn';
  if (type === 'toff' || type === 'sim_coilDelayOff') return 'timerOff';
  if (/^(sim_)?overload\d?p?$/.test(type)) return 'overload';
  if (/^sim_rc(bo|cb)Breaker/.test(type)) return 'rcd';
  if (/^(sim_(tm)?[bB]reaker\dp|(sim_)?motorBreaker\d?p?|breaker\d?)$/.test(type)) return 'mcb';
  return type;
}
// Protective devices and switches carry their open/closed frame: an overload is closed in
// frame 0, a breaker in frame 1.
function contactsClosed(part) {
  const frame = Number(rt.frames[part.id] ?? rt.manual[part.id] ?? part.initial ?? 0);
  const contact = catalog[part.type].reference?.contacts?.[0];
  if (!contact) return !!(rt.manual[part.id] ?? part.initial);
  return contact.enableFrames?.split(',').map(Number)[frame] === 1;
}
const how = cutaways(
  'motor',
  subject.title === 'Electric Motors and Control'
    ? ['coil', 'contactor', 'timerOn', 'timerOff', 'overload', 'rcd', 'mcb']
    : ['rcd', 'mcb'],
  (type) => ({ type: cutawayType(type), poles: polesOf(type) }),
  (c) => {
    // A trip stops the simulation: keep the card open so that it shows the tripped state.
    const part =
      (running || paused || rt.faults.length) && doc.components.find((p) => p.id === c.id);
    return part ? { s: rt, net: { part, closed: contactsClosed(part) } } : null;
  },
);
const pageGroups = subjectGroups(subject, categoryOrder);
const examples = allExamples.filter(([key]) => subject.examples(key));
const $ = (id) => document.getElementById(id),
  svg = $('canvas'),
  wrap = $('canvasWrap');
let doc,
  selected = new Set(),
  mode = 'select',
  placing = null,
  pending = null,
  category = 'All',
  view = { x: 0, y: 0, scale: 0.85 },
  rt = initialRuntime(),
  running = false,
  paused = false,
  history = [],
  future = [],
  gesture = null,
  pointers = new Map(),
  saveTimer,
  toastTimer,
  gridOn = true;
const updateEquipment = setupEquipment({
  read: () => ({ doc, rt, running, paused }),
  catalog,
  interactive,
  coilTypes,
  kind,
  manual,
  // A single physical operator changes every pole before advance(0).
  manualGroup(head, contacts, value) {
    for (const contact of contacts) rt.manual[contact.id] = value;
    manual(head, value);
  },
  run,
  stop,
  exportSVG,
  portMap,
  wireRoute,
  refVariant,
  icon,
  terminalTag,
});
let guidanceCollapsed = true;
let focusMode = false,
  focusPanels = null,
  logExpanded = false,
  focusedFaultNodes = new Set();
let touchInput = matchMedia('(any-pointer:coarse)').matches;
const tabletTouch = matchMedia('(any-pointer:coarse) and (min-width:601px) and (max-width:1440px)');
const panelStorageKey = tabletTouch.matches ? 'relaylab.tablet.panels' : 'relaylab.panels';
const panelDefault = tabletTouch.matches
  ? { library: false, inspector: false }
  : { library: innerWidth > 600, inspector: innerWidth > 900 };
let pins = { library: innerWidth > 900 && !touchInput, inspector: innerWidth > 900 && !touchInput };
try {
  pins = { ...pins, ...JSON.parse(localStorage.getItem('relaylab.pins') || '{}') };
} catch {}
let panels = { ...panelDefault };
try {
  panels = { ...panels, ...JSON.parse(localStorage.getItem(panelStorageKey) || '{}') };
} catch {}
function syncPanels() {
  if (innerWidth <= 900 && panels.library && panels.inspector) panels.inspector = false;
  const ws = document.querySelector('.workspace');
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
  for (const [id, key] of [
    ['pinLibrary', 'library'],
    ['pinInspector', 'inspector'],
  ]) {
    $(id).setAttribute('aria-pressed', String(pins[key]));
    $(id).innerHTML =
      `<svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#${pins[key] ? 'ui-pin' : 'ui-unpin'}"/></svg>`;
    $(id).setAttribute('aria-label', pins[key] ? 'ยกเลิกหมุดแผง' : 'ปักหมุดแผง');
    $(id).title = pins[key] ? 'ยกเลิกหมุด ให้แผงลอย' : 'ปักหมุดให้แผงอยู่ค้าง';
  }
  ws.classList.toggle('library-hidden', !panels.library);
  ws.classList.toggle('inspector-hidden', !panels.inspector);
  for (const [id, key] of [
    ['libraryToggle', 'library'],
    ['inspectorToggle', 'inspector'],
  ]) {
    $(id).setAttribute('aria-expanded', String(panels[key]));
    $(id).classList.toggle('active', panels[key]);
  }
  document.body.classList.toggle('focus-mode', focusMode);
  $('focusToggle').querySelector('span').textContent = focusMode ? 'แสดงแถบ' : 'ขยายพื้นที่';
  {
    const l = focusMode ? 'แสดงแถบ' : 'ขยายพื้นที่';
    $('focusToggle').title = l;
    $('focusToggle')
      .querySelector('use')
      ?.setAttribute('href', focusMode ? '#ui-collapse' : '#ui-expand');
    $('focusToggle').setAttribute('aria-label', l);
  }
  $('focusToggle').setAttribute('aria-pressed', String(focusMode));
  $('focusToggle').classList.toggle('active', focusMode);
  try {
    localStorage.setItem(panelStorageKey, JSON.stringify(panels));
  } catch {}
}
function togglePin(key) {
  pins[key] = !pins[key];
  try {
    localStorage.setItem('relaylab.pins', JSON.stringify(pins));
  } catch {}
  syncPanels();
}
function dismissFloatingPanels(keepInspector = false) {
  let changed = false;
  for (const key of ['library', 'inspector'])
    if (panels[key] && !pins[key] && !(key === 'inspector' && keepInspector)) {
      panels[key] = false;
      changed = true;
    }
  if (changed) syncPanels();
}
function togglePanel(key, value = !panels[key]) {
  panels[key] = value;
  if ((innerWidth <= 900 || (tabletTouch.matches && !pins.library && !pins.inspector)) && value)
    panels[key === 'library' ? 'inspector' : 'library'] = false;
  syncPanels();
}
const shownName = (n) => (n === 'วงจรใหม่' ? 'New circuit' : n);
const blank = () => ({
  format: 'relaylab',
  version: 1,
  name: 'New circuit',
  components: [],
  wires: [],
});
adoptHouseWiring(subject, localStorage, catalog);
const guard = draftGuard(
  {
    getItem: (k) => localStorage.getItem(k),
  },
  subject.storageKey,
);
try {
  const saved = localStorage.getItem(subject.storageKey);
  doc = saved ? validateDocument(JSON.parse(saved)) : example(subject.startExample);
} catch {
  // Keep a draft that cannot be read: the next autosave would write over it.
  try {
    localStorage.setItem(
      subject.storageKey + '.unreadable',
      localStorage.getItem(subject.storageKey),
    );
  } catch {}
  doc = example(subject.startExample);
}
doc = upgradeDocument(doc);
const snapshot = () => {
  // The code comes before the first undo step, so undo never leads back to a circuit without it.
  if (!doc.sourceExample) keepCode(doc);
  return JSON.stringify(doc);
};
let contactTagKey = null,
  contactTagMap = new Map();
function contactTags() {
  const key = doc.components
    .map((c) => c.id + '|' + c.type + '|' + c.tag + '|' + (c.variant ?? ''))
    .join(';');
  if (key !== contactTagKey) {
    contactTagKey = key;
    contactTagMap = contactTerminalTags(doc, catalog, refVariant);
  }
  return contactTagMap;
}
function terminalTag(c, i) {
  const d = catalog[c.type];
  return (
    contactTags().get(c.id)?.[i] ||
    (d.reference?.nodes.find((n) => Number(n.id) === refVariant(c))?.nodes ||
      d.reference?.nodes[0]?.nodes)?.[i]?.tag ||
    d.nodeLabels?.[i] ||
    String(i + 1)
  );
}
function refVariant(c) {
  const d = catalog[c.type];
  if (!d.reference) return 0;
  if (c.variant >= 0) return c.variant;
  const coil = doc.components.find(
    (x) => x.tag === c.tag && catalog[x.type].reference?.info.indexAuxFrame !== undefined,
  );
  return Number(catalog[coil?.type]?.reference?.info.indexAuxFrame) || 0;
}
function refFrame(c) {
  const d = catalog[c.type];
  if (c.type === 'consumerUnit6' && !running && !paused) return 0;
  if (d.shape === 'building')
    return running || paused
      ? (rt.frames[c.id] ?? Number(rt.manual[c.id] ?? c.initial ?? 0))
      : Number(c.initial || 0);
  if (d.shape === 'plant' || c.type === 'motorSCL4' || d.supply === '3~')
    return running || paused ? (rt.frames[c.id] ?? 0) : 0;
  if (!d.reference) return undefined;
  if (running || paused) return rt.frames[c.id] ?? 0;
  return ['switch', 'button'].includes(d.reference.info.type) ? Number(c.initial || 0) : 0;
}
function keepNamesClearOfSymbols() {
  // Device names stay horizontal on screen whatever the symbol rotation: left of an upright symbol, above a sideways one.
  // Font size grows when zoomed out so names stay readable on a projector (about 12 screen px minimum).
  const byId = new Map(doc.components.map((c) => [c.id, c])),
    tagSize = Math.max(14, Math.min(22, 12 / view.scale)),
    pinSize = Math.max(9, Math.min(13, 8 / view.scale));
  $('componentLayer').style.setProperty('--tag-size', tagSize + 'px');
  $('componentLayer').style.setProperty('--pin-size', pinSize + 'px');
  const updates = [];
  for (const group of $('componentLayer').querySelectorAll('.component')) {
    const text = group.querySelector('.component-tag'),
      symbol = group.querySelector('.symbol'),
      component = byId.get(group.dataset.component);
    if (!text || !symbol || !component || component.type === 'consumerUnit6') continue;
    const parts = group.querySelector('.reference-geometry')
      ? [group.querySelector('.reference-geometry')]
      : [...symbol.children].filter((e) => e !== text && e.tagName !== 'text');
    if (!parts.length) continue;
    const m = group.getScreenCTM();
    if (!m) continue;
    const boxes = parts.map((e) => e.getBoundingClientRect()).filter((b) => b.width || b.height),
      a = boxes.length
        ? {
            left: Math.min(...boxes.map((b) => b.left)),
            right: Math.max(...boxes.map((b) => b.right)),
            top: Math.min(...boxes.map((b) => b.top)),
            bottom: Math.max(...boxes.map((b) => b.bottom)),
          }
        : null;
    if (!a) continue;
    const rotation = ((Math.round(Number(component.rotation || 0) / 90) % 4) + 4) % 4,
      gap = 6,
      k = view.scale || 1,
      left = (a.left - m.e) / k,
      right = (a.right - m.e) / k,
      top = (a.top - m.f) / k,
      bottom = (a.bottom - m.f) / k;
    // A wire arriving from the left would run through the name, so such parts carry it above (or below when wires arrive there too).
    const pins = [...group.querySelectorAll('.port-hit')].map((p) =>
        new DOMPoint(Number(p.getAttribute('cx')), Number(p.getAttribute('cy'))).matrixTransform(m),
      ),
      h = a.bottom - a.top,
      w = a.right - a.left,
      pinLeft = pins.some(
        (p) =>
          p.y > a.top - 2 &&
          p.y < a.bottom + 2 &&
          (p.x < a.left - 1 ||
            (p.x <= a.left + 2 && p.y > a.top + h * 0.2 && p.y < a.bottom - h * 0.2)),
      ),
      pinTop = pins.some(
        (p) =>
          p.x > a.left - 2 &&
          p.x < a.right + 2 &&
          (p.y < a.top - 1 ||
            (p.y <= a.top + 2 && p.x > a.left + w * 0.2 && p.x < a.right - w * 0.2)),
      );
    if (pinLeft)
      updates.push(
        pinTop
          ? { text, x: (left + right) / 2, y: bottom + gap, anchor: 'middle', baseline: 'hanging' }
          : { text, x: (left + right) / 2, y: top - gap, anchor: 'middle', baseline: 'auto' },
      );
    else
      updates.push({
        text,
        x: left - gap,
        y: (top + bottom) / 2,
        anchor: 'end',
        baseline: 'central',
      });
    updates[updates.length - 1].rot = -Number(component.rotation || 0);
  }
  for (const u of updates) {
    u.text.setAttribute('x', String(u.x));
    u.text.setAttribute('y', String(u.y));
    u.text.setAttribute('text-anchor', u.anchor);
    u.text.setAttribute('dominant-baseline', u.baseline);
    u.text.setAttribute('transform', `rotate(${u.rot} 0 0)`);
  }
}

function fitIcons(scope) {
  for (const svg of scope.querySelectorAll('svg')) {
    const group = svg.querySelector('.symbol');
    if (!group) continue;
    const b = group.getBBox(),
      v = svg.viewBox.baseVal,
      x = Math.min(v.x, b.x - 6),
      y = Math.min(v.y, b.y - 6),
      right = Math.max(v.x + v.width, b.x + b.width + 6),
      bottom = Math.max(v.y + v.height, b.y + b.height + 6);
    svg.setAttribute('viewBox', `${x} ${y} ${right - x} ${bottom - y}`);
  }
}
function fixReferenceText() {
  for (const path of $('componentLayer').querySelectorAll('[data-reference-shape]')) {
    const [name, id] = path.dataset.referenceShape.split(':'),
      shape = referenceSymbols[name]?.shapes[id];
    if (!shape) continue;
    if (!shape.bounds) {
      const b = path.getBBox();
      shape.bounds = { x: b.x, y: b.y, width: b.width, height: b.height };
    }
    const angle = Number(path.dataset.fixedAngle),
      b = shape.bounds,
      pivot = path.dataset.fixedCenter?.split(',').map(Number) || [
        b.x + b.width / 2,
        b.y + b.height / 2,
      ],
      transform =
        (angle ? `rotate(${-angle} ${pivot[0]} ${pivot[1]}) ` : '') + (shape.attrs.transform || '');
    if (transform) path.setAttribute('transform', transform);
    else path.removeAttribute('transform');
  }
}
function toast(message) {
  $('toast').textContent = message;
  $('toast').classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('toast').classList.remove('visible'), 3200);
}
function checkpoint() {
  history.push(snapshot());
  if (history.length > 100) history.shift();
  future = [];
}
function flushPersistence() {
  if (!saveTimer) return;
  clearTimeout(saveTimer);
  saveTimer = null;
  if (guard.conflict(snapshot())) {
    // An example never replaces work that another tab has saved.
    if (doc.sourceExample) {
      hideConflict();
      $('saveStatus').textContent = 'Example · not saved';
      return;
    }
    $('saveStatus').textContent = 'Not saved · changed in another tab';
    askWhichDraft();
    return;
  }
  hideConflict();
  try {
    localStorage.setItem(subject.storageKey, snapshot());
    guard.sync();
    $('saveStatus').textContent = 'Saved in this browser';
  } catch {
    $('saveStatus').textContent = 'Save failed · download a file to keep your work';
  }
}
function askWhichDraft() {
  const latest = () =>
    upgradeDocument(validateDocument(JSON.parse(localStorage.getItem(subject.storageKey))));
  showConflict({
    openLatest: () => {
      const mine = doc.sourceExample ? null : snapshot(),
        d = latest();
      guard.sync();
      load(d);
      if (mine) history.push(mine);
      render();
    },
    keepThis: () => {
      history.push(JSON.stringify(latest()));
      future = [];
      guard.sync();
      persist();
      render();
    },
  });
}
function persist() {
  dropPrintName();
  if (!doc.sourceExample) keepCode(doc);
  clearTimeout(saveTimer);
  $('saveStatus').textContent = 'Saving…';
  saveTimer = setTimeout(flushPersistence, 350);
}
window.addEventListener('pagehide', suspendInteractions);
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') suspendInteractions();
});
function edit(fn) {
  if (doc.sourceExample) {
    toast('วงจรตัวอย่างสำหรับฝึก · กด “New circuit” เพื่อสร้างวงจรส่งงาน');
    return;
  }
  if (running || paused) {
    toast('หยุดการจำลองก่อนแก้ไขวงจร');
    return;
  }
  checkpoint();
  fn();
  persist();
  render();
}
function load(d) {
  stop();
  dropPrintName();
  doc = upgradeDocument(d);
  selected.clear();
  pending = null;
  placing = null;
  history = [];
  future = [];
  mode = 'select';
  persist();
  render();
  requestAnimationFrame(fit);
}
function modal(title, body, eyebrow = 'RELAYLAB') {
  $('modalTitle').textContent = title;
  $('modalEyebrow').textContent = eyebrow;
  $('modalContent').innerHTML = body;
  if (!$('modal').open) $('modal').showModal();
}
// Opening an example never costs the student's own circuit: it is set aside here and comes back
// with "My circuit", as on the Pneumatics and Hydraulics pages.
const MINE = subject.storageKey + '.mine';
function setAside() {
  try {
    const raw = localStorage.getItem(MINE);
    return raw ? validateDocument(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
}
function clearAside() {
  try {
    localStorage.removeItem(MINE);
  } catch {}
}
function openExample(kind) {
  if (!doc.sourceExample && doc.components.length) {
    try {
      if (setAside()) throw Error('another circuit is already set aside');
      localStorage.setItem(MINE, snapshot());
    } catch {
      confirmReplace(() => example(kind));
      return;
    }
    toast('เก็บงานของคุณไว้แล้ว · กดปุ่ม “งานของฉัน” เพื่อกลับไปทำต่อ');
  }
  if ($('modal').open) $('modal').close();
  load(example(kind));
}
function openMine() {
  const mine = setAside();
  if (!mine) return;
  if ($('modal').open) $('modal').close();
  load(mine);
  clearAside();
}
function confirmReplace(next) {
  const aside = doc.sourceExample ? setAside() : null;
  if (doc.sourceExample ? !aside : !doc.components.length) {
    if ($('modal').open) $('modal').close();
    load(next());
    return;
  }
  modal(
    'เปลี่ยนโครงการ?',
    `<p class="help-content">งานปัจจุบันเก็บอัตโนมัติเฉพาะเบราว์เซอร์นี้ การเปิดโครงการอื่นจะเปลี่ยนงานที่บันทึกอัตโนมัติ หากต้องการเก็บหรือส่งงาน กรุณาดาวน์โหลดไฟล์ก่อน</p><div class="modal-actions"><button id="keepAndReplace">ดาวน์โหลดงานเดิมแล้วเปิด</button><button id="replace" class="primary">เปิดโครงการใหม่</button></div>`,
  );
  $('keepAndReplace').onclick = () => {
    const d = next();
    if (aside) openMine();
    saveFile();
    $('modal').close();
    load(d);
  };
  $('replace').onclick = () => {
    $('modal').close();
    clearAside();
    load(next());
  };
}
function showExamples() {
  const mine = doc.sourceExample ? setAside() : null;
  modal(
    'วงจรตัวอย่างเพื่อศึกษา',
    `<p class="modal-note">ชุดวงจรฝึกที่จัดทำใหม่ ไม่ใช่ข้อสอบรับรองของกรมพัฒนาฝีมือแรงงาน<br>ฝึกการต่อสายและลำดับทำงาน ไม่คำนวณกระแสจริง พิกัดสาย เวลาทริป หรือความต้านทานหลักดิน<br>RCCB/RCBO เปิด–ปิดด้วยมือได้ และทริปเองเมื่อมีไฟรั่วลง PE หรือกระแส L กับ N ไม่กลับผ่านตัวเดียวกัน</p><div class="examples-grid">${mine ? `<button class="example-card" id="mineCard"><span><b>งานของฉัน · ${esc(shownName(mine.name))}</b><small>กลับไปวงจรที่สร้างไว้ (${mine.components.length} ชิ้น)</small></span></button>` : ''}${examples.map(([key, , title, description]) => `<button class="example-card" data-example="${key}"><span><b>${title}</b><small>${esc(description)}</small></span></button>`).join('')}</div><p class="modal-note">วงจรตัวอย่างสำหรับศึกษาและฝึกทดลอง ไม่ใช่ผลงานที่สร้างเองสำหรับส่งงาน<br>แตะเลือกวงจร แล้วกดเริ่มจำลอง · ปุ่มกดจะทำงานขณะกดค้าง · สวิตช์แตะเพื่อสลับสถานะ<br>ตัวอย่างสตาร์–เดลตามีทั้งวงจรควบคุมและวงจรกำลัง</p>`,
    'CIRCUIT EXAMPLES',
  );
  document
    .querySelectorAll('[data-example]')
    .forEach((b) => (b.onclick = () => openExample(b.dataset.example)));
  if (mine) $('mineCard').onclick = openMine;
}
function help() {
  modal(
    'พื้นที่ทดลองวงจรของทุกคน',
    `<div class="help-content"><p>RelayLab รุ่นทดลอง · ใช้ทุกเครื่องมือฟรี ไม่มีบัญชีและไม่มีการชำระเงิน</p><h3>ความหมายของไอคอน</h3><div class="help-icons"><span class="help-icon"><svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#ui-new"/></svg>วงจรใหม่</span><span class="help-icon"><svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#ui-open"/></svg>เปิดไฟล์</span><span class="help-icon"><svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#ui-png"/></svg>บันทึกรูป PNG</span><span class="help-icon"><svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#ui-export"/></svg>ส่งออก</span><span class="help-icon"><svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#ui-undo"/></svg>ย้อนกลับ (Ctrl+Z)</span><span class="help-icon"><svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#ui-redo"/></svg>ทำซ้ำ</span><span class="help-icon"><svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#ui-select"/></svg>เลือก / ย้าย (V)</span><span class="help-icon"><svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#ui-wire"/></svg>ต่อสาย (W)</span><span class="help-icon"><svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#ui-box"/></svg>ลากคลุมเลือกหลายชิ้น</span><span class="help-icon"><svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#ui-pan"/></svg>เลื่อนพื้นที่ (H)</span><span class="help-icon"><svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#ui-rotate"/></svg>หมุน 90° (R)</span><span class="help-icon"><svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#ui-dup"/></svg>ทำสำเนา</span><span class="help-icon"><svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#ui-del"/></svg>ลบ</span><span class="help-icon"><svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#ui-step"/></svg>เดินเวลา 0.1 s</span><span class="help-icon"><svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#ui-cube"/></svg>ดูอุปกรณ์ 3D</span><span class="help-icon"><svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#ui-play"/></svg>เริ่ม / พักจำลอง</span><span class="help-icon"><svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#ui-stop"/></svg>หยุดและรีเซ็ต</span><span class="help-icon"><svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#ui-library"/></svg>คลังอุปกรณ์</span><span class="help-icon"><svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#ui-details"/></svg>รายละเอียด</span><span class="help-icon"><svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#ui-expand"/></svg>ขยายพื้นที่วาด</span></div><h3>เริ่มออกแบบ</h3><ol><li>เลือกอุปกรณ์จากคลัง แล้วแตะพื้นที่ว่างเพื่อวาง บนคอมลากจากคลังมาวางได้</li><li>แตะสี่เหลี่ยมที่ขั้วอุปกรณ์ต้นทาง แล้วแตะขั้วปลายทางเพื่อต่อสาย แตะพื้นที่ว่างระหว่างทางเพื่อกำหนดมุมสาย</li><li>ใช้ปุ่มอุปกรณ์และรายละเอียดเพื่อเปิด–ปิดแผง กดเต็มพื้นที่เพื่อซ่อนทั้งสองแผง ปุ่มหมุดใช้ยึดแผงหรือปล่อยให้ลอยและพับเก็บเมื่อแตะพื้นที่วงจร</li><li>เลือกอุปกรณ์เพื่อเปลี่ยนชื่อ แท็ก สี และเวลา ตั้งแท็กหน้าสัมผัสให้ตรงกับคอยล์ เช่น KM1</li><li>กดเริ่มจำลอง แล้วแตะสวิตช์ หรือกดปุ่มค้างเพื่อทดสอบ กดหยุดเพื่อกลับไปแก้ไข</li></ol><h3>จุดต่อและสายจั๊ม</h3><p>กดต่อสาย แล้วแตะสี่เหลี่ยมที่ขั้วต้นทางและปลายทาง แตะสายเดิมเพื่อสร้างจุดจั๊ม จุดทึบจะเชื่อมสายที่ผ่านจุดนั้น สายที่ตัดกันแต่ไม่เชื่อมจะแสดงเส้นโค้งคร่อม จุดกลมทึบคือจุดแยกหรือรวมสายที่เชื่อมกัน ส่วนสี่เหลี่ยมที่ขั้วเป็นเครื่องหมายช่วยต่อสายในโหมดแก้ไข และซ่อนขณะจำลอง สายที่ซ้อนแนวกันเฉย ๆ ไม่เชื่อมกัน ปุ่มยกเลิกใช้ยกเลิกสายที่ยังต่อไม่เสร็จ</p><h3>ย้ายทั้งวงจร</h3><p>กดปุ่มกรอบเส้นประ “ลากคลุมเลือก” แล้วลากครอบอุปกรณ์ที่ต้องการ จากนั้นลากภายในกรอบกลุ่มเพื่อย้าย อุปกรณ์ที่มีจุดกึ่งกลางในกรอบจะถูกเลือก สายภายในกลุ่มจะขยับตามพร้อมจุดหักมุม กดย้อนกลับได้</p><h3>จัดสายให้อ่านง่าย</h3><p>ลากช่วงสายโดยตรงเพื่อเลื่อนแนวสาย สายและมุมที่ขยับจะเข้ากริดอัตโนมัติ แตะเลือกสายแล้วลากจุดสี่เหลี่ยมเพื่อเลื่อนช่วง หรือลากจุดกลมเพื่อย้ายมุม ใช้ปุ่มเพิ่มช่วงหักมุมเพื่อทำทางอ้อม ปลายสายจะยังเชื่อมขั้วเดิม กดย้อนกลับได้ทุกครั้ง ลากสายให้ซ้อนแนวกันได้ หากมีหลายสายซ้อนกัน ให้เปิดรายละเอียดแล้วกดเลือกสายที่ซ้อนถัดไป</p><h3>คอมพิวเตอร์ มือถือ และ iPad</h3><p>ลากด้วยนิ้วเพื่อย้ายอุปกรณ์ ใช้สองนิ้วซูมหรือเลื่อนพื้นที่ บนคอมใช้ล้อเมาส์ซูม และเลือกเครื่องมือเลื่อนเพื่อเลื่อนพื้นที่ บนจอเล็กเปิดคลังด้วยปุ่ม “อุปกรณ์”</p><p><kbd>V</kbd> เลือก · <kbd>W</kbd> ต่อสาย · <kbd>H</kbd> เลื่อน · <kbd>R</kbd> หมุน · <kbd>F</kbd> พอดี · <kbd>Esc</kbd> ยกเลิก · <kbd>Space</kbd> เล่น/พัก · <kbd>Ctrl Z</kbd> ย้อนกลับ · <kbd>Ctrl D</kbd> สำเนา · กด Shift เพื่อเลือกหลายชิ้น</p><h3>ระบบจำลอง</h3><p>จำลองตรรกะรีเลย์แบบอุดมคติ มี NO/NC ไทเมอร์ TON/TOF/TP กระพริบ เคาน์เตอร์ และรีเลย์จำค่า แสดงสายที่มีศักย์ไฟ ตรวจลัดวงจรและวงจรสั่น เมื่อลัดวงจร เบรกเกอร์หรือฟิวส์ตัวที่อยู่ใกล้จุดลัดที่สุดจะตัดเอง แตะที่ตัวนั้นเพื่อสับกลับหลังแก้จุดลัด มอเตอร์สามเฟสต้องต่อ L1/L2/L3 คนละขั้ว เซนเซอร์และอุปกรณ์ป้องกันสลับสถานะด้วยมือ</p><div class="notice">ใช้เพื่อเรียนรู้ตรรกะการควบคุม ไม่ใช่การคำนวณแรงดัน กระแส กำลัง หรือการรับรองความปลอดภัยของวงจรจริง ไดโอดใช้แบบทิศทางอุดมคติ ไม่ใช่รูปคลื่น AC</div><h3>ไฟล์และความเป็นส่วนตัว</h3><p>งานบันทึกอัตโนมัติเฉพาะเบราว์เซอร์นี้ ดาวน์โหลดไฟล์ .relaylab เพื่อเก็บหรือย้ายข้ามเครื่อง นำเข้าเฉพาะรูปแบบ RelayLab ส่งออก SVG/PNG หรือพิมพ์เป็น PDF ได้ฟรี</p><p>RelayLab พัฒนาขึ้นใหม่อย่างอิสระ สัญลักษณ์ทั้งหมดวาดขึ้นเองตามรูปแบบมาตรฐาน IEC 60617 ตัวอักษรในสัญลักษณ์ใช้ฟอนต์ Inter (SIL Open Font License)</p></div>`,
    'QUICK START',
  );
}
function library() {
  const q = $('search').value.toLowerCase().trim();
  $('categories').innerHTML =
    `<select id="categorySelect" aria-label="หมวดอุปกรณ์">${['All', ...pageGroups].map((g) => `<option value="${g}" ${category === g ? 'selected' : ''}>${g === 'All' ? 'All categories' : g}</option>`).join('')}</select>`;
  $('categoryLabel').textContent = category === 'All' ? 'All components' : category;
  // Listed in this page's category order (house devices are regrouped on Fundamentals Electrical).
  const items = listedCatalog()
    .filter(
      (d) =>
        (category === 'All'
          ? inSubject(subject, pageGroups, d)
          : pageGroup(subject, d) === category) && matchesCatalogSearch(d, q),
    )
    .map((d, i) => [d, i])
    .sort(
      ([a, i], [b, j]) =>
        pageGroups.indexOf(pageGroup(subject, a)) - pageGroups.indexOf(pageGroup(subject, b)) ||
        i - j,
    )
    .map(([d]) => d);
  $('catalogCount').textContent = items.length;
  $('componentList').innerHTML =
    items
      .map(
        (d) =>
          `<button class="component-card ${placing === d.type ? 'selected' : ''}" draggable="true" data-group="${esc(pageGroup(subject, d))}" data-type="${d.type}" title="${esc(d.name)}"><small>＋</small>${icon(d.type)}<span>${d.name}</span></button>`,
      )
      .join('') ||
    (q && category !== 'All'
      ? '<div class="no-results">ไม่พบในหมวดนี้<br><button id="searchAll">ค้นหาทุกหมวด</button></div>'
      : '<p class="no-results">ไม่พบอุปกรณ์ที่ค้นหา</p>');
  $('searchAll')?.addEventListener('click', () => {
    category = 'All';
    library();
  });
  fitIcons($('componentList'));
  $('categorySelect').onchange = (e) => {
    category = e.target.value;
    library();
  };
  how.library($('componentList'));
  document.querySelectorAll('.component-card').forEach((b) => {
    b.onclick = () => {
      if (doc.sourceExample) {
        toast('วงจรตัวอย่างสำหรับฝึก · กด “New circuit” เพื่อสร้างวงจรส่งงาน');
        return;
      }
      if (running || paused) {
        toast('หยุดการจำลองก่อนเพิ่มอุปกรณ์');
        return;
      }
      placing = b.dataset.type;
      pending = null;
      mode = 'select';
      library();
      updateMode();
      if (!pins.library || innerWidth <= 600) togglePanel('library', false);
    };
    b.ondragstart = (e) => {
      if (doc.sourceExample) {
        e.preventDefault();
        return;
      }
      e.dataTransfer.setData('text/relaylab', b.dataset.type);
      e.dataTransfer.effectAllowed = 'copy';
    };
  });
}
function placeSelected(p) {
  const type = placing;
  placing = null;
  edit(() => {
    const c = placeDevice(doc, type, snap(p.x), snap(p.y));
    selected = new Set([c.id]);
    renderCanvas();
    makeWay(selected);
  });
  library();
  updateMode();
}
function point(e) {
  const box = svg.getBoundingClientRect();
  return {
    x: (e.clientX - box.left) / view.scale + view.x,
    y: (e.clientY - box.top) / view.scale + view.y,
  };
}
const snap = snapToGrid;
function bounds() {
  const cs = doc.components;
  if (!cs.length) return { x: 0, y: 0, w: 800, h: 600 };
  const xs = cs.map((c) => c.x),
    ys = cs.map((c) => c.y);
  for (const c of cs) {
    const d = catalog[c.type],
      r = ((c.rotation || 0) * Math.PI) / 180;
    for (const x of [-(d.width || 100) / 2, (d.width || 100) / 2])
      for (const y of [-(d.height || 100) / 2, (d.height || 100) / 2]) {
        xs.push(c.x + x * Math.cos(r) - y * Math.sin(r));
        ys.push(c.y + x * Math.sin(r) + y * Math.cos(r));
      }
  }
  for (const w of doc.wires)
    for (const p of w.points) {
      xs.push(p.x);
      ys.push(p.y);
    }
  let left = Math.min(...xs) - 95,
    top = Math.min(...ys) - 80,
    right = Math.max(...xs) + 125,
    bottom = Math.max(...ys) + 80;
  const m = svg.getScreenCTM();
  if (m && m.a && m.d) {
    for (const text of $('componentLayer').querySelectorAll('.component-tag')) {
      const r = text.getBoundingClientRect();
      if (!r.width || !r.height) continue;
      left = Math.min(left, (r.left - m.e) / m.a - 12);
      right = Math.max(right, (r.right - m.e) / m.a + 12);
      top = Math.min(top, (r.top - m.f) / m.d - 12);
      bottom = Math.max(bottom, (r.bottom - m.f) / m.d + 12);
    }
  }
  return { x: left, y: top, w: right - left, h: bottom - top };
}
function fit() {
  const b = bounds(),
    r = svg.getBoundingClientRect();
  view.scale = Math.max(0.2, Math.min(1.1, Math.min((r.width - 80) / b.w, (r.height - 80) / b.h)));
  // An empty sheet has nothing to fit: start at a size where a finger can wire the parts.
  if (!doc.components.length) view.scale = Math.max(0.75, view.scale);
  view.x = b.x - (r.width / view.scale - b.w) / 2;
  view.y = b.y - (r.height / view.scale - b.h) / 2;
  updateView();
}
function updateSelectionBounds() {
  // Measure visible symbol geometry, including its labels, instead of a shared nominal box.
  for (const group of $('componentLayer').querySelectorAll('.component.selected')) {
    const symbol = group.querySelector('.symbol'),
      box = group.querySelector('.selection-box');
    if (!symbol || !box) continue;
    const b = symbol.getBBox();
    let left = b.x,
      top = b.y,
      right = b.x + b.width,
      bottom = b.y + b.height;
    for (const port of group.querySelectorAll('.port')) {
      if (group.classList.contains('wire-junction')) continue;
      const x = Number(port.getAttribute('cx')),
        y = Number(port.getAttribute('cy')),
        r = parseFloat(port.style.r) || 4 / view.scale;
      left = Math.min(left, x - r);
      right = Math.max(right, x + r);
      top = Math.min(top, y - r);
      bottom = Math.max(bottom, y + r);
    }
    const padding = 8 / view.scale;
    box.setAttribute('x', left - padding);
    box.setAttribute('y', top - padding);
    box.setAttribute('width', right - left + 2 * padding);
    box.setAttribute('height', bottom - top + 2 * padding);
    box.setAttribute('rx', 5 / view.scale);
  }
}
function updateHitTargets() {
  const counts = new Map();
  for (const w of doc.wires)
    for (const key of [w.from, w.to]) counts.set(key, (counts.get(key) || 0) + 1);
  const ports = portMap();
  $('terminalJunctionLayer').innerHTML =
    [...counts]
      .filter(
        ([key, n]) =>
          n > 1 &&
          doc.components.find((c) => c.id === key.split(':')[0])?.type !== 'wireJunction' &&
          splitsAtTerminal(doc.wires, ports, key),
      )
      .map(([key]) => {
        const p = ports.get(key);
        return p
          ? `<circle class="terminal-junction" cx="${p.x}" cy="${p.y}" r="${JUNCTION_R / view.scale}"/>`
          : '';
      })
      .join('') +
    branchDots(doc.wires, ports)
      .map(
        (p) =>
          `<circle class="terminal-junction" cx="${p.x}" cy="${p.y}" r="${JUNCTION_R / view.scale}"/>`,
      )
      .join('');
  const touch = touchInput;
  for (const p of svg.querySelectorAll('.port-hit')) {
    p.setAttribute('r', String((touch ? 22 : 9) / view.scale));
  }
  for (const p of svg.querySelectorAll('.port')) {
    const r =
      (p.classList.contains('pending') ? 7 : touch || mode === 'wire' || pending ? 4.5 : 3.5) /
      view.scale;
    p.style.r = r + 'px';
    p.setAttribute('x', Number(p.getAttribute('cx')) - r);
    p.setAttribute('y', Number(p.getAttribute('cy')) - r);
    p.setAttribute('width', 2 * r);
    p.setAttribute('height', 2 * r);
    p.setAttribute('rx', 0.8 / view.scale);
  }
  for (const p of svg.querySelectorAll('.wire-junction .symbol>circle'))
    p.style.r = JUNCTION_R / view.scale + 'px';
  for (const handle of svg.querySelectorAll('.route-handle-hit')) {
    if (handle.tagName === 'circle')
      handle.setAttribute('r', String((touch ? 18 : 11) / view.scale));
    else {
      const r = (touch ? 18 : 11) / view.scale;
      handle.setAttribute('x', -r);
      handle.setAttribute('y', -r);
      handle.setAttribute('width', 2 * r);
      handle.setAttribute('height', 2 * r);
    }
  }
  updateSelectionBounds();
}
function updateView() {
  const r = svg.getBoundingClientRect();
  svg.setAttribute(
    'viewBox',
    `${view.x} ${view.y} ${r.width / view.scale} ${r.height / view.scale}`,
  );
  $('zoomLabel').textContent = Math.round(view.scale * 100) + '%';
  renderWireGeometry();
  updateHitTargets();
  keepNamesClearOfSymbols();
  const group = $('overlayLayer').querySelector('.group-selection');
  if (group) {
    group.remove();
    $('overlayLayer').insertAdjacentHTML('beforeend', groupOverlay());
  }
}
function zoom(factor, cx, cy) {
  const r = svg.getBoundingClientRect();
  cx ??= r.width / 2;
  cy ??= r.height / 2;
  const px = view.x + cx / view.scale,
    py = view.y + cy / view.scale;
  view.scale = Math.max(0.15, Math.min(3, view.scale * factor));
  view.x = px - cx / view.scale;
  view.y = py - cy / view.scale;
  updateView();
}
function portMap() {
  return new Map(doc.components.flatMap((c) => terminals(c).map((t) => [t.key, t])));
}
function pathFor(w, ports = portMap()) {
  return routePath(wireRoute(w, ports));
}
function wireHandles() {
  if (doc.sourceExample || running || paused || pending || selected.size !== 1) return '';
  const w = doc.wires.find((w) => selected.has(w.id));
  if (!w) return '';
  const route = wireRoute(w, portMap());
  return `<g class="wire-routing-handles">${route
    .slice(0, -1)
    .map((a, i) => {
      const b = route[i + 1],
        horizontal = a.y === b.y;
      return `<g data-wire-handle="segment" data-route-wire="${esc(w.id)}" data-route-index="${i}" class="wire-segment-handle ${horizontal ? 'horizontal' : 'vertical'}" transform="translate(${(a.x + b.x) / 2} ${(a.y + b.y) / 2})"><title>ลากเพื่อขยับช่วงสาย</title><rect class="route-handle-hit" x="-15" y="-15" width="30" height="30"/><rect class="route-handle-mark" x="-5" y="-5" width="10" height="10" rx="2"/></g>`;
    })
    .join('')}${route
    .slice(1, -1)
    .map(
      (p, i) =>
        `<g data-wire-handle="bend" data-route-wire="${esc(w.id)}" data-route-index="${i + 1}" class="wire-bend-handle" transform="translate(${p.x} ${p.y})"><title>ลากจุดหักมุม</title><circle class="route-handle-hit" r="13"/><circle class="route-bend-mark" r="4"/></g>`,
    )
    .join('')}</g>`;
}

function startGroupMove(p) {
  gesture = {
    kind: 'move',
    origin: p,
    start: snapshot(),
    positions: doc.components
      .filter((c) => selected.has(c.id))
      .map((c) => ({ id: c.id, x: c.x, y: c.y })),
    wirePositions: groupWirePositions(doc, selected),
    moved: false,
  };
  render();
}
function groupOverlay() {
  if (doc.sourceExample || running || paused || pending) return '';
  if (gesture?.kind === 'marquee') {
    const a = gesture.origin,
      b = gesture.current;
    return `<rect class="marquee-box" x="${Math.min(a.x, b.x)}" y="${Math.min(a.y, b.y)}" width="${Math.abs(a.x - b.x)}" height="${Math.abs(a.y - b.y)}"/>`;
  }
  const cs = doc.components.filter((c) => selected.has(c.id));
  if (cs.length < 2 || mode !== 'select') return '';
  const points = cs.flatMap((c) => [{ x: c.x, y: c.y }, ...terminals(c)]);
  for (const w of groupWirePositions(doc, selected)) points.push(...w.points);
  const xs = points.map((p) => p.x),
    ys = points.map((p) => p.y),
    pad = 28 / view.scale,
    left = Math.min(...xs) - pad,
    top = Math.min(...ys) - pad,
    width = Math.max(...xs) - Math.min(...xs) + 2 * pad,
    height = Math.max(...ys) - Math.min(...ys) + 2 * pad;
  return `<g class="group-selection"><rect data-group-move="true" class="group-move-area" x="${left}" y="${top}" width="${width}" height="${height}" rx="${5 / view.scale}"/><g transform="translate(${left} ${top}) scale(${1 / view.scale})"><rect data-group-move="true" class="group-move-label" x="0" y="-40" width="190" height="40" rx="5"/><text x="10" y="-15">✥ ลากย้ายกลุ่ม · ${cs.length} อุปกรณ์</text></g></g>`;
}

function startWireDrag(w, index, type, p) {
  selected = new Set([w.id]);
  gesture = {
    kind: type === 'bend' ? 'wire-bend' : 'wire-segment',
    id: w.id,
    index,
    route: wireRoute(w, portMap()),
    origin: p,
    start: snapshot(),
    originalPoints: w.points.map((p) => ({ ...p })),
    moved: false,
  };
  render();
}
// Bends drawn by the student: automatic routing leaves such a wire alone.
function markOwn(w) {
  if (w.points.length) w.own = true;
  else delete w.own;
}
function addWireBend(w, index) {
  edit(() => {
    w.points = addDogleg(wireRoute(w, portMap()), index).slice(1, -1);
    markOwn(w);
    selected = new Set([w.id]);
  });
}
function isClosed(c) {
  const v = rt.manual[c.id] ?? c.initial ?? false;
  c = { ...c, type: kind(c) };
  if (['no', 'contact2', 'contact3', 'contact4', 'relayChangeover'].includes(c.type))
    return !!rt.tags[c.tag];
  if (c.type === 'nc') return !rt.tags[c.tag];
  if (['buttonNC', 'limitNC'].includes(c.type)) return !v;
  return !!v;
}
const renderedMarkup = new WeakMap();
// While the simulation runs most frames change nothing: the same markup is not parsed again.
const layerMarkup = new WeakMap();
function reconcile(layer, markup, attribute) {
  if (running && layerMarkup.get(layer) === markup) return false;
  layerMarkup.set(layer, markup);
  const temp = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  temp.innerHTML = markup;
  const existing = new Map([...layer.children].map((n) => [n.getAttribute(attribute), n]));
  let cursor = layer.firstChild;
  for (const fresh of [...temp.children]) {
    const id = fresh.getAttribute(attribute),
      old = existing.get(id);
    const node = old || fresh;
    if (old) {
      existing.delete(id);
      for (const a of [...old.attributes])
        if (!fresh.hasAttribute(a.name)) old.removeAttribute(a.name);
      for (const a of fresh.attributes)
        if (old.getAttribute(a.name) !== a.value) old.setAttribute(a.name, a.value);
      const inner = fresh.innerHTML;
      if (renderedMarkup.get(old) !== inner) {
        old.innerHTML = inner;
        renderedMarkup.set(old, inner);
      }
    } else renderedMarkup.set(node, fresh.innerHTML);
    if (node !== cursor) layer.insertBefore(node, cursor);
    cursor = node.nextSibling;
  }
  for (const old of existing.values()) old.remove();
  return true;
}
function wireClass(w) {
  const ps = rt.potentials[w.from] || [],
    live = (running || paused) && ps.some((p) => !['N', 'DC-', 'PE', 'G'].includes(p)),
    fault = rt.faults.some((f) => f.node === w.from || f.node === w.to);
  return `wire ${conductorClass(ps, running || paused)} ${selected.has(w.id) || (selected.has(w.from.split(':')[0]) && selected.has(w.to.split(':')[0])) ? 'selected' : ''} ${live ? 'live' : ''} ${fault ? 'fault' : ''} ${focusedFaultNodes.has(w.from) || focusedFaultNodes.has(w.to) ? 'fault-focused' : ''}`;
}
function renderWireGeometry() {
  const ports = portMap(),
    plan = crossingPlan(doc.wires, ports, view.scale),
    order = [...doc.wires].sort((a, b) => Number(selected.has(a.id)) - Number(selected.has(b.id)));
  reconcile(
    $('wireLayer'),
    order
      .map(
        (w) =>
          `<g class="${wireClass(w)}" data-wire="${esc(w.id)}"><path class="wire-hit" d="${pathFor(w, ports)}"/>${conductorPath(plan.paths.get(w.id))}</g>`,
      )
      .join(''),
    'data-wire',
  );
  $('wireBridgeLayer').innerHTML = order
    .map(
      (w) =>
        `<g class="${wireClass(w)}">${plan.bridges
          .get(w.id)
          .map(
            (p) =>
              `<path class="bridge-clearance" d="${bridgeArc(p)}" stroke-width="6"/>${conductorPath(bridgeArc(p))}`,
          )
          .join('')}</g>`,
    )
    .join('');
}
function renderCanvas() {
  const ports = portMap();
  renderWireGeometry();
  const componentMarkup = doc.components
    .map((c) => {
      const d = catalog[c.type],
        on =
          (running || paused) &&
          !!rt.powered[c.id] &&
          (c.type !== 'blinkLamp' || Math.floor(rt.time * 2) % 2 === 0),
        width = c.type === 'wireJunction' ? 12 : Math.max(56, d.width || d.poles * 28 + 14),
        height = c.type === 'wireJunction' ? 12 : Math.max(96, d.height || 96);
      return `<g data-component="${esc(c.id)}" class="component ${c.type === 'wireJunction' ? 'wire-junction' : ''} ${selected.has(c.id) ? 'selected' : ''} ${d.terminals.some((_, i) => focusedFaultNodes.has(c.id + ':' + i)) ? 'fault-focused' : ''} ${(running || paused) && interactive.has(c.type) ? 'sim-interactive' : ''}" transform="translate(${c.x} ${c.y}) rotate(${c.rotation})"><rect class="selection-box" x="${-width / 2 - 9}" y="${-height / 2 - 6}" width="${width + 62}" height="${height + 12}" rx="6"/><rect class="hit-area" x="${-width / 2 - 8}" y="${-height / 2}" width="${width + 56}" height="${height}"/>${symbol(c, { on, status: rt.motorStates[c.id], count: rt.devices[c.id]?.count, process: rt.plant?.[c.id], closed: isClosed(c), frame: refFrame(c), variant: refVariant(c), labels: contactTags().get(c.id) })}${d.terminals.map(([x, y], i) => `<circle class="port-hit" cx="${x}" cy="${y}" r="${(matchMedia('(pointer:coarse)').matches ? 12 : 7) / view.scale}" data-port="${esc(c.id)}:${i}"/><rect class="port ${pending?.from === c.id + ':' + i ? 'pending' : ''}" cx="${x}" cy="${y}" data-port="${esc(c.id)}:${i}"><title>ขั้ว ${esc(terminalTag(c, i))} · ${esc(c.tag)}</title></rect>`).join('')}</g>`;
    })
    .join('');
  const changed = reconcile($('componentLayer'), componentMarkup, 'data-component');
  if (changed) {
    fixReferenceText();
    keepNamesClearOfSymbols();
  }
  $('overlayLayer').innerHTML = pending
    ? `<g class="wire pending"><path class="wire-path" d="${pathFor({ ...pending, to: 'pointer' }, new Map([...ports, ['pointer', pending.pointer || ports.get(pending.from)]]))}"/></g>`
    : '';
  $('overlayLayer').insertAdjacentHTML('beforeend', wireHandles() + groupOverlay());
  if (changed) updateHitTargets();
  $('counts').textContent = `${doc.components.length} components · ${doc.wires.length} wires`;
  $('docLabel').textContent = shownName(doc.name).replace(/^วงจรตัวอย่าง · /, '');
  $('exampleBadge').hidden = !doc.sourceExample;
  const aside = !!doc.sourceExample && !!setAside();
  $('mineBtn').hidden = running || !aside;
  $('startOwn').hidden = !doc.sourceExample || running || aside;
  const mark = $('exampleMark');
  mark.replaceChildren();
  if (doc.sourceExample) {
    const b = bounds(),
      t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    t.setAttribute('x', b.x + 12);
    t.setAttribute('y', b.y + 22);
    t.setAttribute('fill', '#9a651c');
    t.setAttribute('font-size', '14');
    t.setAttribute('font-family', 'sans-serif');
    t.textContent = 'วงจรตัวอย่างสำหรับฝึก · RelayLab';
    mark.append(t);
  }
  $('projectName').value = shownName(doc.name);
  $('projectName').disabled = !!doc.sourceExample;
  document.body.classList.toggle('example-locked', !!doc.sourceExample);
  const locked = !!doc.sourceExample || running || paused;
  for (const b of document.querySelectorAll(
    '#exportBtn,#pngSaveBtn,[data-action="exportBtn"],[data-action="pngSaveBtn"]',
  )) {
    b.disabled = !!doc.sourceExample;
  }

  const hasParts = doc.components.length > 0;
  const selectedPart = doc.components.some((c) => selected.has(c.id));
  $('runBtn').disabled = !hasParts;
  $('stepBtn').disabled = !hasParts;
  $('wireBtn').disabled = locked || !hasParts;
  $('boxSelectBtn').disabled = locked || !hasParts;
  $('rotateBtn').disabled = locked || !selectedPart;
  $('duplicateBtn').disabled = locked || !selectedPart;
  $('deleteBtn').disabled = locked || !selected.size;
  $('undoBtn').disabled = !!doc.sourceExample || !history.length || running || paused;
  $('redoBtn').disabled = !!doc.sourceExample || !future.length || running || paused;
}
function updateMode() {
  $('emptyState').hidden = doc.components.length > 0 || !!placing || running || paused;
  $('placingBar').hidden = !placing || running || paused;
  $('placingStatus').textContent = placing ? 'กำลังวาง: ' + catalog[placing].name : '';
  $('connectionBar').classList.toggle('compact', guidanceCollapsed);
  $('connectionToggle').textContent = guidanceCollapsed ? 'ขยาย' : 'ยุบ';
  $('connectionToggle').setAttribute('aria-expanded', String(!guidanceCollapsed));
  document.body.classList.toggle(
    'wire-mode',
    !running && !paused && (mode === 'wire' || !!pending),
  );
  $('connectionBar').hidden = running || paused || (mode !== 'wire' && !pending);
  $('cancelWire').hidden = !pending;
  const source = pending?.from && doc.components.find((c) => c.id === pending.from.split(':')[0]);
  $('connectionStatus').textContent = pending
    ? 'แตะขั้วปลายทาง' +
      (guidanceCollapsed
        ? ''
        : ' · จาก ' +
          (source?.tag?.length > 20 ? source.tag.slice(0, 20) + '…' : source?.tag || 'จุดจั๊ม'))
    : guidanceCollapsed
      ? 'ต่อสาย: แตะขั้วเริ่มต้น'
      : 'แตะขั้วหรือสายเพื่อเริ่มต่อ · จุดจั๊มเชื่อมสาย';
  wrap.classList.toggle('wiring', mode === 'wire' || !!pending);
  wrap.classList.toggle('panning', mode === 'pan');
  wrap.classList.toggle('placing', !!placing);
  wrap.classList.toggle('box-selecting', mode === 'boxSelect');
  for (const m of ['select', 'wire', 'pan', 'boxSelect'])
    $(m + 'Btn').classList.toggle('active', mode === m);
  $('canvasHint').textContent =
    mode === 'boxSelect'
      ? 'Drag a box around parts, then drag the box to move them'
      : placing
        ? 'Tap to place ' + catalog[placing].name
        : pending
          ? 'Tap the end terminal · tap empty space to add a corner · Esc to cancel'
          : 'Click a part to select · drag to move';
}
function render() {
  renderCanvas();
  updateMode();
  properties();
  renderRuntime();
}
function properties() {
  propertiesBase();
  const c = selected.size === 1 && doc.components.find((c) => selected.has(c.id));
  how.properties(c ? { ...c, type: cutawayType(c.type), poles: polesOf(c.type) } : null);
  if (!c) return;
  const card = guideCard(c.type);
  if (!card) return;
  const hero = $('properties').querySelector('.inspector-hero');
  if (hero) hero.insertAdjacentHTML('afterend', card);
  else $('properties').insertAdjacentHTML('afterbegin', card);
  $('properties')
    .querySelector('.guide-card')
    .addEventListener('toggle', (e) => {
      try {
        localStorage.setItem('relaylab.guideOpen', String(e.target.open));
      } catch {}
    });
}
function exampleGuide() {
  const s = doc.sourceExample || {},
    kind = s.kind || allExamples.find((e) => e[2] === s.title)?.[0];
  let html = exampleGuideCard(kind, s.title);
  try {
    if (localStorage.getItem('relaylab.exampleGuideOpen') === 'false')
      html = html.replace(' open>', '>');
  } catch {}
  return html;
}
function propertiesBase() {
  if (doc.sourceExample) {
    const c = doc.components.find((c) => selected.has(c.id));
    $('properties').innerHTML =
      '<div class="property-empty"><strong>วงจรตัวอย่าง · อ่านอย่างเดียว</strong>กดเริ่มจำลองเพื่อทดลองสวิตช์และปุ่มกด<br>กด “New circuit” เพื่อสร้างวงจรของคุณเอง</div>' +
      (c ? '' : exampleGuide()) +
      (c
        ? `<div class="inspector-hero">${icon(c.type)}<div><b>${esc(c.label || catalog[c.type].name)}</b><small>${esc(c.tag)}</small></div></div>`
        : '');
    $('properties')
      .querySelector('.example-guide')
      ?.addEventListener('toggle', (e) => {
        try {
          localStorage.setItem('relaylab.exampleGuideOpen', String(e.target.open));
        } catch {}
      });
    if (c && (running || paused)) {
      const summary = runtimeSummary(c, catalog[c.type], rt);
      $('properties').insertAdjacentHTML(
        'beforeend',
        `<div class="runtime-state">${esc(summary.text)}</div>`,
      );
    }
    return;
  }
  const c = doc.components.find((c) => selected.has(c.id)),
    wire = doc.wires.find((w) => selected.has(w.id));
  $('properties').innerHTML = '';
  if (selected.size > 1) {
    $('properties').innerHTML =
      `<div class="property-empty"><strong>เลือก ${selected.size} รายการ</strong>กด Shift เพื่อเลือกเพิ่ม</div><div class="selected-tools"><button data-act="rotate" title="หมุน 90°" aria-label="หมุน 90°"><svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#ui-rotate"/></svg></button><button data-act="duplicate" title="ทำสำเนา" aria-label="ทำสำเนา"><svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#ui-dup"/></svg></button><button data-act="delete" class="tool-delete" title="ลบ" aria-label="ลบ"><svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#ui-del"/></svg></button></div>`;
    bindTools();
    return;
  }
  if (!c) {
    $('properties').innerHTML = wire
      ? `<div class="property-empty"><strong>จัดเส้นทางสายไฟ</strong>ลากสายหรือจุดสี่เหลี่ยมเพื่อขยับช่วงสาย<br>ลากจุดกลมเพื่อย้ายมุม ปลายสายยังต่อขั้วเดิม</div><div class="wire-tools"><button id="addBendBtn">＋ เพิ่มช่วงหักมุม</button><button id="autoRouteBtn">⌁ จัดสายอัตโนมัติ</button><button id="nextOverlapBtn">⇄ เลือกสายที่ซ้อนถัดไป</button><button data-act="delete">⌫ ลบสายนี้</button></div>`
      : running || paused
        ? `<div class="sim-tags">${
            Object.entries(rt.tags)
              .map(
                ([tag, on]) =>
                  `<div class="sim-tag ${on ? 'on' : ''}"><span><i></i>${esc(tag)}</span><span>${on ? 'ON' : 'OFF'}</span></div>`,
              )
              .join('') || '<p class="field-note">แตะสวิตช์หรือปุ่มกดบนวงจรเพื่อทดลอง</p>'
          }</div>`
        : '<div class="property-empty"><div class="empty-symbol">⌖</div><strong>เลือกสิ่งที่อยากปรับแต่ง</strong>คลิกอุปกรณ์บนพื้นที่ทำงาน<br>เพื่อดูและแก้ไขรายละเอียด</div>';
    if (wire) {
      const overlaps = overlappingWires(wire, doc.wires, portMap());
      $('nextOverlapBtn').hidden = !overlaps.length;
      $('nextOverlapBtn').onclick = () => {
        const choices = doc.wires.filter(
          (w) => w.id === wire.id || overlaps.some((x) => x.id === w.id),
        );
        selected = new Set([
          choices[(choices.findIndex((w) => w.id === wire.id) + 1) % choices.length].id,
        ]);
        render();
      };
      $('addBendBtn').onclick = () => addWireBend(wire);
      $('autoRouteBtn').onclick = () =>
        edit(() => {
          delete wire.own;
          wire.points = measureBends()(wire);
        });
    }
    bindTools();
    return;
  }
  const d = catalog[c.type],
    disabled = running || paused,
    summary = disabled ? runtimeSummary(c, d, rt) : null;
  const field = (label, html, note = '') =>
    `<div class="field"><label>${label}</label>${html}${note ? `<div class="field-note">${note}</div>` : ''}</div>`;
  const input = (key, type = 'text', attrs = '') =>
    `<input data-prop="${key}" type="${type}" value="${esc(c[key])}" ${attrs} ${disabled ? 'disabled' : ''}>`;
  $('properties').innerHTML =
    `<div class="inspector-hero">${icon(c.type, 18)}<div><b>${d.name}</b><small>${d.group}</small>${d.nodeLabels?.length ? `<small class="hero-terminals">Terminals: ${d.nodeLabels.map(esc).join(' · ')}</small>` : ''}</div></div>${disabled ? `<div class="runtime-state ${summary.active ? '' : 'off'}">${summary.active ? '●' : '○'} ${esc(summary.text)}${summary.terminals?.length ? `<div class="terminal-potentials">${summary.terminals.map((p) => `${esc(p.label || 'ขั้ว')}: ${p.potentials.length ? p.potentials.map(esc).join(' / ') : '–'}`).join(' · ')}</div>` : ''}${rt.devices[c.id]?.count !== undefined ? ' · นับ ' + rt.devices[c.id].count : ''}${rt.devices[c.id]?.since !== undefined && rt.devices[c.id]?.input && ['ton', 'toff', 'pulse', 'flasher', 'tontoff'].includes(kind(c)) ? ' · ' + Math.max(0, rt.time - rt.devices[c.id].since).toFixed(1) + ' s' : ''}</div>` : ''}<div class="property-fields">${field('Tag', input('tag', 'text', 'maxlength="100"'), 'หน้าสัมผัสและคอยล์ที่มีแท็กตรงกันจะทำงานร่วมกัน')}${field(kind(c) === 'text' ? 'Text' : 'Description', input('label', 'text', 'maxlength="1000"'))}${['ton', 'toff', 'pulse', 'flasher', 'tontoff'].includes(kind(c)) || (d.reference?.info.type === 'relayContact' && d.reference.info.timerType) ? field('Delay / half-period (s)', input('delay', 'number', 'min="0.05" max="86400" step="0.1"')) : ''}${c.type === 'counter' ? field('Preset count', input('preset', 'number', 'min="1" max="99999" step="1"')) : ''}${field(kind(c) === 'text' ? 'Text color' : 'Active color', input('color', 'color'), kind(c) === 'text' ? '' : 'สีที่แสดงเมื่ออุปกรณ์ทำงาน')}${kind(c) === 'text' ? field('Font size', input('fontSize', 'number', 'min="10" max="72"')) : ''}${interactive.has(c.type) ? field('Initial state', `<select data-prop="initial" ${disabled ? 'disabled' : ''}><option value="false" ${!c.initial ? 'selected' : ''}>${c.type === 'overloadChangeover' ? 'ปกติ · 11–12' : c.type === 'e3z' ? 'ลำแสงโล่ง' : 'ไม่ทำงาน / เปิดหน้าสัมผัส'}</option><option value="true" ${c.initial ? 'selected' : ''}>${c.type === 'overloadChangeover' ? 'ตัดแล้ว · 11–14' : c.type === 'e3z' ? 'บังลำแสง' : 'ทำงาน / ปิดหน้าสัมผัส'}</option></select>`, c.type === 'overloadChangeover' ? 'ปกติ 11–12 ต่อถึงกัน · แตะระหว่างจำลองเพื่อตัดเป็น 11–14 และแตะอีกครั้งเพื่อรีเซ็ต' : ['buttonNC', 'limitNC'].includes(c.type) ? 'อุปกรณ์ NC: ไม่ทำงาน = หน้าสัมผัสปิด' : 'เซนเซอร์และการทริปควบคุมด้วยมือในโหมดจำลอง') : ''}</div><details class="position-fields"><summary>Position X / Y</summary><div class="pair">${input('x', 'number', 'step="20"')}${input('y', 'number', 'step="20"')}</div></details>${!disabled ? '<div class="selected-tools"><button data-act="rotate" title="หมุน 90°" aria-label="หมุน 90°"><svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#ui-rotate"/></svg></button><button data-act="duplicate" title="ทำสำเนา" aria-label="ทำสำเนา"><svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#ui-dup"/></svg></button><button data-act="delete" class="tool-delete" title="ลบ" aria-label="ลบ"><svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#ui-del"/></svg></button></div>' : ''}`;
  document.querySelectorAll('[data-prop]').forEach(
    (el) =>
      (el.onchange = () => {
        const k = el.dataset.prop;
        let v =
          el.type === 'number'
            ? Number(el.value)
            : k === 'initial'
              ? el.value === 'true'
              : el.value;
        if (
          typeof v === 'number' &&
          (!Number.isFinite(v) ||
            (el.min !== '' && v < Number(el.min)) ||
            (el.max !== '' && v > Number(el.max)))
        ) {
          toast('ค่าอยู่นอกช่วงที่กำหนด');
          properties();
          return;
        }
        edit(() => {
          if (isLinkedButton(c) && (k === 'tag' || k === 'initial'))
            for (const member of buttonMembers(doc, c)) member[k] = v;
          else c[k] = v;
        });
      }),
  );
  fitIcons($('properties'));
  bindNativeFields(c, disabled);
  bindProcessTargets(c, disabled);
  bindTools();
}
function bindProcessTargets(c, disabled) {
  const fields = document.querySelector('.property-fields');
  if (!fields || !sensorType(c)) return;
  const options = targetOptions(c, doc.components);
  for (const key of c.type === 'boosterStation'
    ? ['processTarget', 'secondTarget']
    : ['processTarget']) {
    const label = document.createElement('label'),
      select = document.createElement('select');
    label.textContent =
      c.type === 'boosterStation' ? (key === 'processTarget' ? 'ปั๊ม P1' : 'ปั๊ม P2') : 'อุปกรณ์ที่ตรวจจับ';
    select.add(new Option('เลือกอุปกรณ์', ''));
    for (const item of options)
      select.add(new Option(item.tag + ' · ' + catalog[item.type].name, item.id));
    select.value =
      c[key] ||
      (key === 'processTarget' && (equipment[c.type] || c.type === 'e3z') && options.length === 1
        ? options[0].id
        : '');
    select.disabled = disabled;
    select.onchange = () =>
      edit(() => {
        c[key] = select.value;
      });
    label.append(select);
    fields.append(label);
  }
}
function bindNativeFields(c, disabled) {
  const d = catalog[c.type],
    r = d.reference;
  const fields = document.querySelector('.property-fields');
  if (!fields) return;
  if (d.shape === 'commercial') {
    for (const [url, title] of [
      [d.manufacturer, 'ข้อมูลผู้ผลิต'],
      [d.supplier, 'รายการจำหน่าย'],
    ]) {
      const a = document.createElement('a');
      a.href = url;
      a.textContent = title;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      fields.append(a);
    }
    if (c.type !== 'rm17') {
      const label = document.createElement('label'),
        select = document.createElement('select');
      label.textContent = c.type === 'e3z' ? 'โหมดเอาต์พุต' : 'ย่านวัดแรงดัน';
      const modes =
        c.type === 'e3z'
          ? [
              ['dark', 'Dark-ON'],
              ['light', 'Light-ON'],
            ]
          : [
              ['dc', 'V DC'],
              ['ac', 'V AC'],
            ];
      for (const [key, title] of modes) select.add(new Option(title, key));
      select.value = c.instrumentMode || modes[0][0];
      select.disabled = disabled;
      select.onchange = () =>
        edit(() => {
          c.instrumentMode = select.value;
        });
      label.append(select);
      fields.prepend(label);
    }
  }
  if (c.type === 'sim_buttonNONC' && !disabled) {
    const split = document.createElement('button');
    split.type = 'button';
    split.textContent = 'แยกตำแหน่ง NO / NC';
    split.onclick = () =>
      edit(() => {
        const [nc] = splitButton(doc, c);
        selected = new Set([nc.id]);
      });
    fields.prepend(split);
  }
  if (isLinkedButton(c)) {
    const note = document.createElement('p');
    note.className = 'field-note';
    note.textContent = 'ปุ่ม ' + c.tag + ' · ลากหน้าสัมผัสแต่ละชุดได้อิสระ กดหรือปล่อยฝั่งใด ทั้งคู่ทำงานพร้อมกัน';
    fields.prepend(note);
  }
  if (d.note) {
    const note = document.createElement('p');
    note.className = 'field-note';
    note.textContent = d.note;
    fields.prepend(note);
  }
  if (c.type === 'motorSCL4') {
    const note = document.createElement('p');
    note.className = 'field-note';
    note.textContent =
      'U1/U2: ขดหลัก · Z1/Z2: ขดช่วย · ต่อ U1–Z1, U2–Z2 = CCW; U1–Z2, U2–Z1 = CW (มองจากด้านเพลาขับ) · จำลองการต่อขั้วเชิงตรรกะ ไม่คำนวณคาปาซิเตอร์ กระแส หรือความเร็ว · อ้างอิง ' +
      d.sourceDocument;
    fields.prepend(note);
    if (disabled) {
      const state = document.createElement('div');
      state.className = 'runtime-state';
      state.textContent = rt.motorStates[c.id] || 'หยุด';
      fields.prepend(state);
    }
    return;
  }
  if (c.type === 'consumerUnit6') {
    const field = fields.querySelector('[data-prop="initial"]')?.closest('.field');
    if (field) {
      field.innerHTML =
        '<label>สถานะเบรกเกอร์เมื่อเริ่มจำลอง</label>' +
        [6, 0, 1, 2, 3, 4, 5]
          .map(
            (i) =>
              `<label><input type="checkbox" data-cu-initial="${i}" ${Number(c.initial) & (1 << i) ? 'checked' : ''} ${disabled ? 'disabled' : ''}> ${i === 6 ? 'MAIN 2P' : 'Q' + (i + 1)} เปิดใช้งาน</label>`,
          )
          .join('');
      field.querySelectorAll('[data-cu-initial]').forEach(
        (el) =>
          (el.onchange = () =>
            edit(() => {
              const bit = 1 << Number(el.dataset.cuInitial);
              c.initial = el.checked ? Number(c.initial) | bit : Number(c.initial) & ~bit;
            })),
      );
    }
    return;
  }
  if (d.shape === 'building') {
    const initial = fields.querySelector('[data-prop="initial"]');
    if (initial) {
      const labels =
        c.type === 'twoGangSwitch'
          ? ['ปิดทั้งคู่', 'เปิดปุ่ม 1', 'เปิดปุ่ม 2', 'เปิดทั้งคู่']
          : c.type === 'intermediateSwitch'
            ? ['ต่อตรง', 'ต่อไขว้']
            : c.type === 'photoSwitch'
              ? ['กลางวัน', 'กลางคืน']
              : c.type === 'twoWaySwitch'
                ? ['COM–1', 'COM–2']
                : c.type === 'dimmerSwitch'
                  ? ['OFF', 'DIM', 'FULL']
                  : ['ปิด / เปิดหน้าสัมผัส', 'เปิดใช้งาน / ปิดหน้าสัมผัส'];
      initial.innerHTML = labels
        .map(
          (v, i) =>
            `<option value="${i}" ${Number(c.initial || 0) === i ? 'selected' : ''}>${v}</option>`,
        )
        .join('');
      initial.onchange = (e) => edit(() => (c.initial = Number(e.target.value)));
    }
    return;
  }
  if (!r) return;
  const initial = fields.querySelector('[data-prop="initial"]');
  if (initial) {
    const positions = r.info.positions?.split(',') || ['สถานะปกติ (0)', 'ทำงาน / ทริป (1)'];
    const label = initial.closest('.field');
    label.innerHTML = `<label>สถานะเริ่มต้น</label><select id="nativeInitial" ${disabled ? 'disabled' : ''}>${positions.map((name, i) => `<option value="${i}" ${Number(c.initial || 0) === i ? 'selected' : ''}>${esc(name)}</option>`).join('')}</select><div class="field-note">สถานะที่อุปกรณ์อยู่เมื่อเริ่มจำลอง</div>`;
    label.querySelector('select').onchange = (e) =>
      edit(() => (c.initial = Number(e.target.value)));
  }
  if (r.frames.length > 1) {
    const holder = document.createElement('div');
    holder.className = 'field';
    holder.innerHTML = `<label>รูปแบบสัญลักษณ์</label><select id="nativeVariant" ${disabled ? 'disabled' : ''}>${r.info.type === 'relayContact' ? '<option value="-1">อัตโนมัติตามคอยล์</option>' : ''}${r.frames.map((group, i) => `<option value="${group.id}">${r.info.type === 'relayContact' ? ['ปกติ', 'หน่วงเปิด', 'หน่วงปิด', 'หน่วงเปิดและปิด', 'โอเวอร์โหลด'][i] || 'แบบ ' + (i + 1) : d.refName.startsWith('roller') ? ['Roller · ลูกกลิ้ง', 'Limit · ลิมิต', 'Pressure · แรงดัน', 'Level · ระดับ', 'Flow · การไหล', 'Temperature · อุณหภูมิ'][i] : 'แบบ ' + (i + 1)}</option>`).join('')}</select>`;
    fields.prepend(holder);
    holder.querySelector('select').value = String(c.variant ?? 0);
    holder.querySelector('select').onchange = (e) =>
      edit(() => (c.variant = Number(e.target.value)));
  }
  if (rt.motorStates[c.id]) {
    const state = document.createElement('div');
    state.className = 'runtime-state';
    state.textContent = rt.motorStates[c.id];
    fields.prepend(state);
  }
}
function bindTools() {
  document
    .querySelectorAll('[data-act]')
    .forEach((b) => (b.onclick = () => actions[b.dataset.act]()));
}
function remove() {
  edit(() => {
    const removed = new Set([...selected].filter((id) => doc.components.some((c) => c.id === id)));
    doc.components = doc.components.filter((c) => !selected.has(c.id));
    doc.wires = doc.wires.filter(
      (w) =>
        !selected.has(w.id) &&
        !removed.has(w.from.split(':')[0]) &&
        !removed.has(w.to.split(':')[0]),
    );
    selected.clear();
  });
}
function duplicate() {
  if (!selected.size) return;
  edit(() => {
    selected = new Set(copySelection(doc, selected).map((c) => c.id));
  });
}
const actions = {
  delete: remove,
  duplicate,
  rotate: () =>
    edit(() =>
      doc.components
        .filter((c) => selected.has(c.id))
        .forEach((c) => (c.rotation = (c.rotation + 90) % 360)),
    ),
  front: () =>
    edit(() => {
      doc.components = [
        ...doc.components.filter((c) => !selected.has(c.id)),
        ...doc.components.filter((c) => selected.has(c.id)),
      ];
    }),
  back: () =>
    edit(() => {
      doc.components = [
        ...doc.components.filter((c) => selected.has(c.id)),
        ...doc.components.filter((c) => !selected.has(c.id)),
      ];
    }),
};
function focusFault(index) {
  const fault = groupFaults([...rt.faults, ...(rt.trips || [])])[index];
  if (!fault?.nodes.length) return;
  focusedFaultNodes = new Set(fault.nodes);
  const ports = portMap(),
    points = fault.nodes.map((key) => ports.get(key)).filter(Boolean);
  if (points.length) {
    const xs = points.map((p) => p.x),
      ys = points.map((p) => p.y),
      left = Math.min(...xs) - 80,
      top = Math.min(...ys) - 80,
      width = Math.max(...xs) - left + 80,
      height = Math.max(...ys) - top + 80,
      r = svg.getBoundingClientRect();
    view.scale = Math.max(0.15, Math.min(1.5, (r.width - 30) / width, (r.height - 30) / height));
    view.x = left + width / 2 - r.width / (2 * view.scale);
    view.y = top + height / 2 - r.height / (2 * view.scale);
    updateView();
  }
  renderCanvas();
  toast('เน้นขั้วและสายที่เกี่ยวข้องด้วยสีม่วง · ตรวจเส้นทางการต่อก่อนเริ่มใหม่');
}
function renderRuntime() {
  updateEquipment();
  sound.update({ doc, rt, running, paused });
  $('timeLabel').textContent = 'Time ' + rt.time.toFixed(2) + ' s';
  $('modeLabel').textContent = rt.faults.length
    ? 'Circuit error'
    : running
      ? 'Simulating'
      : paused
        ? 'Paused'
        : doc.sourceExample
          ? 'Example · read-only'
          : 'Design mode';
  $('statusDot').className =
    'status-dot ' + (rt.faults.length ? 'fault' : running ? 'running' : '');
  const runLabel = running ? 'พักจำลอง' : paused ? 'จำลองต่อ' : 'เริ่มจำลอง';
  $('runBtn').querySelector('span').textContent = runLabel;
  $('runBtn').setAttribute('aria-label', runLabel);
  $('runBtn').title = runLabel;
  $('runBtn')
    .querySelector('use')
    .setAttribute('href', running ? '#ui-pause' : '#ui-play');
  $('resetBtn').classList.toggle('idle', !running && !paused && !rt.time && !rt.faults.length);
  document.body.classList.toggle('paused', paused);
  document.body.classList.toggle('simulation-active', running || paused);
  const notices = running || paused ? rt.notices || [] : [];
  const problems = [...rt.faults, ...(rt.trips || [])];
  $('simLog').hidden = !logExpanded && !problems.length && !notices.length;
  $('logToggle').setAttribute('aria-expanded', String(!$('simLog').hidden));
  $('logToggle').classList.toggle('has-error', !!problems.length);
  const errors = groupFaults(problems).map(
    (f, i) =>
      `<div class="fault-row"><p class="error">${textForm('⚠ ' + esc(f.message))}</p>${f.nodes.length ? `<button data-fault-index="${i}">ดูจุดที่เกี่ยวข้อง (${f.nodes.length} ขั้ว)</button>` : ''}</div>`,
  );
  if (rt.faults.some((f) => f.message.startsWith('ลัดวงจร: ')))
    errors.push(
      '<p class="notice-row">ℹ ไม่มีเบรกเกอร์หรือฟิวส์หน้าจุดที่ลัด ระบบจึงหยุดจำลอง · วงจรจริงต้องมีอุปกรณ์ป้องกันที่ต้นสาย</p>',
    );
  errors.push(...notices.map((n) => `<p class="notice-row">ℹ ${esc(n.message)}</p>`));
  const events = rt.events
    .slice(-5)
    .reverse()
    .map((e) => `<p>${e.time.toFixed(2)} s &nbsp; ${esc(e.tag)} → ${e.on ? 'ON' : 'OFF'}</p>`);
  $('simLog').innerHTML =
    [...errors, ...events].join('') || '<p>พร้อมทดลอง · แตะสวิตช์เพื่อสลับสถานะ กดปุ่มค้างเพื่อให้ทำงาน</p>';
  $('simLog')
    .querySelectorAll('[data-fault-index]')
    .forEach((b) => (b.onclick = () => focusFault(Number(b.dataset.faultIndex))));
}
function advance(dt) {
  rt = runStep(doc, rt, dt);
  if (rt.faults.length) {
    running = false;
    paused = true;
  }
  renderCanvas();
  renderRuntime();
  if (!document.querySelector('.inspector input:focus')) properties();
}
function prepareSimulation() {
  placing = null;
  pending = null;
  if (!running && !paused && mode === 'pan') mode = 'select';
}
function run() {
  if (!doc.components.length) return;
  prepareSimulation();
  if (running) {
    running = false;
    paused = true;
  } else {
    if (rt.faults.length) {
      toast('กดหยุด แล้วแก้ไขวงจรก่อนเริ่มใหม่');
      return;
    }
    running = true;
    paused = false;
    advance(0);
  }
  updateMode();
  renderRuntime();
  properties();
}
function stop() {
  focusedFaultNodes.clear();
  running = false;
  paused = false;
  rt = initialRuntime();
  render();
}
setInterval(() => {
  if (running) advance(0.05 * Number($('speed').value));
}, 50);
function manual(c, pressed) {
  for (const member of buttonMembers(doc, c)) rt.manual[member.id] = pressed;
  if (rt.trips?.some((t) => t.trip === c.id)) rt.trips = rt.trips.filter((t) => t.trip !== c.id);
  advance(0);
}
// Wires joined without bends of the student's own go around the symbols. measure() reads the
// drawing once; the function it returns works out the bends of one wire.
function boxesOf(wanted) {
  const byId = new Map(doc.components.map((c) => [c.id, c]));
  return symbolBoxes(
    $('componentLayer'),
    [...$('componentLayer').querySelectorAll('[data-component]')].flatMap((g) => {
      if (!wanted(g.dataset.component)) return [];
      const type = byId.get(g.dataset.component)?.type;
      if (!type || type === 'wireJunction' || /text|arrow|^sim_junction/i.test(type)) return [];
      return [g.querySelector('.reference-geometry') || g.querySelector('.symbol')].filter(Boolean);
    }),
  );
}
function measureBends(without = new Set()) {
  const ports = portMap(),
    boxes = boxesOf((id) => !without.has(id)),
    terminals = [...ports].filter(([k]) => !without.has(k.split(':')[0])).map(([, p]) => p);
  return (w) => {
    const a = ports.get(w.from),
      b = ports.get(w.to);
    if (!a || !b) return [];
    const others = doc.wires.filter((o) => o.id !== w.id).map((o) => wireRoute(o, ports));
    return bendsAround(a, b, boxes, others, terminals);
  };
}
const sameBends = (a, b) => JSON.stringify(a) === JSON.stringify(b);
// Wires at the parts being moved whose bends were worked out here: they are worked out again.
function autoWires(ids) {
  const near = doc.wires.filter(
    (w) => ids.has(w.from.split(':')[0]) !== ids.has(w.to.split(':')[0]),
  );
  if (!near.length) return [];
  const bends = measureBends();
  return near
    .filter((w) => !w.own && (!w.points.length || sameBends(w.points, bends(w))))
    .map((w) => w.id);
}
function settleWires(ids) {
  if (!ids?.length) return;
  const bends = measureBends();
  for (const w of doc.wires) if (ids.includes(w.id)) w.points = bends(w);
}
// A part placed or moved onto a line joined without own bends: the line goes around it. Other
// lines stay as they are. The drawing must already show the part.
function makeWay(ids) {
  const parts = boxesOf((id) => ids.has(id)),
    ports = portMap(),
    under = doc.wires.filter(
      (w) =>
        !ids.has(w.from.split(':')[0]) &&
        !ids.has(w.to.split(':')[0]) &&
        crosses(wireRoute(w, ports), parts),
    );
  if (!under.length) return;
  const before = measureBends(ids),
    now = measureBends();
  for (const w of under)
    if (!w.own && (!w.points.length || sameBends(w.points, before(w)))) w.points = now(w);
}
function connect(port) {
  if (doc.sourceExample) return;
  if (!pending) {
    guidanceCollapsed = false;
    pending = { from: port, points: [], pointer: portMap().get(port) };
    updateMode();
    renderCanvas();
  } else if (port === pending.from) {
    pending = null;
    render();
  } else {
    const start = pending;
    edit(() => {
      if (
        !doc.wires.some(
          (w) =>
            (w.from === start.from && w.to === port) || (w.to === start.from && w.from === port),
        )
      ) {
        const w = {
          id: crypto.randomUUID(),
          from: start.from,
          to: port,
          points: start.points,
        };
        if (w.points.length) w.own = true;
        else w.points = measureBends()(w);
        doc.wires.push(w);
      }
      pending = null;
    });
  }
}
svg.addEventListener('pointerdown', (e) => {
  if (e.button !== 0 && e.button !== 1) return;
  flushPointerMove();
  if (pointers.size >= 2) return;
  if (
    pointers.size &&
    (pending ||
      ['move', 'wire-segment', 'wire-bend', 'wire-waypoint', 'momentary', 'marquee'].includes(
        gesture?.kind,
      ))
  )
    return;
  svg.focus({ preventScroll: true });
  dismissFloatingPanels(
    !!placing || !!e.target.closest('[data-component],[data-wire],[data-wire-handle]'),
  );
  if (e.pointerType === 'touch' || e.pointerType === 'pen') {
    touchInput = true;
    updateHitTargets();
  }
  const p = point(e);
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  svg.setPointerCapture(e.pointerId);
  if (pointers.size === 2) {
    if (gesture?.kind === 'wire-waypoint' && pending) {
      pending.points = gesture.points;
      renderCanvas();
    }
    if (gesture?.kind === 'move' && gesture.moved)
      makeWay(new Set(gesture.positions.map((q) => q.id)));
    if (['move', 'wire-segment', 'wire-bend'].includes(gesture?.kind) && gesture.moved) {
      doc = JSON.parse(gesture.start);
      renderCanvas();
    }
    if (gesture?.kind === 'momentary') {
      const c = doc.components.find((c) => c.id === gesture.id);
      if (c) manual(c, false);
    }
    const vs = [...pointers.values()];
    gesture = {
      kind: 'pinch',
      distance: Math.hypot(vs[0].x - vs[1].x, vs[0].y - vs[1].y),
      center: { x: (vs[0].x + vs[1].x) / 2, y: (vs[0].y + vs[1].y) / 2 },
    };
    return;
  }
  if (!doc.sourceExample && !running && !paused && mode === 'boxSelect') {
    gesture = { kind: 'marquee', origin: p, current: p, previous: [...selected], add: e.shiftKey };
    renderCanvas();
    return;
  }
  if (!doc.sourceExample && !running && !paused && e.target.closest('[data-group-move]')) {
    startGroupMove(p);
    return;
  }
  const handle = e.target.closest('[data-wire-handle]');
  if (handle && !doc.sourceExample && !running && !paused) {
    const target = doc.wires.find((w) => w.id === handle.dataset.routeWire);
    if (target) {
      startWireDrag(target, Number(handle.dataset.routeIndex), handle.dataset.wireHandle, p);
      return;
    }
  }
  const c = doc.components.find(
      (c) => c.id === e.target.closest('[data-component]')?.dataset.component,
    ),
    w =
      e.target.closest('[data-wire]')?.dataset.wire ||
      (!placing && (mode === 'wire' || pending)
        ? nearestWire(doc.wires, portMap(), p, view.scale)?.id
        : null),
    directPort = e.target.closest('[data-port]')?.dataset.port,
    port =
      !placing && (mode === 'wire' || pending || directPort || (touchInput && !c))
        ? nearestPort(portMap(), p, view.scale, touchInput ? 22 : 10)?.key || directPort
        : null;
  if (mode === 'pan' || e.button === 1) {
    gesture = { kind: 'pan', x: e.clientX, y: e.clientY, vx: view.x, vy: view.y };
    return;
  }
  if (running || paused) {
    if (c && interactive.has(c.type)) {
      selected = new Set([c.id]);
      if (c.type === 'twoGangSwitch') {
        const gang = e.target.closest('[data-gang]');
        if (gang)
          manual(c, Number(rt.manual[c.id] ?? c.initial ?? 0) ^ (1 << Number(gang.dataset.gang)));
      } else if (c.type === 'consumerUnit6') {
        const index = Number(e.target.closest('[data-cu-breaker]')?.dataset.cuBreaker);
        if (Number.isInteger(index) && index >= 0 && index < 7)
          manual(c, Number(rt.manual[c.id] ?? c.initial ?? 0) ^ (1 << index));
      } else if (
        catalog[c.type].reference?.info.type === 'button' ||
        ['buttonNO', 'buttonNC', 'buttonMixed', 'buttonChangeover', 'buttonCrossover'].includes(
          c.type,
        )
      ) {
        manual(c, true);
        gesture = { kind: 'momentary', id: c.id };
      } else if (catalog[c.type].positions) {
        manual(c, (Number(rt.manual[c.id] ?? c.initial ?? 0) + 1) % catalog[c.type].positions);
      } else if (catalog[c.type].reference?.info.positions) {
        const positions = catalog[c.type].reference.info.positions.split(',');
        manual(c, (Number(rt.manual[c.id] ?? c.initial ?? 0) + 1) % positions.length);
      } else manual(c, !(rt.manual[c.id] ?? c.initial ?? false));
    } else if (c) {
      selected = new Set([c.id]);
      properties();
    } else {
      selected.clear();
      properties();
    }
    return;
  }
  if (doc.sourceExample) {
    selected = c ? new Set([c.id]) : w ? new Set([w]) : new Set();
    if (!c && !w) gesture = { kind: 'pan', x: e.clientX, y: e.clientY, vx: view.x, vy: view.y };
    render();
    return;
  }
  if (placing) {
    if (tabletTouch.matches && e.pointerType === 'touch')
      gesture = { kind: 'place', x: e.clientX, y: e.clientY };
    else placeSelected(p);
    return;
  }
  // A transparent device/terminal hit area must not steal a nearby wire drag.
  if (mode === 'select' && !pending && !e.target.closest('.symbol') && !e.target.closest('.port')) {
    const near = nearestWire(
      doc.wires,
      portMap(),
      p,
      view.scale,
      e.pointerType === 'touch' || e.pointerType === 'pen' ? 12 : 8,
    );
    if (near) {
      startWireDrag(near, nearestSegment(wireRoute(near, portMap()), p), 'segment', p);
      return;
    }
  }
  if (c && selected.size > 1 && selected.has(c.id) && mode === 'select' && !pending) {
    startGroupMove(p);
    return;
  }
  if (port) {
    selected = new Set([port.split(':')[0]]);
    connect(port);
    return;
  }
  if (w && (mode === 'wire' || pending)) {
    const target = doc.wires.find((x) => x.id === w),
      start = pending;
    edit(() => {
      const key = insertWireJunction(doc, target, portMap(), p);
      if (!key) return;
      if (start && start.from !== key) {
        doc.wires.push({
          id: crypto.randomUUID(),
          from: start.from,
          to: key,
          points: start.points,
          ...(start.points.length && { own: true }),
        });
        pending = null;
      } else {
        guidanceCollapsed = false;
        pending = { from: key, points: [], pointer: portMap().get(key) };
      }
      selected = new Set([key.split(':')[0]]);
    });
    return;
  }
  if (pending) {
    if (touchInput) gesture = { kind: 'wire-waypoint', points: [...pending.points] };
    pending.points.push({ x: snap(p.x), y: snap(p.y) });
    pending.pointer = p;
    renderCanvas();
    return;
  }
  if (c && mode === 'wire') {
    selected = new Set([c.id]);
    render();
    toast('แตะวงขอบที่ขั้วอุปกรณ์เพื่อต่อสาย');
    return;
  }
  if (c) {
    if (e.shiftKey) {
      selected.has(c.id) ? selected.delete(c.id) : selected.add(c.id);
    } else if (!selected.has(c.id)) selected = new Set([c.id]);
    gesture = {
      kind: 'move',
      origin: p,
      start: snapshot(),
      positions: doc.components
        .filter((c) => selected.has(c.id))
        .map((c) => ({ id: c.id, x: c.x, y: c.y })),
      wirePositions: groupWirePositions(doc, selected),
      moved: false,
    };
    render();
  } else if (w) {
    const target = doc.wires.find((x) => x.id === w);
    startWireDrag(target, nearestSegment(wireRoute(target, portMap()), p), 'segment', p);
  } else {
    selected.clear();
    gesture = { kind: 'pan', x: e.clientX, y: e.clientY, vx: view.x, vy: view.y };
    render();
  }
});
let pendingMove = null,
  moveFrame = 0;
function processPointerMove(e) {
  const p = point(e);
  if (gesture?.kind === 'marquee') {
    gesture.current = p;
    const box = $('overlayLayer').querySelector('.marquee-box');
    if (box) {
      box.setAttribute('x', Math.min(p.x, gesture.origin.x));
      box.setAttribute('y', Math.min(p.y, gesture.origin.y));
      box.setAttribute('width', Math.abs(p.x - gesture.origin.x));
      box.setAttribute('height', Math.abs(p.y - gesture.origin.y));
    }
    return;
  }
  $('cursorLabel').textContent = `X: ${snap(p.x)}  Y: ${snap(p.y)}`;
  if (pointers.has(e.pointerId)) pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (gesture?.kind === 'pinch' && pointers.size === 2) {
    const vs = [...pointers.values()],
      distance = Math.hypot(vs[0].x - vs[1].x, vs[0].y - vs[1].y),
      center = { x: (vs[0].x + vs[1].x) / 2, y: (vs[0].y + vs[1].y) / 2 },
      box = svg.getBoundingClientRect();
    const cx = center.x - box.left,
      cy = center.y - box.top,
      px = view.x + cx / view.scale,
      py = view.y + cy / view.scale;
    view.scale = Math.max(
      0.15,
      Math.min(3, (view.scale * distance) / Math.max(1, gesture.distance)),
    );
    view.x = px - cx / view.scale;
    view.y = py - cy / view.scale;
    view.x -= (center.x - gesture.center.x) / view.scale;
    view.y -= (center.y - gesture.center.y) / view.scale;
    gesture.distance = distance;
    gesture.center = center;
    updateView();
    return;
  }
  if (gesture?.kind === 'wire-segment' || gesture?.kind === 'wire-bend') {
    const delta = { x: p.x - gesture.origin.x, y: p.y - gesture.origin.y },
      w = doc.wires.find((w) => w.id === gesture.id);
    if (!w) return;
    const movedEnough = Math.hypot(delta.x, delta.y) * view.scale >= 3,
      route = movedEnough
        ? gesture.kind === 'wire-segment'
          ? dragSegment(gesture.route, gesture.index, delta)
          : dragBend(gesture.route, gesture.index, delta)
        : gesture.route,
      changed = JSON.stringify(route) !== JSON.stringify(gesture.route);
    const newPoints = changed ? route.slice(1, -1) : gesture.originalPoints;
    if (JSON.stringify(w.points) !== JSON.stringify(newPoints)) {
      w.points = newPoints.map((q) => ({ ...q }));
      if (changed) markOwn(w);
      gesture.moved = changed;
      renderCanvas();
    }
    return;
  }
  if (gesture?.kind === 'pan') {
    view.x = gesture.vx - (e.clientX - gesture.x) / view.scale;
    view.y = gesture.vy - (e.clientY - gesture.y) / view.scale;
    updateView();
  } else if (gesture?.kind === 'move') {
    const dx = snap(p.x - gesture.origin.x),
      dy = snap(p.y - gesture.origin.y);
    if (dx === gesture.lastDx && dy === gesture.lastDy) return;
    if (!gesture.auto) {
      gesture.auto = autoWires(new Set(gesture.positions.map((q) => q.id)));
      for (const w of doc.wires) if (gesture.auto.includes(w.id)) w.points = [];
    }
    gesture.lastDx = dx;
    gesture.lastDy = dy;
    gesture.moved = !!(dx || dy);
    for (const pos of gesture.positions) {
      const c = doc.components.find((c) => c.id === pos.id);
      c.x = pos.x + dx;
      c.y = pos.y + dy;
    }
    if (gesture.wirePositions) translateGroupWires(doc, gesture.wirePositions, dx, dy);
    renderCanvas();
  } else if (pending) {
    const x = snap(p.x),
      y = snap(p.y);
    if (pending.pointer?.x === x && pending.pointer?.y === y) return;
    pending.pointer = { x, y };
    const preview = $('overlayLayer').querySelector('.wire.pending .wire-path');
    if (preview)
      preview.setAttribute(
        'd',
        pathFor(
          { ...pending, to: 'pointer' },
          new Map([...portMap(), ['pointer', pending.pointer]]),
        ),
      );
  }
}
function flushPointerMove() {
  if (moveFrame) cancelAnimationFrame(moveFrame);
  moveFrame = 0;
  const e = pendingMove;
  pendingMove = null;
  if (e) processPointerMove(e);
}
svg.addEventListener('pointermove', (e) => {
  if ((pointers.size || e.pointerType === 'touch') && !pointers.has(e.pointerId)) return;
  if (pointers.has(e.pointerId)) pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  pendingMove = e;
  if (!moveFrame) moveFrame = requestAnimationFrame(flushPointerMove);
});
function pointerEnd(e) {
  if (!pointers.has(e.pointerId)) return;
  flushPointerMove();
  pointers.delete(e.pointerId);
  if (gesture?.kind === 'place') {
    const start = gesture;
    gesture = null;
    if (
      placing &&
      e.type === 'pointerup' &&
      Math.hypot(e.clientX - start.x, e.clientY - start.y) < 12
    )
      placeSelected(point(e));
    return;
  }
  if (gesture?.kind === 'marquee') {
    const g = gesture;
    gesture = null;
    if (e.type === 'pointerup') {
      selected = new Set([
        ...(g.add ? g.previous : []),
        ...enclosedComponents(doc, g.origin, g.current),
      ]);
      mode = 'select';
    }
    render();
    return;
  }
  if (gesture?.kind === 'momentary') {
    const c = doc.components.find((c) => c.id === gesture.id);
    if (c) manual(c, false);
  }
  if (gesture?.kind === 'move' && gesture.auto?.length) {
    settleWires(gesture.auto);
    if (!gesture.moved) renderCanvas();
  }
  if (gesture?.kind === 'move' && gesture.moved)
    makeWay(new Set(gesture.positions.map((q) => q.id)));
  if (['move', 'wire-segment', 'wire-bend'].includes(gesture?.kind) && gesture.moved) {
    history.push(gesture.start);
    future = [];
    persist();
    render();
  }
  if (gesture?.kind === 'pinch' && pointers.size === 1) {
    const p = [...pointers.values()][0];
    gesture = { kind: 'pan', x: p.x, y: p.y, vx: view.x, vy: view.y };
  } else gesture = null;
}
svg.addEventListener('pointerup', pointerEnd);
svg.addEventListener('pointercancel', pointerEnd);
svg.addEventListener('lostpointercapture', pointerEnd);
window.addEventListener('blur', suspendInteractions);
function suspendInteractions() {
  flushPointerMove();
  for (const pointerId of [...pointers.keys()]) pointerEnd({ pointerId });
  gesture = null;
  pointers.clear();
  flushPersistence();
}

svg.addEventListener('dblclick', (e) => {
  if (doc.sourceExample || running || paused) return;
  const id = e.target.closest('[data-wire]')?.dataset.wire,
    w = doc.wires.find((w) => w.id === id);
  if (w) {
    e.preventDefault();
    addWireBend(w, nearestSegment(wireRoute(w, portMap()), point(e)));
  }
});
svg.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault();
    const r = svg.getBoundingClientRect();
    zoom(Math.exp(-e.deltaY * 0.001), e.clientX - r.left, e.clientY - r.top);
  },
  { passive: false },
);
svg.addEventListener('dragover', (e) => e.preventDefault());
svg.addEventListener('drop', (e) => {
  e.preventDefault();
  const type = e.dataTransfer.getData('text/relaylab');
  if (!catalog[type]) return;
  const p = point(e);
  edit(() => {
    const c = placeDevice(doc, type, snap(p.x), snap(p.y));
    selected = new Set([c.id]);
    renderCanvas();
    makeWay(selected);
  });
  placing = null;
  library();
  updateMode();
});
function download(blob, name) {
  const url = URL.createObjectURL(blob),
    a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}
const safeName = () => doc.name.replace(/[\\/:*?"<>|]/g, '_').slice(0, 90) || 'circuit';
function blockExampleExport() {
  if (!doc.sourceExample) return false;
  toast('วงจรตัวอย่างใช้สำหรับฝึก · กด “New circuit” เพื่อสร้างวงจรส่งงาน');
  return true;
}
function saveFile() {
  if (blockExampleExport()) return;
  persist();
  download(
    new Blob([JSON.stringify(doc, null, 2)], { type: 'application/json' }),
    (doc.sourceExample && !safeName().startsWith('วงจรตัวอย่าง') ? 'วงจรตัวอย่าง - ' : '') +
      safeName() +
      '.relaylab',
  );
  toast('ดาวน์โหลดโครงการแล้ว · เปิดไฟล์นี้ต่อได้ทุกเครื่อง');
}
function exportSVG(opts = {}) {
  let b = bounds();
  if (opts.tight) {
    try {
      const boxes = ['componentLayer', 'wireLayer']
        .map((id) => $(id).getBBox())
        .filter((r) => r.width || r.height);
      if (boxes.length) {
        const x0 = Math.min(...boxes.map((r) => r.x)),
          y0 = Math.min(...boxes.map((r) => r.y)),
          x1 = Math.max(...boxes.map((r) => r.x + r.width)),
          y1 = Math.max(...boxes.map((r) => r.y + r.height));
        b = { x: x0 - 24, y: y0 - 24, w: x1 - x0 + 48, h: y1 - y0 + 48 };
      }
    } catch {}
  }
  const block =
    opts.who &&
    titleBlock(b, {
      title: shownName(doc.name),
      subject: subject.title,
      who: opts.who,
      code: doc.code,
    });
  if (block) b = block.box;
  const clone = svg.cloneNode(true);
  if (opts.tight) clone.querySelector('#exampleMark')?.remove();
  clone.setAttribute('viewBox', `${b.x} ${b.y} ${b.w} ${b.h}`);
  clone.setAttribute('width', b.w);
  clone.setAttribute('height', b.h);
  clone.setAttribute('font-family', 'Inter, IBM Plex Sans Thai, sans-serif');
  clone.querySelector('#gridBg')?.remove();
  clone.querySelector('#overlayLayer')?.remove();
  const exportPlan = crossingPlan(doc.wires, portMap(), 1);
  for (const group of clone.querySelectorAll('#wireLayer [data-wire]'))
    group
      .querySelectorAll('.wire-path,.pe-stripe')
      .forEach((p) => p.setAttribute('d', exportPlan.paths.get(group.dataset.wire)));
  clone.querySelector('#wireBridgeLayer').innerHTML = doc.wires
    .map(
      (w) =>
        `<g class="${wireClass(w)}">${exportPlan.bridges
          .get(w.id)
          .map(
            (p) =>
              `<path class="bridge-clearance" d="${bridgeArc(p)}" stroke-width="6"/>${conductorPath(bridgeArc(p))}`,
          )
          .join('')}</g>`,
    )
    .join('');
  for (const dot of clone.querySelectorAll('.terminal-junction,.wire-junction .symbol>circle')) {
    dot.removeAttribute('style');
    dot.setAttribute('r', String(JUNCTION_R));
  }
  clone
    .querySelectorAll('.port,.port-hit,.selection-box,.hit-area,.wire-hit')
    .forEach((n) => n.remove());
  const bg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  bg.setAttribute('x', b.x);
  bg.setAttribute('y', b.y);
  bg.setAttribute('width', b.w);
  bg.setAttribute('height', b.h);
  bg.setAttribute('fill', 'white');
  if (block) clone.insertAdjacentHTML('beforeend', block.svg);
  clone.prepend(bg);
  const style = document.createElementNS('http://www.w3.org/2000/svg', 'style');
  style.textContent =
    '.symbol{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;color:#365849}.symbol text{stroke:none;fill:currentColor}.symbol-letter{text-anchor:middle;font:13px Inter,sans-serif}.component-tag{font:600 13px Inter,sans-serif}.tiny{font:10px Inter,sans-serif}.wire-path{stroke:#67867a;stroke-width:1.8;fill:none}.native-terminal-label{font:7px Inter,sans-serif}.native-symbol .component-tag{font-size:11px}.annotation{font-family:Inter,sans-serif;stroke:none}.energized{color:#0ba67e}.bridge-clearance{fill:none;stroke:white;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke}.wire-path{vector-effect:non-scaling-stroke}.terminal-junction,.wire-junction .symbol>circle{fill:#4f6f63;stroke:none}';
  style.textContent +=
    '.wire-path,.bridge-clearance,.terminal-junction,.wire-junction .symbol>circle{vector-effect:none}.wire.live .wire-path{stroke:#09846b}.wire.fault .wire-path{stroke:#d95353}';
  style.textContent += conductorCSS + '.pe-stripe{vector-effect:none}';
  clone.prepend(style);
  return new XMLSerializer().serializeToString(clone);
}
// The name line belongs to one print from the Export window. It goes when the sheet changes and
// before a print started from the browser's own menu.
let printing = false;
const dropPrintName = () => document.querySelector('.print-name')?.remove();
window.addEventListener('beforeprint', () => {
  if (!printing) dropPrintName();
});
function showExport() {
  if (blockExampleExport()) return;
  modal(
    'นำวงจรไปใช้ต่อ',
    `<div class="export-options"><button id="svgExport">SVG <small>ภาพเวกเตอร์ คมชัดทุกขนาด</small></button><button id="pngExport">PNG <small>ภาพความละเอียด 2×</small></button><button id="printExport">พิมพ์ / PDF <small>เลือกบันทึกเป็น PDF ในหน้าพิมพ์</small></button><button id="jsonExport">ไฟล์โครงการ <small>แก้ไขต่อบนเครื่องอื่น</small></button></div><p class="modal-note">ส่งออกฟรีทุกแบบ · ไฟล์โครงการใช้รูปแบบ RelayLab</p>`,
    'EXPORT YOUR CIRCUIT',
  );
  $('svgExport').onclick = async () => {
    persist();
    const who = await askStudent();
    if (who)
      download(
        new Blob([exportSVG({ who })], { type: 'image/svg+xml' }),
        handInName(doc.name, who, '.svg'),
      );
  };
  $('jsonExport').onclick = saveFile;
  $('printExport').onclick = async () => {
    persist();
    const who = await askStudent();
    if (!who) return;
    let line = document.querySelector('.print-name');
    if (!line) {
      line = document.createElement('div');
      line.className = 'print-name';
      document.body.append(line);
    }
    line.textContent = [
      shownName(doc.name),
      nameLine(who),
      dateText(new Date()),
      codeText(doc.code),
    ]
      .filter(Boolean)
      .join(' · ');
    $('modal').close();
    fit();
    setTimeout(() => {
      printing = true;
      window.print();
      printing = false;
    }, 100);
  };
  $('pngExport').onclick = savePNG;
}

let pngBusy = false,
  pngPreviewURL = null;
async function savePNG() {
  if (blockExampleExport()) return;
  if (pngBusy) return;
  suspendInteractions();
  if (!doc.components.length) {
    toast('เพิ่มอุปกรณ์ก่อนบันทึกรูป');
    return;
  }
  pngBusy = true;
  persist();
  const who = await askStudent();
  if (!who) {
    pngBusy = false;
    return;
  }
  const name = handInName(doc.name, who, '.png');
  toast('กำลังเตรียมรูป PNG…');
  let sourceURL;
  try {
    const source = exportSVG({ who }),
      [, , w, h] = source
        .match(/viewBox="([^"]+)"/)[1]
        .split(' ')
        .map(Number),
      b = { w, h };
    sourceURL = URL.createObjectURL(new Blob([source], { type: 'image/svg+xml' }));
    const img = new Image();
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
      img.src = sourceURL;
    });
    // Bound pixel area as well as side length to avoid exhausting tablet canvas memory.
    const scale = Math.min(2, 4096 / Math.max(b.w, b.h), Math.sqrt(4000000 / (b.w * b.h))),
      canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.ceil(b.w * scale));
    canvas.height = Math.max(1, Math.ceil(b.h * scale));
    const context = canvas.getContext('2d');
    if (!context) throw Error('canvas unavailable');
    context.drawImage(img, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    canvas.width = canvas.height = 1;
    if (!blob) throw Error('PNG unavailable');
    if (pngPreviewURL) URL.revokeObjectURL(pngPreviewURL);
    pngPreviewURL = URL.createObjectURL(blob);
    modal(
      'บันทึกรูปวงจร PNG',
      `<img class="png-preview" src="${pngPreviewURL}" alt="ภาพวงจรที่จะบันทึก"><div class="modal-actions"><a class="png-download" href="${pngPreviewURL}" download="${esc(name)}">↓ ดาวน์โหลด PNG</a><button id="sharePNG" hidden>แชร์ / บันทึกรูป</button></div><p class="modal-note">หากยังไม่เริ่มดาวน์โหลด ให้แตะ “ดาวน์โหลด PNG” อีกครั้ง<br>บน iPad ไฟล์ดาวน์โหลดอยู่ในแอปไฟล์ (Files) หากต้องการเก็บในรูปภาพ ให้ใช้ “แชร์ / บันทึกรูป” แล้วเลือกบันทึกรูปภาพเมื่อเครื่องรองรับ<br>ภาพใช้ส่งงานหรือดูวงจร หากต้องการแก้ไขต่อ ให้เก็บไฟล์ .relaylab ด้วย</p>`,
    );
    const file = new File([blob], name, { type: 'image/png' });
    if (navigator.canShare?.({ files: [file] })) {
      $('sharePNG').hidden = false;
      $('sharePNG').onclick = async () => {
        try {
          await navigator.share({ files: [file], title: 'วงจร RelayLab' });
        } catch (err) {
          if (err.name !== 'AbortError') toast('แชร์ไม่ได้ กรุณาใช้ดาวน์โหลด PNG');
        }
      };
    }
    download(blob, name);
  } catch {
    toast('สร้างรูปไม่สำเร็จ กรุณาลองอีกครั้ง หรือส่งออก SVG');
  } finally {
    if (sourceURL) URL.revokeObjectURL(sourceURL);
    pngBusy = false;
  }
}
$('modal').addEventListener('close', () => {
  if (pngPreviewURL) {
    URL.revokeObjectURL(pngPreviewURL);
    pngPreviewURL = null;
  }
});

function undo() {
  if (doc.sourceExample || running || paused || !history.length) return;
  future.push(snapshot());
  doc = JSON.parse(history.pop());
  selected.clear();
  pending = null;
  persist();
  render();
}
function redo() {
  if (doc.sourceExample || running || paused || !future.length) return;
  history.push(snapshot());
  doc = JSON.parse(future.pop());
  selected.clear();
  persist();
  render();
}
$('fileInput').onchange = async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    if (file.size > 10 * 1024 * 1024) throw Error('ไฟล์ต้องมีขนาดไม่เกิน 10 MB');
    const d = validateDocument(readCircuit(await file.text(), 'Electrical / Motor Control'));
    confirmReplace(() => d);
  } catch (err) {
    toast(err.message || 'เปิดไฟล์ไม่สำเร็จ');
  }
  e.target.value = '';
};
$('projectName').onchange = (e) => edit(() => (doc.name = e.target.value.trim() || 'New circuit'));
$('search').oninput = library;
$('examplesBtn').onclick = showExamples;
// The home page links to <page>#examples to open this list straight away.
if (location.hash === '#examples') setTimeout(() => $('examplesBtn').click(), 0);
$('helpBtn').onclick = help;
$('quickHelp').onclick = help;
$('closeModal').onclick = () => $('modal').close();
$('modal').addEventListener('click', (e) => {
  if (e.target === $('modal')) {
    const r = $('modal').getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      $('modal').close();
  }
});
$('simOptionsBtn').onclick = () => {
  modal(
    'ตัวเลือกจำลอง',
    '<div class="sim-options"><label for="speedChoice">ความเร็วการจำลอง</label><select id="speedChoice"></select><button id="stepChoice">เดินเวลา 0.1 วินาที</button></div>',
  );
  const choice = $('speedChoice');
  choice.replaceChildren(...Array.from($('speed').options, (o) => o.cloneNode(true)));
  choice.value = $('speed').value;
  choice.onchange = () => {
    $('speed').value = choice.value;
  };
  $('stepChoice').disabled = $('stepBtn').disabled;
  $('stepChoice').onclick = () => {
    $('modal').close();
    $('stepBtn').click();
  };
};
const projectMenu = $('moreMenu');
const projectCommands = projectMenu.querySelector('.more-menu-items');
const usesTopLayer = typeof projectCommands.showPopover === 'function';
if (usesTopLayer) projectCommands.setAttribute('popover', 'manual');

function positionProjectCommands() {
  const anchor = projectMenu.querySelector('summary').getBoundingClientRect();
  projectMenu.style.setProperty('--menu-left', anchor.left + 'px');
  projectMenu.style.setProperty('--menu-top', anchor.bottom + 'px');
}

projectMenu.addEventListener('toggle', () => {
  if (projectMenu.open) {
    positionProjectCommands();
    if (usesTopLayer) projectCommands.showPopover();
    window.addEventListener('resize', positionProjectCommands);
    projectMenu.parentElement.addEventListener('scroll', positionProjectCommands);
  } else {
    if (usesTopLayer) projectCommands.hidePopover();
    window.removeEventListener('resize', positionProjectCommands);
    projectMenu.parentElement.removeEventListener('scroll', positionProjectCommands);
  }
});
$('firstComponent').onclick = () => {
  togglePanel('library', true);
  const firstCard = $('componentList').querySelector('button');
  (firstCard || $('search')).focus({ preventScroll: true });
};
$('firstExample').onclick = showExamples;
$('newBtn').onclick = () => confirmReplace(blank);
$('mineBtn').onclick = openMine;
$('startOwn').onclick = () => $('newBtn').click();
$('openBtn').onclick = () => $('fileInput').click();
$('exportBtn').onclick = showExport;
$('pngSaveBtn').onclick = savePNG;
$('undoBtn').onclick = undo;
$('redoBtn').onclick = redo;
for (const m of ['select', 'wire', 'pan', 'boxSelect'])
  $(m + 'Btn').onclick = () => {
    mode = m;
    placing = null;
    pending = null;
    guidanceCollapsed = true;
    library();
    render();
  };
$('rotateBtn').onclick = actions.rotate;
$('duplicateBtn').onclick = duplicate;
$('deleteBtn').onclick = remove;
$('runBtn').onclick = run;
$('resetBtn').onclick = stop;
$('stepBtn').onclick = () => {
  prepareSimulation();
  running = false;
  paused = true;
  updateMode();
  advance(0.1);
};
$('zoomIn').onclick = () => zoom(1.2);
$('zoomOut').onclick = () => zoom(1 / 1.2);
$('zoomLabel').onclick = () => zoom(1 / view.scale);
$('fitBtn').onclick = fit;
const soundIcon = () => {
  $('soundBtn').classList.toggle('active', sound.enabled);
  $('soundBtn')
    .querySelector('use')
    .setAttribute('href', sound.enabled ? '#ui-sound-on' : '#ui-sound-off');
  const t = sound.enabled ? 'ปิดเสียง' : 'เปิดเสียงตอนจำลอง';
  $('soundBtn').title = t;
  $('soundBtn').setAttribute('aria-label', t);
};
soundIcon();
$('soundBtn').onclick = () => {
  sound.setEnabled(!sound.enabled);
  soundIcon();
  if (sound.enabled) sound.click(0.8);
  toast(sound.enabled ? 'เปิดเสียงแล้ว · ถ้าไม่ได้ยิน ให้ตรวจว่าเครื่องไม่ได้ปิดเสียงอยู่' : 'ปิดเสียงแล้ว');
};
$('gridBtn').onclick = () => {
  gridOn = !gridOn;
  $('gridBg').setAttribute('fill', gridOn ? 'url(#grid)' : '#f8faf9');
  $('gridBg').classList.toggle('grid-off', !gridOn);
  $('gridBtn').classList.toggle('active', gridOn);
};
$('libraryToggle').onclick = () => togglePanel('library');
$('collapseLibrary').onclick = () => togglePanel('library', false);
$('pinLibrary').onclick = () => togglePin('library');
$('pinInspector').onclick = () => togglePin('inspector');
let resizeFrame = 0;
window.addEventListener('resize', () => {
  syncPanels();
  if (resizeFrame) cancelAnimationFrame(resizeFrame);
  resizeFrame = requestAnimationFrame(() => {
    resizeFrame = 0;
    updateView();
  });
});
$('inspectorToggle').onclick = () => togglePanel('inspector');
$('collapseInspector').onclick = () => togglePanel('inspector', false);
$('focusToggle').onclick = () => {
  focusMode = !focusMode;
  if (focusMode) {
    focusPanels = { ...panels };
    panels = { library: false, inspector: false };
  } else if (focusPanels) panels = { ...focusPanels };
  syncPanels();
};
$('cancelWire').onclick = () => {
  pending = null;
  guidanceCollapsed = true;
  render();
};
$('connectionToggle').onclick = () => {
  guidanceCollapsed = !guidanceCollapsed;
  updateMode();
};
$('cancelPlacing').onclick = () => {
  placing = null;
  library();
  updateMode();
};
document.addEventListener('keydown', (e) => {
  if (
    /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) ||
    $('modal').open ||
    $('equipmentDialog').open
  )
    return;
  const key = e.key.toLowerCase(),
    ctrl = e.ctrlKey || e.metaKey;
  if (ctrl && ['s', 'z', 'y', 'd', 'a'].includes(key)) {
    e.preventDefault();
    if (key === 's') showExport();
    if (key === 'z') e.shiftKey ? redo() : undo();
    if (key === 'y') redo();
    if (key === 'd') duplicate();
    if (key === 'a') {
      selected = new Set(doc.components.map((c) => c.id));
      render();
    }
    return;
  }
  if (key === 'escape') {
    pending = null;
    placing = null;
    selected.clear();
    library();
    render();
  }
  if (key === 'delete' || key === 'backspace') {
    e.preventDefault();
    if (selected.size) remove();
  }
  if (key === 'r' && selected.size) actions.rotate();
  if (['v', 'w', 'h'].includes(key)) {
    if (doc.sourceExample && key === 'w') return;
    mode = { v: 'select', w: 'wire', h: 'pan' }[key];
    placing = null;
    pending = null;
    render();
  }
  if (key === 'f') fit();
  if (key === ' ' && !e.target.closest('button,summary,a')) {
    e.preventDefault();
    run();
  }
  if (key === '/') {
    e.preventDefault();
    togglePanel('library', true);
    $('search').focus();
  }
});
new ResizeObserver(updateView).observe(wrap);
syncPanels();
library();
render();
requestAnimationFrame(fit);

$('logToggle').onclick = () => {
  logExpanded = !logExpanded;
  renderRuntime();
};
for (const button of document.querySelectorAll('[data-action]'))
  button.onclick = () => {
    $('moreMenu').open = false;
    $(button.dataset.action).click();
  };
document.addEventListener('pointerdown', (e) => {
  if (!$('moreMenu').contains(e.target)) $('moreMenu').open = false;
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    $('moreMenu').open = false;
    if (focusMode) {
      focusMode = false;
      panels = { ...focusPanels };
      syncPanels();
    }
  }
});

document.fonts?.ready.then(() => {
  keepNamesClearOfSymbols();
  updateSelectionBounds();
});
