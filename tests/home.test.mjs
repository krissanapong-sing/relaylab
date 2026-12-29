// The home page lists the four subjects and opens fast: no editor code is loaded on it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const page = (name) => readFileSync(new URL('../dist/' + name, import.meta.url), 'utf8');

test('home page links to the four subject pages and to their examples', () => {
  const html = page('index.html');
  for (const f of ['fundamentals.html', 'motor.html', 'pneumatics.html', 'hydraulics.html']) {
    assert.ok(existsSync(new URL('../dist/' + f, import.meta.url)), f);
    assert.match(html, new RegExp(`href="${f}"`));
    assert.match(html, new RegExp(`href="${f}#examples"`));
  }
  assert.doesNotMatch(html, /app\.js|three|how-it-works/);
});

test('every subject page links Motor Control to motor.html and the logo to the home page', () => {
  for (const f of ['fundamentals.html', 'motor.html', 'pneumatics.html', 'hydraulics.html']) {
    const html = page(f);
    assert.match(html, /<a class="brand" href="\.\/"/, f);
    assert.match(html, /<a href="motor\.html"[^>]*>Motor Control</, f);
    assert.doesNotMatch(html, /<a href="\.\/"[^>]*>Motor Control/, f);
  }
});

test('the home page gives the full subject names, the tabs the short ones', () => {
  const html = page('index.html'),
    js = page('home.js');
  for (const name of ['Fundamentals Electrical', 'Electric Motors and Control']) {
    assert.ok(html.includes(`<b>${name}</b>`), name);
    assert.ok(js.includes(`title: '${name}'`), name);
  }
});

test('the home page reads the same autosave keys the subject pages write', () => {
  const js = page('home.js');
  assert.match(js, /'relaylab\.current'/); // Motor Control
  assert.match(js, /'relaylab\.fundamentals\.current'/);
  assert.match(js, new RegExp("'" + 'relaylab-pneumatic-v1' + "'"));
  assert.match(js, /'relaylab\.hydraulics\.v1'/);
  assert.match(page('pneumatic-app.js'), /STORE = 'relaylab-pneumatic-v1'/);
  assert.match(page('hydraulic-model.js'), /STORE = 'relaylab\.hydraulics\.v1'/);
});

test('each subject page opens its Examples list from #examples', () => {
  for (const f of ['app.js', 'pneumatic-app.js', 'hydraulic-app.js'])
    assert.match(page(f), /location\.hash === '#examples'/, f);
});

test('home pictures exist, are small enough for a classroom and carry no lesson numbers', () => {
  const html = page('index.html'),
    pictures = [...html.matchAll(/src="(home\/[a-z]+\.webp)"/g)].map((m) => m[1]);
  assert.equal(pictures.length, 4);
  const total = pictures.reduce(
    (n, f) => n + readFileSync(new URL('../dist/' + f, import.meta.url)).length,
    0,
  );
  assert.ok(total < 300000, String(total));
  // The "continue" strip shows home/<subject>.webp.
  for (const id of ['fundamentals', 'motor', 'pneumatics', 'hydraulics'])
    assert.ok(pictures.includes(`home/${id}.webp`), id);
  assert.doesNotMatch(html, />\s*0[1-4]\s*</);
});

test('the home page opens the how-to page, whose pictures and links exist', () => {
  assert.match(page('index.html'), /href="guide\.html"/);
  const html = page('guide.html');
  const pictures = [...html.matchAll(/src="(guide\/[a-z]+\.webp)"/g)].map((m) => m[1]);
  assert.equal(pictures.length, 5);
  for (const f of pictures) assert.ok(existsSync(new URL('../dist/' + f, import.meta.url)), f);
  for (const f of ['fundamentals', 'motor', 'pneumatics', 'hydraulics'])
    assert.ok(html.includes(`href="${f}.html#examples"`), f);
});

test('iPad portrait: New circuit stays reachable while the toolbar hides it', () => {
  const css = page('bright.css');
  assert.match(
    css,
    /max-width: 940px\) \{\s*body \.toolbar \.file-actions[\s\S]{0,260}\.more-menu-items\s*\[data-action='newBtn'\][^{]*\{\s*display: block !important/,
  );
  for (const f of ['fundamentals.html', 'motor.html', 'pneumatics.html', 'hydraulics.html'])
    assert.match(page(f), /id="startOwn"/, f);
});

test('the type is served from the site, with no request to another host', () => {
  for (const f of ['home.css', 'style.css']) {
    const css = page(f);
    assert.match(css, /@import '\.\/fonts\.css/, f);
    assert.doesNotMatch(css, /googleapis/, f);
  }
  const files = [...page('fonts.css').matchAll(/url\(\.\/(fonts\/[\w-]+\.woff2)\)/g)].map(
    (m) => m[1],
  );
  assert.equal(files.length, 8);
  for (const f of files) assert.ok(existsSync(new URL('../dist/' + f, import.meta.url)), f);
});

test('the name form opens empty, so no number of the last student is left in it', () => {
  const js = page('student-name.js');
  assert.doesNotMatch(js, /<input[^>]*value=/);
  assert.match(js, /student-last/);
  assert.equal(js.match(/required/g).length, 2);
});

test('Export offers the same four choices in every subject', () => {
  const choices = (js) =>
    [...js.matchAll(/<button id="(svg|png|print|json)Export">([^<]+)/g)].map((m) => m[2].trim());
  const electric = choices(page('app.js'));
  assert.equal(electric.length, 4);
  assert.deepEqual(choices(page('export-dialog.js')), electric);
  for (const f of ['pneumatic-app.js', 'hydraulic-app.js'])
    assert.match(page(f), /showExport\(\{/, f);
});
