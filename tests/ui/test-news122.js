// (2.0.0, group 6) SUPERSEDED: 1.22.0 went to no one, and the card of what is new is the card of 2.0 (NEWS_VERSION '2.0', with the main
// things of 1.22), tested by test-news200.js. This test of the card of 1.22 only says so and passes; it is kept for its history.
const ARGS = require('../lib/testrun.cjs');
if (!process.env.NEWS122_FORCE) { console.log('SKIP NW01–NW09: the card of 1.22 is replaced by the card of 2.0 (test-news200.js)'); console.log('0 passed, 0 failed'); process.exit(0); }
// QCalc 1.22.0 (the owner's request of 12-05): the card of what is new in 1.22, for those who used an earlier version (the natural
// display on at first is for new phones only, so it is not on the card); in place of the card of 1.21 and its test (test-news121.js)
//   NW01 one who used an earlier version (a history, an earlier card seen): the card of 1.22 with 6 rows (steps, table of values,
//        programmer keys, RPN, pictures, languages), each with its button, and the link to the manual (1.22)
//   NW02 Try (steps): integrate(sin(3x + 1)) is worked out and its steps open (the substitution u = 3x + 1)
//   NW03 Try (table of values): x^2 − 2x is worked out and its table of values opens with rows
//   NW04 Try (programmer keys): the Bits page is on and in sight
//   NW05 Settings (RPN), Settings (pictures), Language: the settings open at the row of RPN, of the small "QCalc", of the language
//   NW06 the card comes once: not after the page is opened again
//   NW07 the link: the manual at "New in 1.22"
//   NW08 a new user (no history, no settings): no card
//   NW09 German and Italian at 360 px: the card does not stick out, its buttons are 48 dp high and not cut, 6 rows
//   NW--  no page errors
// Usage: node test-news122.js [base url] [ja|en]
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const LANG = ARGS.lang('ja');
let passed = 0, failed = 0;
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 700) : '')); }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const errors = [];
const HIST = [['12 * 3', '36'], ['1/4', '0.25']].map(([expr, result], i) => ({ expr, result, base: 10, n: i + 1, t: 1764300000000 + i * 60000 }));
const LOCALE = { ja: 'ja-JP', de: 'de-DE', it: 'it-IT', en: 'en-US' };
async function open(browser, opts) {
  opts = opts || {};
  const lang = opts.lang || LANG;
  const ctx = await browser.newContext({ viewport: { width: opts.w || 412, height: 915 }, hasTouch: true, isMobile: true, locale: LOCALE[lang] || 'en-US' });
  await ctx.addInitScript(([l, o, h]) => {
    try {
      if (sessionStorage.getItem('nw')) return; sessionStorage.setItem('nw', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(l)); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.defaults115', 'true');
      localStorage.setItem('qalc.try3d', JSON.stringify('2026-01-01'));
      // (an earlier card seen, and a phone of an earlier version: its settings kept, the natural display off)
      if (!o.fresh) { localStorage.setItem('qalc.news', '"1.21"'); localStorage.setItem('qalc.history', JSON.stringify(h)); localStorage.setItem('qalc.histno', String(h.length)); localStorage.setItem('qalc.settings', '{"natural":false}'); }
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
  // the row of the settings in sight and lit (openSettingAt): the key of its input
  P.lit = () => page.evaluate(() => { const r = document.querySelector('.panel.open .setting.setting-hl'); if (!r) return null; const q = r.getBoundingClientRect(); return { text: r.textContent.slice(0, 80), inView: q.top >= 0 && q.bottom <= innerHeight }; });
  return P;
}
(async () => {
  const browser = await chromium.launch();
  let P = await open(browser, {});
  const c1 = await P.card();
  check('NW01', 'the card of 1.22: 6 rows (steps, table of values, programmer keys, RPN, pictures, languages) with their buttons, the link to the manual of 1.22',
    !!c1 && c1.rows.length === 6 && c1.rows.every((r) => r[2]) && /1\.22/.test(c1.more) && c1.rows.map((r) => r[0]).join(' ') === '🪜 📋 ⌗ ⏎ 🖼 🌐'
      && /(途中式|steps)/i.test(c1.rows[0][1]) && /(値の表|table of values)/i.test(c1.rows[1][1]) && /(プログラマー|Programmer)/.test(c1.rows[2][1]) && /RPN/.test(c1.rows[3][1])
      && /QCalc/.test(c1.rows[4][1]) && /(Italiano|イタリア語)/.test(c1.rows[5][1]) && /(設定|Settings)/.test(c1.btns[3]) && /(言語|Language)/.test(c1.btns[5]), c1);
  // NW02 steps
  await P.tryRow(0);
  await P.page.waitForFunction(() => { const b = document.querySelector('#sheet.open .st-all'); return b && !b.disabled; }, null, { timeout: 40000 }).catch(() => {});
  await P.page.evaluate(() => { const b = document.querySelector('#sheet.open .st-all'); if (b) b.click(); }); await sleep(400);
  const s2 = await P.page.evaluate(() => ({ last: (Array.from(document.querySelectorAll('#history > .h-item')).pop() || {}).textContent || '', open: !!document.querySelector('#sheet.open'), lines: Array.from(document.querySelectorAll('#sheet .st-line .st-math')).map((m) => m.textContent), card: !!document.querySelector('#history .news-card') }));
  check('NW02', 'Try (steps): the integral worked out and its steps open, with the substitution u = 3x + 1', /integrate|∫/.test(s2.last) && s2.open && s2.lines.some((l) => /u = 3x \+ 1/.test(l)) && s2.lines.some((l) => /\+ C$/.test(l)) && !s2.card, s2);
  await P.ctx.close();
  // NW03 table of values
  P = await open(browser, {});
  await P.tryRow(1); await sleep(2500);
  const s3 = await P.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return { title: p ? (p.querySelector('.ptitle') || {}).textContent : null, rows: p ? p.querySelectorAll('tbody tr').length : 0, last: (Array.from(document.querySelectorAll('#history > .h-item')).pop() || {}).textContent || '' }; });
  check('NW03', 'Try (table of values): x^2 − 2x worked out, its table of values open with rows', /(値の表|Table of values)/.test(s3.title || '') && s3.rows >= 3 && /2x/.test(s3.last), s3);
  await P.ctx.close();
  // NW04 programmer keys
  P = await open(browser, {});
  await P.tryRow(2); await sleep(1200);
  const s4 = await P.page.evaluate(() => ({ on: JSON.parse(((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.settings')) || '{}').prog_keys, band: !!document.querySelector('#progbar:not([hidden])'), keys: Array.from(document.querySelectorAll('#grid .key')).slice(0, 4).map((k) => k.textContent.trim()), panels: document.querySelectorAll('.panel.open').length }));
  check('NW04', 'Try (programmer keys): the Bits page on and in sight', s4.on === true && s4.band && s4.keys.join(' ') === 'AND OR XOR NOT' && s4.panels === 0, s4);
  await P.ctx.close();
  // NW05 the settings at their rows
  const lit = [];
  for (const [i, re] of [[3, /RPN/], [4, /QCalc/], [5, /(言語|Language)/]]) {
    P = await open(browser, {});
    await P.tryRow(i); await sleep(1500);
    const l = await P.lit();
    lit.push([i, l, !!l && re.test(l.text) && l.inView]);
    await P.ctx.close();
  }
  check('NW05', 'Settings (RPN), Settings (pictures), Language: the settings at the row of RPN, of the small "QCalc", of the language', lit.every((x) => x[2]), lit);
  // NW06 once
  P = await open(browser, {});
  await P.page.reload(); await P.page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(1500);
  check('NW06', 'the card comes once', (await P.card()) === null, await P.page.evaluate(() => ((t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t))(localStorage.getItem('qalc.news'))));
  await P.ctx.close();
  // NW07 the link
  P = await open(browser, {});
  await P.page.evaluate(() => document.querySelector('#history .news-card .news-more .linkish').click()); await sleep(1500);
  const s7 = await P.section('new-1-22');
  check('NW07', 'the link: the manual at the new section', !!s7.panel && s7.found && /1\.22/.test(s7.text), s7);
  await P.ctx.close();
  // NW08 a new user
  P = await open(browser, { fresh: true });
  check('NW08', 'a new user: no card', (await P.card()) === null);
  await P.ctx.close();
  // NW09 German and Italian at 360 px
  const s9 = [];
  for (const lang of ['de', 'it']) {
    P = await open(browser, { lang, w: 360 });
    s9.push(await P.page.evaluate(() => { const c = document.querySelector('#history .news-card'); if (!c) return null; const r = c.getBoundingClientRect(); const bad = Array.from(c.querySelectorAll('button')).filter((b) => { const q = b.getBoundingClientRect(); return q.right > 360.5 || (b.classList.contains('news-try') && q.height < 47.5) || b.scrollWidth > b.clientWidth + 1; }).map((b) => b.textContent); return { right: Math.round(r.right), sw: document.documentElement.scrollWidth, bad, rows: c.querySelectorAll('.news-row').length, first: (c.querySelector('.news-row .news-x-t') || {}).textContent || '' }; }));
    await P.ctx.close();
  }
  check('NW09', 'German and Italian at 360 px: the card fits, its buttons 48 dp high and not cut, 6 rows', s9.every((s) => !!s && s.right <= 360 && s.sw <= 360 && s.bad.length === 0 && s.rows === 6) && /Rechenwege/.test(s9[0].first) && /Più passaggi/.test(s9[1].first), s9);
  check('NW--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(passed + ' passed, ' + failed + ' failed');
  process.exit(failed ? 1 : 0);
})();
