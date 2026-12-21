// I4 "fresh" (stage 0 of handoff/plan/refactor-prevention-221.md §4, QCalc実装2, 12-21): what the page keeps (answers worked out, samples,
// saved boxes) is right after a definition or a setting changed, and a value saved in one number format is the same value read in the
// other: the answer after the change is the answer of a page opened anew with it. With the app's engine (tests/server/dev_server.py).
//   I4-01 ff(x) := x, then 2x: the surface of the solid of revolution of ff on 0..1
//   I4-02 the angle unit changed to degrees: the volume of the solid of revolution of sin(x) on 0..1
//   I4-03 the angle unit changed to degrees: "Zeros and extrema" of sin(x) on −10..10
//   I4-04 a table of the statistics kept with "." read with ",", then 1,234 and 2,345 of the history sent to it (A15)
//   I4-05 the box and the range of the 2D graph typed with "," (kept by the page), read with "." (WW-2)
//   I4-06 the value of the converter typed with "," (kept by the page), read with "." (WW-2)
//   I4-07 (the owner 12-21 18:30) a memo of the calculation notes typed with ",", the format changed to "." in the running page, the memo
//         read again and worked on (the next calculation), and the app started again with "."
//   I4-08 the same for the draft of a form (the integral's boxes), its expression inserted and worked out
//   I4-09 the box and the range of the 2D graph and the value of the converter typed with ",", the format changed to "." in the running page:
//         shown with "." and drawn or converted as such (store.onFormat)
//   I4-10 the same for a size of the shapes (a circle's radius)
// Before the fixes: 780b83fe fails I4-01 (WW-4), I4-02 and I4-03 (WW-5), I4-05 and I4-06 (WW-2, left for the next version); 2fffed86
// fails I4-04 (A15) too.
// Not here yet (未実施): a change of the precision or the number format on the kept answers of the area, 3D and shape tools; the shapes,
// the sections and the solids from a profile kept in one format and read in the other.
// Run: BASE=http://127.0.0.1:8877/ node tests/ui/test-i4-fresh.js   (NODE_PATH with playwright; KNOWN=none: no case known)
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || 'http://127.0.0.1:8877/';
const C = counter('I4');
// (ONLY=I4-07,I4-08: those cases only)
const only = (...ids) => !process.env.ONLY || ids.some((id) => process.env.ONLY.split(',').includes(id));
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
    if (only('I4-01')) {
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
    if (only('I4-02', 'I4-03')) {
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
    if (only('I4-04')) {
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
    if (only('I4-05')) {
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
    if (only('I4-06')) {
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
    // ---- I4-07 (the owner 12-21 18:30): the notes: write, change the format, read, the next calculation
    if (only('I4-07')) {
      const lines = (H) => H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return Array.from(p.querySelectorAll('.note-line')).map((r) => [r.querySelector('input').value, r.querySelector('.note-res').textContent.replace(/\s+/g, ' ').trim()]); });
      const typeLine = (H, i, t) => H.page.evaluate(([i, t]) => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const inp = p.querySelectorAll('.note-line input')[i]; inp.value = t; inp.dispatchEvent(new InputEvent('input', { bubbles: true })); }, [i, t]);
      const wait = async (H, n) => { let l = []; for (let i = 0; i < 40; i++) { await sleep(500); l = await lines(H); if (l.length >= n && l.slice(0, n).every((x) => x[1] && !/…/.test(x[1]))) break; } return l.slice(0, n); };
      const H = await open(browser, BASE, C, { numfmt: 'comma', store: { notes: { memos: [{ id: 1, title: 'M', lines: ['', '', ''] }], cur: 1 } } });
      await H.tool('memo'); await sleep(1500);
      await typeLine(H, 0, '1,5 + 1'); await sleep(800); await typeLine(H, 1, '#1 * 2');
      const comma = await wait(H, 2);
      const fmt = await H.numfmt('dot');
      await H.tool('memo'); await sleep(1500);
      const read = await wait(H, 2);
      await typeLine(H, 1, '#1 * 3');
      const next = await wait(H, 2);
      const kept = await H.kept(['notes']);
      await H.ctx.close();
      const F = await open(browser, BASE, C, { numfmt: 'dot', store: kept });
      await F.tool('memo'); await sleep(1500);
      const again = await wait(F, 2);
      await F.ctx.close();
      const want = (a, b) => JSON.stringify(a.map(([l, r]) => [l, r.replace(/^= /, '')])) === JSON.stringify(b);
      C.check('I4-07', 'a memo typed with ",", the format changed to ".": read as "." and worked on, and so after a new start',
        fmt && want(comma, [['1,5 + 1', '2,5'], ['#1 * 2', '5']]) && want(read, [['1.5 + 1', '2.5'], ['#1 * 2', '5']]) && want(next, [['1.5 + 1', '2.5'], ['#1 * 3', '7.5']]) && JSON.stringify(again) === JSON.stringify(next),
        { fmt, comma, read, next, again });
    }
    // ---- I4-08: the draft of a form (∫ with its bounds): write, change the format, read, the next calculation
    if (only('I4-08')) {
      const openInt = (H) => H.page.evaluate(async () => {
        const wait = (ms) => new Promise((r) => setTimeout(r, ms));
        const tab = Array.from(document.querySelectorAll('#keypad [role=tab], .kp-tab, .tab')).find((t) => t.textContent.trim() === 'Calculus');
        if (tab) { tab.click(); await wait(500); }
        const k = Array.from(document.querySelectorAll('.key')).find((b) => b.textContent.trim() === '∫');
        if (!k) return false;
        k.click();
        return true;
      });
      const boxes = (H) => H.page.evaluate(() => Object.fromEntries(Array.from(document.querySelectorAll('.cf-box')).map((b) => [b.dataset.k, b.value])));
      const setBox = (H, k, v) => H.page.evaluate(([k, v]) => { const b = document.querySelector('.cf-box[data-k="' + k + '"]'); b.focus(); b.value = v; b.dispatchEvent(new InputEvent('input', { bubbles: true })); }, [k, v]);
      const closeIt = (H) => H.page.evaluate(() => { const b = Array.from(document.querySelectorAll('button[aria-label="Close"]')).find((x) => x.offsetParent && x.closest('.cf, #form, .cform, [class*="cf"]')); if (b) b.click(); return !!b; });
      const H = await open(browser, BASE, C, { numfmt: 'comma' });
      const opened = await openInt(H); await sleep(800);
      await setBox(H, 'f', 'x'); await sleep(300); await setBox(H, 'a', '0,5'); await sleep(300); await setBox(H, 'b', '1,5'); await sleep(1200);
      const typed = await boxes(H);
      const closed = await closeIt(H); await sleep(800);
      const fmt = await H.numfmt('dot');
      await openInt(H); await sleep(800);
      const read = await boxes(H);
      await H.page.evaluate(() => { const b = Array.from(document.querySelectorAll('button')).find((x) => x.offsetParent && /^Insert$/.test(x.textContent.trim())); if (b) b.click(); });
      await sleep(800);
      const field = await H.page.evaluate(() => document.getElementById('expr').value);
      const r = await H.calc(field);
      await H.ctx.close();
      C.check('I4-08', 'the boxes of a form typed with ",", the format changed to ".": read as ".", inserted and worked out',
        opened && closed && fmt && typed.a === '0,5' && read.a === '0.5' && read.b === '1.5' && read.f === 'x' && /0\.5/.test(field) && r.result === '1',
        { opened, closed, fmt, typed, read, field, result: r.result });
    }
    // ---- I4-09: the graph's box and range and the converter's value, the format changed in the running page
    if (only('I4-09')) {
      const H = await open(browser, BASE, C, { numfmt: 'comma', store: { 'plot.mode': '2d', conv: { kind: 'Length' } } });
      await H.graph('2D');
      await H.draw('x^2 + 1,5', ['-0,5', '2,5'], 6000);
      await H.tool('convert'); await sleep(4000);
      await H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const i = p.querySelector('input'); i.value = '1,5'; i.dispatchEvent(new InputEvent('input', { bubbles: true })); });
      await sleep(3000);
      const convComma = await H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return Array.from(p.querySelectorAll('input')).slice(0, 2).map((i) => i.value); });
      const fmt = await H.numfmt('dot');
      await H.tool('convert'); await sleep(4000);
      const convDot = await H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return Array.from(p.querySelectorAll('input')).slice(0, 2).map((i) => i.value); });
      await H.graph('2D');
      const box = await H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const f = Array.from(p.querySelectorAll('.plot-mode')).find((x) => x.offsetParent) || p; return [f.querySelector('textarea').value].concat(Array.from(f.querySelectorAll('.plot-range input')).filter((i) => i.offsetParent).map((i) => i.value)); });
      const n0 = (await H.asks()).length;
      await H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const f = Array.from(p.querySelectorAll('.plot-mode')).find((x) => x.offsetParent) || p; Array.from(f.querySelectorAll('button.btn.primary')).filter((b) => b.offsetParent)[0].click(); });
      await sleep(6000);
      const drawn = (await H.asks()).slice(n0).filter((r) => r.cmd === 'plot').map((r) => [r.exprs.join(';'), r.min, r.max]).pop() || null;
      await H.ctx.close();
      C.check('I4-09', 'the graph and the converter typed with ",", the format changed to "." in the running page: shown with "." and worked out so',
        fmt && convComma[0] === '1,5' && convDot[0] === '1.5' && convDot[1] === convComma[1].replace(',', '.') && JSON.stringify(box) === JSON.stringify(['x^2 + 1.5', '-0.5', '2.5']) && JSON.stringify(drawn) === JSON.stringify(['x^2 + 1.5', '-0.5', '2.5']),
        { fmt, convComma, convDot, box, drawn });
    }
    // ---- I4-10: a size of the shapes, the format changed in the running page
    if (only('I4-10')) {
      const size = (H) => H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const i = Array.from(p.querySelectorAll('input')).find((x) => x.offsetParent && /radius|Radius/.test(x.getAttribute('aria-label') || '')); return i ? i.value : null; });
      const rows = (H) => H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); return Array.from(p.querySelectorAll('.geo-row')).map((r) => r.textContent.replace(/\s+/g, ' ').trim()).slice(0, 2); });
      const H = await open(browser, BASE, C, { numfmt: 'comma', store: { shapes: { k: 'circle' } } });
      await H.tool('flat'); await sleep(1500);
      await H.page.evaluate(() => { const p = Array.from(document.querySelectorAll('.panel.open')).pop(); const i = Array.from(p.querySelectorAll('input')).find((x) => x.offsetParent && /radius|Radius/.test(x.getAttribute('aria-label') || '')); i.value = '1,5'; i.dispatchEvent(new InputEvent('input', { bubbles: true })); });
      await sleep(5000);
      const before = [await size(H), await rows(H)];
      const fmt = await H.numfmt('dot');
      await H.tool('flat'); await sleep(5000);
      const after = [await size(H), await rows(H)];
      await H.ctx.close();
      const norm = (r) => JSON.stringify(r).replace(/,(\d)/g, '.$1');
      C.check('I4-10', 'a radius of the shapes typed with ",", the format changed to "." in the running page: shown with "." and worked out so',
        fmt && before[0] === '1,5' && after[0] === '1.5' && before[1].length > 0 && norm(before[1]) === norm(after[1]), { fmt, before, after });
    }
  } finally {
    await browser.close();
    if (C.errors.length) console.log('page errors:', C.errors.slice(0, 5));
    C.done();
  }
})();
