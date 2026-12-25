// The first four phone pictures of the store (D-178): work, school and everyday use, each with a screen of 2.3.0 itself. en and ja.
// No price, rank, "free" or other app's name; the headline band is 20 % at most. The answers are kept in answers.json.
// Usage (from tests/ui/<a folder>): node make.cjs <url of the test server>
const fs = require('node:fs'), path = require('node:path'); const { chromium } = require('playwright'); const lib = require('../lib-review210.js');
const BASE = process.argv[2] || 'http://127.0.0.1:9062/', OUT = __dirname, C = lib.counter('ST'), sleep = lib.sleep, all = {};
const T = {
  en: { lines: ['1280 + 10%', '#1 × 12', '6 ft to cm', 'sin(30)'], school: ['sin(30)', '√8 + √18', '1/3 + 1/4'], easy: ['50 + 20%', '60 / 4', '12 × (3 + 4)'],
    h: [['Work, school, everyday use', 'Exact fractions, numbered history, works offline'], ['For work', 'How many to sell before you make a profit?'], ['For school', 'Exact answers in degrees: sin 30° = 1/2, 5√2, 7/12'], ['For everyday use', 'Simple: 20 big keys, one tap away']] },
  ja: { lines: ['1280 + 10%', '#1 × 12', '30 坪 to m²', 'sin(30)'], school: ['sin(30)', '√8 + √18', '1/3 + 1/4'], easy: ['1980 + 10%', '2178 / 3', '12 × (3 + 4)'],
    h: [['仕事・学校・毎日の計算に', '分数のまま正確。履歴は番号で使い回せます'], ['仕事に', '何個売れたら黒字になるかを、グラフで'], ['学校に', '度のまま正確に：sin 30° = 1/2、5√2、7/12'], ['毎日の計算に', '「かんたん」は、大きなキーが 20 個']] },
};
(async () => {
  const b = await chromium.launch(), img = (f) => 'data:image/png;base64,' + fs.readFileSync(f).toString('base64');
  for (const L of ['en', 'ja']) {
    const S = async (store) => lib.open(b, BASE, C, { w: 393, h: 876, lang: L, numfmt: 'dot', scale: 2, store: Object.assign({ settings: { angle: 'deg', numfmt: 'dot', auto_rates: false } }, store || {}) });
    const shot = async (H, k) => { await sleep(700); await H.page.screenshot({ path: path.join(OUT, `raw-${k}-${L}.png`) }); };
    const calc = async (H, l) => { for (const e of l) await H.calc(e); await H.page.evaluate(() => { document.activeElement && document.activeElement.blur(); }); return H.page.evaluate(() => Array.from(document.querySelectorAll('#history > .h-item')).filter((x) => x.offsetHeight).map((x) => x.innerText.replace(/\s+/g, ' ').trim()).concat(document.querySelector('.entry').innerText.replace(/\s+/g, ' ').trim())); };
    let H = await S(); all[L + ' 1'] = await calc(H, T[L].lines); await shot(H, 1); await H.page.context().close();
    H = await S(); await H.page.evaluate(() => document.querySelector('#drawer button[data-menu="plot"]').click()); await sleep(1500);
    await H.page.evaluate(() => { const P = Array.from(document.querySelectorAll('.panel.open')).pop(), g = Array.from(P.querySelectorAll('.graph-cards')).filter((x) => x.offsetParent)[0]; g.querySelectorAll('.samples')[0].children[1].click(); }); await sleep(5000);
    all[L + ' 2'] = await H.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .lesson-info, .panel.open .lesson-note')).filter((x) => x.offsetParent).map((x) => x.textContent.trim())); await shot(H, 2); await H.page.context().close();
    H = await S(); all[L + ' 3'] = await calc(H, T[L].school); await shot(H, 3); await H.page.context().close();
    H = await S(); await H.page.evaluate(() => document.getElementById('mode-btn').click()); await sleep(900);
    await H.page.evaluate(() => { const x = Array.from(document.querySelectorAll('#sheet button, #sheet [role=radio], #sheet [role=option]')).find((q) => /^(Simple|かんたん)/.test(q.textContent.trim())); if (!x) throw new Error('no Simple: ' + document.querySelector('#sheet').innerText.slice(0, 200)); x.click(); }); await sleep(1200);
    all[L + ' 4'] = await calc(H, T[L].easy); await shot(H, 4); await H.page.context().close();
    for (let k = 1; k <= 4; k++) {
      const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }), [a, s] = T[L].h[k - 1];
      await p.setContent(`<html><body style="margin:0;width:1080px;height:1920px;overflow:hidden;position:relative;background:linear-gradient(160deg,#3d6cf2 0%,#1f3cc4 55%,#16248a 100%);font-family:Inter,'Noto Sans CJK JP',sans-serif">
        <div style="position:absolute;left:0;right:0;top:0;height:330px;display:flex;flex-direction:column;justify-content:center;align-items:center;color:#fff;text-align:center;padding:0 50px;box-sizing:border-box"><div style="font-size:70px;font-weight:800;line-height:1.15;letter-spacing:-0.01em">${a}</div><div style="margin-top:20px;font-size:38px;font-weight:500;opacity:.92;line-height:1.3">${s}</div></div>
        <div style="position:absolute;left:${k === 1 || k === 3 ? 146 : 208}px;top:${k === 1 || k === 3 ? 360 : 350}px;width:${k === 1 || k === 3 ? 760 : 636}px;padding:14px;border-radius:52px;background:#0f1530;box-shadow:0 30px 70px rgba(0,0,0,.35)"><img src="${img(path.join(OUT, `raw-${k}-${L}.png`))}" style="display:block;width:100%;border-radius:40px"></div></body></html>`);
      await sleep(500); await p.screenshot({ path: path.join(OUT, `phone-${k}-${L}.png`) }); await p.close();
    }
  }
  fs.writeFileSync(path.join(OUT, 'answers.json'), JSON.stringify(all, null, 1)); await b.close(); console.log(JSON.stringify(all, null, 1));
})().catch((e) => { console.error(e); process.exit(1); });
