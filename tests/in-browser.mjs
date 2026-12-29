import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, createReadStream } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createServer } from 'node:http';
import { once } from 'node:events';

// Use a real layout engine without adding a package. CHROME_BIN also supports
// nonstandard installs. Each iframe has its own CSS viewport and runs the app.
export const browser = [
  process.env.CHROME_BIN,
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  process.env.ProgramFiles + '/Google/Chrome/Application/chrome.exe',
  process.env['ProgramFiles(x86)'] + '/Google/Chrome/Application/chrome.exe',
  process.env.LOCALAPPDATA + '/Google/Chrome/Application/chrome.exe',
].find((p) => p && existsSync(p));

// Runs main (with its helpers) on an empty page of the served site and returns its result.
export async function inBrowser(t, main, ...helpers) {
  const profile = mkdtempSync(join(tmpdir(), 'relaylab-layout-'));
  const { promise, resolve, reject } = Promise.withResolvers();
  const server = createServer((req, res) => {
    const path = new URL(req.url, 'http://localhost').pathname;
    if (path === '/') {
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      return res.end(
        '<!doctype html><body><script>' +
          helpers.map(String).join(';') +
          ';(' +
          main.toString() +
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
    // a test can make one file fail: document.cookie = 'missing=<name>'
    const missing = /(?:^|; )missing=([\w.-]+)/.exec(req.headers.cookie ?? '')?.[1];
    if (missing && path === '/' + missing) return res.writeHead(404).end();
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
    // Chrome's helper processes can still write here after the main one exits. A leftover
    // temp folder says nothing about the page, so it must not fail the layout test.
    try {
      rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
    } catch (e) {
      if (!['ENOTEMPTY', 'EBUSY', 'EPERM'].includes(e.code)) throw e;
      t.diagnostic(`Temp folder not removed: ${e.code}`);
    }
  });
  return JSON.parse(await promise);
}
