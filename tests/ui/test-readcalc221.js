// QCalc 2.2.1 (fix/reading-calc-221): the readings of C1 to C7 with the real engine: the field, the graph's request, a function defined.
//   RC01 the values in the field, each beside the same calculation typed with all its brackets
//   RC02 the graph of ln²(x): what is asked of the engine
//   RC03 log2 8(5) without a warning about the reading
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-readcalc221.js
const { chromium, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('RC');
const PAIRS = [['ln²(5)', '(ln(5))^2'], ['ln^2(5)', '(ln(5))^2'], ['arcsin²(0.5)', '(arcsin(0.5))^2'], ['√²(5)', '(√(5))^2'], ['√5e-2', '√(0.05)'], ['ln5e-2', 'ln(0.05)'], ['2e3²', '(2000)^2'], ['ln sin 2', 'ln(sin(2))'],
  ['log2 8(5)', 'log2(40)'], ['50%²', '(0.5)^2'], ['50%^2', '(0.5)^2'], ['log₂²(8)', '(log2(8))^2'], ['√2x where x = 8', '√(16)'], ['200 + 10%', '220'], ['sin^2 1', '(sin(1))^2'], ['cos^3 2', '(cos(2))^3'], ['sin^(2)(1)', '(sin(1))^2'], ['sin^-1 0.5', 'arcsin(0.5)'], ['sin^2 1 + cos^2 1', '1']];
(async () => {
  const browser = await chromium.launch();
  try {
    const H = await open(browser, BASE, C, { settings: { angle: 'rad' } });
    const val = (r) => String(r.result).split(/ [=≈] /).pop().trim(), bad = [];
    for (const [a, b] of PAIRS) { const x = await H.calc(a), y = await H.calc(b); if (!x.result || val(x) !== val(y)) bad.push([a, x.result || x.error, y.result]); }
    C.check('RC01', PAIRS.length + ' forms beside the same with brackets', !bad.length, bad);
    const l = await H.calc('log2 8(5)');
    C.check('RC03', 'no complaint about the text', !(l.messages || []).length, l.messages);
    const sent = [];
    H.page.on('request', (r) => { const m = /"exprs":\[("[^\]]*")\]/.exec(r.postData() || ''); if (m) sent.push(m[1]); });
    await H.graph('2D');
    await H.draw('ln²(x)', ['1', '5']);
    C.check('RC02', 'the graph of ln²(x) asks for the same function', sent.pop() === '"ln(x)^(2)"', sent);
  } catch (e) { C.check('RC..', String(e && e.stack || e).slice(0, 500), false); }
  C.check('RC--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
