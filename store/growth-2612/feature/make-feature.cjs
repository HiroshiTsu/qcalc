// The feature graphic (1024 × 500) of store/growth-2612 (12-16), readable when it is shown small: the name, one line of what QCalc does
// best, the words people search for (12-16, after ChatGPT's proposal: the kind of app, 関数電卓 / Scientific calculator, as the big
// second line, so that a small graphic says at once that it is a calculator), and three answers of 2.1.1 itself (screen 1 of the screenshots: √8 + √18 = 5√2, 2π/3 + π/3 = π,
// (1/2 + 1/3)^2 = 25/36), set as large cards. Everything that matters is kept inside the middle (the edges may be cut). No price, rank or
// "free". Out: feature-<lang>.png and feature-<lang>-small.png (shown at 256 px wide, to check it is still read).
// Usage: node store/growth-2612/feature/make-feature.cjs
const path = require('node:path');
const { chromium } = require('playwright');
const T = {
  ja: ['関数電卓', '分数・√・π のまま正確'],
  en: ['Scientific calculator', 'Exact fractions, √ and π'],
};
const frac = `<span style="display:inline-flex;flex-direction:column;align-items:center;line-height:1;vertical-align:middle"><span>25</span><span style="width:100%;border-top:6px solid #16236e;margin:6px 0"></span><span>36</span></span>`;
(async () => {
  const b = await chromium.launch();
  for (const lang of Object.keys(T)) {
    const page = await b.newPage({ viewport: { width: 1024, height: 500 }, deviceScaleFactor: 1 });
    const card = (html, rot, top, left, size) => `<div style="position:absolute;top:${top}px;left:${left}px;transform:rotate(${rot}deg);background:#fff;color:#16236e;border-radius:28px;box-shadow:0 18px 40px rgba(0,0,0,.28);padding:18px 30px;font:800 ${size}px Inter,'Noto Sans CJK JP',sans-serif">${html}</div>`;
    await page.setContent(`<html><body style="margin:0;width:1024px;height:500px;overflow:hidden;position:relative;background:linear-gradient(150deg,#3d6cf2 0%,#1f3cc4 60%,#16248a 100%);font-family:Inter,'Noto Sans CJK JP',sans-serif;color:#fff">
      <div style="position:absolute;left:84px;top:118px;width:500px">
        <div style="font-size:96px;font-weight:800;letter-spacing:-0.02em;line-height:1">QCalc</div>
        <div style="margin-top:22px;font-size:${lang === 'ja' ? 52 : 42}px;font-weight:800;line-height:1.15">${T[lang][0]}</div>
        <div style="margin-top:14px;font-size:${lang === 'ja' ? 32 : 29}px;font-weight:700;opacity:.92">${T[lang][1]}</div>
      </div>
      ${card('5√2', -6, 92, 600, 72)}${card('π', 5, 70, 812, 80)}${card(frac, -3, 248, 720, 64)}
    </body></html>`);
    const out = path.join(__dirname, `feature-${lang}.png`);
    await page.screenshot({ path: out });
    // the same, small (as in a list): 256 px wide
    const p2 = await b.newPage({ viewport: { width: 256, height: 125 } });
    await p2.setContent(`<img src="data:image/png;base64,${require('fs').readFileSync(out).toString('base64')}" style="width:256px;height:125px;display:block">`);
    await p2.screenshot({ path: path.join(__dirname, `feature-${lang}-small.png`) });
    await page.close(); await p2.close();
  }
  await b.close();
  console.log('feature graphics made');
})().catch((e) => { console.error(e); process.exitCode = 1; });
