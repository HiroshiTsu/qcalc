// (2.1.0 PoC-2, spike/math-display) The formulas of the app drawn three ways, in the app's page (Chromium on the PC):
//   KaTeX (as now, katex.render), MathJax 4 (tex-chtml, the New Computer Modern font, loaded when needed; long formulas broken into
//   lines: displayOverflow linebreak) without its speech (mathjax: startup.js with input/tex and output/chtml only) and with it
//   (mathjax-speech: the full tex-chtml.js, the semantic enrichment and the speech of the Speech Rule Engine, in a worker), and MathLive's static drawing (MathLive.convertLatexToMarkup).
// Also the time of one formula drawn by itself, as the app draws the preview (the median of 20, a long formula).
// mathjax-nobreak: MathJax without its speech and without breaking long formulas into lines (to see what the line breaking costs).
// The ways to run: the environment variable WAYS (a list with commas), by default all.
// The formulas: the TeX of QMath.toTeX (mathview.js) for the 700 cases of tests/refcheck and for long formulas (a sum of 30 terms, a
// long polynomial, a long product of fractions), in a box 360 px wide as on a phone. For each way: the time to load it, the time to
// draw all, the formulas wider than the box (to be scrolled), the formulas it could not draw, and what a screen reader is given.
// Usage: node tests/math-display/compare.js <url of the test server> <cases.json (refcheck.py shown --list)> [out.json]
const { chromium } = require('playwright');
const fs = require('node:fs');
const BASE = process.argv[2];
const cases = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
const LONG = [
  Array.from({ length: 30 }, (_, k) => 'x^' + (k + 1) + '/' + (k + 2)).join(' + '),
  '(' + Array.from({ length: 12 }, (_, k) => 'x − ' + (k + 1)).join(')(') + ')',
  Array.from({ length: 16 }, (_, k) => '(' + (k + 1) + '/' + (k + 3) + ')').join(' × '),
  'integrate(x^2 sin(x) + e^x cos(x) + sqrt(1 + x^4)/(1 + x^2) + ln(1 + x^2), 0, π)',
  'sum(1/(k^2 + 3k + 1) + (−1)^k/(2k + 1)!, k, 0, 100)',
  '123456789012345678901234567890123456789012345678901234567890 × 98765432109876543210987654321'
];
(async () => {
  const browser = await chromium.launch();
  const out = {};
  const WAYS = (process.env.WAYS || 'katex,mathjax,mathjax-speech,mathjax-nobreak,mathlive').split(',');
  for (const way of WAYS) {
    const page = await browser.newPage({ viewport: { width: 393, height: 873 } });
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(BASE + '?pro=all');
    await page.waitForFunction(() => window.QMath && window.katex, null, { timeout: 60000 });
    const texs = await page.evaluate((list) => list.map((e) => { const r = window.QMath.toTeX(e); return r ? r.tex : null; }), cases.map((c) => c.expr).concat(LONG));
    const t0 = Date.now();
    if (way.startsWith('mathjax')) {
      await page.evaluate((speech) => {
        const paths = { mathjax: 'mathjax', 'mathjax-newcm': 'mathjax/newcm' };
        window.MathJax = {
          // (without the speech: only the parts for TeX and the drawing, as the app's file:// page can load them; see single.js)
          loader: speech === true ? { paths } : { load: ['input/tex', 'output/chtml'], paths },
          output: speech === 'nobreak' ? { font: 'mathjax-newcm' } : { font: 'mathjax-newcm', displayOverflow: 'linebreak', linebreaks: { inline: true, width: '100%' } },
          options: speech === true ? { enableMenu: false } : {},
          startup: { typeset: false }
        };
      }, way === 'mathjax-speech' ? true : way === 'mathjax-nobreak' ? 'nobreak' : false);
      await page.addScriptTag({ url: way === 'mathjax-speech' ? 'mathjax/tex-chtml.js' : 'mathjax/startup.js' });
      await page.waitForFunction(() => window.MathJax && window.MathJax.startup && window.MathJax.startup.promise, null, { timeout: 60000 });
      await page.evaluate(() => window.MathJax.startup.promise);
    } else if (way === 'mathlive') {
      await page.addScriptTag({ url: 'mathlive/mathlive.min.js' });
      await page.addStyleTag({ url: 'mathlive/mathlive-static.css' });
      await page.waitForFunction(() => window.MathLive && window.MathLive.convertLatexToMarkup, null, { timeout: 60000 });
    }
    const loadMs = Date.now() - t0;
    const r = await page.evaluate(async ({ way, texs }) => {
      document.body.innerHTML = '';
      document.body.style.cssText = 'margin:0;background:#fff;font-size:18px';
      const box = document.createElement('div');
      box.style.cssText = 'width:360px;padding:0 16px';
      document.body.appendChild(box);
      const items = [];
      const t0 = performance.now();
      for (const t of texs) {
        const d = document.createElement('div');
        d.style.cssText = 'width:360px;overflow-x:auto;margin:4px 0';
        box.appendChild(d);
        items.push(d);
        if (t === null) continue;
        if (way === 'katex') window.katex.render('\\displaystyle ' + t, d, { throwOnError: false, strict: 'ignore', output: 'htmlAndMathml' });
        else if (way === 'mathlive') d.innerHTML = window.MathLive.convertLatexToMarkup(t, { defaultMode: 'math' });
        else d.textContent = '\\[' + t + '\\]';
      }
      if (way.startsWith('mathjax')) await window.MathJax.typesetPromise([box]);
      await new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));
      const ms = performance.now() - t0;
      let wide = 0, failed = 0, drawn = 0;
      const wideLong = [], wideIdx = [];
      items.forEach((d, i) => {
        if (texs[i] === null) return;
        drawn++;
        if (d.scrollWidth > d.clientWidth + 1) { wide++; wideIdx.push(i); if (i >= texs.length - 6) wideLong.push(i - (texs.length - 6)); }
        if (d.querySelector('.katex-error, mjx-merror, [data-mjx-error], .ML__error')) failed++;
      });
      // what a screen reader is given for the first long formula
      const first = items[texs.length - 6];
      const sr = way === 'katex' ? (first.querySelector('math') ? 'MathML (' + first.querySelector('math').textContent.slice(0, 60) + '…)' : 'none')
        : way.startsWith('mathjax') ? (first.querySelector('mjx-container') ? ('aria-label: ' + (first.querySelector('mjx-container').getAttribute('aria-label') || '') + ' | role: ' + (first.querySelector('mjx-container').getAttribute('role') || '') + ' | MathML: ' + !!first.querySelector('mjx-assistive-mml, math')) : 'none')
          : ((first.querySelector('[aria-label]') || {}).getAttribute ? 'aria-label: ' + first.querySelector('[aria-label]').getAttribute('aria-label') : 'math: ' + !!first.querySelector('math'));
      // one formula by itself (the first long one), 20 times
      const one = [];
      const t1 = texs[texs.length - 6];
      for (let k = 0; k < 20; k++) {
        const d = document.createElement('div');
        d.style.cssText = 'width:360px';
        box.appendChild(d);
        const a = performance.now();
        if (way === 'katex') window.katex.render('\\displaystyle ' + t1, d, { throwOnError: false, strict: 'ignore', output: 'htmlAndMathml' });
        else if (way === 'mathlive') d.innerHTML = window.MathLive.convertLatexToMarkup(t1, { defaultMode: 'math' });
        else { d.textContent = '\\[' + t1 + '\\]'; await window.MathJax.typesetPromise([d]); }
        await new Promise((res) => requestAnimationFrame(res));
        one.push(performance.now() - a);
      }
      one.sort((x, y) => x - y);
      return { ms, drawn, wide, failed, wideLong, wideIdx, sr: sr.slice(0, 240), oneMs: one[10] };
    }, { way, texs });
    // (MathJax gives its speech a moment later, from a worker)
    if (way === 'mathjax-speech') {
      await page.waitForTimeout(3000);
      r.srLater = await page.evaluate(() => { const c = document.querySelectorAll('mjx-container')[document.querySelectorAll('mjx-container').length - 6]; return c ? (c.getAttribute('aria-label') || '') + ' | data-semantic-speech: ' + (c.querySelector('[data-semantic-speech]') ? c.querySelector('[data-semantic-speech]').getAttribute('data-semantic-speech').slice(0, 120) : 'none') : 'none'; });
    }
    r.loadMs = loadMs;
    r.errors = errors.slice(0, 3);
    out[way] = r;
    console.log(way + ': loaded in ' + loadMs + ' ms; ' + r.drawn + ' formulas drawn in ' + r.ms.toFixed(0) + ' ms; one long formula ' + r.oneMs.toFixed(1) + ' ms; wider than 360 px: ' + r.wide + ' (long ones: ' + r.wideLong.length + ' of 6); could not draw: ' + r.failed + '; screen reader: ' + r.sr + (r.srLater !== undefined ? ' || later: ' + r.srLater : '') + (errors.length ? ' | page errors: ' + errors.slice(0, 2).join(' / ') : ''));
    await page.close();
  }
  await browser.close();
  out.exprs = cases.map((c) => c.expr).concat(LONG);
  if (process.argv[4]) fs.writeFileSync(process.argv[4], JSON.stringify(out, null, 1));
})().catch((e) => { console.error(e); process.exit(1); });
