// The tablet images of 2.0 (Google Play: 7 inches 1200 x 1920, 10 inches 1600 x 2560; the review of 12-08 16:30), as those of 1.16
// (store/tools/shots.js of docs/store-1.16: a headline over the screen of the app, put together in Chromium) and in the look of the
// phone images of 2.0: one big line and one small line (and the QCalc Pro mark where a Pro feature is shown) in the top 20 % of the
// image, under them the screens of capture-tab.js (the screen whole, or two parts cut out of screens, one above the other).
// Usage: node compose-tab.js <raw dir of 7 inches> <raw dir of 10 inches> <out dir> [langs]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const RAW = { 7: path.resolve(process.argv[2]), 10: path.resolve(process.argv[3]) }, OUT = path.resolve(process.argv[4]);
const LANGS = (process.argv[5] || 'de,en,es,fr,id,it,ja,ko,pt-BR,zh-TW').split(',');
const TX = JSON.parse(fs.readFileSync(path.join(__dirname, 'texts-tab.json'), 'utf8'));
const FONT = { ja: '"Noto Sans CJK JP"', ko: '"Noto Sans CJK KR"', 'zh-TW': '"Noto Sans CJK TC"' };
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const DPR = 1.8;
// W, H: the image; band: the top 20 %; top: where the screens begin; side: the room at the left and the right of the lines;
// fs: the big line (the small one 0.55 of it); pad: the frame round a whole screen
const SZ = {
  7: { W: 1200, H: 1920, band: 384, top: 410, bottom: 1890, side: 60, fs: 84, pad: 14, r: 40, gap: 40 },
  10: { W: 1600, H: 2560, band: 512, top: 545, bottom: 2530, side: 80, fs: 112, pad: 18, r: 52, gap: 50 }
};
// [file, scenes, badge in the band]: one scene: the screen whole; two: the parts of boxes.json, one above the other (the second with
// the mark of QCalc Pro: the 3D graph)
const IMGS = [['1-history', ['history']], ['2-it', ['circuit']], ['3-cad', ['cad'], true], ['4-graphs', ['graph2d', 'graph3d']], ['5-languages', ['lang']]];
function html(lang, size, i) {
  const k = SZ[size], [file, scenes, badge] = IMGS[i], [h, s] = TX[lang][file];
  const ff = (FONT[lang] ? FONT[lang] + ', ' : '') + 'Inter, "Noto Sans CJK JP", sans-serif';
  const src = (sc) => 'file://' + path.join(RAW[size], lang, sc + '.png');
  let shots = '';
  if (scenes.length === 1) {
    const sw = Math.round((size === 7 ? 600 : 800) * DPR), sh = Math.round((size === 7 ? 800 : 1080) * DPR);
    // (a box of a whole screen: the screen kept down to there, a row cut by its bottom left out: the sheet of the language, 7 inches)
    const keep = JSON.parse(fs.readFileSync(path.join(RAW[size], lang, 'boxes.json'), 'utf8'))[scenes[0]], kh = keep ? Math.round(keep[3] * DPR) : sh;
    const fw = sw + 2 * k.pad;
    shots = `<div class="frame" style="left:${(k.W - fw) / 2}px;top:${k.top}px;padding:${k.pad}px;border-radius:${k.r + k.pad}px"><div style="width:${sw}px;height:${kh}px;overflow:hidden;border-radius:${k.r}px"><img src="${src(scenes[0])}" style="width:${sw}px;height:${sh}px"></div></div>`;
  } else {
    const boxes = scenes.map((sc) => JSON.parse(fs.readFileSync(path.join(RAW[size], lang, 'boxes.json'), 'utf8'))[sc]);
    const ws = boxes.map((b) => b[2] * DPR), hs = boxes.map((b) => b[3] * DPR);
    const room = k.bottom - k.top - k.gap, f = Math.min(1, room / (hs[0] + hs[1]), (k.W - 2 * k.side) / Math.max(...ws));
    let y = k.top + Math.round((room - f * (hs[0] + hs[1])) / 2);
    shots = scenes.map((sc, j) => {
      const [bx, by, bw, bh] = boxes[j], w = Math.round(bw * DPR * f), hh = Math.round(bh * DPR * f), x = Math.round((k.W - w) / 2), s2 = DPR * f;
      const card = `<div class="card" style="left:${x}px;top:${y}px;width:${w}px;height:${hh}px;border-radius:${Math.round(k.r * 0.7)}px"><img src="${src(sc)}" style="left:${-bx * s2}px;top:${-by * s2}px;width:${(size === 7 ? 600 : 800) * s2}px"></div>` +
        (j === 1 ? `<div class="badge on" style="left:${x + 24}px;top:${y - Math.round(k.fs * 0.3)}px">QCalc Pro</div>` : '');
      y += hh + k.gap;
      return card;
    }).join('');
  }
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><style>
  html, body { margin: 0; width: ${k.W}px; height: ${k.H}px; overflow: hidden; }
  body { background: linear-gradient(165deg, #1e3a8a 0%, #1d4ed8 45%, #3b82f6 100%); font-family: ${ff}; position: relative; }
  .band { position: absolute; left: 0; top: 0; width: ${k.W}px; height: ${k.band}px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${Math.round(k.fs * 0.2)}px; }
  .badge { font-family: Inter, sans-serif; font-size: ${Math.round(k.fs * 0.42)}px; font-weight: 800; color: #1f2937; background: #fbbf24; border-radius: 999px; padding: ${Math.round(k.fs * 0.07)}px ${Math.round(k.fs * 0.3)}px; }
  .badge.on { position: absolute; z-index: 3; box-shadow: 0 4px 12px rgba(0, 0, 0, .3); }
  .h { color: #fff; font-weight: 800; white-space: nowrap; letter-spacing: -0.5px; line-height: 1.15; }
  .s { color: rgba(255, 255, 255, .92); font-weight: 500; white-space: nowrap; line-height: 1.2; }
  .frame { position: absolute; background: #0b1220; box-shadow: 0 30px 70px rgba(0, 0, 0, .38); }
  .frame img { display: block; }
  .card { position: absolute; overflow: hidden; background: #fff; box-shadow: 0 24px 60px rgba(0, 0, 0, .35); }
  .card img { position: absolute; display: block; }
  </style></head><body>
  <div class="band">${badge ? '<div class="badge">QCalc Pro</div>' : ''}<div class="h" id="h">${esc(h)}</div><div class="s" id="s">${esc(s)}</div></div>
  ${shots}
  </body></html>`;
}
// the two lines as large as they fit (W − 2 × side): the big line down to 0.6 of its size, the small one too
const FIT = ([max, room]) => { const fit = (id, a, b) => { const e = document.getElementById(id); let f = a; e.style.fontSize = f + 'px'; while (e.getBoundingClientRect().width > room && f > b) { f -= 1; e.style.fontSize = f + 'px'; } return [f, Math.round(e.getBoundingClientRect().width)]; }; return { h: fit('h', max, Math.round(max * 0.6)), s: fit('s', Math.round(max * 0.55), Math.round(max * 0.55 * 0.6)) }; };
(async () => {
  const browser = await chromium.launch();
  const report = {};
  for (const size of (process.env.TAB_SIZES || '7,10').split(',').map(Number)) {
    const k = SZ[size];
    const page = await browser.newPage({ viewport: { width: k.W, height: k.H }, deviceScaleFactor: 1 });
    for (const lang of LANGS) {
      const dir = path.join(OUT, lang); fs.mkdirSync(path.join(OUT, 'html'), { recursive: true }); fs.mkdirSync(dir, { recursive: true });
      for (let i = 0; i < IMGS.length; i++) {
        const name = `tablet${size}-${IMGS[i][0]}`, f = path.join(OUT, 'html', lang + '-' + name + '.html');
        fs.writeFileSync(f, html(lang, size, i));
        await page.goto('file://' + f); await page.waitForLoadState('load'); await page.evaluate(() => document.fonts.ready); await new Promise((r) => setTimeout(r, 200));
        const fit = await page.evaluate(FIT, [k.fs, k.W - 2 * k.side]);
        const box = await page.evaluate(() => { const r = (e) => { const b = e.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top), Math.round(b.right), Math.round(b.bottom)]; }; const top = document.querySelector('.band').firstElementChild; return { text: [r(top)[1], r(document.getElementById('s'))[3]], h: r(document.getElementById('h')), s: r(document.getElementById('s')), shots: Array.from(document.querySelectorAll('.frame, .card')).map(r), imgs: Array.from(document.images).map((m) => m.complete && m.naturalWidth > 0) }; });
        const out = path.join(dir, name + '.png');
        await page.screenshot({ path: out });
        report[lang + ' ' + name] = Object.assign({ fit }, box);
        console.log(lang, name, JSON.stringify(report[lang + ' ' + name]));
      }
    }
    await page.close();
  }
  fs.writeFileSync(path.join(OUT, 'fit.json'), JSON.stringify(report, null, 1));
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
