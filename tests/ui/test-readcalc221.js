// QCalc 2.2.1 (fix/reading-calc-221): the readings of C1 to C7 with the real engine: the field, the graph's request, a function defined.
//   RC01 the values in the field, each beside the same calculation typed with all its brackets
//   RC02 the graph of ln²(x): what is asked of the engine
//   RC03 log2 8(5) without a warning about the reading
//   RC04 ln^-1(5): refused, with what to type
//   RC05 foo²(3), foo^-2(3): refused, as foo(3) (they were worked out as units); RC06 x²(3) is x² · 3 (it was refused); 2|-3|+1 is 7
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-readcalc221.js
const { sameSent } = require('../lib/sent.cjs');
const { chromium, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('RC');
const PAIRS = [['ln²(5)', '(ln(5))^2'], ['ln^2(5)', '(ln(5))^2'], ['arcsin²(0.5)', '(arcsin(0.5))^2'], ['√²(5)', '(√(5))^2'], ['√5e-2', '√(0.05)'], ['ln5e-2', 'ln(0.05)'], ['2e3²', '(2000)^2'], ['ln sin 2', 'ln(sin(2))'],
  ['log2 8(5)', 'log2(40)'], ['50%²', '(0.5)^2'], ['50%^2', '(0.5)^2'], ['log₂²(8)', '(log2(8))^2'], ['√2x where x = 8', '√(16)'], ['200 + 10%', '220'], ['3²!', '362880'], ['gamma²(5)', '576'], ['max²(1, 3)', '9'], ['arcsinh(2)', 'asinh(2)'], ['arctanh 0.5', 'atanh(0.5)'], ['(1.7) 2%−2%', '1.7×2%−2%'], ['5+(1.7) 10%', '5.17'], ['sin^2 1', '(sin(1))^2'], ['cos^3 2', '(cos(2))^3'], ['sin^(2)(1)', '(sin(1))^2'], ['sin^-1 0.5', 'arcsin(0.5)'], ['sin^2 1 + cos^2 1', '1']];
(async () => {
  const browser = await chromium.launch();
  try {
    const H = await open(browser, BASE, C, { settings: { angle: 'rad' } });
    const val = (r) => String(r.result).split(/ [=≈] /).pop().trim(), bad = [];
    for (const [a, b] of PAIRS) { const x = await H.calc(a), y = await H.calc(b); if (!x.result || val(x) !== val(y)) bad.push([a, x.result || x.error, y.result]); }
    C.check('RC01', PAIRS.length + ' forms beside the same with brackets', !bad.length, bad);
    const l = await H.calc('log2 8(5)');
    C.check('RC03', 'no complaint about the text', !(l.messages || []).length, l.messages);
    const iv = await H.calc('ln^-1(5)');
    const said = await H.page.evaluate(() => document.body.innerText);
    C.check('RC04', 'ln^-1(5) is not worked out, and what to type is said', !iv.result && /ln\^-1 can be read in two ways: type 1\/ln\(x\), or e\^x/.test(JSON.stringify(iv) + said), iv);
    const none = [], some = [];
    // (kln²(5), ksin^2(3) and ksin^(2)(3) were here until 2.3.0, NG-159: k · ln²(5), as yln²(5))
    // (yln²(5) was here until refactor/calculus-sweep-221: the engine read yln as units; now it is y · ln²(5), below)
    for (const f of ['foo^-2(3)', 'foo(2)', 'foo^n(3)', 'foo^(n+1)(3)', 'foo^2 (3)', 'foo**2(3)']) { const r = await H.calc(f); if (r.result || !/is not a function/.test(JSON.stringify(r))) none.push([f, r.result]); }
    for (const [f, want] of [['x²(3)', '3x²'], ['xy²(3)', '3xy²'], ['yln²(5)', '2.59029039398023y'], ['kln²(5)', '2.59029039398023k'], ['ksin^2(3)', '0.019914856674817k'], ['ksin^(2)(3)', '0.019914856674817k'], ['sin^x(0)', '0^x'], ['ln|-8', '2.07944154167984'], ['e²(0)', '0'], ['km²(3)', '3 km²'], ['2|-3|+1', '7'], ['√|-16|', '4'], ['|-3|!', '6'], ['5|3|1', '7']]) { const r = await H.calc(f); if (!r.result || val(r).replace(/\s/g, '') !== want.replace(/\s/g, '')) some.push([f, r]); }
    C.check('RC05', 'a power on a name that is no function is refused as the name is', !none.length, none);
    C.check('RC06', 'x²(3) is x² · 3, and the bars of absolute values', !some.length, some);
    const sent = [];
    H.page.on('request', (r) => { const m = /"exprs":\[("[^\]]*")\]/.exec(r.postData() || ''); if (m) sent.push(m[1]); });
    await H.graph('2D');
    await H.draw('ln²(x)', ['1', '5']);
    C.check('RC02', 'the graph of ln²(x) asks for the same function', sameSent(sent.pop(), '"ln(x)^2"'), sent);
  } catch (e) { C.check('RC..', String(e && e.stack || e).slice(0, 500), false); }
  C.check('RC--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
