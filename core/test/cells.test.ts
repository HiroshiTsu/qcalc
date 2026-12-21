// Unit tests of readCell (core/src/numbers.ts, 2.2.1 stage 4a): the answers of statPlain of the page before it was moved (ffe593b8),
// recorded in cells.golden.json in four number formats, and what the table of the statistics needs of them.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readCell, decEq, type NumberFormat } from '../src/numbers.ts';

const golden = JSON.parse(readFileSync(new URL('./cells.golden.json', import.meta.url), 'utf8')) as { formats: Record<string, NumberFormat>; answers: Record<string, [unknown, string | null][]> };

test('readCell gives what statPlain gave (cells.golden.json, ffe593b8), in four number formats', () => {
  for (const [k, nf] of Object.entries(golden.formats)) for (const [cell, want] of golden.answers[k]) assert.equal(readCell(cell, nf), want, k + ' ' + JSON.stringify(cell));
  for (const [cell, want] of golden.answers.others) assert.equal(readCell(cell, golden.formats.dot), want, JSON.stringify(cell));
});

test('readCell keeps every digit: two integers one number of JavaScript apart, 200 nines, an exponent', () => {
  const DOT = { dec: '.', group: ',' };
  assert.equal(readCell('9007199254740993', DOT), '9007199254740993');
  assert.notEqual(readCell('9007199254740993', DOT), readCell('9007199254740992', DOT));
  assert.equal(readCell('9'.repeat(200), DOT), '9'.repeat(200));
  // (the decimals typed kept with their zeros once the groups are taken out, in both formats)
  assert.equal(readCell('1,234.50', DOT), '1234.50');
  assert.equal(readCell('1.234,50', { dec: ',', group: '.' }), '1234.50');
  assert.ok(decEq(readCell('1.50E+8', DOT) as string, '150000000'));
});
