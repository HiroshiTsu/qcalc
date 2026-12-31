// QCalc (next version, the owner's choice of 12-04 15:10, plan A): a thin shadow along the top edge of the history while it is scrolled
// down, none at its top (style.css .history.scrolled::before, app.js markHistScrolled)
//   SH01 when it is there: at the top of the history none; scrolled by 1 px there; back at the top none again; after an answer (the history
//        at its newest line) there; a short history that fits, and the empty history: none
//   SH02 where it is drawn (360 × 780, light): the screenshot with the shadow and the same without it differ only in the top 8 px of the
//        history, darker at the top and less below, over the whole width of the history; the bar and the lines below are the same
//   SH03 its color in each look: the standard look light and dark, and the six themes (Black & Gold, Silver, Navy, Rose, Retro, Carbon):
//        seen (the top pixel row darker by 5 or more of 255) and thin (not darker than 45 of 255, gone 8 px down)
//   SH04 the sizes: 360 × 640, 360 × 780, 411 × 891, sideways 780 × 360 (the bar over the history only), a tablet with two columns
//        (1024 × 768: the shadow in the history's column only, nothing over the keys) and the phone's text at 200 % (360 × 780): there
//        when scrolled, inside the history, no scroll sideways
//   SH05 light work: scrolling on while the history stays scrolled down sets nothing (no change of the class); leaving the top and coming
//        back changes it twice
//   SH--  no page errors
// Usage: node tests/ui/test-histshade.js <url of the page> [ja|en]   (Playwright; the page from the dev server of the tests)
const ARGS = require('../lib/testrun.cjs');
const { chromium } = require('playwright');
const BASE = ARGS.base(8787), LANG = ARGS.lang('ja');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let passed = 0, failed = 0;
const errors = [];
function check(id, name, ok, detail) { if (ok) passed++; else failed++; console.log((ok ? 'PASS ' : 'FAIL ') + id + '  ' + name + (detail !== undefined ? '  | ' + JSON.stringify(detail).slice(0, 700) : '')); }
const lines = (n) => Array.from({ length: n }, (_, i) => ({ expr: (i + 1) + ' + 1', result: String(i + 2), base: 10, n: i + 1, t: 1764300000000 + i * 60000 }));
async function open(browser, o) {
  o = o || {};
  const ctx = await browser.newContext({ viewport: { width: o.w || 360, height: o.h || 780 }, hasTouch: true, isMobile: !o.tablet, locale: LANG === 'ja' ? 'ja-JP' : 'en-US' });
  await ctx.addInitScript((a) => {
    try {
      if (sessionStorage.getItem('sh')) return; sessionStorage.setItem('sh', '1'); localStorage.clear();
      localStorage.setItem('qalc.lang', JSON.stringify(a.lang)); localStorage.setItem('qalc.news', '"9.99"'); localStorage.setItem('qalc.defaults115', 'true'); localStorage.setItem('qalc.moved112', 'true'); localStorage.setItem('qalc.try3d', '"2026-11-01"');
      localStorage.setItem('qalc.skintip', '"2026-12-01"'); localStorage.setItem('qalc.backuptip', '"2026-12-01"');
      localStorage.setItem('qalc.settings', JSON.stringify({ skin: a.skin || 'standard', appearance: a.dark ? 'dark' : 'light', natural: false }));
      if (a.n) { localStorage.setItem('qalc.history', JSON.stringify(a.hist)); localStorage.setItem('qalc.histno', String(a.n)); }
      if (a.fs) localStorage.setItem('qalc.dev.fontscale', String(a.fs));
    } catch (e) { }
  }, { lang: LANG, skin: o.skin, dark: o.dark, n: o.n === undefined ? 14 : o.n, hist: lines(o.n === undefined ? 14 : o.n), fs: o.fs });
  const page = await ctx.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(BASE + '?pro=all');
  await page.waitForFunction(() => /\d+\.\d+/.test((document.getElementById('drawer-sub') || {}).textContent || ''), null, { timeout: 120000 }); await sleep(1000);
  // (the card of what is new of whatever version this is: closed, so that the history holds only its lines)
  if (await page.evaluate(() => { const x = document.querySelector('#history .news-card .news-x'); if (x) x.click(); return !!x; })) await sleep(500);
  return { ctx, page };
}
const state = (page) => page.evaluate(async () => {
  await new Promise((r) => setTimeout(r, 260)); // (the fade of .15 s)
  const h = document.getElementById('history');
  return { top: Math.round(h.scrollTop), max: h.scrollHeight - h.clientHeight, on: h.classList.contains('scrolled'), op: getComputedStyle(h, '::before').opacity, wide: h.scrollWidth > h.clientWidth + 1 };
});
const scrollTo = (page, t) => page.evaluate((t) => { const h = document.getElementById('history'); h.scrollTop = t === 'end' ? h.scrollHeight : t; }, t);
// the pixels of a part of the page (luminance 0..255 per pixel), read in the page from a screenshot
async function lum(page, clip) {
  const png = await page.screenshot({ clip });
  return page.evaluate(async ([b64, w, h]) => {
    const bmp = await createImageBitmap(await (await fetch('data:image/png;base64,' + b64)).blob());
    const c = new OffscreenCanvas(bmp.width, bmp.height), g = c.getContext('2d');
    g.drawImage(bmp, 0, 0);
    const d = g.getImageData(0, 0, bmp.width, bmp.height).data, out = [];
    for (let y = 0; y < bmp.height; y++) { const row = []; for (let x = 0; x < bmp.width; x++) { const i = (y * bmp.width + x) * 4; row.push(0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]); } out.push(row); }
    return out;
  }, [png.toString('base64'), clip.width, clip.height]);
}
// the shadow alone: the same part of the page with and without it (the class taken off for a moment), darker = without − with. Measured
// on the columns of the background only (nothing written in the top 12 px of the history: text darkens by more in a dark look);
// when a line's text or its rule lies there, the history is moved by 3 px and measured again
async function shade(page) {
  const g = await page.evaluate(() => { const h = document.getElementById('history').getBoundingClientRect(), b = document.querySelector('.bar').getBoundingClientRect(); return { x: Math.ceil(h.left), w: Math.floor(h.width), top: Math.round(h.top), barTop: Math.round(b.top) }; });
  const clip = { x: g.x, y: g.top - 6, width: g.w, height: 30 };
  // (the history settled first: older lines drawn a moment later, matrices fitted, the history kept at its newest line)
  await page.evaluate(async () => {
    const h = document.getElementById('history');
    let last = '', same = 0;
    for (let i = 0; i < 60 && same < 5; i++) { await new Promise((r) => setTimeout(r, 100)); const now = h.scrollHeight + ':' + h.scrollTop; same = now === last ? same + 1 : 0; last = now; }
  });
  let best = null;
  for (let k = 0; k < 16; k++) {
    // (a move of the history: its scroll event comes a moment later and sets the class again; so the pictures wait for it, and a pair
    // in which the history moved is not used)
    if (k) { await page.evaluate(() => { const h = document.getElementById('history'); h.scrollTop = Math.max(1, h.scrollTop - 3); }); await sleep(350); }
    const t0 = await page.evaluate(() => document.getElementById('history').scrollTop);
    const withIt = await lum(page, clip);
    await page.evaluate(() => document.getElementById('history').classList.remove('scrolled')); await sleep(260);
    const without = await lum(page, clip);
    await page.evaluate(() => document.getElementById('history').classList.add('scrolled')); await sleep(260);
    if ((await page.evaluate(() => document.getElementById('history').scrollTop)) !== t0) continue;
    // (the background's own columns: those whose top 12 px of the history, without the shadow, are as most columns are; a theme's display
    // has a shallow shadow of its own at the top, the same in every such column)
    const prof = (x) => without.slice(6, 18).map((r) => Math.round(r[x])).join(',');
    const count = {};
    for (let x = 16; x < g.w - 16; x++) count[prof(x)] = (count[prof(x)] || 0) + 1;
    const mode = Object.keys(count).sort((p, q) => count[q] - count[p])[0];
    const cols = [];
    for (let x = 0; x < g.w; x++) if (prof(x) === mode) cols.push(x);
    const rows = withIt.map((row, y) => row.map((v, x) => without[y][x] - v));
    const mean = (r, xs) => xs.reduce((a, x) => a + r[x], 0) / Math.max(1, xs.length);
    const inner = cols.filter((x) => x >= 16 && x < g.w - 16);
    const res = {
      g, cols: inner.length,
      above: Math.max(...rows.slice(0, 6).map((r) => Math.max(...r.map(Math.abs)))),
      top: mean(rows[6], inner), top4: mean(rows[10], inner), below: Math.max(...rows.slice(15).map((r) => Math.max(...r.map(Math.abs)))),
      left: mean(rows[6], inner.slice(0, 8)), right: mean(rows[6], inner.slice(-8))
    };
    // (a pair is used only when it is the same outside the top band of the history: then nothing moved between the two pictures; a
    // shadow drawn outside that band would leave no pair to use, and the checks fail)
    if (res.above > 1 || res.below > 1) continue;
    if (!best || res.cols > best.cols) best = res;
    if (inner.length >= Math.min(40, g.w / 4)) break;
  }
  return best || { g, cols: 0, above: 99, top: 0, top4: 0, below: 99, left: 0, right: 0 };
}
(async () => {
  const browser = await chromium.launch();
  // SH01 + SH05
  let P = await open(browser, {});
  const s0 = await state(P.page);
  await scrollTo(P.page, 0); const s1 = await state(P.page);
  await scrollTo(P.page, 1); const s2 = await state(P.page);
  await scrollTo(P.page, 0); const s3 = await state(P.page);
  // SH05: changes of the class while scrolling
  const changes = await P.page.evaluate(async () => {
    const h = document.getElementById('history');
    let n = 0;
    const mo = new MutationObserver((m) => { n += m.length; });
    mo.observe(h, { attributes: true, attributeFilter: ['class'] });
    const frame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    h.scrollTop = 40; await frame();
    const leave = n;
    for (let t = 41; t <= 260; t += 3) { h.scrollTop = t; await frame(); }
    const along = n - leave;
    h.scrollTop = 0; await frame();
    mo.disconnect();
    return { leave, along, all: n };
  });
  await P.page.evaluate((t) => { const x = document.getElementById('expr'); x.value = t; x.dispatchEvent(new Event('input')); }, '6 * 7'); await sleep(300);
  await P.page.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => (k.firstChild ? k.firstChild.textContent : '').trim() === '=').click()); await sleep(1400);
  const s4 = await state(P.page);
  // SH02 at 360 × 780, light, at the newest line
  const d2 = await shade(P.page);
  await P.ctx.close();
  P = await open(browser, { n: 2 }); const s5 = await state(P.page); await P.ctx.close();
  P = await open(browser, { n: 0 }); const s6 = await state(P.page); await P.ctx.close();
  check('SH01', 'none at the top, there scrolled by 1 px, none back at the top, there after an answer; none with a short or an empty history',
    s0.on && s0.op === '1' && !s1.on && s1.op === '0' && s2.on && s2.op === '1' && !s3.on && s3.op === '0' && s4.on && s4.top > 0 && s5.max <= 0 && !s5.on && s5.op === '0' && !s6.on && s6.op === '0', { s0, s1, s2, s3, s4, s5, s6 });
  check('SH02', 'only the top 8 px of the history darker (at the top more than 4 px down), over its whole width; the bar and the lines below the same',
    d2.above <= 1 && d2.below <= 1 && d2.top >= 5 && d2.top4 < d2.top && d2.left >= 5 && d2.right >= 5, d2);
  // SH03 the looks
  const looks = [['standard', false], ['standard', true], ['black'], ['silver'], ['navy'], ['rose'], ['retro'], ['carbon']];
  const r3 = [];
  for (const [skin, dark] of looks) {
    P = await open(browser, { skin, dark });
    const s = await state(P.page);
    const d = await shade(P.page);
    r3.push({ look: skin + (dark ? ' dark' : ''), on: s.on, top: Math.round(d.top * 10) / 10, top4: Math.round(d.top4 * 10) / 10, below: Math.round(d.below * 10) / 10, above: Math.round(d.above * 10) / 10, ok: s.on && d.top >= 5 && d.top <= 45 && d.top4 < d.top && d.below <= 1 && d.above <= 1 });
    await P.ctx.close();
  }
  check('SH03', 'the standard look light and dark and the six themes: seen (5 or more of 255 at the top) and thin (45 at most, gone 8 px down)', r3.every((r) => r.ok), r3);
  // SH04 the sizes
  const sizes = [[360, 640], [360, 780], [411, 891], [780, 360], [1024, 768, { tablet: true }], [360, 780, { fs: 2 }]];
  const r4 = [];
  for (const [w, h, more] of sizes) {
    P = await open(browser, Object.assign({ w, h, n: 30 }, more || {}));
    await scrollTo(P.page, 'end');
    const s = await state(P.page);
    const d = await shade(P.page);
    const keys = await P.page.evaluate(() => { const k = document.querySelector('.keypad'), hi = document.getElementById('history'); if (!k) return null; const a = k.getBoundingClientRect(), b = hi.getBoundingClientRect(); return { side: a.left >= b.right - 1, kl: Math.round(a.left), hr: Math.round(b.right) }; });
    r4.push({ size: w + 'x' + h + (more ? JSON.stringify(more) : ''), on: s.on, wide: s.wide, top: Math.round(d.top * 10) / 10, below: Math.round(d.below * 10) / 10, above: Math.round(d.above * 10) / 10, width: d.g.w, keys, ok: s.on && !s.wide && d.top >= 5 && d.below <= 1 && d.above <= 1 });
    await P.ctx.close();
  }
  const tab = r4.find((r) => /1024/.test(r.size));
  check('SH04', 'the sizes (360×640, 360×780, 411×891, sideways, a tablet with two columns, text 200 %): there when scrolled, inside the history, no scroll sideways; on the tablet beside the keys, not over them',
    r4.every((r) => r.ok) && !!tab && !!tab.keys && tab.keys.side, r4);
  check('SH05', 'scrolling on while scrolled down changes nothing; leaving the top and coming back: 2 changes', changes.leave === 1 && changes.along === 0 && changes.all === 2, changes);
  check('SH--', 'no page errors', errors.length === 0, errors.slice(0, 5));
  await browser.close();
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
