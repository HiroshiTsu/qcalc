// QCalc 2.0.0 (0-B, the review of 12-06): a line of the history used in a calculation with other digits than it was worked out with. A line
// with an exact form is used as before. A line with no exact form (its answer is a decimal: a numerical integral, rand() …) keeps the digits
// it was worked out with; used with more digits it is worked out again with the digits of now when it can be (no random number or time, in
// the time limit, the lines it uses first), else it is used as its decimal give or take half a unit of its last digit, the answer showing
// only the digits that are right and a note ("#1 was worked out with 15 digits, so the answer is right to about 14 digits"); a line with
// many more digits than now is rounded to the digits of now and 10 more (also one too long to be put in whole: 25,000 digits); an answer
// made from an approximate line is always ≈ (until then "#1 × 2 = 3.2637392168361"). The same for the RPN stack.
//   PB01 15 digits: integrate(e^(sin(x)), 0, 1) ≈ 1.63186960841805 (#1, no exact form) and #1 + 1 (#2); with 40 digits #2 × 2 →
//        #2 and #1 worked out again with 40 digits: ≈ 5.263739216836102696274323447489362176794 (the engine's own 40 digits of
//        2·∫ + 2, checked with the engine), no note
//   PB02 15 digits: rand() (#1); with 40 digits #1 × 2 → not worked out again (a random number): ≈ and at most 15 digits, the digits of
//        2 × #1 (checked), the note "#1 was worked out with 15 digits, so the answer is right to about N digits"
//   PB03 15 digits: integrate(x^x, 0, 1) ≈ 0.7834305107 (#1, slow); with 40 digits #1 × 2 → it cannot be worked out again in time:
//        ≈ 1.56686102 (the digits that are right) and the note, and the answer comes within the time limit
//   PB04 25,000 digits: rand() (#1, 25,002 characters: too long to be put in whole); with 15 digits #1 × 2 → usable (until then "cannot be
//        used"): ≈ and 15 digits, the digits of 2 × #1
//   PB05 15 digits: integrate(e^(sin(x)), 0, 1) and #1 × 2 → "≈ 3.2637392168361" (≈, not =), and #1 × 0 + 1/4 is ≈ too
//   PB06 RPN (Pro): rand() ENTER with 15 digits, Clear the whole history, then with 40 digits 2 × → "0.… × 2" ≈ with at most 15 digits and
//        the note; and an attached line: integrate(e^(sin(x)), 0, 1) ENTER 2 × → "#n × 2" ≈ (its own 40 digits give or take half a unit of
//        the last: 37 digits at least)
//   PB--  no page errors
// Usage: node test-prec200.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 1400) : '')); }
const sig = (t) => { const m = /[−-]?\d+(?:\.\d+)?/.exec(String(t || '').split(/ [=≈] /).pop().replace(/[  ,]/g, '')); return m ? m[0].replace(/[^\d]/g, '').replace(/^0+/, '').length : 0; };

async function open(browser, o) {
  o = o || {};
  const ctx = await browser.newContext({ viewport: { width: 412, height: 915 }, hasTouch: true, isMobile: true, locale: 'en-US' });
  await ctx.addInitScript(([o]) => {
    try {
      if (sessionStorage.getItem('pb')) return; sessionStorage.setItem('pb', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', '"en"'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"'); localStorage.setItem('qalc.skintip', '"2026-12-01"');
      localStorage.setItem('qalc.settings', JSON.stringify(Object.assign({ natural: false, angle: 'rad', precision: 15, keep_eq: false }, o.settings || {})));
    } catch (e) { }
  }, [o]);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  const ready = () => page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await ready(); await sleep(700);
  const P = { ctx, page, ready };
  P.type = (s) => page.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, s);
  P.key = (k) => page.evaluate((k) => { const b = Array.from(document.querySelectorAll('#grid .key')).find((x) => x.textContent.trim() === k); b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); }, k);
  // = and the line it made (waits for it, up to ms)
  P.eq = async (s, ms) => {
    const n0 = await page.evaluate(() => JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]').length);
    await P.type(s); await sleep(300);
    const t0 = Date.now();
    await page.evaluate(() => { const k = Array.from(document.querySelectorAll('#grid .key')).find((x) => /^(=|ENTER)$/.test(x.textContent.trim())); k.click(); });
    await page.waitForFunction((n0) => JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]').length > n0 || /error/.test(document.getElementById('msg').className), n0, { timeout: ms || 60000 }).catch(() => {});
    await sleep(500);
    return Object.assign(await P.last(), { ms: Date.now() - t0 });
  };
  P.last = () => page.evaluate(() => { const h = JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]').pop(); return h ? { n: h.n, expr: h.expr, result: h.result, approx: !!h.approx, prec: h.prec, input: h.input, msgs: (h.msgs || []).map((m) => m.text) } : { msg: document.getElementById('msg').textContent }; });
  P.shown = () => page.evaluate(() => { const r = Array.from(document.querySelectorAll('#history .h-item .h-res')).pop(); return r ? r.textContent.replace(/[\s\u202f\u2009\u00a0]+/g, ' ').trim() : ''; });
  // the digits of the setting changed, the page opened again (the history stays)
  P.digits = async (n) => {
    await page.evaluate((n) => { const s = JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.settings')) || '{}'); s.precision = n; localStorage.setItem('qalc.settings', JSON.stringify(s)); }, n);
    await page.reload(); await ready(); await sleep(800);
    return page.evaluate(() => JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.settings')) || '{}').precision);
  };
  P.calc = (e, prec) => page.evaluate(async ([e, prec]) => { const r = await window.QalcLearn.calc(e, { precision: prec, approx: 'auto' }); return r && r.result; }, [e, prec]);
  return P;
}
// the digits of a decimal that agree with a reference decimal (rounded to the digits shown)
// (one random number in a hundred has 0 for its 14th and 15th digit, and the 0s at the end are not written: 0.6365129909182 of 0.63651299091820…) the 15 digits of ref end in 0s just so
const ended = (got, ref) => {
  const [i, f = ''] = String(ref).replace(/^[−-]/, '').split('.'), all = (i + f).replace(/^0+/, ''), at = (i + f).length - all.length, d = String((BigInt(all.padEnd(16, '0').slice(0, 16)) + 5n) / 10n);
  return d.length === 15 && sig(got) === d.replace(/0+$/, '').length && at >= 0;
};
const agrees = (got, ref) => {
  const g = String(got || '').split(/ [=≈] /).pop().replace(/[  ,]/g, '').replace('−', '-');
  const m = /^-?(\d+)\.(\d+)$/.exec(g); if (!m) return false;
  const k = m[2].length, r = String(ref);
  const neg = r.startsWith('-'), rr = neg ? r.slice(1) : r;
  // round rr at k decimals with BigInt
  const [ri, rf = ''] = rr.split('.'); const digits = BigInt(ri + rf.padEnd(k + 1, '0').slice(0, k + 1));
  const rounded = (digits + 5n) / 10n; const s = rounded.toString().padStart(k + 1, '0');
  return (neg ? '-' : '') + s.slice(0, s.length - k) + '.' + s.slice(s.length - k) === g;
};

(async () => {
  const browser = await chromium.launch();
  // PB01
  {
    const P = await open(browser);
    const a = await P.eq('integrate(e^(sin(x)), 0, 1)');
    const b = await P.eq('#1 + 1');
    const d40 = await P.digits(40);
    const c = await P.eq('#2 × 2', 90000);
    const ref = await P.calc('2 × integrate(e^(sin(x)), 0, 1) + 2', 45);
    check('PB01', 'with 40 digits #2 × 2 → #2 and #1 worked out again: ≈ ' + c.result + ' (40 digits, the engine\'s own), no note',
      a.approx && a.prec === 15 && /^1\.6318696084180\d$/.test(a.result) && b.approx && d40 === 40 && c.approx && sig(c.result) >= 39 && agrees(c.result, ref) && !c.msgs.some((m) => /digits/.test(m)), { a, b, c, ref });
    await P.ctx.close();
  }
  // PB02
  {
    const P = await open(browser);
    const a = await P.eq('rand()');
    await P.digits(40);
    const c = await P.eq('#1 × 2');
    const x = a.input || a.result;
    const ref = await P.calc('2 × ' + x, 45);
    const shown = await P.shown();
    // (rc66-8: 2 × rand() was 0.8851894821870…: the 0 at the 13th digit is not shown, as at the end of any answer, and 12 digits are left. What is missing up to 13 has to be 0, or 9 rounded up)
    const all = String(ref).replace(/[^\d.].*$/, '').replace('.', '').replace(/^0+/, '').padEnd(13, '0'), ends = sig(c.result) >= 13 || /^(?:0+|9+)$/.test(all.slice(sig(c.result), 13));
    check('PB02', 'rand() with 15 digits, #1 × 2 with 40 → ≈ ' + c.result + ' (at most 15 digits, right), the note "' + (c.msgs[0] || '') + '"',
      a.approx && c.approx && sig(c.result) <= 15 && ends && agrees(c.result, ref) && c.msgs.some((m) => /^#1 was worked out with 15 digits, so the answer is right to about \d+ digits$/.test(m)) && /^≈/.test(shown), { a, c, ref, shown });
    await P.ctx.close();
  }
  // PB03
  {
    // ((2.2.1) 60 s for the first: it takes about 20 s, the limit of the settings, on a computer, and failed on a slower one; the digits are
    // looked at here, and #1 is worked out again in 15 s at most whatever the setting)
    const P = await open(browser, { settings: { time_limit: 60 } });
    const a = await P.eq('integrate(x^x, 0, 1)', 90000);
    await P.digits(40);
    const c = await P.eq('#1 × 2', 90000);
    check('PB03', 'integrate(x^x, 0, 1) with 15 digits (' + a.result + '), #1 × 2 with 40: not in time, so ≈ ' + c.result + ' (the digits that are right) and the note, in ' + c.ms + ' ms',
      a.approx && /^0\.78343051/.test(a.result) && c.approx && /^1\.566861/.test(c.result) && sig(c.result) <= sig(a.result) && c.msgs.some((m) => /^#1 was worked out with 15 digits/.test(m)) && c.ms < 30000, { a, c });
    await P.ctx.close();
  }
  // PB04
  {
    const P = await open(browser, { settings: { precision: 25000 } });
    const a = await P.eq('rand()', 60000);
    const big = await P.page.evaluate(() => { const h = JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]').pop(); return h ? { big: !!h.big, cut: !!h.cut, n: (h.result || '').length } : null; });
    await P.digits(15);
    const c = await P.eq('#1 × 2');
    const x = await P.page.evaluate(() => { const h = JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]')[0]; return (h.result || '').slice(0, 60); });
    const ref = await P.calc('2 × ' + x, 30);
    check('PB04', 'rand() with 25,000 digits (' + (big && big.n) + ' characters, too long to be put in whole), #1 × 2 with 15 digits → ≈ ' + c.result,
      !!big && big.big && !big.cut && big.n > 20000 && !!c.result && c.approx && (sig(c.result) >= 14 || ended(c.result, ref)) && agrees(c.result, ref), { big, c: { expr: c.expr, result: c.result, approx: c.approx, msg: c.msg }, ref });
    await P.ctx.close();
  }
  // PB05
  {
    const P = await open(browser);
    await P.eq('integrate(e^(sin(x)), 0, 1)');
    const c = await P.eq('#1 × 2');
    const shown = await P.shown();
    const d = await P.eq('#1 × 0 + 1/4');
    check('PB05', '#1 × 2 of an approximate line: "' + shown + '" (≈, not =); #1 × 0 + 1/4 ≈ too',
      c.approx && /^3\.263739216836/.test(c.result) && /^≈ 3\.263/.test(shown) && d.approx && !c.msgs.length, { c, shown, d });
    await P.ctx.close();
  }
  // PB06
  {
    const P = await open(browser, { settings: { rpn: true } });
    await P.type('rand()'); await sleep(300); await P.key('ENTER'); await sleep(1800);
    const st0 = await P.page.evaluate(() => (JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.rpn')) || '{"stack":[]}').stack || []));
    await P.page.evaluate(() => (document.getElementById('hist-more') || document.getElementById('btn-hist')).click()); await sleep(500);
    await P.page.locator('#sheet.open button', { hasText: 'Clear the whole history' }).click(); await sleep(400);
    await P.page.locator('#sheet.open button', { hasText: 'Clear' }).first().click(); await sleep(800);
    await P.digits(40);
    await P.key('2'); await sleep(150); await P.key('×'); await sleep(2500);
    const c = await P.last();
    const ref = await P.calc('2 × ' + (st0[0] && st0[0].x), 45);
    await P.type('integrate(e^(sin(x)), 0, 1)'); await sleep(300); await P.key('ENTER'); await sleep(2500);
    await P.key('2'); await sleep(150); await P.key('×'); await sleep(2500);
    const e = await P.last(), x0 = String((st0[0] || {}).x).replace(/(\.\d*?)0+$/, '$1'); // (a fifteenth digit that is 0 is not written in the expression: one run in ten, 1.60943791243410)
    check('PB06', 'RPN: rand() (15 digits) ENTER, clear, 40 digits, 2 × → "' + c.expr + '" ≈ ' + c.result + ' and the note; integrate(e^(sin(x)), 0, 1) ENTER 2 × → "' + e.expr + '" ≈ (40 digits)',
      st0.length === 1 && st0[0].p === 15 && c.approx && c.expr === x0 + ' × 2' && sig(c.result) <= 15 && agrees(c.result, ref) && c.msgs.some((m) => new RegExp('^' + x0.replace('.', '\\.') + ' was worked out with 15 digits').test(m))
        && /^#\d+ × 2$/.test(e.expr) && e.approx && sig(e.result) >= 37, { st0, c, ref, e });
    await P.ctx.close();
  }
  check('PB--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
