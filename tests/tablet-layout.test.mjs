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
      if (name !== 'fundamentals') {
        const loaded = () =>
          frame.contentWindow.performance
            .getEntriesByType('resource')
            .some((e) => new URL(e.name).pathname.endsWith('/how-it-works.js'));
        check(!loaded(), 'cutaway loaded at startup');
        const launch = doc.querySelector('.hi-card .hi-open');
        check(launch, 'missing cutaway button');
        launch.click();
        for (let i = 0; i < 100 && !get('hi-panel'); i++)
          await new Promise((resolve) => setTimeout(resolve, 20));
        check(loaded() && get('hi-panel')?.dataset.live === 'false', 'lazy Try it panel');
        check(
          doc.querySelector('.hi-section svg, .hi-section rect') &&
            doc.querySelector('.hi-iso svg'),
          'missing cutaway or symbol',
        );
        for (const button of doc.querySelectorAll('#hi-panel button')) size(button);
        doc.querySelector('.hi-close').click();
      }
      if (name === 'hydraulics') {
        for (const id of [
          'speed',
          'runBtn',
          'resetBtn',
          'focusToggle',
          'inspectorToggle',
          'diagramBtn',
        ]) {
          size(get(id));
          check(box(get(id)).right <= width, id + ' clipped');
        }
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
  await runExamples();
  return results;
}

async function runExamples() {
  const { EXAMPLES } = await import('./hydraulic-examples.js');
  const { STORE } = await import('./hydraulic-model.js');
  const frame = document.createElement('iframe');
  frame.width = 810;
  frame.height = 1080;
  frame.src = 'hydraulics.html';
  await new Promise((resolve) => {
    frame.onload = resolve;
    document.body.append(frame);
  });
  const win = frame.contentWindow,
    doc = frame.contentDocument;
  const saved = localStorage.getItem(STORE);
  const errors = [];
  win.addEventListener('error', (e) => errors.push(e.message));
  win.addEventListener('unhandledrejection', (e) => errors.push(String(e.reason)));
  win.console.error = (...args) => errors.push(args.join(' '));
  const get = (id) => doc.getElementById(id);
  const click = (id) => get(id).click();
  const check = (ok, msg) => {
    if (!ok) throw Error(msg);
  };
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  for (const name of Object.keys(EXAMPLES)) {
    click('examplesBtn');
    doc.querySelector('[data-example="' + name + '"]').click();
    click('runBtn');
    check(get('runBtn').title === 'Pause', name + ' Run');
    if (name === 'closed') {
      click('diagramBtn');
      const cell = () => doc.querySelector('#scene [data-cell]').dataset.cell;
      const pointer = (type) =>
        new win.PointerEvent(type, { pointerId: 7, pointerType: 'touch', bubbles: true });
      const nextFrame = () => new Promise((resolve) => win.requestAnimationFrame(resolve));
      // Let ResizeObserver refit after opening the diagram.
      await nextFrame();
      await nextFrame();
      for (const release of ['pointerup', 'pointercancel', 'pointerleave']) {
        const pad = doc.querySelector('#scene [data-act="left"]');
        const b = pad.getBoundingClientRect();
        check(b.width >= 44 && b.height >= 44, 'small actuator ' + b.width + 'x' + b.height);
        pad.dispatchEvent(pointer('pointerdown'));
        await nextFrame();
        await nextFrame();
        check(cell() === 'L', 'left press');
        get('canvas').dispatchEvent(pointer(release));
        await nextFrame();
        check(cell() === 'C', release);
      }
      const port = doc.querySelector('#scene [data-port]');
      const b = port.getBoundingClientRect();
      port.dispatchEvent(
        new win.PointerEvent('pointerdown', {
          bubbles: true,
          clientX: b.x + b.width / 2,
          clientY: b.y + b.height / 2,
        }),
      );
      check(get('status').textContent.includes('bar'), 'port probe');
    }
    const start = performance.now();
    while (
      parseFloat(get('clock').textContent) < 3 &&
      performance.now() - start < 6000 &&
      !errors.length
    )
      await wait(50);
    check(!errors.length, name + ' ' + errors.join('\n'));
    const elapsed = get('clock').textContent;
    check(parseFloat(elapsed) >= 3, name + ' stalled ' + elapsed);
    click('runBtn');
    await wait(60);
    check(get('clock').textContent === elapsed && get('runBtn').title === 'Run', name + ' Pause');
    if (name === 'closed') {
      check(doc.querySelector('#diagramPlot polyline').points.length > 40, 'diagram samples');
      click('diagramClose');
    }
    click('resetBtn');
    check(
      get('legend').hidden && get('resetBtn').disabled && !doc.querySelector('[data-act]'),
      name + ' Reset',
    );
    check(localStorage.getItem(STORE) === saved, name + ' changed autosave');
  }
  frame.remove();
}

test(
  'tablet controls in both orientations and three seconds of each running hydraulic example',
  { skip: !browser && 'Set CHROME_BIN to run layout tests', timeout: 90000 },
  async (t) => {
    const profile = mkdtempSync(join(tmpdir(), 'relaylab-layout-'));
    const { promise, resolve, reject } = Promise.withResolvers();
    const server = createServer((req, res) => {
      const path = new URL(req.url, 'http://localhost').pathname;
      if (path === '/') {
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        return res.end(
          '<!doctype html><body><script>' +
            runExamples.toString() +
            ';(' +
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
