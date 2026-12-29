import test from 'node:test';
import assert from 'node:assert/strict';
import { browser, inBrowser } from './in-browser.mjs';

// The four subjects are one app to a student: a button, a panel or a window must have the same
// words, size, height on the screen and colours in all of them. Anything meant to differ is listed
// in MAY_DIFFER with its reason; every other difference fails the test.
const MAY_DIFFER = [
  // what the subject is about
  [/^top( \w+)? a\d/, 'the tab of the open subject is marked'],
  [/^tool( \w+)? wireBtn (title|aria)/, 'wire, air tube or oil pipe'],
  [/^tool( \w+)? boardBtn (title|aria)/, 'device pictures or a training board'],
  [/^tool( \w+)? rotateBtn missing pneumatics/, 'air symbols cannot be turned'],
  [/^lib catalogCount (text|size)/, 'number of parts'],
  [/^(lib|lockedCard) span\d/, 'names of parts'],
  [/^lib categoryLabel size/, 'follows the count beside it'],
  [/^(lib|lockedCard) button[1-3] (title|bg|border)/, 'names of parts, colour of the subject'],
  [/^lib a1 missing/, 'table of electrical symbols'],
  [/^canvas( \w+)? soundBtn missing/, 'contactor sound'],
  [
    /^canvas( \w+)? (pressureBtn|portNamesBtn|diagramBtn|span2) /,
    'pressure, port names, motion diagram',
  ],
  [/^canvas( \w+)? div\d size/, 'wider for those buttons'],
  [
    /^canvas (running|paused|stopped) zoomLabel text/,
    'each example fits the sheet at its own scale',
  ],
  [/^canvas (running|paused) \w+ y: .*hydraulics/, 'pressure colours stand under the sheet'],
  [/^status( \w+)? counts (text|size)/, 'wires, tubes or pipes'],
  [/^status( \w+)? (logToggle|eventsWord) missing/, 'electrical event list'],
  [/^help (icon|p|h3|kbd|a|li|b)/, 'instructions of the subject'],
  [/^(help|examples) (dialog|eyebrow|title|close) (size|y):/, 'as tall as its text'],
  [/^examples (button|b|small|span|note)\d/, 'the circuits themselves'],
  [/^part hi-inspect missing/, 'moving picture, for the parts that have one'],
];

async function measure() {
  const PAGES = ['motor', 'fundamentals', 'pneumatics', 'hydraulics'];
  const SAME = {
    boxSelectBtn: 'boxBtn',
    equipmentBtn: 'boardBtn',
    saveStatus: 'autosave',
    componentList: 'catalog',
    modalTitle: 'title',
    helpTitle: 'title',
    examplesHeading: 'title',
    exportTitle: 'title',
    modalEyebrow: 'eyebrow',
    modal: 'dialog',
    helpDialog: 'dialog',
    examplesDialog: 'dialog',
    closeModal: 'close',
  };
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const found = [];
  for (const [width, height, theme] of [
    [1536, 730, 'light'],
    [1536, 730, 'dark'],
    [1080, 810, 'light'],
    [810, 1080, 'light'],
    [390, 780, 'light'],
  ]) {
    const seen = {};
    for (const name of PAGES) {
      localStorage.clear(); // panels as on a first visit
      localStorage.setItem('relaylab.theme', theme);
      const frame = document.createElement('iframe');
      frame.width = width;
      frame.height = height;
      frame.style.border = 0;
      frame.src = name + '.html';
      await new Promise((resolve) => {
        frame.onload = resolve;
        document.body.append(frame);
      });
      const doc = frame.contentDocument,
        win = frame.contentWindow,
        get = (id) => doc.getElementById(id),
        parts = {};
      const still = doc.createElement('style');
      still.textContent = '*{transition:none!important;animation:none!important}';
      doc.head.append(still);
      await doc.fonts.ready;
      await wait(150);
      const look = (area, root) => {
        const count = {};
        const all = root
          ? [
              root,
              ...root.querySelectorAll('button,a,input,select,summary,h2,h3,p,span,b,small,kbd'),
            ]
          : [];
        for (const e of all) {
          if (!e.checkVisibility({ visibilityProperty: true, opacityProperty: true })) continue;
          const r = e.getBoundingClientRect();
          if (!r.width) continue;
          let id =
            (e.tagName === 'DIALOG' && 'dialog') ||
            SAME[e.id] ||
            e.id ||
            e.dataset.action ||
            e.dataset.act;
          if ('close' in e.dataset) id = 'close';
          if (e.classList.contains('eyebrow')) id = 'eyebrow';
          if (e.classList.contains('help-icon')) id = 'icon' + (count.icon = (count.icon || 0) + 1);
          if (e.parentElement.id === 'logToggle') id = 'eventsWord';
          if (!id) {
            const tag = e.classList.contains('modal-note') ? 'note' : e.tagName.toLowerCase();
            count[tag] = (count[tag] || 0) + 1;
            if (count[tag] > 3) continue;
            id = tag + count[tag];
          }
          const s = win.getComputedStyle(e);
          parts[area + ' ' + id] = {
            text: [...e.childNodes]
              .filter((n) => n.nodeType === 3)
              .map((n) => n.data.trim())
              .join(' ')
              .trim()
              .replace(/^Time [\d.]+/, 'Time'),
            title: e.title,
            aria: e.getAttribute('aria-label') || '',
            hint: e.placeholder || '',
            size: Math.round(r.width) + 'x' + Math.round(r.height),
            y: Math.round(r.y),
            font: s.fontSize + ' ' + s.fontWeight + ' ' + s.fontFamily,
            color: s.color,
            bg: s.backgroundColor,
            border: s.borderWidth + ' ' + s.borderColor,
            radius: s.borderRadius,
            padding: s.padding,
            opacity: s.opacity,
            enabled: !e.disabled,
          };
        }
      };
      // A card grows with its name (never the other way round), so compare cards with one name.
      const oneName = () => {
        const cards = [...doc.querySelectorAll('.component-card')].filter((e) => e.offsetWidth);
        const spill = cards.filter((e) => e.scrollHeight > e.clientHeight + 1).length;
        if (spill) parts['cards ' + spill + ' overflow'] = { text: win.location.pathname };
        for (const e of cards) {
          const name = e.querySelector(':scope > span');
          if (name) name.textContent = 'Part';
        }
      };
      oneName();
      const click = async (id) => {
        get(id).click();
        await wait(60);
      };
      const shut = async () => {
        doc.querySelector('dialog[open]').close();
        await wait(30);
      };
      const screen = (tag) => {
        look('top' + tag, doc.querySelector('.topbar'));
        look('tool' + tag, doc.querySelector('.toolbar'));
        look('canvas' + tag, doc.querySelector('.canvas-controls'));
        look('status' + tag, doc.querySelector('.statusbar'));
      };
      // Drawings: ports, device names, terminal names and lines look alike whatever the subject.
      const marks = (tag) => {
        const css = (el, ...names) => {
          const c = frame.contentWindow.getComputedStyle(el);
          return names.map((n) => n + ' ' + c.getPropertyValue(n)).join(', ');
        };
        const port = doc.querySelector('#canvas .port'),
          name = doc.querySelector('#canvas :is(.component-tag, .part-tag)'),
          line = doc.querySelector(
            '#canvas :is(.native-symbol .reference-geometry path, .building-symbol path, .sym line, .sym path)',
          ),
          pin = [
            ...doc.querySelectorAll(
              '#canvas :is(.native-terminal-label, .terminal-name, .sym text)',
            ),
          ].find((t) => /^\d+$|^(L|N|A|B|P|T|[AX][12])$/.test(t.textContent));
        const m = port.getScreenCTM(),
          zoom = Math.hypot(m.a, m.b);
        parts['port' + tag] = {
          shape: port.tagName,
          radius:
            Math.round(parseFloat(frame.contentWindow.getComputedStyle(port).r) * zoom * 10) / 10,
          look: css(port, 'display', 'fill', 'stroke', 'stroke-width'),
        };
        parts['device name' + tag] = { look: css(name, 'fill', 'font-weight') };
        parts['terminal name' + tag] = { look: css(pin, 'fill', 'font-weight') };
        parts['line' + tag] = { look: css(line, 'stroke') };
      };
      if (!get('startOwn').hidden) await click('startOwn');
      doc.activeElement?.blur();
      await wait(700); // until the autosave note stands still
      screen('');
      look('empty', get('emptyState'));
      for (const [area, button, panel] of [
        ['lib', 'libraryToggle', 'libraryPanel'],
        ['insp', 'inspectorToggle', 'inspectorPanel'],
      ]) {
        const open = get(button).getAttribute('aria-expanded') === 'true';
        if (!open) await click(button);
        await wait(250);
        look(area, get(panel));
        if (!open) await click(button);
      }
      if (doc.querySelector('#moreMenu summary').checkVisibility()) {
        doc.querySelector('#moreMenu summary').click();
        await wait(60);
        look('menu', doc.querySelector('.more-menu-items'));
        get('moreMenu').open = false;
        await wait(60);
      }
      for (const [area, id] of [
        ['help', 'helpBtn'],
        ['examples', 'examplesBtn'],
      ]) {
        await click(id);
        look(area, doc.querySelector('dialog[open]'));
        await shut();
      }
      // An example: read-only everywhere, with the same way out.
      await click('examplesBtn');
      doc.querySelector('dialog[open] [data-example]').click();
      await wait(150);
      look('badge', get('exampleBadge'));
      oneName();
      look('lockedCard', doc.querySelector('.component-card'));
      parts['locked mode'] = { text: get('modeLabel').textContent };
      marks(' example');
      await click('runBtn');
      await wait(150);
      screen(' running');
      await click('runBtn');
      await wait(100);
      screen(' paused');
      await click('resetBtn');
      await wait(100);
      screen(' stopped');
      await click('startOwn');
      if (doc.querySelector('dialog[open]')) await shut();
      await click('exportBtn');
      look('export', doc.querySelector('dialog[open]'));
      await shut();
      seen[name] = parts;
      frame.remove();
    }
    const base = seen.motor;
    for (const key of new Set(PAGES.flatMap((p) => Object.keys(seen[p])))) {
      for (const p of PAGES) {
        const a = base[key],
          b = seen[p][key];
        if (!a || !b) {
          if (a !== b && (a || p !== 'motor'))
            found.push(`${key} missing ${b ? 'motor' : p} (${width} ${theme})`);
          continue;
        }
        for (const f of Object.keys(a))
          if (a[f] !== b[f])
            found.push(`${key} ${f}: motor "${a[f]}", ${p} "${b[f]}" (${width} ${theme})`);
      }
    }
  }
  return found;
}

test(
  'the four subjects look and read the same, on computer, iPad and phone, day and night',
  { skip: !browser && 'Set CHROME_BIN to run layout tests', timeout: 120000 },
  async (t) => {
    const found = await inBrowser(t, measure);
    assert.ok(Array.isArray(found), String(found));
    const wrong = found.filter((line) => !MAY_DIFFER.some(([re]) => re.test(line)));
    assert.equal(wrong.length, 0, '\n' + wrong.slice(0, 80).join('\n'));
  },
);
