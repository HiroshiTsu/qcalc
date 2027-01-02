// What is read as one in the answers of the tools (2.6.0, D-275): the line is not broken inside it. The text put together again is the text given.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { piecesOf, halves, type Part } from '../src/pieces.ts';

const back = (parts: readonly Part[]) => parts.map((x) => (typeof x === 'string' ? x : 'up' in x ? '^' + x.up : '')).join('');
const kept = (t: string, cell = false) => { const p = piecesOf(t, cell); assert.equal(p.map((x) => back(x.parts)).join(''), t); return p.filter((x) => x.keep).map((x) => back(x.parts)); };
const ups = (t: string) => piecesOf(t, false).flatMap((x) => x.parts).flatMap((x) => (typeof x === 'object' && 'up' in x ? [x.up] : []));

test('a number with its sign, its name and its unit', () => {
  assert.deepEqual(kept('x = 64/49, y = 167/49, z = −13/7, w = 2/49'), ['x = 64/49,', 'y = 167/49,', 'z = −13/7,', 'w = 2/49']);
  assert.deepEqual(kept('くもり ≈ 0.205\u200903, 大雨 ≈ 0.080\u2009032'), ['くもり ≈ 0.205\u200903,', '大雨 ≈ 0.080\u2009032']);
  assert.deepEqual(kept('1 h 15 min 51 s'), ['1 h', '15 min', '51 s']);
  assert.deepEqual(kept('a · b = −59.862, θ ≈ 92.6279°'), ['a · b = −59.862,', 'θ ≈ 92.6279°']);
  assert.deepEqual(kept('0 Hz：|X| = 12.125'), ['0 Hz：', '|X| = 12.125']);
  assert.deepEqual(kept('≈ 12,700,000,000 年'), ['≈ 12,700,000,000 年']);
  assert.deepEqual(kept('10000 × 9, 5000 × 1'), ['10000 × 9,', '5000 × 1']);
  assert.deepEqual(kept('42 and 7.5'), []); // (one number has nothing to be kept with)
});
test('brackets, points, dates', () => {
  assert.deepEqual(kept('x ≈ 2.09 （12 ステップ後）'), ['x ≈ 2.09', '（12 ステップ後）']);
  assert.deepEqual(kept('1 − β ≈ 0.9494（β ≈ 0.050）'), ['β ≈ 0.9494', '（β ≈ 0.050）']);
  assert.deepEqual(kept('d ≈ 158.575 (H ≈ (23.6928, 262.841), P'), ['d ≈ 158.575', '(H ≈ (23.6928, 262.841),']);
  assert.deepEqual(kept('P(6.25) = 244.1'), []); // (a name with its brackets is not taken apart)
  assert.deepEqual(kept('2026-12-06T18:11:00+09:00', true), ['2026-12-06T18:11:00+09:00']);
});
test('a cell: nothing wide, nothing in words alone', () => {
  assert.deepEqual(kept('Fehler (gespeichert − eingegeben)', true), []);
  assert.deepEqual(kept('420/457 ≈ 0.919\u2009037', true), ['420/457', '≈ 0.919\u2009037']);
  assert.deepEqual(kept('≈ (0.697\u2009029, 0.110\u2009858, 0.442\u2009424, 0.553\u2009283)', true).slice(0, 1), ['≈ (0.697\u2009029,']);
  assert.equal(halves('約 3 個'), 7);
});
test('powers', () => {
  assert.deepEqual(ups('p ≈ 4.225 × 10^−11'), ['−11']);
  assert.deepEqual(ups('2^16 = 65,536 and x^3 + 2x^2, (a + b)^2, 2^n'), ['16', '3', '2', '2', 'n']);
  assert.deepEqual(ups('10^301,000,000'), ['301,000,000']);
  assert.deepEqual(ups('e^(−x), [^a-z], a ^ b, 0xFF^0x0F, x^2y'), []);
});
test('an address of IPv6 is broken after a colon, its prefix stays', () => {
  const p = piecesOf('2001:db8:4a0:12ff:0:ab:cdef:2b/56', false).flatMap((x) => x.parts);
  assert.equal(back(p), '2001:db8:4a0:12ff:0:ab:cdef:2b/56');
  assert.equal(p.filter((x) => typeof x === 'object' && 'brk' in x).length, 8);
  assert.ok(p.includes('2b/56'));
});
