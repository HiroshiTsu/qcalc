// QCalc 2.2.1, fix/endless-draw-221 (NG-606): a graph that could not be drawn again after the angle unit was changed (an end of the range of x that cannot be read, or
// empty) was asked for again and again, some 25 requests a second for as long as "Area and length" or "Make a solid" was open (2.2.0 did not draw it again by itself).
//   FL01 area: "2 apples", an empty end, the start of the range: quiet after the change, and the reason is said
//   FL02 the range put right and "Draw": the area is there, for the angle unit of now
//   FL03 "Make a solid" open too: quiet
//   FL04 (control) a range that can be read: drawn again once, the area for the new unit, then quiet
//   FL05 the 3D graph with a range that cannot be read: quiet
//   FL-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-freshloop221.js
const NEXT_ANGLE = require('./next-angle.js');
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/', C = counter('FL');
(async () => {
  const browser = await chromium.launch();
  const page = async (tool) => {
    const H = await open(browser, BASE, C, { store: { settings: { natural: false, auto_rates: false, numfmt: 'dot' } } }), p = H.page;
    await p.evaluate(() => { window.__n = 0; const D = window.QalcNative || window.QalcDev, was = D.send; D.send = function (l) { window.__n++; (window.__l = window.__l || []).push(String(l).slice(0, 160)); return was.apply(this, arguments); }; window.qalcOpen('tools'); });
    await p.waitForFunction((id) => { const r = document.querySelector('.panel.open .tool-row[data-tool="' + id + '"]'); if (r) r.click(); return !!r; }, tool, { timeout: 20000 });
    await sleep(3500); return H;
  };
  // the requests of 4 s, once nothing was asked for 7 s (a long one begun before the change is answered first; 30 s at most: then it never stops)
  const after = async (p) => {
    let last = await p.evaluate(() => window.__n), still = 0;
    for (let i = 0; i < 60 && still < 14; i++) { await sleep(500); const n = await p.evaluate(() => window.__n); still = n === last ? still + 1 : 0; last = n; }
    await sleep(4000); const n = (await p.evaluate(() => window.__n)) - last; if (n) console.log('asked still:', await p.evaluate((n) => window.__l.slice(-n).slice(0, 4), n)); return n;
  };
  const range = (p, i, v) => p.evaluate(([i, v]) => { const x = document.querySelectorAll('.plot-form .plot-range input')[i]; x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); x.dispatchEvent(new Event('change', { bubbles: true })); }, [i, v]);
  const angle = (p) => p.evaluate(NEXT_ANGLE);
  const said = (p) => p.evaluate(() => Array.from(document.querySelectorAll('.area-only .area-out'), (e) => e.textContent).join('|'));
  try {
    const l = []; let H, last = '';
    for (const [i, v] of [[1, '2 apples'], [1, ''], [0, '2 apples']]) { H = await page('area2d'); await range(H.page, i, v); await angle(H.page); l.push([v, await after(H.page), await said(H.page)]); if (i === 1 && v) { last = H; } else await H.ctx.close(); }
    // (2.3.1, D-184: a word that is not known is said by its name, more than "Check the range of x")
    C.check('FL01', 'the range cannot be read', l.every((r) => r[1] === 0 && (r[0] ? /range of x|“apples” is not a known unit or name/ : /range of x/).test(r[2])), l);
    H = last; await range(H.page, 1, '10'); await H.page.evaluate(() => Array.from(document.querySelectorAll('.plot-form button')).find((b) => b.classList.contains('primary') || /^Draw/.test(b.textContent.trim())).click()); // text-ok: the page is in English
    let n = await after(H.page), t = await said(H.page); await H.ctx.close();
    C.check('FL02', 'the range put right', n === 0 && /\d/.test(t) && !/range of x/.test(t), { n, t });
    H = await page('revolution'); await range(H.page, 1, '2 apples'); await angle(H.page); n = await after(H.page); t = await H.page.evaluate(() => Array.from(document.querySelectorAll('.area-box .area-out'), (e) => e.textContent).join('|')); await H.ctx.close();
    C.check('FL03', 'a solid', n === 0 && /range of x|“apples” is not a known unit or name/.test(t), { n, t });
    H = await page('area2d'); const t0 = await said(H.page); await angle(H.page); n = await after(H.page); t = await said(H.page); await H.ctx.close();
    C.check('FL04', 'a range that can be read', n === 0 && /\d/.test(t) && t !== t0, { n, t0, t });
    H = await open(browser, BASE, C, { store: { settings: { natural: false, auto_rates: false, numfmt: 'dot' }, 'plot.mode': '3d' } });
    await H.page.evaluate(() => { window.__n = 0; const D = window.QalcNative || window.QalcDev, was = D.send; D.send = function () { window.__n++; return was.apply(this, arguments); }; document.getElementById('btn-menu').click(); document.querySelector('#drawer [data-menu="plot"]').click(); }); await sleep(5000);
    const box = await H.page.evaluate(() => { const x = Array.from(document.querySelectorAll('.panel.open input')).filter((e) => e.offsetParent && /^[−-]?[\d.π]+$/.test(e.value) && e.type !== 'range'); if (!x[1]) return 0; x[1].value = '2 apples'; x[1].dispatchEvent(new InputEvent('input', { bubbles: true })); x[1].dispatchEvent(new Event('change', { bubbles: true })); return x.length; });
    await angle(H.page); n = await after(H.page); const asked = await H.page.evaluate(() => window.__n); await H.ctx.close();
    C.check('FL05', '3D', n === 0 && box > 1 && asked > 0, { n, box, asked });
  } catch (e) { C.check('FL..', String(e && e.stack || e).slice(0, 500), false); }
  C.check('FL--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close(); C.done();
})();
