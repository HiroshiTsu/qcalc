// QCalc 2.3.1 (fix/more-6b-231, GZ-1, GZ-2): the exact and the approximate form of a list of solutions stand in one order, and the zeros listed at a graph are those of the
// function drawn. Until then solve(x^3-3x^2-2x+2=0) was "[(2 − √2) (2 + √2) −1] ≈ [−1 0.5858 3.4142]", and the graph wrote "zero x = 2 − √2" for the zero at −1.
//   LO01 120 equations (with one, two rational roots or none beside a pair with √, multiplied out or not): each exact root is the approximate one in its place
//   LO02 the answer typed, its line used again: element(ans, 1) and element(#1, 1) are the same, #1 × 1 has the same order
//   LO03 the graph of such a cubic: its three zeros with their exact texts, the area between them and the axis (scipy: 14.908667)
//   LO04 another function drawn, a slider moved, another range after "No zeros": the list of before is gone; the same function over a wider range keeps it
//   LO-- no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-listorder231.js
const ARGS = require('../lib/testrun.cjs');
const { chromium, sleep, counter, open, engine } = require('./lib-invariants.js');
const { seedOf, rng } = require('../lib/seeded.js');
const BASE = ARGS.base(8877), C = counter('LO');
(async () => {
  const browser = await chromium.launch(), H = await open(browser, BASE, C, { settings: { angle: 'rad' }, h: 900 }), p = H.page;
  const R = rng(seedOf('listorder231')), I = (a, b) => a + Math.floor(R() * (b - a + 1)), bad = []; let both = 0;
  for (let k = 0; k < 120; k++) {
    const r = I(-5, 5), q = I(-5, 5), s = I(-4, 4), d = [2, 3, 5, 6, 7, 8, 12, 20][I(0, 7)];
    const e = [`x^3+(${-(r + 2 * s)})*x^2+(${s * s - d + 2 * r * s})*x+(${-r * (s * s - d)})`, `(x-(${r}))*((x-(${s}))^2-${d})`, `(x-(${r}))*(x-(${q}))*((x-(${s}))^2-${d})`, `x^2+(${2 * s})*x+(${s * s - d})`][k % 4];
    const a = await engine(BASE, { cmd: 'calc', expr: `solve((${e}) = 0)`, opts: { precision: 15, grouping: false }, timeout: 4000 }); if (!a.result || a.result.indexOf('] ≈ [') < 0) continue;
    const t = await p.evaluate((t) => QalcCore.answer.answerForm(t), a.result), [x, y] = t.split(' ≈ ').map((l) => l.slice(1, -1).split(/ {2,}/)); // text-ok: an answer of the engine
    const v = x.map((w) => Function('return ' + w.replace(/√\(/g, 'Math.sqrt(').replace(/−/g, '-').replace(/×/g, '*'))()); both++; // (only digits, brackets, √ and signs: checked below)
    if (!/^[\d\s()√×/+−.]*$/.test(x.join(' ')) || x.length !== y.length || v.some((n, j) => Math.abs(n - Number(y[j].replace('−', '-'))) > 1e-9 * Math.max(1, Math.abs(n)))) bad.push([e, t]);
  }
  C.check('LO01', both + ' of 120 equations with both forms: each exact root in the place of its approximate one', both > 80 && !bad.length, bad.slice(0, 4));

  const a1 = (await H.calc('solve(x^3-3x^2-2x+2=0)')).result; await sleep(500);
  const [e1, e2, e3] = [(await H.calc('element(ans, 1)')).result, (await H.calc('element(#1, 1)')).result, (await H.calc('#1 × 1')).result];
  C.check('LO02', 'the answer, and its line used again', a1 === '[−1  (2 − √(2))  (2 + √(2))] ≈ [−1  0.585786437626905  3.4142135623731]' && e1 === '−1' && e2 === '−1' && e3 === a1, { a1, e1, e2, e3 });

  await H.graph('2D');
  const P = (f, x) => p.evaluate(f, x), press = (sel, i) => P(([sel, i]) => { const Q = Array.from(document.querySelectorAll('.panel.open')).pop(), b = Array.from(Q.querySelectorAll(sel)).filter((x) => x.offsetParent)[i || 0]; if (b) b.click(); return !!b; }, [sel, i]);
  const chips = () => P(() => { const x = Array.from(document.querySelectorAll('.panel.open .area-cross')).filter((q) => q.offsetParent)[0]; return x ? x.innerText.replace(/\s*\n\s*/g, ' ; ') : null; });
  const zeros = async () => { await press('[data-act="zeros"]'); let t = ''; for (let k = 0; k < 40; k++) { await sleep(300); const u = await chips(); if (u && u === t && !/…$/.test(u)) break; t = u; } return t; };
  const set = (sel, v) => P(([sel, v]) => { const x = Array.from(document.querySelectorAll('.panel.open ' + sel)).filter((q) => q.offsetParent)[0]; x.focus(); x.value = v; x.dispatchEvent(new InputEvent('input', { bubbles: true })); x.dispatchEvent(new Event('change', { bubbles: true })); x.blur(); }, [sel, v]);
  await H.draw('-x^3 + 3x^2 + 2x - 2', ['-4', '4'], 1500); await press('.area-toggle', 0);
  const z = await zeros(), D = {};
  await press('.area-toggle', 1); await sleep(600); await press('.area-mode', 0); await set('[data-range=a]', '-1.5'); await set('[data-range=b]', '3.5'); let area = ''; for (let k = 0; k < 40; k++) { await sleep(400); const t = await P(() => Array.from(document.querySelectorAll('.panel.open .area-out')).filter((q) => q.offsetParent).map((q) => q.innerText.replace(/[\s\u202f]/g, '')).join(' ')); if (t && t === area && !/…/.test(t)) break; area = t; } // text-ok: a number (Area =), as it is on the page of this test
  await press('.area-toggle', 1);
  C.check('LO03', 'a cubic with the zeros −1, 2 − √2 and 2 + √2', /^zero x = −1 ; zero x = 2 − √\(2\) ; zero x = 2 \+ √\(2\) ; min /.test(z || '') && /14\.908667/.test(area), { z, area });
  await H.draw('sin(x)', ['-4', '4'], 1500); D.other = await chips(); D.sin = await zeros(); await H.draw('sin(x)', ['-5', '5'], 1500); D.wider = await chips();
  await H.draw('x^2 + 1/2', ['1', '2'], 1500); D.none = await zeros(); await H.draw('x^2 + 1/2', ['-2', '2'], 1500); D.noneWider = await chips();
  await H.draw('a*x^2-4', ['-5', '5'], 2500); D.slider = await zeros(); await P(() => { const x = Array.from(document.querySelectorAll('.panel.open input[type=range]')).filter((q) => q.offsetParent)[0]; x.value = '4'; x.dispatchEvent(new Event('input', { bubbles: true })); x.dispatchEvent(new Event('change', { bubbles: true })); }); await sleep(2500); D.moved = await chips(); D.again = await zeros();
  C.check('LO04', 'the list belongs to the function drawn', D.other === '' && /zero x = π/.test(D.sin) && D.wider === D.sin && /^No zeros/.test(D.none) && D.noneWider === '' && /zero x = 2(?!\d)/.test(D.slider) && D.moved === '' && /zero x = 1(?!\d)/.test(D.again), D);
  C.check('LO--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close(); C.done();
})();
