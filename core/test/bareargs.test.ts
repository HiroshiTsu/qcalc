// QCalc core: the values after a comma of a function without brackets (NG-235, fix/bare-args-221): log 8, 2 as in 2.2.0. Every function: tests/reading/bare-args.cjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parse, takesAnswer } from '../src/tree.ts';
import { forEngine } from '../src/write.ts';
import { useDefined } from '../src/symbols.ts';
import { readTeX } from '../src/texread.ts';
import { typedText } from '../src/typed.ts';

const read = (t: string): string => { const n = parse(t); if (n.k === 'refused') return 'two: ' + n.first + ' / ' + n.second; assert.notEqual(n.k, 'other', t); return typedText(n as Exclude<typeof n, { k: 'other' }>).replace(/\s/g, ''); };
const all = (l: [string, string][]): void => { for (const [t, w] of l) assert.equal(read(t), w, t); };
test('BA01 the values after a comma are those of the function, in ( ) too', () => all([['log 8, 2', 'log(8,2)'], ['log 8; 2', 'log(8,2)'], ['gcd 12, 18, 30', 'gcd(12,18,30)'], ['root 27, 3', 'root(27,3)'], ['(log 8, 2)', '(log(8,2))'], ['max 3, 5', 'max(3,5)'], ['integrate x^2, 0, 1', 'integrate(x^2,0,1)']]));
test('BA02 the last value ends at a sign; a function of one value ends at the comma', () => all([['log 8, 2 + 1', 'log(8,2)+1'], ['sin 1, 2', 'sin(1),2'], ['ln 8, 2', 'ln(8),2'], ['log(8), 2', 'log(8),2']]));
test('BA03 between [ ] and as a value of another function a comma ends it, as in 2.2.0', () => all([['[log 8, 2]', '[log(8),2]'], ['max(log 8, 2)', 'max(log(8),2)'], ['max(gcd(4, 6), 5)', 'max(gcd(4,6),5)']]));
test('BA04 not decided: refused with two ways, each of them read', () => {
  for (const t of ['log 8 + 1, 2', 'log 8, 2, 5', 'log 8, 2!', 'gcd 12, max 3, 4']) {
    const n = parse(t); if (n.k !== 'refused') assert.fail(t);
    assert.notEqual(n.first, n.second); for (const w of [n.first, n.second]) { const k = parse(w).k; assert.ok(k !== 'refused' && k !== 'other', t + ': ' + w); }
  }
});
test('BA05 the first value whole, where the function is nothing with one value, and in | |, where a row is no value (NG-424)', () => all([['gcd 12 + 6, 18', 'gcd(12+6,18)'], ['gcd (4 + 4) × 2, 12', 'gcd((4+4)×2,12)'], ['mod 7 + 1, 3 + 1', 'mod(7+1,3)+1'], ['|log 8 + 1, 2|', 'abs(log(8+1,2))'], ['|log 8 + 1|, 2', 'abs(log(8)+1),2'], ['gcd (12, 18) + 1, 5', 'gcd(12,18)+1,5']]));
test('BA06 a factorial at the end of the last value, whatever is around it: two ways, both read (NG-425)', () => {
  for (const [t, one, other] of [['atan2 1, -2!', 'atan2(1, -2!)', 'atan2(1, -2)!'], ['log 8, 2^-1!', 'log(8, 2^-1!)', 'log(8, 2^-1)!'], ['mod 8, 8!²', 'mod(8, 8!²)', 'mod(8, 8)!²'], ['div 5, 3, 2', 'div(5, 3), 2', 'div(5, 3)']]) { const n = parse(t); if (n.k !== 'refused') assert.fail(t); assert.deepEqual([n.first, n.second], [one, other]); }
});
test('BA07 a name of the user made of x, y, z before a number (NG-426); an answer as the first value (NG-427)', () => {
  useDefined(() => ['xy']); try { assert.deepEqual(['xy2', '2xy3'].map((t) => { const n = parse(t); return n.k === 'refused' || n.k === 'other' ? n.k : forEngine(n); }), ['xy*2', '2*xy*3']); } finally { useDefined(null); }
  assert.deepEqual(['log #1, 2', 'max ans², 5', 'log 8, #1', 'log(#1, 2)', '#1, 2'].map(takesAnswer), [true, true, false, false, false]);
});
test('BA08 the textbook input reads them as the field (NG-428)', () => { for (const [t, w] of [['\\log 8,2', 'log(8, 2)'], ['\\gcd 12,18+1', 'gcd(12, 18)+1'], ['\\gcd 12+6,18', 'gcd(12+6, 18)'], ['2\\gcd 12,18\\cdot 3', '2 gcd(12, 18)×3'], ['\\left(\\gcd 12,18\\right)+1', '(gcd(12, 18))+1'], ['\\left[\\gcd 12+6,18\\right]', '[gcd(12)+6, 18]'], ['\\left[\\log 8,2\\right]', '[log(8), 2]'], ['\\log(8),2', 'log(8), 2'], ['\\sin 1,2', 'sin(1), 2']]) assert.equal(typedText(readTeX(t)), w); });
