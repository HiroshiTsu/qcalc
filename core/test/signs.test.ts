// The signs ∫, ∑, ∏, ∂, lim and d/dx with what is right after them (NG-120): brackets with several values are the arguments, as those of integrate(…), sum(…); brackets
// with one value are the function's, or with a dx the beginning of the integrand; a dx is that of the nearest ∫ before it that has none. Every sign in every other,
// three deep, against the same thing written with the names of the functions; what can be read in two ways is refused.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parse } from '../src/tree.ts';
import { forEngine } from '../src/write.ts';

const sent = (t: string): string => { const n = parse(t); return n.k === 'refused' ? 'refused: ' + n.first + ' | ' + n.second : n.k === 'other' ? 'other: ' + n.why : String(forEngine(n)); };
// (the variable of ∫ … dx is sent as undefined, undefined, x or not at all when it is x; brackets round one thing say nothing)
const plain = (s: string): string => { let t = s, u; t = t.replace(/, undefined, undefined, /g, ', ').replace(/\\/g, ''); do { u = t; t = t.replace(/(^|[(,*+\s-])\(([\w.^]+)\)/g, '$1$2').replace(/(^|[(,+\s])\((\w+\((?:[^()]|\([^()]*\))*\))\)/g, '$1$2'); } while (t !== u); return t.replace(/integrate\(((?:[^(),]|\((?:[^()]|\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\))*\))+), x\)/g, 'integrate($1)'); };
// [with the sign, with the name]; # is what is in it, @ the variable
const FORMS: readonly (readonly [string, string])[] = [
  ['∫(#, @)', 'integrate(#, @)'], ['∫(#, 0, 1, @)', 'integrate(#, 0, 1, @)'], ['∫(#, @, 0, 1)', 'integrate(#, 0, 1, @)'], ['∫ # d@', 'integrate(#, @)'], ['∫(#) d@', 'integrate((#), @)'], ['∫(#)² d@', 'integrate((#)², @)'], ['∫ 2 # d@', 'integrate(2 #, @)'], ['∫ (# + 1) d@', 'integrate((# + 1), @)'],
  ['∑(#, @, 1, 3)', 'sum(#, 1, 3, @)'], ['∏(#, @, 1, 3)', 'product(#, 1, 3, @)'], ['∂(#, @)', 'diff(#, @)'], ['lim(#, @, 0)', 'limit(#, 0, @)'], ['d/d@(#)', 'diff(#, @)'], ['∂/∂@(#)', 'diff(#, @)'], ['integrate(#, @)', 'integrate(#, @)'], ['sum(#, @, 1, 3)', 'sum(#, 1, 3, @)']
];
const put = (f: string, body: string, v: string): string => f.replace(/@/g, v).replace(/#/g, () => body);

test('SG01 every sign in every other, with a variable of its own', () => {
  const wrong: string[] = []; let n = 0;
  const say = (a: string, b: string): void => { n++; if (plain(sent(a)) !== plain(sent(b))) wrong.push(a + '\n   ' + sent(a) + '\n   ' + sent(b)); };
  for (const [vs, F] of [[['x', 'y', 'z'], 'x² y z'], [['y', 'a', 't'], '2'], [['t', 'x', 'y'], 'sin(x)']] as const) for (const [a, A] of FORMS) {
    say(put(a, F, vs[0]), put(A, F, vs[0]));
    for (const [b, B] of FORMS) {
      const x = put(b, put(a, F, vs[0]), vs[1]), X = put(B, put(A, F, vs[0]), vs[1]);
      say(x, X); say('3 + ' + x, '3 + ' + X); say(x + ' + ' + put(a, F, vs[2]), X + ' + ' + put(A, F, vs[2])); say('max(' + x + ', ' + put(a, F, vs[2]) + ')', 'max(' + X + ', ' + put(A, F, vs[2]) + ')');
      for (const [c, C] of FORMS) say(put(c, x, vs[2]), put(C, X, vs[2]));
    }
  }
  assert.equal(wrong.length, 0, wrong.length + ' of ' + n + '\n' + wrong.slice(0, 12).join('\n'));
  assert.ok(n > 10000);
});
test('SG02 no space between the signs, no integrand, a list as the arguments of the inner one', () => {
  const same = { '∫ ∫(2, 2, 5, y) da': 'integrate(integrate(2, 2, 5, y), a)', '∫∫(2, 2, 5, y) da': 'integrate(integrate(2, 2, 5, y), a)', '∫∫ x y dx dy': 'integrate(integrate(x y, x), y)', '∫∫∫ x dx dy dz': 'integrate(integrate(integrate(x, x), y), z)', '∫ dx': 'integrate(1, x)', '∫∫ dx dy': 'integrate(integrate(1, x), y)',
    '∫(x+1)(x+2) dx': 'integrate((x+1)(x+2), x)', '∫ x ∫(y, y) dx': 'integrate(x integrate(y, y), x)', '∫(2x, x) + ∫ y dy': 'integrate(2x, x) + integrate(y, y)', '∫ x dx = 3': 'integrate(x, x) = 3' };
  for (const [a, b] of Object.entries(same)) assert.equal(plain(sent(a)), plain(sent(b)), a);
});
test('SG03 the arguments and a dx of its own: two ways, said', () => {
  assert.equal(sent('∫(2x, x) dx'), 'refused: integrate(2x, x) | ∫ [2x, x] dx');
  assert.equal(sent('∫(0, 1) x² dx'), 'refused: integrate(x², x, 0, 1) | ∫ [0, 1] × x² dx');
  assert.equal(sent('integral(2x, x) dy'), 'refused: integrate(2x, x) | ∫ [2x, x] dy');
  for (const t of ['∫(x², 0, 1) dx', '∫(∫(x, x) dy) + 1', '3 ∫(x, x) dt', '∫ (x, y) dx']) assert.match(sent(t), /^refused/, t);
  assert.doesNotMatch(sent('integrate(2x, x) dm'), /refused/); // (a decimetre)
});
test('SG04 d/dx, ∂/∂x and their powers without brackets: the whole product after them; + or − after it two ways (NG-133)', () => {
  const same = { 'd/dx x²': 'diff(x², x)', 'd/dx sin x': 'diff(sin(x), x)', 'd/dx 3x²': 'diff(3x², x)', 'd/dx √x': 'diff(√(x), x)', 'd/dy y³': 'diff(y³, y)', 'd/dt t²': 'diff(t², t)', '2 d/dx x²': '2 diff(x², x)', '2x d/dx x²': '2x diff(x², x)', '1 + d/dx x²': '1 + diff(x², x)', 'd/dx x² × 3': 'diff(x² × 3, x)', 'd/dx x²/2': 'diff(x²/2, x)',
    'd/dx sin x cos x': 'diff(sin(x) cos(x), x)', 'd/dx (x+1)²': 'diff((x+1)², x)', 'd/dx (x²) x': 'diff(x² x, x)', 'd/dx (x²) + 1': 'diff(x², x) + 1', 'd/dx(x²) x': 'diff(x², x) x', 'd/dx(x²)²': 'diff(x², x)²', 'd/dx(x²) + 1': 'diff(x², x) + 1', 'd/dx −x²': 'diff(−x², x)', 'd/dx |x|': 'diff(|x|, x)', 'd/dx d/dx x³': 'diff(diff(x³, x), x)', 'max(d/dx x², 1)': 'max(diff(x², x), 1)', '(d/dx x²) + 1': '(diff(x², x)) + 1',
    'd²/dx² x³': 'diff(x³, x, 2)', 'd^2/dx^2 x³': 'diff(x³, x, 2)', 'd²/dx²(x³)': 'diff(x³, x, 2)', 'd³/dx³ x⁵': 'diff(x⁵, x, 3)', 'd²/dt² t³': 'diff(t³, t, 2)', '∂/∂x x² y': 'diff(x² y, x)', '∂²/∂x² x³': 'diff(x³, x, 2)', '∫ d/dx x² dx': 'integrate(diff(x², x), x)', 'd/dx x² = 2x': 'diff(x², x) = 2x' };
  for (const [a, b] of Object.entries(same)) assert.equal(plain(sent(a)), plain(sent(b)), a);
  assert.equal(sent('d/dx x² + 1'), 'refused: d/dx(x²) + 1 | d/dx(x² + 1)');
  assert.equal(sent('2 d²/dx² x³ − x'), 'refused: d²/dx²(x³) − x | d²/dx²(x³ − x)');
  assert.match(sent('d/dx x² − d/dx x'), /^refused/);
  for (const [a, b] of [['5 d/2', '(5*d)/2'], ['3 d/dm 2', '((3*d)/dm)*2'], ['d/2x', 'd/(2*x)']] as const) assert.equal(sent(a), b, a); // (days)
});
