import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { browser, inBrowser } from './in-browser.mjs';

const PAGES = ['fundamentals', 'motor', 'pneumatics', 'hydraulics'];
const guard = (page) =>
  /<script id="loadGuard">[\s\S]*?<\/script>/.exec(
    readFileSync(new URL(`../dist/${page}.html`, import.meta.url), 'utf8'),
  )[0];

test('the four subjects carry the same load guard, ahead of every other file', () => {
  for (const page of PAGES) {
    assert.equal(guard(page), guard('motor'), page);
    const html = readFileSync(new URL(`../dist/${page}.html`, import.meta.url), 'utf8');
    assert.ok(html.indexOf('id="loadGuard"') < html.indexOf('rel="stylesheet"'), page);
  }
});

async function measure() {
  const out = [];
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const files = {
    fundamentals: ['symbols.js', 'style.css'],
    motor: ['engine.js'],
    pneumatics: ['pneumatic-symbols.js'],
    hydraulics: ['hydraulic-model.js'],
  };
  for (const [page, names] of Object.entries(files))
    for (const [name, lasting] of [[''], ...names.map((n) => [n]), [names[0], true]]) {
      document.cookie = 'missing=' + name;
      const frame = document.createElement('iframe');
      frame.width = 1080;
      frame.height = 810;
      let loads = 0;
      frame.onload = () => {
        loads++;
        if (!lasting) document.cookie = 'missing=';
      };
      frame.src = page + '.html';
      document.body.append(frame);
      const state = () => {
        const doc = frame.contentDocument;
        return {
          ready: doc?.documentElement.dataset.ready === '1',
          cards: doc?.querySelectorAll('.component-card').length > 40,
          box: !!doc?.getElementById('loadFailed'),
        };
      };
      // long enough to see a second reload, should there ever be one
      for (let i = 0; i < 100 && !(loads >= (name ? 2 : 1)); i++) await wait(100);
      await wait(700);
      out.push({ page, name, lasting: !!lasting, loads, ...state() });
      if (lasting) {
        // the button brings the page back once the file is there again
        document.cookie = 'missing=';
        frame.contentDocument.querySelector('#loadFailed button').click();
        for (let i = 0; i < 100 && loads < 3; i++) await wait(100);
        await wait(700);
        out.push({ page, name: 'button', loads, ...state() });
      }
      frame.remove();
      sessionStorage.clear();
    }
  return out;
}

test(
  'a page with a missing file reloads once by itself, then offers a button',
  { skip: !browser && 'no Chrome' },
  async (t) => {
    const result = await inBrowser(t, measure);
    assert.ok(Array.isArray(result), String(result));
    assert.equal(result.length, 4 * 4 + 1);
    for (const r of result) {
      const what = JSON.stringify(r);
      assert.equal(r.loads, r.name === 'button' ? 3 : r.name ? 2 : 1, what);
      assert.equal(r.box, !!r.lasting, what);
      if (!r.lasting) assert.ok(r.ready && r.cards, what);
    }
  },
);
