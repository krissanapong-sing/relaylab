// Two tabs of the same page share one autosaved draft. Each tab remembers the draft text it last
// read or wrote; when the stored text is something else, another tab has saved in the meantime,
// and this tab must not overwrite that work without asking.
export function draftGuard(storage, key) {
  const read = () => {
    try {
      return storage?.getItem(key) ?? null;
    } catch {
      return null;
    }
  };
  let known = read();
  return {
    // The draft saved by another tab if it holds student work, otherwise null.
    conflict(next) {
      const raw = read();
      if (raw === null || raw === known || raw === next) return null;
      try {
        const d = JSON.parse(raw);
        return d.components?.length && !d.sourceExample ? raw : null;
      } catch {
        return null;
      }
    },
    // Call after this tab has read or written the draft.
    sync() {
      known = read();
    },
    // Number of parts in the stored draft, whoever saved it.
    parts() {
      try {
        return JSON.parse(read())?.components?.length || 0;
      } catch {
        return 0;
      }
    },
  };
}

let bar = null;
export function hideConflict() {
  bar?.remove();
  bar = null;
}
// Stays on screen until the student chooses. Either choice can be taken back with Undo.
export function showConflict({ openLatest, keepThis }) {
  if (bar) return;
  bar = document.createElement('div');
  bar.id = 'draftConflict';
  bar.setAttribute('role', 'alert');
  bar.style.cssText =
    'position:fixed;left:50%;bottom:56px;transform:translateX(-50%);z-index:1000;box-sizing:border-box;' +
    'width:min(560px,calc(100vw - 24px));padding:14px 16px;border-radius:12px;background:#fff8e6;' +
    'color:#3d2c00;border:1px solid #d9a520;box-shadow:0 8px 28px #0004;font-size:15px;line-height:1.5';
  const text = document.createElement('div');
  text.textContent =
    'งานนี้ถูกบันทึกจากอีกแท็บแล้ว · แท็บนี้หยุดบันทึกอัตโนมัติไว้ก่อน เลือกว่าจะใช้งานไหน (กด Undo เพื่อย้อนกลับได้)';
  const row = document.createElement('div');
  row.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;margin-top:10px';
  for (const [id, label, action, colours] of [
    ['conflictOpen', 'เปิดงานล่าสุดจากอีกแท็บ', openLatest, 'background:#08776e;color:#fff'],
    ['conflictKeep', 'ใช้งานในแท็บนี้แทน', keepThis, 'background:#fff;color:#3d2c00'],
  ]) {
    const b = document.createElement('button');
    b.id = id;
    b.type = 'button';
    b.textContent = label;
    b.style.cssText =
      'min-height:44px;padding:8px 14px;border-radius:8px;border:1px solid #b98a12;font:inherit;cursor:pointer;' +
      colours;
    b.onclick = () => {
      hideConflict();
      action();
    };
    row.append(b);
  }
  bar.append(text, row);
  document.body.append(bar);
}
