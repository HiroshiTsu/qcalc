// QCalc 2.3.2 (fix/more-6e-231, SP-1): the words of a formula for a screen reader (QMath.speak, mathWords): two formulas of different values never have the same words.
// Until then "the square root of 2 over 3" was √(2/3) and √2/3, "2 over 3 over 5" was 2/(3/5) and (2/3)/5, "マイナス 2 の絶対値" was |−2| and −|2|.
//   SP01 formulas made at random (+ − × ÷ ^ !, roots, |x|, functions, products without a sign), their leaves in one order, in the 10 languages: the words of each
//        belong to one value (worked out here from the tree that the text was written from)
//   SP02 the words of a few of them; SP03 controls: what had one reading is said as before
//   SP05 two by two: a derivative, an integral, a function of several values and what is beside or in it (fix/more-6f-231)
//   SP04 a long formula is said in no time (the words of a part are made once)
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-speak231.js [ja,en]
const { chromium, counter, open } = require('./lib-invariants.js');
const BASE = process.env.BASE || (/^http/.test(process.argv[2] || '') ? process.argv[2] : 'http://127.0.0.1:8877/');
const LANGS = (process.argv.slice(2).find((a) => !/^http/.test(a)) || 'ja,en,es,de,fr,it,pt-BR,id,ko,zh-TW').split(',');
const C = counter('SP');
const make = ([N, seed]) => { let s = seed; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }, pick = (l) => l[Math.floor(rnd() * l.length)], at = () => pick(['2', '3', 'x', 'y', '5', 'a']);
      // a tree, written with every bracket that it needs and no other
      const P = { '+': 1, '-': 1, '*': 2, '/': 2, neg: 1.5, '^': 4, fn: 9, at: 9, fact: 5 }, gen = (d) => { if (d <= 0 || rnd() < 0.15) return { k: 'at', v: at() }; const k = pick(['+', '-', '*', '/', '^', '/', '^', 'neg', 'fn', 'fact', 'root', 'abs', 'log', 'im', 'im']); return k === 'neg' || k === 'fact' || k === 'abs' ? { k, a: gen(d - 1) } : k === 'fn' ? { k, f: pick(['sin', 'cos', 'ln', 'sqrt']), a: gen(d - 1) } : k === 'root' ? { k, a: gen(d - 1), n: pick(['3', '4', 'x']) } : k === 'log' ? { k, a: gen(d - 1), n: pick(['2', '3']) } : { k, a: gen(d - 1), b: gen(d - 1) }; };
      const w = (t) => { if (t.k === 'im') { const l = t.a.k === 'at' ? t.a.v : '(' + w(t.a) + ')', r = t.b.k === 'at' && /[a-z]/.test(t.b.v) ? ' ' + t.b.v : t.b.k === 'fn' ? ' ' + w(t.b) : '(' + w(t.b) + ')'; return '(' + l + r + ')'; } const pr = P[t.k] || 9, par = (x, y) => (y ? '(' + w(x) + ')' : w(x)); switch (t.k) { case 'at': return t.v; case '+': return par(t.a, (P[t.a.k] || 9) < 1) + '+' + par(t.b, t.b.k === 'neg'); case '-': return par(t.a, false) + '-' + par(t.b, (P[t.b.k] || 9) <= 1.5); case '*': return par(t.a, (P[t.a.k] || 9) < 2) + '*' + par(t.b, (P[t.b.k] || 9) <= 2); case '/': return par(t.a, (P[t.a.k] || 9) < 2) + '/' + par(t.b, (P[t.b.k] || 9) <= 2); case '^': return par(t.a, (P[t.a.k] || 9) <= 5) + '^' + par(t.b, (P[t.b.k] || 9) < 9); case 'neg': return '-' + par(t.a, (P[t.a.k] || 9) <= 1.5); case 'fact': return par(t.a, (P[t.a.k] || 9) < 9 || t.a.k === 'fn') + '!'; case 'fn': return t.f + '(' + w(t.a) + ')'; case 'abs': return 'abs(' + w(t.a) + ')'; case 'root': return 'root(' + w(t.a) + ', ' + t.n + ')'; case 'log': return 'log(' + w(t.a) + ', ' + t.n + ')'; } };
      const lab = (t, q) => { if (t.k === 'at') { t.v = ['2', '3', '5', '7', 'x', 'y', 'a'][q.i++ % 7]; } else { if (t.a) lab(t.a, q); if (t.b) lab(t.b, q); if (t.n) t.n = t.k === 'root' ? '3' : '2'; } return t; };
      const V = { x: 1.7, y: 0.83, a: 2.31 }, gam = (z) => { if (!(z > -30 && z < 150)) return NaN; let x = z + 1; let c = 1; while (x < 9) { c *= x; x += 1; } return Math.exp((x - 0.5) * Math.log(x) - x + 0.5 * Math.log(2 * Math.PI) + 1 / (12 * x) - 1 / (360 * x ** 3)) / c; };
      const ev = (t) => { switch (t.k) { case 'at': return V[t.v] || +t.v; case '+': return ev(t.a) + ev(t.b); case '-': return ev(t.a) - ev(t.b); case 'im': case '*': return ev(t.a) * ev(t.b); case '/': return ev(t.a) / ev(t.b); case '^': return Math.sign(ev(t.a)) * Math.abs(ev(t.a)) ** ev(t.b); case 'neg': return -ev(t.a); case 'fact': return gam(ev(t.a)); case 'fn': return { sin: Math.sin, cos: Math.cos, ln: (q) => Math.log(Math.abs(q)), sqrt: (q) => Math.sqrt(Math.abs(q)) }[t.f](ev(t.a)); case 'abs': return Math.abs(ev(t.a)); case 'root': return Math.abs(ev(t.a)) ** (1 / (V[t.n] || +t.n)); case 'log': return Math.log(Math.abs(ev(t.a))) / Math.log(+t.n); } };
      const by = new Map(); let none = 0, n = 0; const coll = [], seen = new Set();
      for (let i = 0; i < N; i++) { const t = lab(gen(1 + Math.floor(rnd() * 3)), { i: 0 }), e = w(t); if (seen.has(e)) continue; seen.add(e); const q = window.qalcMathWords(e); if (!q) { none++; continue; } n++; const v = ev(t), o = by.get(q); if (!o) by.set(q, [e, v]); else if (o[0] !== e && Math.abs(o[1] - v) > 1e-9 * Math.max(1, Math.abs(v)) && isFinite(v)) coll.push([o[0], e, q]); }
      return { n, coll: coll.length, ex: coll.slice(0, 6) }; };
const WORDS = {
  ja: [['sqrt(2/3)', 'ルート かっこ 3 分の 2 かっことじ'], ['sqrt(2)/3', '3 分の ルート 2'], ['2/(3/5)', 'かっこ 5 分の 3 かっことじ 分の 2'], ['abs(-2)', 'かっこ マイナス 2 かっことじ の絶対値'], ['-abs(2)', 'マイナス 2 の絶対値']],
  en: [['sqrt(2/3)', 'the square root of open bracket 2 over 3 close bracket'], ['sqrt(2)/3', 'the square root of 2 over 3'], ['2/3/5', 'open bracket 2 over 3 close bracket over 5'], ['1/(2x)', '1 over open bracket 2 x close bracket'], ['e^(2x)', 'e to the power of open bracket 2 x close bracket']]
};
const SAME = {
  ja: [['1/2+3', '2 分の 1 たす 3'], ['-2^2', 'マイナス 2 の 2 乗'], ['sin(x)^2', 'かっこ サイン x かっことじ の 2 乗'], ['sin(x^2)', 'サイン x の 2 乗'], ['2x+1', '2 x たす 1'], ['sqrt(x+1)', 'ルート かっこ x たす 1 かっことじ'], ['1/(2x)', '2 x 分の 1'], ['abs(x)', 'x の絶対値']],
  en: [['1/2+3', '1 over 2 plus 3'], ['-2^2', 'minus 2 squared'], ['sin(x)^2', 'open bracket sine of x close bracket squared'], ['sin(x^2)', 'sine of x squared'], ['2x+1', '2 x plus 1'], ['x^2/2', 'x squared over 2'], ['abs(-2)', 'the absolute value of minus 2'], ['integrate(1/x, 1, 2)', 'the integral from 1 to 2 of 1 over x d x']]
};
const PAIRS = [['diff(2/x, x)', 'diff(2, x)/x'], ['cos(diff(2, x))', 'diff(cos(2), x)'], ['sqrt(diff(2*x, x))', 'diff(sqrt(2*x), x)'], ['max(2, x)*3', 'max(2, x*3)'], ['binomial(2, x)+3', 'binomial(2, x+3)'], ['integrate(2/x, 1, 2, x)', 'integrate(2, 1, 2, x)/x'],
  ['binomial(2, integrate(x, 1, 2, x))', 'integrate(binomial(2, x), 1, 2, x)'], ['sum(x, 1, 3, x)+2', 'sum(x+2, 1, 3, x)'], ['limit(x, 2, x)/3', 'limit(x/3, 2, x)']];
(async () => {
  const browser = await chromium.launch();
  try {
    for (const lang of LANGS) {
      const H = await open(browser, BASE, C, { lang, numfmt: 'dot', w: 411, h: 891 });
      const r = await H.page.evaluate(make, [7000, 12345]);
      C.check('SP01 ' + lang, r.n + ' formulas, the same words for two values: ' + r.coll, r.n > 2000 && r.coll === 0, r.ex);
      for (const [id, L] of [['SP02', WORDS], ['SP03', SAME]]) if (L[lang]) { const got = await H.page.evaluate((l) => l.map(([e]) => window.qalcMathWords(e)), L[lang]), bad = L[lang].map(([e, w], i) => [e, got[i], w]).filter((x) => x[1] !== x[2]); C.check(id + ' ' + lang, id === 'SP02' ? 'the words of a few' : 'controls', !bad.length, bad); }
      const same = await H.page.evaluate((l) => l.map((p) => p.map((e) => window.qalcMathWords(e))).filter(([a, b]) => !a || !b || a === b), PAIRS); C.check('SP05 ' + lang, 'two by two', !same.length, same);
      if (lang === LANGS[0]) { const ms = await H.page.evaluate(() => { let e = 'x'; for (let i = 0; i < 60; i++) e = 'sqrt(1/(' + e + '+2))'; const t = performance.now(), w = window.qalcMathWords(e); return [performance.now() - t, (w || '').length]; }); C.check('SP04', 'sixty fractions under roots, one in another', ms[1] > 1000 && ms[0] < 1500, ms); }
      await H.ctx.close();
    }
  } catch (e) { C.check('SP..', String(e && e.stack || e).slice(0, 500), false); }
  C.check('SP--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
