// The screens of fix/review8-graph for ui-review/review8-graph (QCalc実装2, 12-21): the note of a line of a graph that defines (WW-3, 2D
// and 3D) and the graph after the angle unit changed (WW-5), in Japanese and German at 360 × 740.
// Run: BASE=http://127.0.0.1:8877/ WHEN=before|after node tests/ui/shots-review8graph.js   (NODE_PATH with playwright)
const ARGS = require('../lib/testrun.cjs');
const NEXT_ANGLE = require('./next-angle.js');
const path = require('path');
const { chromium, sleep, counter, open } = require('./lib-review210.js');
const BASE = ARGS.base(8877), WHEN = process.env.WHEN || 'after';
const OUT = path.join(__dirname, '..', '..', 'ui-review', 'review8-graph');
const C = counter();
const back = (page) => page.evaluate(async () => { const wait = (ms) => new Promise((r) => setTimeout(r, ms)); for (let i = 0; i < 8 && document.querySelector('.panel.open'); i++) { window.qalcBack(); await wait(300); } });
const graph = async (page) => { await back(page); await page.evaluate(() => window.qalcOpen ? null : null); await page.evaluate(() => Array.from(document.querySelectorAll('#drawer button')).find((x) => x.querySelector('[data-i="graph"]') || /Graph|グラフ|Graph/.test(x.textContent)).click()); await sleep(9000); };
async function draw(page, box, ms) {
  await page.evaluate((box) => {
    const p = Array.from(document.querySelectorAll('.panel.open')).pop();
    const f = Array.from(p.querySelectorAll('.plot-mode')).find((x) => x.offsetParent) || p;
    const ta = f.querySelector('textarea'); ta.value = box; ta.dispatchEvent(new InputEvent('input', { bubbles: true }));
    Array.from(f.querySelectorAll('button.btn.primary')).filter((b) => b.offsetParent)[0].click();
  }, box);
  await sleep(ms || 10000);
}
const shot = (page, name) => page.screenshot({ path: path.join(OUT, name + '-' + WHEN + '.png') });
// the legend (and under it the note, when there is one) in the middle of the screen
const toLegend = async (page) => { await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const l = Array.from(p.querySelectorAll('.legend')).find((x) => x.offsetParent); if (l) l.scrollIntoView({ block: 'center' }); }); await sleep(500); };
(async () => {
  require('fs').mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  try {
    for (const [lang, numfmt] of [['ja', 'dot'], ['de', 'comma']]) {
      const H = await open(browser, BASE, C, { lang, numfmt, locale: lang === 'ja' ? 'ja-JP' : 'de-DE', w: 360, h: 740, store: { 'plot.exprs': 'x^2', 'plot.mode': '2d' } });
      await graph(H.page);
      await draw(H.page, 'zv := x^2\ny = x^2');
      await toLegend(H.page);
      await shot(H.page, 'ww3-2d-' + lang);
      await H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); Array.from(p.querySelectorAll('.seg button')).find((b) => /^3D/.test(b.textContent.trim())).click(); });
      await sleep(6000);
      await draw(H.page, 'zw := x + y\nsin(x) cos(y)', 16000);
      await toLegend(H.page);
      await shot(H.page, 'ww3-3d-' + lang);
      await H.ctx.close();
      // WW-5: sin(x) in radians, the angle to degrees, the graph again and Zeros and extrema
      const G = await open(browser, BASE, C, { lang, numfmt, locale: lang === 'ja' ? 'ja-JP' : 'de-DE', w: 360, h: 740, store: { 'plot.exprs': 'sin(x)', 'plot.mode': '2d', 'plot.min': '-10', 'plot.max': '10' } });
      await graph(G.page);
      await back(G.page);
      await G.page.evaluate(NEXT_ANGLE); await sleep(800);
      await graph(G.page);
      await G.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); p.querySelector('.area-toggle').click(); });
      await sleep(600);
      await G.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); p.querySelector('.calc-btns button:nth-child(3)').click(); });
      await sleep(40000);
      await G.page.evaluate(() => { const c = Array.from(document.querySelectorAll('.panel.open')).pop().querySelector('canvas'); if (c) c.scrollIntoView({ block: 'start' }); });
      await sleep(500);
      await shot(G.page, 'ww5-zeros-' + lang);
      await G.ctx.close();
    }
  } finally {
    await browser.close();
    if (C.errors.length) console.log('page errors:', C.errors.slice(0, 5));
    console.log('shots', WHEN, 'in', OUT);
  }
})();
