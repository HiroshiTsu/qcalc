// QCalc 2.3.1 (fix/last-5-231, HW-1): a line of the history edited in its place has its answer hidden; when the history was measured then (the phone turned, the letters made
// larger), the hidden answer had no width, was kept on one line, and stayed so: after ✕ "≈ 1.606 938 044 258 99 × 10⁶⁰" went past the edge, its exponent out of sight, with
// nothing that says so (2.3.0 too; found by the random walk, seed 93012).
//   HW01 turned while a line is edited, then ✕: every answer within its place     HW02 the same, "never break": it scrolls, as before
//   HW03 the screen made narrower while a line is edited (two apps side by side)     HW-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-hiddenwide231.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open } = require('./lib-review210.js');
const BASE = ARGS.base(8877), C = counter();
const EXPRS = ['1+1', '62.1371192237334 mi * 2', '2^200', '[1.23456789; 2.3456789; 3.456789; 4.56789]*1.000001', '1+2'];
async function go(b, what, o) {
  const H = await open(b, BASE, C, { lang: 'ja', locale: 'ja-JP', w: 360, h: 780, store: { settings: Object.assign({ natural: true, auto_rates: false, numfmt: 'dot' }, o.settings) } }), p = H.page;
  const lines = () => p.evaluate(() => Array.from(document.querySelectorAll('#history > .h-item')).filter((x) => x._h).length);
  for (const [i, e] of EXPRS.entries()) {
    await p.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, e); await sleep(300);
    await p.evaluate(() => Array.from(document.querySelectorAll('#grid .key')).find((k) => k.textContent.trim() === '=').click());
    for (let n = 0; n < 80 && await lines() < i + 1; n++) await sleep(150);
    await sleep(500);
  }
  await p.evaluate(() => window.qalcPause()); await p.reload(); await p.waitForFunction(() => document.querySelectorAll('#history > .h-item').length > 3, null, { timeout: 60000 }); await sleep(1500);
  const out = [];
  for (const n of [2, 3, 4]) {
    await p.evaluate((n) => { const it = Array.from(document.querySelectorAll('#history > .h-item')).find((x) => x._h && x._h.n === n); it.scrollIntoView({ block: 'center' }); const e = it.querySelector('.h-expr'), q = e.getBoundingClientRect(), o = { bubbles: true, cancelable: true, pointerId: 1, isPrimary: true, clientX: q.left + 5, clientY: q.top + q.height / 2, detail: 1 }; e.dispatchEvent(new PointerEvent('pointerdown', o)); e.dispatchEvent(new PointerEvent('pointerup', o)); e.dispatchEvent(new MouseEvent('click', o)); }, n);
    await sleep(600);
    const on = await p.evaluate(() => !!document.querySelector('#history > .h-item.live'));
    await what(p); await sleep(700);
    await p.evaluate(() => { const x = Array.from(document.querySelectorAll('.hedit-cancel')).find((x) => x.offsetParent); if (x) x.click(); else window.qalcBack(); }); await sleep(700);
    if (o.after) { await o.after(p); await sleep(700); }
    out.push([n, on].concat(await p.evaluate((n) => { const it = Array.from(document.querySelectorAll('#history > .h-item')).find((x) => x._h && x._h.n === n), r = it.querySelector('.h-res'); return [it.classList.contains('live'), r.scrollWidth - r.clientWidth, r.clientWidth, Array.from(r.querySelectorAll('.mx')).some((m) => m.scrollWidth > m.clientWidth + 1)]; }, n)));
  }
  await H.ctx.close();
  return out;
}
(async () => {
  const b = await chromium.launch(), turn = async (p) => { await p.setViewportSize({ width: 780, height: 360 }); await sleep(700); await p.setViewportSize({ width: 360, height: 780 }); };
  const good = (r) => r.every(([, on, live, over, w, mx]) => on && !live && w > 0 && over <= 3 && !mx);
  let r = await go(b, turn, {}); C.check('HW01', 'turned and back while a line is edited, then ✕: every answer within its place', good(r), r);
  r = await go(b, turn, { settings: { wrap: 'none' } }); C.check('HW02', '"never break": the wide answers scroll, on one line', r.every((x) => x[1] && !x[2]) && r[0][3] > 5, r);
  r = await go(b, (p) => p.evaluate(() => { const D = document.documentElement; D.style.fontSize = ''; window.dispatchEvent(new Event('resize')); }).then(() => p.setViewportSize({ width: 330, height: 780 })), {}); C.check('HW03', 'the screen made narrower while a line is edited: every answer within its place', good(r), r);
  C.check('HW--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})().catch((e) => { console.log('FAIL the test ran', String(e && e.stack || e).slice(0, 900)); process.exit(1); });
