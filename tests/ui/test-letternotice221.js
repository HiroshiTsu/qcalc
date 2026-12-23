// QCalc 2.2.1 (fix/letter-notice-221): a letter read as a unit, a constant or a prefix is said, in the functions that take a variable, in the graphs and in
// the table of values, wherever it stands; how it is read is not changed.
//   LN01  a x, 2a x, ax, a(x+1), a²x, x+2a in 13 functions: a is the are     LN02  c and G (constants), 2k and 2M (prefixes), l and o
//   LN03  not said: the variable itself, a unit as it is written (3 kg), a calculation without such a function, where, k alone (refused)
//   LN04  the graph in 2D (a(x+1), 2k(x+1); a letter with a slider, a x, ax, 2kx, is the slider's and is not said: NG-839, NG-147, tests/reading/sliders-drawn.cjs), a parametric line (its t is not the tonne)     LN05  in 3D     LN06  the table of values
//   LN07  in Japanese and German     LN--  no page errors
// Run: BASE=http://127.0.0.1:PORT/ node tests/ui/test-letternotice221.js
const { chromium, counter, open, inPage, sleep } = require('./lib-sweep2.js');
const BASE = process.env.BASE || process.argv[2] || 'http://127.0.0.1:8877/';
const C = counter('LN');
const FORMS = ['a x', '2a x', 'ax', 'a(x+1)', 'a²x', 'x+2a'];
const CALLS = ['integrate(E, x)', 'integrate(E, 0, 1, x)', 'diff(E, x)', 'solve(E = 2, x)', 'limit(E, x, 2)', 'taylor(E, x, 0, 2)', 'sum(E, x, 1, 3)', 'product(E, x, 1, 3)', 'romberg(E, 0, 1, 6, 20, x)', 'extremum(x² + E, x)', 'replace(E, x, 2)', 'genvector(E, 1, 3, 1, x)', 'coeff(E, 1, x)', '∫(E, x)'];
(async () => {
  const browser = await chromium.launch();
  const start = async (settings, langs) => { const H = await open(browser, BASE, C, Object.assign({ settings: Object.assign({ angle: 'rad', numfmt: 'dot' }, settings) }, langs || {})); await H.page.evaluate(inPage); H.line = (t) => H.page.evaluate(async (t) => { const S = window.__sw; await S.back(); const r = await S.line(t); return r && { r: r.h.result, m: (r.h.msgs || []).map((m) => m.text) }; }, t); return H; };
  try {
    const H = await start({}), p = H.page;
    await H.line('integrate(x, x)');
    const A = '"a" was taken as the unit Are; for an unknown, use x, y or z';
    let bad = [];
    for (const c of CALLS) for (const f of FORMS) { const t = c.replace('E', () => f), l = await H.line(t); if (!l || l.m.filter((m) => m === A).length !== 1) bad.push([t, l]); }
    C.check('LN01', CALLS.length * FORMS.length + ' lines', !bad.length, bad.slice(0, 8));
    bad = [];
    for (const [t, want] of [['integrate(2c x, x)', '"c" was read as Speed of Light in Vacuum'], ['sum(Gx, x, 1, 3)', '"G" was read as Newtonian Constant of Gravitation'], ['integrate(2k x, x)', '"k" was read as 1000'], ['diff(2k²x, x)', '"k" was read as 1000'], ['integrate(2M x, x)', '"M" was read as 1000000'],
      ['integrate(l x, x)', '"l" was taken as the unit Liter; for an unknown, use x, y or z'], ['integrate(o x, x)', '"o" was taken as the unit Byte (8-bit); for an unknown, use x, y or z']]) { const l = await H.line(t); if (!l || !l.m.includes(want)) bad.push([t, l]); }
    C.check('LN02', 'constants, prefixes, l and o', !bad.length, bad);
    bad = [];
    for (const t of ['integrate(t², t)', 'sum(2k, k, 1, 3)', 'integrate(aln(a), a)', 'integrate(3 kg × x, x)', '2a x', '3 m + 2 m', '2a x where x = 2', 'sum(m t, t, 1, 3) where m = 2', '5 m × integrate(x, 0, 1)']) { const l = await H.line(t); if (!l || l.m.some((m) => /was (?:taken as the unit|read as)/.test(m))) bad.push([t, l]); }
    C.check('LN03', 'what is not said', !bad.length, bad);
    const said = () => p.evaluate(() => Array.from(document.querySelectorAll('.panel.open')).pop().innerText.split('\n').filter((l) => /was (?:taken as the unit|read as)/.test(l)).join(' / '));
    const graph = async (list, ms) => { const out = []; for (const [t, want] of list) { await H.draw(t, null, ms); const s = await said(); if (want ? !s.includes(want) : s) out.push([t, s]); } return out; };
    await H.graph('2D');
    bad = await graph([['ax', ''], ['a(x+1)', A], ['2k(x+1)', '"k" was read as 1000'], ['c(x+1)', '"c" was read as'], ['2kx', ''], ['cx', ''], ['integrate(ax, x)', ''], ['a x', ''], ['2k x', ''], ['(2t, t²)', ''], ['x² + y² = 4', ''], ['sin(x)', ''], ['x² + ay = 4', '']], 4500);
    C.check('LN04', 'the graph in 2D', !bad.length, bad);
    await H.graph('3D');
    bad = await graph([['ax', ''], ['a(x+y)', A], ['2k(x+y)', '"k" was read as 1000'], ['2kxy', ''], ['x y', '']], 4500);
    C.check('LN05', 'the graph in 3D', !bad.length, bad);
    bad = await p.evaluate(async (A) => {
      const S = window.__sw, out = []; await S.back(); await S.line('x²+1'); document.querySelector('.h-steps [data-step="vtable"]').click(); await S.wait(900);
      for (const [t, want] of [['2a x', A], ['ax', A], ['a(x+1)', A], ['a²x', A], ['x+2a', A], ['2k x', '"k" was read as 1000'], ['x²+2', '']]) {
        const q = S.top(); S.set(q.querySelector('.vt-fields input'), t); await S.wait(700);
        const s = await S.settle(() => { const e = Array.from(q.querySelectorAll('.panel-body *')).filter((x) => !x.children.length && /^\d+ rows/.test(x.textContent)).map((x) => x.textContent); return e.length ? e[0] : S.notYet(); }, 9000);
        if (want ? !String(s).includes(want) : s !== '11 rows') out.push([t, s]);
      }
      return out;
    }, A);
    C.check('LN06', 'the table of values', !bad.length, bad);
    await H.ctx.close();
    bad = [];
    for (const [lang, w] of [['ja', ['「a」は単位の「アール」として計算しました。未知数には x、y、z を使ってください', '「c」を 光速 と読みました', '「k」を 1000 と読みました']], ['de', ['„a“ wurde als Einheit Ar gelesen; für eine Unbekannte x, y oder z verwenden', '„c“ wurde als Speed of Light in Vacuum gelesen', '„k“ wurde als 1000 gelesen']]]) {
      const J = await start({}, { lang, locale: lang === 'ja' ? 'ja-JP' : 'de-DE', tz: 'Asia/Tokyo' }); await J.line('1+1');
      for (const [i, t] of ['diff(ax, x)', 'diff(2c x, x)', 'diff(2k x, x)'].entries()) { const l = await J.line(t); if (!l || !l.m.includes(w[i])) bad.push([lang, t, l]); }
      await J.ctx.close();
    }
    C.check('LN07', 'in Japanese and German', !bad.length, bad);
  } catch (e) { C.check('LN..', String((e && e.stack) || e).slice(0, 600), false); }
  C.check('LN--', 'no page errors', C.errors.length === 0, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})();
