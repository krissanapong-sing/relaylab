// Name and student number on a picture that is handed in. They stay in this browser and go into
// the picture only; the form opens empty every time because school iPads are
// shared: the last name and number come back together, on a tap, never one without the other.
import { fileName } from './circuit-file.js?v=5637f078';

const KEY = 'relaylab.student',
  MAX = { name: 60, id: 20, group: 30 };
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[m],
  );
export function clean(raw) {
  const who = {};
  for (const [k, max] of Object.entries(MAX))
    who[k] = String(raw?.[k] ?? '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, max);
  return who;
}
function stored() {
  try {
    return clean(JSON.parse(localStorage.getItem(KEY)));
  } catch {
    return clean();
  }
}
// Resolves to { name, id, group } (all empty for "without a name"), or null when cancelled.
export function askStudent() {
  const who = stored(),
    last = nameLine(who),
    dialog = document.createElement('dialog');
  dialog.className = 'student-dialog';
  dialog.setAttribute('aria-labelledby', 'studentTitle');
  const field = (k, label, more = '') =>
    `<label>${label}<input name="${k}" maxlength="${MAX[k]}" autocomplete="off" ${more}></label>`;
  dialog.innerHTML = `<form method="dialog"><h2 id="studentTitle">ชื่อบนภาพส่งงาน</h2>
    ${last ? `<button type="button" class="student-last">ใช้ข้อมูลล่าสุด: ${esc(last)}</button>` : ''}
    ${field('name', 'ชื่อ–นามสกุล', 'required')}${field('id', 'รหัสนักศึกษา', 'inputmode="numeric" required')}${field('group', 'กลุ่ม / ห้อง (ไม่บังคับ)')}
    <p>ตรวจชื่อและรหัสว่าเป็นของคุณเอง · เก็บไว้ในเบราว์เซอร์เครื่องนี้เท่านั้น</p>
    <p>ภาพจะมีรหัสวงจรด้วย ภาพที่มาจากวงจรเดียวกันมีรหัสเดียวกัน แม้เปลี่ยนชื่อ</p>
    <div class="student-actions"><button value="save" class="primary">ใส่ชื่อแล้วบันทึกภาพ</button><button value="plain" formnovalidate>ไม่ใส่ชื่อ</button><button value="cancel" type="button">ยกเลิก</button></div></form>`;
  document.body.append(dialog);
  return new Promise((resolve) => {
    const reuse = dialog.querySelector('.student-last');
    if (reuse)
      reuse.onclick = () => {
        for (const k of Object.keys(MAX)) dialog.querySelector(`[name="${k}"]`).value = who[k];
        dialog.querySelector('[value="save"]').focus();
      };
    dialog.querySelector('[value="cancel"]').onclick = () => dialog.close('cancel');
    dialog.addEventListener('close', () => {
      const next = clean(Object.fromEntries(new FormData(dialog.querySelector('form'))));
      dialog.remove();
      if (dialog.returnValue === 'save') {
        try {
          localStorage.setItem(KEY, JSON.stringify(next));
        } catch {}
        resolve(next);
      } else resolve(dialog.returnValue === 'plain' ? clean() : null);
    });
    dialog.showModal();
    dialog.querySelector('input').focus();
  });
}
export const handInName = (title, who, ending) =>
  fileName([who.id, who.name, title].filter(Boolean).join(' '), ending);
export const nameLine = (who) =>
  [who.name, who.id && 'รหัส ' + who.id, who.group && 'กลุ่ม ' + who.group]
    .filter(Boolean)
    .join(' · ');
export const codeText = (code) => (code ? 'รหัสวงจร ' + code : '');
export const dateText = (now) =>
  now.toLocaleString('th-TH', { dateStyle: 'medium', timeStyle: 'short' });

// The strip above the circuit in the exported picture: { svg, box } with the enlarged picture area.
export function titleBlock(b, { title, subject, who, code, now = new Date() }, measure = widthOf) {
  const lines = [
      [title || 'RelayLab', 1, 700],
      [nameLine(who), 1, 600],
      [[subject, 'RelayLab', dateText(now), codeText(code)].filter(Boolean).join(' · '), 0.72, 400],
    ].filter(([text]) => text),
    wide = Math.max(b.w, 320);
  let size = Math.min(26, Math.max(15, wide / 42));
  const longest = Math.max(...lines.map(([text, k, weight]) => measure(text, k, weight)));
  size = Math.max(9, Math.min(size, (wide - 40) / longest));
  const w = Math.max(wide, longest * size + 40),
    x = b.x - (w - b.w) / 2,
    pad = size * 0.8;
  let y = pad;
  const text = lines.map(([value, k, weight]) => {
    y += size * k * 1.45;
    return `<text x="${x + 20}" dy="0" y="@${y - size * k * 0.35}@" font-size="${(size * k).toFixed(2)}" font-weight="${weight}">${esc(value).replace(codeText(code) || /$^/, '<tspan font-weight="700">$&</tspan>')}</text>`;
  });
  const h = y + pad,
    top = b.y - h;
  return {
    svg: `<g fill="#1f3d49" font-family="Inter, IBM Plex Sans Thai, Noto Sans Thai, sans-serif" stroke="none">${text.join('').replace(/@([\d.]+)@/g, (_, n) => (top + Number(n)).toFixed(2))}</g><path d="M${x + 12} ${b.y}H${x + w - 12}" stroke="#9fb4bc" stroke-width="1" fill="none"/>`,
    box: { x, y: top, w, h: b.h + h },
  };
}
// Width of a text at font size 1.
function widthOf(text, k, weight) {
  const c = document.createElement('canvas').getContext('2d');
  c.font = `${weight} 100px Inter, "IBM Plex Sans Thai", "Noto Sans Thai", sans-serif`;
  return ((c.measureText(text).width * k) / 100) * 1.04;
}
