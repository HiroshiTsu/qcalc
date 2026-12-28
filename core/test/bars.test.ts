// core/src/symbols.ts, barsOf (fix/draw-bars-221): which bars are the two of an absolute value.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { linear } from './linear.ts';
import { barsOf, useDefined, ownWord } from '../src/symbols.ts';

import { unclearBars } from '../src/forms.ts';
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
test('BR3 in a time that grows with the length', () => { assert.equal(barsOf('|' + '9'.repeat(200000) + '|').pairs.length, 1); assert.equal(barsOf('|x|+'.repeat(20000) + '1').pairs.length, 20000); linear('|x|+…', 5000, (n) => { barsOf('|x|+'.repeat(n)); }); });
// NG-9, NG-10 (fix/bars-nested-221): one in another right after a value; the same bars in two ways of another value are not worked out (the reviewer, 12-23)
// (a + right after a bar that would open is counted twice: nobody writes |+2| after a value)
test('BR7 one absolute value in another, and bars that pair in two ways', () => {
  for (const [s, want] of [['2||-3|-5|', '2abs(abs(-3)-5)'], ['x||-3|-5|', 'x(abs(abs(-3)-5))'], ['(2)||-3|-5|', '(2)abs(abs(-3)-5)'], ['|2|-3||', 'abs(2abs(-3))'], ['|x+2|-3||', 'abs(x+2abs(-3))'], ['|2|x|+1|', 'abs(2abs(x)+1)'], ['||x||y||', 'abs(abs(x)abs(y))'],
    ['|x|+2|y|', 'abs(x)+2abs(y)'], ['|2 |-3|+1|', 'abs(2 abs(-3)+1)'], ['|2|-3|+1|', 'abs(2abs(-3)+1)'], ['|-1|+2|-3|', 'abs(-1)+2abs(-3)'], ['| x |+2| y |', 'abs( x )+2| y |'], ['a||b', 'a||b']]) { assert.equal(unclearBars(s), null, s); }
  for (const [s, first, second] of [['|x|y|z|', 'abs(x)y(abs(z))', 'abs(x(abs(y))z)'], ['1+(|-2|-3|-4|)', '1+(abs(-2)-3abs(-4))', '1+(abs(-2abs(-3)-4))']]) { assert.deepEqual(unclearBars(s), { typed: s, first, second }, s); assert.equal(barsOf(s).plain, false, s); }
  const deep = '|1+'.repeat(12) + 'x' + '|'.repeat(12);
  linear('|2|x|+1|+…', 2000, (n) => { barsOf('|2|x|+1|+'.repeat(n) + '1'); });
});
test('BR8 the ends of the rules of BR7', () => {
  assert.equal(barsOf('1+1').unclear, false);
  assert.deepEqual(barsOf('|||x|||').pairs.map((p) => [p.a, p.b, p.norm]).sort(), [[0, 6, true], [2, 4, false]]);
  useDefined(() => ['xln']);
  try { for (const far of ['', '1+'.repeat(40)]) assert.equal(barsOf(far + 'xln|y|').pairs[0].head, false, far); } finally { useDefined(null); }
  assert.equal(barsOf('1+'.repeat(40) + 'xln|y|').pairs[0].head, true);
});
// NG-22 (fix/bars-end-221): the norm with an operand on both sides, or a sign after it, was read as "or" (2||2|| - 2% was 1), and bars with a space after the last one from the left
test('BR9 bars that end together, with something after them', () => {
  for (const [s, want] of [['|2 |5.13|| 3', 'abs(2 abs(5.13)) 3'], ['| |x| |+1', 'abs( abs(x) )+1'], ['2||2|| - 2%', '2(||2||) - 2%'], ['2 ||2|| - 2', '2 (||2||) - 2'], ['||2|| ||2| - 2|', '(||2||) abs(abs(2) - 2)'], ['||2|| 3', '(||2||) 3'], ['2||2||||3||', '2(||2||)(||3||)'],
    ['2||[3,4]||', '2(||[3,4]||)'], ['y=2||x||+1', 'y=2(||x||)+1'], ['x>1||y>2||z>3', 'x>1||y>2||z>3'], ['true||false||true', 'true||false||true'], ['x||y!=1||z', 'x||y!=1||z'], ['x||a&&b||z', 'x||a&&b||z'], ['||x>1||', '(||x>1||)']]) { assert.equal(unclearBars(s), null, s); }
  for (const [s, first, second] of [['x||y||z', 'x(||y||)z', 'x or y or z'], ['|1+2||-3|-5||', 'abs(1+2)abs(-3abs(-5))', 'abs(1+2abs(abs(-3)-5))'], ['2||2|| 3', '2(||2||) 3', '2 or 2 or 3'], ['||w|| + x||y||z', '(||w||) + x(||y||)z', '(||w||) + x or y or z']]) assert.deepEqual(unclearBars(s), { typed: s, first, second }, s);
});
test('BR10 the two to type instead, after a letter and after the name of a function', () => {
  for (const [s, first, second] of [['x|-2|-3|-4|', 'x(abs(-2))-3abs(-4)', 'x(abs(-2abs(-3)-4))'], ['2+ln|-2|-3|-4|²', '2+ln abs(-2)-3abs(-4)²', '2+ln abs(-2abs(-3)-4)²'], ['√|-2|-3|-4|', '√abs(-2)-3abs(-4)', '√abs(-2abs(-3)-4)'], ['(|-2|-3|-4|)|5', '(abs(-2)-3abs(-4))|5', '(abs(-2abs(-3)-4))|5']])
    assert.deepEqual(unclearBars(s), { typed: s, first, second }, s);
});
test('BR11 bars that do not all pair, from the left: which are closed, not closed yet, or none (n: a norm)', () => {
  const said = (s: string): string => { const b = barsOf(s); return b.pairs.map((p) => p.a + '-' + p.b + (p.norm ? 'n' : '') + (p.head ? 'h' : '')).join(' ') + (b.plain ? ' plain' : '') + (b.unclear ? ' unclear' : ''); };
  for (const [s, want] of [['2|', ''], ['x||', ''], ['2| |', '1--1 3--1'], ['5 | x|', ''], ['||x| |', '1-3 0-5 plain'], ['|√x|2||', '3-5 0-6 plain'], ['|+|x||', '2-4 0-5 plain'], ['||x|||', '0-4n'], ['(|)', ''], ['|)', '0--1'], ['|x|', '0-2 plain'],
    ['>| 20x1|0x1| |', '1-7 11--1 13--1'], ['|]x|x||', '0-3'], ['| 3*-32 ||3 |', '0-8'], ['3||)||', ''], ['(|x', '1--1 plain']]) assert.equal(said(s), want, s);
  // (twelve in one another, all looked at together)
  assert.ok(said('|1+'.repeat(11) + '|-2|-3|-4|' + '|'.repeat(11)).endsWith('0-53 plain')); assert.ok(said('|1+'.repeat(10) + '|-2|-3|-4|' + '|'.repeat(10)).endsWith(' unclear'));
});
test('BR12 the name of the user around a place: whole, with the numbers before it', () => {
  try {
    useDefined(() => ['xlog']);
    for (const [s, i, want] of [['xlog', 1, true], ['xlog', 0, true], ['xlog', 3, true], ['xlog|', 4, false], ['xlogs', 1, false], ['2xlog', 2, true], ['12xlog', 3, true], ['yxlog', 2, false], ['y2xlog', 3, false], ['ylog', 1, false]] as const) assert.equal(ownWord(s, i), want, s + ' ' + i);
  } finally { useDefined(null); }
});
// (each kills mutants that the tests before left alive, found by comparing texts made at random, 12-23)
test('BR13 rows of whole numbers beside absolute values, and a second way that opens before a -', () => {
  const said = (s: string): string => { const b = barsOf(s), w = (l: typeof b.pairs): string => l.map((p) => p.a + '-' + p.b).join(' '); return w(b.pairs) + (b.plain ? ' plain' : '') + (b.unclear ? ' or ' + w(b.other) : ''); };
  for (const [s, want] of [
    // 5|3|1 is "or"; with a bar left that pairs, a product
    ['5|3|1', ''], ['5|3|x', '1-3 plain'], ['x|3|1', '1-3 plain'], ['2|2||', '1-3'], ['5|²|', '1-3 plain'], ['|3|3|3|2', '0-2 4-6 plain'], ['5|5|5||', '3-5 1-6 plain'], ['|3|3|-3|2', '2-4 0-7 or 0-2 4-7'],
    // a row that is "or" beside |2|: both ways are shown, 2|2|2 and 2 · |2| · 2 (NG-800)
    ['|2|+2|2|2', '0-2 or 0-2 5-7'], ['x|2|-3|2|2', '1-3 or 1-3 6-8'], ['3||+2|3|2', '2-5 1-7 plain'],
    // both ways the same product
    ['|3|3|3|', '0-2 4-6 plain'], ['|x|x|x|', '0-2 4-6 or 2-4 0-6'],
    // the second way opens before a -, not before a +, nor beside a space, nor when it puts a plain number in bars
    ['|x|x|-3|', '2-4 0-7 or 0-2 4-7'], ['|x|x|+3|', '2-4 0-7 plain'], ['|2|2|+2|', '2-4 0-7 plain'], ['|2|3|-x|', '2-4 0-7 or 0-2 4-7'], [' |3|2|-x|', '3-5 1-8 or 1-3 5-8'], ['5+ |3|2|-x|', '5-7 3-10 or 3-5 7-10'], ['|3|2 |-x|', '0-2 5-8 plain'] /* (a space at the beginning or after a sign tells nothing: w := |3|2|-x| too, DF-1; until 2.3.2 it was read in the first way) */, ['|2|x|-1|', '2-4 0-7 plain'], ['|2 |-3|a|', '0-3 6-8 or 3-6 0-8']
  ]) assert.equal(said(s), want, s);
});
