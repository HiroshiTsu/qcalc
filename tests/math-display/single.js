// (2.1.0 PoC-2, spike/math-display) The time to draw one formula on a page with nothing else, as the app draws the preview or a new
// line of the history: KaTeX (as now), MathJax 4 and MathLive's static drawing.
//   mathjax: only its parts for TeX and the drawing (startup.js, core, input/tex, output/chtml; long formulas broken into lines), as the
//     app's page would load it: the full tex-chtml.js also starts the worker of its speech, which a file:// page (the app's
//     file:///android_asset/index.html) cannot load, and then it never finishes drawing (tests/math-display/filepage.js).
//   mathjax-speech: the full tex-chtml.js, with its speech (only on a page from http, as the test server's). Also the time to load MathJax or MathLive the first time. With the CPU as it is and slowed 4 and 8 times (Chromium's
// throttling, to guess a phone; the phone itself is not measured here, D-017).
// Each time: from the start of the drawing until the next frame is painted (requestAnimationFrame twice), the median of 15 (5 first
// ones not counted).
// Usage: node tests/math-display/single.js <url of the test server> [out.json]
const { chromium } = require('playwright');
const fs = require('node:fs');
const BASE = process.argv[2];
const F = {
  small: '\\frac{1}{2}',
  medium: '\\int_{0}^{\\pi} x^{2} \\sin\\left(x\\right) \\, dx = \\pi^{2} - 4',
  long: Array.from({ length: 30 }, (_, k) => '\\frac{x^{' + (k + 1) + '}}{' + (k + 2) + '}').join(' + ')
};
const WAYS = (process.env.WAYS || 'katex,mathjax,mathjax-speech,mathlive').split(',');

async function load(page, way) {
  const t0 = Date.now();
  if (way.startsWith('mathjax')) {
    const speech = way === 'mathjax-speech';
    await page.evaluate((speech) => {
      const paths = { mathjax: 'mathjax', 'mathjax-newcm': 'mathjax/newcm' };
      window.MathJax = {
        loader: speech ? { paths } : { load: ['input/tex', 'output/chtml'], paths },
        output: { font: 'mathjax-newcm', displayOverflow: 'linebreak', linebreaks: { inline: true, width: '100%' } },
        options: speech ? { enableMenu: false } : {},
        startup: { typeset: false }
      };
    }, speech);
    await page.addScriptTag({ url: speech ? 'mathjax/tex-chtml.js' : 'mathjax/startup.js' });
    await page.waitForFunction(() => window.MathJax && window.MathJax.startup && window.MathJax.startup.promise, null, { timeout: 120000 });
    await page.evaluate(() => window.MathJax.startup.promise);
    // the first formula also loads the parts of the font it needs
    await page.evaluate(async () => { const d = document.createElement('div'); d.textContent = '\\[\\frac{1}{2}\\]'; document.body.appendChild(d); await window.MathJax.typesetPromise([d]); d.remove(); });
  } else if (way === 'mathlive') {
    await page.addScriptTag({ url: 'mathlive/mathlive.min.js' });
    await page.addStyleTag({ url: 'mathlive/mathlive-static.css' });
    await page.waitForFunction(() => window.MathLive && window.MathLive.convertLatexToMarkup, null, { timeout: 120000 });
  }
  return Date.now() - t0;
}

(async () => {
  const browser = await chromium.launch();
  const out = {};
  for (const rate of [1, 4, 8]) {
    for (const way of WAYS) {
      const page = await browser.newPage({ viewport: { width: 393, height: 873 } });
      await page.goto(BASE + '?pro=all');
      await page.waitForFunction(() => window.katex, null, { timeout: 60000 });
      await page.evaluate(() => { document.body.innerHTML = ''; document.body.style.cssText = 'margin:0;background:#fff;font-size:18px'; });
      const cdp = await page.context().newCDPSession(page);
      await cdp.send('Emulation.setCPUThrottlingRate', { rate });
      const loadMs = way === 'katex' ? 0 : await load(page, way);
      const r = await page.evaluate(async ({ way, F }) => {
        const frame = () => new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));
        const res = {};
        for (const [name, t] of Object.entries(F)) {
          const times = [];
          for (let k = 0; k < 20; k++) {
            const d = document.createElement('div');
            d.style.cssText = 'width:360px;padding:0 16px';
            document.body.appendChild(d);
            const a = performance.now();
            if (way === 'katex') window.katex.render('\\displaystyle ' + t, d, { throwOnError: false, strict: 'ignore', output: 'htmlAndMathml' });
            else if (way === 'mathlive') d.innerHTML = window.MathLive.convertLatexToMarkup(t, { defaultMode: 'math' });
            else { d.textContent = '\\[' + t + '\\]'; await window.MathJax.typesetPromise([d]); }
            await frame();
            times.push(performance.now() - a);
            const wide = d.scrollWidth > d.clientWidth + 1;
            d.remove();
            if (k === 19) res[name + 'Wide'] = wide;
          }
          const s = times.slice(5).sort((x, y) => x - y);
          res[name] = Math.round(s[7] * 10) / 10;
        }
        return res;
      }, { way, F });
      out[way + '@' + rate] = { loadMs, ...r };
      console.log(('×' + rate + ' ' + way).padEnd(20) + 'load ' + String(loadMs).padStart(5) + ' ms; small ' + r.small + ' ms, medium ' + r.medium + ' ms, long ' + r.long + ' ms' + (r.longWide ? ' (long one wider than the box)' : ''));
      await page.close();
    }
  }
  await browser.close();
  if (process.argv[3]) fs.writeFileSync(process.argv[3], JSON.stringify(out, null, 1));
})().catch((e) => { console.error(e); process.exit(1); });
