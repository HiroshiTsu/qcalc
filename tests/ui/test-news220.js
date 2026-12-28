// (2.2.0, D-054 S1, D-058) The card of what is new in 2.2, for those who used 2.1 or earlier: the signs of the textbooks and the readings
// shown where calculators differ; the link to "New in 2.2" of the manual and its section "How expressions are read" (reading).
// Each check failed on integration/2.2.0 c0b1698c (the card of 2.1 there) but NW-- (no page errors).
//   NW01 one who used 2.1 (a history, the card of 2.1 seen): the card of 2.2 with 3 rows (α the signs, ÷ the readings, ≦∈α the symbol
//        keys and the dictionary, S4), each with Try it, and the link (2.2); not the rows nor the link of 2.1 (D-061 ②: those only for who
//        did not see the card of 2.1). (S4, 12-20: 2 rows → 3, the row of the symbol keys added; NW04, NW06 and NW07 count it too)
//   NW02 Try it (signs): ₅C₂ + log₂ 8 + α in the field, its answer 13 + α before "=", how α was read said under it; the card goes
//   NW03 Try it (readings): 6÷2 (1+2) in the field, 9 before "=", "with a space after the division … from the left" under it
//   NW04 the card comes once (not after the page is opened again; qalc.news 2.2); a phone that saw the card of 2.0, of 1.22 or none (from
//        before the cards: no qalc.news) gets it with the 3 rows of 2.1 under its own (D-061 ②, the owner 12-20 05:3x; 2 rows until then), under
//        "Also new in 2.1", and both links; a new user (no history, no settings) gets none
//   NW05 the link: the manual at "New in 2.2"; its link to "How expressions are read" there (log, 0⁰, Greek letters)
//   NW06 German, Italian and Indonesian at 360 px, the card of one who saw 2.0 (the longest: 5 rows, 2 links): the card does not stick
//        out, its buttons 48 dp high and not cut, the rows of 2.2 and of 2.1 in the language
//   NW07 (D-061 ②) the rows of 2.1 as on the card of 2.1: Try it of the textbook input turns it on; Try it of ∫ works the integral out,
//        1/1260 ≈ 0.000793… in the history (Giac's exact form); the link opens "New in 2.1"
//   NW08 (S4) Try it of the symbol keys: the page ≦∈α of the keys shown (its tab chosen, the field and its keys), the card gone
//   NW09 (K-6 of the reviewer's second review) the 3 rows of 2.2 are short, one thing each (the details in the manual): each at most 110
//        characters in English and 60 in Japanese (they were 200 to 260 and 95 to 110)
//   NW--  no page errors
// ((2.2.1, NG-322) since then the card is that of 2.2.1: its one row (✓ the readings corrected, tests/ui/test-news221.js) comes first, and the rows of 2.2 are under
// "Also new in 2.2", as they were, for one who did not see them. ((2.3.1) Only the rows under that title, and those after them, are looked at (ownRows), counted from the first of them: what a new version puts before them changes nothing here)
// Usage: node test-news220.js [base url] [ja|en]
const ARGS = require('../lib/testrun.cjs');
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
  await ctx.addInitScript(() => { window.ownRows = () => { const c = document.querySelector('#history .news-card'), s = c && Array.from(c.querySelectorAll('.news-sub')).find((x) => /2\.2(?!\.)/.test(x.textContent)); return s ? Array.from(c.querySelectorAll('.news-row')).filter((r) => s.compareDocumentPosition(r) & Node.DOCUMENT_POSITION_FOLLOWING) : []; }; });
  await ctx.addInitScript(([l, o, h]) => {
    try {
      if (sessionStorage.getItem('nw')) return; sessionStorage.setItem('nw', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(l)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.defaults115', 'true');
      localStorage.setItem('qalc.try3d', JSON.stringify('2026-01-01')); localStorage.setItem('qalc.skintip', '"2026-12-01"'); localStorage.setItem('qalc.backuptip', '"2026-12-01"');
      // (a phone of 2.1: the card of 2.1 seen, its settings kept)
      if (!o.fresh) { if (o.seen !== '') localStorage.setItem('qalc.news', JSON.stringify(o.seen || '2.1')); localStorage.setItem('qalc.history', JSON.stringify(h)); localStorage.setItem('qalc.histno', String(h.length)); localStorage.setItem('qalc.settings', JSON.stringify({ natural: false, auto_rates: false, angle: 'rad' })); }
    } catch (e) { }
  }, [lang, opts, HIST]);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=play');
  await page.waitForFunction(() => /\d+[.,]\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(1500);
  const P = { ctx, page };
  P.card = () => page.evaluate(() => { const own = window.ownRows(); const c = document.querySelector('#history .news-card:not(.skin-tip):not(.backup-tip)'); return c ? { btns: own.map((r) => r.querySelector('.news-try').textContent), rows: own.map((r) => [(r.querySelector('.ico') || {}).textContent, (r.querySelector('.news-x-t') || {}).textContent]), more: Array.from(c.querySelectorAll('.news-more')).map((m) => m.textContent).join(' | '), sub: Array.from(c.querySelectorAll('.news-sub')).map((m) => m.textContent).join(' | ') } : null; });
  P.tryRow = (i) => page.evaluate((i) => { window.ownRows()[i].querySelector('.news-try').click(); }, i);
  P.section = (id) => page.evaluate((id) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const sec = p && p.querySelector('[data-sec="' + id + '"]'); return { panel: !!p, found: !!sec, text: sec ? sec.textContent.slice(0, 400) : '' }; }, id);
  P.state = () => page.evaluate(() => ({ expr: document.getElementById('expr').value, pv: document.getElementById('preview').textContent.replace(/[\s\u202f\u00a0]+/g, ' ').trim(),
    msg: document.getElementById('msg').textContent, card: !!document.querySelector('#history .news-card') }));
  P.top = () => page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return p ? (p.querySelector('.ptitle') || {}).textContent || '' : null; });
  return P;
}
(async () => {
  const browser = await chromium.launch();
  let P = await open(browser, {});
  const c1 = await P.card();
  check('NW01', 'the card of 2.2: 3 rows (signs, readings, symbol keys) with Try it, the link to the manual of 2.2',
    !!c1 && c1.rows.map((r) => r[0]).join(' ') === 'α ÷ ≦∈α' && c1.btns.length === 3 && c1.btns.every((b) => /試す|Try it/.test(b)) && /2\.2/.test(c1.more) && !/2\.1/.test(c1.more) && /2\.2/.test(c1.sub)
      && /₅C₂/.test(c1.rows[0][1]) && /(log₁₀|6 ÷ 2)/.test(c1.rows[1][1]) && /(183)/.test(c1.rows[2][1]), c1);
  // NW02 the signs
  await P.tryRow(0);
  for (let i = 0; i < 40 && !/α/.test((await P.state()).msg); i++) await sleep(200);
  await sleep(500);
  const s2 = await P.state();
  check('NW02', 'Try it (signs): ₅C₂ + log₂ 8 + α, 13 + α, α said', s2.expr === '₅C₂ + log₂ 8 + α' && /13/.test(s2.pv) && /α/.test(s2.pv) && /α/.test(s2.msg) && /(未知数|unknowns)/.test(s2.msg) && !s2.card, s2);
  await P.ctx.close();
  // NW03 the readings
  P = await open(browser, {});
  await P.tryRow(1);
  for (let i = 0; i < 40 && !/(空白|space)/.test((await P.state()).msg); i++) await sleep(200);
  await sleep(500);
  const s3 = await P.state();
  check('NW03', 'Try it (readings): 6÷2 (1+2) = 9, said from the left', s3.expr === '6÷2 (1+2)' && /= 9$/.test(s3.pv) && /(空白|space)/.test(s3.msg) && !s3.card, s3);
  await P.ctx.close();
  // NW04 once; after the card of 2.0; a new user
  P = await open(browser, {});
  await P.page.reload(); await P.page.waitForFunction(() => /\d+[.,]\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(1500);
  const once = (await P.card()) === null, seen = J(await P.page.evaluate(() => localStorage.getItem('qalc.news')));
  await P.ctx.close();
  const c4s = [];
  for (const seen of ['2.0', '1.22', '']) { P = await open(browser, { seen }); c4s.push(await P.card()); await P.ctx.close(); }
  const c4 = c4s[0];
  P = await open(browser, { fresh: true });
  const fresh = await P.card();
  await P.ctx.close();
  const with21 = (c) => !!c && c.rows.map((r) => r[0]).join(' ') === 'α ÷ ≦∈α ✏️ ∫ 📊' && c.btns.length === 6 && /2\.2/.test(c.more) && /2\.1/.test(c.more) && /2\.1/.test(c.sub) &&
    /(MathLive)/.test(c.rows[3][1]) && /Giac/.test(c.rows[4][1]);
  check('NW04', 'once (' + seen + '); after the card of 2.0, 1.22 or none: with the 3 rows of 2.1; a new user: no card', once && /^"2\.\d+(?:\.\d+)?"$/.test(seen) && c4s.every(with21) && fresh === null,
    [once, seen, c4s.map((c) => c && [c.rows.map((r) => r[0]).join(' '), c.more, c.sub]), fresh]);
  // NW05 the link, and the section of the readings
  P = await open(browser, {});
  await P.page.evaluate(() => Array.from(document.querySelectorAll('#history .news-card .news-more .linkish')).find((a) => /2\.2/.test(a.textContent)).click()); await sleep(1500);
  const s5 = await P.section('new-2-2');
  await P.page.evaluate(() => { const a = Array.from(document.querySelectorAll('.panel.open [data-sec="new-2-2"] a')).find((x) => /#reading$/.test(x.getAttribute('href') || '')); if (a) a.click(); }); await sleep(1200);
  const s5b = await P.section('reading');
  check('NW05', 'the link: the manual at "New in 2.2", and from it "How expressions are read"', s5.panel && s5.found && /2\.2/.test(s5.text) && /₅C₂/.test(s5.text) && s5b.found && /log/.test(s5b.text) && /(ln|自然対数)/.test(s5b.text), [s5, s5b]);
  await P.ctx.close();
  // NW06 German, Italian and Indonesian at 360 px
  const s6 = [];
  for (const lang of ['de', 'it', 'id']) {
    P = await open(browser, { lang, w: 360, seen: '2.0' });
    s6.push(await P.page.evaluate(() => { const c = document.querySelector('#history .news-card'); if (!c) return null; const r = c.getBoundingClientRect(); const bad = Array.from(c.querySelectorAll('button')).filter((b) => { const q = b.getBoundingClientRect(); return q.height < 47.5 || b.scrollWidth > b.clientWidth + 1; }).map((b) => b.textContent); return { right: r.right, sw: document.documentElement.scrollWidth, bad, rows: window.ownRows().length, text: c.textContent }; }));
    await P.ctx.close();
  }
  check('NW06', 'German, Italian and Indonesian at 360 px: the card fits, its buttons 48 dp high and not cut, 2 rows in the language',
    s6.every((s) => !!s && s.right <= 360 && s.sw <= 360 && s.bad.length === 0 && s.rows === 6) && /Schulbuch/.test(s6[0].text) && /Lehrbuch-Eingabe/.test(s6[0].text) && /Neu in 2\.1/.test(s6[0].text) &&
    /libri di testo/.test(s6[1].text) && /Calcolo simbolico/.test(s6[1].text) && /buku pelajaran/.test(s6[2].text) && /Perhitungan simbolik/.test(s6[2].text) &&
    !/Textbook input|Symbolic calculations|Also new in/.test(s6.map((s) => s.text).join(' ')), s6.map((s) => s && Object.assign({}, s, { text: s.text.slice(0, 80) })));
  // NW07 the rows of 2.1 (D-061 ②)
  P = await open(browser, { seen: '2.0' });
  await P.tryRow(3); await sleep(800);
  const tb0 = await P.page.evaluate(() => ({ s: localStorage.getItem('qalc.settings') || '{}', card: !!document.querySelector('#history .news-card:not(.skin-tip):not(.backup-tip)') }));
  const tb = { on: JSON.parse(J(tb0.s)).textbook === true, card: tb0.card };
  await P.ctx.close();
  P = await open(browser, { seen: '2.0' });
  const hist = () => P.page.evaluate(() => localStorage.getItem('qalc.history')).then((t) => JSON.parse(J(t) || '[]'));
  const n7 = (await hist()).length;
  await P.tryRow(4);
  for (let i = 0; i < 300 && (await hist()).length <= n7; i++) await sleep(300);
  const s7i = (await hist()).pop();
  await P.ctx.close();
  P = await open(browser, { seen: '2.0' });
  await P.page.evaluate(() => Array.from(document.querySelectorAll('#history .news-card .news-more .linkish')).find((a) => /2\.1/.test(a.textContent)).click()); await sleep(1500);
  const s7 = await P.section('new-2-1');
  await P.ctx.close();
  check('NW07', 'the rows of 2.1: Try it turns the textbook input on; Try it of ∫ works the integral out, 1/1260 (Giac); the link opens "New in 2.1"',
    tb.on && !tb.card && !!s7i && /^integrate\(x\^4 \(1 − x\)\^5, 0, 1\)$/.test(s7i.expr) && /^1\/1260 ≈ 0\.000793650/.test(s7i.result) && s7.panel && s7.found && /2\.1/.test(s7.text), [tb, s7i, s7]);
  // NW08 Try it of the symbol keys
  P = await open(browser, {});
  await P.tryRow(2); await sleep(800);
  const s8 = await P.page.evaluate(() => ({ tab: (document.querySelector('#tab-sym') || {}).className || '', field: (document.querySelector('#grid .sym-field') || {}).textContent || '',
    keys: Array.from(document.querySelectorAll('#grid .sym-key')).filter((k) => k.offsetParent).length, card: !!document.querySelector('#history .news-card:not(.skin-tip):not(.backup-tip)') }));
  await P.ctx.close();
  check('NW08', 'Try it of the symbol keys: the page ≦∈α shown (its tab chosen, a field and its keys), the card gone', /\bon\b|active|sel/.test(s8.tab) && !!s8.field && s8.keys >= 5 && !s8.card, s8);
  // NW09
  const len9 = {};
  for (const lang of ['en', 'ja']) { P = await open(browser, { lang }); const c = await P.card(); len9[lang] = c ? c.rows.slice(0, 3).map((r) => Array.from(r[1]).length) : null; await P.ctx.close(); }
  check('NW09', 'the 3 rows of 2.2 short: at most 110 characters in English, 60 in Japanese', !!len9.en && !!len9.ja && len9.en.every((n) => n <= 110) && len9.ja.every((n) => n <= 60), len9);
  check('NW--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(passed + ' passed, ' + failed + ' failed');
  process.exit(failed ? 1 : 0);
})();
