// The rarer ways of writing (tests/reading/tree-oracle.cjs --kind forms, 2.2.1, M1 of handoff/plan/methods-221.md): 5 nCr 2, 10% of 50, ₅C₂, ³√8, 30°15′20″, 7//2,
// a time, the bits, logic, sets, transposes, letters given by where, names of the user's … put for the numbers of the trees of tree-write.cjs, so that they stand
// beside every sign and in every function. Their value is known before they are written (JavaScript's whole numbers and fractions, or a tree for mpmath): no
// reader of the app has a part in it. Made for the pieces of core/src/tree.ts that the other trees did not reach (tests/reading/cover.cjs).
'use strict';
const { free, T, num, maker, write } = require('./tree-write.cjs');
const D = '\u0001', S = '\u0002'; // (the decimal sign and the sign between arguments, put in by the way of the tree)
const SUB = '₀₁₂₃₄₅₆₇₈₉', SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const sub = (n) => String(n).replace(/\d/g, (d) => SUB[d]), sup = (n) => String(n).replace(/-/g, '⁻').replace(/\+/g, '⁺').replace(/\d/g, (d) => SUP[d]);
const fact = (n) => (n < 2 ? 1 : n * fact(n - 1)), comb = (n, r) => fact(n) / fact(r) / fact(n - r);
const fn = (f, ...a) => T('fn', a, { f, n: f }), q = (a, b) => T('div', [num(String(a)), num(String(b))]), C = (v) => (v < 0 ? T('neg', [num(String(-v))]) : num(String(v)));
const pow = (a, b) => T('pow', [a, b]), mul = (a, b) => T('mul', [a, b]), PI = T('const', [], { v: 'pi' });
const deg = (v) => mul(v, T('div', [PI, num('180')]));
// the names of the user's, defined in the engine and given to the page: a name of two letters, one with a digit, a function, a function of two values
const OWN = { vars: { wb: '3', rate2: '0.05', kq: '7', bqu: '2' }, funcs: { fq: ['x^2 + 1', (x) => T('add', [pow(x, num('2')), num('1')])], g2: ['x * y + 1', (x, y) => T('add', [mul(x, y), num('1')])], 'h4(a, b, c, d)': ['a b + c d', (a, b, c, d) => T('add', [mul(a, b), mul(c, d)])], 'fp(t)': ['t! + 2t', (x) => T('add', [T('fact', [x]), mul(num('2'), x)])] } };
const V = (v) => T('var', [], { v }), at = (body, v, p) => T('deriv', [body], { v, at: num(String(p)) });

// each: (r: a whole number below, p: one of a list) => [text, value (a number or a tree), class]. The class: what tree-write.cjs may put beside it without brackets
// ('par': it has its own; 'call': as sin(2); 'pow': as 2³; 'mul': as 2 × 3; 'sum': as 2 + 3; 'num': as 2)
const FORMS = {
  // numbers
  sciE: (r, p) => { const a = 1 + r(9), b = 1 + r(9), e = 1 + r(3); return p([() => [a + 'ᴇ' + e, a * 10 ** e], () => [a + D + b + 'ᴇ' + e, Math.round((a * 10 + b) * 10 ** (e - 1))], () => [a + 'ᴇ' + p(['−', '-']) + e, q(a, 10 ** e)], () => [a + 'e+' + e, a * 10 ** e]])().concat('pow'); },
  based: (r, p) => { const n = 9 + r(500); return p([() => ['0b' + n.toString(2), n], () => ['0o' + n.toString(8), n], () => ['0x' + n.toString(16), n], () => { const m = 4096 + r(60000), h = m.toString(16).toUpperCase(); return ['0x' + h.slice(0, -2) + '\u202f' + h.slice(-2), m]; }])().concat('pow'); },
  groups: (r, p) => { const a = 1 + r(99), b = 100 + r(900), c = 100 + r(900), g = p([' ', '\u202f', '\u2009', '\u00a0']); return p([() => [a + g + b + g + c, a * 1e6 + b * 1000 + c], () => [a + g + b + D + c + g + b, T('add', [C(a * 1000 + b), q(c * 1000 + b, 1e6)])], () => ['0' + D + c + g + b + g + 5, q((c * 1000 + b) * 10 + 5, 1e7)]])().concat('pow'); },
  dots: (r) => { const a = 1 + r(9); return r(2) ? [a + '.', a, 'pow'] : ['(' + D + a + ')', q(a, 10), 'par']; },
  // (NG-85: forms that went to the engine as typed until the tree had them)
  fractions: (r, p) => { const a = 1 + r(9), F = [['½', 1, 2], ['⅓', 1, 3], ['¾', 3, 4], ['⅝', 5, 8]][r(4)], b = 100 + r(900); return p([() => ['(' + F[0] + ')', q(F[1], F[2]), 'par'], () => ['(' + a + F[0] + ')', q(a * F[2] + F[1], F[2]), 'par'], () => ['(' + a + '‱)', q(a, 10000), 'par'], () => [a + '_' + b, a * 1000 + b, 'num'], () => ['(0x' + a + 'F 4Dπ / π)', parseInt(a + 'F4D', 16), 'par'], () => ['(0x' + a + 'F Fπ / π)', parseInt(a + 'FF', 16), 'par'],
    () => ['(' + a + '‰)', q(a, 1000), 'par'], () => ['total(' + a + p(['…', '...']) + (a + 3) + ')', 4 * a + 6, 'call'], () => ['total([' + a + ' 2] ' + '.*' + ' [3 4])', 3 * a + 8, 'call'], () => ['total([' + a + ' 2].^2)', a * a + 4, 'call'], () => ['total([' + 2 * a + ' 4] ./ [2 4])', a + 1, 'call']])(); },
  time: (r) => { const h = 1 + r(11), m = 1 + r(59), s = 1 + r(59), z = (n) => String(n).padStart(2, '0'); return r(2) ? [h + ':' + z(m), q(h * 60 + m, 60), 'mul'] : [h + ':' + z(m) + ':' + z(s), q(h * 3600 + m * 60 + s, 3600), 'mul']; },
  // operators in words and signs
  choose: (r, p) => { const n = 4 + r(8), k = 1 + r(3), g = p([' ', ' ', '']); return p([() => [n + g + 'nCr' + g + k, comb(n, k)], () => [n + g + 'nPr' + g + k, fact(n) / fact(n - k)], () => [sub(n) + 'C' + sub(k), comb(n, k)], () => [sub(n) + 'P' + sub(k), fact(n) / fact(n - k)], () => [sub(n) + 'H' + sub(k), comb(n + k - 1, k)]])().concat('mul'); },
  of: (r, p) => { const a = 10 * (1 + r(9)), b = 10 * (1 + r(40)), c = 10 * (1 + r(9)), k = 2 + r(5); return p([() => [a + '% of ' + b, a * b / 100], () => [k + ' × ' + a + '% of ' + b, k * a * b / 100], () => [a + '% of ' + c + '% of ' + b, q(a * c * b, 10000)], () => ['(' + a + '% of ' + b + ')', a * b / 100], () => [a + ' % of ' + b, a * b / 100]])().concat('mul'); },
  quotient: (r, p) => { const a = 5 + r(90), b = 2 + r(8); return [a + p([' // ', '//', ' div ']) + b, Math.floor(a / b), 'mul']; },
  signs: (r, p) => { const a = 1 + r(20), b = 1 + r(9); return p([() => [a + p(['∗', '⋅', '∙', '·', '**1×', ' ∗ ']) + b, a * b, 'mul'], () => [a + p(['⁄', '∕', '÷']) + b, q(a, b), 'mul'], () => [a + p(['﹢', '＋', ' + ']) + b, a + b, 'sum'], () => [a + p(['﹣', '–', '—', '‐']) + b, a - b, 'sum'], () => ['+' + a + ' + ' + b, a + b, 'par0']])(); },
  bits: (r, p) => { const a = r(60), b = r(60), k = 1 + r(5), nand = !(a && b), nor = !(a || b); return p([() => [a + ' & ' + b, a & b], () => [a + ' | ' + b, a | b], () => [a + ' xor ' + b, a ^ b], () => [a + ' XOR ' + b, a ^ b], () => [a + ' ⊻ ' + b, a ^ b], () => [a + ' << ' + k, a * 2 ** k], () => [a + ' >> ' + k, Math.floor(a / 2 ** k)], () => ['~' + a, -a - 1], () => ['¬' + a, -a - 1], () => [a + ' ∨ ' + b, a | b], () => [a + ' xor ' + b + ' xor ' + k, a ^ b ^ k], () => [a + ' & ' + b + ' & ' + k, a & b & k], () => [a + ' nand ' + b, +nand], () => [a + ' nor ' + b, +nor]])().concat('par0'); },
  logic: (r, p) => {
    const cmp = () => { const a = r(9), b = r(9), c = r(9); return p([() => [a + ' < ' + b, a < b], () => [a + p([' ≤ ', ' <= ', ' ≦ ']) + b, a <= b], () => [a + p([' ≥ ', ' >= ', ' ≧ ']) + b, a >= b], () => [a + p([' ≠ ', ' != ']) + b, a !== b], () => [a + p([' = ', ' == ']) + b, a === b], () => [a + ' < ' + b + ' < ' + c, a < b && b < c], () => [a + ' ≤ ' + b + ' ≤ ' + c, a <= b && b <= c], () => ['¬(' + a + ' < ' + b + ')', !(a < b)], () => ['not (' + a + ' < ' + b + ')', !(a < b)], () => ['!(' + a + ' > ' + b + ')', !(a > b)]])(); };
    const [t, v] = cmp(), [u, w] = cmp(), [x, y] = cmp(), a = 1 + r(9), b = 1 + r(9);
    const [s, z] = p([() => [t, v], () => [t + p([' and ', ' && ']) + u, v && w], () => [t + p([' or ', ' || ']) + u, v || w], () => [t + ' or ' + u + ' and ' + x, v || (w && y)], () => [t + ' and ' + u + ' or ' + x, (v && w) || y], () => ['(' + t + ' or ' + u + ') and ' + x, (v || w) && y]])();
    return ['if(' + s + S + a + S + b + ')', z ? a : b, 'call'];
  },
  // functions
  floors: (r, p) => { const a = r(90), b = 1 + r(9); return p([() => ['⌊' + a + D + b + '⌋', a], () => ['⌈' + a + D + b + '⌉', a + 1], () => ['⌊−' + a + D + b + '⌋', -a - 1], () => ['⌊' + (a + 1) + '/' + (b + 1) + '⌋', Math.floor((a + 1) / (b + 1))]])().concat('call'); },
  roots: (r, p) => { const n = 3 + r(3), a = 2 + r(30); return p([() => [sup(n) + '√' + a, fn('root', num(String(a)), num(String(n)))], () => [sup(n) + '√(' + a + ' + 1)', fn('root', num(String(a + 1)), num(String(n)))], () => ['∜' + a, fn('root', num(String(a)), num('4'))], () => ['∜(' + a + ')', fn('root', num(String(a)), num('4'))]])().concat('mul'); },
  runOn: (r, p) => { const a = 1 + r(9), b = 1 + r(9), f = p(['ln', 'sin', 'cos', 'tan']); return p([() => [f + a + D + b, fn(f, q(a * 10 + b, 10))], () => [f + a + 'e-' + 1, fn(f, q(a, 10))], () => [f + a + 'e+' + 1, fn(f, C(a * 10))], () => ['log₂' + a + D + b, fn('log2', q(a * 10 + b, 10))], () => ['log₃' + a + 'e-1', fn('log3', q(a, 10))], () => ['log₂' + a + ' 000', fn('log2', C(a * 1000))], () => ['πln' + a, mul(PI, fn('ln', C(a)))], () => ['eln' + a, mul(T('const', [], { v: 'e' }), fn('ln', C(a)))], () => [f.toUpperCase() + '(' + a + ')', fn(f, C(a))], () => ['Sqrt(' + a + ')', fn('sqrt', C(a))]])().concat('pow0'); },
  powers: (r, p) => { const a = 2 + r(8), k = 2 + r(2), f = p(['ln', 'sin', 'cos', 'tan']), F = pow(fn(f, C(a)), C(k)); return p([() => [f + '^' + k + ' ' + a, F], () => [f + '^(' + k + ') ' + a, F], () => [f + '^(1+' + (k - 1) + ')(' + a + ')', F], () => [f + '^-' + k + '(' + a + ')', T('div', [num('1'), F])], () => [f + '⁻' + sup(k) + '(' + a + ')', T('div', [num('1'), F])], () => [a + sup(k + '-1'), a ** (k - 1)], () => [a + '^-' + k, q(1, a ** k)], () => [a + '^+' + k, a ** k], () => [a + '**' + k, a ** k]])().concat('pow0'); },
  greek: (r, p) => { const n = 2 + r(6), m = 1 + r(5); return p([() => ['ζ(' + n + ')', fn('zeta', C(n))], () => ['Γ(' + n + ')', fact(n - 1)], () => ['ψ(' + n + ')', fn('digamma', C(n))], () => ['β(' + n + S + m + ')', q(fact(n - 1) * fact(m - 1), fact(n + m - 1))], () => ['li²(' + n + ')', pow(fn('li', C(n)), C(2))], () => ['Ci²(' + n + ')', pow(fn('ci', C(n)), C(2))], () => ['min²(' + n + S + m + ')', Math.min(n, m) ** 2]])().concat('call'); },
  variables: (r, p) => { const n = 2 + r(4), v = p(['k', 'n', 't', 'y', 'm']), sum = (f) => { let s = 0; for (let i = 1; i <= n; i++) s += f(i); return s; }; return p([() => ['sum(' + v + '²' + S + 1 + S + n + ')', sum((i) => i * i)], () => ['sum(2' + v + S + v + S + 1 + S + n + ')', sum((i) => 2 * i)], () => ['Σ(' + v + S + 1 + S + n + S + v + ')', sum((i) => i)], () => ['∏(' + v + S + 1 + S + n + ')', fact(n)], () => ['integrate(' + v + '²' + S + 0 + S + n + ')', q(n ** 3, 3)], () => ['integrate(2' + v + S + v + S + 0 + S + n + ')', n * n], () => ['limit(' + v + '² + 1' + S + n + ')', n * n + 1], () => ['limit(' + v + '²' + S + v + S + n + ')', n * n], () => ['diff(' + v + '³' + S + v + S + 1 + S + n + ')', 3 * n * n], () => ['diff(3' + v + ')', 3], () => ['solve(2' + v + ' = ' + 2 * n + ')', n], () => ['solve(' + v + ' + 1 = ' + n + S + v + ')', n - 1]])().concat('call'); },
  // angles, letters, names
  // (over 1°: an angle alone is shown with its unit)
  minutes: (r, p) => { const d = 1 + r(80), m = 1 + r(59), s = 1 + r(59), one = ' / (1°)'; return p([() => [d + '°' + m + '′' + one, q(d * 60 + m, 60)], () => [d + '°' + m + '′' + s + '″' + one, q(d * 3600 + m * 60 + s, 3600)], () => [d + '°' + m + "'" + s + '"' + one, q(d * 3600 + m * 60 + s, 3600)], () => ['(' + d + '° − ' + m + '′)' + one, q(d * 60 - m, 60)], () => ['(' + d + '° + ' + m + '′)' + one, q(d * 60 + m, 60)], () => ['sin ' + d + '°', fn('sin', deg(C(d)))], () => ['cos(' + d + '°' + m + '′)', fn('cos', deg(q(d * 60 + m, 60)))], () => ['sin ' + d + '°' + m + '′', fn('sin', deg(q(d * 60 + m, 60)))], () => [d + '°²' + ' / (1°²)', d * d]])().concat('par0'); },
  where: (r, p) => { const a = 2 + r(8), b = 2 + r(8), v = p(['a', 't', 'n', 'α', 'θ', 'μ']), u = p(['b', 'k', 'β']); return p([() => [v + '² where ' + v + ' = ' + a, a * a], () => ['2' + v + ' + 1 where ' + v + ' = ' + a, 2 * a + 1], () => [v + ' ' + u + ' where ' + v + ' = ' + a + ' and ' + u + ' = ' + b, a * b], () => [v + '×' + u + ' + ' + u + ' where ' + v + ' = ' + a + ', ' + u + ' = ' + b, a * b + b], () => [v + '! where ' + v + ' = ' + a, fact(a)], () => [v + ' ln(' + v + ') where ' + v + ' = ' + a, mul(C(a), fn('ln', C(a)))], () => ['\\t² + 1 where \\t = ' + a, a * a + 1], () => ["'t' + 1 where 't' = " + a, a + 1], () => ['ay² where a = ' + a + ' and y = ' + b, a * b * b], () => ['2ay where a = ' + a + ' and y = ' + b, 2 * a * b], () => ['\\tx where \\t = ' + a + ' and x = ' + b, a * b], () => ['\\k3n where \\k = ' + a + ' and n = ' + b, 3 * a * b], () => ['integrate(k t' + S + 't' + S + '0' + S + 'k) where k = ' + a, a ** 3 / 2], () => ['sum(a n' + S + 'n' + S + 1 + S + 'a) where a = ' + a, a * a * (a + 1) / 2], () => ['diff(kx²' + S + 'x' + S + 1 + S + b + ') where k = ' + a, 2 * a * b], () => ['integrate(t²' + S + 't' + S + '0' + S + 'k) where k = ' + a, q(a ** 3, 3)], () => ['2alpha where alpha = ' + a, 2 * a], () => ['sum(ak' + S + 'k' + S + 1 + S + '3) where a = ' + a, 6 * a], () => ['d/dy(y³) where y = ' + a, 3 * a * a], () => ['d/dt(2t²) where t = ' + a, 4 * a], () => ['sin^n(2) where n = ' + (a % 4 + 2), pow(fn('sin', C(2)), C(a % 4 + 2))], () => ['ln^(n+1) (2) where n = ' + (a % 3 + 1), pow(fn('ln', C(2)), C(a % 3 + 2))], () => ['\\t\\k + 1 where \\t = ' + a + ' and \\k = ' + b, a * b + 1], () => ['if(a > ' + b + S + 1 + S + '0) where a = ' + a, +(a > b)], () => ['[a' + S + b + '] dot [1' + S + '1] where a = ' + a, a + b], () => ['sum(k n²' + S + 'n' + S + 1 + S + '3) where k = ' + a, 14 * a]])().concat('whole'); },
  own: (r, p) => { const a = 2 + r(8), b = 2 + r(8), F = (n, ...v) => OWN.funcs[n][1](...v); return p([() => ['wb', 3, 'name0'], () => ['wb²', 9, 'pow'], () => ['2wb', 6, 'mul'], () => ['wb × ' + a, 3 * a, 'mul'], () => ['rate2 × ' + a, q(5 * a, 100), 'mul'], () => [a + ' kq', 7 * a, 'mul'], () => ['kq!', fact(7), 'pow0'], () => ['bqu(' + a + ')', 2 * a, 'mul'], () => ['fq(' + a + ')', F('fq', C(a)), 'call'], () => ['2fq(' + a + ')', mul(C(2), F('fq', C(a))), 'mul'], () => ['fq(' + a + ')²', pow(F('fq', C(a)), C(2)), 'pow'], () => ['g2(' + a + S + b + ')', F('g2', C(a), C(b)), 'call'], () => ['fq(kq)', 50, 'call'], () => ['fq(fq(' + a + '))', F('fq', F('fq', C(a))), 'call'], () => ['fp(' + b + ')', fact(b) + 2 * b, 'call'], () => ['diff(fp(k)' + S + 'k' + S + 1 + S + b + ')', at(OWN.funcs['fp(t)'][1](V('k')), 'k', b), 'call'], () => ['diff(fp(2n)' + S + 'n' + S + 1 + S + 2 + ')', at(OWN.funcs['fp(t)'][1](mul(num('2'), V('n'))), 'n', 2), 'call'], () => ['diff(k fp(k)' + S + 'k' + S + 1 + S + b + ')', at(mul(V('k'), OWN.funcs['fp(t)'][1](V('k'))), 'k', b), 'call']])(); },
  orders: (r, p) => { const a = 1 + r(6), b = 1 + r(4); return p([() => ['sum(n^2' + S + 1 + S + b + S + 'n)', b * (b + 1) * (2 * b + 1) / 6], () => ['limit(n² + ' + a + S + b + ')', b * b + a], () => ['diff(t² max(1' + S + a + ')' + S + 't' + S + 1 + S + b + ')', 2 * a * b], () => ['total([3 4]!)', 30],
    () => ['diff(sum(t k' + S + 'k' + S + 1 + S + b + ')' + S + 't' + S + 1 + S + a + ')', b * (b + 1) / 2], () => ['integrate(t max(1' + S + a + ')' + S + 't' + S + 0 + S + 2 * b + ')', 2 * a * b * b], () => ['product(n' + S + 1 + S + b + ')', fact(b)], () => ['sum(x' + S + 1 + S + b + ')', b * (b + 1) / 2, 'skip'],
    () => ['diff(tak' + S + 't' + S + 1 + S + b + ')/(a k)', 1, 'skip'], () => ['integrate(t²' + S + 0 + S + 3 * a + S + 't)', 9 * a ** 3], () => ['diff((t max(1' + S + '2))²' + S + 't' + S + 1 + S + a + ')', 8 * a]])().concat('call'); },
  // (NG-102: an empty list among the values of a call)
  empties: (r, p) => { const a = 1 + r(9), b = 10 + r(9), l = '[' + a + ' ' + b + ']', e = p(['[]', '[ ]']); return p([() => ['total(union(' + e + S + l + '))', a + b], () => ['total(union(' + l + S + e + '))', a + b], () => ['total(setdiff(' + l + S + e + '))', a + b], () => ['dimension(' + e + ')', 0], () => ['(1 + dimension(union(' + e + S + e + ')))', 1], () => ['total(combine(' + e + S + l + '))', a + b]])().concat('call'); },
  rare: (r, p) => { const a = 1 + r(9), b = 1 + r(9), c = 1 + r(3); return p([() => ['0x' + 'ABCDEF'[a % 6] + '.8', 10 + a % 6 + 0.5, 'num'], () => ['(' + a + ' > ' + b + ' || ' + b + ' > ' + a + ')', +(a !== b), 'first'], () => ['(' + a + ' < ' + b + ' < ' + (b + c) + ')', +(a < b), 'first'],
    () => ['(1 < ' + b + ' && ' + a + ' < 5 < ' + (4 + c) + ')', +(b > 1 && a < 5 && c > 1), 'first'], () => ['(' + a * b + ' °R / (' + b + ' °R))', a, 'first'], () => ['(' + (7 * a + b) + ' rem −7)', b % 7, 'first'], () => ['∛^2(' + c ** 3 + ')', c * c, 'call'], () => ['∛²(' + c ** 3 + ')', c * c, 'call'],
    () => ['∜' + c ** 4, c, 'call'], () => ['∜(' + c ** 4 + ')', c, 'call'], () => ['root4(' + c ** 4 + ')', c, 'call'], () => ['norm([' + 3 * c + ' ' + 4 * c + ']⊤)', 5 * c, 'call'], () => ['norm([' + 3 * c + ' ' + 4 * c + ']ᵀ)', 5 * c, 'call'], () => ['integrate(e^(-t)' + S + 't' + S + '0' + S + '∞)', 1, 'call'],
    () => ['integrate(' + a + 'e^(-t)' + S + 't' + S + '0' + S + 'inf)', a, 'call'], () => ['factorial(x)', T('fact', [num('X')]), 'skip'], () => ['factorial(' + a + ')', fact(a), 'call'], () => ['diff(factorial(k)' + S + 'k' + S + 1 + S + c + ')', at(T('fact', [V('k')]), 'k', c), 'call'],
    () => ['diff(tsin(t)' + S + 't' + S + 1 + S + a + ')', at(mul(V('t'), fn('sin', V('t'))), 't', a), 'call'], () => ['sum(kcos(0) + k' + S + 'k' + S + 1 + S + c + ')', c * (c + 1), 'call'], () => ['limit(sin(y)/y' + S + '0)', 1, 'call'], () => ['subtract(' + a + S + b + ')', a - b, 'call'],
    () => ['gcd(0' + S + '0' + S + 6 * a + S + 4 * a + ')', 2 * a, 'call'], () => ['(' + a + ' xor ' + b + ')', a ^ b, 'first'], () => ['(' + a + ' dot ' + b + ')', a * b, 'first'], () => ['√sin^(2)(' + a + ')', T('root', [pow(fn('sin', C(a)), C(2))]), 'skip'],
    () => ['(ln sin^(1+1)(' + a + '))', fn('ln', pow(fn('sin', C(a)), C(2))), 'first'], () => ['h4(' + a + S + b + S + c + S + 2 + ')', a * b + 2 * c, 'call'], () => ['total(union([' + a + '], [' + (a + b) + ']))', 2 * a + b, 'skip'], () => ['lcm(' + 2 * a + S + 3 * a + ')', 6 * a, 'call'], () => ['log_2(' + 2 ** a + ')', a, 'call']])(); },
  solved: (r, p) => { const a = 1 + r(9), b = 1 + r(9), c = 1 + r(4); return p([() => ['total(solve([y + z = ' + (a + b) + S + 'y - z = ' + (a - b) + ']' + S + '[y' + S + 'z]))', a + b], () => ['total(multisolve([y + z = ' + (a + b) + S + 'y - z = ' + (a - b) + ']' + S + '[y' + S + 'z]))', a + b], () => ['gcd(' + 12 * c + S + 8 * c + S + '0)', 4 * c], () => ['sum(' + c + 'k n²' + S + 'n' + S + 1 + S + 3 + ')/k', 14 * c, 'skip'], () => ['sum(\\k²' + S + '\\k' + S + 1 + S + (c + 1) + ')', (c + 1) * (c + 2) * (2 * c + 3) / 6], () => ['limit(y² + ' + c + S + a + ')', a * a + c], () => ['limit((n² - ' + a * a + ')/(n - ' + a + ')' + S + a + ')', 2 * a], () => ['diff(y³' + S + 'y' + S + 2 + S + a + ')', 6 * a], () => ['diff(t²' + S + 't' + S + 2 + ')', 2], () => ['diff(x³' + S + 2 + ')/x', 6, 'skip']])().concat('call'); },
  ends: (r, p) => { const a = 1 + r(9), b = 2 + r(8); return p([() => ['(1/∞)', 0], () => ['atan(∞)', T('div', [PI, num('2')])], () => ['atan(-inf)', T('neg', [T('div', [PI, num('2')])])], () => ['(' + a + '±1e-12)', a], () => ['(' + a + '±1e-9%)', a], () => ['(¥' + a * b + ' / ¥' + b + ')', a], () => ['($' + a * b + '/$' + b + ')', a], () => ['(' + a * b + 'm/' + b + 'm)', a], () => ['(' + a + '!%)', q(fact(a), 100)], () => ['(' + a * b + ' m/' + b + ' m)', a], () => ['(' + a + '%' + ' + ' + b + '%)', q(a + b, 100)], () => ['((' + a * b + ' km/2 h) / (1 km/h))', q(a * b, 2)], () => ['(' + a + ' × ' + b + 'm / (2m))', q(a * b, 2)]])().concat('call'); },
  // sets, rows, texts, dates, units: their size, sum, … is the number
  sets: (r, p) => { const A = [1, 2, 3 + r(3)], B = [2, 7, 8 + r(3)], t = (l) => p(['{' + l.join(S) + '}', '[' + l.join(S) + ']']), sum = (l) => l.reduce((x, y) => x + y, 0), un = new Set(A.concat(B)); return p([() => [t(A) + ' ∪ ' + t(B), sum([...un])], () => [t(A) + ' ∩ ' + t(B), 2], () => [t(A) + ' ∖ ' + t(B), sum(A) - 2], () => ['(' + t(A) + ' ∪ ' + t(B) + ') ∩ ' + t(A), sum(A)], () => [t(A) + ' ∪ ' + t(B) + ' ∪ ' + t([20, 30]), sum([...un]) + 50]])().map((x, i) => (i ? x : 'total(' + x + ')')).concat('call'); },
  rows: (r, p) => { const a = 1 + r(9), b = 1 + r(9), c = 1 + r(9), d = 1 + r(9), M = p(['[' + a + ' ' + b + ';' + c + ' ' + d + ']', '[' + a + ' ' + b + '; ' + c + ' ' + d + ']']), z = a * d - b * c; return p([() => ['det(' + M + 'ᵀ)', z], () => ['det(' + M + '^T)', z], () => ['det(' + M + ' ^ T)', z], () => ['det(' + M + '²)', z * z], () => ['([' + a + ' ' + b + '] dot [' + c + ' ' + d + '])', a * c + b * d], () => ['dot([' + a + ' ' + b + ']' + S + '[' + c + ' ' + d + '])', a * c + b * d], () => ['total([' + a + ' -' + b + '])', a - b], () => ['total([' + a + ' - ' + b + S + c + '])', a - b + c], () => ['total([' + a + '% ' + b + '%])', q(a + b, 100)], () => ['total([ln ' + a + ' 2])', T('add', [fn('ln', C(a)), num('2')])]])().concat('call'); },
  texts: (r, p) => { const k = 1 + r(9), z = (n) => String(n).padStart(2, '0'), d = 1 + r(15); return p([() => ['len("' + 'abcdefghi'.slice(0, k) + '")', k], () => ['len("1 + ' + k + '")', 5], () => ['days(2026-12-' + z(d) + S + '2026-12-' + z(d + k) + ')', k], () => ['days("2026-12-' + z(d) + '"' + S + '"2026-12-' + z(d + k) + '")', k], () => ['days(2026/12/' + z(d) + S + '2026/12/' + z(d + k) + ')', k]])().concat('call'); },
  units: (r, p) => { const a = 1 + r(9), b = 1 + r(11), c = 2 + r(8); return p([() => [a + '′' + b + '″ / (1 in)', a * 12 + b], () => [a + ' ft ' + b + ' in / (1 in)', a * 12 + b], () => [a * c + ' m / ' + c + ' m', a], () => [a * c + ' m/s / ' + c + ' m/s', a], () => [a * c + ' km/h ÷ ' + c + ' km/h', a], () => ['3 × ' + a * c + ' m² / 2 m² × 2 / ' + c, 3 * a], () => [a + 'm × ' + b + 'm / (1 m²)', a * b], () => ['(' + a + ' h ' + b + ' min) / (1 min)', a * 60 + b], () => [a + 'k + ' + b, a * 1000 + b], () => ['2' + 'M / ' + c, q(2e6, c)]])().concat('par0'); },
  // (a time beside other values in [ ] is a time, alone a row: [9:00, 17:30], [1:3], [-1:3], NG-558)
  timeRows: (r, p) => { const h = 1 + r(11), m = 10 + r(49), b = 2 + r(8), c = 1 + r(9), t = h + ':' + m, v = h * 60 + m; return p([() => ['total([' + t + S + b + '])', q(v + 60 * b, 60)], () => ['total([' + b + ' ' + t + '])', q(v + 60 * b, 60)], () => ['det([' + t + S + 1 + '; ' + c + S + b + '])', q(v * b - 60 * c, 60)], () => ['total([1:' + (b + 1) + '])', (b + 1) * (b + 2) / 2], () => ['total([-1:' + b + '])', b * (b + 1) / 2 - 1]])().concat('call'); },
  polar: (r, p) => { const a = 1 + r(9), b = 1 + r(3); return p([() => ['abs(' + a + '∠' + b + ')', a], () => ['arg(' + a + '∠' + b + ')', b], () => ['abs(3 + 4i)', 5], () => ['Re(' + a + ' + ' + b + 'i)', a], () => ['Im(' + a + ' + ' + b + 'ⅈ)', b], () => ['gcd(0' + S + a + ')', a], () => ['lcm(0' + S + a + ')', 0]])().concat('call'); }
};
const PARTS = Object.keys(FORMS).filter((n) => n !== 'where');
function make(name, rnd) {
  const pick = (l) => l[rnd(l.length)];
  let got = FORMS[name](rnd, pick);
  while (got.includes('skip')) got = FORMS[name](rnd, pick);
  const [t, v] = got;
  let c = got[got.length - 1], text = t;
  if (c === 'par0') { text = '(' + t + ')'; c = 'par'; } // (a form that binds less than + is in brackets)
  if (c === 'pow0') c = 'mul'; // (no power, no ! and no letter right after it without brackets: ln2.5², 30°15′² are not decided)
  if (c === 'name0') c = 'pow'; // (ab x, not abx)
  if (c === 'whole') c = 'where';
  return T('form', [], { form: name, t: text, c, m: typeof v === 'number' ? C(v) : v, first: /^[\d.\u0001]+ ?%/.test(text) });
}
const forms = {
  maker(seed) {
    const next0 = maker(seed, { fns: /^(?:sin|cos|tan|ln|exp|√|sqrt|abs|max|min|round|gcd|atan2|log₂|log10|floor|∛)$/ });
    let s = seed * 104729 + 7;
    const rnd = (n) => { s = (Math.imul(s, 1103515245) + 12345) & 0x7fffffff; return Math.floor(s / 256) % n; };
    return () => {
      if (rnd(20) === 0) { const w = make('where', rnd); w.kind = 'forms'; w.way = { comma: rnd(4) === 0 }; return w; } // (where … takes all that is before it)
      const t = rnd(4) === 0 ? T(['add', 'sub', 'mul', 'div'][rnd(4)], [num(String(1 + rnd(9))), num(String(1 + rnd(9)))]) : next0(), leaves = [];
      (function walk(n) { n.a.forEach((c, i) => { if (['num', 'var', 'const'].includes(c.k)) leaves.push([n, i]); else walk(c); }); })(t);
      const root = leaves.length ? t : T('add', [num('1'), num('2')]);
      const L = leaves.length ? leaves : [[root, 0], [root, 1]], one = rnd(L.length);
      L.forEach(([n, i], j) => { if (j === one || rnd(5) === 0) n.a[i] = make(PARTS[rnd(PARTS.length)], rnd); });
      root.kind = 'forms'; root.way = { comma: rnd(4) === 0, semi: rnd(8) === 0 };
      return root;
    };
  },
  write,
  // the names of the user's: the engine has them, and the page (the functions as they are typed, fp(t) := t! + 2t)
  async setup(W) {
    for (const [name, value] of Object.entries(OWN.vars)) await W.E.ask({ cmd: 'define_var', name, value });
    for (const [name, [expr]] of Object.entries(OWN.funcs)) {
      const P = W.pages.dot, sig = name.includes('(') ? name : name + (name === 'g2' ? '(x, y)' : '(x)'), f = P.engineForm(P.normalizeExpr(sig + ' := ' + expr)), r = await P.send('calc', { expr: f.expr, opts: {}, store: true, timeout: 4000, max_chars: 4000 });
      if (!r || !r.ok) throw new Error('not defined: ' + sig + ' ' + JSON.stringify(r));
    }
    const OF = Object.fromEntries(Object.entries(OWN.funcs).map(([n, [expr]]) => [n.replace(/\(.*/, ''), { sig: n.includes('(') ? n : n + (n === 'g2' ? '(x, y)' : '(x)'), expr }]));
    for (const P of [W.pages.dot, W.pages.comma]) if (P.core.symbols.useDefined) P.core.symbols.useDefined(() => Object.keys(OWN.vars), (n) => n in OF, (n) => OF[n] || null);
  }
};
// the plain trees again, with variables of the user's whose names begin the names of functions: ab (abs), co (cos), ma (max), l (ln) …
const PREFIX = { ab: '3', co: '4', ma: '5', si: '6', gc: '7', sq: '8', ro: '9', at: '11' };
// names that the expression decides itself (NG-92, NG-93): with a number below, Greek, and those that the engine has too, as a function, a unit, a constant
const DECIDED = ['x₁', 'k₂', 'β₁', 'v₀', 'α', 'θ', 'λ', 'μ', 'alpha', 'theta', 'rate', 'speed', 'min', 'max', 'mean', 'round', 'km', 'mol', 'ft', 'c', 'g', 'G', 'N', 'kg', 'dot', 'div', 'log', 'sin', 'sq', 'bq₁', 'abc'];
function decidedName(rnd) {
  const p = (l) => l[rnd(l.length)], v = p(DECIDED), a = 2 + rnd(7), b = 1 + rnd(8), c = 1 + rnd(4), sp = v.length > 1 && !/₀|₁|₂/.test(v) ? ' ' : p(['', ' ']);
  // [as typed, its value where the name is n, ∫ from 0 to n, d/dn]
  const E = p([[v, (n) => n, (n) => n * n / 2, () => 1], [a + v, (n) => a * n, (n) => a * n * n / 2, () => a], [a + ' ' + v + ' + ' + b, (n) => a * n + b, (n) => a * n * n / 2 + b * n, () => a], [v + '²', (n) => n * n, null, (n) => 2 * n], [v + '^2 − ' + a + v, (n) => n * n - a * n, null, (n) => 2 * n - a],
    [v + (sp || ' ') + v, (n) => n * n, null, (n) => 2 * n], ['(' + v + ' + ' + a + ')' + v, (n) => (n + a) * n, null, (n) => 2 * n + a], [a + v + '/2', (n) => a * n / 2, (n) => a * n * n / 4, () => a / 2], [b + '×' + v, (n) => b * n, (n) => b * n * n / 2, () => b], ['|' + v + '|', (n) => n, (n) => n * n / 2, () => 1], ['2|' + v + '| + ' + a, (n) => 2 * n + a, (n) => n * n + a * n, () => 2], ['√(' + v + '²)', (n) => n, null, () => 1], ['ln(' + v + ')×0 + ' + v, (n) => n, null, () => 1]]);
  const [t, f, F, d] = E, sum = Array.from({ length: c + 1 }, (_, i) => f(i + 1)), half = (x) => (Number.isInteger(x) ? C(x) : T('div', [C(Math.round(x * 4)), num('4')]));
  const [text, value] = p([() => [t + ' where ' + v + ' = ' + b, f(b)], () => ['(' + t + ') + 1 where ' + v + ' = ' + b, f(b) + 1], () => ['x' + v + ' where ' + v + ' = ' + a + ' and x = ' + b, a * b], () => [p(['diff', 'derivative']) + '(' + t + ', ' + v + ', 1, ' + b + ')', d(b)],
    () => ['limit(' + t + ', ' + v + ', ' + b + ')', f(b)], () => ['limit(' + t + ', ' + b + ', ' + v + ')', f(b)], () => [p(['sum', 'Σ']) + '(' + t + ', ' + v + ', 1, ' + (c + 1) + ')', sum.reduce((x, y) => x + y, 0)], () => ['product(' + t + ', 1, ' + (c + 1) + ', ' + v + ')', sum.reduce((x, y) => x * y, 1)],
    () => (F ? [p(['integrate', '∫']) + '(' + t + ', ' + v + ', 0, ' + b + ')', F(b)] : [t + ' where ' + v + ' = ' + c, f(c)]), () => ['solve(' + a + v + ' + ' + b + ' = ' + (a * c + b) + ', ' + v + ')', c], () => ['replace(' + t + ', ' + v + ', ' + b + ')', f(b)]])();
  return T('form', [], { form: 'decided', t: text, c: 'where', m: half(value) });
}
const names = {
  maker(seed) { let s = seed * 7919 + 3; const rnd = (n) => { s = (Math.imul(s, 1103515245) + 12345) & 0x7fffffff; return Math.floor(s / 256) % n; }; const next0 = maker(seed, { fns: /^(?:sin|cos|tan|ln|exp|√|sqrt|abs|max|min|round|gcd|atan2|atan|log₂|log10|floor|∛|cosh|sinh|asin)$/ }); return () => { const t = rnd(3) === 0 ? decidedName(rnd) : next0(); t.kind = 'names'; t.way = { comma: false }; return t; }; },
  write,
  async setup(W) { for (const [name, value] of Object.entries(PREFIX)) await W.E.ask({ cmd: 'define_var', name, value }); for (const P of [W.pages.dot, W.pages.comma]) if (P.core.symbols.useDefined) P.core.symbols.useDefined(() => Object.keys(PREFIX), () => false, () => null); }
};

// ---------------------------------------------------------------- the letters of an expression with other names (2.2.1, the reviewer 12-23 09:44; NG-92, NG-93)
// The variable of an integral, a sum, a derivative, a limit or an equation, and what where gives: x₁, α, and words that the engine has as a constant, a unit or a
// function (rate, mode, day). The tree keeps its own letters, so its value does not know of the names.
const CALLED = {
  sub: ['x₁', 'x₂', 'y₁', 't₀', 'v₀', 'a₁', 'n₁', 'k₂', 'x₁₂', 'α₁', 'x_1', 'v_0'], greek: ['α', 'β', 'θ', 'ω', 'λ', 'μ', 'φ', 'σ', 'τ', 'δ', 'ε', 'ρ', 'ψ', 'η', 'κ', 'γ'],
  unit: ['day', 'year', 'hour', 'meter', 'gram', 'bar', 'deg', 'min', 'rad', 'mol', 'm', 's', 'g', 'h', 'c', 'T', 'V', 'A', 'G', 'R', 'N', 'k', 'b', 'd', 'u'],
  func: ['rate', 'mode', 'mean', 'count', 'rank', 'code', 'base', 'range', 'factor', 'time', 'week', 'month', 'title', 'row', 'flip', 'char', 'sort'], plain: ['width', 'price', 'speed', 'area', 'radius', 'height', 'total', 'mass', 'angle', 'cost', 'weight', 'length']
};
const letters = {
  enough: 0.9,
  own: true, // (where is written here, not by the test)
  maker(seed) {
    let q = (seed * 48271 + 11) % 2147483647;
    const r = (n) => { q = (q * 48271) % 2147483647; return q % n; }, next = maker(seed, { fns: /^(?:sin|cos|tan|ln|exp|√|sqrt|abs|max|min|round|atan|floor|cosh|sinh|gcd)$/ }), size = (n) => 1 + n.a.reduce((a, c) => a + size(c), 0), N = (k, a, m) => Object.assign({ k, a, s: Array.from({ length: 5 }, () => r(720)) }, m), num = (v) => N('num', [], { v: String(v) });
    return () => {
      let t; do t = next(); while (!free(t, 'x') || size(t) > 12);
      const L = ['t', 'k', 'n', 'y', 'x'][r(5)], bind = (n) => (n.k === 'var' && n.v === 'x' ? Object.assign({}, n, { v: L }) : Object.assign({}, n, { a: n.a.map(bind) })), b = bind(t), hi = 2 + r(4), way = r(3) ? 'bound' : 'where';
      const group = Object.keys(CALLED)[r(5)], name = CALLED[group][r(CALLED[group].length)];
      if (way === 'where') { t.kind = 'letters'; t.way = { comma: r(5) === 0, names: { x: name }, where: name }; return t; }
      const c = [() => N('deriv', [b], { v: L, at: num(1 + r(4)) }), () => N('integral', [b], { v: L, lo: num(r(2)), hi: num(hi) }), () => N(r(3) ? 'sum' : 'product', [b], { v: L, lo: num(1), hi: num(hi) }), () => N('limit', [b], { v: L, at: num(1 + r(4)) }), () => N('solve', [num(1 + r(4)), num(1 + r(9)), num(1 + r(9))], { v: L }), () => N('derivx', [b], { v: L }), () => N('anti', [b], { v: L })][r(7)]();
      const root = /^(?:anti|derivx)$/.test(c.k) || r(3) ? c : N(['add', 'mul', 'sub'][r(3)], r(2) ? [c, num(1 + r(9))] : [num(1 + r(9)), c]);
      root.kind = 'letters'; root.way = { comma: r(5) === 0, names: { [L]: name } }; return root;
    };
  },
  write: (root) => { const t = write(root); return root.way.where ? t + ' where ' + root.way.where + ' = ' + (root.way.comma ? '1,7' : '1.7') : t; }
};
module.exports = { letters, CALLED, names, forms, FORMS, make, OWN, D, S };
