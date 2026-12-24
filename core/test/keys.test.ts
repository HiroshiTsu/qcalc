import test from 'node:test';
import assert from 'node:assert/strict';
import { erased, factorsFirst, keyBeside } from '../src/typed.ts';
import { parse } from '../src/tree.ts';
import { readTeX } from '../src/texread.ts';
import { useDefined } from '../src/symbols.ts';

// ⌫ at | : the text after it, or null: one character
const del = (t: string): string | null => { const p = t.indexOf('|'), s = t.replace('|', ''), r = erased(s, p); return r && s.slice(0, r[0]) + '|' + s.slice(r[1]); };
test('KY01 (NG-155) ⌫ after the key of a function takes the function, not the letters typed before it', () => {
  for (const [t, to] of [['2πsin(|)', '2π|'], ['3xsin(|)', '3x|'], ['7ecos(|)', '7e|'], ['ansln(|)', 'ans|'], ['ans log10(|)', 'ans|'], ['log(|, 2)', '|'], ['2 log(|, 2)', '2 |'], ['3+diff(|□, x, 2)', '3+|'], ['πlog10(|)', 'π|'], ['2log10(|)', '2|'], ['nsin(|)', 'n|'], ['x√(|)', 'x|'], ['2πmin(|)', '2π|'], ['xΓ(|)', 'x|'], ['Γ(|)', '|'], ['xRe(|)', 'x|'], ['ans trace(|)', 'ans|'], ['zeta(|)', '|'], ['7cbrt(|□)', '7|'],
    ['asin(|)', '|'], ['integrate(|□)', '|'], ['2 sum(|□, □, □)', '2 |'], ['xcomb(|, )', 'x|']]) assert.equal(del(t), to, t);
  for (const t of ['1+comb(|, 123)', 'sin(2|)', 'sin(|2)', '5(|', '5+3|', '|sin()']) assert.equal(del(t), null, t);
});
test('KY02 (NG-156) an empty fraction goes as a whole, also after something; the empty lower half alone', () => {
  for (const [t, to] of [['5(|□)/(□)', '5|'], ['5(|)/(□)', '5|'], ['(|)/(□)', '|'], ['2π(|□)/(□)', '2π|'], ['ans(|)/(□)', 'ans|'], ['5+|□^(□)', '5+|'], ['5+|^(□)', '5+|'], ['1+(|)/()', '1+|'], ['(3)/(|)', '(3)|'], ['5(3)/(|□)', '5(3)|']]) assert.equal(del(t), to, t);
  for (const t of ['5(|)/(3)', '(3|)/(□)']) assert.ok(del(t) === null || !/^5\|$/.test(del(t)!), t); // (what is typed below stays)
});
test('KY03 (NG-158) the signs a key puts in with their spaces, and ans, at once', () => {
  for (const [t, to] of [['2, |', '2|'], ['x = |', 'x|'], ['a := |', 'a|'], ['3 km to |', '3 km|'], ['1; |', '1|'], ['5⁻¹|', '5|'], ['5arcmin|', '5|'], ['xarcsec|', 'x|'], ['ans rad|', 'ans|'], ['2+ans|', '2+|'], ['5ans|', '5|'], ['2πans|', '2π|']]) assert.equal(del(t), to, t);
  for (const [t, to] of [['3 k|', '3 |'], ['sans|', 'san|'], ['trans|', 'tran|'], ['n x|', 'n|'], ['3 km to m|', '3 km to |'], ['ans e|', 'ans|']]) assert.equal(del(t), to, t); // (one letter; with the space that parted it from a word)
  for (const t of ['ans2|', 'x |', '3|']) assert.equal(del(t), null, t);
});
test('KY07 the two bars and corners of a key', () => { for (const [t, to] of [['5||', '5|'], ['5(|)', '5|'], ['2π(|)', '2π|'], ['x[|]', 'x|'], ['{|}', '|'], ['⌊|⌋', '|'], ['2⌈|⌉+1', '2|+1']]) { const p = t === '5||' ? 2 : t.indexOf('|'), q = t === '5||' ? '5||' : t.replace('|', ''), r = erased(q, p); assert.ok(r); assert.equal(q.slice(0, r[0]) + '|' + q.slice(r[1]), to); } });
test('KY04 (NG-157) two keys side by side do not run into another word', () => {
  for (const [a, b, to] of [['\\a', 'sin()', '\\a sin()'], ['i', 'n', 'i n'], ['y', 'ans', 'y ans'], ['a', 'sin()', 'a sin()'], ['h', 'ans', 'h ans']]) assert.equal(a + keyBeside(a, b), to);
  for (const [a, b] of [['n', 'sin()'], ['ans', 'integrate(□)'], ['5+n', 'ln()'], ['7n', 'abs()'], /* (n × sin as it stands since NG-159: no space needed) */ ['2π', 'sin()'], ['x', 'sin()'], ['2', 'sin()'], ['3x', '√()'], ['(x)', 'sin()'], ['x', 'x'], ['x', 'π'], ['\\a', '\\b'], ['', 'sin()'], ['5', 'x'], ['x', '^2'], ['ans', '2'], ['n', ' = ']]) assert.equal(keyBeside(a, b), b, a + ' ' + b);
});
test('KY05 whatever two keys of letters and functions stand side by side, the text is read as their product', () => {
  const L = ['x', 'y', 'n', 'z', 'e', 'i', 'π', 'ans', '\\a', '\\b', '\\c', '\\k', '\\t', '\\θ'], F = ['sin(2)', 'cos(2)', 'tan(2)', 'asin(2)', 'ln(2)', 'log10(2)', 'cbrt(2)', 'exp(2)', 'abs(2)', '√(2)', 'sinh(2)', 'max(1, 2)', 'gcd(4, 6)', 'integrate(x, x, 0, 2)', 'sum(k, k, 1, 3)', 'comb(4, 2)'];
  const bad: string[] = [];
  for (const a of L) for (const b of L.concat(F)) {
    const t = a + keyBeside(a, b), n = parse(t), first = n.k === 'prod' ? n.x[0].v : n, calls = JSON.stringify(n).split('"k":"call"').length - 1;
    if (n.k !== 'prod' || first.k !== 'name' || (F.includes(b) && calls < 1)) bad.push(t + ' ' + n.k);
  }
  assert.deepEqual(bad, []);
});
test('KY06 a function of one\'s own after a letter; a variable with the name of a function before a bracket', () => {
  useDefined(() => ['rate'], (n) => n === 'f'); try { assert.equal(del('2xf(|)'), '2x|'); assert.equal(del('rate(|)/(□)'), 'rate|'); assert.equal(del('f(|)'), '|'); } finally { useDefined(null); }
});
test('KY08 (NG-657) the factors before the word whose names are suggested', () => { for (const [w, n] of [['πsi', 1], ['xsq', 1], ['πxsq', 2], ['anssi', 3], ['sq', 0], ['x', 0], ['xs', 0], ['msi', 0]] as [string, number][]) assert.equal(factorsFirst(w), n, w); });
test('KY09 (NG-661) a number whose digits after the point are still to come, in the textbook input', () => {
  const nums = (t: string, comma: boolean): string => { try { return JSON.stringify(readTeX(t, undefined, comma)).match(/"text":"[^"]*"/g)!.join(); } catch (e) { return 'refused'; } };
  for (const [t, c] of [['5.', false], ['5.+3', false], ['2\\sqrt{5.}', false], ['5{,}', true], ['5{,}+3', true]] as [string, boolean][]) assert.match(nums(t, c), /"5\."/, t);
  for (const [t, c] of [['5..2', false], ['5{,}{,}2', true]] as [string, boolean][]) assert.doesNotMatch(nums(t, c), /"5\."/, t);
  assert.match(nums('5.25', false), /"5\.25"/); assert.match(nums('5{,}25', true), /"5\.25"/);
});
test('KY08 a digit after 0x… is of that number (NG-166)', () => {
  for (const [b, t] of [['0xF', 'F'], ['0xF3 xor 0xF', 'F'], ['0x', 'A'], ['0x12', 'b']]) assert.equal(keyBeside(b, t), t, b + t);
});
