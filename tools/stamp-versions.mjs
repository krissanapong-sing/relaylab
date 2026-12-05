#!/usr/bin/env node
// Rewrites the `?v=` cache-busting query on every local .js/.css reference in dist/
// (imports, dynamic imports, href=, src=) to a hash of the referenced file's content.
//
// The hash covers the file AND everything it imports, directly or indirectly, so changing
// a deeply nested module also changes the URL of every module that leads to it. Browsers
// then never mix a fresh file with a stale cached importer.
//
// Files under dist/vendor/ are left unversioned so all importers share one module instance.
//
// It also writes the offline file list and cache VERSION into dist/sw.js.
//
//   node tools/stamp-versions.mjs          rewrite the files
//   node tools/stamp-versions.mjs --check  exit 1 if any version is out of date
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const DIST = fileURLToPath(new URL('../dist/', import.meta.url));
const VENDOR = path.join(DIST, 'vendor') + path.sep;
const SW = path.join(DIST, 'sw.js');
const REF =
  /(\bfrom\s*|\bimport\s*\(?\s*|\b(?:href|src)\s*=\s*)(['"])((?:\.\/)?[\w\-/.]+?\.(?:js|css))(?:\?v=[\w.\-]*)?\2/g;

function sourceFiles(dir = DIST) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return full + path.sep === VENDOR ? [] : sourceFiles(full);
    return /\.(html|js|css)$/.test(entry.name) ? [full] : [];
  });
}

// The local, non-vendor file a reference points to, or null if it should be left alone.
function target(fromFile, ref) {
  const full = path.resolve(path.dirname(fromFile), ref);
  if (!full.startsWith(DIST) || full.startsWith(VENDOR) || !existsSync(full)) return null;
  return full;
}

function rewrite(file, content, versionOf) {
  return content.replace(REF, (match, prefix, quote, ref) => {
    const full = target(file, ref);
    if (!full) return match;
    const version = versionOf(full);
    return prefix + quote + ref + (version ? '?v=' + version : '') + quote;
  });
}

// Returns { file: { current, stamped } } for every source file in dist/.
export function computeStamps() {
  const files = sourceFiles();
  const current = new Map(files.map((f) => [f, readFileSync(f, 'utf8')]));
  const normalized = new Map(files.map((f) => [f, rewrite(f, current.get(f), () => '')]));
  const deps = new Map(
    files.map((f) => [
      f,
      [...current.get(f).matchAll(REF)].map((m) => target(f, m[3])).filter(Boolean),
    ]),
  );
  const versions = new Map();
  const versionOf = (file) => {
    if (versions.has(file)) return versions.get(file);
    const seen = new Set();
    const stack = [file];
    while (stack.length) {
      const f = stack.pop();
      if (seen.has(f)) continue;
      seen.add(f);
      stack.push(...(deps.get(f) ?? []));
    }
    const hash = createHash('sha256');
    for (const f of [...seen].sort()) {
      hash.update(path.relative(DIST, f) + '\0' + (normalized.get(f) ?? readFileSync(f)) + '\0');
    }
    const version = hash.digest('hex').slice(0, 8);
    versions.set(file, version);
    return version;
  };
  const result = Object.fromEntries(
    files.map((f) => [
      f,
      { current: current.get(f), stamped: rewrite(f, current.get(f), versionOf) },
    ]),
  );
  if (result[SW]) result[SW].stamped = precacheBlock(result, versionOf);
  return result;
}

// Every file in dist/ the service worker should save for offline use, as the URL pages request.
function allFiles(dir = DIST) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? allFiles(full) : [full];
  });
}

// Fills the GENERATED block of dist/sw.js: the precache URL list and a VERSION that changes
// whenever any file changes, so browsers install the new service worker and refresh the cache.
function precacheBlock(result, versionOf) {
  const files = allFiles()
    .filter((f) => f !== SW && !/\.(txt|md)$/.test(f))
    .sort();
  const hash = createHash('sha256');
  const urls = files.map((f) => {
    const rel = path.relative(DIST, f).split(path.sep).join('/');
    hash.update(rel + '\0' + (result[f]?.stamped ?? readFileSync(f)) + '\0');
    const versioned = /\.(js|css)$/.test(f) && !f.startsWith(VENDOR);
    return versioned ? rel + '?v=' + versionOf(f) : rel;
  });
  const block = [
    '// BEGIN GENERATED',
    `const VERSION = '${hash.digest('hex').slice(0, 8)}';`,
    'const PRECACHE = [',
    ...urls.map((u) => `  '${u}',`),
    '];',
    '// END GENERATED',
  ].join('\n');
  const sw = result[SW].stamped;
  const start = sw.indexOf('// BEGIN GENERATED');
  const end = sw.indexOf('// END GENERATED') + '// END GENERATED'.length;
  if (start < 0 || end < start) throw new Error('dist/sw.js is missing its GENERATED markers');
  return sw.slice(0, start) + block + sw.slice(end);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const check = process.argv.includes('--check');
  const stale = Object.entries(computeStamps()).filter(([, s]) => s.current !== s.stamped);
  for (const [file, s] of stale) {
    const rel = path.relative(process.cwd(), file);
    if (check) console.error('out of date: ' + rel);
    else {
      writeFileSync(file, s.stamped);
      console.log('stamped: ' + rel);
    }
  }
  if (check && stale.length) {
    console.error('\nRun `npm run stamp` to update the ?v= versions.');
    process.exit(1);
  }
  if (!stale.length) console.log('All versions are up to date.');
}
