// (1.19.0, the owner's request of 12-02 21:33 ④) the phone picture of the themes for the Google Play listing: the calculator in the theme
// B Black & Gold (the build of 1.19.0 on the test server), under the headline "Luxury themes (QCalc Pro)" of each set
// (captions.json: "theme"), the same size and the same headline as the other phone pictures (1080 × 1920; shots.js: a large headline,
// a smaller line under it, the app at 393 × 873 CSS px drawn 720 × 1600). The background of the picture is that of the theme (black and
// gold) instead of the blue of the dark pictures. No "free", "No. 1" or "new" on it.
//   store/screenshots-1.19/<set>/phone-theme-black.png
// The calculator shows the history of the first phone picture (mainExamples: what people type, with an example of the region), 1/3 + 1/4
// in the field, and the small letters above the keys of the theme (a/b, y z t, Learn).
// Usage: node store/tools/shots-theme.js <base url of the test server of 1.19.0> [sets: ja,en,…]
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const Q = require('./qcalc-page.js');
const { sleep } = Q;

const BASE = process.argv[2] || 'http://127.0.0.1:8790/';
const SETS = (process.argv[3] || Object.keys(Q.SETS).join(',')).split(',');
const STORE = path.join(__dirname, '..');
const CAP = JSON.parse(fs.readFileSync(path.join(__dirname, 'captions.json'), 'utf8'));
const cap = (set, key) => (CAP[set] || CAP[Q.SETS[set].lang])[key];
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const font = (set) => {
  const l = Q.SETS[set].lang;
  const cjk = l === 'ko' ? 'Noto Sans CJK KR' : l === 'zh-TW' ? 'Noto Sans CJK TC' : 'Noto Sans CJK JP';
  return `"Inter", "${cjk}", sans-serif`;
};
// the frame of shots.js (frameHtml) with the colors of the theme: the background of its body, the headline in its ivory, the line under it
// in its gold
function frameHtml(set, k) {
  const F = font(set);
  const lines = k.lines.map((l, i) => `<div class="${i ? 'l s' : 'l'}">${esc(l)}</div>`).join('');
  return `<!doctype html><html lang="${Q.SETS[set].lang}"><head><meta charset="utf-8"><style>
    html,body{margin:0;padding:0}
    body{width:${k.W}px;height:${k.H}px;overflow:hidden;background:radial-gradient(120% 80% at 50% 0%, #34302a 0%, #1c1d21 42%, #0d0e10 100%);font-family:${F};color:#f2efe7;position:relative}
    .head{position:absolute;left:${k.hx}px;top:${k.hy}px;width:${k.hw}px;text-align:center}
    .l{font-size:${k.fs}px;font-weight:800;line-height:1.2;letter-spacing:-0.01em;white-space:nowrap}
    .l.s{font-size:${Math.round(k.fs * 0.58)}px;font-weight:600;margin-top:${Math.round(k.fs * 0.22)}px;color:#e2c27e}
    .shot{position:absolute;overflow:hidden;box-shadow:0 18px 50px rgba(0,0,0,.6);outline:2px solid rgba(226,194,126,.35)}
    .shot img{display:block;width:100%;height:100%;object-fit:cover;object-position:top}
  </style></head><body>${k.imgs.map((m) => `<div class="shot" style="left:${m.x}px;top:${m.y}px;width:${m.w}px;height:${m.h}px;border-radius:${m.r}px"><img src="${m.src}"></div>`).join('')}<div class="head">${lines}</div>
  <script>
    for (const l of document.querySelectorAll('.l')) { let f = l.classList.contains('s') ? ${Math.round(k.fs * 0.58)} : ${k.fs}; while (l.scrollWidth > ${k.hw} && f > 16) { f -= 2; l.style.fontSize = f + 'px'; } }
  </script></body></html>`;
}
// ((12-03, the reviewer) no line of the history cut at the top edge of the display. The history is scrolled to its end, so the
// first line in sight can only be moved out of sight by not drawing it: each entry whose top is above the top of the history
// is made invisible (visibility, so that nothing moves); the space above the first whole entry stays empty, as in a history
// that has only those entries. FIT=b (used): the row of the next steps under the last answer (Details, Convert to other units…)
// left out too (display), so that the entry above it (#3, the integral) is whole and only 34 px stay empty; FIT=a keeps that
// row, and then only #4 is in sight under 68 px of empty display.)
async function fitHistory(page, mode) {
  return page.evaluate((mode) => {
    const h = document.getElementById('history');
    if (mode === 'b') for (const x of h.querySelectorAll(':scope > .h-steps')) x.style.display = 'none';
    h.scrollTop = h.scrollHeight;
    const top = h.getBoundingClientRect().top + parseFloat(getComputedStyle(h).paddingTop) - 0.5;
    let hidden = 0, first = null;
    for (const c of h.children) {
      const r = c.getBoundingClientRect();
      if (r.height && r.top < top) { c.style.visibility = 'hidden'; hidden++; } else if (r.height && first === null) first = Math.round(r.top - top);
    }
    return { hidden, empty: first };
  }, mode);
}
(async () => {
  const browser = await chromium.launch();
  for (const set of SETS) {
    // the app as on a phone of 393 × 873 CSS px (20:9), drawn at 720 × 1600
    const { ctx, page } = await Q.start(browser, BASE, set, { viewport: { width: 393, height: 873 }, dpr: 1600 / 873, dark: true, settings: { skin: 'black' } });
    // (what is new in 1.19 and the card of the themes counted as seen: a page opened again with them)
    await page.evaluate(() => { localStorage.setItem('qalc.news', JSON.stringify('1.19')); localStorage.setItem('qalc.skintip', JSON.stringify('2026-12-02')); });
    await page.reload(); await Q.ready(page);
    for (const x of Q.mainExamples(set)) { await Q.type(page, x); await Q.eq(page); }
    await Q.type(page, '1/3 + 1/4'); await sleep(800);
    const fit = await fitHistory(page, process.env.FIT || 'b');
    const st = await page.evaluate(() => ({ skin: document.documentElement.dataset.skin || '', hints: Array.from(document.querySelectorAll('.khint')).filter((h) => h.getClientRects().length && getComputedStyle(h).display !== 'none').length }));
    const buf = await page.screenshot({ type: 'png' });
    await ctx.close();
    if (st.skin !== 'black' || st.hints < 5) { console.log(set, 'NOT THE THEME', JSON.stringify(st)); process.exitCode = 1; continue; }
    const k = { W: 1080, H: 1920, hx: 60, hy: 48, hw: 960, fs: 66, lines: cap(set, 'theme'), imgs: [{ src: 'data:image/png;base64,' + buf.toString('base64'), x: 180, y: 290, w: 720, h: 1600, r: 48 }] };
    const c = await browser.newContext({ viewport: { width: k.W, height: k.H }, deviceScaleFactor: 1 });
    const p = await c.newPage();
    await p.setContent(frameHtml(set, k));
    await p.evaluate(() => document.fonts.ready);
    await sleep(300);
    const out = path.join(STORE, 'screenshots-1.19', set, 'phone-theme-black.png');
    fs.mkdirSync(path.dirname(out), { recursive: true });
    await p.screenshot({ path: out, type: 'png' });
    await c.close();
    console.log(path.relative(STORE, out), st.hints + ' small letters', 'history: ' + fit.hidden + ' entries not drawn, ' + fit.empty + ' px empty above');
  }
  await browser.close();
})();
