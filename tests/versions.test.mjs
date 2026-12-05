import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { computeStamps, DIST } from '../tools/stamp-versions.mjs';

test('every local ?v= cache-busting version matches the current file contents', () => {
  const stale = Object.entries(computeStamps())
    .filter(([, s]) => s.current !== s.stamped)
    .map(([file]) => path.relative(DIST, file));
  assert.deepEqual(stale, [], 'run `npm run stamp`');
});
