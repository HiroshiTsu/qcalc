// QCalc core: the values after a comma of a function without brackets (NG-235, fix/bare-args-221): log 8, 2 as in 2.2.0. Every function: tests/reading/bare-args.cjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parse } from '../src/tree.ts';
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
