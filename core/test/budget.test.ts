// The budgets of D-054 §4 (S2, QCalc実装2, 12-20): the core's script loaded at every start, and the index of the names of the symbols
// built when the first name is typed. Measured 12-20: qalc-core.js 158,773 bytes (150,145 before S2); the page's keys drawn 272 ms after
// the start, the median of 5 loads, the same before and after S2 (the page of symbols is made when it is shown).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import { nameIndex, LANGS } from '../src/symbols.ts';

test('the core script app/assets/qalc-core.js stays under 200,000 bytes', () => {
  const n = statSync(new URL('../../app/assets/qalc-core.js', import.meta.url)).size;
  assert.ok(n < 200000, n + ' bytes');
});

test('the index of the names of the symbols: each of the 10 languages built within 50 ms (the first call builds it; this file runs alone)', () => {
  for (const l of LANGS) {
    const t0 = performance.now(), a = nameIndex(l), ms = performance.now() - t0;
    assert.ok(ms < 50, l + ' ' + ms.toFixed(1) + ' ms');
    assert.ok(a.length > 100, l + ' ' + a.length);
  }
});
