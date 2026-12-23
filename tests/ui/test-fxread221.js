// QCalc 2.2.1 (fix/tool-scripts-221; FX-1 of handoff/reviews/qcalc-impl4-all.md): f(x) as the numerical tools of IT read it (gradient descent,
// bisection and Newton, Euler, trapezoid and Simpson) is f(x) as the calculator reads it.
//   FX01 60 forms at x = 0.7: the tools' value and the engine's; until then x^2(x+1) was x^(2(x+1)), sin(x)cos(x) sin(x·cos(x)), e^x x e^(x·x)
//   FX02 trapezoid and Simpson of x^2(x+1), 0 to 1, n = 100: near the engine's 7/12 (until then 0.33…)
//   FX03 gradient descent of log(x)^2: its derivative is of the same log as f (log10), and the values go down
//   FX04 what cannot be read is said: ln^-1(x), 2 3x, zeta(x) (sin^-1(x) is arcsin(x) for the calculator and, since S4, here; x! is Γ(x + 1), as there)
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-fxread221.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('FX');
const FORMS = ['2x^2', 'x^2(x+1)', 'sin(x)cos(x)', 'x sin(x)', 'sin(x) x', 'e^2x', '2^3x', '1/2x', 'sin 2x', '(x+1)(x-2)', '-x^2', '2x/3x', 'sqrt(x)x', 'ln(x)^2', 'sin(x)^2 x', 'x^-2x', 'exp(x)(x-1)', '√x', '√(x)+1', '√2x', 'x²', '3x²',
  'sin²(x)', 'x^2^0.5', '2(x+1)^2', 'abs(x)x', 'tanh(x)/2x', 'e^x x', 'e^(−x)sin(x)', 'pi x', 'x e^x', '1.5e1x', 'sin x cos x', 'sin 2x cos x', 'sin x^2', 'sin -x', 'sin^2(x)', '√x sin x', '√x^2', '√x+1', 'ln x/2', '2sin x', 'x sin 2x', 'sin(x)x^2',
  'e^x^2', 'e^-x^2', '2^x(x+1)', '(x+1)^2(x-1)', '(x)(x)', '3(x)^2', 'x/2(x+1)', '-x(x+1)', '2^-x x', '1/2(x+1)', 'cos²(x)', 'sin(2x)cos(3x)', 'x×x÷2', '2x²(x+1)', '√(x)sin(x)', 'x^3 - 2x - 5'];
(async () => {
  const browser = await chromium.launch();
  try {
    const H = await open(browser, BASE, C, { settings: { angle: 'rad' } });
    await H.tool('ml'); await sleep(1500);
    const mine = await H.page.evaluate((L) => L.map((f) => { try { return window.QIT._.ml.fxParse(f)(0.7); } catch (e) { return String(e && e.message || e); } }), FORMS), bad = [];
    for (let i = 0; i < FORMS.length; i++) {
      const r = await H.calc('(' + FORMS[i].replace(/pi/, 'π') + ') where x = 0.7'), v = Number(String(r.result).split(/ [=≈] /).pop().replace(/−/g, '-').replace(/\s/g, ''));
      if (!(Math.abs(mine[i] - v) <= 1e-9 * Math.max(1, Math.abs(v)))) bad.push([FORMS[i], mine[i], r.result]);
    }
    C.check('FX01', FORMS.length + ' forms of f(x): the tools and the engine give the same value', !bad.length, bad.slice(0, 12));
    const run = async (id, k, vals) => {
      await H.tool(id); await sleep(700);
      return H.page.evaluate(async ([k, vals]) => {
        const p = Array.from(document.querySelectorAll('.panel.open')).pop(), c = p.querySelector('.it-mode[data-k="' + k + '"]'), s = p.querySelector('.it-mode-pick'), w = (ms) => new Promise((r) => setTimeout(r, ms));
        if (c) c.click(); else { s.value = k; s.dispatchEvent(new Event('change', { bubbles: true })); }
        await w(300);
        const f = Array.from(p.querySelectorAll('input, textarea')).filter((x) => x.offsetParent);
        for (const i of Object.keys(vals)) { f[i].value = vals[i]; f[i].dispatchEvent(new InputEvent('input', { bubbles: true })); }
        let t = '', n = 0;
        for (let i = 0; i < 60 && n < 5; i++) { await w(250); const u = Array.from(p.querySelectorAll('.it-out, .it-msg')).filter((x) => x.offsetParent).map((x) => x.innerText).join(' '); n = u === t && u ? n + 1 : 0; t = u; } // text-ok: the output compared with that of a moment before (it has settled), no word looked for
        return t.replace(/\s+/g, ' ');
      }, [k, vals]);
    };
    const num = (t, re) => Number(((re.exec(t) || [])[1] || 'NaN').replace(/[\s\u202f]/g, ''));
    const t2 = await run('linalg', 'integ', { 0: 'x^2(x+1)', 1: '0', 2: '1', 3: '100' });
    C.check('FX02', 'trapezoid and Simpson of x^2(x+1) from 0 to 1', Math.abs(num(t2, /Trapezoid ≈ ([\d. ]+)/) - 7 / 12) < 1e-4 && Math.abs(num(t2, /Simpson ≈ ([\d. ]+)/) - 7 / 12) < 1e-9, t2.slice(0, 200));
    const t3 = await run('ml', 'gd', { 0: 'log(x)^2', 1: '3', 2: '0.5', 3: '200' });
    const d = await H.page.evaluate(async () => { const f = window.QIT._.ml.fxParse('log(x)^2'), h = 1e-6; return (f(3 + h) - f(3 - h)) / (2 * h); });
    const s3 = num(t3, /f′\(xₙ\) xₙ₊₁ 0 3 ≈? ?[\d. ]+? ≈? ?(0\.[\d ]+?) (?=≈|\d\.)/);
    C.check('FX03', 'gradient descent of log(x)^2: the slope at 3 is that of the f shown', Math.abs(s3 - d) < 1e-6, { s3, d, t3: t3.slice(0, 420) });
    const bad4 = await H.page.evaluate(() => ['ln^-1(x)', '2 3x', 'zeta(x)'].map((f) => { try { return window.QIT._.ml.fxParse(f)(0.7); } catch (e) { return 'said'; } }));
    C.check('FX04', 'what cannot be read is said', bad4.every((x) => x === 'said'), bad4);
  } catch (e) { C.check('FX..', String(e && e.stack || e).slice(0, 500), false); }
  C.check('FX--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
