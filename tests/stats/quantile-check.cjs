// (2.1.0, fix/stats-numbers, B-10 R4-02, I-08) The binomial quantile of the statistics tool (distDiscreteQuantile in app/assets/app.js,
// taken by its name, not by its lines) against the exact value: F(k − 1) < q ≤ F(k), F worked out with whole numbers (BigInt), p and q
// as their shortest decimals. 400 random (n ≤ 1500, p and q with 1 to 12 decimals, a fixed seed) and 210 ties (p = ½, n ≤ 20, q = F(k)
// exactly), the four examples of the review, the 101 odd n of p = q = ½ (n = 1, 101, …, 10001), and n = 100000 (time).
// Usage: node tests/stats/quantile-check.cjs [app/assets/app.js]
const fs = require('fs');
const path = require('path');
const src = fs.readFileSync(process.argv[2] || path.join(__dirname, '../../app/assets/app.js'), 'utf8');
const grab = (name) => {
  const i = src.indexOf('  function ' + name + '(');
  if (i < 0) throw new Error('no function ' + name);
  let d = 0;
  for (let k = src.indexOf('{', i); k < src.length; k++) { if (src[k] === '{') d++; else if (src[k] === '}' && --d === 0) return src.slice(i, k + 1); }
  throw new Error('no end of ' + name);
};
const m = { exports: {} };
// (the functions it may call: binomExactAtLeast since 2.1.0; distPdf and statLgamma before it, for the run on an earlier version)
const opt = (name) => { try { return grab(name) + '\n'; } catch (e) { return ''; } };
new Function('module', grab('distDiscreteQuantile') + '\n' + opt('binomExactAtLeast') + opt('distPdf') + opt('statLgamma') + 'module.exports = distDiscreteQuantile;')(m);
const Q = m.exports;
// a / 10^d of a number's shortest decimal
const dec = (v) => {
  const t = String(v), mm = /^(\d*)\.?(\d*)(?:e([+-]?\d+))?$/.exec(t), d = mm[2].length - Number(mm[3] || 0), digits = BigInt((mm[1] + mm[2]) || '0');
  return d >= 0 ? [digits, 10n ** BigInt(d)] : [digits * 10n ** BigInt(-d), 1n];
};
// F(k) ≥ q exactly
function atLeast(n, p, q, k) {
  if (k < 0) return false;
  if (k >= n) return true;
  const [a, D] = dec(p), [qa, qD] = dec(q), b = D - a, N = BigInt(n);
  if (b === 0n) return qa === 0n; // (p = 1: F(k) = 0 below n)
  let T = b ** N, S = 0n;
  for (let i = 0n; i <= BigInt(k); i++) { S += T; T = T * (N - i) * a / ((i + 1n) * b); }
  return S * qD >= qa * D ** N;
}
let passed = 0, failed = 0;
const check = (id, name, ok, detail) => { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (!ok && detail ? '  | ' + JSON.stringify(detail).slice(0, 600) : '')); };
const rnd = (() => { let s = 12345; return () => { s = (s * 1103515245 + 12345) % 2147483648; return s / 2147483648; }; })();
const cases = [];
for (let i = 0; i < 400; i++) {
  const n = 1 + Math.floor(rnd() * 1500), p = Number(rnd().toFixed(1 + Math.floor(rnd() * 3))) || 0.5, q = Number(rnd().toFixed(1 + Math.floor(rnd() * 12))) || 0.5;
  cases.push([n, p, q]);
}
const C = (n, k) => { let r = 1n; for (let i = 1n; i <= BigInt(k); i++) r = r * (BigInt(n) - i + 1n) / i; return r; };
for (let n = 1; n <= 20; n++) { let c = 0n; for (let k = 0; k < n; k++) { c += C(n, k); cases.push([n, 0.5, Number(c) / Math.pow(2, n)]); } }
const bad = [];
for (const [n, p, q] of cases) { const k = Q('binom', { n, p }, q); if (!(atLeast(n, p, q, k) && !atLeast(n, p, q, k - 1))) bad.push([n, p, q, k]); }
check('QC01', cases.length + ' cases (400 random, 210 ties): F(k − 1) < q ≤ F(k) exactly', bad.length === 0, bad.slice(0, 10));
const ex = [[10001, 0.5, 0.5, 5000], [10000, 0.5, 0.999999999999, 5352], [100, 0.5, 1e-13, 15], [1, 1, 1e-13, 1]].map(([n, p, q, e]) => [n, p, q, e, Q('binom', { n, p }, q)]);
check('QC02', 'the review\'s four: ' + ex.map((x) => x[4]).join(', '), ex.every((x) => x[3] === x[4]), ex);
let odd = 0;
for (let n = 1; n <= 10001; n += 100) if (Q('binom', { n, p: 0.5 }, 0.5) !== (n - 1) / 2) odd++;
check('QC03', '101 odd n with p = q = ½: ' + odd + ' wrong', odd === 0);
const t = Date.now(), big = [Q('binom', { n: 100000, p: 0.5 }, 0.5), Q('binom', { n: 100000, p: 0.5 }, 0.999999999999), Q('binom', { n: 100000, p: 0.3 }, 0.7)], ms = Date.now() - t;
check('QC04', 'n = 100000: ' + big.join(', ') + ' in ' + ms + ' ms', big[0] === 50000 && ms < 2000);
console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
