// fix/nested-log-221 (2.2.1, SY-1): a log with its base, or a fourth root, whose operand is another one, or a root. Until then log₂ log₃ 9 was sent
// as log(log(, 2) 9, 3) (∞ + 2.86i, with no word), log₂(log₃ 9) as log(log(9, 2, 3)) (1.15…, not 1), log₂ log₃x with the bases exchanged.
//   SY-01  what is sent to the engine, case by case
//   SY-02  300 nestings made at random: with and without brackets the same is sent
//   SY-03  what was right stays as it was
//   SY-07  with nothing after it, as typed
// The answers of the real engine for the same inputs: handoff/integration/fix-nested-log-221.md.
// node --test core/test/nested-log.test.ts
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { linear } from './linear.ts';
import { parse } from '../src/tree.ts';
import { forEngine } from '../src/write.ts';
// (2.2.1, S5: read by the tree and written from it; the two sides without their brackets)
const sent = (t: string): string => { const n = parse(t), e = n.k === 'other' || n.k === 'refused' ? n.why : forEngine(n); return typeof e === 'string' ? e.replace(/[()\s]/g, '') : e.other; };
const all = (list: [string, string][]): void => { for (const [typed, want] of list) assert.equal(sent(typed), sent(want), typed); };
test('SY-01 a log or a fourth root of another one', () => all([
  ['log₂ log₃ 9', 'log(log(9, 3), 2)'], ['log₂(log₃ 9)', 'log(log(9, 3), 2)'], ['log₂(log₃(9))', 'log(log(9, 3), 2)'], ['log₂ log₃x', 'log(log(x, 3), 2)'],
  ['log₂ log₃ log₁₀ x', 'log(log(log(x, 10), 3), 2)'], ['log₂ √16', 'log(√16, 2)'], ['log₂√16', 'log(√16, 2)'], ['log₂ ∛(64)', 'log(∛(64), 2)'], ['log₂ ∜256', 'log(root(256, 4), 2)'],
  ['∜∜65536', 'root(root(65536, 4), 4)'], ['∜√256', 'root(√256, 4)'], ['∜log₂ 65536', 'root(log(65536, 2), 4)'], ['log₂ 8 + log₃ 9', 'log(8, 2) + log(9, 3)'],
  ['2log₂ 8', '2log(8, 2)'], ['1.5log₂(8)', '1.5log(8, 2)'], ['log₂(8)log₃ 9', 'log(8, 2)log(9, 3)']
]));
test('SY-02 with and without brackets the same', () => {
  let r = 221;
  const next = (n: number): number => { r = (r * 1103515245 + 12345) % 2147483648; return Math.floor(r / 65536) % n; };
  const leaf = ['9', '1E4', 'x', 'sin(1)', '2.5'], sub = ['₂', '₃', '₁₀'], dec: { [k: string]: string } = { '₂': '2', '₃': '3', '₁₀': '10' };
  for (let k = 0; k < 300; k++) {
    let bare = leaf[next(5)], want = bare;
    for (let d = 1 + next(5); d; d--) {
      const b = sub[next(3)], how = next(3);
      if (how === 0) bare = 'log' + b + ' ' + bare; else if (how === 1) bare = 'log' + b + '(' + bare + ')'; else bare = 'log' + b + (/^\d/.test(bare) ? ' ' : '  ') + bare;
      want = 'log(' + want + ', ' + dec[b] + ')';
    }
    assert.equal(sent(bare), sent(want), bare);
  }
});
test('SY-03 as before', () => all([
  ['log₂ 8', 'log(8, 2)'], ['log₂(x + 1)', 'log(x + 1, 2)'], ['∜(16)', 'root((16), 4)'], ['∜16', 'root(16, 4)'], ['∜(16', '∜(16'], ['log₂(8', 'log₂(8'], ['log₂', 'log₂'], ['∜', '∜'], ['log₂ √', 'log₂ √'],
  ['xlog₂ 8', 'xlog(8, 2)'], ['2πlog₂ 8', '2πlog(8, 2)'], ['3e1log₂ 8', '3e1log(8, 2)'], ['√3e1log₂(8)', '√3e1log(8, 2)'], ['alog₂ 8', 'alog₂ 8'], ['0x3e1log₂ 8', '0x3e1log₂ 8'], ['x2log₂ 8', 'x2log₂ 8'], ['√16', '√16'], ['"log₂ log₃ 9"', '"log₂ log₃ 9"']
]));
// (and the factorial, D-137: log₂ 5! is log₂(5!))
// (the owner's decision of 12-22: until then log₂ 8² was log(8, 2)² = 9, where log₂ x² was log(x², 2) and ln 8² is ln(8²))
test('SY-05 the powers belong to what they are on', () => all([
  ['log₂ 8²', 'log(8², 2)'], ['log₂ 8^2', 'log(8^2, 2)'], ['log₂ 8**2', 'log(8**2, 2)'], ['log₂ x²', 'log(x², 2)'], ['log₂ x^2', 'log(x^2, 2)'], ['log₂ 8^2^2 + 1', 'log(8^2^2, 2) + 1'],
  ['log₂ 8^−2', 'log(8^−2, 2)'], ['log₂ 8⁻²', 'log(8⁻², 2)'], ['log₂ 8^(1/2)', 'log(8^(1/2), 2)'], ['log₂ 8^sin(1)', 'log(8^sin(1), 2)'], ['log₂ 8²^2', 'log(8²^2, 2)'], ['log₂ 8^√4', 'log(8^√4, 2)'],
  ['log₂ sin(1)²', 'log(sin(1)², 2)'], ['log₂ sin(1)^2', 'log(sin(1)^2, 2)'], ['log₂ √16²', 'log(√16², 2)'], ['log₂ log₃ 9²', 'log(log(9², 3), 2)'], ['log₂ log₃(9)²', 'log(log(9, 3)², 2)'],
  ['∜16²', 'root(16², 4)'], ['∜16^2', 'root(16^2, 4)'], ['∜x^2', 'root(x^2, 4)'], ['∜∜16²', 'root(root(16², 4), 4)'],
  ['log₂(8)²', 'log(8, 2)²'], ['log₂ (8)^2', 'log(8, 2)^2'], ['∜(16)²', 'root((16), 4)²'], ['log₂ 8 ^ 2', 'log(8, 2) ^ 2'], ['log₂ 8^', 'log(8, 2)^'], ['log₂ 8^ 2', 'log(8^ 2, 2)'], ['log₂ 5!', 'log(5!, 2)'], ['log₂ 5²!', 'log(5²!, 2)']
]));
// (a row with nothing after it stays as it was typed: the engine says what is wrong with it)
test('SY-07 roots and logs without an operand, and a bracket that does not close', () => all(['∜∜', '∜', '∜ ', 'log₂ log₃ ', 'log₂ log₃', 'log₂ ∜', '1+∜∜', 'log₂ log₃ log₅ ', '∜(16', 'log₂ (8', '2+∜∜∜'].map((t) => [t, t])));
// (SY-3, the owner's decision of 12-22; as the engine reads ln: until then log₂ 2x was (log₂ 2)·x. In SY-01, log₂ 8log₃ 9 (now the log of 8·log₃ 9)
// gave its place to log₂(8)log₃ 9)
test('SY-06 what follows with no space belongs to the operand', () => all([
  ['log₂ 2x', 'log(2x, 2)'], ['log₂ 2 x', 'log(2, 2) x'], ['log₂(2)x', 'log(2, 2)x'], ['log₂ (2)x', 'log(2, 2)x'], ['log₂ 2(3)', 'log(2(3), 2)'], ['log₂ 2(3)(4)x', 'log(2(3)(4)x, 2)'], ['log₂ 2 (3)', 'log(2, 2) (3)'],
  ['log₂ 2x^2', 'log(2x^2, 2)'], ['log₂ 2x²y', 'log(2x²y, 2)'], ['log₂ 2^3x', 'log(2^3x, 2)'], ['log₂ 2^x y', 'log(2^x, 2) y'], ['log₂ 2sin(1)', 'log(2sin(1), 2)'], ['log₂ sin(1)x', 'log(sin(1)x, 2)'], ['log₂ 2√3', 'log(2√3, 2)'], ['log₂ √(2)x', 'log(√(2)x, 2)'],
  ['log₂ 2π', 'log(2π, 2)'], ['log₂ 2∞', 'log(2∞, 2)'], ['log₂ 2\\y', 'log(2\\y, 2)'], ['log₂ \\y', 'log(\\y, 2)'], ['log₂ 2%', 'log(2%, 2)'], ['log₂ 2% + 1', 'log(2%, 2) + 1'], ['log₂ 5%3', 'log(5, 2)%3'], ['log₂ 2‰x', 'log(2‰x, 2)'], ['log₂ 9°', 'log(9°, 2)'],
  ['log₂ 2x!', 'log(2(x!), 2)'], ['log₂ 2!x', 'log(2!x, 2)'], ['log₂ 2|3|', 'log(2|3|, 2)'], ['log₂ 2x*3', 'log(2x, 2)*3'], ['log₂ 2x/3', 'log(2x, 2)/3'], ['log₂ 2x+1', 'log(2x, 2)+1'], ['log₂ 2x mod 3', 'log(2x, 2) mod 3'], ['log₂ 8mod 3', 'log(8, 2)mod 3'], ['log₂ 2x ^2', 'log(2x, 2) ^2'],
  ['log₂ 8log₃ 9', 'log(8log(9, 3), 2)'], ['log₂ log₃ 9x', 'log(log(9x, 3), 2)'], ['log₂ log₃(9)x', 'log(log(9, 3)x, 2)'], ['log₂ [2]x', 'log([2]x, 2)'], ['log₂ 2‖[3 4]‖', 'log(2norm([3 4]), 2)'],
  ['log₂ −8', 'log(−8, 2)'], ['log₂ −2x', 'log(−2x, 2)'], ['log₂ −(8)x', 'log(−(8)x, 2)'], ['log₂ - 8', 'log₂ - 8'], ['max(log₂ 2x, 1)', 'max(log(2x, 2), 1)'], ['log₂ 2x; 3', 'log(2x, 2); 3'],
  ['log₂ y2.5', 'log(y2.5, 2)'], ['log₂ 2x.5', 'log(2x.5, 2)'], ['log₂ 3%^2', 'log(3%^2, 2)'], ['log₂ 3%²', 'log(3%², 2)'],
  ['∜16x', 'root(16x, 4)'], ['∜16 x', 'root(16, 4) x'], ['∜(16)x', 'root((16), 4)x'], ['2∜16x + 1', '2root(16x, 4) + 1'], ['∜2∜16', 'root(2root(16, 4), 4)'], ['∜−16', 'root(−16, 4)']
]));
test('SY-04 long ones, in linear time', () => {
  const forms: ((n: number) => string)[] = [(n) => '√'.repeat(n) + 'log₂ 8', (n) => 'log₂ '.repeat(n) + '8', (n) => 'log₂ 8' + '^2'.repeat(n), (n) => '∜'.repeat(n), (n) => 'log₂ 2' + 'x(3)'.repeat(n), (n) => 'log₂ 2'.repeat(n), (n) => '∜2'.repeat(n), (n) => 'log₂ ' + '−'.repeat(n), (n) => '8^log₂ '.repeat(n) + '8', (n) => 'log₂ √'.repeat(n)];
  forms.forEach((f, k) => linear('SY-04 ' + k + ' ' + f(1), 5000, (n) => { sent(f(n)); }));
});
