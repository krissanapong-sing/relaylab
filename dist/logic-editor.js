// Program window of the logic module: the function block diagram on top, the blocks as rows of
// menus below it (menus work with a finger on an iPad; there is nothing to drag). While the
// circuit runs the diagram shows the live states and the rows are locked.
import {
  BLOCKS,
  INPUTS,
  MAX_BLOCKS,
  OUTPUTS,
  diagram,
  freeId,
  newBlock,
  removeBlock,
} from './logic-module.js?v=6b4aa4ac';

const option = (value, text, selected) =>
  `<option value="${value}" ${value === selected ? 'selected' : ''}>${text}</option>`;
function sourceMenu(program, ref, attrs) {
  const name = ref.replace('!', ''),
    list = (prefix, ids) => ids.map((i) => option(prefix + i, prefix + i, name)).join('');
  const numbers = (n) => Array.from({ length: n }, (_, i) => i + 1);
  return (
    `<select ${attrs}>${option('', '— ไม่ใช้', name)}` +
    `<optgroup label="Inputs">${list('I', numbers(INPUTS))}</optgroup>` +
    (program.blocks.length
      ? `<optgroup label="Blocks">${program.blocks.map((b) => option('B' + b.id, `B${b.id} · ${BLOCKS[b.type].name}`, name)).join('')}</optgroup>`
      : '') +
    `<optgroup label="Outputs">${list('Q', numbers(OUTPUTS))}</optgroup>` +
    `<optgroup label="Constants">${option('HI', 'HI (1)', name)}${option('LO', 'LO (0)', name)}</optgroup></select>`
  );
}
const notButton = (ref, attrs) =>
  `<button type="button" class="lm-not" ${attrs} aria-pressed="${ref[0] === '!'}" title="กลับสถานะ (NOT)" ${ref ? '' : 'disabled'}>NOT</button>`;
function rows(program) {
  return (
    program.blocks
      .map((b) => {
        const t = BLOCKS[b.type];
        return `<section class="lm-block" data-block="${b.id}"><header><b>B${b.id}</b><select data-type aria-label="Block type">${Object.entries(
          BLOCKS,
        )
          .map(([k, v]) => option(k, v.name, b.type))
          .join(
            '',
          )}</select><button type="button" data-remove title="ลบบล็อก" aria-label="ลบ B${b.id}">×</button></header><p>${t.th}</p><div class="lm-pins">${b.in
          .map(
            (ref, i) =>
              `<label><span>${t.pins[i] || 'In ' + (i + 1)}</span>${sourceMenu(program, ref, `data-pin="${i}"`)}${notButton(ref, `data-not="${i}"`)}</label>`,
          )
          .join(
            '',
          )}${t.time ? `<label><span>T (s)</span><input type="number" data-time min="0.1" max="3600" step="0.1" value="${b.time}"></label>` : ''}${t.count ? `<label><span>Preset</span><input type="number" data-preset min="1" max="9999" step="1" value="${b.preset}"></label>` : ''}</div></section>`;
      })
      .join('') +
    `<section class="lm-block lm-out"><header><b>Outputs</b></header><p>เลือกว่าเอาต์พุตแต่ละช่องรับสัญญาณจากบล็อกหรืออินพุตใด</p><div class="lm-pins">${program.out
      .map(
        (ref, i) =>
          `<label><span>Q${i + 1}</span>${sourceMenu(program, ref, `data-out="${i}"`)}${notButton(ref, `data-notout="${i}"`)}</label>`,
      )
      .join('')}</div></section>`
  );
}
// read() → { part, live, locked, running } or null when the part is gone; save(program) stores
// a change and returns false when it was refused.
export function openLogicEditor(read, save) {
  document.getElementById('logicDialog')?.remove();
  const dialog = document.createElement('dialog');
  dialog.id = 'logicDialog';
  dialog.className = 'pneu-dialog';
  dialog.setAttribute('aria-labelledby', 'logicTitle');
  dialog.innerHTML = `<button class="close" type="button" aria-label="ปิด">×</button><h2 id="logicTitle"></h2><p class="pneu-sub" id="logicNote"></p><div class="lm-diagram"></div><div class="lm-add"><select aria-label="New block">${Object.entries(
    BLOCKS,
  )
    .map(([k, v]) => option(k, v.name, 'and'))
    .join(
      '',
    )}</select><button type="button" data-add-block>+ Add block · เพิ่มบล็อก</button></div><div class="lm-rows"></div>`;
  document.body.append(dialog);
  const get = (q) => dialog.querySelector(q);
  let shown = '',
    state = '';
  function paint() {
    const s = read();
    if (!s) return dialog.close();
    const { part, live, locked, running } = s,
      still = locked || running,
      drawing = diagram(part.program, live);
    if (drawing !== shown) {
      shown = drawing;
      get('.lm-diagram').innerHTML = drawing;
    }
    const key = JSON.stringify([part.program, part.label, still]);
    if (key === state) return;
    state = key;
    get('#logicTitle').textContent = 'Logic module · ' + (part.label || 'A');
    get('#logicNote').textContent = running
      ? 'กำลังจำลอง · เส้นสีเขียวคือสถานะ 1 · หยุดการจำลองก่อนแก้โปรแกรม'
      : locked
        ? 'ตัวอย่างอ่านอย่างเดียว · ดูโปรแกรมได้แต่แก้ไม่ได้'
        : 'เพิ่มบล็อก เลือกสัญญาณเข้าของแต่ละบล็อก แล้วต่อผลไปที่เอาต์พุต Q';
    get('.lm-rows').innerHTML = rows(part.program);
    get('.lm-add').hidden = still;
    if (still)
      dialog
        .querySelectorAll('.lm-rows :is(select, input, button)')
        .forEach((el) => (el.disabled = true));
  }
  // typed: a number typed in a row already shows its value, so the rows stay as they are and a
  // tap on the next button is not lost.
  function change(edit, typed = false) {
    const s = read();
    if (!s || s.locked || s.running) return;
    const program = structuredClone(s.part.program),
      next = edit(program) ?? program;
    if (save(next) === false) state = '';
    else if (typed) {
      const { part, locked, running } = read();
      state = JSON.stringify([part.program, part.label, locked || running]);
    }
    paint();
  }
  const blockOf = (program, el) =>
    program.blocks.find((b) => b.id === Number(el.closest('[data-block]')?.dataset.block));
  const keepNot = (old, name) => (name && old[0] === '!' ? '!' : '') + name;
  const flip = (ref) => (ref[0] === '!' ? ref.slice(1) : ref && '!' + ref);
  dialog.onchange = (e) => {
    const el = e.target,
      d = el.dataset;
    // The New block menu only chooses what the button will add.
    if (!['type', 'pin', 'out', 'time', 'preset'].some((name) => name in d)) return;
    change(
      (p) => {
        const b = blockOf(p, el);
        if ('type' in d) {
          // Keep the signals that still have a pin.
          const next = newBlock(b.id, el.value);
          next.in = next.in.map((_, i) => b.in[i] ?? '');
          if (next.time && b.time) next.time = b.time;
          Object.keys(b).forEach((k) => delete b[k]);
          Object.assign(b, next);
        } else if ('pin' in d) b.in[d.pin] = keepNot(b.in[d.pin], el.value);
        else if ('out' in d) p.out[d.out] = keepNot(p.out[d.out], el.value);
        else if ('time' in d) b.time = Number(el.value);
        else if ('preset' in d) b.preset = Number(el.value);
      },
      'time' in d || 'preset' in d,
    );
  };
  dialog.onclick = (e) => {
    const el = e.target.closest('button');
    if (!el) return;
    const d = el.dataset;
    if (el.classList.contains('close')) dialog.close();
    else if ('addBlock' in d)
      change((p) => {
        const id = freeId(p);
        if (id) p.blocks.push(newBlock(id, get('.lm-add select').value));
      });
    else if ('remove' in d) change((p) => removeBlock(p, blockOf(p, el).id));
    else if ('not' in d)
      change((p) => {
        const b = blockOf(p, el);
        b.in[d.not] = flip(b.in[d.not]);
      });
    else if ('notout' in d) change((p) => void (p.out[d.notout] = flip(p.out[d.notout])));
    const s = read();
    if (s) get('[data-add-block]').disabled = s.part.program.blocks.length >= MAX_BLOCKS;
  };
  dialog.onkeydown = (e) => e.stopPropagation(); // Delete, arrows … belong to this window
  dialog.onclose = () => dialog.remove();
  paint();
  dialog.showModal();
  (function frame() {
    if (!dialog.isConnected) return;
    paint();
    requestAnimationFrame(frame);
  })();
}
