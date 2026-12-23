// The lists of the names of the functions (core/src/functions.ts). The list of the engine's other functions is written on 28 lines joined with "+": a
// line lost took its functions away without a word (tests/refactor/mutate-core.mjs: 5 such mutants lived, batch oo).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { BARE_NAMES, OTHER_NAMES } from '../src/functions.ts';

test('FU1 every name written in the list of the other functions is in it, once', () => {
  const src = readFileSync(new URL('../src/functions.ts', import.meta.url), 'utf8');
  const from = src.indexOf('export const OTHER_NAMES'), text = src.slice(from, src.indexOf('.trim()', from));
  const written = Array.from(text.matchAll(/'([^']*)'/g), (m) => m[1]).join('').trim().split(/\s+/);
  assert.ok(written.length > 300, String(written.length));
  assert.deepEqual([...OTHER_NAMES], written);
  assert.equal(new Set(written).size, written.length);
  assert.ok(written.every((n) => /^[A-Za-z][A-Za-z0-9_]*$/.test(n) && !BARE_NAMES.includes(n)), written.filter((n) => BARE_NAMES.includes(n)).join(' '));
});
