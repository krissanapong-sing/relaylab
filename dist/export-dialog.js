// The Export window of Pneumatics and Hydraulics: the same four choices as on the electrical
// pages (picture as SVG or PNG, print / PDF, project file).
import { modalTop } from './shared-ui.js?v=6f6b1864';
import { askStudent, handInName } from './student-name.js?v=da912dda';

// Prints the exported picture alone, on white paper also in night mode. An <img> keeps the page's
// own colours out of it. It goes at the next touch or key on the page, not when print() returns:
// on iPads that is before the page has been drawn for the printer.
export async function printPicture(svg) {
  document.querySelector('.print-sheet')?.remove();
  const sheet = document.createElement('img'),
    url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' })),
    events = ['pointerdown', 'keydown'];
  sheet.className = 'print-sheet';
  sheet.alt = '';
  const drop = () => {
    for (const e of events) removeEventListener(e, drop, true);
    sheet.remove();
    document.body.classList.remove('print-own');
    URL.revokeObjectURL(url);
  };
  await new Promise((resolve) => {
    sheet.onload = sheet.onerror = resolve;
    sheet.src = url;
    document.body.append(sheet);
  });
  document.body.classList.add('print-own');
  for (const e of events) addEventListener(e, drop, true);
  window.print();
}
// picture(who) returns { svg }; the other functions come from the page.
export function showExport({ title, picture, savePNG, saveFile, download, hasParts, status }) {
  const dialog = document.createElement('dialog');
  dialog.className = 'export-dialog';
  dialog.setAttribute('aria-labelledby', 'exportTitle');
  dialog.innerHTML = `${modalTop('EXPORT YOUR CIRCUIT', 'นำวงจรไปใช้ต่อ', 'exportTitle')}
    <div class="export-options"><button id="svgExport">SVG <small>ภาพเวกเตอร์ ขยายแล้วไม่แตก</small></button><button id="pngExport">PNG <small>ภาพความละเอียด 2×</small></button><button id="printExport">พิมพ์ / PDF <small>เลือกบันทึกเป็น PDF ในหน้าพิมพ์</small></button><button id="jsonExport">ไฟล์โครงการ <small>แก้ไขต่อบนเครื่องอื่น</small></button></div>
    <p class="modal-note">ส่งออกฟรีทุกแบบ · ไฟล์โครงการใช้รูปแบบ RelayLab</p>`;
  document.body.append(dialog);
  dialog.addEventListener('close', () => dialog.remove());
  const on = (id, run) =>
    (dialog.querySelector('#' + id).onclick = () => {
      dialog.close();
      run?.();
    });
  const withName = (use) => async () => {
    if (!hasParts()) return status('เพิ่มอุปกรณ์ก่อนส่งออกภาพ');
    const who = await askStudent();
    if (who) use(picture(who).svg, who);
  };
  on(
    'svgExport',
    withName((svg, who) => {
      download(new Blob([svg], { type: 'image/svg+xml' }), handInName(title(), who, '.svg'));
      status('ส่งออกภาพ SVG แล้ว');
    }),
  );
  on('pngExport', savePNG);
  on('printExport', withName(printPicture));
  on('jsonExport', saveFile);
  dialog.querySelector('[data-close]').onclick = () => dialog.close();
  dialog.showModal();
}
