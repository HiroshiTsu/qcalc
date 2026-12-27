// QCalc: every practice problem of "Learn" made at random, for tests/practice/check.py, which works each out from the words of the problem apart from the app; and the judge of the page
// given the right answer as the page shows it, the ways people type it, and wrong ones, with several settings and with names of the user's own (x := 7).
// Run: BASE=http://127.0.0.1:PORT/ node tests/practice/run.cjs [each, 200] [judged, 4] > problems.json; python3 tests/practice/check.py problems.json
const { chromium } = require('playwright'), { open } = require('../ui/lib-review210.js');
const BASE = process.env.BASE || 'http://127.0.0.1:8877/', C = { errors: [] }, EACH = Number(process.argv[2] || 200), J = Number(process.argv[3] || 4);
const SETS = [['en', {}, []], ['de', { numfmt: 'comma' }, []], ['en', { angle: 'deg' }, ['x := 7', 'e1 := 2']], ['ja', { base: 16, fraction: 'fraction' }, []], ['fr', { numfmt: 'comma', approx: 'exact', precision: 5 }, ['x := 3']]];
(async () => {
  const b = await chromium.launch(), out = { problems: [], judged: 0, bad: [] };
  for (const [k, [lang, settings, defs]] of SETS.entries()) {
    const H = await open(b, BASE, C, { lang, locale: lang === 'ja' ? 'ja-JP' : lang === 'de' ? 'de-DE' : lang === 'fr' ? 'fr-FR' : 'en-US', tz: 'UTC', pro: 'all', store: { settings: Object.assign({ natural: false }, settings) } }), p = H.page; await p.waitForTimeout(2500);
    for (const d of defs) { await p.evaluate(() => document.getElementById('expr').focus()); await p.keyboard.insertText(d); await p.keyboard.press('Enter'); await p.waitForTimeout(1500); }
    const got = await p.evaluate(async ([k, EACH, J, comma]) => {
      const Q = window.QalcPractice, o = { problems: [], judged: 0, bad: [] }, L = (t) => (comma ? String(t).replace(/\./g, ',') : String(t));
      for (const u of Q.units()) for (const lv of [1, 2, 3]) {
        if (!k) for (let i = 0; i < EACH; i++) { const P = Q.make(u, lv, 9000 + i * 7); o.problems.push({ u, lv, q: P.q, p: P.p, a: P.a, ask: P.ask, base: P.base, bits: P.bits, expr: P.expr, ans: P.ans, words: Q.ask(P).what, shown: P.ask === 'fx' ? Q.answer(P) : undefined }); }
        for (let i = 0; i < J; i++) {
          const P = Q.make(u, lv, 100 * k + i * 13 + 1), shown = Q.answer(P), right = [shown], wrong = [], q = P.ans;
          const f = (r) => (r[1] === 1 ? String(r[0]) : r[0] + '/' + r[1]);
          if (P.ask === 'x') { right.push(q.map(f).join(comma ? '; ' : ', '), q.map(f).join(' or ')); wrong.push(q.map((r) => f([r[0] + r[1], r[1]])).join(comma ? '; ' : ', ')); if (q.length > 1) wrong.push(f(q[0])); }
          else if (P.ask === 'fa') { right.push(f(q[0]), 'f’(' + P.a + ') = ' + f(q[0])); wrong.push(f([q[0][0] + 1, q[0][1]])); }
          else if (P.ask === 'fx') { right.push(shown.replace(/^.*?= /, ''), shown.replace(/^.*?= /, '').replace(/²/g, '^2').replace(/³/g, '^3').replace(/−/g, '-').replace(/ /g, '')); wrong.push(shown.replace(/^.*?= /, '') + ' + 1', P.expr); }
          else if (P.ask === 'b') { const s = shown.replace(/[₀-₉]+$/, ''); right.push(s.replace(/ /g, ''), s.replace(/ /g, '').toLowerCase()); wrong.push(P.base === 2 ? s.replace(/ /g, '') + '1' : s + '1'); }
          else { const v = q[0][0] / q[0][1]; if (/≈/.test(shown)) right.shift(); right.push(f(q[0])); if (P.dec) right.push(L(v)); wrong.push(L(v + 0.01), f([-q[0][0] - 1, q[0][1]])); }
          for (const [list, want] of [[right, true], [wrong, false]]) for (const t of list) { const r = await Q.judge(P, t); o.judged++; if (!!r.ok !== want) o.bad.push([k, u, lv, P.expr, t, want, r.msg || '', shown]); }
        }
      }
      return o;
    }, [k, EACH, J, settings.numfmt === 'comma']);
    out.problems.push(...got.problems); out.judged += got.judged; out.bad.push(...got.bad); await H.ctx.close();
  }
  await b.close(); console.log(JSON.stringify(out)); console.error('judged ' + out.judged + ', not as it should be ' + out.bad.length + ', page errors ' + C.errors.length); for (const x of out.bad.slice(0, 40)) console.error(JSON.stringify(x));
})();
