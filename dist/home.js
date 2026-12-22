// Home page: subject cards, "continue" for circuits saved on this device, day/night mode.
// Everything here only reads the autosaves the subject pages already keep.
(() => {
  const SUBJECTS = {
    fundamentals: {
      title: 'Fundamentals Electrical',
      page: 'fundamentals.html',
      key: 'relaylab.fundamentals.current',
    },
    motor: { title: 'Motor Control', page: 'motor.html', key: 'relaylab.current' },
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
  function saved(key) {
    try {
      const doc = JSON.parse(read(key));
      return Array.isArray(doc?.components) ? doc.components.length : 0;
    } catch {
      return 0;
    }
  }
  const counts = Object.fromEntries(Object.entries(SUBJECTS).map(([id, s]) => [id, saved(s.key)]));
  for (const card of document.querySelectorAll('.subject')) {
    const id = card.dataset.key,
      n = counts[id];
    if (n) {
      const badge = document.createElement('small');
      badge.className = 'saved';
      badge.textContent = 'มีวงจรที่บันทึกไว้ · ' + n + ' ชิ้น';
      card.querySelector('.open').append(badge);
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
  if (SUBJECTS[last] && counts[last]) {
    const box = document.getElementById('resume'),
      s = SUBJECTS[last];
    box.innerHTML =
      '<span>ทำต่อจากครั้งที่แล้ว</span><a href="' +
      s.page +
      '"><b>' +
      s.title +
      '</b> · ' +
      counts[last] +
      ' ชิ้น →</a>';
    box.hidden = false;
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
