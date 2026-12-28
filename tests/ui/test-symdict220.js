// QCalc 2.2.0, D-054 S3 (feature/symbols-d054, QCalc実装2, 12-20): the dictionary of symbols in Learn (the level "Symbols").
//   SD01 the level Symbols: the symbol of the day, "Practice with cards (0 / 183)", 17 fields with an overview each and the 183 symbols
//        (48 px or more to touch); German at 360 px: nothing wider than the screen
//   SD02 the card of ∫: read, "QCalc computes with it", the summary, the examples worked out (integrate(x^2, 0, 1) = 1/3); the slider at 5:
//        integrate(x^2, 0, 5) = 125/3; related ∬ and d/dx; "Pin to My symbols" pins it (qalc.sympins), then "Unpin"
//   SD03 the card of ∇ (a symbol for writing): its why (stops a calculation), no examples, no pin
//   SD04 the card of ′: the trap (the foot), the example 30 arcmin → ° = 0.5°
//   SD05 practice: a symbol, "Show": its name; "I knew it": learned 1 of 183; the dictionary marks it learned
//   SD06 Japanese: the overviews and the summaries in Japanese (計算, 積分)
//   SD07 (fix/symdict-practice, SY-1 of QCalc実装's review) all 183 learned, and the record with a symbol twice: "Learned: 183 of 183"
//        (not 184); "You know all 183 symbols" with Practice them again and Start over; again: "I knew it" keeps 183 (no symbol twice);
//        Start over: 0 of 183, Undo brings the 183 back
//   SD08 (SY-2) the symbol of the day by the day of the phone (Asia/Tokyo): the same at 08:59 and 09:01, another at 23:59 and 00:01
//   SD09 (QRF-49 of ChatGPT's review) the slider of Σ: the last n at 1, 3 and 10 gives 1, 14 and 385 (it sent sum(k^2, k, 1, n), the order
//        of QCalc's field, to the engine, which said "k is not a valid variable" and the row was not shown); a tap puts the expression into
//        the field, where it gives the same answer
//   SD--  no page errors
// Before S3 (feature/symbols-d054 0d06e15, the data only): there is no level Symbols in Learn: SD01 fails and the test stops.
// Usage: node test-symdict220.js <url>
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const J = (t) => (t && t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t);
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (ok || detail === undefined ? '' : '  | ' + JSON.stringify(detail).slice(0, 1500))); }

async function open(browser, o) {
  o = o || {};
  const ctx = await browser.newContext({ viewport: { width: o.w || 412, height: 860 }, hasTouch: true, isMobile: true, timezoneId: o.tz || 'UTC' });
  await ctx.addInitScript((o) => {
    try {
      if (sessionStorage.getItem('sd')) return; sessionStorage.setItem('sd', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(o.lang || 'en')); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.news', '"9.99"');
      localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.learn', JSON.stringify({ lv: 'sym' }));
      if (o.learned) localStorage.setItem('qalc.symlearned', JSON.stringify(o.learned));
    } catch (e) { }
  }, o);
  const page = await ctx.newPage();
  if (o.time) await page.clock.setFixedTime(o.time); // (SD08: Date.now and new Date fixed, the timers running)
  page.on('pageerror', (e) => errors.push((o.lang || 'en') + ': ' + e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+[.,]\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 });
  await sleep(600);
  await page.evaluate(() => document.getElementById('btn-menu').click()); await sleep(400);
  await page.evaluate(() => Array.from(document.querySelectorAll('#drawer button')).find((x) => /📖/.test(x.textContent)).click());
  await page.waitForFunction(() => document.querySelectorAll('.sd-sym').length > 100, null, { timeout: 15000 }).catch(() => {});
  const P = { ctx, page };
  P.top = () => page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return p ? { title: (p.querySelector('.ptitle') || {}).textContent || '', text: p.querySelector('.panel-body') ? p.querySelector('.panel-body').textContent : p.textContent,
    ex: Array.from(p.querySelectorAll('.sd-head ~ .lc-sec .lc-ex, .lc-sec .lc-ex')).map((r) => r.textContent.replace(/\s+/g, ' ')), pin: (Array.from(p.querySelectorAll('.btn')).find((b) => /My symbols|よく使う/.test(b.textContent)) || {}).textContent || '' } : null; });
  P.sym = async (c) => { await page.evaluate((c) => Array.from(document.querySelectorAll('.sd-sym')).find((x) => x.textContent === c).click(), c); await sleep(2500); };
  P.back = async () => { await page.evaluate(() => Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('.panel-bar .icon-btn').click()); await sleep(600); };
  return P;
}

(async () => {
  const browser = await chromium.launch();
  let P = await open(browser);
  const { page } = P;
  // SD01
  const s1 = await page.evaluate(() => ({ day: (document.querySelector('.sd-day') || {}).textContent || '', practice: (document.querySelector('.sd-practice') || {}).textContent || '',
    fields: document.querySelectorAll('.sd-field').length, overs: Array.from(document.querySelectorAll('.sd-over')).filter((o) => o.textContent.length > 10).length,
    syms: document.querySelectorAll('.sd-sym').length, minH: Math.min(...Array.from(document.querySelectorAll('.sd-sym')).map((b) => b.getBoundingClientRect().height)) }));
  check('SD01', 'Symbols: the symbol of the day, practice 0 / 183, 17 fields with overviews, 183 symbols 48 px', /Symbol of the day/.test(s1.day) && /\(0 \/ 183\)/.test(s1.practice) &&
    s1.fields === 17 && s1.overs === 17 && s1.syms === 183 && s1.minH >= 47.5, s1);
  // SD02
  await P.sym('∫');
  const c2 = await P.top();
  await page.evaluate(() => { const r = document.querySelector('.panel.open:last-of-type .sd-slide input[type=range]') || Array.from(document.querySelectorAll('.sd-slide input[type=range]')).pop(); r.value = '5'; r.dispatchEvent(new Event('input', { bubbles: true })); });
  await page.waitForFunction(() => /125/.test((Array.from(document.querySelectorAll('.sd-slide-v')).pop() || {}).textContent || ''), null, { timeout: 15000 }).catch(() => {});
  const slide = await page.evaluate(() => (Array.from(document.querySelectorAll('.sd-slide-v')).pop() || {}).textContent.replace(/\s+/g, ' '));
  await page.evaluate(() => Array.from(Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll('.btn')).find((b) => /Pin to My symbols/.test(b.textContent)).click()); await sleep(400);
  const pins = JSON.parse(J(await page.evaluate(() => localStorage.getItem('qalc.sympins'))) || '[]'), c2b = await P.top();
  check('SD02', '∫: read, computes, summary, examples 1/3, the slider at 5 = 125/3, related ∬ d/dx, pinned', /Read: integral/.test(c2.text) && /QCalc computes with it/.test(c2.text) && /area under a curve/.test(c2.text) &&
    c2.ex.some((e) => /integrate\(x\^2, 0, 1\)/.test(e) && /1.*3/.test(e)) && /125/.test(slide) && /∬/.test(c2.text) && /d\/dx/.test(c2.text) && pins.includes('integral') && /Unpin/.test(c2b.pin), { c2, slide, pins, pin: c2b.pin });
  await P.back();
  // SD03
  await P.sym('∇');
  const c3 = await P.top();
  check('SD03', '∇: a symbol for writing with its why, no examples, no pin', /A symbol for writing:/.test(c3.text) && c3.text.length > 60 && c3.ex.length === 0 && !c3.pin, c3);
  await P.back();
  // SD04
  await P.sym('′');
  const c4 = await P.top();
  check('SD04', '′: the trap (the foot), 30 arcmin → ° = 0.5°', /foot/.test(c4.text) && c4.ex.some((e) => /30 arcmin/.test(e) && /0[.,]5/.test(e)), c4);
  await P.back();
  // SD05
  await page.evaluate(() => document.querySelector('.sd-practice').click()); await sleep(1200);
  const front = await page.evaluate(() => (document.querySelector('.sd-front') || {}).textContent || '');
  await page.evaluate(() => Array.from(document.querySelectorAll('.sd-card .btn')).find((b) => /Show/.test(b.textContent)).click()); await sleep(300);
  const shown = await page.evaluate(() => { const b = document.querySelector('.sd-back'); return b && !b.hidden ? b.textContent : ''; });
  await page.evaluate(() => Array.from(document.querySelectorAll('.sd-card .btn')).find((b) => /I knew it/.test(b.textContent)).click()); await sleep(400);
  const info = await page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .count')).pop().textContent);
  const learned = JSON.parse(J(await page.evaluate(() => localStorage.getItem('qalc.symlearned'))) || '[]');
  await P.back(); await page.evaluate(() => Array.from(document.querySelectorAll('.learn-seg button')).find((b) => /Symbols/.test(b.textContent)).click()); await sleep(800);
  const marked = await page.evaluate(() => document.querySelectorAll('.sd-sym.learned').length);
  await P.ctx.close();
  check('SD05', 'practice: a symbol, Show its name, I knew it: 1 of 183, marked in the dictionary', !!front && shown.length > 3 && /Learned: 1 of 183/.test(info) && learned.length === 1 && marked >= 1, { front, shown, info, learned, marked });
  // SD06
  P = await open(browser, { lang: 'ja' });
  const j1 = await P.page.evaluate(() => Array.from(document.querySelectorAll('.sd-over')).map((o) => o.textContent).join(' '));
  await P.sym('∫');
  const j2 = await P.top();
  await P.ctx.close();
  check('SD06', 'Japanese: the overviews and the summary in Japanese', /四則演算/.test(j1) && /面積/.test(j2.text), { j1: j1.slice(0, 80), j2: j2.text.slice(0, 160) });
  // SD01 (German at 360 px)
  P = await open(browser, { lang: 'de', w: 360 });
  const wide = await P.page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1);
  await P.ctx.close();
  check('SD01b', 'German at 360 px: nothing wider than the screen', !wide, { wide });
  // SD07 all learned (the ids of the ledger, one of them twice, as a phone of S3 could keep them)
  P = await open(browser, {});
  const ids = await P.page.evaluate(() => QalcCore.symbols.SYMBOLS.map((s) => s.id));
  await P.ctx.close();
  P = await open(browser, { learned: ids.concat([ids[0]]) });
  const page7 = P.page;
  const count7 = () => page7.evaluate(() => { const c = Array.from(document.querySelectorAll('.panel.open .count')).pop(); return c ? c.textContent : ''; });
  const btn7 = (re) => page7.evaluate((s) => { const b = Array.from(document.querySelectorAll('.panel.open .btn')).find((x) => new RegExp(s).test(x.textContent)); if (b) b.click(); return !!b; }, re.source);
  const listBtn = await page7.evaluate(() => (document.querySelector('.sd-practice') || {}).textContent || '');
  await page7.evaluate(() => document.querySelector('.sd-practice').click()); await sleep(1200);
  const a7 = { list: listBtn, count: await count7(), all: await page7.evaluate(() => (document.querySelector('.sd-card') || {}).textContent || '') };
  a7.again = await btn7(/Practice them again/); await sleep(400);
  a7.front = await page7.evaluate(() => (document.querySelector('.sd-front') || {}).textContent || '');
  await btn7(/^Show$/); await sleep(200); await btn7(/I knew it/); await sleep(400);
  a7.countAfter = await count7();
  a7.stored = JSON.parse(J(await page7.evaluate(() => localStorage.getItem('qalc.symlearned'))) || '[]').length;
  await P.ctx.close();
  P = await open(browser, { learned: ids });
  await P.page.evaluate(() => document.querySelector('.sd-practice').click()); await sleep(1200);
  const page7b = P.page;
  const b7 = (re) => page7b.evaluate((s) => { const b = Array.from(document.querySelectorAll('.panel.open .btn, .toast button')).find((x) => new RegExp(s).test(x.textContent)); if (b) b.click(); return !!b; }, re.source);
  a7.over = await b7(/Start over/); await sleep(500);
  a7.countOver = await page7b.evaluate(() => Array.from(document.querySelectorAll('.panel.open .count')).pop().textContent);
  a7.undo = await b7(/Undo/); await sleep(500);
  a7.countUndo = await page7b.evaluate(() => Array.from(document.querySelectorAll('.panel.open .count')).pop().textContent);
  await P.ctx.close();
  check('SD07', 'all learned: 183 of 183 (a symbol kept twice counted once), "You know all 183 symbols"; again: I knew it keeps 183; Start over: 0, Undo: 183',
    /\(183 \/ 183\)/.test(a7.list) && /Learned: 183 of 183/.test(a7.count) && /You know all 183 symbols/.test(a7.all) && a7.again && !!a7.front &&
    /Learned: 183 of 183/.test(a7.countAfter) && a7.stored === 183 && a7.over && /Learned: 0 of 183/.test(a7.countOver) && a7.undo && /Learned: 183 of 183/.test(a7.countUndo), a7);
  // SD08 the symbol of the day in Tokyo
  const day8 = async (iso) => { const Q = await open(browser, { tz: 'Asia/Tokyo', time: new Date(iso) }); await Q.page.waitForSelector('.sd-day .sd-big', { timeout: 15000 }).catch(() => {}); const s = await Q.page.evaluate(() => (document.querySelector('.sd-day .sd-big') || {}).textContent || ''); await Q.ctx.close(); return s; };
  const d8 = { a: await day8('2026-12-20T08:59:00+09:00'), b: await day8('2026-12-20T09:01:00+09:00'), c: await day8('2026-12-20T23:59:00+09:00'), d: await day8('2026-12-21T00:01:00+09:00') };
  check('SD08', 'the symbol of the day in Tokyo: the same at 08:59 and 09:01, another after midnight', !!d8.a && d8.a === d8.b && d8.b === d8.c && d8.c !== d8.d, d8);
  // SD09 the slider of Σ
  P = await open(browser, {});
  await P.sym('∑');
  const at9 = async (n) => {
    await P.page.evaluate((n) => { const r = Array.from(document.querySelectorAll('.sd-slide input[type=range]')).pop(); r.value = String(n); r.dispatchEvent(new Event('input', { bubbles: true })); }, n);
    await P.page.waitForFunction(() => { const v = Array.from(document.querySelectorAll('.sd-slide-v')).pop(); return v && /\d/.test((v.querySelector('.lc-ex-v') || {}).textContent || ''); }, null, { timeout: 15000 }).catch(() => {});
    return P.page.evaluate(() => { const v = Array.from(document.querySelectorAll('.sd-slide-v')).pop(); return v ? v.textContent.replace(/\s+/g, ' ').trim() : ''; });
  };
  const s9 = { one: await at9(1), three: await at9(3), ten: await at9(10) };
  await at9(3);
  await P.page.evaluate(() => { const r = Array.from(document.querySelectorAll('.sd-slide-v .lc-ex')).pop(); if (r) r.click(); }); await sleep(2500);
  s9.field = await P.page.evaluate(() => ({ expr: document.getElementById('expr').value, pv: document.getElementById('preview').textContent.replace(/\s+/g, ' ').trim() }));
  await P.ctx.close();
  check('SD09', 'the slider of Σ: 1, 14, 385 at 1, 3, 10; a tap puts it into the field, = 14 there too', /= ?1$|\b1$/.test(s9.one) && /14$/.test(s9.three) && /385$/.test(s9.ten) &&
    /^sum\(k\^2, k, 1, 3\)$/.test(s9.field.expr) && /= 14$/.test(s9.field.pv), s9);
  check('SD--', 'no page errors', errors.length === 0, errors);
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
