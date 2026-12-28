// (2.3.2, fix/more-3h-232, ER) The errors of a ± b in the app: each one source, with all its digits in what is worked out next, and an answer that can be read.
//   ER11 90 min ± 5 min is in one unit, and #n × 2 of it has its ±          ER12 a := 12 m ± 1 m: a·a, a², 3a, a/2 m have an answer, a·a that of a²; f(x) of a value with a unit
//   ER13 #n · #n is that of #n²; (5±0.1)/(3±0.2), then #n × 300, is 500±35, also after the line was edited
//   ER18 the same of the memory: M+, 300 × MR
//   ER19 the calculation notes: w = 12 m ± 1 m, then w·w; two names with the same value are two
//   ER14 no name that the page gives an error is shown (the reading above the field, the answers)
//   ER15 5 N·m ± 0.1 N·m, 100 km ÷ 60±5 km/h, |a − b| in the field and in the textbook input       ER16 5 kg ± 0.1 is asked about, in English and Japanese
//   ER17 5±0.1±0.2: that the errors are added up is said, in the 10 languages                       ER-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-spread232.js
const ARGS = require('../lib/testrun.cjs'), BASE = ARGS.base(8877);
const { chromium, sleep, counter, open } = require('./lib-invariants.js'), { startLines } = require('./lib-histline.js');
const C = counter('ER');
const NOTES = [['w = 12 m ± 1 m', '12.0±1.0 m'], ['w·w', '144±24 m²'], ['w/2 m', '6.00±0.50'], ['q = (5±0.1)/(3±0.2)', '1.67±0.12'], ['q × 300', '500±35'], ['q − q', '0'], ['p = w × 3', '36.0±3.0 m'], ['p/w', '3'], ['v = 12 m ± 1 m', '12.0±1.0 m'], ['w·v', '144±17 m²'], ['90 min ± 5 min', '90.0±5.0 min'], ['ans + ans', '180±10 min']];
const norm = (t) => String(t).replace(/[\u202f\u2009]/g, '').replace(/\s+/g, ' ').trim();
(async () => {
  const b = await chromium.launch();
  try {
    const q = await startLines(b, BASE, C), p = q.p, same = (l) => l.filter((x) => norm(x[1]) !== x[2]);
    const lines = async (l) => { const out = []; for (const [t, want] of l) out.push([t, await q.line(t), want]); return same(out); };
    let bad = await lines([['90 min ± 5 min', '90.0±5.0 min'], ['#1 × 2', '180±10 min'], ['1 h 30 min ± 5 min', '90.0±5.0 min'], ['(5.8±0.5) min', '5.80±0.50 min']]);
    C.check('ER11', 'a time with an error is in one unit, and the next line has its error', !bad.length, bad);
    bad = await lines([['a := 12 m ± 1 m', '12.0±1.0 m'], ['a·a', '144±24 m²'], ['a²', '144±24 m²'], ['3a', '36.0±3.0 m'], ['a/2 m', '6.00±0.50'], ['x^2 = a²', 'x ≈ 12.0±1.0 m or x ≈ −12.0±1.0 m'], ['vol = a·a', '144±24 m²'], ['vol/12 m', '12.0±2.0 m'], ['a = 5 m ± 0.1 m', '5.00±0.10 m'], ['a·a', '25.0±1.0 m²'], ['a = 12 m ± 1 m', '12.0±1.0 m'], ['t := 12±1', '12.0±1.0'], ['t·t', 't² ≈ 144±24'], ['f(x) := x·√(x)', '"\\x*sqrt(\\x)"'], ['f(12 m ± 1 m)', '41.6±5.2 m × √(1 m)'], ['x·√(x) where x = 1.2×10^4 ± 240', '1314534±39436']]);
    C.check('ER12', 'a variable and the value of a function with an error: one source', !bad.length, bad);
    const n = (await q.lines()).length;
    bad = await lines([['12±1', '12.0±1.0'], [`#${n + 1}·#${n + 1}`, '144±24'], [`#${n + 1}²`, '144±24'], [`#${n + 1} − #${n + 1}`, '0'], ['(5±0.1)/(3±0.2)', '1.67±0.12'], [`#${n + 5} × 300`, '500±35'], ['ans/300 × 3', '5.00±0.35']]);
    await q.edit(n + 5, '(5±0.1)/(3±0.3)'); await sleep(800);
    const after = (await q.lines()).find((x) => x[0] === n + 6);
    C.check('ER13', 'a line used twice, and with all its digits, also after it was edited', !bad.length && !!after && after[2] === '500±51', [bad, after]);
    const M = await open(b, BASE, C, { lang: 'en', w: 411, h: 926, settings: { memkeys: true, natural: false } }), g0 = M.page, press = (k) => g0.evaluate((k) => { const x = Array.from(document.querySelectorAll('#memrow .key')).find((e) => e.textContent.trim() === k); x.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); x.dispatchEvent(new PointerEvent('pointerup', { bubbles: true })); x.click(); }, k); // text-ok: the signs of the keys
    await g0.fill('#expr', '(5±0.1)/(3±0.2)'); await sleep(400); await press('M+'); await sleep(2500); await g0.fill('#expr', '300×'); await press('MR'); await sleep(2000);
    const mem = await g0.evaluate(() => [document.getElementById('expr').value, document.getElementById('preview').textContent.trim()]);
    C.check('ER18', 'the memory has all the digits too: M+, 300 × MR', norm(mem[1]) === '≈ 500±35', mem);
    // (what is read of the field, while it is typed)
    const typed = async (t) => { await p.evaluate((t) => { const e = document.getElementById('expr'); e.focus(); e.value = t; e.setSelectionRange(t.length, t.length); e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t); await sleep(1500); return p.evaluate(() => [document.querySelector('.parsed-row') ? document.querySelector('.parsed-row').textContent : document.getElementById('parsed').textContent, document.getElementById('preview').textContent].map((x) => x.replace(/\s+/g, ' ').trim())); };
    const shown = []; for (const t of ['a·a', `#${n + 1}·#${n + 1}`, '|(18.3±1) × (9.42±0.1)|', 'f(12 m ± 1 m)']) shown.push(await typed(t));
    C.check('ER14', 'no name that the page gives an error is shown', shown.every((x) => !/err\d|0E\d/.test(x.join(' ')) && /±/.test(x[1])), shown);
    const field = await lines([['5 N·m ± 0.1 N·m', '5.00±0.10 J'], ['100 km ÷ 60±5 km/h', '1.67±0.14 h'], ['|(5±1) m − (8±1) m|', '3.0±1.4 m'], ['√((5±0.1) m²)', '2.236±0.022 m']]);
    const T = await open(b, BASE, C, { lang: 'en', w: 411, h: 926, settings: { natural: true, angle: 'rad' } }), book = [];
    for (const [t, want] of [['5 N·m ± 0.1 N·m', '5.00±0.10 J'], ['100 km / 2 h ± 0.1 h', '50.0±2.5 km/h']]) { const r = norm((await T.calc(t)).result); if (r !== want) book.push([t, r, want]); }
    C.check('ER15', 'an error after a unit of several parts, in the field and in the textbook input', !field.length && !book.length, [field, book]);
    const asked = [], told = [];
    for (const lang of ['en', 'ja', 'de', 'es', 'fr', 'it', 'pt-BR', 'id', 'ko', 'zh-TW']) {
      const L = await open(b, BASE, C, { lang, w: 411, h: 926, settings: { angle: 'rad', natural: false } }), g = L.page;
      const put = async (t) => { await g.evaluate((t) => { const e = document.getElementById('expr'); e.focus(); e.value = t; e.setSelectionRange(t.length, t.length); e.dispatchEvent(new InputEvent('input', { bubbles: true })); }, t); await sleep(1600); return g.evaluate(() => document.getElementById('msg').textContent.replace(/\s+/g, ' ').trim()); };
      const m = await put('5±1±2'); told.push([lang, m]);
      if (lang === 'en' || lang === 'ja') asked.push(await put('5 kg ± 0.1 × 2'));
      await g.context().close();
    }
    const N = await open(b, BASE, C, { lang: 'en', w: 411, h: 926, settings: { natural: false }, store: { notes: { memos: [{ id: 1, title: 'Memo 1', lines: NOTES.map((x) => x[0]) }], cur: 1 } } }), np = N.page;
    await np.evaluate(() => document.getElementById('btn-menu').click()); await sleep(400); await np.evaluate(() => Array.from(document.querySelectorAll('#drawer button')).find((x) => /Tools/.test(x.textContent)).click()); await sleep(900); // text-ok: the page is in English here
    await np.evaluate(() => Array.from(document.querySelectorAll('.panel.open .tool-list > *')).find((x) => /Calculation notes/.test(x.textContent)).click()); await sleep(5000); // text-ok: the page is in English here
    const note = await np.evaluate(() => Array.from(document.querySelectorAll('.panel.open .note-res'), (x) => x.textContent)), off = NOTES.filter((x, i) => norm(note[i]).replace(/^[≈=] /, '') !== x[1]).map((x) => [x, note]);
    C.check('ER19', 'the calculation notes: the error of a name is one, wherever the name is', note.length >= NOTES.length && !off.length, off);
    C.check('ER16', '5 kg ± 0.1: kg or per cent is asked', asked.length === 2 && asked.every((m) => m.includes('5 kg ± 0.1 kg') && m.includes('5 kg ± 0.1%')), asked);
    C.check('ER17', 'the errors added up are told, in every language', told.length === 10 && told.every(([l, m]) => m.includes('5±1 + 0±2') && (l === 'en' || !/errors after/.test(m))) && new Set(told.map((x) => x[1])).size === 10, told);
  } catch (e) { C.check('ER..', 'the test ran', false, String(e && e.stack || e).slice(0, 600)); }
  C.check('ER--', 'no page errors', !C.errors.length, C.errors.slice(0, 4));
  await b.close(); C.done();
})();
