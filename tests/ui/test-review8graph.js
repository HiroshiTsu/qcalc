// QCalc 2.2.1, fix/review8-graph: the graphs of the whole review of 12-21 (WW-3, WW-4, WW-5; handoff/reviews/qcalc-impl2-20261221-whole/
// review.md on review/qcalc-impl2-whole), with the app's engine (tests/server/dev_server.py, the engine under qemu) and its page:
//   GR01–GR04 (WW-3) a line or a range of a graph that defines a name or changes something is not drawn, a note says so, and nothing is
//             defined (zv := x^2 drawn: zv was 99.55…; x + save(7, "zq"): zq was 7; a range save(2, "zr"); the 3D box zw := x + y)
//   GR05      (WW-3) y = x^2 and x = 2 are drawn as before, with no note
//   GR06      (WW-4) ff(x) := x, then ff(x) := 2x: the surface of the solid of revolution of ff on 0..1 is that of 2x (2√5 π ≈ 14.05; it
//             stayed 2√2 π ≈ 8.886, the arc of the old ff)
//   GR07      (WW-5) sin(x) drawn in radians, the angle chip to DEG, the graph opened again: drawn again in degrees, and "Zeros and
//             extrema" gives the one zero x = 0 of sin(x°) on −10..10 (it gave "zero x = 0" 7 times and min (−5π/2, −0.13665)…)
//   GR08      (WW-5) the 3D graph is drawn again in degrees too
//   GR09      (WW-5) the solid of revolution of sin(x) on 0..1 worked out again in degrees: π∫sin²(x°) dx ≈ 0.000318975 (≈ 0.8566 in radians),
//             and the crossing points of the area tools those of sin(x°) (they stayed −3π … 3π of radians until fix/review8-graph's second step)
//   GR10      (CN-1, the reviewer's of 12-21 14:30) a table of the calculation notes with the cells qn7 := 5, 2 + save(9, "qn8"), 3, 4: its
//             column seen in the statistics defines neither qn7 nor qn8 (they were 5 and 9)
// Run: BASE=http://127.0.0.1:8877/ node tests/ui/test-review8graph.js   (NODE_PATH with playwright; ONLY=CN-1 or WW-3, WW-4, WW-5: those alone)
const { chromium, sleep, counter, open } = require('./lib-review210.js');
const BASE = process.env.BASE || 'http://127.0.0.1:8877/';
const C = counter();
const run = (g) => !process.env.ONLY || process.env.ONLY.split(',').indexOf(g) >= 0;
const panelText = (page) => page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return p ? p.textContent.replace(/\s+/g, ' ') : ''; });
async function watch(page) {
  await page.evaluate(() => {
    window.__plots = [];
    const of = window.fetch;
    window.fetch = function (u, o) { try { if (o && o.body && /"cmd":"plot/.test(String(o.body))) { const b = JSON.parse(o.body); window.__plots.push({ cmd: b.cmd, exprs: b.exprs, angle: b.opts && b.opts.angle }); } } catch (e) { } return of.apply(this, arguments); };
  });
}
const plots = (page) => page.evaluate(() => window.__plots.slice());
const back = (page) => page.evaluate(async () => { const wait = (ms) => new Promise((r) => setTimeout(r, ms)); for (let i = 0; i < 8 && document.querySelector('.panel.open'); i++) { window.qalcBack(); await wait(300); } });
async function graph(page, ms) { await back(page); await page.evaluate(() => Array.from(document.querySelectorAll('#drawer button')).find((x) => /Graph/.test(x.textContent)).click()); await sleep(ms || 8000); }
// the box of the open graph (2D or 3D, the one shown) and its range, then Draw
async function draw(page, box, range, ms) {
  await page.evaluate(([box, range]) => {
    const p = Array.from(document.querySelectorAll('.panel.open')).pop();
    const f = Array.from(p.querySelectorAll('.plot-mode')).find((x) => x.offsetParent) || p;
    const ta = f.querySelector('textarea'); ta.value = box; ta.dispatchEvent(new InputEvent('input', { bubbles: true }));
    if (range) { const ins = Array.from(f.querySelectorAll('.plot-range input')).filter((i) => i.offsetParent); range.forEach((v, i) => { ins[i].value = v; ins[i].dispatchEvent(new InputEvent('input', { bubbles: true })); }); }
    Array.from(f.querySelectorAll('button')).find((b) => /^Draw$/.test(b.textContent.trim()) && b.offsetParent).click();
  }, [box, range || null]);
  await sleep(ms || 9000);
}
const msgOf = (page) => page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return Array.from(p.querySelectorAll('.form-hint')).filter((x) => x.offsetParent).map((x) => x.textContent).join(' | '); });
const legendOf = (page) => page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return Array.from(p.querySelectorAll('.legend span')).filter((x) => !x.hidden && x.offsetParent).map((x) => x.textContent); });
async function mode3d(page) { await page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); Array.from(p.querySelectorAll('.seg button')).find((b) => /^3D/.test(b.textContent.trim())).click(); }); await sleep(6000); }
const defined = async (H, name) => { const r = await H.calc(name); return r.result; };

(async () => {
  const browser = await chromium.launch();
  try {
    // ---- WW-3
    if (run('WW-3')) {
      const H = await open(browser, BASE, C, { store: { 'plot.exprs': 'x^2', 'plot.mode': '2d' } });
      await watch(H.page);
      await graph(H.page);
      await draw(H.page, 'zv := x^2\ny = x^2\nx = 2');
      const m1 = await msgOf(H.page), l1 = await legendOf(H.page), s1 = (await plots(H.page)).map((r) => r.exprs.join(';')).join(' / ');
      await draw(H.page, 'x + save(7, "zq")');
      const m2 = await msgOf(H.page);
      await draw(H.page, 'x^2', ['save(2, "zr")', '5']);
      const m3 = await msgOf(H.page);
      const sent = (await plots(H.page)).map((r) => r.exprs.join(';') + (r.cmd === 'plot3d' ? ' (3d)' : ''));
      const zv = await defined(H, 'zv'), zq = await defined(H, 'zq'), zr = await defined(H, 'zr');
      C.check('GR01', 'zv := x^2 in the 2D box: not drawn, noted, zv not defined; y = x^2 and x = 2 drawn',
        /zv := x\^2/.test(m1) && /define/i.test(m1) && l1.some((t) => /x\^2|x²/.test(t)) && l1.some((t) => /x = 2/.test(t)) && !/\d/.test(String(zv)) && !/zv :=/.test(s1),
        { m1, l1, zv, sent: s1 });
      C.check('GR02', 'x + save(7, "zq"): not drawn, noted, zq not defined', /save\(7/.test(m2) && String(zq).trim() !== '7' && !sent.some((t) => /save\(7/.test(t)), { m2, zq });
      C.check('GR03', 'the range save(2, "zr"): not drawn, noted, zr not defined', /save\(2/.test(m3) && String(zr).trim() !== '2', { m3, zr, sent });
      await graph(H.page);
      await mode3d(H.page);
      await draw(H.page, 'zw := x + y\nsin(x) cos(y)', null, 15000);
      const m4 = await msgOf(H.page), sent3 = (await plots(H.page)).filter((r) => r.cmd === 'plot3d').map((r) => r.exprs.join(';'));
      const zw = await defined(H, 'zw');
      C.check('GR04', 'zw := x + y in the 3D box: not drawn, noted, zw not defined; sin(x) cos(y) drawn', /zw := x \+ y/.test(m4) && !/\d/.test(String(zw)) && sent3.some((t) => /sin\(x\)/.test(t)) && !sent3.some((t) => /zw/.test(t)), { m4, zw, sent3 });
      await H.ctx.close();
    }
    if (run('WW-3')) {
      const H = await open(browser, BASE, C, { store: { 'plot.exprs': 'x^2', 'plot.mode': '2d' } });
      await graph(H.page);
      await draw(H.page, 'y = x^2\nx = 2');
      const m = await msgOf(H.page), l = await legendOf(H.page);
      C.check('GR05', 'y = x^2 and x = 2: drawn as before, no note', !/define/i.test(m) && l.some((t) => /x\^2|x²/.test(t)) && l.some((t) => /x = 2/.test(t)), { m, l });
      await H.ctx.close();
    }
    // ---- WW-4
    if (run('WW-4')) {
      const H = await open(browser, BASE, C, { store: { 'plot.exprs': 'ff(x)', 'plot.mode': '2d', rev: { axis: 'x', kind: 'rev' } } });
      const rev = async () => {
        await H.tool('revolution'); await sleep(3000);
        await H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); for (const [l, v] of [['from x =', '0'], ['to x =', '1']]) { const i = p.querySelector('input[aria-label="' + l + '"]'); i.value = v; i.dispatchEvent(new InputEvent('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })); } });
        let t = '';
        for (let i = 0; i < 60; i++) { await sleep(1000); t = await H.page.evaluate(() => { const b = document.querySelector('.panel.open .rev-box'); return b ? b.textContent.replace(/\s+/g, ' ') : ''; }); if (/Surface area \(curved surfaces\)[^≈]*≈ [\d ]+\d/.test(t)) break; }
        const m = /Surface area \(curved surfaces\)[^≈]*≈ ([\d .]+\d)/.exec(t);
        return m ? Number(m[1].replace(/ /g, '')) : NaN;
      };
      await H.calc('ff(x) := x');
      const s1 = await rev();
      await H.calc('ff(x) := 2x');
      const s2 = await rev();
      C.check('GR06', 'ff defined again: the surface of the solid of ff is that of 2x (2√5 π), not of the old ff (2√2 π)', Math.abs(s1 - 4.4428829) < 1e-5 && Math.abs(s2 - 14.049629) < 1e-4, { s1, s2 });
      await H.ctx.close();
    }
    // ---- WW-5
    if (run('WW-5')) {
      const H = await open(browser, BASE, C, { store: { 'plot.exprs': 'sin(x)', 'plot.mode': '2d', 'plot.min': '-10', 'plot.max': '10' } });
      await watch(H.page);
      await graph(H.page);
      const n1 = (await plots(H.page)).length;
      await back(H.page);
      await H.page.evaluate(() => document.getElementById('chip-angle').click()); await sleep(800);
      const chip = await H.page.evaluate(() => document.getElementById('chip-angle').textContent);
      await graph(H.page, 12000);
      const after = (await plots(H.page)).slice(n1);
      await H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); Array.from(p.querySelectorAll('button')).find((b) => /^Calculus/.test(b.textContent.trim())).click(); });
      await sleep(600);
      await H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); Array.from(p.querySelectorAll('button')).find((b) => /^Zeros and extrema$/.test(b.textContent.trim())).click(); });
      let chips = '';
      for (let i = 0; i < 60; i++) { await sleep(1000); chips = await H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return Array.from(p.querySelectorAll('.area-cross')).map((x) => x.textContent).join(' | '); }); if (/zero|No zero|none/i.test(chips)) break; }
      C.check('GR07', 'the angle to DEG: the 2D graph drawn again in degrees; its zeros and extrema those of sin(x°)',
        chip === 'DEG' && after.some((r) => r.cmd === 'plot' && r.angle === 'deg') && (chips.match(/zero x = 0/g) || []).length === 1 && !/π/.test(chips), { chip, after, chips });
      // the 3D graph
      await H.page.evaluate(() => document.getElementById('chip-angle').click()); await sleep(800); // (DEG → GRA)
      await H.page.evaluate(() => { const c = document.getElementById('chip-angle'); for (let i = 0; i < 2 && c.textContent !== 'RAD'; i++) c.click(); }); await sleep(800);
      await graph(H.page);
      await mode3d(H.page);
      await draw(H.page, 'sin(x) cos(y)', null, 15000);
      const n3 = (await plots(H.page)).length;
      await back(H.page);
      await H.page.evaluate(() => document.getElementById('chip-angle').click()); await sleep(800);
      await graph(H.page, 15000);
      const after3 = (await plots(H.page)).slice(n3);
      C.check('GR08', 'the angle to DEG: the 3D graph drawn again in degrees', after3.some((r) => r.cmd === 'plot3d' && r.angle === 'deg'), { after3 });
      await H.ctx.close();
    }
    if (run('WW-5')) {
      const H = await open(browser, BASE, C, { store: { 'plot.exprs': 'sin(x)', 'plot.mode': '2d', rev: { axis: 'x', kind: 'rev' } } });
      const vol = async () => {
        let t = '';
        for (let i = 0; i < 60; i++) { await sleep(1000); t = await H.page.evaluate(() => { const b = document.querySelector('.panel.open .rev-box'); return b ? b.textContent.replace(/\s+/g, ' ') : ''; }); if (/Volume[^≈]*≈ [\d .]+\d/.test(t)) break; }
        const m = /Volume[^≈]*≈ ([\d .]+\d(?:\s*×\s*10[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)?)/.exec(t);
        return m ? m[1] : t.slice(0, 200);
      };
      await H.tool('revolution'); await sleep(3000);
      await H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); for (const [l, v] of [['from x =', '0'], ['to x =', '1']]) { const i = p.querySelector('input[aria-label="' + l + '"]'); i.value = v; i.dispatchEvent(new InputEvent('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })); } });
      const v1 = await vol();
      await back(H.page);
      await H.page.evaluate(() => document.getElementById('chip-angle').click()); await sleep(800);
      await H.tool('revolution'); await sleep(15000);
      const v2 = await vol();
      const cross = await H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return Array.from(p.querySelectorAll('.area-cross')).map((x) => x.textContent).join(' | '); });
      const num = (s) => { const m = /^([\d .]+\d)(?:\s*×\s*10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+))?/.exec(String(s)); if (!m) return NaN; const e = m[2] ? Number(Array.from(m[2], (c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c) >= 0 ? '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c) : '-').join('')) : 0; return Number(m[1].replace(/ /g, '')) * 10 ** e; };
      C.check('GR09', 'the angle to DEG: the solid of revolution of sin(x) on 0..1 worked out again in degrees', Math.abs(num(v1) - 0.85663580) < 1e-6 && Math.abs(num(v2) - 0.000318975182) < 1e-9 && !/3[.,]1416/.test(cross), { v1, v2, cross });
      await H.ctx.close();
    }
    // ---- CN-1
    if (run('CN-1')) {
      const table = { cols: [{ n: 'A', f: '' }], rows: [['qn7 := 5'], ['2 + save(9, "qn8")'], ['3'], ['4']] };
      const H = await open(browser, BASE, C, { store: { notes: { memos: [{ id: 1, title: 'T', lines: [], kind: 'table', table }], cur: 1 } } });
      await H.tool('memo'); await sleep(8000);
      await H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); p.querySelector('.note-col').click(); });
      await sleep(1200);
      const acts = await H.page.evaluate(() => Array.from(document.querySelectorAll('#sheet button')).map((b) => b.textContent));
      await H.page.evaluate(() => Array.from(document.querySelectorAll('#sheet button')).find((b) => /See it in the statistics/.test(b.textContent)).click());
      await sleep(10000);
      const stats = await panelText(H.page);
      const qn7 = await defined(H, 'qn7'), qn8 = await defined(H, 'qn8');
      C.check('GR10', 'a column of the notes with qn7 := 5 and 2 + save(9, "qn8") seen in the statistics: neither defined', String(qn7).trim() !== '5' && String(qn8).trim() !== '9' && acts.some((a) => /statistics/.test(a)),
        { qn7, qn8, acts, stats: stats.slice(0, 300) });
      await H.ctx.close();
    }
  } finally {
    await browser.close();
    if (C.errors.length) console.log('page errors:', C.errors.slice(0, 5));
    C.done();
  }
})();
