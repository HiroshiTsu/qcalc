// QCalc 2.2.1 (fix/graph-low-221; the medium and low findings of handoff/reviews/qcalc-impl2-all.md in the graphs and the solids), with the app's engine.
//   LW01 GR-1  the area inside r = cos θ on 0 … 2π, a circle drawn twice: said, no number (π/2 until then; the circle has π/4); on 0 … π: π/4
//   LW02 GR-3  an implicit line alone with the range typed from the larger number: drawn (10 … 20 and "no curve" until then)
//   LW03 GR-4  a x^2 and b x^2 with the same value of the sliders: each with its own name in the legend and the list
//   LW04 GR-6  "Draw f′" of a line with a slider: the letter stays in the new line
//   LW05 GR-12 German: the zeros and the crossing points with a decimal comma
//   LW06 GR-22 the volume of measured sections: "≈" for a value that is not exact, and the expression with all its digits
//   LW07 GR-25 German: the point tapped in the 3D graph with a decimal comma
//   LW-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-graphlow221.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('LW');
(async () => {
  const browser = await chromium.launch();
  const de = { lang: 'de', locale: 'de-DE', numfmt: 'comma' };
  const run = async (id, o, f) => {
    const H = await open(browser, BASE, C, Object.assign({ settings: { angle: 'rad' } }, o)), p = H.page;
    H.val = (s) => p.evaluate((s) => Array.from(document.querySelectorAll('.panel.open ' + s)).filter((x) => x.offsetParent).map((x) => x.innerText.replace(/\s+/g, ' ').trim()), s);
    H.quiet = async (s) => { let t = '', n = 0; for (let i = 0; i < 100 && n < 4; i++) { await sleep(400); const u = JSON.stringify(await H.val(s)); n = u === t && !/…"/.test(u) && u !== '[]' ? n + 1 : 0; t = u; } return JSON.parse(t); };
    H.click = (s) => p.evaluate((s) => { const b = Array.from(document.querySelectorAll('.panel.open ' + s)).find((x) => x.offsetParent); if (!b) return false; b.click(); return true; }, s);
    H.nth = (s, i) => p.evaluate(([s, i]) => { const b = Array.from(document.querySelectorAll('.panel.open ' + s)).filter((x) => x.offsetParent)[i]; if (!b) return false; b.click(); return true; }, [s, i]);
    try { await f(H, p); } catch (e) { C.check(id, String(e && e.stack || e).slice(0, 400), false); }
    await H.ctx.close();
  };
  await run('LW01', {}, async (H) => {
    await H.graph('2D'); await H.draw('r = cos(θ)', ['0', '2π'], 5000); await H.nth('.ct-btn', 1); const a = await H.quiet('.ct-out');
    await H.draw('r = cos(θ)', ['0', 'π'], 5000); await H.nth('.ct-btn', 1); const b = await H.quiet('.ct-out');
    C.check('LW01', 'r = cos θ on 0 … 2π and 0 … π', a.length === 1 && !/\d/.test(a[0]) && /goes over itself/.test(a[0]) && /0\.7853/.test(b[0]), { a, b });
  });
  await run('LW02', {}, async (H, p) => {
    await H.graph('2D'); await H.draw('x^2 + y^2 = 4', ['10', '-10'], 6000);
    const v = await p.evaluate(() => { const c = document.querySelector('.panel.open .plot-wrap canvas'); return { view: c.dataset.view, lines: c.dataset.lines, note: Array.from(document.querySelectorAll('.panel.open .form-hint')).filter((x) => x.offsetParent).map((x) => x.textContent).join(' | ').slice(0, 200) }; });
    const [x0, x1] = String(v.view).split(',').map(Number);
    C.check('LW02', 'x² + y² = 4 on 10 … −10', x0 < 0 && x1 > 0 && !/No curve/.test(v.note), v);
  });
  await run('LW03', {}, async (H, p) => {
    await H.graph('2D'); await H.draw('a x^2\nb x^2', ['-3', '3'], 5000);
    const lg = (await H.val('.legend span')).filter(Boolean); await H.click('[data-act="calculus"]');
    const list = await p.evaluate(() => Array.from(document.querySelector('.calc-row select').options).map((o) => o.textContent));
    C.check('LW03', 'the legend and the list', new Set(lg).size === 2 && new Set(list).size === 2 && /a/.test(lg[0]) && /b/.test(lg[1]), { lg, list });
    await p.evaluate(() => Array.from(document.querySelectorAll('.panel.open button')).find((b) => b.offsetParent && /^Draw f′/.test(b.textContent)).click()); await sleep(4000); // text-ok: in English only
    const box = await p.evaluate(() => document.querySelector('.panel.open .plot-form textarea').value);
    C.check('LW04', 'f′ keeps the letter', /diff\(\s*a/.test(box), box);
  });
  await run('LW05', de, async (H) => {
    await H.graph('2D'); await H.draw('x^2 - 1,5', ['-3', '3'], 4500); await H.click('[data-act="calculus"]'); await H.click('[data-act="zeros"]'); await sleep(6000);
    const z = await H.val('.area-cross'); await H.click('[data-act="area"]'); await H.quiet('.area-out'); const x = await H.val('.area-cross');
    const t = z.concat(x).join(' ');
    C.check('LW05', 'zeros and crossing points', /1,22/.test(t) && !/\d\.\d/.test(t), { z, x });
  });
  await run('LW06', {}, async (H, p) => {
    await H.tool('sections'); await sleep(1500);
    await p.evaluate(() => { const i = document.querySelectorAll('.sec-table input'); ['0', '1.1', '1', '2.3', '2', '4.2', '', '', '', ''].forEach((v, k) => { if (i[k]) { i[k].value = v; i[k].dispatchEvent(new InputEvent('input', { bubbles: true })); } }); });
    const t = await H.quiet('.geo-val');
    C.check('LW06', 'measured areas 1.1, 2.3, 4.2', t.length > 0 && t.every((x) => !/^= *\d+\.\d{8,}/.test(x)) && t.some((x) => /^≈/.test(x) || /^= *\d+(\.\d{1,3})? m³/.test(x)), t);
  });
  await run('LW07', de, async (H, p) => {
    await H.graph('3D'); await H.draw('x + y/3 + 0,1', ['-2,5', '2,5', '-2,5', '2,5'], 9000);
    const b = await p.evaluate(() => { const c = Array.from(document.querySelectorAll('.panel.open canvas')).find((x) => x.offsetParent && x.width > 200); c.scrollIntoView({ block: 'center' }); const r = c.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
    let t = [];
    for (const d of [[0, 0], [17, 9], [-23, 14], [31, -12]]) { await p.mouse.click(b[0] + d[0], b[1] + d[1]); await sleep(900); t = t.concat(await H.val('.plot-tip')); }
    const s = t.join(' ');
    C.check('LW07', 'a point of the surface', /x = [−-]?\d/.test(s) && /\d,\d/.test(s) && !/\d\.\d/.test(s), t);
  });
  C.check('LW--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
