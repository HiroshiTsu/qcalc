// The expressions that the old and the new way of reading are compared on (tests/reading/tree-shadow.cjs, G of handoff/plan/one-parser-221.md): what people type, what the
// app and its manual show, and what is made at random. texts(group) gives { t: as typed, comma, angle, want } …; want: the right value or text where one is known.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ROOT = path.join(__dirname, '../..'), read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8'), json = (f) => JSON.parse(read(f));
const LANGS = ['en', 'ja', 'de', 'es', 'fr', 'ko', 'zh-TW', 'pt-BR', 'it', 'id'], COMMA = new Set(['de', 'es', 'fr', 'pt-BR', 'it', 'id']);

// by hand: what the trees have not: conversions, where, dates, logic, definitions, comparisons, texts, signs of all kinds. One a line
const HAND = `
5 km to m;5km→m;60 mph to km/h;100 km/h to m/s;3 ft + 2 in to cm;5'3" to cm;6 ft 2 in;1 h 30 min to s;2 h 30 min;25 °C to °F;300 K to °C;100 °F to °C;5 lb to kg;12 oz to g;1 L to cm³;5 kWh to J;30 坪 to m²
1.5 kg × 9.8 m/s²;3 N × 2 m;50 kg·m/s² to N;5 m/s;10 m/2 s;10 m / 2 s;100 km/2 h to km/h;3 kg/m³;2 m²;2 m^2 to cm²;(2 m)²;m²;5 m;5m;5 m²·3;3 m × 4 m;1/2 m;1/(2 m);2 kg·m;kg m;5 mol;2 μm;2 Ω + 3 kΩ;5 mA × 2 kΩ;3 GHz to Hz;1 Gbit/s to MB/s;1 MiB to B
100 USD to JPY;¥1500 + 10%;$20 × 3;50 € − 15%;1 au to km;1 ly to km;c to km/s;5 min;min(5, 3);3 h;3 d;1 t;5 a;h c;g;5 g;9.8 m/s^2 × 10 s;1 bar to Pa;1 atm to kPa;20 % of 50;15% of 200;5 % 3;5%3;17 mod 5;17 % 5;−7 mod 3;7.5 mod 2;-7 rem 3
x^2 where x = 3;x^2 + y where x = 3 and y = 2;sin(x) where x = π/6;2x + 1 where x = 1/2;a + b where a = 1, b = 2;x where x = 5%;x² where x=-3
1 000 + 1;1 234 567;1,234;1,234.5;1 000%;2 000 × 3;0.000 001;1e3;1E3;1.5e-3;2e3 + 1;2 × 10^3;2×10³;1.5×10^-3;5e;5e2x;2e;3e^2;3 e^2;1ee3;.5 + .25;5.;5. + 1;007;1_000
[1, 2, 3];[1 2 3];[1, 2; 3, 4];[1 2; 3 4];[1 -2; 3 4];[1 - 2; 3 4];[x -1; 1 2];[sin(1), 2];[1, 2; 3, 4]^-1;[1, 2; 3, 4]^T;[1, 2; 3, 4]ᵀ;inverse([1 2; 3 4]);det([1 2; 3 4]);[1, 2] · [3, 4];[1, 2, 3] × [4, 5, 6];cross([1 2 3], [4 5 6]);[1, 2]+[3, 4];2[1, 2];[1, 2]2;[1,2,3]/2;‖[3, 4]‖;|[3, 4]|;eigenvalues([2 1; 1 3]);rank([1 2; 2 4]);transpose([1 2; 3 4]);[[1, 2], [3, 4]];[5% 10%];[5 % 10];[1 000 2 000];[a, b];[π e];[2π 3];[1/2 3/4];[1 +2];[1 + 2]
2026-12-25 − 2026-12-23;2026-12-23 + 10 days;2026-12-23;"2026-12-23" + 5 days;days(2026-01-01, 2026-12-25);2026/12/23;weekday(2026-12-23);10:30 + 1:45;1:30:00 to s;12:00 − 8:15;2026-02-30;2026 - 12 - 23;8281-9-2;1-2-3
1 < 2;1 > 2;2 = 2;2 == 2;1 ≠ 2;1 != 2;3 ≤ 3;3 <= 3;1 < 2 < 3;1 < 2 and 2 < 3;1 > 2 or 2 < 3;not (1 > 2);¬(1 > 2);!(1 > 2);5 and 3;5 or 3;5 & 3;5 | 3;5 xor 3;5 ⊕ 3;~5;not 5;5 << 2;5 >> 1;1 ∧ 0;1 ∨ 0;true;false;x = 5;x^2 = 4;2x + 3 = 7;x > 3;if(1 < 2, 5, 6);if(x > 0, x, −x) where x = −3
0xFF;0xff;0xFF + 1;0b1011;0o17;0x1F to dec;255 to hex;255 to bin;255 to oct;0xA × 0b11;0xF e;0xFe;0x1F and 0xF;0x1F & 0xF;FF;0x;0xG;1010 to base 2;hex(FF);bin(101);0x1.8;0xFF²;0xFF!;2 0xF;0xF2
sin 30;sin 30°;sin(30°);sin30;sinx;sin x;sin 2x;sin 2 x;sin x cos x;sin x + 1;sin(x)^2;sin^2(x);sin²x;sin x²;sin^-1(0.5);sin⁻¹ 0.5;arcsin 0.5;asin(1);2sin(1);2 sin 1;x sin x;xsin(1);sin(1)cos(1);sin 1 cos 1;sinh 1;sin -1;sin(-1);-sin 1;cos π;tan 45°;sin 1/2;sin(1)/2;sin 1 / 2;ln 2;ln2;ln 2e;log 100;log(100);log 100 + 1;log10(100);log₁₀ 100;log₂ 8;log₂8;log2(8);log(8, 2);lg 100;lb(8);lb 8;ln e^2;ln(e)^2;exp 1;exp(1);e^1;e^-1;e^x;e^2x;e^(2x);ln ln 10;ln √2;√ln 2
√2;√4+5;√(4+5);√16x;√2×3;√2/2;√x²;√x^2;√-4;√(-4);2√3;√2√3;√√16;∛27;∛8x;∜16;√9!;√(9)!;(√9)!;sqrt 4;sqrt(4);sqrt(4)^2;√(4)²;root(27, 3);cbrt(27);√ 4;2 √ 4;√|-16|;√5%;4√16;³√27
2^3;2^3^2;(2^3)^2;-2^2;(-2)^2;2^-2;2^−2;2^(1/2);2^1/2;2²;2³²;2⁻²;2^3!;3²!;(3²)!;x²y;x^2y;x^2 y;2x^2;(2x)^2;2^x;2^x+1;2^2x;2**3;2^+3;2^ 3;2 ^3;10^3m;a^b;x⁻¹;2^2^2^2;1/2^2;-x²;−3²
3!;3!!;3! + 1;3!2;(3)!;(1+2)!;0.5!;-3!;3!^2;2^3!;5!/3!;x!;n!;gamma(5);Γ(5);5 !;3‼;0!;170!;1000!
1/2x;1/2 x;1 / 2x;1 / 2 x;1/2(3);1/2 (3);6/2(1+2);6÷2(1+2);6÷2 (1+2);6 ÷ 2 (1+2);1/2/3;1/(2/3);a/bc;a/b c;2/3x;2/3π;x/2y;1/xy;1/x y;1÷2×3;1/2·3;8/2/2;1/2+1/3;(1)/(2);1/-2;1/−2;5⁄3
100 + 10%;100 − 10%;100+10%;100 + 10% − 10%;10% + 5%;50% × 200;200 × 50%;5%;5% + 1;(5%);100 + (10%);100 × (1 + 10%);10%²;(10%)²;5% × 3;5%·3;5‰;100 + 5‰;10% of 200;x + 10%;(x + 1) + 10%;100 + 5 × 10%;1980 − 10%;48 + 20%;-10%;100 + -10%;10%%;50%!
|−5|;|x|;|-3|+|4|;||-3|-5|;|2-5|²;|-3|!;2|-3|;|-3|2;|3+4i|;|1/2|;a|b;5|3;|x-1|/2;abs(−3);abs -3;√|x|;|sin(1)|;|−3| mod 2;|2|x||+2;2||-3|-5|;|||2|||-1
i;i²;2i;3+4i;(1+2i)(3-i);1/(1+i);e^(iπ);√(-1);conj(1+i);Re(3+4i);arg(1+i);2i^2;i^i;5i x;xi;ix;πi;iπ;2πi
integrate(x²);integrate(x^2, 0, 1);integrate(x^2, 0, 1, x);integrate(x, x);integrate(sin(x), 0, π);∫(x²);∫(x², 0, 1);∫ x^2 dx;integral(2x, x);integrate(t^2, 0, 1, t);integrate(2k, 0, 3, k);integrate(x y, 0, 1, y);integrate(e^(-x^2), −∞, ∞);diff(x^3);diff(x^3, x);diff(x^3, x, 2);diff(sin(x), x, 1, 0);diff(t², t);diff(x!, x);d/dx(x^2);derivative(x^2);sum(k, 1, 10, k);sum(n^2, 1, 5);Σ(k², 1, 3, k);∑(1/k, 1, 4, k);product(k, 1, 5, k);Π(k, 1, 5, k);limit(sin(x)/x, 0);limit(1/x, ∞);lim(x^2, 3);limit((1+1/n)^n, ∞, n);solve(x^2 = 4);solve(x^2 = 4, x);solve(2t = 6, t);solve(x^2 − 5x + 6 = 0);taylor(sin(x), x, 0, 5);multisolve([x+y=3, x-y=1], [x, y]);dsolve(diff(y, x) = y);factor(12);x^4 − 1 to factors;(x+1)^2 to expand;expand((x+1)^2);gcd(12, 8);gcd (12, 8) + 1;2 gcd(12, 8);lcm(4, 6);gcd(12; 8);max(1, 2, 3);max (3, 1) × 2;round(2.5);round(3.14159, 2);round 2.5 + 1;floor(-1.5);comb(5, 2);nCr(5, 2);5 nCr 2;5nCr2;₅C₂;perm(5, 2);5 nPr 2;atan2(1, 1);mean(1, 2, 3);stdev(1, 2, 3);normdist(1);normdist(2, 2%, 2);erf(0.5);zeta(2);besselj(0, 1)
x + 1;2x + 3x;xy;xyz;x y;x·y;ab;abc;x1;x_1;x₁;α + β;θ;2θ;sin(θ);π;2π;π²;πr²;2πr;pi;2pi;pi r^2;e;ℯ;∞;-∞;φ;golden;x x;x(x+1);(x+1)(x−1);(x+1)x;2(3);(2)(3);(2)3;x(2);f(2);π(2);e(2);i(2);5(2)²;a(b+c);kx;km;k m;mx;nx;tx;2k;2k + 1;2M;c;G;g;h
"text";"5 + 3";concatenate("a", "b");len("abc");'x';'x' + 1;\\t;\\t + 1;2\\k;;#1;#1 + 1;2#1;#1²;ans;ans + 1;2ans;ans²;ans!;-ans;√ans;#1 × ans;(ans);sin ans;ans ans
１＋２；２×３；（１＋２）×３；３．５＋１；ｓｉｎ（１）；２＾３；５０％;2×3;2·3;2⋅3;2∙3;2∗3;6÷2;6∕2;6:2;5−3;5–3;5—3;5‐3;2﹢3;3×−2;3*-2;3--2;3+-2;3−−2;+3;++3;--3;2+;×3;*3;(;);();2(;(2;2);(2+3;2+3);((2+3);[1;[1, 2;{1+2}×3;{[(1)]}
f(x) := x^2;a := 5;a = 5;x := 3;save(5, "q");f := 3x;y = 2x + 1;x^2 + y^2 = 1;1, 2;1; 2;1 2;1 2 3;2 3/4;5 1/2;x^2 3;1.2.3;1..2;1…5;1...5;5 5 5;2x3;x2;x 2;2 x;=2+3;==2;2+3=;2+3 =;1+1/;sin;sin();sin(;ln;√;^2;!;%;5 +% 3
`;
const split = (s) => { // (";" parts them, but not one in brackets or in quotes)
  const out = []; let d = 0, q = '', cur = '';
  for (const c of s) { if (q) { cur += c; if (c === q) q = ''; continue; } if (c === '"' && !/[\d']$/.test(cur)) q = c; if ('([{'.includes(c)) d++; if (')]}'.includes(c) && d) d--; if (c === '；' || (c === ';' && !d)) { out.push(cur); cur = ''; } else cur += c; }
  return out.concat(cur).map((x) => x.trim()).filter(Boolean);
};
// the lines whose brackets do not close are parted at every ";"
const hand = () => HAND.trim().split('\n').flatMap((l) => (/\(;\)|\[1;\[|sin\(;/.test(l) ? l.split(/[;；]/).map((x) => x.trim()).filter(Boolean) : split(l)));

const TOOL = require('./manual-says.cjs').NOT_ONE.filter(([, why]) => /for the tool (?:of the schedule|that traces)/.test(why)).map(([r]) => r);
if (TOOL.length !== 2) throw new Error('manual-says.cjs: the inputs of the tools are not found');
function manual(lang) {
  const s = read('manual/src/' + lang + '.txt'), out = new Set();
  for (const m of s.matchAll(/`([^`\n]{1,200})`/g)) { const t = m[1].trim(); if (!/^[=≈]\s|→$|\\frac|\[\[|…$/.test(t)) out.add(t); }
  return Array.from(out);
}
// every text in the page's code that is an expression: the examples, the samples, the cards, the hints. What is no expression is refused by both ways, or says that a name
// is not known, and is left out by tree-shadow.cjs (loose)
function app() {
  const out = new Set();
  for (const d of ['page/app', 'app/assets']) for (const f of fs.readdirSync(path.join(ROOT, d))) {
    if (!/\.js$/.test(f) || /^(?:i18n|app\.js|qalc-core|licenses|mathview|mltex|math3d|realview)/.test(f)) continue;
    const s = read(d + '/' + f).split('\n').filter((l) => !/^\s*\/\//.test(l)).join('\n');
    for (const m of s.matchAll(/'((?:[^'\\\n]|\\.){2,90})'/g)) { const t = m[1].replace(/\\(.)/g, '$1'); if (/\d|\(|\^|²/.test(t) && /[+\-−×*/÷^=<>(%!²³√ ]|to /.test(t) && !/^t\.|[\u3040-\u30ff\u3400-\u576f\u576b-\u9fff]|\p{L}{3,} \p{L}{3,}|[?“”]/u.test(t) && !/[{}#$]|:\/\/|px|rgba?|\.(?:js|css|png)|^[.\w]*\[|class|^\s|\s$|\bvar\b|=>|&&|\|\||;$/.test(t)) out.add(t); }
  }
  return Array.from(out);
}
// the expressions made of the keys of 2.1.1 (tests/refactor/typed-before.cjs, its own generator, taken out of its text)
function before(n, seed0, fmt) {
  const s = read('tests/refactor/typed-before.cjs'), a = s.indexOf('const atoms = '), b = s.indexOf('const read = (q, src)');
  let seed = seed0 >>> 0;
  const rnd = () => { seed = (seed + 0x6D2B79F5) >>> 0; let t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const gen = vm.runInNewContext('(function () {' + s.slice(a, b) + '; return gen; })()', { rnd, pick: (l) => l[Math.floor(rnd() * l.length)], fmt, Math });
  const out = new Set();
  while (out.size < n) out.add(gen());
  return Array.from(out);
}

// a ± b as it is written: of numbers, units, letters, brackets; with %, ‰, ‱; alone and beside other operations (NG-509〜511: no text of the search had a unit before a ±)
function spread(n, seed0) {
  let seed = (seed0 * 7919 + 13) >>> 0;
  const r = (k) => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return Math.floor(seed / 4294967296 * k); }, p = (l) => l[r(l.length)];
  const SAME = [['m', 'cm', 'mm', 'km'], ['kg', 'g'], ['V', 'mV'], ['s', 'ms'], ['°C'], ['Ω', 'kΩ'], ['m/s', 'km/h', 'cm/s'], ['m²', 'cm²'], ['m^2', 'cm^2'], ['m/s^2'], ['W/m^2'], ['N m'], ['°'], ['kW h']];
  const out = new Set();
  while (out.size < n) {
    const u = p(SAME), a = p([String(2 + r(98)), (2 + r(98)) + '.' + (1 + r(9))]), b = p(['1', '0.5', '0.1', '2']), sp = p([' ', ' ', '']), pm = p([' ± ', '±']);
    const one = p([
      () => a + sp + p(u) + pm + b + sp + p(u), () => a + sp + p(u) + pm + b + sp + p(u), () => a + pm + b + p(['%', ' %', '‰', '‱']), () => a + sp + p(u) + pm + b + '%', () => a + pm + b + ' ' + p(u), () => '(' + a + pm + b + ') ' + p(u),
      () => p(['2 pi', '2π', 'π', '3(4+5)', '(4+5)', '5!', 'sqrt(16)', 'ln(5)', '|-8|', '2(3)', '3²']) + pm + b, () => a + pm + b, () => a + pm + b + 'π'
    ])();
    out.add(p([one, one, one, '3 × ' + one, one + ' × 2', one + ' / 2', '(' + one + ')/2', '2(' + one + ')', '-' + one, '(' + one + ')^2', '(' + one + ')²', one + ' + ' + one, 'sqrt(' + one + ')', /[a-zΩ°²]$/.test(one) ? one + ' to ' + p(u) : one + ' + 5']));
  }
  return Array.from(out);
}

const GROUPS = {
  spread: (n, seed) => spread(Math.min(n || 300, 1500), seed || 1).map((t) => ({ t })),
  // the three readings the owner decided on 12-23 at 05:35 (D-137), and what stays as it was beside them
  d137: () => {
    const g = { 6: 6, 24: 24, 120: 120, 40320: 40320 }, half = Math.sqrt(Math.PI) / 2, { log, sin, cos, exp, log2, log10 } = Math;
    return [['ln 5!', log(g[120])], ['ln5!', log(g[120])], ['log₂ 8!', log2(g[40320])], ['log₂8!', log2(g[40320])], ['log₁₀ 4!', log10(g[24])], ['lg 4!', log10(g[24])], ['sin 0.5!', sin(half)], ['cos 3!', cos(6)], ['exp 2!', exp(2)], ['ln 5!!', log(15)], ['ln 5! + 1', log(g[120]) + 1], ['2 ln 5!', 2 * log(g[120])],
      ['-ln 3!', -log(6)], ['ln 3! × 2', 2 * log(6)], ['ln 3!/2', log(6) / 2], ['ln sin 2!', log(sin(2))], ['sin²0.5!', sin(half) ** 2], ['ln x!', log(1.5446858458505940), 1], ['ln π!', log(7.188082728976033)], ['ln 4! − ln 3!', log(4)], ['sin(0.5)!', 0.7894, 0], ['ln(5)!', undefined], ['(ln 5)!', undefined], ['ln(5!)', log(g[120])],
      ['2 − (3%)', 1.97], ['100 + (10%)', 100.1], ['100 − (10%)', 99.9], ['100 + ((10%))', 100.1], ['100 + (-10%)', 99.9], ['100 + (5% + 5%)', 100.1], ['5 × (3%)', 0.15], ['(3%)', 0.03], ['100 + 10%', 110], ['100 − 10%', 90], ['100 + -10%', 90], ['100 + 5‰', 100.5], ['100 + (5‰)', 100.005], ['(100 + 10%) + (10%)', 110.1], ['50% + (10%)', 0.6], ['200 + (10%) × 50', 205],
      ['diff(2t)', 2], ['diff(3k + 1)', 3], ['diff(2a)', 2], ['diff(5m)', 5], ['integrate(2t, 0, 3)', 9], ['integrate(k², 0, 3)', 9], ['sum(k², 1, 3)', 14], ['sum(2n, 1, 4)', 20], ['product(k, 1, 4)', 24], ['limit(sin(t)/t, 0)', 1], ['diff(2x)', 2], ['diff(2t, t)', 2], ['diff(a x)', undefined], ['solve(2t = 6)', 3]]
      .filter((q) => q[1] !== 0.7894).map(([t, want, x]) => Object.assign({ t }, want === undefined ? {} : { want }, x ? { x: true } : {}));
  },
  // (x is 1.7 where the value decided is a number, as in reading-cross.cjs)
  decided: () => { const D = require('./decided.cjs'); return D.ROWS.concat(D.OPEN || []).map(([t, want]) => ({ t, want: want === D.SAID ? undefined : want, x: typeof want === 'number' && /(^|[^a-z])x|(?:log|ln|round)x/i.test(t) && !/where/.test(t) })); },
  hand: () => hand().map((t) => ({ t })),
  handcomma: () => hand().map((t) => ({ t: t.replace(/,/g, ';').replace(/(\d)\.(\d)/g, '$1,$2'), comma: true })),
  problems: () => json('handoff/reviews/problems/development-800.json').concat(json('handoff/reviews/problems/development-extra-220.json')).filter((p) => p.qcalc_candidate).map((p) => ({ t: p.qcalc_candidate, id: p.id })),
  // (not what is typed into a tool, `build 3/5/10` of the schedule: manual-says.cjs has the list)
  manual: () => LANGS.flatMap((l) => manual(l).filter((t) => !TOOL.some((r) => r.test(t))).map((t) => ({ t, comma: COMMA.has(l) && !/\d\.\d/.test(t), id: l }))),
  dict: () => Object.entries(json('manual/symbols/dict.json').symbols).flatMap(([id, s]) => (s.examples || []).map((x) => ({ t: x.input, angle: x.angle, id }))),
  app: () => app().map((t) => ({ t, loose: true })),
  before: (n, seed) => before(n, seed, 'dot').map((t) => ({ t })),
  beforecomma: (n, seed) => before(n, seed, 'comma').map((t) => ({ t, comma: true }))
};
module.exports = { GROUPS, LANGS, spread };
