// core/src/bars.ts (fix/draw-bars-221): which bars are the two of an absolute value.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { barPairs, readBars } from '../src/bars.ts';
// the pairs shown: the inside of each, in the order of the opening bars (a missing closing bar: …)
const inside = (s: string): string[] | null => { const p = barPairs(s); return p && p.map(([a, b]) => (b < 0 ? s.slice(a + 1) + '…' : s.slice(a + 1, b))); };
test('BR1 the two bars of an absolute value', () => {
  for (const [s, want] of [['|x|', ['x']], ['2|-3|+1', ['-3']], ['|x|y|z|', ['x', 'z']], ['|x-|y||', ['x-|y|', 'y']], ['||x|-1|', ['|x|-1', 'x']], ['|x| |y|', ['x', 'y']], ['|x||y|', ['x', 'y']], ['ln|-8|', ['-8']], ['√|-16|', ['-16']],
    ['|ln|x||', ['ln|x|', 'x']], ['|sin²|x||', ['sin²|x|', 'x']], ['|2 mod |x||', ['2 mod |x|', 'x']], ['2|x|y', ['x']], ['(|x|)|y|', ['x', 'y']], ['|(x|y|)|', ['(x|y|)', 'y']], ['x²|y|!', ['y']], ['5%|x|', ['x']], ['| x |', [' x ']],
    ['3|(1)|2', ['(1)']], ['3|2x|', ['2x']], ['2|3|', ['3']], ['|2|3', ['2']], ['π|x|', ['x']], ['|\\x|', ['\\x']], ['|x', ['x…']], ['2×|x', ['x…']], ['|x-|y|', ['x-|y|…', 'y']], ['1+1', []], ['', []]] as [string, string[]][]) assert.deepEqual(inside(s), want, s);
});
test('BR2 no absolute value: or, a norm, bars that do not pair', () => {
  for (const s of ['x|y', '5|3|1', '5 | 3 | 1', '5|0x1F|1', 'true||false', '5||3', '||x||', '||[3, 4]||', '2||x||', '(|x)|', '(x|)', '|x]|', '|', 'x|', '||', '2|3|4|5']) assert.equal(inside(s), null, s);
});
test('BR3 in a time that grows with the length', () => { const t0 = Date.now(); assert.equal((barPairs('|' + '9'.repeat(200000) + '|') || []).length, 1); assert.equal((barPairs('|x|+'.repeat(20000) + '1') || []).length, 20000); assert.ok(Date.now() - t0 < 2000); });
test('BR4 written for the engine', () => {
  for (const [s, want] of [['2|-3|+1', '2abs(-3)+1'], ['x|y|', 'x(abs(y))'], ['1/x|y|²', '1/x(abs(y))²'], ['ln|-8|', 'ln(abs(-8))'], ['ln|-8|²', 'ln abs(-8)²'], ['ln|x|y', 'ln abs(x)y'], ['ln|x| y', 'ln(abs(x)) y'], ['sin²|x|', 'sin²(abs(x))'], ['√|-16|', '√abs(-16)'], ['x²|y|', 'x²abs(y)'],
    ['|x-|y||', 'abs(x-abs(y))'], ['|ln|x||', 'abs(ln(abs(x)))'], ['ln |x|', 'ln abs(x)'], ['|x', 'abs(x'], ['ln|x', 'ln(abs(x'], ['x|y', 'x|y'], ['5|3|1', '5|3|1'], ['||x||', '||x||'], ['2+3', '2+3'], ['xln|y|', 'xln(abs(y))'], ['\\x|y|', '\\x(abs(y))']]) assert.equal(readBars(s), want, s);
});
