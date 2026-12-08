// The feature graphic of 2.0 (Google Play, 1024 x 500, 24-bit PNG without alpha; the review of 12-08 15:22): one big line and one small
// line over three parts of the real screens of the app of 2.0.0 (capture-fg.js): the history as a spreadsheet in the middle, the logic
// circuit of IT on the left and the CAD plate measured on the right (QCalc Pro). No device frame (Google: no device imagery), the
// important part in the middle, nothing small at the edges. Usage: node compose-fg.js <raw dir> <out dir> [langs]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const RAW = path.resolve(process.argv[2]), OUT = path.resolve(process.argv[3]);
const LANGS = (process.argv[4] || 'de,en,es,fr,id,it,ja,ko,pt-BR,zh-TW').split(',');
const TX = JSON.parse(fs.readFileSync(path.join(__dirname, 'texts-fg.json'), 'utf8'));
const FONT = { ja: '"Noto Sans CJK JP"', ko: '"Noto Sans CJK KR"', 'zh-TW': '"Noto Sans CJK TC"' };
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
// the parts of the screens (pixels of the 3x captures, 1080 wide): [x, y, w, h], from where the page laid them out in each language
// (boxes.json of capture-fg.js, made into crops.json by trim-crops.py): the five lines of the history; the circuit and the line under
// it; the plate in the drawing of CAD
function crops(lang) { return JSON.parse(fs.readFileSync(path.join(RAW, lang, 'crops.json'), 'utf8')); } // (trim-crops.py)
const MIDW = 400, SIDEW = 240, SIDEX = 72; // (the middle part 400 px wide; the side parts 240 px, 72 px from the edges: they go 12 px under the middle one)
const W = 1024, H = 500, TEXTW = 860; // (the text within the middle 860 px)
function part(lang, k, w, cls, extra) {
  const [x, y, cw, ch] = crops(lang)[k], s = w / cw, h = Math.round(ch * s);
  return `<div class="card ${cls}" style="width:${w}px;height:${h}px"><img src="file://${path.join(RAW, lang, k + '.png')}" style="left:${-x * s}px;top:${-y * s}px;width:${1080 * s}px">${extra || ''}</div>`;
}
function html(lang) {
  const [h, s] = TX[lang];
  const ff = (FONT[lang] ? FONT[lang] + ', ' : '') + 'Inter, "Noto Sans CJK JP", sans-serif';
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><style>
  html, body { margin: 0; width: ${W}px; height: ${H}px; overflow: hidden; }
  body { position: relative; font-family: ${ff}; background: radial-gradient(130% 160% at 50% 0%, #2f5be8 0%, #1d4ed8 38%, #1e3a8a 100%); }
  .ring { position: absolute; border-radius: 50%; border: 70px solid rgba(255, 255, 255, .05); box-sizing: border-box; }
  .text { position: absolute; left: ${(W - TEXTW) / 2}px; width: ${TEXTW}px; top: 34px; text-align: center; }
  .h { color: #fff; font-weight: 800; white-space: nowrap; letter-spacing: -0.5px; line-height: 1.15; display: inline-block; }
  .s { color: rgba(255, 255, 255, .93); font-weight: 600; white-space: nowrap; line-height: 1.2; margin-top: 10px; display: inline-block; }
  .card { position: absolute; overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 16px 40px rgba(3, 10, 50, .45), 0 0 0 1px rgba(255, 255, 255, .25); }
  .card img { position: absolute; display: block; }
  .mid { left: ${(W - MIDW) / 2}px; top: 176px; z-index: 3; border-radius: 18px; }
  .side { z-index: 2; }
  .l { left: ${SIDEX}px; top: 252px; } .r { left: ${W - SIDEX - SIDEW}px; top: 236px; }
  /* the mark of QCalc Pro on the top edge of the CAD part (CAD is QCalc Pro) */
  .badge { position: absolute; z-index: 4; right: ${SIDEX + 14}px; top: 220px; font-family: Inter, sans-serif; font-size: 17px; font-weight: 800; color: #1f2937; background: #fbbf24; border-radius: 14px; padding: 4px 12px; box-shadow: 0 2px 6px rgba(0, 0, 0, .25); }
  </style></head><body>
  <div class="ring" style="left:-160px;top:250px;width:520px;height:520px"></div>
  <div class="ring" style="right:-180px;top:-260px;width:600px;height:600px"></div>
  <div class="text"><div class="h" id="h">${esc(h)}</div><br><div class="s" id="s">${esc(s)}</div></div>
  ${part(lang, 'circuit', SIDEW, 'side l')}
  ${part(lang, 'cad', SIDEW, 'side r')}
  <div class="badge">QCalc Pro</div>
  ${part(lang, 'hist', MIDW, 'mid')}
  </body></html>`;
}
// the two lines as large as they fit in the middle (the big line from 50 px down to 34, the small one from 27 down to 20)
const FIT = (TEXTW) => { const fit = (id, max, min) => { const e = document.getElementById(id); let f = max; e.style.fontSize = f + 'px'; while (e.getBoundingClientRect().width > TEXTW && f > min) { f -= 1; e.style.fontSize = f + 'px'; } return [f, Math.round(e.getBoundingClientRect().width)]; }; return { h: fit('h', 50, 34), s: fit('s', 27, 20) }; };
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  fs.mkdirSync(path.join(OUT, 'html'), { recursive: true });
  const report = {};
  for (const lang of LANGS) {
    const f = path.join(OUT, 'html', lang + '.html');
    fs.writeFileSync(f, html(lang));
    await page.goto('file://' + f); await page.waitForLoadState('load'); await page.evaluate(() => document.fonts.ready); await new Promise((r) => setTimeout(r, 200));
    const fit = await page.evaluate(FIT, TEXTW);
    const box = await page.evaluate(() => { const r = (id) => { const b = document.getElementById(id).getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top), Math.round(b.right), Math.round(b.bottom)]; }; const m = document.querySelector('.mid').getBoundingClientRect(); return { h: r('h'), s: r('s'), mid: [Math.round(m.left), Math.round(m.top), Math.round(m.right), Math.round(m.bottom)] }; });
    const out = path.join(OUT, 'feature-graphic-2.0-' + lang + '.png');
    await page.screenshot({ path: out, omitBackground: false });
    report[lang] = Object.assign({ fit }, box);
    console.log(lang, JSON.stringify(report[lang]));
  }
  fs.writeFileSync(path.join(OUT, 'fit.json'), JSON.stringify(report, null, 1));
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
