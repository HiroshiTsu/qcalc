// QCalc 2.2.1 (fix/low-221, QCalc実装3): small faults found by reading the whole source (handoff/reviews/qcalc-impl3-all.md).
//   LO01 (KD-1) the graph, another kind of line chosen, then something typed in the box: "Undo" is not offered any more (until then it put the
//        text of before over what was typed); with nothing typed, Undo as before
//   LO02 (CL-1) the table of the notes: a column renamed, or added, with the name of another one gets another name (qty_2), and the formula goes on
//        using the first (until then the formula took one of the two without a word)
//   LO03 (MW-1) the words of a formula for a screen reader separate the arguments as the number format of now (max of 1.5, 2; 1,5; 2)
//   LO-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-low221.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('LO');
(async () => {
  const browser = await chromium.launch();
  const set = (H, sel, k, v) => H.page.evaluate(([sel, k, v]) => { const x = Array.from(document.querySelectorAll('.panel.open')).pop().querySelectorAll(sel)[k]; x.value = v; x.dispatchEvent(new Event('input', { bubbles: true })); }, [sel, k, v]);
  try {
    let H = await open(browser, BASE, C, {});
    await H.graph('2d'); await sleep(800);
    const ta = () => H.page.evaluate(() => document.querySelector('.panel.open textarea').value);
    const kind = (k) => H.page.evaluate((k) => document.querySelectorAll('.panel.open .plot-kinds button')[k].click(), k);
    const undo = () => H.page.evaluate(() => { const t = document.getElementById('toast'), b = t.querySelector('button'); if (!b || !t.classList.contains('show')) return false; b.click(); return true; });
    await set(H, 'textarea', 0, 'x^3'); await sleep(300); await kind(3); await sleep(500);
    const u1 = await undo(); await sleep(400); const t1 = await ta();
    await kind(3); await sleep(500); await set(H, 'textarea', 0, 'x^2 + y^2 = 9'); await sleep(300);
    const u2 = await undo(); await sleep(400); const t2 = await ta();
    C.check('LO01', 'Undo of the example: the text of before; not over what was typed since', u1 && t1 === 'x^3' && t2 === 'x^2 + y^2 = 9' && !u2, { u1, t1, u2, t2 });
    await H.ctx.close();

    const T = { cols: [{ n: 'qty', f: '' }, { n: 'price', f: '' }, { n: 'sum', f: 'qty × price' }], rows: [['3', '100', '']] };
    H = await open(browser, BASE, C, { store: { notes: { memos: [{ id: 1, title: 'T', lines: [''], kind: 'table', table: T }], cur: 1 } } });
    await H.tool('memo'); await sleep(1500);
    const cols = () => H.page.evaluate(() => Array.from(document.querySelectorAll('.panel.open .note-col')).map((b) => (b.querySelector('.note-col-n') || {}).textContent + '|' + ((b.querySelector('.note-col-f') || {}).textContent || '')));
    const cell = () => H.page.evaluate(() => document.querySelector('.panel.open tbody .note-fx').textContent);
    const name = async (v) => { await H.page.evaluate((v) => { const i = document.querySelector('#sheet.open input'); i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); const b = document.querySelectorAll('#sheet.open button'); Array.from(b).find((x) => x.classList.contains('accent') || x.classList.contains('primary')).click(); }, v); await sleep(1200); };
    await H.page.evaluate(() => document.querySelectorAll('.panel.open .note-col')[1].click()); await sleep(500);
    await H.page.evaluate(() => document.querySelectorAll('#sheet.open button')[0].click()); await sleep(500);
    await name('qty');
    const renamed = [await cols(), await cell()];
    await H.page.evaluate(() => document.querySelectorAll('.panel.open .tool-tbl-btns button')[1].click()); await sleep(500);
    await name('qty');
    const added = [await cols(), await cell()];
    C.check('LO02', 'a column with the name of another one gets another name, the formula is still 3 × 100', renamed[0].join() === 'qty|,qty_2|,sum|= qty × qty_2' && renamed[1] === '300' && added[0][3] === 'qty_3|' && added[1] === '300', { renamed, added });
    await H.ctx.close();

    H = await open(browser, BASE, C, {});
    const words = () => H.page.evaluate(() => window.qalcMathWords('max(1.5, 2)'));
    const w1 = await words(); await H.numfmt('comma'); await sleep(500); const w2 = await words(); await H.numfmt('dot'); await sleep(500); const w3 = await words();
    C.check('LO03', 'the words of max(1.5, 2) with "." and with ","', /1\.5, 2$/.test(w1) && /1,5; 2$/.test(w2) && w3 === w1, { w1, w2, w3 });
    await H.ctx.close();
  } catch (e) { C.check('LO..', String(e && e.stack || e).slice(0, 500), false); }
  C.check('LO--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
