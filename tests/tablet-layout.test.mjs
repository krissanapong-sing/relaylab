import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, createReadStream } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createServer } from 'node:http';
import { once } from 'node:events';

// Use a real layout engine without adding a package. CHROME_BIN also supports
// nonstandard installs. Each iframe has its own CSS viewport and runs the app.
const browser = [
  process.env.CHROME_BIN,
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  process.env.ProgramFiles + '/Google/Chrome/Application/chrome.exe',
  process.env['ProgramFiles(x86)'] + '/Google/Chrome/Application/chrome.exe',
  process.env.LOCALAPPDATA + '/Google/Chrome/Application/chrome.exe',
].find((p) => p && existsSync(p));

async function measure() {
  const results = [];
  const { example } = await import('./hydraulic-examples.js');
  const { STORE } = await import('./hydraulic-model.js');
  // A student draft using the same parts as the examples, with a coil conflict.
  const draft = example('reducing');
  draft.components.find((c) => c.label === '2V1').leftCoil = 'Y1';
  localStorage.setItem(STORE, JSON.stringify(draft));
  for (const width of [810, 1080])
    for (const name of ['index', 'fundamentals', 'pneumatics', 'hydraulics']) {
      const frame = document.createElement('iframe');
      frame.width = width;
      frame.height = 1890 - width;
      frame.src = name + '.html';
      await new Promise((resolve) => {
        frame.onload = resolve;
        document.body.append(frame);
      });
      const doc = frame.contentDocument;
      const get = (id) => doc.getElementById(id);
      const check = (ok, what) => {
        if (!ok) throw Error(name + ' ' + width + ' ' + what);
      };
      const box = (e) => e.getBoundingClientRect();
      const size = (e) => {
        const b = box(e);
        check(
          b.width >= 44 && b.height >= 44,
          (e.id || e.dataset.action) + ' ' + b.width + 'x' + b.height,
        );
      };
      check(
        frame.contentWindow.innerWidth === width &&
          frame.contentWindow.innerHeight === 1890 - width,
        'viewport',
      );
      for (const id of ['themeBtn', 'examplesBtn', 'helpBtn']) {
        const primary = get(id);
        if (width === 1080 || box(primary).width) size(primary);
      }
      if (name !== 'pneumatics') size(get('logToggle'));
      if (name === 'hydraulics') {
        check(
          get('coilMessages').textContent.includes('ชื่อโซลินอยด์ซ้ำกับ 1V1'),
          'duplicate missing from log',
        );
        check(doc.querySelector('[data-wire] path[stroke-dasharray="3 3"]'), 'solid student drain');
      }
      const toggle = async () => {
        const menu = get('moreMenu');
        await new Promise((resolve) => {
          menu.addEventListener('toggle', resolve, { once: true });
          menu.querySelector('summary').click();
        });
      };
      await toggle();
      for (const id of ['themeBtn', 'examplesBtn', 'helpBtn'])
        size(doc.querySelector('[data-action="' + id + '"]'));
      await toggle();

      if (name === 'hydraulics' || name === 'pneumatics') {
        get('examplesBtn').click();
        doc
          .querySelector(
            name === 'hydraulics' ? '[data-example="holding"]' : '[data-example="single"]',
          )
          .click();
        if (get('inspectorToggle').getAttribute('aria-expanded') !== 'true')
          get('inspectorToggle').click();
        if (get('pinInspector').getAttribute('aria-pressed') === 'true')
          get('pinInspector').click();
        const close = get('collapseInspector');
        check(box(close).width > 0, 'inspector is closed');
        const reachable = (e) => {
          const b = box(e);
          check(
            e.contains(doc.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2)),
            e.id + ' covered',
          );
        };
        reachable(close);
        if (name === 'hydraulics') {
          const back = get('backToDraft');
          size(back);
          check(
            box(back).right <= box(get('inspectorPanel')).left,
            'My circuit overlaps inspector',
          );
          reachable(back);
        } else {
          // Pneumatics places My circuit inside the modal, not on the canvas.
          get('examplesBtn').click();
          const draft = get('draftBtn');
          draft.scrollIntoView({ block: 'center' });
          size(draft);
          const a = box(close),
            b = box(draft);
          check(
            b.right <= a.left || b.bottom <= a.top || b.top >= a.bottom,
            'My circuit overlaps close',
          );
          reachable(draft);
        }
      }
      results.push(name + ' ' + width);
      frame.remove();
    }
  return results;
}

test(
  'tablet targets and example return controls in portrait and landscape',
  { skip: !browser && 'Set CHROME_BIN to run layout tests', timeout: 60000 },
  async (t) => {
    const profile = mkdtempSync(join(tmpdir(), 'relaylab-layout-'));
    const { promise, resolve, reject } = Promise.withResolvers();
    const server = createServer((req, res) => {
      const path = new URL(req.url, 'http://localhost').pathname;
      if (path === '/') {
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        return res.end(
          '<!doctype html><body><script>(' +
            measure.toString() +
            ')().catch(String).then(result=>fetch("/result",{method:"POST",body:JSON.stringify(result)}))</script>',
        );
      }
      if (path === '/result' && req.method === 'POST') {
        let body = '';
        req
          .on('data', (chunk) => (body += chunk))
          .on('end', () => {
            res.end();
            resolve(body);
          });
        return;
      }
      const mime = {
        js: 'text/javascript',
        css: 'text/css',
        html: 'text/html',
        svg: 'image/svg+xml',
        json: 'application/json',
        woff2: 'font/woff2',
      };
      const ext = path.split('.').pop();
      if (!/^\/[\w/-]+\.[\w]+$/.test(path) || !Object.hasOwn(mime, ext))
        return res.writeHead(404).end();
      res.setHeader('Content-Type', mime[ext]);
      createReadStream(new URL('../dist' + path, import.meta.url))
        .on('error', () => res.writeHead(404).end())
        .pipe(res);
    });
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    const child = spawn(
      browser,
      [
        '--headless=new',
        '--no-default-browser-check',
        '--disable-background-networking',
        '--no-first-run',
        '--disable-gpu',
        '--touch-events=enabled',
        '--user-data-dir=' + profile,
        'http://127.0.0.1:' + server.address().port,
      ],
      { windowsHide: true, stdio: 'ignore' },
    );
    child.once('error', reject);
    child.once('exit', (code) => reject(Error('Browser exited ' + code)));
    t.after(async () => {
      server.close();
      server.closeAllConnections();
      if (child.exitCode === null && child.pid) {
        const closed = once(child, 'exit');
        child.kill();
        await closed;
      }
      rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
    });
    const results = JSON.parse(await promise);
    assert.ok(Array.isArray(results) && results.length === 8, JSON.stringify(results));
  },
);
