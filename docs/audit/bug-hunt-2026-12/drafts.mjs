const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
import fs from 'node:fs';
const b = await chromium.launch({ channel: 'chrome' });
try {
  const ctx = await b.newContext(),
    p = await ctx.newPage(),
    go = (name) => p.goto('http://127.0.0.1:4173/' + name + '.html');
  await go('pneumatics');
  let key = 'relaylab-pneumatic-v1',
    get = () => p.evaluate((k) => JSON.parse(localStorage[k]), key),
    press = (id) => p.evaluate((id) => document.getElementById(id).click(), id),
    rename = (pg, t) =>
      pg.evaluate((t) => {
        let e = document.querySelector('#projectName');
        e.value = t;
        e.dispatchEvent(new Event('change'));
      }, t);
  await p.evaluate(
    async (k) =>
      (localStorage[k] = JSON.stringify((await import('/pneumatic-model.js')).example('double'))),
    key,
  );
  await p.reload();
  let q = await p.context().newPage();
  await q.goto(p.url());
  let prompts = 0;
  for (let pg of [p, q])
    pg.on('dialog', async (d) => {
      prompts++;
      await d.accept();
    });
  await rename(p, 'Work');
  await press('undoBtn');
  console.log((await get()).title);
  await press('redoBtn');
  console.log((await get()).title);
  let dl = p.waitForEvent('download', { timeout: 4000 });
  await press('exportBtn');
  let file = await (await dl).path();
  await press('runBtn');
  await p.reload();
  console.log('reload', await p.inputValue('#projectName'));
  await go('motor');
  await go('pneumatics');
  console.log('return', await p.inputValue('#projectName'));
  for (let data of ['{', JSON.stringify({ ...(await get()), version: 0 })]) {
    await p.setInputFiles('#file', {
      name: 'old.json',
      mimeType: 'application/json',
      buffer: Buffer.from(data),
    });
    await p.waitForTimeout(100);
    console.log('invalid', (await get()).title);
  }
  await p.evaluate(() => document.querySelector('[data-example="single"]').click());
  await p.setInputFiles('#file', {
    name: 'new.json',
    mimeType: 'application/json',
    buffer: Buffer.from(
      JSON.stringify({ ...(await get()), title: 'Imported', components: [], wires: [] }),
    ),
  });
  await p.waitForTimeout(200);
  console.log('import', (await get()).title, prompts, await p.isDisabled('#undoBtn'));
  await rename(q, 'Stale edit');
  console.log('stale', (await get()).title, (await get()).components.length, prompts);
  await p.setInputFiles('#file', {
    name: 'return.json',
    mimeType: 'application/json',
    buffer: fs.readFileSync(file),
  });
  await p.waitForTimeout(150);
  console.log('restore', (await get()).title);
} finally {
  await b.close();
}
