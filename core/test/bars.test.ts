// core/src/symbols.ts, barsOf (fix/draw-bars-221): which bars are the two of an absolute value.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { linear } from './linear.ts';
import { barsOf, readSymbols, useDefined } from '../src/symbols.ts';
import { beforeNumber } from '../src/functions.ts';
import { readForms, unclearBars } from '../src/forms.ts';
// the pairs shown: the inside of each, in the order of the opening bars (a missing closing bar: …)
const inside = (s: string): string[] | null => { const { pairs, plain } = barsOf(s); return plain ? pairs.map((p) => [p.a, p.b]).sort((x, y) => x[0] - y[0]).map(([a, b]) => (b < 0 ? s.slice(a + 1) + '…' : s.slice(a + 1, b))) : null; };
test('BR1 the two bars of an absolute value', () => {
  for (const [s, want] of [['|x|', ['x']], ['2|-3|+1', ['-3']], ['|x-|y||', ['x-|y|', 'y']], ['||x|-1|', ['|x|-1', 'x']], ['|x| |y|', ['x', 'y']], ['|x||y|', ['x', 'y']], ['ln|-8|', ['-8']], ['√|-16|', ['-16']],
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
    ['|x-|y||', 'abs(x-abs(y))'], ['|ln|x||', 'abs(ln(abs(x)))'], ['ln |x|', 'ln(abs(x))'], ['|x', 'abs(x'], ['ln|x', 'ln(abs(x'], ['x|y', 'x|y'], ['5|3|1', '5|3|1'], ['||x||', '(||x||)'], ['2+3', '2+3'], ['xln|y|', 'xln(abs(y))'], ['\\x|y|', '\\x(abs(y))']]) assert.equal(readForms(s), want, s);
});
test('BR5 the name that a number runs into', () => { for (const [n, want] of [['ln2', 'ln'], ['xln25', 'xln'], ['log2', ''], ['log23', 'log'], ['ln', ''], ['ln2x', ''], ['2', ''], ['x_2', '']]) assert.equal(beforeNumber(n), want, n); });
test('BR6 an operand whose second bar is not typed yet is none for readSymbols (readForms closes it first)', () => { for (const t of ['log₂|x', '∜|x', 'log₂|x + 1']) assert.equal(readSymbols(t), t, t); });
// NG-9, NG-10 (fix/bars-nested-221): one in another right after a value; the same bars in two ways of another value are not worked out (the reviewer, 12-23)
// (a + right after a bar that would open is counted twice: nobody writes |+2| after a value)
test('BR7 one absolute value in another, and bars that pair in two ways', () => {
  for (const [s, want] of [['2||-3|-5|', '2abs(abs(-3)-5)'], ['x||-3|-5|', 'x(abs(abs(-3)-5))'], ['(2)||-3|-5|', '(2)abs(abs(-3)-5)'], ['|2|-3||', 'abs(2abs(-3))'], ['|x+2|-3||', 'abs(x+2abs(-3))'], ['|2|x|+1|', 'abs(2abs(x)+1)'], ['||x||y||', 'abs(abs(x)abs(y))'],
    ['|x|+2|y|', 'abs(x)+2abs(y)'], ['|2 |-3|+1|', 'abs(2 abs(-3)+1)'], ['|2|-3|+1|', 'abs(2abs(-3)+1)'], ['|-1|+2|-3|', 'abs(-1)+2abs(-3)'], ['| x |+2| y |', 'abs( x )+2abs( y )'], ['a||b', 'a||b']]) { assert.equal(readForms(s), want, s); assert.equal(unclearBars(s), null, s); }
  for (const [s, first, second] of [['|x|y|z|', 'abs(x)y(abs(z))', 'abs(x(abs(y))z)'], ['1+(|-2|-3|-4|)', '1+(abs(-2)-3abs(-4))', '1+(abs(-2abs(-3)-4))']]) { assert.deepEqual(unclearBars(s), { typed: s, first, second }, s); assert.equal(barsOf(s).plain, false, s); }
  const deep = '|1+'.repeat(12) + 'x' + '|'.repeat(12); assert.equal(readForms(deep), 'abs(1+'.repeat(12) + 'x' + ')'.repeat(12)); assert.equal(readForms('|1+' + deep + '|'), 'abs(1+' + readForms(deep) + ')');
  linear('|2|x|+1|+…', 2000, (n) => { barsOf('|2|x|+1|+'.repeat(n) + '1'); });
});
test('BR8 the ends of the rules of BR7', () => {
  for (const [s, want] of [['|2 |-3|-4|', 'abs(2 abs(-3)-4)'], ['|x|+2|y|+|z', 'abs(x)+2abs(y)+abs(z'], ['5|3|1|', '5|3|1|'], ['|2|·3||', 'abs(2)·3||'], ['||x||+|y', '(||x||)+abs(y'], ['2|x |+|y', '2|x |+abs(y'], ['|x|·y|z|', 'abs(x)·y(abs(z))'], ['1+'.repeat(40) + '|-1|+2|-3|', '1+'.repeat(40) + 'abs(-1)+2abs(-3)'],
    ['|1+'.repeat(10) + '2||3|-5|' + '|'.repeat(10), 'abs(1+'.repeat(10) + '2abs(abs(3)-5)' + ')'.repeat(10)]]) assert.equal(readForms(s), want, s);
  assert.equal(barsOf('1+1').unclear, false);
  assert.deepEqual(barsOf('|||x|||').pairs.map((p) => [p.a, p.b, p.norm]).sort(), [[0, 6, true], [2, 4, false]]);
  assert.equal(readSymbols('log₂ 2|3'), 'log(2, 2)|3');
  useDefined(() => ['xln']);
  try { for (const far of ['', '1+'.repeat(40)]) assert.equal(barsOf(far + 'xln|y|').pairs[0].head, false, far); } finally { useDefined(null); }
  assert.equal(barsOf('1+'.repeat(40) + 'xln|y|').pairs[0].head, true);
});
// NG-22 (fix/bars-end-221): the norm with an operand on both sides, or a sign after it, was read as "or" (2||2|| - 2% was 1), and bars with a space after the last one from the left
test('BR9 bars that end together, with something after them', () => {
  for (const [s, want] of [['|2 |5.13|| 3', 'abs(2 abs(5.13)) 3'], ['| |x| |+1', 'abs( abs(x) )+1'], ['2||2|| - 2%', '2(||2||) - 2%'], ['2 ||2|| - 2', '2 (||2||) - 2'], ['||2|| ||2| - 2|', '(||2||) abs(abs(2) - 2)'], ['||2|| 3', '(||2||) 3'], ['2||2||||3||', '2(||2||)(||3||)'],
    ['2||[3,4]||', '2(||[3,4]||)'], ['y=2||x||+1', 'y=2(||x||)+1'], ['x>1||y>2||z>3', 'x>1||y>2||z>3'], ['true||false||true', 'true||false||true'], ['x||y!=1||z', 'x||y!=1||z'], ['x||a&&b||z', 'x||a&&b||z'], ['||x>1||', '(||x>1||)']]) { assert.equal(readForms(s), want, s); assert.equal(unclearBars(s), null, s); }
  for (const [s, first, second] of [['x||y||z', 'x(||y||)z', 'x or y or z'], ['|1+2||-3|-5||', 'abs(1+2)abs(-3abs(-5))', 'abs(1+2abs(abs(-3)-5))'], ['2||2|| 3', '2(||2||) 3', '2 or 2 or 3'], ['||w|| + x||y||z', '(||w||) + x(||y||)z', '(||w||) + x or y or z']]) assert.deepEqual(unclearBars(s), { typed: s, first, second }, s);
});
