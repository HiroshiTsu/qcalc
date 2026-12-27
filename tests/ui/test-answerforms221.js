// QCalc 2.2.1, fix/answer-forms-221: what the page makes of an answer in every setting (NG-41 to NG-44 and what was found of the same kind).
//   AF01 (NG-42) "Complex number form": Polar: 3 + 4i, √(−4), a matrix, 5 digits, degrees: a line; until then "Could not calculate" for every complex number
//   AF02 (NG-43) "Always exact": cos(2), tan(2), 0.2!, ζ(3): the line; tan(90°), ζ(1), (−1)!, 7 mod 0: refused, each with its own reason
//   AF03 (NG-41) base 12 with "," as the decimal sign: "0,A972…"; base 16: 0x7B,C is a definite integral's answer, not its constant C
//   AF04 (NG-44) cis: the angle in brackets of its own, and #n is the same number
//   AF05 polar with 5 digits: #n has all the digits (until then the 5 shown)
//   AF06 "Always exact": sqrtpi(π) is worked out with decimals, and so are ans and #n of it; ans … ans3 count the lines; sqrtpi(−2) is refused
//   AF07 (NG-95) what the history keeps of a real answer with cos( of a decimal in it (for #n, ans and RPN) is its exact form, not a decimal of 33 digits;
//        − #n has all its 15 digits (in RPN it was 0.1288444942955±5E−14: tree-oracle --door rpn)
//   AF08 (NG-600, NG-601) an integral or a limit beside its own variable: ∫₀¹ x² dx · x = x/3, lim · x = x (refused until then); x · ∫₀^∞ sin(x)/x dx is no antiderivative
//        ("= Cx + Si(x) × x", with nothing said): πx/2 with Giac, refused without it; an indefinite one keeps its C
//   AF-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-answerforms221.js
const { chromium, sleep, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('AF');
(async () => {
  const browser = await chromium.launch();
  const run = async (settings, list, shown) => {
    const lines = () => out.filter((t) => !/^✗/.test(t)).length;
    const H = await open(browser, BASE, C, { store: { settings: Object.assign({ natural: false, auto_rates: false, numfmt: 'dot' }, settings) } }), out = [];
    try { for (const e of list) { const a = await H.calc(e); for (let i = 0; i < 80 && !a.result && !a.msg; i++) { await sleep(500); const s = await H.page.evaluate(() => { const t = localStorage.getItem('qalc.history') || '[]', l = JSON.parse(t.charCodeAt(0) === 1 ? t.slice(t.indexOf('\u0001', 2) + 1) : t); return [l.length, (l[l.length - 1] || {}).result, document.getElementById('msg').textContent]; }); if (s[2]) a.msg = s[2];
      else if (s[0] > lines()) a.result = s[1]; } await sleep(250); out.push(a.result || '✗ ' + a.msg); if (shown) out.push(await H.page.evaluate(() => { const c = document.getElementById('preview').cloneNode(true); c.querySelectorAll('.sr-only,.katex-mathml').forEach((q) => q.remove()); return c.textContent; })); } } finally { await H.ctx.close(); }
    return out;
  };
  const near = (t, v) => Math.abs(Number(String(t).replace('−', '-')) - v) < 1e-9 * Math.max(1, Math.abs(v)); // the shown decimal against the known value
  try {
    let r = await run({ complex: 'polar' }, ['3+4i', 'sqrt(-4)', '[1+i 2]', 'gamma(-1)+i']);
    const deg = await run({ complex: 'polar', angle: 'deg', precision: 5 }, ['3+4i', 'i']);
    C.check('AF01', 'polar form: complex numbers have a line; a real "no value" is still said', r.slice(0, 3).every((t) => !/✗/.test(t) && /cos\(.*i × sin\(/.test(t)) && /✗.*gamma\(−1\)/.test(r[3]) && /5\(cos\(53\.13\) \+ i × sin\(53\.13\)\)$/.test(deg[0]) && /cos\(90\) \+ i × sin\(90\)$/.test(deg[1]), { r, deg });
    r = await run({ approx: 'exact' }, ['cos(2)', 'tan(2)', '0.2!', 'zeta(3)', 'tan(pi/2)', 'zeta(1)', '(-1)!', '7 mod 0']);
    C.check('AF02', '"Always exact": the exact answer, or its own reason', r.slice(0, 4).join('|') === 'cos(2)|tan(2)|gamma(1.2)|zeta(3)' && /✗.*tan.*no value/.test(r[4]) && /✗.*zeta\(1\).*no value/.test(r[5]) && /✗.*negative integer/.test(r[6]) && /✗.*zero/.test(r[7]), r);
    const b12 = await run({ base: 12, numfmt: 'comma' }, ['sqrt(0,8)', '#1*10'], true), b16 = await run({ base: 16 }, ['integrate(t, 0.5, 5, t)/0.1']);
    C.check('AF03', 'the decimal sign and the digits of base 11 to 36', /0,A/.test(b12[1]) && !/\./.test(b12[1]) && /8,B/.test(b12[3]) && !/\./.test(b12[3]) && b16[0] === '0x7B.C', { b12, b16 });
    r = await run({ complex: 'cis' }, ['e^(-i*5*pi/6)', 're(#1)*2', 'im(#1)']);
    C.check('AF04', 'cis: #n is the number shown', /cis \(\(−5\/6\) × π\)/.test(r[0]) && near(r[1].split(' ≈ ').pop(), -Math.sqrt(3)) && near(r[2].split(' ≈ ').pop(), -0.5), r);
    // (ans and #1 are used in another setting of the digits only through the page: (re(#1) − 1) × 10⁹ is 500000000 with every digit, 499676967 with 5)
    r = await run({ complex: 'polar', precision: 5 }, ['2+8i-e^(i*pi/3)', '(re(#1)-1)*10^9', '(im(#1)-8)^2*4']);
    C.check('AF05', 'polar with 5 digits: #n has them all', /^7\.29\(cos\(1\.3636\)/.test(r[0]) && near(r[1].split(' ≈ ').pop(), 5e8) && near(r[2].split(' ≈ ').pop(), 3), r);
    r = await run({ approx: 'exact' }, ['1+1', '2+2', 'sqrtpi(pi)', 'ans', 'ans4', '2*#3', 'sqrtpi(-2)', '4!! mod e']);
    C.check('AF06', '"Always exact": what is refused only there, with decimals; ans … count the lines', r[0] === '2' && near(r[2], Math.PI) && near(r[3], Math.PI) && r[4] === '2' && near(r[5].split(' ≈ ').pop(), 2 * Math.PI) /* (2.3.1: with its exact form before it, 2 × sqrtpi(π) ≈ 6.28…) */ && /✗/.test(r[6]) && /factorial2\(4\)/.test(r[7]), r);
    const H = await open(browser, BASE, C, { store: { settings: { natural: false, auto_rates: false, numfmt: 'dot' } } }), kept7 = [];
    for (const e of ['cos(1.7)', '2/cos(1.7)', 'cosh(cos(1.7))-2', 'cos(0.5)^2+sin(0.5)']) { await H.calc(e); await sleep(500); }
    for (const n of [1, 2, 3, 4]) { const a = await H.calc('-1*#' + n); kept7.push(a.result); }
    await H.page.evaluate(() => window.qalcPause()); await sleep(300);
    kept7.push(...await H.page.evaluate(() => JSON.parse(localStorage.getItem('qalc.history').replace(/^\u0001g\d+\u0001/, '')).slice(0, 4).map((h) => h.input))); await H.ctx.close();
    C.check('AF07', 'a real answer with cos( of a decimal: its exact form is kept, and #n has all its digits', kept7.slice(0, 4).join('|') === '0.128844494295525|15.5225879921007|0.991688058871921|−1.24957669153827' && kept7.slice(4).every((t) => /cos\((?:1\.7|0\.5) rad\)/.test(t || '')), kept7);
    r = await run({}, ['integrate(sqrt(x^4),0,1)*x', 'integrate(e^(sin(x)),0,1)*x', 'limit(sin(x)/x,x,0)*x', 'x*integrate(sin(x)/x,0,inf)', 'integrate(x)+integrate(x,0,1)', 'integrate(sin(x)/x,0,inf)/2']);
    C.check('AF08', 'an integral beside its variable', /^x \/ 3/.test(r[0]) && /^1\.6318696084180\d*x$/.test(r[1]) && r[2] === 'x' && (/πx/.test(r[3]) || /✗/.test(r[3])) && /\+ C$/.test(r[4]) && !/\bC\b|Si\(/.test(r[5]), r);
  } catch (e) { C.check('AF..', String(e && e.stack || e).slice(0, 500), false); }
  C.check('AF--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
