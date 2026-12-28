// QCalc (12-04, the mail of a tester with a Galaxy S22 about 1.18.2 (tests/ui since the next version, with the shadow of plan A): "the top line of the history is partly hidden under the bar"):
// the bar and the history never overlap; a line cut at the top is cut by the edge of the history's own scroll box, just under the bar
//   HT01 360 × 780 (a Galaxy S22, the whole screen) and 360 × 732 (with the system bars): the bar ends where the history begins; the
//        bar is not placed over anything (position static); the history clips what it scrolls (overflow-y auto)
//   HT02 at every scroll position of the history (from the top to the newest, by 6 px), what is seen in the last pixel row of the bar
//        is the bar, and in the first pixel row of the history the history: no line of the history is drawn over the bar
//   HT03 at the top of the history the first line is whole, below the history's padding (nothing cut)
//   HT04 German and English at 360 × 732, and sideways (780 × 360: the bar over the history only): the same as HT01 and HT02
//   HT--  no page errors
// Usage: node tests/ui/test-histtop.js <url of the page> [ja|en] [overlap]   (Playwright; the page from the dev server of the tests;
//        "overlap" checks the test itself: the history put 20 px over the bar, HT01, HT02 and HT04 must fail)
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787), LANG = ARGS.lang('ja');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 700) : '')); }
const EXPRS = ['sqrt(2)', '1/3', 'sin(pi/6)', '2^10', '12 * 34', '100/7', '[[1,2],[3,4]]', '4'];
async function open(browser, w, h, lang) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true, locale: lang === 'ja' ? 'ja-JP' : lang === 'de' ? 'de-DE' : 'en-US' });
  await ctx.addInitScript((l) => {
    try {
      if (sessionStorage.getItem('ht')) return; sessionStorage.setItem('ht', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(l)); localStorage.setItem('qalc.news', '"9.99"'); localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ angle: 'rad', approx: 'approx', precision: 20, natural: false }));
    } catch (e) { }
  }, lang);
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  // (a check of the test itself: "overlap" as the third argument puts the history 20 px over the bar; then HT01, HT02 and HT04 must fail)
  if (ARGS.words(/^overlap$/).length) await page.addInitScript(() => document.addEventListener('DOMContentLoaded', () => { const st = document.createElement('style'); st.textContent = '.history { margin-top: -20px; position: relative; z-index: 5; }'; document.head.append(st); }));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(1000);
  for (const e of EXPRS) {
    await page.evaluate((t) => { const x = document.getElementById('expr'); x.value = t; x.dispatchEvent(new Event('input')); }, e); await sleep(300);
    await page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click()); await sleep(1100);
  }
  await sleep(700);
  return { ctx, page };
}
// the layout, and at each scroll position what is seen just above and just below the line between the bar and the history
const probe = (page) => page.evaluate(async () => {
  const bar = document.querySelector('.bar'), hist = document.getElementById('history');
  const b = bar.getBoundingClientRect(), r = hist.getBoundingClientRect();
  const lay = { barBottom: b.bottom, barLeft: b.left, barRight: b.right, histTop: r.top, histLeft: r.left, histRight: r.right, barPos: getComputedStyle(bar).position, overflow: getComputedStyle(hist).overflowY, max: hist.scrollHeight - hist.clientHeight };
  const bad = [];
  const xs = [];
  const left = Math.max(b.left, r.left) + 4, right = Math.min(b.right, r.right) - 4;
  for (let x = left; x <= right; x += 12) xs.push(x);
  const steps = [];
  for (let t = 0; t <= lay.max; t += 6) steps.push(t);
  steps.push(lay.max);
  for (const t of steps) {
    hist.scrollTop = t;
    await new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));
    for (const x of xs) {
      const up = document.elementFromPoint(x, b.bottom - 1.5), down = document.elementFromPoint(x, r.top + 1.5);
      if (!up || !bar.contains(up)) bad.push({ t, x: Math.round(x), up: up ? (up.className || up.tagName) : null });
      if (!down || !hist.contains(down)) bad.push({ t, x: Math.round(x), down: down ? (down.className || down.tagName) : null });
      if (bad.length > 6) break;
    }
    if (bad.length > 6) break;
  }
  hist.scrollTop = 0;
  await new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));
  const first = hist.querySelector('.h-item');
  const ft = first ? first.getBoundingClientRect().top : null;
  hist.scrollTop = lay.max;
  return { lay, steps: steps.length, xs: xs.length, bad, firstTop: ft, pad: parseFloat(getComputedStyle(hist).paddingTop) };
});
(async () => {
  const browser = await chromium.launch();
  const runs = [[360, 780, LANG, 'HT01a'], [360, 732, LANG, 'HT01b'], [360, 732, 'de', 'HT04a'], [360, 732, 'en', 'HT04b'], [780, 360, LANG, 'HT04c']];
  for (const [w, h, lang, id] of runs) {
    const P = await open(browser, w, h, lang);
    const p = await probe(P.page);
    const L = p.lay;
    const apart = L.histTop >= L.barBottom - 0.5 && L.barPos === 'static' && /auto|scroll|hidden/.test(L.overflow);
    if (id.startsWith('HT01')) {
      check(id, `${w} × ${h} ${lang}: the bar ends where the history begins, not placed over it; the history clips what it scrolls`, apart, L);
      check(id.replace('HT01', 'HT02'), `${w} × ${h} ${lang}: at ${p.steps} scroll positions, the bar above the line and the history below it (no line drawn over the bar)`, L.max > 40 && p.bad.length === 0, { max: L.max, bad: p.bad });
      check(id.replace('HT01', 'HT03'), `${w} × ${h} ${lang}: at the top, the first line whole below the padding`, p.firstTop !== null && p.firstTop >= L.histTop + p.pad - 0.5, { firstTop: p.firstTop, histTop: L.histTop, pad: p.pad });
    } else {
      check(id, `${w} × ${h} ${lang}: the bar and the history apart, and at every scroll position nothing of the history over the bar`, apart && p.bad.length === 0 && L.max > 0, { L, bad: p.bad });
    }
    await P.ctx.close();
  }
  check('HT--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
