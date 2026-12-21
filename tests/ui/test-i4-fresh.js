// I4 "fresh" (stage 0 of handoff/plan/refactor-prevention-221.md §4, QCalc実装2, 12-21): what the page keeps (answers worked out, samples,
// saved boxes) is right after a definition or a setting changed, and a value saved in one number format is the same value read in the
// other: the answer after the change is the answer of a page opened anew with it. With the app's engine (tests/server/dev_server.py).
//   I4-01 ff(x) := x, then 2x: the surface of the solid of revolution of ff on 0..1
//   I4-02 the angle unit changed to degrees: the volume of the solid of revolution of sin(x) on 0..1
//   I4-03 the angle unit changed to degrees: "Zeros and extrema" of sin(x) on −10..10
//   I4-04 a table of the statistics kept with "." read with ",", then 1,234 and 2,345 of the history sent to it (A15)
//   I4-05 the box and the range of the 2D graph typed with "," (kept by the page), read with "." (WW-2)
//   I4-06 the value of the converter typed with "," (kept by the page), read with "." (WW-2)
// Before the fixes: 780b83fe fails I4-01 (WW-4), I4-02 and I4-03 (WW-5), I4-05 and I4-06 (WW-2, left for the next version); 2fffed86
// fails I4-04 (A15) too.
// Not here yet (未実施): a change of the precision or the number format on the kept answers of the area, 3D and shape tools; the shapes,
// the sections and the solids from a profile kept in one format and read in the other.
// Run: BASE=http://127.0.0.1:8877/ node tests/ui/test-i4-fresh.js   (NODE_PATH with playwright; KNOWN=none: no case known)
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || 'http://127.0.0.1:8877/';
const C = counter('I4');
const rangeAB = (H, a, b) => H.page.evaluate(([a, b]) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); for (const [l, v] of [['from x =', a], ['to x =', b]]) { const i = p.querySelector('input[aria-label="' + l + '"]'); i.value = v; i.dispatchEvent(new InputEvent('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })); } }, [a, b]);
// the results of the solid of revolution: its rows when they have values ("≈ …")
async function revRows(H) {
  let t = [];
  for (let i = 0; i < 90; i++) {
    await sleep(1000);
    t = await H.page.evaluate(() => { const b = document.querySelector('.panel.open .rev-box'); return b ? Array.from(b.querySelectorAll('.geo-row, .rev-row, .area-row')).map((r) => r.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean) : []; });
    if (t.length && t.every((r) => /≈ [\d ]+[.,]?\d/.test(r)) && !/…/.test(t.join())) break;
  }
  return t.map((r) => (/≈ ([^≈]+)$/.exec(r) || [])[1] || r);
}
const angleTo = async (H, want) => { for (let i = 0; i < 3; i++) { const t = await H.page.evaluate(() => document.getElementById('chip-angle').textContent); if (t === want) return; await H.back(); await H.page.evaluate(() => document.getElementById('chip-angle').click()); await sleep(800); } };
async function zeros(H) {
  await H.tap(/^Calculus/); await sleep(600);
  await H.tap(/^Zeros and extrema$/);
  let t = '';
  for (let i = 0; i < 90; i++) { await sleep(1000); t = await H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return Array.from(p.querySelectorAll('.area-cross')).map((x) => x.textContent).join(' | '); }); if (t && !/Calculating/.test(t)) break; }
  return t;
}

(async () => {
  const browser = await chromium.launch();
  try {
    // ---- I4-01
    {
      const H = await open(browser, BASE, C, { store: { 'plot.exprs': 'ff(x)', 'plot.mode': '2d', rev: { axis: 'x', kind: 'rev' } } });
      await H.calc('ff(x) := x');
      await H.tool('revolution'); await sleep(3000); await rangeAB(H, '0', '1'); await revRows(H);
      await H.calc('ff(x) := 2x');
      await H.tool('revolution'); await sleep(3000);
      const after = await revRows(H);
      await H.ctx.close();
      const F = await open(browser, BASE, C, { store: { 'plot.exprs': 'ff(x)', 'plot.mode': '2d', rev: { axis: 'x', kind: 'rev' } } });
      await F.calc('ff(x) := 2x');
      await F.tool('revolution'); await sleep(3000); await rangeAB(F, '0', '1');
      const fresh = await revRows(F);
      await F.ctx.close();
      C.check('I4-01', 'ff(x) := x, then 2x: the solid of revolution of ff on 0..1 as a page opened anew', after.length > 0 && after.join(' | ') === fresh.join(' | '), { after, fresh });
    }
    // ---- I4-02, I4-03
    {
      const H = await open(browser, BASE, C, { store: { 'plot.exprs': 'sin(x)', 'plot.mode': '2d', 'plot.min': '-10', 'plot.max': '10', rev: { axis: 'x', kind: 'rev' } } });
      await H.tool('revolution'); await sleep(3000); await rangeAB(H, '0', '1'); await revRows(H);
      await angleTo(H, 'DEG');
      await H.tool('revolution'); await sleep(8000);
      const after = await revRows(H);
      await H.graph('2D');
      const z = await zeros(H);
      await H.ctx.close();
      const F = await open(browser, BASE, C, { settings: { angle: 'deg' }, store: { 'plot.exprs': 'sin(x)', 'plot.mode': '2d', 'plot.min': '-10', 'plot.max': '10', rev: { axis: 'x', kind: 'rev' } } });
      await F.tool('revolution'); await sleep(3000); await rangeAB(F, '0', '1');
      const fresh = await revRows(F);
      await F.graph('2D');
      const zf = await zeros(F);
      await F.ctx.close();
      C.check('I4-02', 'the angle to degrees: the solid of revolution of sin(x) on 0..1 as a page opened anew', after.length > 0 && after.join(' | ') === fresh.join(' | '), { after, fresh });
      C.check('I4-03', 'the angle to degrees: "Zeros and extrema" of sin(x) as a page opened anew', !!z && z === zf, { after: z, fresh: zf });
    }
    // ---- I4-04 (A15)
    {
      const H = await open(browser, BASE, C, { numfmt: 'comma', store: { stats: { cols: 1, rows: [['4.500']], fmt: '.,' } } });
      await H.calc('1,234'); await H.calc('2,345');
      const part = async (n, sel) => { const e = (await H.page.evaluateHandle((a) => { const it = Array.from(document.querySelectorAll('.h-item')).find((x) => x._h && x._h.n === a[0]); return it && it.querySelector(a[1]); }, [n, sel])).asElement(); if (!e) return false; await e.scrollIntoViewIfNeeded(); await e.click(); return true; };
      await part(1, '.h-more'); await sleep(600); await H.sheetTap(/Select: sum and average/); await sleep(800);
      await part(2, '.h-expr'); await sleep(2500);
      await H.page.evaluate(() => { const b = document.querySelector('.hselbar .hs-more'); if (b) b.click(); }); await sleep(600);
      await H.sheetTap(/See them in the statistics/); await sleep(2500);
      const cells = await H.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open input')).map((i) => i.value).filter(Boolean).slice(0, 4));
      C.check('I4-04', 'a table of the statistics kept with "." read with ",": 1,234 and 2,345 of the history are 1,234 and 2,345', cells.indexOf('1,234') >= 0 && cells.indexOf('2,345') >= 0, { cells });
      await H.ctx.close();
    }
    // ---- I4-05 (WW-2): the box and the range typed with "," (through the page: what it keeps), then the app started with "."
    // ((2.2.1, stage 3, K4) until stage 3 the storage was given the values as they were shown with "," (no format with them): no code
    // can tell "1,5" kept under "," from a list under ".", so the case keeps them through the page, as a user does, and reads what it
    // kept. 815f20b7 and 780b83fe fail it as before: the page kept them as shown)
    {
      const plot = async (o) => {
        const H = await open(browser, BASE, C, o);
        await H.graph('2D'); await sleep(6000);
        const a = (await H.asks()).filter((r) => r.cmd === 'plot').map((r) => [r.exprs.join(';'), r.min, r.max]);
        await H.ctx.close();
        return a.length ? a[a.length - 1] : null;
      };
      const K = await open(browser, BASE, C, { numfmt: 'comma', store: { 'plot.mode': '2d' } });
      await K.graph('2D');
      await K.draw('x^2 + 1,5', ['-0,5', '2,5'], 6000);
      const kept = await K.kept(['plot.exprs', 'plot.min', 'plot.max']);
      await K.ctx.close();
      const after = await plot({ numfmt: 'dot', store: Object.assign({ 'plot.mode': '2d' }, kept) });
      const fresh = await plot({ numfmt: 'dot', store: { 'plot.exprs': 'x^2 + 1.5', 'plot.min': '-0.5', 'plot.max': '2.5', 'plot.mode': '2d' } });
      C.check('I4-05', 'the box and the range of the 2D graph kept with "," read with ".": the same graph', !!after && JSON.stringify(after) === JSON.stringify(fresh), { kept, after, fresh });
    }
    // ---- I4-06 (WW-2): the value of the converter typed with "," (through the page), read with "." (as I4-05)
    {
      const conv = async (o) => {
        const H = await open(browser, BASE, C, o);
        await H.tool('convert'); await sleep(6000);
        const v = await H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return Array.from(p.querySelectorAll('input')).slice(0, 2).map((i) => i.value).concat(Array.from(p.querySelectorAll('select')).slice(0, 2).map((s) => s.value)); });
        await H.ctx.close();
        return v;
      };
      const K = await open(browser, BASE, C, { numfmt: 'comma', store: { conv: { kind: 'Length' } } });
      await K.tool('convert'); await sleep(6000);
      await K.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const i = p.querySelector('input'); i.value = '1,5'; i.dispatchEvent(new InputEvent('input', { bubbles: true })); });
      await sleep(3000);
      const kept = await K.kept(['conv']);
      await K.ctx.close();
      const after = await conv(Object.assign({ numfmt: 'dot' }, { store: kept }));
      const fresh = await conv({ numfmt: 'dot', store: { conv: Object.assign({}, kept.conv && kept.conv.t ? kept.conv.t : kept.conv, { va: '1.5' }) } });
      C.check('I4-06', 'the value of the converter kept with "," read with ".": the same conversion', after[1] !== '' && after[1] === fresh[1], { kept, after, fresh });
    }
  } finally {
    await browser.close();
    if (C.errors.length) console.log('page errors:', C.errors.slice(0, 5));
    C.done();
  }
})();
