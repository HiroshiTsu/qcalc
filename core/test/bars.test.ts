// core/src/symbols.ts, barsOf (fix/draw-bars-221): which bars are the two of an absolute value.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { linear } from './linear.ts';
import { barsOf, readSymbols } from '../src/symbols.ts';
import { beforeNumber } from '../src/functions.ts';
import { readForms } from '../src/forms.ts';
// the pairs shown: the inside of each, in the order of the opening bars (a missing closing bar: …)
const inside = (s: string): string[] | null => { const { pairs, plain } = barsOf(s); return plain ? pairs.map((p) => [p.a, p.b]).sort((x, y) => x[0] - y[0]).map(([a, b]) => (b < 0 ? s.slice(a + 1) + '…' : s.slice(a + 1, b))) : null; };
test('BR1 the two bars of an absolute value', () => {
  for (const [s, want] of [['|x|', ['x']], ['2|-3|+1', ['-3']], ['|x|y|z|', ['x', 'z']], ['|x-|y||', ['x-|y|', 'y']], ['||x|-1|', ['|x|-1', 'x']], ['|x| |y|', ['x', 'y']], ['|x||y|', ['x', 'y']], ['ln|-8|', ['-8']], ['√|-16|', ['-16']],
    ['|ln|x||', ['ln|x|', 'x']], ['|sin²|x||', ['sin²|x|', 'x']], ['|2 mod |x||', ['2 mod |x|', 'x']], ['2|x|y', ['x']], ['(|x|)|y|', ['x', 'y']], ['|(x|y|)|', ['(x|y|)', 'y']], ['x²|y|!', ['y']], ['5%|x|', ['x']], ['| x |', [' x ']],
    ['3|(1)|2', ['(1)']], ['3|2x|', ['2x']], ['2|3|', ['3']], ['|2|3', ['2']], ['π|x|', ['x']], ['|\\x|', ['\\x']], ['|x', ['x…']], ['2×|x', ['x…']], ['|x-|y|', ['x-|y|…', 'y']], ['1+1', []], ['', []]] as [string, string[]][]) assert.deepEqual(inside(s), want, s);
});
test('BR2 no absolute value: or, a norm, bars that do not pair', () => {
  for (const s of ['x|y', '5|3|1', '5 | 3 | 1', '5|0x1F|1', 'true||false', '5||3', '||x||', '||[3, 4]||', '2||x||', '(|x)|', '(x|)', '|x]|', '|', 'x|', '||', '2|3|4|5']) assert.equal(inside(s), null, s);
});
test('BR3 in a time that grows with the length', () => { assert.equal(barsOf('|' + '9'.repeat(200000) + '|').pairs.length, 1); assert.equal(barsOf('|x|+'.repeat(20000) + '1').pairs.length, 20000); assert.equal(readSymbols('log₂|x|+'.repeat(3000) + '1'), 'log(|x|, 2)+'.repeat(3000) + '1'); linear('|x|+…', 5000, (n) => { barsOf('|x|+'.repeat(n)); }); linear('log₂|x|+…', 500, (n) => { readSymbols('log₂|x|+'.repeat(n)); }); });
// ((fix/bars-joined-221) one place, barsOf, read by forms.ts: ln|x|² is ln(|x|²), as ln x² (the reviewer, 12-22 21:16), and ln|x|y is ln(|x|)·y, as after
// brackets; the other two are only brackets more. The values: tests/reading/decided.cjs)
test('BR4 written for the engine', () => {
  for (const [s, want] of [['2|-3|+1', '2abs(-3)+1'], ['x|y|', 'x(abs(y))'], ['1/x|y|²', '1/x(abs(y))²'], ['ln|-8|', 'ln(abs(-8))'], ['ln|-8|²', 'ln(abs(-8)²)'], ['ln|x|y', 'ln(abs(x))y'], ['ln|x| y', 'ln(abs(x)) y'], ['sin²|x|', 'sin²(abs(x))'], ['√|-16|', '√(abs(-16))'], ['x²|y|', 'x²abs(y)'],
    ['|x-|y||', 'abs(x-abs(y))'], ['|ln|x||', 'abs(ln(abs(x)))'], ['ln |x|', 'ln (abs(x))'], ['|x', 'abs(x'], ['ln|x', 'ln(abs(x'], ['x|y', 'x|y'], ['5|3|1', '5|3|1'], ['||x||', '||x||'], ['2+3', '2+3'], ['xln|y|', 'xln(abs(y))'], ['\\x|y|', '\\x(abs(y))']]) assert.equal(readForms(s), want, s);
});
test('BR5 the name that a number runs into', () => { for (const [n, want] of [['ln2', 'ln'], ['xln25', 'xln'], ['log2', ''], ['log23', 'log'], ['ln', ''], ['ln2x', ''], ['2', ''], ['x_2', '']]) assert.equal(beforeNumber(n), want, n); });
test('BR6 an operand whose second bar is not typed yet is none for readSymbols (readForms closes it first)', () => { for (const t of ['log₂|x', '∜|x', 'log₂|x + 1']) assert.equal(readSymbols(t), t, t); });
