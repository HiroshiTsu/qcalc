// (the reviewer, 12-20) What the keys of the version before could type is read the same: normalizeExpr and engineForm of two versions of
// the page (tests/lib/page-vm.cjs, no engine) on random expressions made of the numbers, names, operators and functions of the old keys.
// A difference is a change of how QCalc reads an expression: each must be one the owner decided (listed in ALLOWED with its decision),
// else the test fails and shows the shortest examples. Greek letters are left out of the alphabet: D-058 ③ changed them on purpose.
// ((2.2.0, the reviewer's K-1 of 12-20, moved by QCalc実装 from handoff/reviews/coordinator-20261220-2.2.0b/tests/ into tests/refactor/
// and the CI: the page of release/2.1.1 taken out of git there. Also: the locale of each language as the page knows it, and the test fails
// when either page threw on more than 1 % of the expressions, so that a page that does not run at all is not "the same")
// Usage: node tests/refactor/typed-before.cjs <root of the repository> <assets of the version before> [how many, 100000] [seed] [dot|comma] [en|de|…]
//   e.g.  mkdir -p /tmp/prev && git archive origin/release/2.1.1 app/assets | tar -x -C /tmp/prev && node tests/refactor/typed-before.cjs . /tmp/prev/app/assets
// (S2 of plan/one-parser-221: these are the texts of the old way, READ.way 'old', kept until S5 takes it away; the tree's own: core/test/tree.test.ts, their values: tests/reading)
'use strict';
const path = require('node:path');
const root = path.resolve(process.argv[2] || '.'), before = path.resolve(process.argv[3]);
const N = Number(process.argv[4] || 100000), fmt = process.argv[6] || 'dot', lang = process.argv[7] || 'en';
const { pageVm } = require(path.join(root, 'tests/lib/page-vm.cjs'));
const hook = 'if (typeof Bridge !== "undefined" && Bridge.READ) Bridge.READ.way = "old"; window.qa={normalizeExpr, engineForm, lex: typeof QalcCore !== "undefined" && QalcCore.lex ? QalcCore.lex : null, forms: typeof QalcCore !== "undefined" && QalcCore.forms ? QalcCore.forms : null, symbols: typeof QalcCore !== "undefined" && QalcCore.symbols ? QalcCore.symbols : null, vars: typeof QalcCore !== "undefined" && QalcCore.vars ? QalcCore.vars : null};';
const LOCALE = { en: 'en-US', ja: 'ja-JP', de: 'de-DE', es: 'es-ES', fr: 'fr-FR', ko: 'ko-KR', 'zh-TW': 'zh-TW', 'pt-BR': 'pt-BR', it: 'it-IT', id: 'id-ID' };
const loc = LOCALE[lang] || lang + '-' + lang.toUpperCase();
const A = pageVm(before, loc, fmt, lang, [], hook);
const B = pageVm(path.join(root, 'app/assets'), loc, fmt, lang, [], hook);
// the changes decided, by what the source has: [name, test of the source, the decision]
// ((2.2.0, after QRF-46 and R-2, b4e3408) narrowed to what R-2 reads: numbers alone (digits and a decimal point) on both sides, between the
// start or the end, a space, + − × ÷ (+ - * /) or a bracket (ncrsOf in core/src/symbols.ts); 2^5 nCr 2, x1 nCr 2 … are not read so, and
// must read as before. In the format with the decimal comma both signs: "1,000 nPr 12" in German is 1.000 nPr 12, and "2.5" stays 2.5 in
// the expression sent, numbers alone both)
const NCR_B = '[\\s+\\-−×÷*/()[\\]{}]', NUM = '\\d+(?:' + (fmt === 'comma' ? '[.,]' : '\\.') + '\\d+)?';
const ALLOWED = [['n nCr r, n nPr r typed as other calculators do (numbers alone on both sides)', new RegExp('(?:^|' + NCR_B + ')' + NUM + '[ \\u00a0]*n[CP]r[ \\u00a0]*' + NUM + '(?=$|' + NCR_B + ')'), 'D-054, QRF-46, R-2 (2.2.0): read as comb(n, r), perm(n, r)'],
  // ((fix/input-hist-220, N-3) a "=" first with something after it that is not "=": left out (it was read 0 = …, "false")
  ['a "=" first is left out, as a formula is begun in a spreadsheet', /^[\s\u3000]*[=＝][\s\u3000]*[^=＝\s\u3000]/, 'D-072 (2.2.0): =2+3 is 2+3'],
  // ((2.2.1, NG-3) the ! after what a root or a function takes without brackets is of its value, as ln 4! is (√E2.5! was √E · 2.5!); inf0.1! has the value in brackets of its own, inf · gamma)
  ['2.5! right after a letter: of the root or the function before it, or in brackets of its own', /(?:[√∛∜]|l[bgn])[ \u00a0]*\p{L}+\d*[.,]\d+!|inf\d+[.,]\d+!/u, 'NG-3, D-130 (2.2.1)'],
  // ((2.2.1, RD-4) 0x1F2.5! is the factorial of one number of base 16: its last digits were taken for 2.5!, 0x1F · gamma(3.5))
  ['a factorial after the point of a number of base 16', /0[xX][\dA-Fa-f]*\.[\dA-Fa-f]+!/, 'RD-4, D-130 (2.2.1)'],
  ...(fmt === 'comma' ? [['the decimal comma of a number of base 16', /0[xX][\dA-Fa-f]*,[\dA-Fa-f]/, 'SW-3, D-130 (2.2.1): 0xA,8 is 0xA.8'],
    ['the , ; and . after a second or inch sign', /[^\s([{+\-−×÷*/^=<>≤≥≠,;&|√∛\\→"']["'].*[,;.]/, 'NG-86, D-139 (2.2.1): 37" begins no text, the comma after it is the decimal sign']] : [])];
let seed = Number(process.argv[5] || 12345) >>> 0;
const rnd = () => { seed = (seed + 0x6D2B79F5) >>> 0; let t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const pick = (a) => a[Math.floor(rnd() * a.length)];
const atoms = ['1', '2', '3', '10', '0', '1.5', '2.5', '0.1', '1E3', '1E-3', '2.5E10', '12', '100', 'x', 'y', 'a', 'b', 'n', 'e', 'i', 'π', 'pi', '#1', 'ans', 'k', 't', 'm', 'kg', 'km', 's', 'A', 'N', 'T', 'x1', 'a_1', 'E', 'C', 'P', 'lb', 'lg', 'ft', 'in', 'min', '°', 'rad', 'deg', 'true', 'inf', '∞', '0x1F', '1,000'];
const ops = ['+', '-', '−', '×', '*', '÷', '/', '^', ' ', '', ' mod ', ' nCr ', ' nPr ', '%', '!', '!!', '²', '³', '⁻¹', ' to ', '→', '=', '<', '>', '<=', '>=', '!=', '≤', '≥', '≠', ',', ';', ' and ', ' or ', '&', '|', '√', '∛', ':=', '\\', '_', '.', '"', "'", ' xor ', '~', ' rem ', ' div ', '&&', '||', '..', '%%', '‰', '±', '°', '′', '″'];
const fns = ['sin(', 'cos(', 'tan(', 'ln(', 'log(', 'log10(', 'log2(', 'sqrt(', 'abs(', 'exp(', 'gamma(', 'root(', 'comb(', 'perm(', 'nCr(', 'nPr(', 'sum(', 'integrate(', 'diff(', 'limit(', 'solve(', 'max(', 'floor(', 'ceil(', 'round(', 'beta(', 'zeta(', 'factorial(', 'det(', 'mean(', '(', '[', '{', '|', 'lg(', 'lb(', 'gcd(', 'arcsin(', 'sinh(', 'cbrt(', 'sgn(', 're(', 'arg(', 'cross(', 'dot(', 'norm(', 'transpose(', 'identity(', 'trace('];
const close = [')', ']', '}', '|', ')', ')'];
const gen = () => { let s = ''; const n = 1 + Math.floor(rnd() * 9); for (let i = 0; i < n; i++) { const r = rnd(); s += r < 0.42 ? pick(atoms) : r < 0.74 ? pick(ops) : r < 0.9 ? pick(fns) : pick(close); } return s; };
const read = (q, src) => { try { const n = q.normalizeExpr(src), f = q.engineForm(n); return JSON.stringify([n, f && f.expr !== undefined ? f.expr : f, f && f.error ? 'error' : '']); } catch (e) { return 'THROWS ' + e.message; } };
// ((2.2.1 stage 4, K7, the reviewer's direction of 12-22 03:2x) a text in quotes is not read or rewritten by engineForm (len("inf") stays
// len("inf"), as the engine reads the text): allowed only when that is the whole difference, that is when the version before, given the
// expression with its texts hidden (QalcCore.lex.hideTexts of this version), gives what this version gives, the texts put back
const K7 = 'a text in quotes is not rewritten (K7, 2.2.1 stage 4: hideTexts)';
const textsKept = (src, b) => {
  if (!B.lex || !/["']/.test(src)) return false;
  try {
    const n = A.normalizeExpr(src), H = B.lex.hideTexts(n), f = A.engineForm(H.text);
    return JSON.stringify([n, f && f.expr !== undefined ? H.back(f.expr) : f, f && f.error ? 'error' : '']) === b;
  } catch (e) { return false; }
};
// ((2.2.1, GC-1, handoff/integration/fix-gcd-product-221.md) gcd and lcm of whole numbers go to the engine as they are, or, with a 0 among them,
// as their value in brackets (2 gcd(12, 8) was 2 4, read as 24): allowed only when, their values put in, nothing else differs
const GC1 = 'gcd and lcm of whole numbers left to the engine, or their value in brackets (GC-1, 2.2.1)';
const g2 = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
const worked = (t) => t.replace(/(gcd|lcm)\(\s*([−-]?\d+(?:\s*,\s*[−-]?\d+)+)\s*\)/g, (all, f, l) => { const n = l.split(',').map((x) => BigInt(x.trim().replace(/[−-]/, ''))); return String(f === 'gcd' ? n.reduce(g2) : n.reduce((a, b) => (a && b ? (a / g2(a, b)) * b : 0n))); }).replace(/\((\d+)\)/g, '$1');
const gcdKept = (src, a, b) => /(?:gcd|lcm)\(/.test(src) && worked(a) === worked(b);
// ((2.2.1, D-119, D-120, fix/reading-calc-221) the forms read as textbooks do (ln²(x), √5e-2, 2e3², ln sin x, log2 8(5), 50%², sin^2 x): allowed
// only when the version before, given the expression with those forms written out (QalcCore.forms.readForms of this version, tested in
// core/test/forms.test.ts and asked of the engine in tests/reading), gives what this version gives. (RD-1, RD-4, 2.2.1) So with the factorials of numbers
// that are not whole written as gamma (QalcCore.forms.gammas: sin(0.5)!, 5e-1!)
// ((2.2.1, CV-12) and with y or z before a function as its factor (QalcCore.vars.apart: yln(5), zsin(1), which the engine read as units, 5n yL, 1 zs·in), and the
// variable of integrate, diff, solve … in its place (QalcCore.vars.readCalls: CV-10 to CV-15)
const D119 = 'a form read as textbooks do (D-119, D-120, 2.2.1: QalcCore.forms.readForms)';
// ((NG-15, 2.2.1) ";" between the values of a call written ",": what the version before gave with that alone changed is what this one gives)
const NG15 = '";" between the values of a call is "," (NG-15, D-130, 2.2.1: core/test/symbols.test.ts)';
const semi = (src) => { const n = A.normalizeExpr(src), m = B.symbols.readSymbols(n); return m !== n && m.length === n.length && Array.from(m).every((c, i) => c === n[i] || (c === ',' && n[i] === ';')) ? m : null; };
const formsRead = (src, b, as) => {
  if (!B.forms) return false;
  try {
    const n = as === undefined ? A.normalizeExpr(src) : as, H = B.lex.hideTexts(n), V = B.vars, r0 = B.forms.readForms(V ? V.apart(H.text) : H.text), r1 = V ? V.readCalls(r0).expr : r0, t = B.forms.gammas ? B.forms.gammas(r1) : r1, f = A.engineForm(t);
    if (t === H.text && as === undefined) return false;
    const r = JSON.stringify([n, f && f.expr !== undefined ? H.back(f.expr) : f, f && f.error ? 'error' : '']);
    return r === b || gcdKept(src, r, b);
  } catch (e) { return false; }
};
const allowed = new Map(ALLOWED.map((a) => [a[0], 0]).concat([[K7, 0], [GC1, 0], [D119, 0], [NG15, 0]])), bad = [];
let differ = 0, threwA = 0, threwB = 0;
for (let i = 0; i < N; i++) {
  const src = gen(), a = read(A, src), b = read(B, src);
  if (/^THROWS/.test(a)) threwA++;
  if (/^THROWS/.test(b)) threwB++;
  if (a === b) continue;
  differ++;
  const ok = ALLOWED.find((x) => x[1].test(src));
  if (ok) allowed.set(ok[0], allowed.get(ok[0]) + 1); else if (textsKept(src, b)) allowed.set(K7, allowed.get(K7) + 1); else if (gcdKept(src, a, b)) allowed.set(GC1, allowed.get(GC1) + 1); else if (formsRead(src, b)) allowed.set(D119, allowed.get(D119) + 1); else if (semi(src) !== null && formsRead(src, b, semi(src))) allowed.set(NG15, allowed.get(NG15) + 1); else bad.push([src, a, b]);
}
console.log(JSON.stringify({ expressions: N, fmt, lang, differ, decided: Object.fromEntries(allowed), notDecided: bad.length, threwBefore: threwA, threwNow: threwB }));
bad.sort((x, y) => x[0].length - y[0].length);
for (const [s, a, b] of bad.slice(0, 20)) console.log(JSON.stringify(s) + '\n   before: ' + a + '\n   now:    ' + b);
process.exit(bad.length || !(N > 0) || threwA > N / 100 || threwB > N / 100 ? 1 : 0);
