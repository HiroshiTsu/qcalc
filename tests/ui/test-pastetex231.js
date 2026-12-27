// QCalc 2.3.2 (fix/more-6f-231, TX-1 … TX-4): the LaTeX that SymPy and people write, pasted into the field, has the value of what is drawn. The values: mpmath, by the formula that SymPy wrote the LaTeX from.
//   PT01 \ln{\left(2+3 \right)}^{2} is (ln 5)², until then ln(5²); what stands after the braces is not of the function (sin(½) 12)
//   PT02 units in one \text, °C, μ before its unit, brackets of another size, a derivative at a point: refused until then, or 2'μ' m
//   PT03 a fraction over a fraction with a root in it, an integral of a derivative: stopped by the gate though they were read right
//   PT04 controls
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-pastetex231.js
const { chromium, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('PT');
const ROWS = [
  ['PT01', '$\\ln{\\left(2+3 \\right)}^{2}$', 2.59029039398023], ['PT01', '$\\sin{\\left(\\frac{\\pi}{6} \\right)}^{2}$', 0.25], ['PT01', '$\\frac{\\log{\\left(5 \\right)}^{2}}{2}$', 1.29514519699012], ['PT01', '$\\operatorname{asin}{\\left(\\frac{1}{2} \\right)}^{2}$', 0.274155677808038],
  ['PT01', '$\\sin{\\left(\\frac{1}{2} \\right)} 12$', 5.75310646325043], ['PT01', '$\\sqrt{\\log{\\left(2 \\right)}^{2}+1}$', 1.21673867938773],
  ['PT02', '$5\\text{ kg}\\times 9.8\\text{ m/s}^2$', '49 N'], ['PT02', '$2\\,\\mu\\mathrm{m}$', '2 μm'], ['PT02', '$25^{\\circ}\\mathrm{C}$', '77 °F'], ['PT02', '$\\big(2+3\\big)^2$', 25], ['PT02', '$\\left. \\frac{d}{d x} x^{2} \\left(2 + 3\\right) \\right|_{\\substack{ x=2 }}$', 20],
  ['PT03', '$\\operatorname{erf}{\\left(\\frac{\\frac{1}{\\sqrt{\\frac{1}{2}}}}{\\sqrt[4]{\\frac{3}{4}}} \\right)}$', 0.968376685420314], ['PT03', '$\\int_{1}^{2} \\frac{\\mathrm{d}}{\\mathrm{d}x}x^{2}\\,\\mathrm{d}x$', 3],
  ['PT04', '$\\ln\\left(2+3\\right)^2$', 2.59029039398023], ['PT04', '$\\ln 5^2$', 3.2188758248682], ['PT04', '$\\sin^{2}{\\left(1 \\right)}$', 0.708073418273571], ['PT04', '$\\frac{1}{2}+\\frac{1}{3}$', 0.833333333333333], ['PT04', '$3\\ \\text{kWh}$', '10.8 MJ']
];
(async () => {
  const browser = await chromium.launch();
  try {
    const H = await open(browser, BASE, C, { lang: 'en', numfmt: 'dot', angle: 'rad', w: 411, h: 891 });
    for (const [id, tex, want] of ROWS) {
      const r = await H.calc(tex), t = String(r.result), last = t.split(/≈|=/).pop().trim().replace('−', '-');
      C.check(id, tex, typeof want === 'number' ? Math.abs(Number(last) - want) < 1e-12 * Math.max(1, Math.abs(want)) : last === want, [r.expr, t, want]);
    }
    await H.ctx.close();
  } catch (e) { C.check('PT..', String(e && e.stack || e).slice(0, 500), false); }
  C.check('PT--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
