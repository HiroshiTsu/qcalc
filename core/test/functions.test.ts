// The lists of the names of the functions (core/src/functions.ts). The list of the engine's other functions is written on 28 lines joined with "+": a
// line lost took its functions away without a word (tests/refactor/mutate-core.mjs: 5 such mutants lived, batch oo).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parse, type Tree } from '../src/tree.ts';
import { forEngine } from '../src/write.ts';
import { useDefined } from '../src/symbols.ts';
import { BARE_NAMES, OTHER_NAMES, SPELT, isBare, outsideTextCalls, quantities, takingOf } from '../src/functions.ts';

test('FU1 every name written in the list of the other functions is in it, once', () => {
  const src = readFileSync(new URL('../src/functions.ts', import.meta.url), 'utf8');
  const from = src.indexOf('export const OTHER_NAMES'), text = src.slice(from, src.indexOf('.trim()', from));
  const written = Array.from(text.matchAll(/'([^']*)'/g), (m) => m[1]).join('').trim().split(/\s+/);
  assert.ok(written.length > 300, String(written.length));
  assert.deepEqual([...OTHER_NAMES], written);
  assert.equal(new Set(written).size, written.length);
  assert.ok(written.every((n) => /^[A-Za-z][A-Za-z0-9_]*$/.test(n) && !BARE_NAMES.includes(n)), written.filter((n) => BARE_NAMES.includes(n)).join(' '));
});
test('FU2 the names of an angle, their inverses and the hyperbolic ones; the longest first', () => {
  for (const f of ['sin', 'cos', 'tan', 'sec', 'csc', 'cot']) for (const n of [f, f + 'h', 'a' + f, 'arc' + f, 'a' + f + 'h', 'ar' + f + 'h', 'arc' + f + 'h']) assert.ok(isBare(n), n);
  assert.equal(BARE_NAMES[0].length, 7); BARE_NAMES.forEach((n, i) => assert.ok(!i || n.length <= BARE_NAMES[i - 1].length, n));
});
test('the call of a function of digits is taken out whole, with its power', () => {
  for (const [s, want] of [['bin()', '#'], ['hex(1F)+1', '#+1'], ['base²(1A) 3', '# 3'], ['oct^2 (17)', '#'], ['xhex(1F)', 'xhex(1F)'], ['sin(1F)', 'sin(1F)']]) assert.equal(outsideTextCalls(s, '#'), want, s);
});
test('FU3 every name of the table of the functions that take the values after a comma is found, with its kind and how many it takes (NG-235)', () => {
  const src = readFileSync(new URL('../src/functions.ts', import.meta.url), 'utf8');
  const from = src.indexOf('const TAKING'), text = src.slice(from, src.indexOf('});', from));
  let n = 0;
  for (const m of text.matchAll(/'(all|one|two) (\d)': ((?:'[^']*'[\s+]*)+)/g)) {
    for (const f of Array.from(m[3].matchAll(/'([^']*)'/g), (x) => x[1]).join('').trim().split(/\s+/)) { n++; assert.deepEqual(takingOf(f), { kind: m[1], most: Number(m[2]) || Infinity }, f); }
  }
  assert.ok(n > 280, String(n));
  assert.equal(takingOf('sin'), undefined);
});
test('FN-Q the quantities of a formula of one\'s own: π is the number, sinθ₁ a function of θ₁, m( a product, \\μ is μ, x½ is x (NG-352)', () => {
  const of = (t: string): string => quantities(t).map((q) => q.name).join(' ');
  for (const [t, want] of Object.entries({ 'C = 2πr': 'C r', 'V=πr²h': 'V r h', 'T=2π√(l/g)': 'T l g', 'F = m(a+b)': 'F m a b', 'n1 sinθ1 = n2 sinθ2': 'n1 θ1 n2 θ2', 'v=v₀+at': 'v v₀ at', 'E = 2e3 x': 'E x',
    'F = \\μ N': 'F μ N', 'y = ln(k)+exp(z)': 'y k z', 'A_π = 2pi r': 'A_π r', 'y = x½': 'y x', 'mu e^x': 'mu x', 'Δx = v t': 'Δx v t', 'gamma(n) = gamma x': 'n gamma x' })) assert.equal(of(t), want, t);
  // (where they stand: what is put in goes there)
  const at = (t: string): string[] => quantities(t).map((q) => t.slice(0, q.a) + '[' + t.slice(q.a, q.b) + ']' + t.slice(q.b));
  assert.deepEqual(at('n sinθ₁+πr'), ['[n] sinθ₁+πr', 'n sin[θ₁]+πr', 'n sinθ₁+π[r]']);
  assert.deepEqual(at('2 + aπb'), ['2 + [a]πb', '2 + aπ[b]']);
  assert.deepEqual(at('"kg" + v'), ['"kg" + [v]']); // (a text is no quantity)
  assert.equal(of('min(a, b) + min c'), 'a b min c'); // (min is the minute too: a function before brackets)
  assert.equal(of('ma θ + maθ'), 'ma θ maθ'); // (ma is no function: one name)
  // (a function before a number is that function: sin2θ asked for a quantity "sin2θ")
  assert.deepEqual(['sin2θ', '2cos3a', 'ln2x', 'tan2πθ', 'x1 + a2', 'log2x', 'sin2'].map((t) => quantities(t).map((q) => q.name).join(' ')), ['θ', 'a', 'x', 'θ', 'x1 a2', 'x', '']);
  assert.deepEqual(quantities('2\\μ'), [{ name: 'μ', a: 1, b: 3 }]);
});
test('FU9 (2.3.1, D-186) the whole table of the other ways to write the functions of an angle; arctgh is the inverse of tgh (NG-382)', () => {
  const table: Readonly<Record<string, string>> = {
    sin: 'sen sine', cos: 'cosine', tan: 'tg tangent', cot: 'ctg cotg cotan ctan cotangent', sec: 'secant', csc: 'cosec cosecant',
    sinh: 'senh sh', cosh: 'ch', tanh: 'tgh th', coth: 'ctgh cotgh cotanh cth', csch: 'cosech',
    asin: 'asen', atan: 'atg', acot: 'actg acotg acotan',
    asinh: 'asenh', atanh: 'atgh', acoth: 'actgh acotgh acotanh', acsch: 'acosech',
    arcsin: 'arcsen arcsine', arccos: 'arccosine', arctan: 'arctg arctangent', arccot: 'arcctg arccotg arccotan', arccsc: 'arccosec', acsc: 'acosec',
    arsinh: 'arsenh arcsenh argsenh argsinh', arcosh: 'argcosh', artanh: 'artgh arctgh argtgh argtanh', arsech: 'argsech', arcsch: 'arcosech arccosech argcosech argcsch',
    arcoth: 'arcctgh argctgh arcotgh arccotgh argcotgh arcotanh arccotanh argcotanh argcoth',
  };
  const want = Object.entries(table).flatMap(([f, l]) => l.split(' ').map((w) => w + ' ' + f)).sort();
  assert.deepEqual([...SPELT].map(([w, f]) => w + ' ' + f).sort(), want);
});
test('FU10 the functions read without brackets that take more than one value are log and round; the others are in no table (the note of sin(0,5))', () => {
  assert.deepEqual(BARE_NAMES.filter((n) => takingOf(n)).map((n) => n + ' ' + takingOf(n)!.most).sort(), ['log 2', 'round 3']);
});
test('FU11 (2.3.1) asen(0,5) and the like, a before the name as in a and sin: the inverse; a name of the user’s and the letters a, s, e, n come first', () => {
  const sent = (t: string): string => { const n = parse(t); return n.k === 'refused' ? 'refused' : String(forEngine(n as Tree)); };
  const pairs = [['asen(0.5)', 'asin(0.5)'], ['atg 1', 'atan 1'], ['2 atg(1)', '2 atan(1)'], ['asen²(0.5)', 'asin²(0.5)'], ['acotg(2)', 'acot(2)'], ['actg(2)', 'acot(2)'], ['asenh(1)', 'asinh(1)'], ['atgh(0.5)', 'atanh(0.5)'], ['actgh(2)', 'acoth(2)'], ['acosech(2)', 'acsch(2)']];
  for (const [t, w] of pairs) { assert.notEqual(sent(w!), 'refused'); assert.equal(sent(t!), sent(w!), t); }
  useDefined(() => ['asen']); try { assert.equal(sent('asen + 1'), 'asen+1'); } finally { useDefined(null); }
  useDefined(() => ['a', 's', 'e', 'n']); try { assert.equal(sent('asen(0.5)'), sent('asin(0.5)')); assert.equal(sent('sen(0.5)'), sent('sin(0.5)')); } finally { useDefined(null); }
});
