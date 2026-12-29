// (2.2.0, D-054 S1) SUPERSEDED: the card of what is new is the card of 2.2 (NEWS_VERSION '2.2'), tested by test-news220.js. This test of the
// card of 2.1 only says so and passes; it is kept for its history (NEWS210_FORCE=1 runs it against a page of 2.1).
const ARGS = require('../lib/testrun.cjs');
if (!process.env.NEWS210_FORCE) { console.log('SKIP NW01–NW07: the card of 2.1 is replaced by the card of 2.2 (test-news220.js)'); console.log('0 passed, 0 failed'); process.exit(0); }
// (2.1.0, feature/news-2-1, D-030) The card of what is new in 2.1, for those who used 2.0 or earlier: the textbook input (off at first; Try
// it turns it on there and then, the owner's decision of 12-13 15:26), the symbolic calculations with Giac, and the statistics; the link to
// the section "New in 2.1" of the manual, and its section "Textbook input" in the 10 languages
//   NW01 one who used 2.0 (a history, the card of 2.0 seen): the card of 2.1 with 3 rows (✏️ textbook input, ∫ Giac, 📊 statistics), each
//        with Try it, and the link (2.1)
//   NW02 Try it (textbook input): the setting on and kept, the math-field above the field, the message where to turn it off; = worked
//        out as before (2 + 3 → 5)
//   NW03 Try it (symbolic): integrate(x^4 (1 − x)^5, 0, 1) worked out: 1/1260 ≈ 0.000793… (Giac's exact form beside the decimal)
//   NW04 Try it (statistics): the statistics open
//   NW05 the card comes once (not after the page is opened again; qalc.news 2.1); a phone that saw the card of 2.0 gets it; a new user
//        (no history, no settings) gets none, and the textbook input stays off for him
//   NW06 the link: the manual at "New in 2.1"; its link to "Textbook input" there
//   NW07 German, Italian and Indonesian at 360 px: the card does not stick out, its buttons 48 dp high and not cut, 3 rows in the language
//   NW--  no page errors
// Usage: node test-news210.js [base url] [ja|en]   (a test server with Giac for NW03: tests/server/dev_server.py with DEV_GIAC)
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const LANG = ARGS.lang('ja');
let passed = 0, failed = 0;
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 700) : '')); }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const errors = [];
const HIST = [['12 * 3', '36'], ['1/4', '0.25']].map(([expr, result], i) => ({ expr, result, base: 10, n: i + 1, t: 1764300000000 + i * 60000 }));
const LOCALE = { ja: 'ja-JP', de: 'de-DE', it: 'it-IT', id: 'id-ID', en: 'en-US' };
const J = (t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t);
async function open(browser, opts) {
  opts = opts || {};
  const lang = opts.lang || LANG;
  const ctx = await browser.newContext({ viewport: { width: opts.w || 412, height: 915 }, hasTouch: true, isMobile: true, locale: LOCALE[lang] || 'en-US' });
  await ctx.addInitScript(([l, o, h]) => {
    try {
      if (sessionStorage.getItem('nw')) return; sessionStorage.setItem('nw', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(l)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.defaults115', 'true');
      localStorage.setItem('qalc.try3d', JSON.stringify('2026-01-01')); localStorage.setItem('qalc.skintip', '"2026-12-01"'); localStorage.setItem('qalc.backuptip', '"2026-12-01"');
      // (a phone of 2.0: the card of 2.0 seen, its settings kept)
      if (!o.fresh) { localStorage.setItem('qalc.news', JSON.stringify(o.seen || '2.0')); localStorage.setItem('qalc.history', JSON.stringify(h)); localStorage.setItem('qalc.histno', String(h.length)); localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false, angle: 'rad' })); }
    } catch (e) { }
  }, [lang, opts, HIST]);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=play');
  await page.waitForFunction(() => /\d+[.,]\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(1500);
  const P = { ctx, page };
  P.card = () => page.evaluate(() => { const c = document.querySelector('#history .news-card:not(.skin-tip):not(.backup-tip)'); return c ? { btns: Array.from(c.querySelectorAll('.news-row .news-try')).map((b) => b.textContent), rows: Array.from(c.querySelectorAll('.news-row')).map((r) => [(r.querySelector('.ico') || {}).textContent, (r.querySelector('.news-x-t') || {}).textContent]), more: (c.querySelector('.news-more') || {}).textContent || '' } : null; });
  P.tryRow = (i) => page.evaluate((i) => { const b = document.querySelectorAll('#history .news-card .news-try')[i]; b.click(); }, i);
  P.section = (id) => page.evaluate((id) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const sec = p && p.querySelector('[data-sec="' + id + '"]'); return { panel: !!p, found: !!sec, text: sec ? sec.textContent.slice(0, 400) : '' }; }, id);
  P.top = () => page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return p ? (p.querySelector('.ptitle') || {}).textContent || '' : null; });
  return P;
}
(async () => {
  const browser = await chromium.launch();
  let P = await open(browser, {});
  const c1 = await P.card();
  check('NW01', 'the card of 2.1: 3 rows (textbook input, Giac, statistics) with Try it, the link to the manual of 2.1',
    !!c1 && c1.rows.map((r) => r[0]).join(' ') === '✏️ ∫ 📊' && c1.btns.length === 3 && c1.btns.every((b) => /試す|Try it/.test(b)) && /2\.1/.test(c1.more)
      && /MathLive/.test(c1.rows[0][1]) && /Giac/.test(c1.rows[1][1]) && /(統計|Statistics)/.test(c1.rows[2][1]), c1);
  // NW02 the textbook input
  await P.tryRow(0);
  await P.page.waitForFunction(() => !!document.querySelector('.entry.textbook math-field, .textbook math-field'), null, { timeout: 30000 }).catch(() => {});
  const s2 = await P.page.evaluate(() => ({ on: JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.settings')) || '{}').textbook,
    field: !!document.querySelector('.textbook math-field'), toast: (document.getElementById('toast') || {}).textContent || '', card: !!document.querySelector('#history .news-card'), panels: document.querySelectorAll('.panel.open').length }));
  const n0 = (JSON.parse(J(await P.page.evaluate(() => localStorage.getItem('qalc.history'))) || '[]')).length;
  await P.page.evaluate(() => { const x = document.getElementById('expr'); x.value = '2+3'; x.dispatchEvent(new InputEvent('input', { bubbles: true })); });
  await sleep(500);
  await P.page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click());
  await P.page.waitForFunction((n0) => JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]').length > n0, n0, { timeout: 60000 }).catch(() => {});
  const h2 = JSON.parse(J(await P.page.evaluate(() => localStorage.getItem('qalc.history'))) || '[]').pop();
  check('NW02', 'Try it (textbook input): on and kept, the math-field above the field, where to turn it off said; 2 + 3 = 5 as before',
    s2.on === true && s2.field && /(操作|Input)/.test(s2.toast) && !s2.card && s2.panels === 0 && !!h2 && h2.result === '5', { s2, h2 });
  await P.ctx.close();
  // NW03 Giac
  P = await open(browser, {});
  const n3 = (JSON.parse(J(await P.page.evaluate(() => localStorage.getItem('qalc.history'))) || '[]')).length;
  await P.tryRow(1);
  await P.page.waitForFunction((n0) => JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.history')) || '[]').length > n0, n3, { timeout: 90000 }).catch(() => {});
  const h3 = JSON.parse(J(await P.page.evaluate(() => localStorage.getItem('qalc.history'))) || '[]').pop();
  check('NW03', 'Try it (symbolic): ' + (h3 && h3.expr) + ' = ' + (h3 && h3.result), !!h3 && /^integrate\(x\^4 \(1 − x\)\^5, 0, 1\)$/.test(h3.expr) && /^1\/1260 ≈ 0\.000793650/.test(h3.result), h3);
  await P.ctx.close();
  // NW04 statistics
  P = await open(browser, {});
  await P.tryRow(2); await sleep(2000);
  const t4 = await P.top();
  check('NW04', 'Try it (statistics): the statistics open', /(統計|Statistics)/.test(t4 || ''), t4);
  await P.ctx.close();
  // NW05 once; after the card of 2.0; a new user
  P = await open(browser, {});
  await P.page.reload(); await P.page.waitForFunction(() => /\d+[.,]\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(1500);
  const once = (await P.card()) === null, seen = J(await P.page.evaluate(() => localStorage.getItem('qalc.news')));
  await P.ctx.close();
  P = await open(browser, { seen: '1.21' });
  const c5 = await P.card();
  await P.ctx.close();
  P = await open(browser, { fresh: true });
  const fresh = await P.card(), tb = await P.page.evaluate(() => !!document.querySelector('.textbook math-field'));
  await P.ctx.close();
  check('NW05', 'once (' + seen + '); after the card of 1.21 too; a new user: no card, the textbook input off', once && seen === '"2.1"' && !!c5 && c5.rows.length === 3 && fresh === null && !tb, [once, seen, !!c5, fresh, tb]);
  // NW06 the link, and the section of the textbook input
  P = await open(browser, {});
  await P.page.evaluate(() => document.querySelector('#history .news-card .news-more .linkish').click()); await sleep(1500);
  const s6 = await P.section('new-2-1');
  await P.page.evaluate(() => { const a = Array.from(document.querySelectorAll('.panel.open [data-sec="new-2-1"] a')).find((x) => /#textbook$/.test(x.getAttribute('href') || '')); if (a) a.click(); }); await sleep(1200);
  const s6b = await P.section('textbook');
  check('NW06', 'the link: the manual at "New in 2.1", and from it "Textbook input"', s6.panel && s6.found && /2\.1/.test(s6.text) && /Giac/.test(s6.text) && s6b.found && /MathLive/.test(s6b.text), [s6, s6b]);
  await P.ctx.close();
  // NW07 German, Italian and Indonesian at 360 px
  const s7 = [];
  for (const lang of ['de', 'it', 'id']) {
    P = await open(browser, { lang, w: 360 });
    s7.push(await P.page.evaluate(() => { const c = document.querySelector('#history .news-card'); if (!c) return null; const r = c.getBoundingClientRect(); const bad = Array.from(c.querySelectorAll('button')).filter((b) => { const q = b.getBoundingClientRect(); return q.height < 47.5 || b.scrollWidth > b.clientWidth + 1; }).map((b) => b.textContent); return { right: r.right, sw: document.documentElement.scrollWidth, bad, rows: c.querySelectorAll('.news-row').length, text: c.textContent.slice(0, 200) }; }));
    await P.ctx.close();
  }
  check('NW07', 'German, Italian and Indonesian at 360 px: the card fits, its buttons 48 dp high and not cut, 3 rows in the language',
    s7.every((s) => !!s && s.right <= 360 && s.sw <= 360 && s.bad.length === 0 && s.rows === 3) && /Lehrbuch/.test(s7[0].text) && /libro di testo/.test(s7[1].text) && /buku pelajaran/.test(s7[2].text), s7);
  check('NW--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(passed + ' passed, ' + failed + ' failed');
  process.exit(failed ? 1 : 0);
})();
