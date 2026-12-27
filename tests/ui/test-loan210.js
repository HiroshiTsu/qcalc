// QCalc 2.1.0 (fix/loan-tiny; ChatGPT's second review of 12-13, A08) The loan tool, equal payments, on the page (Japanese: yen, whole
// units). The expected payments are worked out here exactly (fractions of BigInts: P·r·(1 + r)ⁿ / ((1 + r)ⁿ − 1), r = the rate ÷ 1200).
//   LO01 (A08) 1,200,000 for a year at 0.000000000001 % and 0.0000000000001 % a year: 100,000 a month, interest 0, 1,200,000 in all, the
//        last row left 0 (were 93,825 with −74,100 of interest, and empty boxes)
//   LO02 (A08) even smaller rates (10⁻¹⁸ %, 10⁻³⁰ %): as with 0 %; 0 % itself as before (100,000)
//   LO03 the usual rates as before: the examples (30,000,000 at 1 % for 35 years: 84,686 (exactly 84,685.709…); 2,000,000 at 3 % for 5 years: 35,937) and
//        40 random loans (amounts of 3 to 8 digits, rates from 10⁻¹² % to 15 %, 1 to 35 years) within half a yen of the exact payment;
//        the interest in all never below 0
//   LO04 equal principal as before (the first and the last month)
//   LO--  no page errors; no NaN or empty value shown
// Usage: node tests/ui/test-loan210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter, open } = require('./lib-review210.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
// a decimal text as a fraction [p, q] of BigInts
const frac = (t) => { const [i, f = ''] = String(t).split('.'); return [BigInt(i + f), 10n ** BigInt(f.length)]; };
// the exact monthly payment of P (whole) at R % a year over n months, as a decimal number (to 1/1000)
function exact(P, R, n) {
  const [a, b0] = frac(R), b = b0 * 1200n; // r = a / b
  if (a === 0n) return Number(BigInt(P) * 1000n / BigInt(n)) / 1000;
  const up = (b + a) ** BigInt(n), down = b ** BigInt(n);
  const num = BigInt(P) * a * up * 1000n, den = b * (up - down);
  return Number(num / den) / 1000;
}
const yen = (t) => Number(String(t || '').replace(/[^\d.\-−]/g, '').replace('−', '-'));
let state = 20261213;
const rnd = (n) => { state = (Math.imul(state, 1664525) + 1013904223) >>> 0; return Math.floor(n * state / 4294967296); };
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C, { lang: 'ja', locale: 'ja-JP', numfmt: 'auto' });
  await H.tool('loan');
  const loan = (amount, rate, years, method) => H.fill({ method: method || 'equal', amount, rate, years });
  const all = [];
  const keep = (r) => { all.push(r); return r; };
  // LO01, LO02
  const tiny = {};
  for (const rate of ['0.000000000001', '0.0000000000001', '0.000000000000000001', '0.000000000000000000000000000001', '0']) tiny[rate] = keep(await loan('1200000', rate, '1'));
  const okTiny = (r) => !r.msg && r.rows.length === 3 && yen(r.rows[0].value) === 100000 && yen(r.rows[1].value) === 0 && yen(r.rows[2].value) === 1200000 && r.table.length === 13 && yen(r.table[12][4]) === 0;
  const show = (r) => [r.msg, r.rows.map((x) => x.value), (r.table[12] || []).join(' ')];
  check('LO01', '(A08) 1,200,000 for a year at 10⁻¹² % and 10⁻¹³ %: 100,000 a month, interest 0, 1,200,000, the last row 0',
    okTiny(tiny['0.000000000001']) && okTiny(tiny['0.0000000000001']), { r12: show(tiny['0.000000000001']), r13: show(tiny['0.0000000000001']) });
  check('LO02', '(A08) 10⁻¹⁸ % and 10⁻³⁰ % as 0 %; 0 % as before', okTiny(tiny['0.000000000000000001']) && okTiny(tiny['0.000000000000000000000000000001']) && okTiny(tiny['0']),
    Object.fromEntries(Object.entries(tiny).map(([k, r]) => [k, show(r)])));
  // LO03
  const ex1 = keep(await loan('30000000', '1', '35')), ex2 = keep(await loan('2000000', '3', '5'));
  const wrong = [];
  for (let i = 0; i < 40; i++) {
    const P = String(1000 + rnd(99999000)), k = rnd(6);
    const R = k === 0 ? '0.' + '0'.repeat(11) + String(1 + rnd(9)) : k === 1 ? '0.00000' + String(1 + rnd(99)) : String(rnd(15)) + '.' + String(rnd(1000)).padStart(3, '0');
    const y = String(1 + rnd(35));
    const r = keep(await loan(P, R, y)), want = exact(P, R, Number(y) * 12), got = yen((r.rows[0] || {}).value);
    if (r.msg || !(Math.abs(got - want) <= 0.5 + 1e-6) || yen((r.rows[1] || {}).value) < 0) wrong.push({ P, R, y, want, got: (r.rows[0] || {}).value, interest: (r.rows[1] || {}).value, msg: r.msg });
  }
  check('LO03', '(A08) the examples 84,686 and 35,937 and 40 random loans within half a yen of the exact payment, the interest never below 0',
    yen(ex1.rows[0].value) === 84686 && yen(ex2.rows[0].value) === 35937 && !wrong.length, { ex1: ex1.rows[0].value, ex2: ex2.rows[0].value, wrong });
  // LO04
  const pr = keep(await loan('1200000', '12', '1', 'principal'));
  check('LO04', 'equal principal as before: the first month 112,000, the last 101,000', /^112,000/.test(pr.rows[0].value) && /101,000/.test(pr.rows[0].small), { rows: pr.rows });
  await H.ctx.close();
  const bad = all.filter((r) => /NaN|undefined|Infinity/.test(JSON.stringify(r.rows)) || r.rows.some((x) => /^\D*$/.test(x.value)));
  check('LO--', 'no page errors; no NaN or empty value shown', !C.errors.length && !bad.length, { errors: C.errors, bad: bad.slice(0, 3).map(show) });
  await browser.close();
  C.done();
})().catch((e) => { console.error(e); process.exitCode = 2; });
