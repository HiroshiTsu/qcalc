// QCalc 2.2.1 (fix/bare-check-221, NG-424 to NG-428): the values after a comma of a function without brackets, log 8, 2, read the same everywhere on the page.
//   BA01 the preview and = give the same value: 2.2.0's, but those said in the table
//   BA02 the natural display draws the function that is worked out
//   BA03 a line of the history used again: log #1, 2 with #1 = 8 is 3, as log 8, 2 (NG-427: the value was put in in brackets and the 2 was left beside it); ans too
//   BA04 the graph of log x, 2 typed in the field is that of log(x, 2) (in the box of the graph itself a comma parts two graphs, as in 2.2.0)
//   BA05 the textbook input: log 8 , 2 typed there is log(8, 2) (NG-428)
//   BA06 what can be read in two ways is said, nothing is worked out: atan2 1, -2! (NG-425)
//   BA07 German: log 8; 2 and gcd 12 + 6; 18
// Run: NODE_PATH=… node tests/ui/test-bareargs221.js http://127.0.0.1:PORT/
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('BA'), last = (t) => String(t).replace(/[\s\u202f\u00a0]+/g, ' ').split(/[=≈]/).pop().trim();
const SAME = [['log 8, 2', '3'], ['gcd 12, 18', '6'], ['mean 4, 6, 10', '6.66666666666667'], ['log 8, 2 + 1', '4'], ['gcd 12 + 6, 18', '18'], ['mod 7 + 1, 3 + 1', '3'], ['|log 7 + 1, 2|', '3'], ['root 27, 3', '3'], ['(max 3, 5) × 2', '10'], ['integrate x^2, 0, 1', '0.333333333333333'], ['log 8, 2 to fraction', '3']];
const typed = (H, v) => H.page.evaluate((v) => { const x = document.getElementById('expr'); x.focus(); x.value = v; x.setSelectionRange(v.length, v.length); x.dispatchEvent(new InputEvent('input', { bubbles: true })); }, v);
const seen = (H) => H.page.evaluate(() => ({ pre: document.getElementById('preview').innerText, drawn: document.getElementById('mathview').textContent.replace(/[\s\u200b]+/g, ''), expr: document.getElementById('expr').value }));
(async () => {
  const browser = await chromium.launch();
  try {
    const H = await open(browser, BASE, C, { settings: { angle: 'rad', natural: true } }), bad = [], drawn = [];
    // (2.5 s after the start the page asks for the lists of names, once; under qemu the engine writes the units for 1.5 s and answers nothing else meanwhile, and the answer under what is typed then comes
    // that much later. In 2.2.0 too. So the lists first, and an answer after them)
    for (let i = 0; i < 60 && (await H.asks()).filter((a) => a.cmd === 'catalog').length < 3; i++) await sleep(200);
    await typed(H, '1 + 1'); for (let i = 0; i < 60 && last((await seen(H)).pre) !== '2'; i++) await sleep(200);
    for (const [t, v] of SAME) {
      await typed(H, t); await sleep(900);
      const s = await seen(H), r = await H.calc(t);
      if (last(s.pre).replace(/ /g, '') !== v || last(r.result) !== v) bad.push([t, v, s.pre, r.result, r.msg]);
      drawn.push(s.drawn);
    }
    C.check('BA01', SAME.length + ' expressions: the preview and =', !bad.length, bad.slice(0, 6));
    C.check('BA02', 'drawn as they are worked out', /log2\(8\)/.test(drawn[0]) && /gcd.*12.*18/.test(drawn[1]) && /12\s*\+\s*6.*18/.test(drawn[4]), drawn.slice(0, 5));
    const eight = await H.calc('5 + 3'), n = (await H.lines()).pop().n, a = await H.calc('log ans, 2'), b = await H.calc('log #' + n + ', 2'), d = await H.calc('max #' + n + ', 5');
    C.check('BA03', 'a line used again', last(eight.result) === '8' && last(a.result) === '3' && last(b.result) === '3' && last(d.result) === '8', [n, a.result, b.result, d.result]);
    const two = await H.calc('atan2 1, -2!');
    C.check('BA06', 'two ways, said', !two.added && /two ways.*atan2\(1, -2!\).*atan2\(1, -2\)!/.test(two.msg), two.msg);
    await H.back(); await typed(H, 'log x, 2'); await sleep(700); await H.page.evaluate(() => { window.__asks.length = 0; document.getElementById('plotbtn').click(); }); await sleep(5000);
    const g = JSON.stringify(await H.asks());
    C.check('BA04', 'the graph of log x, 2 is one curve, of log(x, 2)', /log\(x, ?2\)/.test(g) && !/log\(x\)/.test(g), g.slice(0, 500));
    const G = await open(browser, BASE, C, { settings: { angle: 'rad', numfmt: 'comma' } });
    const g1 = await G.calc('log 8; 2'), g2 = await G.calc('gcd 12 + 6; 18'), g3 = await G.calc('mean 2,5; 3,5');
    C.check('BA07', 'a decimal comma', [g1, g2, g3].map((r) => last(r.result)).join() === '3,18,3', [g1.result, g2.result, g3.result]);
    const M = await open(browser, BASE, C, { settings: { angle: 'rad', natural: true, textbook: true } });
    await sleep(1500);
    const mf = await M.page.evaluate(() => { const m = document.getElementById('mlfield'); if (!m) return false; m.focus(); return true; });
    if (mf) { await M.page.evaluate(() => { const m = document.getElementById('mlfield'); m.setValue('\\log 8,2'); m.dispatchEvent(new InputEvent('input', { bubbles: true })); }); await sleep(1200); }
    const m = await M.page.evaluate(() => ({ latex: (document.getElementById('mlfield') || { getValue: () => '' }).getValue('latex'), expr: document.getElementById('expr').value, pre: document.getElementById('preview').innerText }));
    C.check('BA05', 'the textbook input', m.expr.replace(/\s/g, '') === 'log(8,2)' && last(m.pre) === '3', m);
  } catch (e) { C.check('BA..', String(e && e.stack || e).slice(0, 500), false); }
  C.check('BA--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
