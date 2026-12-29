// Pieces of the screen that must look and read the same in all four subjects. The electrical pages
// (app.js) and the fluid pages (pneumatic-app.js, hydraulic-app.js) build them here, not each on its own.
const esc = (s) =>
  String(s ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
export const toolIcon = (name) =>
  `<svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><use href="#ui-${name}"/></svg>`;
export const many = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

// Icon list at the top of the Help window. A subject passes its own words, or null for a button it
// does not have.
const ICONS = [
  ['new', 'วงจรใหม่'],
  ['open', 'เปิดไฟล์'],
  ['png', 'บันทึกรูป PNG'],
  ['export', 'ส่งออก'],
  ['undo', 'ย้อนกลับ (Ctrl+Z)'],
  ['redo', 'ทำซ้ำ'],
  ['select', 'เลือก / ย้าย (V)'],
  ['wire', 'ต่อสาย (W)'],
  ['box', 'ลากคลุมเลือกหลายชิ้น'],
  ['pan', 'เลื่อนพื้นที่ (H)'],
  ['rotate', 'หมุน 90° (R)'],
  ['dup', 'ทำสำเนา'],
  ['del', 'ลบ'],
  ['step', 'เดินเวลา 0.1 s'],
  ['cube', 'ดูอุปกรณ์ 3D'],
  ['play', 'เริ่ม / พักจำลอง'],
  ['stop', 'หยุดและรีเซ็ต'],
  ['library', 'คลังอุปกรณ์'],
  ['details', 'รายละเอียด'],
  ['expand', 'ขยายพื้นที่วาด'],
];
export const helpIcons = (words = {}) =>
  `<h3>ความหมายของไอคอน</h3><div class="help-icons">${ICONS.filter(([k]) => words[k] !== null)
    .map(([k, text]) => `<span class="help-icon">${toolIcon(k)}${words[k] || text}</span>`)
    .join('')}</div>`;

export const exampleCard = (attrs, title, text) =>
  `<button class="example-card" ${attrs}><span><b>${esc(title)}</b><small>${esc(text)}</small></span></button>`;

// Properties panel: picture and name of the selected part, and the row of buttons under its fields.
export const partHero = (picture, name, group, terminals = '') =>
  `<div class="inspector-hero">${picture}<div><b>${esc(name)}</b><small>${esc(group)}</small>${terminals ? `<small class="hero-terminals">${esc(terminals)}</small>` : ''}</div></div>`;
const MIRROR =
  '<svg class="tool-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M9 7v10H3zM15 7v10h6z"/></svg>';
const TOOLS = {
  rotate: ['หมุน 90°', toolIcon('rotate')],
  mirror: ['กลับซ้ายขวา', MIRROR],
  duplicate: ['ทำสำเนา', toolIcon('dup')],
  delete: ['ลบ', toolIcon('del')],
};
export const partTools = (names, attrs = '') =>
  `<div class="selected-tools">${names
    .map(
      (n) =>
        `<button data-act="${n}" ${n === 'delete' ? 'class="tool-delete" ' : ''}title="${TOOLS[n][0]}" aria-label="${TOOLS[n][0]}" ${attrs}>${TOOLS[n][1]}</button>`,
    )
    .join('')}</div>`;
export const emptyNote = (title, html, symbol = false) =>
  `<div class="property-empty">${symbol ? '<div class="empty-symbol">⌖</div>' : ''}<strong>${esc(title)}</strong>${html}</div>`;
export const NOTHING_SELECTED = emptyNote(
  'เลือกสิ่งที่อยากปรับแต่ง',
  'คลิกอุปกรณ์บนพื้นที่ทำงาน<br>เพื่อดูและแก้ไขรายละเอียด',
  true,
);

export const modalTop = (eyebrow, title, id) =>
  `<div class="modal-top"><div><span class="eyebrow">${eyebrow}</span><h2 id="${id}">${title}</h2></div><button data-close aria-label="ปิด">×</button></div>`;
// "Replace the circuit?" before New circuit or Open file.
export const REPLACE_TITLE = 'เปลี่ยนโครงการ?';
export const REPLACE_BODY =
  '<p class="help-content">งานปัจจุบันเก็บอัตโนมัติเฉพาะเบราว์เซอร์นี้ การเปิดโครงการอื่นจะเปลี่ยนงานที่บันทึกอัตโนมัติ หากต้องการเก็บหรือส่งงาน กรุณาดาวน์โหลดไฟล์ก่อน</p><div class="modal-actions"><button id="keepAndReplace">ดาวน์โหลดงานเดิมแล้วเปิด</button><button id="replace" class="primary">เปิดโครงการใหม่</button></div>';
export function askReplace({ keep, go }) {
  const dialog = document.createElement('dialog');
  dialog.setAttribute('aria-labelledby', 'replaceTitle');
  dialog.innerHTML = modalTop('RELAYLAB', REPLACE_TITLE, 'replaceTitle') + REPLACE_BODY;
  document.body.append(dialog);
  dialog.addEventListener('close', () => dialog.remove());
  const on = (q, run) =>
    (dialog.querySelector(q).onclick = () => {
      dialog.close();
      run?.();
    });
  on('[data-close]');
  on('#replace', go);
  on('#keepAndReplace', () => {
    keep();
    go();
  });
  dialog.showModal();
}
// The ☰ menu: opens under its button, above everything else, and closes on a choice, a tap outside
// it or Esc.
export function setupMenu() {
  const menu = document.getElementById('moreMenu'),
    list = menu.querySelector('.more-menu-items'),
    top = typeof list.showPopover === 'function';
  if (top) list.setAttribute('popover', 'manual');
  const place = () => {
    const r = menu.querySelector('summary').getBoundingClientRect();
    menu.style.setProperty('--menu-left', r.left + 'px');
    menu.style.setProperty('--menu-top', r.bottom + 'px');
  };
  menu.addEventListener('toggle', () => {
    const on = menu.open ? 'addEventListener' : 'removeEventListener';
    if (menu.open) place();
    if (top) menu.open ? list.showPopover() : list.hidePopover();
    window[on]('resize', place);
    menu.parentElement[on]('scroll', place);
  });
  for (const b of list.querySelectorAll('[data-action]'))
    b.onclick = () => {
      menu.open = false;
      document.getElementById(b.dataset.action).click();
    };
  document.addEventListener('pointerdown', (e) => {
    if (!menu.contains(e.target)) menu.open = false;
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') menu.open = false;
  });
  menuSpeed();
}
// The speed list in the ☰ menu follows the one on the toolbar.
function menuSpeed() {
  const bar = document.getElementById('speed'),
    menu = document.getElementById('speedMenu');
  menu.append(...Array.from(bar.options, (o) => new Option(o.text, o.value)));
  menu.value = bar.value;
  menu.onchange = () => (bar.value = menu.value);
  bar.addEventListener('change', () => (menu.value = bar.value));
}

// Port circles keep their size on the screen; names grow when zoomed out (projector), as on the
// electrical pages.
export function screenSizes(svg, scale, connecting) {
  const touch = matchMedia('(pointer: coarse)').matches;
  svg.style.setProperty('--port-r', (touch || connecting ? 4.5 : 3.5) / scale + 'px');
  svg.style.setProperty('--tag-size', Math.max(14, Math.min(22, 12 / scale)) + 'px');
}

// Where the name of a fluid part goes: centred above it, or beside its first top port, so that the
// line leaving that port never runs through the name. ports: port positions relative to the part.
export function nameBesidePort(ports) {
  const top = ports.filter((p) => p.y <= -35 && Math.abs(p.y) >= Math.abs(p.x));
  if (!top.length) return null;
  const first = top.reduce((a, b) => (b.x < a.x ? b : a));
  return { x: first.x - 9, y: first.y };
}
