// Shared layout of the "how it works" text cards: electrical devices (device-guides.js) and the
// newer pneumatic parts (pneumatic-guides.js).
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[m],
  );
const table = (rows) =>
  `<table><thead><tr>${rows[0].map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${rows
    .slice(1)
    .map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`)
    .join('')}</tbody></table>`;
const list = (items, ordered) =>
  `<${ordered ? 'ol' : 'ul'}>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</${ordered ? 'ol' : 'ul'}>`;

export function guideHTML(g, variant) {
  return [
    variant ? `<p class="guide-note"><b>รุ่นที่เลือก</b> ${esc(variant)}</p>` : '',
    `<p class="guide-what">${esc(g.what)}</p>`,
    g.how ? `<h4>ทำงานอย่างไร</h4>${list(g.how, g.ordered)}` : '',
    g.formula ? `<p class="guide-formula">${esc(g.formula)}</p>` : '',
    g.table ? table(g.table) : '',
    g.note ? `<p>${esc(g.note)}</p>` : '',
    g.terminals ? `<h4>${esc(g.terminalsTitle || 'ขั้วต่อ')}</h4><p>${esc(g.terminals)}</p>` : '',
    ...(g.extra || []).map(([h, p]) => `<h4>${esc(h)}</h4><p>${esc(p)}</p>`),
    g.mistakes ? `<h4>ข้อผิดพลาดที่พบบ่อย</h4>${list(g.mistakes, false)}` : '',
    g.model ? `<h4>แบบจำลองนี้ย่ออะไรไว้</h4><p>${esc(g.model)}</p>` : '',
    g.tryIt ? `<p class="guide-try"><b>ลองใน RelayLab</b> ${esc(g.tryIt)}</p>` : '',
    g.sources?.length
      ? `<h4>แหล่งอ้างอิง</h4><ul class="guide-src">${g.sources
          .map(
            ([label, url]) =>
              `<li><a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a></li>`,
          )
          .join('')}</ul>`
      : '',
  ].join('');
}
// Collapsible card; remembers whether the reader keeps it open.
export function guideDetails(title, body) {
  let open = true;
  try {
    open = localStorage.getItem('relaylab.guideOpen') !== 'false';
  } catch {}
  return `<details class="guide-card"${open ? ' open' : ''}><summary>หลักการทำงาน · ${esc(title)}</summary><div class="guide-body">${body}</div></details>`;
}
