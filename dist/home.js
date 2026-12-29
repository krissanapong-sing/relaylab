// Home page: subject cards, "continue" for circuits saved on this device, day/night mode.
// Everything here only reads the autosaves the subject pages already keep.
(() => {
  const SUBJECTS = {
    fundamentals: {
      title: 'Fundamentals Electrical',
      page: 'fundamentals.html',
      key: 'relaylab.fundamentals.current',
    },
    motor: { title: 'Electric Motors and Control', page: 'motor.html', key: 'relaylab.current' },
    pneumatics: { title: 'Pneumatics', page: 'pneumatics.html', key: 'relaylab-pneumatic-v1' },
    hydraulics: { title: 'Hydraulics', page: 'hydraulics.html', key: 'relaylab.hydraulics.v1' },
  };
  const LAST = 'relaylab.lastSubject';
  const read = (k) => {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  };
  // Number of parts in a saved circuit, or 0 if there is none (or it cannot be read).
  // An example left open is not the student's work; the circuit set aside for it is.
  function saved(key) {
    for (const k of [key, key + '.mine'])
      try {
        const doc = JSON.parse(read(k));
        if (Array.isArray(doc?.components) && !doc.sourceExample) return doc.components.length;
      } catch {}
    return 0;
  }
  const counts = Object.fromEntries(Object.entries(SUBJECTS).map(([id, s]) => [id, saved(s.key)]));
  for (const card of document.querySelectorAll('.subject')) {
    const id = card.dataset.key,
      n = counts[id];
    if (n) {
      const badge = document.createElement('small');
      badge.className = 'saved';
      badge.textContent = 'บันทึกไว้แล้ว · ' + n + ' ชิ้น';
      card.querySelector('.text').append(badge);
    }
    card.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        try {
          localStorage.setItem(LAST, id);
        } catch {}
      }),
    );
  }
  // "Continue": the subject opened last from this page, if it still has a saved circuit.
  const last = read(LAST);
  if (SUBJECTS[last] && counts[last] && document.getElementById('hero')) {
    const s = SUBJECTS[last],
      el = (id) => document.getElementById(id);
    el('heroKicker').hidden = false;
    el('heroTitle').textContent = s.title;
    el('heroSub').textContent = 'วงจรที่บันทึกไว้ · อุปกรณ์ ' + counts[last] + ' ชิ้น';
    el('resume').href = s.page;
    el('resume').hidden = false;
    el('heroPicture').src = 'home/' + last + '.webp';
    el('heroPicture').hidden = false;
  }
  const b = document.getElementById('themeBtn'),
    root = document.documentElement;
  const sync = () => {
    const dark = root.dataset.theme === 'dark';
    b.setAttribute('aria-pressed', String(dark));
    b.title = b.ariaLabel = dark ? 'Day mode · โหมดกลางวัน' : 'Night mode · โหมดกลางคืน';
  };
  sync();
  b.onclick = () => {
    const dark = root.dataset.theme !== 'dark';
    if (dark) root.dataset.theme = 'dark';
    else delete root.dataset.theme;
    try {
      localStorage.setItem('relaylab.theme', dark ? 'dark' : 'light');
    } catch {}
    sync();
  };
})();
