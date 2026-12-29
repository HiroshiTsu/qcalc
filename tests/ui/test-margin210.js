// QCalc 2.1.0 (fix/margin-line; ChatGPT's fifth review of 12-13, R5-01) The margin tool on the line: the maintenance ratio exactly at
// the line of the margin call is "on the line", not below it, in the first row and in the margin-call price alike, whatever the
// numbers whose decimals a computer cannot hold (29 / 100 × 100 = 28.999…). Each case is judged by the test with exact decimals
// (BigInt): below ⇔ 100 × (cash + stocks − costs + losses counted) < line × (entry × shares + other positions).
//   MG01 (R5-01) bought 1 at 100, now 100, gains not counted, the cash and the line the same whole number t = 1 … 99: never "below",
//        never "below the line whatever the price", and the first row says "on the line"; 19.99 / 20 / 20.01 with the line 20: below,
//        on the line, not below
//   MG02 (R5-01) the same on the line with a short position, gains counted, other positions (value and loss), costs, stocks as margin,
//        decimals (entry 33.3 × 3 shares, the cash 19.98 for 20 %) and a loss now: the first row and the margin-call price as the exact
//        decimals say (100 cases), and a value 10⁻¹⁰ below the line said below
//   MG03 (R5-01) the words in German and Japanese: on the line, below
//   MG--  no page errors
// Usage: node tests/ui/test-margin210.js http://127.0.0.1:8787/
const ARGS = require('../lib/testrun.cjs');
const { chromium, counter, open, sleep } = require('./lib-review210.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
// exact decimals: { m, e } = m × 10^e
const D = (t) => { const s = String(t).trim(); const m = /^(-?)(\d*)(?:\.(\d*))?$/.exec(s); if (!m) throw new Error('not a decimal ' + s); const f = m[3] || ''; return { m: BigInt(m[1] + (m[2] || '0') + f), e: -f.length }; };
const al = (a, b) => { const e = Math.min(a.e, b.e); return [a.m * 10n ** BigInt(a.e - e), b.m * 10n ** BigInt(b.e - e), e]; };
const add = (a, b) => { const [x, y, e] = al(a, b); return { m: x + y, e }; };
const mul = (a, b) => ({ m: a.m * b.m, e: a.e + b.e });
const neg = (a) => ({ m: -a.m, e: a.e });
const cmp = (a, b) => { const [x, y] = al(a, b); return x < y ? -1 : x > y ? 1 : 0; };
const ZERO = D('0');
// the verdict of the exact decimals: { below: ratio < line, on: ratio = line, anyPrice: below at every price (gains not counted and
// the margin without the position's loss already below), callAt: the margin-call price (exact, as text) or null }
function exact(v) {
  const g = (k) => D(v[k] === undefined || v[k] === '' ? '0' : v[k]);
  const sg = v.side === 'short' ? -1n : 1n, gains = v.gains === 'yes';
  const pl = mul({ m: sg, e: 0 }, mul(add(g('now'), neg(g('entry'))), g('n')));
  const counted = (x) => (gains || cmp(x, ZERO) < 0 ? x : ZERO);
  const Cv = add(mul(g('entry'), g('n')), g('oAmt')), base = add(add(add(g('cash'), g('coll')), neg(g('cost'))), counted(g('oPl')));
  const M = add(base, counted(pl)), th = g('th');
  const c = cmp(mul(D('100'), M), mul(th, Cv));
  const room100 = add(mul(D('100'), base), neg(mul(th, Cv))); // (100 × room)
  return { below: c < 0, on: c === 0, anyPrice: !gains && cmp(room100, ZERO) < 0 };
}
(async () => {
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C, { lang: 'en' });
  await H.tool('margin');
  const set = async (v) => {
    const r = await H.fill(Object.assign({ cash: '', coll: '', side: 'long', entry: '', n: '', now: '', cost: '', th: '20', gains: 'no', oPl: '', oAmt: '' }, v));
    const first = r.rows[0] || {}, call = r.rows.find((x) => /Margin-call price/.test(x.name)) || {};
    return { first: [first.small, first.value], call: [call.small, call.value], msg: r.msg };
  };
  const BELOW = /below the line: a margin call/, ON = /on the line/i, ANY = /whatever the price/;
  // MG01
  const m1 = { below: [], any: [], notOn: [] };
  for (let t = 1; t <= 99; t++) {
    const r = await set({ cash: String(t), entry: '100', n: '1', now: '100', th: String(t) });
    if (BELOW.test(r.first[0])) m1.below.push(t);
    if (ANY.test(r.call[0])) m1.any.push(t);
    if (!ON.test(r.first[0])) m1.notOn.push([t, r.first[0]]);
  }
  const edge = [];
  for (const cash of ['19.99', '20', '20.01']) { const r = await set({ cash, entry: '100', n: '1', now: '100', th: '20' }); edge.push(BELOW.test(r.first[0]) ? 'below' : ON.test(r.first[0]) ? 'on' : 'above'); }
  check('MG01', '(R5-01) on the line, t = 1 … 99: none "below", none "below whatever the price", all "on the line"; 19.99 / 20 / 20.01: below / on / above',
    !m1.below.length && !m1.any.length && !m1.notOn.length && edge.join() === 'below,on,above', { below: m1.below, any: m1.any, notOn: m1.notOn.slice(0, 5), edge });
  // MG02
  const cases = [];
  for (const t of [7, 20, 29, 30, 57, 58, 99]) {
    const T = String(t);
    cases.push({ side: 'short', cash: T, entry: '100', n: '1', now: '100', th: T });
    cases.push({ gains: 'yes', cash: T, entry: '100', n: '1', now: '100', th: T });
    cases.push({ cash: String(2 * t), entry: '100', n: '1', now: '100', oAmt: '100', th: T });
    cases.push({ cash: String(2 * t), entry: '100', n: '1', now: '100', oAmt: '100', oPl: '-' + T, cash2: true, th: T });
    cases.push({ cash: String(t + 3), cost: '3', entry: '100', n: '1', now: '100', th: T });
    cases.push({ cash: String(t - 1 > 0 ? t - 1 : 0), coll: '1', entry: '100', n: '1', now: '100', th: T });
    cases.push({ cash: (t * 0.999).toFixed(3).replace(/\.?0+$/, ''), entry: '33.3', n: '3', now: '33.3', th: T });
    cases.push({ cash: String(t + 1), entry: '100', n: '1', now: '99', th: T }); // (a loss of 1 now: on the line)
    cases.push({ cash: String(t + 1), entry: '100', n: '1', now: '101', side: 'short', th: T });
    cases.push({ cash: (t - 1e-10).toFixed(10), entry: '100', n: '1', now: '100', th: T }); // (10⁻¹⁰ below)
  }
  for (const t of [11, 23, 41, 67, 89]) for (const now of ['100', '100.5', '99.5']) cases.push({ cash: String(t), entry: '100', n: '1', now, th: String(t), gains: 'yes' }, { cash: String(t), entry: '100', n: '1', now, th: String(t), side: 'short' });
  const bad2 = [];
  for (const v of cases) {
    delete v.cash2;
    const r = await set(v), x = exact(v);
    const said = BELOW.test(r.first[0]) ? 'below' : ON.test(r.first[0]) ? 'on' : 'above', want = x.below ? 'below' : x.on ? 'on' : 'above';
    const any = ANY.test(r.call[0]);
    if (said !== want || any !== x.anyPrice || r.msg) bad2.push({ v, said, want, any, wantAny: x.anyPrice, first: r.first, call: r.call, msg: r.msg });
  }
  check('MG02', '(R5-01) short, gains counted, other positions, costs, stocks, decimals, a loss now, 10⁻¹⁰ below: ' + cases.length + ' cases as the exact decimals say', !bad2.length, { n: cases.length, bad: bad2.slice(0, 5), nbad: bad2.length });
  await H.ctx.close();
  // MG03
  const words = {};
  for (const [lang, locale] of [['de', 'de-DE'], ['ja', 'ja-JP']]) {
    const L = await open(browser, BASE, C, { lang, locale, numfmt: 'auto' });
    await L.tool('margin');
    const on = await L.fill({ cash: '29', coll: '', side: 'long', entry: '100', n: '1', now: '100', cost: '', th: '29', gains: 'no' });
    const below = await L.fill({ cash: lang === 'de' ? '28,99' : '28.99' });
    words[lang] = [on.rows[0] && on.rows[0].small, below.rows[0] && below.rows[0].small];
    await L.ctx.close();
  }
  check('MG03', '(R5-01) German and Japanese: "on the line" and "below" in the language', words.de[0] !== words.de[1] && !/on the line|below/i.test(words.de.join()) && /ライン上/.test(words.ja[0]) && /下回/.test(words.ja[1]), words);
  check('MG--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})().catch((e) => { console.error(e); process.exitCode = 2; });
