// QCalc 2.1.0 (fix/cas-check-more; ChatGPT's review of 12-13, M03, M04, M05) The check of an answer only Giac gave (casCheck), on the page
// with both engines (tests/server/dev_server.py with DEV_GIAC). A wrong answer of Giac is put in by the test (the reply of __dev/giac
// changed on its way to the page; the product is not changed); the engine's requests are read as the page sends them (__dev/send).
//   CC01 (M03) eigenvalues([[2,1],[1,2]]): [1  3], checked ("verified" in the line)
//   CC02 (M03) Giac answering 1,1 for it: not shown as checked (it was "verified": each of 1 and 1 is a root of det(A − λI) = 0, the
//        second root 3 was never asked for)
//   CC03 (M03) 3 × 3 and repeated roots: diag(2, 2, 3) answered 2,2,3 checked, answered 2,3,3 or 2,2,2 not checked; [[1,1],[0,1]]
//        (one root twice, one eigenvector) [1  1] checked; [[2,1,0],[0,2,0],[0,0,5]] checked; [[0,−1],[1,0]] (±i) checked
//   CC04 (M04) with 0 decimals, hexadecimal or fractions chosen to show answers: every value the checks ask the engine for comes back
//        with all its digits, in decimal (max_decimals −1, base 10, fraction decimal). With 0 decimals each answer of 8 problems comes
//        from the same engine with the same check and the same exact first form as with the settings of a new phone (∫₀¹ x⁷·ln(1 + x) dx
//        = 533/6720 was "0": Giac's 533/6720 compared with the engine's answer as shown, 0; ∫√(1 − x²) dx was the engine's
//        "1 × √(1 − x²) × x − 1i × ln(…)"); with hexadecimal and fractions, the same check where both lines are Giac's
//   CC05 (M05) sum(x, 9007199254740992, n, x): the five points of its check are 2⁵³ … 2⁵³ + 4, all different (they were 2⁵³, 2⁵³,
//        2⁵³ + 2, 2⁵³ + 4, 2⁵³ + 4: start + 1 as a JavaScript number), and it is checked
//   CC06 (M05) Giac's answer of that sum with 1 added: not checked (the values are whole numbers of 17 digits: compared within 10⁻¹² of
//        their size, 1 off passed)
//   CC07 (M03) ChatGPT's case against matching the sum with the trace: diag(1, 2, 3, 4) answered 1,1,4,4 (the same sum, 10) not
//        checked; answered 1,2,3,4 checked
//   CC--  no page errors
// Usage: node tests/ui/test-cascheck210.js http://127.0.0.1:8787/   (ONLY=CC02,CC05 runs some of them)
const ARGS = require('../lib/testrun.cjs');
const { bare } = require('../lib/sent.cjs');
const { chromium, counter, open, sleep } = require('./lib-review210.js');
const BASE = ARGS.base(8787);
const C = counter(), check = C.check;
const ONLY = (process.env.ONLY || '').split(',').filter(Boolean), want = (id) => !ONLY.length || ONLY.includes(id);
(async () => {
  const browser = await chromium.launch();
  // a page; wrong: { giac expression: (its real result) → the result given to the page }
  const page = async (o, wrong) => {
    const H = await open(browser, BASE, C, Object.assign({ lang: 'en' }, o || {}));
    H.reqs = [];
    H.page.on('request', (r) => { if (/__dev\/send/.test(r.url())) { try { const j = JSON.parse(r.postData()); if (j.cmd === 'calc') H.reqs.push(j); } catch (e) { } } });
    if (wrong) await H.page.route('**/__dev/giac?*', async (route) => {
      let q = null;
      try { q = JSON.parse(route.request().postData() || ''); } catch (e) { }
      const f = q && wrong[String(q.expr || '').replace(/\s+/g, '')];
      if (!f) return route.continue();
      const resp = await route.fetch(), t = JSON.parse(await resp.text());
      if (t.ok) t.result = f(String(t.result));
      H.injected = (H.injected || 0) + 1;
      return route.fulfill({ response: resp, body: JSON.stringify(t) });
    });
    // = and the line it made: its answer and the check of Giac's answer
    H.line = async (expr) => {
      H.reqs.length = 0;
      const r = await H.calc(expr);
      const h = await H.page.evaluate(() => { let s = localStorage.getItem('qalc.history') || '[]'; if (s.charCodeAt(0) === 1) s = s.slice(s.indexOf('\u0001', 2) + 1); return JSON.parse(s); });
      const last = r.added ? h[h.length - 1] : null;
      return { expr, added: r.added, result: r.result, msg: r.msg, check: last && last.cas ? last.cas.check : null, by: last && last.cas ? last.cas.by : null, reqs: H.reqs.slice() };
    };
    return H;
  };
  const brief = (x) => [x.result, x.check, x.msg];
  if (want('CC01') || want('CC02') || want('CC03')) {
    const H = await page({}, { 'eigenvals([[2,1],[1,2]])': () => '1,1', 'eigenvals([[2,0,0],[0,2,0],[0,0,3]])': () => '2,3,3' });
    const H2 = await page({}, { 'eigenvals([[2,0,0],[0,2,0],[0,0,3]])': () => '2,2,2' });
    const good = await page({});
    if (want('CC01')) {
      const r = await good.line('eigenvalues([[2,1],[1,2]])');
      check('CC01', '(M03) eigenvalues([[2,1],[1,2]]) = [1  3], checked', r.added === 1 && /^\[1\s+3\]$|^\[3\s+1\]$/.test(String(r.result).trim()) && r.check === 'verified', brief(r));
    }
    if (want('CC02')) {
      const r = await H.line('eigenvalues([[2,1],[1,2]])');
      check('CC02', '(M03) Giac answering 1,1 for it: not shown as checked', H.injected >= 1 && !(r.added && r.check === 'verified'), Object.assign(brief(r), { injected: H.injected }));
    }
    if (want('CC03')) {
      const g = {};
      for (const e of ['eigenvalues([[2,0,0],[0,2,0],[0,0,3]])', 'eigenvalues([[1,1],[0,1]])', 'eigenvalues([[2,1,0],[0,2,0],[0,0,5]])', 'eigenvalues([[0,-1],[1,0]])']) g[e] = await good.line(e);
      const w1 = await H.line('eigenvalues([[2,0,0],[0,2,0],[0,0,3]])'), w2 = await H2.line('eigenvalues([[2,0,0],[0,2,0],[0,0,3]])');
      check('CC03', '(M03) diag(2, 2, 3), [[1,1],[0,1]], [[2,1,0],[0,2,0],[0,0,5]], [[0,−1],[1,0]] checked; diag(2, 2, 3) answered 2,3,3 or 2,2,2 not checked',
        Object.values(g).every((r) => r.added === 1 && r.check === 'verified') && !(w1.added && w1.check === 'verified') && !(w2.added && w2.check === 'verified'),
        { good: Object.fromEntries(Object.entries(g).map(([k, r]) => [k, brief(r)])), wrong: [brief(w1), brief(w2)] });
    }
    await H.ctx.close(); await H2.ctx.close(); await good.ctx.close();
  }
  if (want('CC07')) {
    const e = 'eigenvalues([[1,0,0,0],[0,2,0,0],[0,0,3,0],[0,0,0,4]])';
    const W = await page({}, { 'eigenvals([[1,0,0,0],[0,2,0,0],[0,0,3,0],[0,0,0,4]])': () => '1,1,4,4' }), G = await page({});
    const w = await W.line(e), g = await G.line(e);
    check('CC07', '(M03) diag(1, 2, 3, 4) answered 1,1,4,4 (the same sum as the trace) not checked; 1,2,3,4 checked',
      W.injected >= 1 && !(w.added && w.check === 'verified') && g.added === 1 && g.check === 'verified' && /^\[1\s+2\s+3\s+4\]$/.test(String(g.result).trim()), { wrong: Object.assign(brief(w), { injected: W.injected }), good: brief(g) });
    await W.ctx.close(); await G.ctx.close();
  }
  if (want('CC04')) {
    // the problems: checked by values at points (partfrac, an antiderivative whose simplify does not give 0, a sum to n, eigenvalues, a
    // solution of an equation) and the answers that compare Giac's with the engine's (an exact form beside the engine's decimal)
    const P = ['partfrac(1/(x^2-1),x)', 'partfrac((x+3)/(x^2-3x+2),x)', 'integrate(x^7*ln(1+x),0,1)', 'integrate(ln(1+x)/x,0,1)', 'sum(x^2,1,n,x)',
      'sum(x,9007199254740992,n,x)', 'eigenvalues([[2,1],[1,2]])', 'integrate(sqrt(1-x^2))'];
    const first = (t) => String(t || '').split(/ [=≈] /)[0].trim();
    const ref = {}, bad = [], leak = [];
    const runAll = async (name, settings) => {
      const H = await page(settings ? { store: { settings: Object.assign({ natural: false, auto_rates: false, numfmt: 'dot' }, settings) } } : {});
      for (const e of P) {
        const r = await H.line(e);
        // the values the checks ask for: approximate, not kept, not a preview
        for (const q of r.reqs.filter((q) => q.store === false && q.preview === false && q.opts && q.opts.approx === 'approx')) {
          const o = q.opts;
          if (Number(o.max_decimals) >= 0 || (o.base !== undefined && Number(o.base) !== 10) || (o.fraction && !/^(decimal|auto)$/.test(o.fraction))) leak.push({ name, e, expr: q.expr.slice(0, 80), max_decimals: o.max_decimals, base: o.base, fraction: o.fraction });
        }
        if (!settings) { ref[e] = r; continue; }
        const a = ref[e];
        // With 0 decimals (the answer still in decimal): the same answer from the same engine, the same check, and the same first form
        // when it is exact (533/6720, π²/12; a form with decimals is shown with 0 of them, …− 4E31). With hexadecimal or fractions the
        // engine's own answer is already shown exactly (533/6720, 0x…), so whether Giac's exact form is put beside it is a matter of the
        // display (casTry looks at the answer as it will be shown): there, where both lines are Giac's, the same check
        const exactFirst = !/\d\.\d|\dE[−+-]?\d/.test(first(a.result));
        const ok = settings.max_decimals !== undefined
          ? r.added === a.added && r.by === a.by && r.check === a.check && (!exactFirst || first(r.result) === first(a.result))
          : !(r.by === 'giac' && a.by === 'giac' && r.check !== a.check) && r.added === a.added;
        if (!ok) bad.push({ name, e, now: brief(r), new_phone: brief(a) });
      }
      await H.ctx.close();
    };
    await runAll('new phone', null);
    await runAll('0 decimals', { max_decimals: 0 });
    await runAll('hexadecimal', { base: 16 });
    await runAll('fractions', { fraction: 'fraction' });
    check('CC04', '(M04) 0 decimals, hexadecimal, fractions: the values of the checks with all their digits in decimal; with 0 decimals the 8 answers as with the first settings (engine, check, exact form)',
      !leak.length && !bad.length && Object.values(ref).every((r) => r.added === 1), { leak: leak.slice(0, 4), nleak: leak.length, bad: bad.slice(0, 5), ref: Object.fromEntries(Object.entries(ref).map(([k, r]) => [k, brief(r)])) });
  }
  if (want('CC05') || want('CC06')) {
    const E = 'sum(x,9007199254740992,n,x)';
    const H = await page({});
    if (want('CC05')) {
      const r = await H.line(E);
      const pts = r.reqs.map((q) => /where["'\\]?n["']?=(\d+)$/.exec(bare(q.expr))).filter(Boolean).map((m) => m[1]);
      const want5 = [0n, 1n, 2n, 3n, 4n].map((d) => String(9007199254740992n + d));
      check('CC05', '(M05) sum(x, 2⁵³, n, x): its check at n = 2⁵³ … 2⁵³ + 4, five different points, checked', JSON.stringify(Array.from(new Set(pts))) === JSON.stringify(want5) && r.check === 'verified', { pts, check: r.check, result: r.result });
    }
    if (want('CC06')) {
      const W = await page({}, { 'sum(x,x,9007199254740992,n)': (t) => '(' + t + ')+1' }); // (Giac's form of the sum)
      const r = await W.line(E);
      check('CC06', '(M05) Giac\'s answer of that sum with 1 added: not checked', W.injected >= 1 && !(r.added && r.check === 'verified'), Object.assign(brief(r), { injected: W.injected }));
      await W.ctx.close();
    }
    await H.ctx.close();
  }
  check('CC--', 'no page errors', !C.errors.length, C.errors.slice(0, 5));
  await browser.close();
  C.done();
})().catch((e) => { console.error(e); process.exitCode = 2; });
