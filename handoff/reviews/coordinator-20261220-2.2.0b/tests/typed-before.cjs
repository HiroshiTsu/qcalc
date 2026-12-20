// (the reviewer, 12-20) What the keys of the version before could type is read the same: normalizeExpr and engineForm of two versions of
// the page (tests/lib/page-vm.cjs, no engine) on random expressions made of the numbers, names, operators and functions of the old keys.
// A difference is a change of how QCalc reads an expression: each must be one the owner decided (listed in ALLOWED with its decision),
// else the test fails and shows the shortest examples. Greek letters are left out of the alphabet: D-058 ③ changed them on purpose.
// Usage: node typed-before.cjs <root of the repository> <assets of the version before> [how many, 100000] [seed] [dot|comma] [en|de|…]
//   e.g.  git worktree add /tmp/prev origin/release/2.1.1 && node typed-before.cjs . /tmp/prev/app/assets
'use strict';
const path = require('node:path');
const root = path.resolve(process.argv[2] || '.'), before = path.resolve(process.argv[3]);
const N = Number(process.argv[4] || 100000), fmt = process.argv[6] || 'dot', lang = process.argv[7] || 'en';
const { pageVm } = require(path.join(root, 'tests/lib/page-vm.cjs'));
const hook = 'window.qa={normalizeExpr, engineForm};';
const A = pageVm(before, lang === 'en' ? 'en-US' : lang + '-' + lang.toUpperCase(), fmt, lang, [], hook);
const B = pageVm(path.join(root, 'app/assets'), lang === 'en' ? 'en-US' : lang + '-' + lang.toUpperCase(), fmt, lang, [], hook);
// the changes decided, by what the source has: [name, test of the source, the decision]
const ALLOWED = [['n nCr r, n nPr r typed as other calculators do', /\d\s*n[CP]r\s*\d/, 'D-054 (2.2.0): read as comb(n, r), perm(n, r)']];
let seed = Number(process.argv[5] || 12345) >>> 0;
const rnd = () => { seed = (seed + 0x6D2B79F5) >>> 0; let t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const pick = (a) => a[Math.floor(rnd() * a.length)];
const atoms = ['1', '2', '3', '10', '0', '1.5', '2.5', '0.1', '1E3', '1E-3', '2.5E10', '12', '100', 'x', 'y', 'a', 'b', 'n', 'e', 'i', 'π', 'pi', '#1', 'ans', 'k', 't', 'm', 'kg', 'km', 's', 'A', 'N', 'T', 'x1', 'a_1', 'E', 'C', 'P', 'lb', 'lg', 'ft', 'in', 'min', '°', 'rad', 'deg', 'true', 'inf', '∞', '0x1F', '1,000'];
const ops = ['+', '-', '−', '×', '*', '÷', '/', '^', ' ', '', ' mod ', ' nCr ', ' nPr ', '%', '!', '!!', '²', '³', '⁻¹', ' to ', '→', '=', '<', '>', '<=', '>=', '!=', '≤', '≥', '≠', ',', ';', ' and ', ' or ', '&', '|', '√', '∛', ':=', '\\', '_', '.', '"', "'", ' xor ', '~', ' rem ', ' div ', '&&', '||', '..', '%%', '‰', '±', '°', '′', '″'];
const fns = ['sin(', 'cos(', 'tan(', 'ln(', 'log(', 'log10(', 'log2(', 'sqrt(', 'abs(', 'exp(', 'gamma(', 'root(', 'comb(', 'perm(', 'nCr(', 'nPr(', 'sum(', 'integrate(', 'diff(', 'limit(', 'solve(', 'max(', 'floor(', 'ceil(', 'round(', 'beta(', 'zeta(', 'factorial(', 'det(', 'mean(', '(', '[', '{', '|', 'lg(', 'lb(', 'gcd(', 'arcsin(', 'sinh(', 'cbrt(', 'sgn(', 're(', 'arg(', 'cross(', 'dot(', 'norm(', 'transpose(', 'identity(', 'trace('];
const close = [')', ']', '}', '|', ')', ')'];
const gen = () => { let s = ''; const n = 1 + Math.floor(rnd() * 9); for (let i = 0; i < n; i++) { const r = rnd(); s += r < 0.42 ? pick(atoms) : r < 0.74 ? pick(ops) : r < 0.9 ? pick(fns) : pick(close); } return s; };
const read = (q, src) => { try { const n = q.normalizeExpr(src), f = q.engineForm(n); return JSON.stringify([n, f && f.expr !== undefined ? f.expr : f, f && f.error ? 'error' : '']); } catch (e) { return 'THROWS ' + e.message; } };
const allowed = new Map(ALLOWED.map((a) => [a[0], 0])), bad = [];
let differ = 0;
for (let i = 0; i < N; i++) {
  const src = gen(), a = read(A, src), b = read(B, src);
  if (a === b) continue;
  differ++;
  const ok = ALLOWED.find((x) => x[1].test(src));
  if (ok) allowed.set(ok[0], allowed.get(ok[0]) + 1); else bad.push([src, a, b]);
}
console.log(JSON.stringify({ expressions: N, fmt, lang, differ, decided: Object.fromEntries(allowed), notDecided: bad.length }));
bad.sort((x, y) => x[0].length - y[0].length);
for (const [s, a, b] of bad.slice(0, 20)) console.log(JSON.stringify(s) + '\n   before: ' + a + '\n   now:    ' + b);
process.exit(bad.length ? 1 : 0);
