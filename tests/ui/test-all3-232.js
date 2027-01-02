// (2.3.1, fix/all-3-232, D-227) The rest of what was known to be wrong with ± , "where" and "to %", in the app.
//   AL1 y = a·a, then y/a has one error of a, and that of two when a is another since          AL2 a list, a complex number and two solutions keep each of their errors in #n
//   AL3 x + y where x = 5 ft in cm and y = 3 cm; x where x = log 8, 2; x = 1/8 to %             AL4 an error with no width says so, 90°±1 is asked, in the 10 languages
//   AL5 the answer (12±1)% tapped goes into the field as it is, and has its value                AL6 stdev and det of values with an error; the statistics leave such a line out, and say so
//   AL7 hours (3) is 3 h                                                                         AL-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-all3-232.js
const ARGS = require('../lib/testrun.cjs'), BASE = ARGS.base(8877);
const { enter } = require('./lib-enter.js');
const { chromium, sleep, counter, open } = require('./lib-invariants.js'), { startLines } = require('./lib-histline.js');
const C = counter('AL'), norm = (t) => String(t).replace(/[\u202f\u2009]/g, '').replace(/\s+/g, ' ').trim();
(async () => {
  const b = await chromium.launch();
  try {
    const q = await startLines(b, BASE, C), p = q.p;
    const lines = async (l) => { const bad = []; for (const [t, want] of l) { const r = norm(await q.line(t)); if (r !== want) bad.push([t, r, want]); } return bad; };
    let bad = await lines([['a = 12 m ± 1 m', '12.0±1.0 m'], ['y = a·a', '144±24 m²'], ['y/a', '12.0±1.0 m'], ['y − a·a', '0 m²'], ['z = y/a', '12.0±1.0 m'], ['z·a', '144±24 m²'], ['a = 5 m ± 1 m', '5.0±1.0 m'], ['y/a', '28.8±7.5 m']]);
    C.check('AL1', 'y = a·a, then y/a: one error of a, as long as a is what it was', !bad.length, bad);
    let n = (await q.lines()).length;
    bad = await lines([['x² = 4±0.1', 'x ≈ 2.000±0.025 or x ≈ −2.000±0.025'], [`#${n + 1} × 3`, '[6.000±0.075 −6.000±0.075]'], ['[1.234±0.0123, 2]', '[1.234±0.012 2]'], [`#${n + 3} × 3`, '[3.702±0.037 6]'], ['((3±0.123)+4i)/7', '0.429±0.018 + 0.571428571428571i'], [`#${n + 5} × 3`, '1.286±0.053 + 1.71428571428571i'],
      ['(1±0.1)+√2 i', '1.00±0.10 + 1.4142135623731i'], [`#${n + 7} × 3`, '3.00±0.30 + 4.2426406871193i']]);
    C.check('AL2', 'a list, a complex number and two solutions: each of their errors in #n', !bad.length, bad);
    bad = await lines([['x + y where x = 5 ft in cm and y = 3 cm', '155.4 cm'], ['x where x = log 8, 2', '3'], ['x² = 4 to %', 'x = 200% or x = −200%'] /* (L04, 2.6.0: in per cent, as asked; until then "to %" was left out) */, ['x = 1/8 to %', '(25/2)% = 12.5%'], ['x = 1/3 to %', '(100/3)% ≈ 33.3333333333333%']]);
    C.check('AL3', 'where with a conversion or a comma in a value, and a value given in %', !bad.length, bad);
    n = (await q.lines()).length;
    bad = await lines([['0.12±0.01 to %', '(12.0±1.0)%']]);
    await p.evaluate((n) => { document.getElementById('expr').value = ''; Array.from(document.querySelectorAll('#history .h-item')).find((x) => x.querySelector('.h-no').textContent.replace(/\D/g, '') === String(n)).querySelector('.h-res').click(); }, n + 1); await sleep(700); // text-ok: the number of a line
    const put = await p.evaluate(() => document.getElementById('expr').value), r5 = norm(await q.line(put + ' × 1'));
    C.check('AL5', 'the answer (12±1)% tapped has its value', !bad.length && /^0\.120±0\.010$/.test(r5), [bad, put, r5]);
    bad = await lines([['stdev(5±0.1, 6±0.2, 7)', '1.000±0.050'], ['det([1±0.1, 2; 3, 4])', '−2.00±0.40'], ['5±0.1', '5.00±0.10'], ['6', '6']]);
    const L = await q.lines(), of = (t) => String(L.filter((x) => x[1] === t).pop()[0]);
    await p.evaluate(() => { document.getElementById('expr').value = ''; (document.getElementById('hist-more') || document.getElementById('btn-hist')).click(); }); await sleep(800);
    await p.evaluate(() => { const x = Array.from(document.querySelectorAll('#sheet button, .sheet button')).find((e) => /Select lines/.test(e.textContent)); if (x) x.click(); }); await sleep(800); // text-ok: the page is in English here
    await p.evaluate((ns) => { for (const it of document.querySelectorAll('#history .h-item')) if (ns.includes(it.querySelector('.h-no').textContent.replace(/\D/g, ''))) it.dataset.pick = '1'; }, [of('5±0.1'), of('6')]); // text-ok: the number of a line
    for (const h of await p.locator('[data-pick]').all()) { await h.tap({ position: { x: 60, y: 12 } }); await sleep(400); }
    await p.evaluate(() => document.querySelector('.hs-more').click()); await sleep(800);
    await p.evaluate(() => { const x = Array.from(document.querySelectorAll('button')).find((e) => e.offsetParent && /See them in the statistics/.test(e.textContent)); if (x) x.click(); }); await sleep(1500); // text-ok: the page is in English here
    const toast = await p.evaluate(() => document.getElementById('toast').textContent), rows = (await q.H.kept(['stats'])).stats.rows;
    const cell = await p.evaluate(async () => { const e = document.querySelector('.panel.open .stat-data input'); e.focus(); e.value = '5±0.1'; e.dispatchEvent(new InputEvent('input', { bubbles: true })); await new Promise((r) => setTimeout(r, 1200)); return [e.getAttribute('aria-invalid'), /Row 1: enter a number/.test(document.querySelector('.panel.open').textContent)]; }); // text-ok: the page is in English here
    C.check('AL6', 'stdev and det of values with an error; the statistics leave them out and say so', !bad.length && /1 answers? that (?:are|is) not/.test(toast) && JSON.stringify(rows) === '[["6"]]' && cell[0] === 'true' && cell[1], [bad, toast, rows, cell]); // text-ok: the page is in English here
    const Q = await startLines(b, BASE, C), h3 = norm(await Q.line('hours (3)')), m3 = norm(await Q.line('mins (3) + 1 h'));
    C.check('AL7', 'hours (3) is 3 h', h3 === '3 h' && m3 === '1 h + 3 min', [h3, m3]);
    const said = [];
    for (const lang of ['en', 'ja', 'de', 'es', 'fr', 'it', 'pt-BR', 'id', 'ko', 'zh-TW']) {
      const g = (await open(b, BASE, C, { lang, w: 320, h: 640, settings: { angle: 'rad', natural: false } })).page;
      const type = async (t) => { await g.evaluate((t) => { const e = document.getElementById('expr'); e.focus(); e.value = t; e.setSelectionRange(t.length, t.length); e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t); await sleep(300); await enter(g, { press: () => g.keyboard.press('Enter'), after: 800 }); return g.evaluate(() => { const m = document.getElementById('msg'); return [m.textContent.trim(), m.scrollWidth <= m.clientWidth + 1]; }); };
      said.push([lang, await type('√(0±0.1)'), await type('90°±1')]); await g.context().close();
    }
    C.check('AL4', 'an error with no width says so, and 90°±1 is asked, in each language, in 320 px', said.length === 10 && said.every(([, a, c]) => a[0].includes('±') && a[1] && c[0].includes('90° ± 1°') && c[0].includes('90° ± 1%') && c[1]) && new Set(said.map((x) => x[1][0])).size === 10, said);
  } catch (e) { C.check('AL..', 'the test ran', false, String(e && e.stack || e).slice(0, 600)); }
  C.check('AL--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})();
