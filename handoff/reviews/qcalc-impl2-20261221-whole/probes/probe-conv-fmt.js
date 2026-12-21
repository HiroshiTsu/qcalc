// The converter's value kept as typed (qalc.conv.va, no number format): saved under one format, opened under the other (real engine)
const { chromium, sleep, counter, open } = require(require('path').join(__dirname, '../../../../tests/ui/lib-review210.js'));
(async () => {
  const BASE = process.env.BASE, C = counter();
  const browser = await chromium.launch();
  const out = {};
  for (const [fmt, va] of [['comma', '1.5'], ['dot', '1,5'], ['dot', '1.5'], ['comma', '1,5']]) {
    const H = await open(browser, BASE, C, { numfmt: fmt, store: { conv: { kind: 'Length', a: 'm', b: 'cm', va } } });
    await H.tool('convert'); await sleep(6000);
    out[fmt + ' ' + va] = await H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return { inputs: Array.from(p.querySelectorAll('input')).slice(0, 2).map((i) => i.value), units: Array.from(p.querySelectorAll('select')).slice(0, 2).map((s) => s.value), msg: (p.querySelector('.form-hint, .conv-msg, [role="alert"]') || {}).textContent || '', row: Array.from(p.querySelectorAll('.geo-row, .conv-row, .tool-out *')).map((r) => r.textContent.replace(/\s+/g, ' ')).filter(Boolean).slice(0, 2) }; });
    await H.ctx.close();
  }
  console.log(JSON.stringify(out, null, 1), C.errors.slice(0, 2));
  await browser.close();
})();
