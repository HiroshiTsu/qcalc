// (the reviewer, 12-20) What the keys of the version before could type is read the same: normalizeExpr and engineForm of two versions of
// the page (tests/lib/page-vm.cjs, no engine) on random expressions made of the numbers, names, operators and functions of the old keys.
// A difference is a change of how QCalc reads an expression: each must be one the owner decided (listed in ALLOWED with its decision),
// else the test fails and shows the shortest examples. Greek letters are left out of the alphabet: D-058 ③ changed them on purpose.
// ((2.2.0, the reviewer's K-1 of 12-20, moved by QCalc実装 from handoff/reviews/coordinator-20261220-2.2.0b/tests/ into tests/refactor/
// and the CI: the page of release/2.1.1 taken out of git there. Also: the locale of each language as the page knows it, and the test fails
// when either page threw on more than 1 % of the expressions, so that a page that does not run at all is not "the same")
// Usage: node tests/refactor/typed-before.cjs <root of the repository> <assets of the version before> [how many, 100000] [seed] [dot|comma] [en|de|…]
//   e.g.  mkdir -p /tmp/prev && git archive origin/release/2.1.1 app/assets | tar -x -C /tmp/prev && node tests/refactor/typed-before.cjs . /tmp/prev/app/assets
// ((2.2.1, S5 of plan/one-parser-221) the way of before is out of the page: what the version before sent to the engine is read by the tree, and must be the same
// expression as the text typed (tests/lib/alike.cjs). So what the keys typed is not turned into something else; how an expression is read, against the version before
// and against the values decided, is compared by tests/reading/tree-shadow.cjs --old and tree-oracle.cjs. The exceptions of the readings (D-119, NG-15, GC-1, K7) went)
'use strict';
const path = require('node:path');
const root = path.resolve(process.argv[2] || '.');
// (no assets of before given: the page of release/2.1.1, out of git)
const before = process.argv[3] ? path.resolve(process.argv[3]) : (() => {
  const { execFileSync } = require('node:child_process'), git = (...a) => execFileSync('git', a, { cwd: root, maxBuffer: 1 << 28 }), to = require('node:fs').mkdtempSync(path.join(require('node:os').tmpdir(), 'prev211-'));
  try { git('rev-parse', '-q', '--verify', 'origin/release/2.1.1'); } catch (e) { git('fetch', '-q', 'origin', '+refs/heads/release/2.1.1:refs/remotes/origin/release/2.1.1'); }
  execFileSync('tar', ['-x', '-C', to], { input: git('archive', 'origin/release/2.1.1', 'app/assets') });
  return path.join(to, 'app/assets');
})();
const N = Number(process.argv[4] || 100000), fmt = process.argv[6] || 'dot', lang = process.argv[7] || 'en';
const { pageVm } = require(path.join(root, 'tests/lib/page-vm.cjs'));
const hook = 'window.qa={normalizeExpr, engineForm, QalcCore: typeof QalcCore !== "undefined" ? QalcCore : null, lex: typeof QalcCore !== "undefined" && QalcCore.lex ? QalcCore.lex : null, forms: typeof QalcCore !== "undefined" && QalcCore.forms ? QalcCore.forms : null, symbols: typeof QalcCore !== "undefined" && QalcCore.symbols ? QalcCore.symbols : null, vars: typeof QalcCore !== "undefined" && QalcCore.vars ? QalcCore.vars : null};';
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
  // ((2.3.0, NG-344, fix/doors-230) LaTeX without dollars is read: \\sqrt, \\sin; the page of before took the \\ of one letter, \\s and then qrt)
  ['the name of a function after \\ is LaTeX', /\\\p{L}{2,}/u, 'NG-344, D-164 (2.3.0): no expression of the keys of 2.1.1'],
  // ((2.3.0, NG-342, core/src/spoken.ts) as it is said: "100 is" asks for the value, as = does)
  ['"is" at the end, as it is said', /\d *is$/, 'NG-342 (2.3.0)'],
  // ((fix/input-hist-220, N-3) a "=" first with something after it that is not "=": left out (it was read 0 = …, "false")
  ['a "=" first is left out, as a formula is begun in a spreadsheet', /^[\s\u3000]*[=＝][\s\u3000]*[^=＝\s\u3000]/, 'D-072 (2.2.0): =2+3 is 2+3'],
  // ((2.2.1, NG-3) the ! after what a root or a function takes without brackets is of its value, as ln 4! is (√E2.5! was √E · 2.5!); inf0.1! has the value in brackets of its own, inf · gamma)
  ['2.5! right after a letter: of the root or the function before it, or in brackets of its own', /(?:[√∛∜]|l[bgn])[ \u00a0]*\p{L}+\d*[.,]\d+!|inf\d+[.,]\d+!/u, 'NG-3, D-130 (2.2.1)'],
  // ((2.2.1, S5) x0.1! was xgamma(0.1 + 1), one word with the letter before it (igamma is a function of its own): the tree writes the factorial by itself; 1,000! of a number with
  // zeros after its decimal sign goes to the engine as it is)
  ['the factorial of a decimal after a letter, and of one that is whole', /[\p{L}_⁰¹²³⁴-⁹]\d+[.,]\d+!|\d[.,]0+!|factorial\(\s*\d+[.,]0+\)/u, 'NG-1, D-130 (2.2.1)'],
  ['\\inf (the sign \\ takes one letter), and inf before a sign of inch or foot or := (∞" began a text)', /\\inf|inf\s*(?:["\']|(?:\(\s*\)\s*)?:=)|(?:to|→).*inf /, 'S5 (2.2.1): no expression of the keys of 2.1.1'],
  // ((2.2.1, NG-321) in a text whose brackets do not pair, or with a \\ before the name, 2.1.1 put gamma into the name: cos(1.5)!PP) was cosgamma((1.5) + 1)PP), \\re(2.5)! \\regamma(…); it is
  // (cos(1.5))! · PP. With the brackets right both say cos(1.5)!)
  ['the factorial of a function of a decimal', /\p{L}\(\d+[.,]\d+\)!/u, 'NG-321 (2.2.1)'],
  // ((2.2.2, R16) gcd(1, 0) goes to the engine, which takes a 0 now; the page had worked it out: 1)
  ['gcd and lcm with a 0 among whole numbers', /(?:gcd|lcm)\([^)]*(?<![\d.])0+(?![\d.]*[1-9])/, 'R16, D-146 (2.2.2)'],
  // ((2.2.1, NG-129) #12.5! is line 12 times .5!, as #12.5 is line 12 times .5 (a line's number has no decimals); 2.1.1 sent #gamma(12.5 + 1), a # with no number
  ['the factorial of a decimal after the number of a line', /#\d+[.,]\d+!/, 'NG-129 (2.2.1)'],
  // ((2.2.1, RD-4) 0x1F2.5! is the factorial of one number of base 16: its last digits were taken for 2.5!, 0x1F · gamma(3.5))
  ['a factorial after the point of a number of base 16', /0[xX][\dA-Fa-f]*\.[\dA-Fa-f]+!/, 'RD-4, D-130 (2.2.1)'],
  // ((2.3.1, D-195) an is a year on the French page; the English page stops at it and asks for a·n. aN, An and AN are not in this: 5 aN is an attonewton, R-09)
  ...(lang === 'fr' ? [['an, a year in French', /(?<![\p{L}\p{N}_\\])\d*[.,]?\d*an(?![\p{L}\p{N}_])|\p{L}\(an[,;)]/u, 'D-195 (2.3.1)']] : []),
  ...(fmt === 'comma' ? [['the decimal comma of a number of base 16', /0[xX][\dA-Fa-f]*,[\dA-Fa-f]/, 'SW-3, D-130 (2.2.1): 0xA,8 is 0xA.8'],
    ['the , ; and . after a second or inch sign', /[^\s([{+\-−×÷*/^=<>≤≥≠,;&|√∛\\→"']["'].*[,;.]/, 'NG-86, D-139 (2.2.1): 37" begins no text, the comma after it is the decimal sign']] : [])];
// (above the generator: tests/reading/shadow-texts.cjs takes the text from atoms to read, and runs it alone)
const { sent, plain } = require('../lib/alike.cjs')(B);
let seed = Number(process.argv[5] || 12345) >>> 0;
const rnd = () => { seed = (seed + 0x6D2B79F5) >>> 0; let t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const pick = (a) => a[Math.floor(rnd() * a.length)];
const atoms = ['1', '2', '3', '10', '0', '1.5', '2.5', '0.1', '1E3', '1E-3', '2.5E10', '12', '100', 'x', 'y', 'a', 'b', 'n', 'e', 'i', 'π', 'pi', '#1', 'ans', 'k', 't', 'm', 'kg', 'km', 's', 'A', 'N', 'T', 'x1', 'a_1', 'E', 'C', 'P', 'lb', 'lg', 'ft', 'in', 'min', '°', 'rad', 'deg', 'true', 'inf', '∞', '0x1F', '1,000'];
const ops = ['+', '-', '−', '×', '*', '÷', '/', '^', ' ', '', ' mod ', ' nCr ', ' nPr ', '%', '!', '!!', '²', '³', '⁻¹', ' to ', '→', '=', '<', '>', '<=', '>=', '!=', '≤', '≥', '≠', ',', ';', ' and ', ' or ', '&', '|', '√', '∛', ':=', '\\', '_', '.', '"', "'", ' xor ', '~', ' rem ', ' div ', '&&', '||', '..', '%%', '‰', '±', '°', '′', '″'];
const fns = ['sin(', 'cos(', 'tan(', 'ln(', 'log(', 'log10(', 'log2(', 'sqrt(', 'abs(', 'exp(', 'gamma(', 'root(', 'comb(', 'perm(', 'nCr(', 'nPr(', 'sum(', 'integrate(', 'diff(', 'limit(', 'solve(', 'max(', 'floor(', 'ceil(', 'round(', 'beta(', 'zeta(', 'factorial(', 'det(', 'mean(', '(', '[', '{', '|', 'lg(', 'lb(', 'gcd(', 'arcsin(', 'sinh(', 'cbrt(', 'sgn(', 're(', 'arg(', 'cross(', 'dot(', 'norm(', 'transpose(', 'identity(', 'trace('];
const close = [')', ']', '}', '|', ')', ')'];
const gen = () => { let s = ''; const n = 1 + Math.floor(rnd() * 9); for (let i = 0; i < n; i++) { const r = rnd(); s += r < 0.42 ? pick(atoms) : r < 0.74 ? pick(ops) : r < 0.9 ? pick(fns) : pick(close); } return s; };
const read = (q, src) => { const n = q.normalizeExpr(src), f = q.engineForm(n); return f && f.expr !== undefined ? (f.error ? { error: f.error } : { expr: f.expr }) : { expr: f }; };
const allowed = new Map(ALLOWED.map((a) => [a[0], 0])), bad = [];
let same = 0, refused = 0, threwA = 0, threwB = 0;
for (let i = 0; i < N; i++) {
  const src = gen();
  let a = null, b = null;
  try { a = read(A, src); } catch (e) { threwA++; }
  try { b = read(B, src); } catch (e) { threwB++; }
  if (!a || !b) continue;
  if (b.error || a.error) { refused++; continue; } // (most of what is made at random is no expression: the tree says so)
  // ((2.2.2, R16) 0.5! goes to the engine as it is: 2.1.1 wrote gamma(0.5 + 1) for it, the same)
  const as = (t) => t.replace(/inf(?!\p{L})/gu, '∞'), x = as(sent(a.expr.replace(/gamma\((\d*[.,]?\d*(?:[eE][+\-−]?\d+)?) \+ 1\)/g, '(($1)!)'))), y = as(plain(b.expr)); // (the engine's inf is its ∞)
  if (x === y) { same++; continue; }
  const ok = ALLOWED.find((z) => z[1].test(src));
  if (ok) allowed.set(ok[0], allowed.get(ok[0]) + 1); else bad.push([src, a.expr, b.expr]);
}
console.log(JSON.stringify({ expressions: N, fmt, lang, same, refused, decided: Object.fromEntries(allowed), notDecided: bad.length, threwBefore: threwA, threwNow: threwB }));
bad.sort((x, y) => x[0].length - y[0].length);
for (const [s, a, b] of bad.slice(0, 20)) console.log(JSON.stringify(s) + '\n   before: ' + a + '\n   now:    ' + b);
process.exit(bad.length || same < N * 0.12 || threwA > N / 100 || threwB > N / 100 ? 1 : 0);
