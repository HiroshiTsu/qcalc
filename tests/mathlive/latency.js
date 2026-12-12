// (2.1.0 PoC-1, spike/mathlive) How fast the textbook input answers a key: MathLive's math-field in the app's page, a key of QCalc
// turned into a MathLive command (insert, move, delete), the time until the next frame is drawn, and mltex.js (QalcLatex.toExpr) on
// the LaTeX after each key (as the preview would). Chromium on the PC, as it is and slowed down (CDP CPU throttling 4× and 8×, a rough
// stand-in for a phone; the phone itself is measured with the release build, D-017).
// Usage: node tests/mathlive/latency.js <url of the test server>
const { chromium } = require('playwright');
const BASE = process.argv[2];
// the keys of an expression typed with QCalc's keys: 2 x² + √(x + 1) / (3 sin(x)) − 5!, then ⌫ ×3, then more
const KEYS = [['insert', '2'], ['insert', 'x'], ['insert', '^2'], ['moveToNextChar'], ['insert', '+'], ['insert', '\\frac{\\sqrt{#0}}{#?}'],
  ['insert', 'x'], ['insert', '+'], ['insert', '1'], ['moveToNextChar'], ['moveToNextPlaceholder'], ['insert', '3'], ['insert', '\\sin\\left(#0\\right)'],
  ['insert', 'x'], ['moveToNextChar'], ['moveToNextChar'], ['insert', '-'], ['insert', '5'], ['insert', '!'], ['deleteBackward'], ['deleteBackward'],
  ['deleteBackward'], ['insert', '-'], ['insert', '5'], ['insert', '!'], ['insert', '\\times'], ['insert', '\\pi'], ['insert', '^2'], ['moveToNextChar'],
  ['insert', '+'], ['insert', '\\int_{0}^{1}#0\\,\\mathrm{d}x'], ['insert', 'x'], ['insert', '^3'], ['moveToNextChar'], ['moveToMathfieldEnd'], ['insert', '=']];
(async () => {
  const browser = await chromium.launch();
  for (const rate of [1, 4, 8]) {
    const page = await browser.newPage({ viewport: { width: 393, height: 873 } });
    await page.goto(BASE + '?pro=all');
    await page.waitForFunction(() => window.QMath, null, { timeout: 60000 });
    const t0 = Date.now();
    await page.addScriptTag({ url: 'mathlive/mathlive.min.js' });
    await page.addScriptTag({ url: 'mltex.js' });
    await page.waitForFunction(() => window.customElements.get('math-field') && window.QalcLatex, null, { timeout: 30000 });
    const loadMs = Date.now() - t0;
    const cdp = await page.context().newCDPSession(page);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate });
    const r = await page.evaluate(async (keys) => {
      window.MathfieldElement.fontsDirectory = null; // (the KaTeX fonts of the app's katex.min.css: the same picture)
      const mf = document.createElement('math-field');
      mf.style.cssText = 'display:block;font-size:24px;width:360px';
      mf.mathVirtualKeyboardPolicy = 'manual';
      (document.getElementById('expr') || document.body).insertAdjacentElement('afterend', mf);
      const frame = () => new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));
      const c0 = performance.now();
      mf.focus();
      await frame();
      const first = performance.now() - c0;
      const key = [], conv = [];
      for (const k of keys) {
        const a = performance.now();
        mf.executeCommand(k);
        await frame();
        const b = performance.now();
        key.push(b - a);
        let e = '';
        try { e = window.QalcLatex.toExpr(mf.getValue('latex')).expr; } catch (x) { e = 'error: ' + x.message; }
        conv.push(performance.now() - b);
        void e;
      }
      let expr = '';
      try { expr = window.QalcLatex.toExpr(mf.getValue('latex').replace(/=$/, '')).expr; } catch (x) { expr = 'error: ' + x.message; }
      return { first, key, conv, latex: mf.getValue('latex'), expr };
    }, KEYS);
    const q = (a, f) => { const s = a.slice().sort((x, y) => x - y); return f === 'max' ? s[s.length - 1] : s[Math.floor(s.length / 2)]; };
    console.log('CPU ×' + rate + ': loading mathlive.min.js and mltex.js ' + loadMs + ' ms (×1 network), first focus ' + r.first.toFixed(1) + ' ms; a key until drawn: median ' +
      q(r.key).toFixed(1) + ' ms, max ' + q(r.key, 'max').toFixed(1) + ' ms; toExpr: median ' + q(r.conv).toFixed(2) + ' ms, max ' + q(r.conv, 'max').toFixed(2) + ' ms (' + r.key.length + ' keys)');
    if (rate === 1) console.log('  LaTeX: ' + r.latex + '\n  expression: ' + r.expr);
    await page.close();
  }
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
