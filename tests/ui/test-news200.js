// (2.1.0, D-030) SUPERSEDED: the card of what is new is the card of 2.1 (NEWS_VERSION '2.1'), tested by test-news210.js. This test of the
// card of 2.0 only says so and passes; it is kept for its history (NEWS200_FORCE=1 runs it against a page of 2.0).
const ARGS = require('../lib/testrun.cjs');
if (!process.env.NEWS200_FORCE) { console.log('SKIP NW01–NW13: the card of 2.0 is replaced by the card of 2.1 (test-news210.js)'); console.log('0 passed, 0 failed'); process.exit(0); }
// QCalc 2.0.0 (group 6): the card of what is new in 2.0, for those who used 1.21.1 or earlier. 1.22.0 went to no one, so the card has
// the new things of 2.0 and the main ones of 1.22; in place of the card of 1.22 and its test (test-news122.js)
//   NW01 one who used 1.21.1 (a history, the card of 1.21 seen): the card of 2.0 with 8 rows (IT and computing, CAD, AR measuring, the
//        ruler, the steps and the table of values, the history while typing and "in", the programmer keys and RPN, the languages), each with
//        its button, and the link (2.0)
//   NW02 Try (IT): the index of IT math opens
//   NW03 How to use (CAD): the manual at its section "cad", and the free trial of the CAD tool is not spent
//   NW04 Try (AR measuring): the tool opens (the page of the tool, not the camera)
//   NW05 Try (ruler): the ruler and protractor on the screen open
//   NW06 Try (steps): integrate(sin(3x + 1)) is worked out and its steps open (the substitution u = 3x + 1)
//   NW07 Try (programmer keys): the Bits page is on and in sight
//   NW08 Language: the settings open at the row of the language
//   NW09 the card comes once: not after the page is opened again; a phone that saw the card of 1.22 (a test phone) gets the card of 2.0
//   NW10 the link: the manual at "New in 2.0"
//   NW11 a new user (no history, no settings): no card
//   NW12 German, Italian and Indonesian at 360 px: the card does not stick out, its buttons are 48 dp high and not cut, 8 rows
//   NW13 (the review of 12-07) Try (the history while typing): "5 km in m" in the field, the note on "in" under the answer with "5 km to m",
//        and a tap on it puts "5 km to m" into the field (5,000 m)
//   NW--  no page errors
// Usage: node test-news200.js [base url] [ja|en]
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const LANG = ARGS.lang('ja');
let passed = 0, failed = 0;
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 700) : '')); }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const errors = [];
const HIST = [['12 * 3', '36'], ['1/4', '0.25']].map(([expr, result], i) => ({ expr, result, base: 10, n: i + 1, t: 1764300000000 + i * 60000 }));
const LOCALE = { ja: 'ja-JP', de: 'de-DE', it: 'it-IT', id: 'id-ID', en: 'en-US' };
async function open(browser, opts) {
  opts = opts || {};
  const lang = opts.lang || LANG;
  const ctx = await browser.newContext({ viewport: { width: opts.w || 412, height: 915 }, hasTouch: true, isMobile: true, locale: LOCALE[lang] || 'en-US' });
  await ctx.addInitScript(([l, o, h]) => {
    try {
      if (sessionStorage.getItem('nw')) return; sessionStorage.setItem('nw', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(l)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.defaults115', 'true');
      localStorage.setItem('qalc.try3d', JSON.stringify('2026-01-01'));
      // (a phone of 1.21.1: the card of 1.21 seen, its settings kept, the natural display off)
      if (!o.fresh) { localStorage.setItem('qalc.news', JSON.stringify(o.seen || '1.21')); localStorage.setItem('qalc.history', JSON.stringify(h)); localStorage.setItem('qalc.histno', String(h.length)); localStorage.setItem('qalc.settings', '{"natural":false}'); }
    } catch (e) { }
  }, [lang, opts, HIST]);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + (opts.pro ? '?pro=all' : '?pro=play'));
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(1500);
  const P = { ctx, page };
  P.card = () => page.evaluate(() => { const c = document.querySelector('#history .news-card:not(.skin-tip):not(.backup-tip)'); return c ? { btns: Array.from(c.querySelectorAll('.news-row .news-try')).map((b) => b.textContent), rows: Array.from(c.querySelectorAll('.news-row')).map((r) => [r.querySelector('.ico').textContent, r.querySelector('.news-x-t').textContent, !!r.querySelector('.news-try')]), more: (c.querySelector('.news-more') || {}).textContent || '' } : null; });
  P.tryRow = (i) => page.evaluate((i) => { const b = document.querySelectorAll('#history .news-card .news-try')[i]; b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 2 })); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 2 })); b.click(); }, i);
  P.section = (id) => page.evaluate((id) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const sec = p && p.querySelector('[data-sec="' + id + '"]'); return { panel: p ? (p.querySelector('.ptitle') || {}).textContent : null, found: !!sec, text: sec ? sec.textContent.slice(0, 60) : '' }; }, id);
  P.top = () => page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return p ? { id: p.id || '', title: (p.querySelector('.ptitle') || {}).textContent || '' } : null; });
  P.lit = () => page.evaluate(() => { const r = document.querySelector('.panel.open .setting.setting-hl'); if (!r) return null; const q = r.getBoundingClientRect(); return { text: r.textContent.slice(0, 80), inView: q.top >= 0 && q.bottom <= innerHeight }; });
  return P;
}
(async () => {
  const browser = await chromium.launch();
  let P = await open(browser, {});
  const c1 = await P.card();
  check('NW01', 'the card of 2.0: 8 rows (IT, CAD, AR, ruler, steps and table of values, the history while typing and in, programmer keys and RPN, languages) with their buttons, the link to the manual of 2.0',
    !!c1 && c1.rows.length === 8 && c1.rows.every((r) => r[2]) && /2\.0/.test(c1.more) && c1.rows.map((r) => r[0]).join(' ') === '💻 🗂 📷 📏 🪜 📜 ⌗ 🌐'
      && /(IT|情報)/.test(c1.rows[0][1]) && /CAD/.test(c1.rows[1][1]) && /STEP/.test(c1.rows[1][1]) && /AR/.test(c1.rows[2][1]) && /(定規|ruler)/i.test(c1.rows[3][1])
      && /(途中式|steps)/i.test(c1.rows[4][1]) && /(値の表|table of values)/i.test(c1.rows[4][1]) && /(履歴|history)/i.test(c1.rows[5][1]) && /in m/.test(c1.rows[5][1]) && /RPN/.test(c1.rows[6][1]) && /(Italiano|イタリア語)/.test(c1.rows[7][1])
      && /(使い方|How to use)/.test(c1.btns[1]) && /(言語|Language)/.test(c1.btns[7]), c1);
  // NW02 IT
  await P.tryRow(0); await sleep(2500);
  const s2 = await P.top();
  check('NW02', 'Try (IT): the index of IT math opens', !!s2 && /(IT の数学|IT math)/.test(s2.title), s2);
  await P.ctx.close();
  // NW03 CAD: the manual, the trial not spent
  P = await open(browser, {});
  await P.tryRow(1); await sleep(2000);
  const s3 = await P.section('cad');
  const t3 = await P.page.evaluate(() => ((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.trycad')));
  check('NW03', 'How to use (CAD): the manual at the section "cad", the free trial of the CAD tool not spent', !!s3.panel && s3.found && t3 === null, [s3, t3]);
  await P.ctx.close();
  // NW04 AR
  P = await open(browser, {});
  await P.tryRow(2); await sleep(3000);
  const s4 = await P.top();
  check('NW04', 'Try (AR measuring): the tool opens', !!s4 && /AR/.test(s4.title), s4);
  await P.ctx.close();
  // NW05 ruler
  P = await open(browser, {});
  await P.tryRow(3); await sleep(2500);
  const s5 = await P.top();
  check('NW05', 'Try (ruler): the ruler and protractor on the screen open', !!s5 && /(定規|Ruler)/.test(s5.title), s5);
  await P.ctx.close();
  // NW06 steps
  P = await open(browser, {});
  await P.tryRow(4);
  await P.page.waitForFunction(() => { const b = document.querySelector('#sheet.open .st-all'); return b && !b.disabled; }, null, { timeout: 40000 }).catch(() => {});
  await P.page.evaluate(() => { const b = document.querySelector('#sheet.open .st-all'); if (b) b.click(); }); await sleep(400);
  const s6 = await P.page.evaluate(() => ({ last: (Array.from(document.querySelectorAll('#history > .h-item')).pop() || {}).textContent || '', open: !!document.querySelector('#sheet.open'), lines: Array.from(document.querySelectorAll('#sheet .st-line .st-math')).map((m) => m.textContent), card: !!document.querySelector('#history .news-card') }));
  check('NW06', 'Try (steps): the integral worked out and its steps open, with the substitution u = 3x + 1', /integrate|∫/.test(s6.last) && s6.open && s6.lines.some((l) => /u = 3x \+ 1/.test(l)) && s6.lines.some((l) => /\+ C$/.test(l)) && !s6.card, s6);
  await P.ctx.close();
  // NW07 programmer keys
  P = await open(browser, {});
  await P.tryRow(6); await sleep(1200);
  const s7 = await P.page.evaluate(() => ({ on: JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.settings')) || '{}').prog_keys, band: !!document.querySelector('#progbar:not([hidden])'), keys: Array.from(document.querySelectorAll('#grid .key')).slice(0, 4).map((k) => k.textContent.trim()), panels: document.querySelectorAll('.panel.open').length }));
  check('NW07', 'Try (programmer keys): the Bits page on and in sight', s7.on === true && s7.band && s7.keys.join(' ') === 'AND OR XOR NOT' && s7.panels === 0, s7);
  await P.ctx.close();
  // NW08 the language
  P = await open(browser, {});
  await P.tryRow(7); await sleep(1500);
  const l8 = await P.lit();
  check('NW08', 'Language: the settings at the row of the language', !!l8 && /(言語|Language)/.test(l8.text) && l8.inView, l8);
  await P.ctx.close();
  // NW09 once; and after the card of 1.22 (a test phone of 1.22)
  P = await open(browser, {});
  await P.page.reload(); await P.page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(1500);
  const once = (await P.card()) === null, seen = await P.page.evaluate(() => ((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.news')));
  await P.ctx.close();
  P = await open(browser, { seen: '1.22' });
  const c9 = await P.card();
  check('NW09', 'the card comes once; after the card of 1.22 the card of 2.0 comes', once && seen === '"2.0"' && !!c9 && c9.rows.length === 8, [once, seen, !!c9]);
  await P.ctx.close();
  // NW10 the link
  P = await open(browser, {});
  await P.page.evaluate(() => document.querySelector('#history .news-card .news-more .linkish').click()); await sleep(1500);
  const s10 = await P.section('new-2-0');
  check('NW10', 'the link: the manual at the new section', !!s10.panel && s10.found && /2\.0/.test(s10.text), s10);
  await P.ctx.close();
  // NW11 a new user
  P = await open(browser, { fresh: true });
  check('NW11', 'a new user: no card', (await P.card()) === null);
  await P.ctx.close();
  // NW12 German, Italian and Indonesian at 360 px
  const s12 = [];
  for (const lang of ['de', 'it', 'id']) {
    P = await open(browser, { lang, w: 360 });
    s12.push(await P.page.evaluate(() => { const c = document.querySelector('#history .news-card'); if (!c) return null; const r = c.getBoundingClientRect(); const bad = Array.from(c.querySelectorAll('button')).filter((b) => { const q = b.getBoundingClientRect(); return q.right > 360.5 || (b.classList.contains('news-try') && q.height < 47.5) || b.scrollWidth > b.clientWidth + 1; }).map((b) => b.textContent); return { right: Math.round(r.right), sw: document.documentElement.scrollWidth, bad, rows: c.querySelectorAll('.news-row').length, first: (c.querySelector('.news-row .news-x-t') || {}).textContent || '' }; }));
    await P.ctx.close();
  }
  check('NW12', 'German, Italian and Indonesian at 360 px: the card fits, its buttons 48 dp high and not cut, 8 rows', s12.every((s) => !!s && s.right <= 360 && s.sw <= 360 && s.bad.length === 0 && s.rows === 8) && /Informatik/.test(s12[0].first) && /Informatica/.test(s12[1].first) && /komputasi/.test(s12[2].first), s12);
  // NW13 the history while typing and "in"
  P = await open(browser, {});
  await P.tryRow(5);
  await P.page.waitForFunction(() => !!document.querySelector('.msg .inch-fix'), null, { timeout: 30000 }).catch(() => {});
  const s13 = await P.page.evaluate(() => ({ expr: document.getElementById('expr').value, note: (document.querySelector('.msg .inch-note') || {}).textContent || '', fix: (document.querySelector('.msg .inch-fix') || {}).textContent || '', card: !!document.querySelector('#history .news-card'), panels: document.querySelectorAll('.panel.open').length }));
  await P.page.evaluate(() => { const b = document.querySelector('.msg .inch-fix'); if (b) { b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, pointerId: 3 })); b.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, pointerId: 3 })); b.click(); } });
  await P.page.waitForFunction(() => /5\s?000|5,000/.test((document.getElementById('preview') || {}).textContent || ''), null, { timeout: 30000 }).catch(() => {});
  const a13 = await P.page.evaluate(() => ({ expr: document.getElementById('expr').value, preview: (document.getElementById('preview') || {}).textContent || '' }));
  check('NW13', 'Try (the history while typing): 5 km in m in the field with the note on in and 5 km to m; its tap puts 5 km to m (5,000 m)',
    s13.expr === '5 km in m' && /(インチ|inch)/.test(s13.note) && s13.fix === '5 km to m' && !s13.card && s13.panels === 0 && a13.expr === '5 km to m' && /5\s?000|5,000/.test(a13.preview), [s13, a13]);
  await P.ctx.close();
  check('NW--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(passed + ' passed, ' + failed + ' failed');
  process.exit(failed ? 1 : 0);
})();
