import {
  TYPES,
  key,
  portPoint,
  initialState,
  solve,
  step,
  validateDoc,
  defaultsFor,
  backupUnreadable,
  emptyDoc,
  example,
} from './pneumatic-model.js?v=d60f839e';
import { symbol, defs, esc } from './pneumatic-symbols.js?v=e9696e75';
const $ = (id) => document.getElementById(id),
  svg = $('canvas'),
  STORE = 'relaylab-pneumatic-v1',
  colors = { supply: '#007fb6', vent: '#c27b20', trapped: '#8c6bb1', leak: '#d54444' };
let doc = emptyDoc(),
  locked = false,
  sim,
  running = false,
  net,
  mode = 'select',
  placing = null,
  pending = null,
  selection = null,
  gesture = null,
  history = [],
  future = [],
  counter = 1,
  view = { x: 0, y: 0, scale: 1 },
  last = 0,
  lastPaint = 0,
  autosaveBlocked = false;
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
  $('autosave').textContent = 'เบราว์เซอร์นี้ไม่อนุญาตให้บันทึกอัตโนมัติ กรุณาส่งออกไฟล์เก็บไว้';
} else
  try {
    const saved = storage.getItem(STORE);
    if (saved) doc = validateDoc(JSON.parse(saved));
  } catch {
    // Keep the unreadable draft; if it can't be copied aside, never autosave over it.
    autosaveBlocked = !backupUnreadable(storage, STORE);
    $('autosave').textContent = autosaveBlocked
      ? 'อ่านงานที่บันทึกไว้ไม่ได้ และสำรองไม่ได้ · ปิดบันทึกอัตโนมัติเพื่อไม่ให้งานเดิมหาย กรุณาส่งออกไฟล์เก็บไว้'
      : 'อ่านงานที่บันทึกไว้ไม่ได้ สามารถเปิดไฟล์สำรองได้';
  }
sim = initialState(doc);
net = solve(doc, sim);
const uid = (p) => {
  let id;
  do {
    id = p + counter++;
  } while (doc.components.some((c) => c.id === id) || doc.wires.some((w) => w.id === id));
  return id;
};
const status = (t) => ($('status').textContent = t);
function save() {
  if (locked || autosaveBlocked) return;
  try {
    storage.setItem(STORE, JSON.stringify(doc));
    $('autosave').textContent = 'บันทึกงานของฉันในเบราว์เซอร์แล้ว';
  } catch {
    $('autosave').textContent = 'บันทึกอัตโนมัติไม่ได้ กรุณาส่งออกไฟล์เก็บไว้';
  }
}
function snapshot() {
  history.push(JSON.stringify(doc));
  if (history.length > 60) history.shift();
  future = [];
}
function changed() {
  sim = initialState(doc);
  net = solve(doc, sim);
  save();
  controls();
  render();
}
function editable() {
  if (locked) {
    status('วงจรตัวอย่างอ่านอย่างเดียว · เลือก “งานของฉัน” หรือ “ใหม่” เพื่อออกแบบ');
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
  $('run').textContent = '▶ เริ่มจำลอง';
}
function setMode(m) {
  mode = m;
  placing = null;
  pending = null;
  for (const id of ['select', 'wire', 'pan']) $(id).classList.toggle('chosen', id === m);
  status(
    m === 'wire'
      ? 'แตะพอร์ตต้นทาง แล้วแตะพอร์ตปลายทาง · Esc ยกเลิก'
      : m === 'pan'
        ? 'ลากพื้นที่เพื่อเลื่อนวงจร'
        : 'ลากอุปกรณ์เพื่อย้าย · แตะพอร์ตเพื่อต่อท่อ',
  );
  render();
}
function controls() {
  $('title').value = doc.title;
  $('title').disabled = locked || running;
  $('badge').textContent = locked ? 'ตัวอย่าง · อ่านอย่างเดียว' : 'งานของฉัน';
  for (const id of ['undo', 'redo', 'delete', 'wire']) $(id).disabled = locked || running;
  $('undo').disabled = locked || running || !history.length;
  $('redo').disabled = locked || running || !future.length;
  $('export').disabled = locked;
  document.querySelectorAll('[data-add]').forEach((b) => (b.disabled = locked || running));
  $('controls').innerHTML =
    doc.components
      .filter((c) => ['source', 'valve32', 'valve52'].includes(c.type))
      .map(
        (c) =>
          `<button data-control="${c.id}" ${running ? '' : 'disabled'}>${c.type === 'source' ? '● เปิด/ปิดลม' : 'กดค้าง'} · ${esc(TYPES[c.type].short + c.id.slice(1))}</button>`,
      )
      .join('') || '<p class="sub">เพิ่มแหล่งจ่ายลมและวาล์ว หรือเปิดวงจรตัวอย่าง</p>';
}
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
function wirePath(w) {
  const a = doc.components.find((c) => c.id === w.a[0]),
    b = doc.components.find((c) => c.id === w.b[0]),
    p = portPoint(a, w.a[1]),
    q = portPoint(b, w.b[1]);
  return `M${p.x} ${p.y}V${(p.y + q.y) / 2}H${q.x}V${q.y}`;
}
function drawing(exporting = false) {
  const wires = doc.wires
    .map((w) => {
      const color = running || sim.time ? colors[net.wireStates[w.id]] : '#738f9b',
        d = wirePath(w);
      return `<g data-wire="${w.id}">${exporting ? '' : `<path d="${d}" fill="none" stroke="transparent" stroke-width="${16 / view.scale}"/>`}<path d="${d}" fill="none" stroke="${selection === w.id && !exporting ? '#0a9a81' : color}" stroke-width="${selection === w.id && !exporting ? 4 : 2.5}" ${net.wireStates[w.id] === 'vent' && (running || sim.time) ? 'stroke-dasharray="6 4"' : ''}/></g>`;
    })
    .join('');
  const parts = doc.components
    .map(
      (c) =>
        `<g data-part="${c.id}" class="part" transform="translate(${c.x} ${c.y})">${selection === c.id && !exporting ? '<rect x="-130" y="-72" width="310" height="142" rx="7" fill="none" stroke="#10a488" stroke-dasharray="5 4" pointer-events="none"/>' : ''}<text x="0" y="-64" text-anchor="middle" font-family="Tahoma,sans-serif" font-size="12" fill="#4a6b76">${esc(TYPES[c.type].short + c.id.slice(1))}</text>${symbol(c, sim)}</g>`,
    )
    .join('');
  let selected = '';
  if (pending && !exporting) {
    const c = doc.components.find((c) => c.id === pending[0]);
    if (c) {
      const p = portPoint(c, pending[1]);
      selected = `<circle cx="${p.x}" cy="${p.y}" r="11" fill="none" stroke="#0a9a81" stroke-width="3"/>`;
    }
  }
  return defs + wires + parts + selected;
}
function render() {
  const { w, h } = size();
  svg.setAttribute('viewBox', `${view.x} ${view.y} ${w / view.scale} ${h / view.scale}`);
  $('scene').innerHTML =
    `<rect x="${view.x}" y="${view.y}" width="${w / view.scale}" height="${h / view.scale}" fill="url(#dots)"/>` +
    drawing();
  $('zoom').textContent = Math.round(view.scale * 100) + '%';
  $('readings').innerHTML =
    (running || sim.time ? `<p class="sub">เวลาสาธิต ${sim.time.toFixed(1)} s</p>` : '') +
    doc.components
      .filter((c) => ['single', 'double'].includes(c.type))
      .map(
        (c) =>
          `<div class="reading"><b>${esc(TYPES[c.type].short + c.id.slice(1))} · ${c.type === 'single' ? 'ทางเดียว' : 'สองทาง'}</b><br><strong>${Math.round((sim.position[c.id] || 0) * 100)}%</strong> ระยะยืด<progress max="1" value="${sim.position[c.id] || 0}"></progress><span>${TYPES[c.type].ports.map((p, i) => p[2] + ': ' + { supply: 'มีแรงดัน', vent: 'ระบาย', trapped: 'กักลม', leak: 'ลมรั่ว' }[net.ports[key(c.id, i)]]).join(' · ')}</span></div>`,
      )
      .join('') +
    (running && net.warnings.length
      ? `<p class="warning">${esc(net.warnings.join(' · '))}</p>`
      : '');
}
function bounds() {
  if (!doc.components.length) return { x: 0, y: 0, w: 900, h: 600 };
  const xs = doc.components.map((c) => c.x),
    ys = doc.components.map((c) => c.y);
  const x = Math.min(...xs) - 155,
    y = Math.min(...ys) - 100;
  return { x, y, w: Math.max(...xs) + 210 - x, h: Math.max(...ys) + 110 - y };
}
function fit() {
  const b = bounds(),
    s = size();
  view.scale = Math.min(1.3, Math.max(0.15, Math.min(s.w / b.w, s.h / b.h) * 0.88));
  view.x = b.x + b.w / 2 - s.w / view.scale / 2;
  view.y = b.y + b.h / 2 - s.h / view.scale / 2;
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
function load(d, isExample = false) {
  stop();
  doc = d;
  locked = isExample;
  history = [];
  future = [];
  selection = null;
  pending = null;
  placing = null;
  sim = initialState(doc);
  net = solve(doc, sim);
  controls();
  fit();
  if (!locked) save();
  status(
    locked
      ? 'ตัวอย่างอ่านอย่างเดียว · เริ่มจำลอง แล้วกดปุ่มวาล์วค้างเพื่อทดลอง'
      : 'เลือกอุปกรณ์เพื่อวาง หรือแตะพอร์ตเพื่อต่อท่อ',
  );
}
function release() {
  sim.active = {};
  document.querySelectorAll('[data-control]').forEach((b) => b.classList.remove('held'));
  net = solve(doc, sim);
}
function actuate(id) {
  if (!running) return;
  const c = doc.components.find((c) => c.id === id);
  if (!c) return;
  if (c.type === 'source') sim.off[id] = !sim.off[id];
  else sim.active[id] = true;
  document.querySelector(`[data-control="${id}"]`)?.classList.add('held');
  net = solve(doc, sim);
  render();
}
function connect(p) {
  if (!pending) {
    pending = p;
    status('เลือกพอร์ตปลายทาง · Esc ยกเลิก');
    render();
    return;
  }
  if (key(...p) === key(...pending)) {
    pending = null;
    render();
    return;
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
    render();
    return;
  }
  snapshot();
  doc.wires.push({ id: uid('w'), a: pending, b: p });
  pending = null;
  changed();
  status('ต่อท่อแล้ว · แตะพอร์ตเพื่อเริ่มท่อถัดไป');
}
svg.addEventListener('pointerdown', (e) => {
  if (e.button !== 0 || e.isPrimary === false || (gesture && gesture.id !== e.pointerId)) return;
  e.preventDefault();
  svg.focus();
  const p = point(e),
    port = e.target.closest('[data-port]'),
    part = e.target.closest('[data-part]'),
    wire = e.target.closest('[data-wire]');
  if (running) {
    if (part) {
      actuate(part.dataset.part);
      svg.setPointerCapture(e.pointerId);
      gesture = { type: 'hold', id: e.pointerId };
    }
    return;
  }
  if (placing && editable()) {
    snapshot();
    doc.components.push({
      id: uid('c'),
      type: placing,
      x: Math.round(p.x / 20) * 20,
      y: Math.round(p.y / 20) * 20,
      ...defaultsFor(placing),
    });
    placing = null;
    changed();
    status('วางอุปกรณ์แล้ว · แตะวงกลมพอร์ตเพื่อต่อท่อ');
    return;
  }
  if (mode !== 'pan' && port && editable()) {
    const [id, n] = port.dataset.port.split(':');
    connect([id, +n]);
    return;
  }
  if (mode !== 'pan' && part && editable() && !pending) {
    selection = part.dataset.part;
    const c = doc.components.find((c) => c.id === selection);
    gesture = { type: 'part', id: e.pointerId, c, px: p.x, py: p.y, x: c.x, y: c.y, moved: false };
    svg.setPointerCapture(e.pointerId);
    render();
    return;
  }
  if (mode !== 'pan' && wire) {
    selection = wire.dataset.wire;
    status('เลือกท่อแล้ว · กดลบเพื่อตัดท่อ');
    render();
    return;
  }
  selection = null;
  gesture = { type: 'pan', id: e.pointerId, x: e.clientX, y: e.clientY, vx: view.x, vy: view.y };
  svg.setPointerCapture(e.pointerId);
  render();
});
svg.addEventListener('pointermove', (e) => {
  if (!gesture || gesture.id !== e.pointerId) return;
  if (gesture.type === 'pan') {
    view.x = gesture.vx - (e.clientX - gesture.x) / view.scale;
    view.y = gesture.vy - (e.clientY - gesture.y) / view.scale;
    render();
  } else if (gesture.type === 'part') {
    const p = point(e),
      dx = p.x - gesture.px,
      dy = p.y - gesture.py;
    if (!gesture.moved && Math.hypot(dx, dy) > 4 / view.scale) {
      snapshot();
      gesture.moved = true;
    }
    if (gesture.moved) {
      gesture.c.x = Math.round((gesture.x + dx) / 20) * 20;
      gesture.c.y = Math.round((gesture.y + dy) / 20) * 20;
      render();
    }
  }
});
function endGesture() {
  if (gesture?.type === 'part' && gesture.moved) changed();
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
$('catalog').innerHTML = Object.entries(TYPES)
  .map(
    ([type, t]) =>
      `<button data-add="${type}" title="${esc(t.hint)}"><svg viewBox="-145 -75 345 150" aria-hidden="true">${defs}${symbol({ type, id: 'preview' }, {}, true)}</svg><span>${t.name}</span></button>`,
  )
  .join('');
$('catalog').addEventListener('click', (e) => {
  const b = e.target.closest('[data-add]');
  if (!b || !editable()) return;
  setMode('select');
  placing = b.dataset.add;
  status('แตะพื้นที่เพื่อวาง ' + TYPES[placing].name + ' · Esc ยกเลิก');
});
document.querySelectorAll('[data-example]').forEach(
  (b) =>
    (b.onclick = () => {
      if (!locked) save();
      load(example(b.dataset.example), true);
    }),
);
$('new').onclick = () => {
  if (!locked && doc.components.length && !confirm('เริ่มวงจรใหม่แทนงานของฉัน? ควรส่งออกไฟล์เก็บไว้ก่อน'))
    return;
  load(emptyDoc());
};
$('draft').onclick = () => {
  try {
    const data = storage.getItem(STORE);
    load(data ? validateDoc(JSON.parse(data)) : emptyDoc());
  } catch {
    status('เปิดงานในเบราว์เซอร์ไม่ได้ กรุณาเปิดไฟล์สำรอง');
  }
};
for (const m of ['select', 'wire', 'pan']) $(m).onclick = () => setMode(m);
function remove() {
  if (!editable() || !selection) return;
  snapshot();
  doc.components = doc.components.filter((c) => c.id !== selection);
  doc.wires = doc.wires.filter(
    (w) => w.id !== selection && w.a[0] !== selection && w.b[0] !== selection,
  );
  selection = null;
  changed();
}
$('delete').onclick = remove;
function travel(redo = false) {
  if (!editable()) return;
  const from = redo ? future : history,
    to = redo ? history : future;
  if (!from.length) return;
  to.push(JSON.stringify(doc));
  doc = validateDoc(JSON.parse(from.pop()));
  selection = null;
  pending = null;
  changed();
}
$('undo').onclick = () => travel();
$('redo').onclick = () => travel(true);
$('title').onchange = () => {
  if (!editable()) return;
  snapshot();
  doc.title = $('title').value.trim() || 'วงจรนิวเมติกส์';
  save();
  controls();
};
$('run').onclick = () => {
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
  placing = null;
  pending = null;
  selection = null;
  last = 0;
  $('run').textContent = 'Ⅱ หยุดพัก';
  controls();
  status('กำลังจำลอง · กดปุ่มวาล์วค้าง แล้วปล่อยเพื่อคืนสปริง');
  render();
};
$('reset').onclick = () => {
  stop();
  sim = initialState(doc);
  net = solve(doc, sim);
  controls();
  render();
  status('รีเซ็ตการจำลองแล้ว');
};
$('in').onclick = () => zoom(1.2);
$('out').onclick = () => zoom(1 / 1.2);
$('fit').onclick = fit;
$('help').onclick = () => $('helpDialog').showModal();
$('closeHelp').onclick = () => $('helpDialog').close();
function download(blob, name) {
  const u = URL.createObjectURL(blob),
    a = document.createElement('a');
  a.href = u;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(u), 30000);
}
$('export').onclick = () => {
  if (locked) return;
  download(
    new Blob([JSON.stringify(doc, null, 2)], { type: 'application/json' }),
    'relaylab-pneumatic.json',
  );
  status('ส่งออกไฟล์วงจรแล้ว');
};
$('open').onclick = () => $('file').click();
$('file').onchange = async () => {
  const f = $('file').files[0];
  if (!f) return;
  try {
    if (f.size > 1000000) throw Error('ไฟล์ใหญ่เกิน 1 MB');
    const d = validateDoc(JSON.parse(await f.text()));
    if (!locked && doc.components.length && !confirm('เปิดไฟล์นี้แทนงานของฉัน?')) return;
    load(d);
    status('เปิดไฟล์วงจรนิวเมติกส์แล้ว');
  } catch (e) {
    status('เปิดไฟล์ไม่ได้: ' + e.message);
  } finally {
    $('file').value = '';
  }
};
$('png').onclick = async () => {
  if (!doc.components.length) {
    status('เพิ่มอุปกรณ์ก่อนส่งออกภาพ');
    return;
  }
  try {
    const b = bounds(),
      scale = Math.min(2, 4096 / Math.max(b.w, b.h + 50)),
      img = new Image(),
      u = URL.createObjectURL(
        new Blob(
          [
            `<svg xmlns="http://www.w3.org/2000/svg" width="${b.w}" height="${b.h + 50}" viewBox="${b.x} ${b.y - 50} ${b.w} ${b.h + 50}"><rect x="${b.x}" y="${b.y - 50}" width="${b.w}" height="${b.h + 50}" fill="white"/><text x="${b.x + 20}" y="${b.y - 15}" fill="#294856" font-family="Tahoma,sans-serif" font-size="18">${esc(doc.title)} · RelayLab</text>${drawing(true)}</svg>`,
          ],
          { type: 'image/svg+xml' },
        ),
      );
    try {
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = u;
      });
      const canvas = document.createElement('canvas');
      canvas.width = Math.ceil(b.w * scale);
      canvas.height = Math.ceil((b.h + 50) * scale);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise((r) => canvas.toBlob(r, 'image/png'));
      if (!blob) throw Error();
      download(blob, 'relaylab-pneumatic.png');
      status('ส่งออกภาพ PNG แล้ว');
    } finally {
      URL.revokeObjectURL(u);
    }
  } catch {
    status('ส่งออกภาพไม่สำเร็จ ลองลดขนาดวงจรแล้วส่งออกอีกครั้ง');
  }
};
document.addEventListener('keydown', (e) => {
  if (e.target.matches('input,select,textarea') || $('helpDialog').open) return;
  if (e.key === 'Escape') {
    pending = null;
    placing = null;
    selection = null;
    status('ยกเลิกการเลือกแล้ว');
    render();
  }
  if (e.key === 'Delete') remove();
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
    e.preventDefault();
    travel(e.shiftKey);
  }
  if (e.key.toLowerCase() === 'f' && !e.ctrlKey && !e.metaKey) fit();
});
new ResizeObserver(() => render()).observe(svg);
function frame(now) {
  if (running && !document.hidden) {
    const dt = last ? Math.min(0.1, (now - last) / 1000) : 0;
    net = step(doc, sim, dt * Number($('speed').value));
    if (now - lastPaint > 65) {
      render();
      lastPaint = now;
    }
  }
  last = now;
  requestAnimationFrame(frame);
}
controls();
fit();
requestAnimationFrame(frame);
