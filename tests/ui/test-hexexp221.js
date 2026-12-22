// QCalc 2.2.1 (fix/hex-exp-221, HX-1): hexadecimal answers with the digit E, with the app's engine: the line, the matrix, the preview, "to hex" in
// base 10, a shape. Until then 486 was "0x1 × 10⁶" (since 1.15.0).
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-hexexp221.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('HX');
(async () => {
  const browser = await chromium.launch();
  const flat = (t) => String(t || '').replace(/[\s\u202f\u2009\u00a0]+/g, ' ').trim();
  for (const [base, cases] of [[16, [['486', '= 0x1E6'], ['7715', '= 0x1E23'], ['0x1E6 + 1', '= 0x1E7'], ['[486, 7715]', '= [0x1E6 0x1E23]'], ['1.5E30', '= 0x12EEC2EB3869AF64DF60000000']]], [10, [['486 to hex', '= 0x1E6'], ['0x1E6 + 1', '= 487'], ['1.5E90 / 7', /× 10⁸⁹/]]]]) {
    const H = await open(browser, BASE, C, { settings: { angle: 'rad', base } });
    try {
      for (const [e, want] of cases) { const r = await H.calc(e), t = flat(r.shown); C.check('HX11', 'base ' + base + ': ' + e, want instanceof RegExp ? want.test(t) : t === want, t); }
      if (base === 16) {
        const t = await H.page.evaluate(async () => { const x = document.getElementById('expr'); x.focus(); x.value = '486+0'; x.dispatchEvent(new InputEvent('input', { bubbles: true })); await new Promise((r) => setTimeout(r, 3000)); return document.getElementById('preview').innerText; });
        C.check('HX12', 'the preview', flat(t) === '= 0x1E6', t);
      }
    } catch (e) { C.check('HX..', String(e && e.stack || e).slice(0, 400), false); }
    await H.ctx.close();
  }
  C.check('HX--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
