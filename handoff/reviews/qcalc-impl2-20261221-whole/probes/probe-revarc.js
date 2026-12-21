// Solid of revolution of ff(x) on 0..1: the surface area after ff is defined again (revArcCache), compared
// with the same function typed out (real engine)
const { chromium, sleep, counter, open } = require(require('path').join(__dirname, '../../../../tests/ui/lib-review210.js'));
(async () => {
  const BASE = process.env.BASE, C = counter();
  const browser = await chromium.launch();
  const H = await open(browser, BASE, C, { store: { 'plot.exprs': ['ff(x)'], 'plot.mode': '2d', rev: { axis: 'x', kind: 'rev' } } });
  const page = H.page;
  const rev = async (box) => {
    await page.evaluate(async () => { const wait = (ms) => new Promise((r) => setTimeout(r, ms)); for (let i = 0; i < 8 && document.querySelector('.panel.open'); i++) { window.qalcBack(); await wait(250); } });
    await H.tool('revolution'); await sleep(3000);
    await page.evaluate(async (box) => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      const p = Array.from(document.querySelectorAll('.panel.open')).pop();
      if (box) { const ta = p.querySelector('textarea'); ta.value = box; ta.dispatchEvent(new InputEvent('input', { bubbles: true })); const d = Array.from(p.querySelectorAll('button')).find((b) => /^Draw/.test(b.textContent.trim())); if (d) d.click(); await wait(6000); }
      for (const [l, v] of [['from x =', '0'], ['to x =', '1']]) { const i = p.querySelector('input[aria-label="' + l + '"]'); i.value = v; i.dispatchEvent(new InputEvent('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })); }
    }, box);
    for (let i = 0; i < 60; i++) { await sleep(1000); const t = await page.evaluate(() => { const b = document.querySelector('.panel.open .rev-box'); return b ? b.textContent : ''; }); if (/Surface area[^≈=]*[≈=]\s*\d/.test(t) && !/…/.test(t)) break; }
    return page.evaluate(() => { const b = document.querySelector('.panel.open .rev-box'); return b ? Array.from(b.querySelectorAll('.geo-row, .rev-row, .area-row')).map((r) => r.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean).slice(0, 8) : null; });
  };
  const out = {};
  out.d1 = (await H.calc('ff(x) := x')).result;
  out.r1 = await rev(null);
  out.d2 = (await H.calc('ff(x) := 2x')).result;
  out.r2 = await rev(null);
  out.r3 = await rev('2x');
  out.errors = C.errors.slice(0, 3);
  console.log(JSON.stringify(out, null, 1));
  await browser.close();
})();
