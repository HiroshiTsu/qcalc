  // ------------------------------------------------------------ Giac (2.1.0, feature/cas-giac, D-018 to D-020)
  // What goes to Giac, the symbolic calculations (a program of its own, Bridge.giac; cas.js translates both ways):
  //   only      the functions libqalculate does not have (eigenvalues, eigenvectors, laplace, ilaplace, partfrac): Giac at once
  //   first     a definite integral with a limit at ±∞, a sum whose upper limit is a letter or ∞: Giac first; when the engine also has
  //             an answer they are compared, and one that a numerical value does not confirm is not shown (D-018)
  //   fallback  integrate, limit, sum, product, solve, dsolve (a differential equation of the second order) that the engine leaves as
  //             they are: Giac then
  // Giac's answer is worked out by the engine with the settings and digits of now (a stored calculation: the line's answer and ans
  // are the engine's, the numbers text, as up to 2.0; up to 200,000 digits). 1 ÷ 0 stays the engine's (D-020).
  const GIAC_ONLY = ['eigenvalues', 'eigenvectors', 'laplace', 'ilaplace', 'invlaplace', 'partfrac'];
  const GIAC_ONLY_RE = new RegExp('(^|[^\\p{L}\\p{N}_])[\\d.]*(' + GIAC_ONLY.join('|') + ')\\s*\\(', 'u'); // ((2.2.1, CA-9) 2laplace(…) too: it was units multiplied, nJ·s·rad·m²
  const casOn = () => { try { return Bridge.giacPresent(); } catch (e) { return false; } };
  function casKind(expr) {
    const e = String(expr || '');
    if (!/[a-z]\s*\(/.test(e) || !casOn() || QalcCore.lex.giacRefused(e)) return null; // ((2.2.1 stage 4, K7) none for what toGiac does not send, the same rule: "= works it out in Giac" was said for laplace(t => 2, t, s))
    if (GIAC_ONLY_RE.test(e)) return 'only';
    let first = false;
    for (const m of e.matchAll(/(^|[^\p{L}\p{N}_])(integrate|sum)\s*\(/gu)) {
      const a = topArgs(e.slice(m.index + m[0].length));
      if (!a) continue;
      if (m[2] === 'integrate' && a.length >= 3 && (/∞|\binf(inity)?\b/.test(a[1]) || /∞|\binf(inity)?\b/.test(a[2]))) first = true;
      if (m[2] === 'sum' && a.length >= 3 && (/∞|\binf(inity)?\b/.test(a[2]) || /[\p{L}]/u.test(a[2].replace(/\binf(inity)?\b|∞|π|pi|e\b/g, '')))) first = true;
    }
    if (first) return 'first';
    if (casRuleForm(e)) return 'rule';
    return /(^|[^\p{L}\p{N}_])(integrate|limit|sum|product|solve|dsolve)\s*\(/u.test(e) ? 'fallback' : null;
  }
  // ((2.1.0, feature/cas-rules, D-028) a definite integral of a form the rules of cas.js work out (RULES): ln(sin …) or ln(cos …) in it
  // (beta, scale), or ln(1 ± …)/x of its variable (log1p). It goes to Giac at once with the rules ("rule": the engine tried ln(sin kx) for
  // its whole time limit, 20 s, and found nothing); when they give no answer, the engine after, as before. Only the form is looked at
  // here: the rules themselves check their conditions
  function casRuleForm(e) {
    for (const m of e.matchAll(/(^|[^\p{L}\p{N}_])integrate\s*\(/gu)) {
      const a = topArgs(e.slice(m.index + m[0].length));
      if (!a || (a.length !== 3 && a.length !== 4)) continue;
      const f = a[0].replace(/\s+|\\(?=[A-Za-z])/g, ''), v = (a.length === 4 ? a[3] : [...'xyz' + f].find((l) => f.includes(')/' + l) && l !== '(' && l !== '\\' && l.toLowerCase() !== l.toUpperCase()) || 'x').trim().replace(/^\\/, '');
      if (!/^[A-Za-z]$/.test(v)) continue;
      if (/(^|[^\p{L}\p{N}_])ln\((sin|cos)\(/u.test(f)) return true;
      if (new RegExp('(^|[^\\p{L}\\p{N}_])ln\\(1[+−-][^()]*' + v + '[^()]*\\)/' + v + '(?![\\p{L}\\p{N}_(^])', 'u').test(f)) return true; // var-ok: one form looked for, ln(1 ± …)/v: not found, the engine is asked first
    }
    return false;
  }
  // whether the engine left it unworked out: no answer to show (undoneMessage), or the function still there
  function casUnsolved(r, expr) {
    if (!r || !r.ok) return !(r && (r.code === 'cancelled'));
    if (r.timeout) return true;
    if (!r.result) return true;
    if (undoneMessage(r.result, r.messages, expr)) return true;
    return /∫\(|(?:^|[^\p{L}\p{N}_])(integrate|limit|solve|dsolve)\(|Σ\(|∏\(/u.test(String(r.result).split(/ [=≈] /).pop());
  }
  // ((2.1.0, feature/cas-rules, D-028) the engine's answer of a definite integral or a sum only a decimal: the engine found no exact form
  // (not one it found and the page does not show first, a fraction of 5 digits or more: plainerForms), the setting "Automatic", no
  // decimals typed (0.5 asks for decimals)
  function casApproxOnly(r, expr) {
    if (!r || !r.ok || r.timeout || !r.result || r.cas || !r.approx || r.plainer || S.approx !== 'auto') return false;
    const e = String(expr || '');
    if (!/(^|[^\p{L}\p{N}_])(integrate|sum)\s*\(/u.test(e) || /\d\.\d/.test(e)) return false;
    return /^[−+-]?\d[\d.]*(?:E[−+-]?\d+)?$/.test(String(r.result).trim().replace(/^≈\s*/, ''));
  }
  // ((2.1.0, fix/anti-giac, the owner's decision of 12-13 15:31; B-9: I07) an antiderivative the engine gave with i or with decimals in it
  // (∫√(1 − x²) dx = 0.5 × √(1 − x²) × x − 0.5i × ln(ix + √(1 − x²)) + C: arcsin as a complex logarithm), the integrand typed without
  // i and decimals, "Automatic": Giac's antiderivative instead, when it has neither and its derivative is the integrand (casCheck,
  // verified); else the engine's answer stays
  function casAntiOdd(r, expr) {
    if (!r || !r.ok || r.timeout || !r.result || r.cas || S.approx !== 'auto') return false;
    const e = String(expr || '').trim();
    if (!/^integrate\(.*\)$/su.test(e)) return false; // (the integral alone, not a part of an expression)
    const a = topArgs(e.slice('integrate('.length));
    if (!a || a.length > 2 || a.join(',').length !== e.length - 'integrate()'.length) return false; // (one call: not integrate(f) + integrate(g))
    if (/\d\.\d/.test(e) || /(^|[^\p{L}\p{N}_])i(?![\p{L}\p{N}_(])/u.test(a[0])) return false;
    const t = String(r.result).split(/ [=≈] /)[0];
    return /(^|[^\p{L}\p{N}_])i(?![\p{L}\p{N}_(])|\d\.\d/u.test(t);
  }
  // what the preview says of an expression that = gives to Giac (the engine's answer is not shown: it has none, or it read the name as units), or ''
  function casHint(expr, r) {
    // ((2.1.0, fix/preview-after-eq, the reviewer's of 12-13) in degrees or gradians with sin …, = does not give it to Giac (fix/cas-wrong):
    // the preview says so, as = will ("angle"), when Giac would have been asked at once or the engine has no answer of its own. Until then
    // it showed the engine's reading of Giac's name as units: laplace(sin(t), t, s) ≈ 5.12… × sin(1 t) × pGy·s·rad·m² … "Did you mean
    // replace?". An answer of the engine's own stays (an integral of sin in degrees)
    if (casAngled(engineOpts.shown(), expr)) {
      const k0 = casKind(expr);
      return k0 && (k0 === 'only' || casUnsolved(r, expr)) ? CAS_FAIL().angle : '';
    }
    const k = casKind(expr);
    if (!k || ((k === 'fallback' || k === 'first' || k === 'rule') && !casUnsolved(r, expr))) return '';
    return tr('t.press-to-calculate-it-with.3bac77', 'Press = to calculate it with Giac (the symbolic calculations)', '＝ で Giac（記号計算）を使って計算します');
  }
  let casUsed = false;
  // ((R3, 2.2.0) loaded once for all who ask, again after a failure: QalcCore.async.once, core/src/async.ts)
  const casLoading = QalcCore.async.once(() => new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = 'cas.js'; sc.onload = () => (window.QCAS ? res(window.QCAS) : rej(new Error('cas.js'))); sc.onerror = () => { sc.remove(); rej(new Error('cas.js')); }; document.head.append(sc); }));
  function casLoad() {
    if (window.QCAS) return Promise.resolve(window.QCAS);
    return casLoading();
  }
  const CAS_FAIL = () => ({
    angle: tr('t.could-not-calculate-the.882729', 'Could not calculate: the symbolic calculations (Giac) work in radians; set the angle to radians', '計算できませんでした（記号計算（Giac）はラジアンで計算します。角度をラジアンにしてください）'), // ((2.1.0, fix/cas-wrong)
    timeout: tr('t.could-not-calculate-it-took.393822', 'Could not calculate: it took longer than the time limit, also with Giac', '計算できませんでした（Giac でも制限時間を過ぎました）'),
    nolimit: tr('t.could-not-calculate-the.4172e2', 'Could not calculate: the limit does not exist', '計算できませんでした（極限はありません）'),
    empty: tr('t.no-solution-was-found.bc319f', 'No solution was found', '解は見つかりませんでした'),
    absent: tr('t.could-not-calculate-this.49919f', 'Could not calculate: this needs Giac, which is not in this version of the app', '計算できませんでした（Giac が要りますが、このアプリの版には入っていません）'),
    differ: tr('t.could-not-calculate-the-two.d81d0a', 'Could not calculate: the two calculation engines gave different answers', '計算できませんでした（2 つの計算エンジンの答えが違いました）'),
    check: tr('t.could-not-calculate-the.475df4', 'Could not calculate: the answer found did not pass its check', '計算できませんでした（求めた答えが検算で合いませんでした）') // ((2.1.0, B-7, D-024)
  });
  // ((2.1.0, fix/interior-pole, fix/limit-sides) the text of a failure of casTry: its own (c.text: a pole inside the interval, the two
  // one-sided limits) or CAS_FAIL's
  const casFailText = (c) => (c && c.text) || (c && CAS_FAIL()[c.fail]);
  // ((2.1.0, fix/cas-check-more, M04) what is only how an answer is shown — its decimals, its base, fractions, its notation, the form of a
  // complex number — as a new phone has it, for the values a check asks for and for the choices made from the engine's answer: they do
  // not change with those settings. With 0 decimals the values compared were whole numbers (−1.158… as −1: a wrong answer near it would
  // pass), and ∫₀¹ x⁷·ln(1 + x) dx ≈ 0.079 was "0", so Giac's 533/6720 was not the same and was not shown. The angle, the units, the
  // precision and the structuring stay as set
  const CAS_PLAIN = { max_decimals: -1, base: 10, fraction: 'auto', notation: 'auto', complex: 'rect' };
  const casPlain = (opts, more) => Object.assign({}, opts || engineOpts.shown(), CAS_PLAIN, more || {});
  const casShownPlain = (opts) => !opts || Object.keys(CAS_PLAIN).every((k) => opts[k] === undefined || String(opts[k]) === String(CAS_PLAIN[k]));
  // ((M04) the engine's answer as it is with those settings, for the choices made from it (left unworked out, only a decimal, an
  // antiderivative with i or decimals) and its value compared with Giac's: r itself when they are the settings, else worked out again
  // with them (not kept, as a preview). With 0 decimals ∫√(1 − x²) dx was "1 × √(1 − x²) × x − 1i × ln(…)": no decimal seen, so Giac's
  // (√(1 − x²)·x + arcsin x)/2 was not asked for
  async function casPlainReply(r, expr, opts, limitMs) {
    if (!r || casShownPlain(opts)) return r;
    const o = casPlain(opts), t0 = clock.now(), p = await Bridge.send('calc', { expr, opts: o, timeout: limitMs, store: false, preview: true, max_chars: MAX_RESULT });
    // ((fix/interval-answer) with digits it lost worked out again, as = does (settleLoss)
    return p && p.ok && !p.timeout ? settleLoss(await fixIntegral(plainerForms(p, expr), expr, o), expr, o, limitMs - (clock.now() - t0)) : r; // (as the engine's answer of = comes: engineNow)
  }
  // the engine's comparison of two values (no JavaScript number): true, false, or null when it cannot tell
  // ((2.2.1, stage 1, K2) the checks of Giac's answers and the forms of the integrals ask (Bridge.ask): with preview false, a definition ran
  async function casSame(a, b, opts) {
    const r = await Bridge.ask('calc', { expr: 'abs((' + a + ') − (' + b + ')) ≤ 10^(−10) × (1 + abs(' + b + '))', opts: casPlain(opts, { approx: 'approx', precision: 30 }), timeout: 8000 });
    const t = r && r.ok ? String(r.result || '').trim() : '';
    return /^(true|1)$/.test(t) ? true : /^(false|0)$/.test(t) ? false : null;
  }
  // ((2.1.0, B-7, PoC-10, D-024; R-9 of the review of 12-13) the check of an answer that only Giac gave (the engine had none):
  // 'verified', 'contradicted' (not shown: CAS_FAIL check) or 'unknown' (shown as before, "Calculated with Giac"; D-024 leaves a mark
  // "checked" undecided, so none is shown). The engine does the numbers (30 digits, the decimals as text, no JavaScript number):
  //   integrate(f) (no limits)  Giac's simplify(diff(F) − f) is 0; else F′ (the engine's derivative at the point) = f at 5 points
  //   solve(f = g, v)           each solution put in: f = g (one outside the domain, −2 of ln x + ln(x − 1) = ln 6, does not pass)
  //   dsolve(eq[, y0])          the solution, its constants given values, put into the equation at 3 points; y(0) = y0
  //   eigenvalues(A)            as many as the rows of A, each with det(A − λI) = 0
  //   partfrac(f[, v])          the same values as f at 5 points
  //   sum, product to a letter  the same values as the engine's sum (product) for the letter = the lower limit … 4 more
  // At points: 'contradicted' when 2 or more disagree and none agrees, 'verified' when 2 or more agree and none disagrees, else unknown.
  // Not checked (unknown): what the engine has no value of (a definite integral or a limit), infinite sums, laplace, ilaplace,
  // eigenvectors, and whether the solutions are all of them (x² = 4 answered {2} is not found out; R-9)
  const CK_PTS = ['0.37', '1.23', '2.71', '−0.83', '0.59'], CK_CONST = ['0.7', '−1.3', '1.9', '−0.4', '2.3', '−2.1'];
  // the engine's value of expr as a decimal (30 digits, a real or a complex number, as text), or null
  // ((2.1.0, fix/approx-setting) the checks ask the engine for its approximate mode, approx: 'approx' (the engine knows 'exact',
  // 'approx' and 'dual'; the 'always' sent until then was taken as automatic: exact forms worked out too, then the decimal taken)
  async function casNum(expr, opts) {
    const r = await Bridge.ask('calc', { expr, opts: casPlain(opts, { approx: 'approx', precision: 60, grouping: false, fraction: 'decimal', units: 'none' }), timeout: 8000 });
    if (!r || !r.ok || r.timeout || !r.result || (r.messages || []).some((m) => m.type === 'error')) return null;
    const v = String(r.result).split(/ [=≈] /).pop().trim();
    return /\d/.test(v) && /^[−+\-\d.Ei ]+$/.test(v) ? v : null;
  }
  // a and b (numbers as text, or expressions of them) the same within 10⁻¹² (10⁻⁸ for an answer with decimals) of their size, or of
  // size (the size of the terms that cancel in a and b: an equation put in, whose sides are 0 by cancelling terms of 10¹⁹ at x = 2.71)
  async function casClose(a, b, loose, size) {
    const r = await Bridge.ask('calc', { expr: 'abs((' + a + ') − (' + b + ')) ≤ 10^(−' + (loose ? 8 : 12) + ') × (1 + abs(' + a + ') + abs(' + b + ')' + (size ? ' + ' + size : '') + ')', opts: casPlain(engineOpts.shown(), { approx: 'approx', precision: 60, units: 'none' }), timeout: 8000 });
    const t = r && r.ok && !r.timeout ? String(r.result || '').trim() : '';
    return /^(true|1)$/.test(t) ? true : /^(false|0)$/.test(t) ? false : null;
  }
  const ckVerdict = (agree, disagree) => (disagree >= 2 && !agree ? 'contradicted' : agree >= 2 && !disagree ? 'verified' : 'unknown');
  const listOf = (t) => { const x = String(t).trim(); if (!/^\[/.test(x)) return [x]; const a = topArgs(x.slice(1).replace(/\]$/, ')')); return a ? a.map((q) => q.trim()) : null; };
  async function casCheck(expr, ans, giacAns, opts) {
    const m = /^\s*(integrate|solve|dsolve|eigenvalues|partfrac|sum|product)\(/.exec(expr);
    if (!m) return (await (await casLoad()).transforms(expr, async (e) => { const r = await Bridge.giac('eval', { expr: e, timeout: 8000 }); return r && r.ok && r.result !== undefined ? String(r.result).trim() : null; })) || 'unknown'; // ((2.2.1, CA-8) laplace, ilaplace
    const a = topArgs(expr.slice(m[0].length));
    if (!a || expr.slice(m[0].length + a.join(',').length).trim() !== ')') return 'unknown';
    const f = m[1], loose = /\d\.\d/.test(ans);
    // values at the points: [agree, disagree]
    const atPoints = async (pts, one) => { let ok = 0, bad = 0; for (const p of pts) { const r = await one(p); if (r === true) ok++; else if (r === false) bad++; } return ckVerdict(ok, bad); };
    if (f === 'integrate' && a.length >= 3 && !(a.length === 4 && a[1].trim() === 'undefined')) return casDefinite(a, ans, opts, loose);
    if (f === 'integrate') {
      const v = a.length === 1 ? (await casLoad()).variable(a[0]) : a.length === 2 ? a[1].trim() : a.length === 4 && a[1].trim() === 'undefined' ? a[3].trim() : null;
      if (!v || !/^\\?[A-Za-z]$/.test(v)) return 'unknown';
      try {
        const C = await casLoad(), fg = C.toGiac(a[0], v.replace(/^\\/, ''));
        if (fg && giacAns) { const g = await Bridge.giac('eval', { expr: 'simplify(diff(' + giacAns + ',' + v.replace(/^\\/, '') + ')-(' + fg + '))', timeout: 8000 }); if (g && g.ok && String(g.result).trim() === '0') return 'verified'; }
      } catch (e) { /* the numbers then */ }
      return atPoints(CK_PTS, async (p) => {
        const d = await casNum('diff(' + ans + ', ' + v + ', 1, ' + p + ')', opts), y = d === null ? null : await casNum('(' + a[0] + ') where ' + v + ' = ' + p, opts);
        return d === null || y === null ? null : casClose(d, y, loose);
      });
    }
    if (f === 'partfrac') {
      const v = a.length > 1 ? a[1].trim() : (await casLoad()).variable(a[0]);
      return atPoints(CK_PTS, async (p) => {
        const u = await casNum('(' + ans + ') where ' + v + ' = ' + p, opts), y = u === null ? null : await casNum('(' + a[0] + ') where ' + v + ' = ' + p, opts);
        return u === null || y === null ? null : casClose(u, y, loose);
      });
    }
    if (f === 'solve') {
      const eq = topSplit(a[0], '='), v = a.length > 1 ? a[1].trim() : (await casLoad()).variable(a[0]), sols = listOf(ans);
      if (!eq || !sols || !sols.length || !/^\\?[A-Za-z]$/.test(v)) return 'unknown';
      let all = true;
      for (const x of sols) {
        const L = await casNum('(' + eq[0] + ') where ' + v + ' = (' + x + ')', opts), R = L === null ? null : await casNum('(' + eq[1] + ') where ' + v + ' = (' + x + ')', opts);
        const ok = L === null || R === null ? null : await casClose(L, R, loose || /\d\.\d/.test(x));
        if (ok === false) return 'contradicted';
        if (ok !== true) all = false;
      }
      return all ? 'verified' : 'unknown';
    }
    if (f === 'dsolve') {
      const eq = a[0].replace(/\s+/g, ''), y0 = a.length > 1 ? a[1].trim() : null;
      const ks = Array.from(new Set(ans.match(/'C[₀-₉]+'/g) || []));
      if (ks.length > CK_CONST.length || !/=/.test(eq)) return 'unknown';
      let S = ans;
      ks.forEach((k, i) => { S = S.split(k).join('(' + CK_CONST[i] + ')'); });
      if (y0 !== null) { const v0 = await casNum('(' + S + ') where x = 0', opts); if (v0 !== null && await casClose(v0, y0, loose) === false) return 'contradicted'; }
      return atPoints(CK_PTS.slice(0, 3), async (p) => {
        const Y = await casNum('(' + S + ') where x = ' + p, opts);
        if (Y === null) return null;
        let t = eq, bad = false;
        const size = ['abs(' + Y + ')'];
        for (const dm of Array.from(new Set(eq.match(/diff\(y,x(?:,\d+)?\)/g) || []))) {
          const n = (/,(\d+)\)$/.exec(dm) || [0, '1'])[1], D = await casNum('diff(' + S + ', x, ' + n + ', ' + p + ')', opts);
          if (D === null) { bad = true; break; }
          t = t.split(dm).join('(' + D + ')');
          size.push('abs(' + D + ')');
        }
        if (bad || /diff\(/.test(t)) return null;
        t = t.replace(/(^|[^\p{L}\p{N}_'])y(?![\p{L}\p{N}_'(])/gu, '$1(' + Y + ')').replace(/(^|[^\p{L}\p{N}_'])x(?![\p{L}\p{N}_'(])/gu, '$1(' + p + ')'); // var-ok: Giac's own text, with every * written
        const e2 = topSplit(t, '=');
        return e2 ? casClose(e2[0], e2[1], loose, size.join(' + ')) : null;
      });
    }
    if (f === 'eigenvalues') {
      const M = a[0].trim(), n = /^\[\s*\[/.test(M) ? (topArgs(M.slice(1).replace(/\]\s*$/, ')')) || []).length : M.split(';').length, ls = listOf(ans);
      if (!ls || n < 1 || ls.length !== n) return 'unknown';
      let all = true;
      for (const l of ls) {
        const r = await Bridge.ask('calc', { expr: 'abs(det((' + M + ') − (' + l + ') × identity(' + n + '))) ≤ 10^(−' + (loose ? 8 : 12) + ') × (1 + abs(det((' + M + ') − ((' + l + ') + 1) × identity(' + n + '))))', opts: casPlain(engineOpts.shown(), { approx: 'approx', precision: 30 }), timeout: 8000 });
        const t = r && r.ok && !r.timeout ? String(r.result || '').trim() : '';
        if (/^(false|0)$/.test(t)) return 'contradicted';
        if (!/^(true|1)$/.test(t)) all = false;
      }
      // ((2.1.0, fix/cas-check-more, M03) and as many times as they are roots: det(A − xI) = (λ₁ − x)(λ₂ − x)…(λₙ − x) at n points x = 0 …
      // n − 1 (both are polynomials of degree n with the same first term (−x)ⁿ, so their difference, of degree n − 1 at most, is 0 when it
      // is 0 at n points). Each of 1, 1 is a root of det(A − λI) for [[2,1],[1,2]], whose roots are 1 and 3: [1, 1] passed. Not known at a
      // point (the engine had no answer): not checked
      if (all) {
        const P = (x) => ls.map((l) => '((' + l + ') − (' + x + '))').join(' × '), D = (x) => 'det((' + M + ') − (' + x + ') × identity(' + n + '))';
        for (let x = 0; x < n; x++) {
          const r = await Bridge.ask('calc', { expr: 'abs(' + D(x) + ' − ' + P(x) + ') ≤ 10^(−' + (loose ? 8 : 12) + ') × (1 + abs(' + D(x) + ') + abs(' + P(x) + '))', opts: casPlain(engineOpts.shown(), { approx: 'approx', precision: 30 }), timeout: 8000 });
          const t = r && r.ok && !r.timeout ? String(r.result || '').trim() : '';
          if (/^(false|0)$/.test(t)) return 'contradicted';
          if (!/^(true|1)$/.test(t)) all = false;
        }
      }
      return all ? 'verified' : 'unknown';
    }
    if (f === 'sum' || f === 'product') {
      const lo = (a[1] || '').trim(), hi = (a[2] || '').trim(), k = a.length > 3 ? a[3].trim() : (await casLoad()).variable(a[0]);
      const L = /^\\?([A-Za-z])$/.exec(hi);
      if (!L || !/^[−-]?\d+$/.test(lo) || /∞|inf/.test(hi)) return 'unknown';
      // ((2.1.0, fix/cas-check-more, M05) the points as whole numbers of any size (BigInt: start + 1 as a JavaScript number was start again
      // from 2⁵³ on, the five points 2⁵³, 2⁵³, 2⁵³ + 2, 2⁵³ + 4, 2⁵³ + 4); two values that are both whole numbers are compared exactly (within
      // 10⁻¹² of their size, an answer 1 off passed at 4.5 × 10¹⁶)
      const q = /^[xyz]$/.test(L[1]) ? L[1] : "'" + L[1] + "'", start = BigInt(lo.replace('−', '-'));
      const whole = (t) => /^[−-]?\d+$/.test(t) ? BigInt(t.replace('−', '-')) : null;
      return atPoints([0n, 1n, 2n, 3n, 4n].map((d) => String(start + d)), async (mm) => {
        const u = await casNum('(' + ans + ') where ' + q + ' = ' + mm, opts), w = u === null ? null : await casNum(f + '(' + a[0] + ', ' + lo + ', ' + mm + ', ' + k + ')', opts);
        if (u === null || w === null) return null;
        const U = whole(u), W = whole(w);
        return U !== null && W !== null ? U === W : casClose(u, w, loose);
      });
    }
    return 'unknown';
  }
  // the engine's true or false for a condition of numbers (60 digits), or null
  async function casBoolNum(expr) {
    const r = await Bridge.ask('calc', { expr, opts: casPlain(engineOpts.shown(), { approx: 'approx', precision: 60, units: 'none' }), timeout: 8000 });
    const t = r && r.ok && !r.timeout ? String(r.result || '').trim() : '';
    return /^(true|1)$/.test(t) ? true : /^(false|0)$/.test(t) ? false : null;
  }
  // a definite integral that Giac answered and the engine has no value of (R-9: the ordinary integral, not its principal value): Giac's
  // antiderivative F, the real singular points of f inside (a, b) and F's one-sided limits there and at a and b. F going to ±∞ (or having
  // no limit) at one of them: the integral does not exist, and a finite answer is contradicted (∫₀¹ 1/(x − ½) dx = 0 is the principal
  // value). Else the sum of F's changes on the pieces between them is compared with the answer. A singular point Giac does not list
  // (tan x lists ±π/2 only) leaves it unknown only when the pieces do not give the answer
  async function casDefinite(a, ans, opts, loose) {
    const C = await casLoad();
    const v = ((a.length > 3 ? a[3] : C.variable(a[0])) || '').trim().replace(/^\\/, ''), fg = C.toGiac(a[0], v), lo = C.toGiac(a[1]), hi = C.toGiac(a[2]);
    if (!fg || !lo || !hi || !/^[A-Za-z]$/.test(v)) return 'unknown';
    const g = async (e) => { const r = await Bridge.giac('eval', { expr: e, timeout: 8000 }); return r && r.ok && r.result !== undefined ? String(r.result).trim() : null; };
    // ((2.1.0, fix/cas-wrong) an interval the other way (∫₁⁻¹): its pieces from the smaller end, and ∫ₐᵇ = −∫ᵇₐ (until then the points
    // inside were looked for between a and b in that order, none was found, and ∫₁⁻¹ 1/x dx = 0 passed its check)
    const rev = /inf|∞/.test(a[1] + a[2]) ? false : await casBoolNum('(' + a[1] + ') > (' + a[2] + ')');
    if (rev === null) return 'unknown';
    const [aLo, aHi, gLo, gHi] = rev ? [a[2], a[1], hi, lo] : [a[1], a[2], lo, hi];
    const F = await g('integrate(' + fg + ',' + v + ')');
    if (!F || /\b(integrate|int)\(/.test(F)) return 'unknown';
    const sing = await g('singular(' + fg + ',' + v + ')');
    if (!sing || !/^\[.*\]$/.test(sing)) return 'unknown';
    const inner = [];
    for (const s0 of (sing.length > 2 ? topArgs(sing.slice(1, -1) + ')') || [] : [])) {
      const sg = s0.trim();
      if (/(^|[^A-Za-z])i([^A-Za-z]|$)/.test(sg)) continue; // (not real)
      const e = C.fromGiac(sg);
      if (e.none || e.letters.length) return 'unknown';
      const inside = await casBoolNum('((' + e.expr + ') > (' + aLo + ')) and ((' + e.expr + ') < (' + aHi + '))');
      if (inside === null) return 'unknown';
      if (inside) inner.push({ g: sg, e: e.expr });
    }
    for (let i = 1; i < inner.length; i++) for (let j = i; j > 0; j--) { const lt = await casBoolNum('(' + inner[j].e + ') < (' + inner[j - 1].e + ')'); if (lt === null) return 'unknown'; if (lt) [inner[j], inner[j - 1]] = [inner[j - 1], inner[j]]; else break; }
    // F's limit at p from the side dir (+1 from the right, −1 from the left; none at ±∞): { e } or { inf } or null
    const lim = async (p, dir) => {
      const r = await g('limit(' + F + ',' + v + ',' + p + (/inf/.test(p) ? '' : ',' + dir) + ')');
      if (!r) return null;
      if (/infinity|\bundef\b|bounded_function/.test(r)) return { inf: true };
      const e = C.fromGiac(r);
      return e.none || e.letters.length ? null : { e: e.expr };
    };
    const ends = [gLo].concat(inner.map((q) => q.g)).concat([gHi]), parts = [];
    let inf = false, gone = false;
    for (let i = 0; i + 1 < ends.length; i++) {
      const L = await lim(ends[i], 1), R = await lim(ends[i + 1], -1);
      if (!L || !R) { gone = true; continue; }
      if (L.inf || R.inf) { inf = true; continue; }
      parts.push('(' + R.e + ') − (' + L.e + ')');
    }
    if (inf) return /∞/.test(ans) ? 'unknown' : 'contradicted';
    if (gone || !parts.length || /∞/.test(ans)) return 'unknown';
    const ok = await casClose(ans, rev ? '−(' + parts.join(' + ') + ')' : parts.join(' + '), loose);
    return ok === true ? 'verified' : ok === false ? 'contradicted' : 'unknown';
  }
  // ((2.1.0, fix/interior-pole, the owner's decision of 12-13 15:31; B-9: interior_pole) a definite integral that has no value found (Giac
  // has none, or its answer did not pass its check: ∫₀¹ 1/(x − ½) dx = 0 is the principal value): when the integrand has a pole inside the
  // interval, it is said so, "The integral diverges (x = ½ is a pole inside the interval)". A pole: a real singular point c of f (Giac's
  // singular()) strictly inside, where (x − c)·f tends to a number that is not 0, or to ±∞, from one side at least: f is then at least as
  // large as k/|x − c| on that side, and its integral there is infinite. A point that can be taken away (sin x / x at 0) or whose integral
  // is finite (1/√|x − 1|, ln|x|: (x − c)·f → 0) is not one: nothing is said then, as before. { fail: 'pole', text } or null
  async function casPoleFail(expr, C) {
    const e = String(expr || '').trim();
    if (!/^integrate\(.*\)$/s.test(e)) return null;
    const a = topArgs(e.slice('integrate('.length));
    if (!a || a.length < 3 || a.join(',').length !== e.length - 'integrate()'.length) return null;
    const v = ((a.length > 3 ? a[3] : C.variable(a[0])) || '').trim().replace(/^\\/, ''), fg = C.toGiac(a[0], v);
    if (!fg || !/^[A-Za-z]$/.test(v) || !C.toGiac(a[1]) || !C.toGiac(a[2])) return null;
    const g = async (q) => { const r = await Bridge.giac('eval', { expr: q, timeout: 8000 }); return r && r.ok && r.result !== undefined ? String(r.result).trim() : null; };
    const sing = await g('singular(' + fg + ',' + v + ')');
    if (!sing || !/^\[.+\]$/.test(sing)) return null;
    for (const s0 of topArgs(sing.slice(1, -1) + ')') || []) {
      const sg = s0.trim(), c = C.fromGiac(sg);
      if (/(^|[^A-Za-z])i([^A-Za-z]|$)/.test(sg) || c.none || c.letters.length) continue; // (not real, or with a letter: tan's π/2 + n·π)
      const inside = await casBoolNum('(((' + c.expr + ') > (' + a[1] + ')) and ((' + c.expr + ') < (' + a[2] + '))) or (((' + c.expr + ') > (' + a[2] + ')) and ((' + c.expr + ') < (' + a[1] + ')))');
      if (inside !== true) continue;
      for (const dir of [1, -1]) {
        const L = await g('limit((' + v + '-(' + sg + '))*(' + fg + '),' + v + ',' + sg + ',' + dir + ')');
        if (!L) continue;
        const Le = /infinity/.test(L) ? null : C.fromGiac(L);
        const pole = /^[+-]?infinity$/.test(L) || (!!Le && !Le.none && !Le.letters.length && (await casBoolNum('abs(' + Le.expr + ') > 0')) === true);
        if (!pole) continue;
        const shown = await Bridge.send('calc', { expr: c.expr, opts: engineOpts.shown({ approx: 'exact', fraction: 'fraction' }), timeout: 3000, store: false, preview: true }); // (1/2, π/2) // shown-only: the point said in the message
        const at = shown && shown.ok && shown.result && !shown.timeout ? String(shown.result).split(/ [=≈] /)[0].trim() : c.expr;
        return { fail: 'pole', text: trf('t.the-integral-diverges-is-a.255e28', 'The integral diverges ({0} = {1} is a pole inside the interval)', '積分は発散します（{0} = {1} が区間の中の極です）', v, at) };
      }
    }
    return null;
  }
  // ((2.1.0, fix/limit-sides, the owner's decision of 12-13 15:31; B-9: one_sided_limit) a limit from both sides that has no value found
  // (Giac: "the one-sided limits are distinct", or undef): its two one-sided limits (Giac's), and when they differ, it is said so with
  // them, "The limit does not exist (from the left −2, from the right 2)". Not when a side has no limit or the two are the same or cannot
  // be compared: nothing is said then, as before. { fail: 'sides', text } or null
  async function casSidesFail(expr, C) {
    const e = String(expr || '').trim();
    if (!/^limit\(.*\)$/s.test(e)) return null;
    const a = topArgs(e.slice('limit('.length));
    if (!a || a.length < 2 || a.length > 3 || a.join(',').length !== e.length - 'limit()'.length) return null; // (no side given)
    const v = (a.length > 2 ? a[2] : 'x').trim().replace(/^\\/, ''), fg = C.toGiac(a[0], v), pg = C.toGiac(a[1]);
    if (!fg || !pg || !/^[A-Za-z]$/.test(v) || /inf|∞/.test(a[1])) return null;
    const side = async (dir) => {
      const r = await Bridge.giac('eval', { expr: 'limit(' + fg + ',' + v + ',' + pg + ',' + dir + ')', timeout: 8000 });
      const t = r && r.ok && r.result !== undefined ? String(r.result).trim() : '';
      if (/^\+infinity$/.test(t)) return { inf: 1, text: '+∞' };
      if (/^-infinity$/.test(t)) return { inf: -1, text: '−∞' };
      const b = t && !/infinity|undef|bounded_function/.test(t) ? C.fromGiac(t) : null;
      if (!b || b.none || b.letters.length) return null;
      const shown = await Bridge.send('calc', { expr: b.expr, opts: engineOpts.shown({ approx: 'exact', fraction: 'fraction' }), timeout: 3000, store: false, preview: true }); // shown-only: the point said in the message
      return shown && shown.ok && shown.result && !shown.timeout ? { e: b.expr, text: String(shown.result).split(/ [=≈] /)[0].trim() } : null;
    };
    const L = await side(-1), R = L ? await side(1) : null;
    if (!L || !R) return null;
    const same = L.inf || R.inf ? L.inf === R.inf : await casBoolNum('abs((' + L.e + ') − (' + R.e + ')) ≤ 10^(−30)');
    if (same !== false) return null;
    return { fail: 'sides', text: trf('t.the-limit-does-not-exist.dda71b', 'The limit does not exist (from the left {0}, from the right {1})', '極限はありません（左から {0}、右から {1}）', L.text, R.text) };
  }
  // the two sides of a relation at the top level (f = g; f alone is f = 0), or null
  function topSplit(t, rel) {
    let d = 0;
    for (let i = 0; i < t.length; i++) {
      const c = t[i];
      if ('([{'.indexOf(c) >= 0) d++; else if (')]}'.indexOf(c) >= 0) d--;
      else if (d === 0 && c === rel && t[i + 1] !== '=' && t[i - 1] !== '=' && !/[<>!≤≥≠]/.test(t[i - 1] || '')) return [t.slice(0, i), t.slice(i + 1)];
    }
    return /[<>≤≥≠]/.test(t) ? null : [t, '0'];
  }
  // Giac's answer for expr (the engine's form), worked out by the engine and kept as ans: { r } (r.cas set) or { fail: why } or null
  // (nothing asked: an expression Giac is not given). rLib: the engine's own reply (null for "only"). For a line kept (= ), store.
  // ((2.1.0, fix/cas-wrong) Giac works in radians: with the angle in degrees or gradians, an expression with a trigonometric function
  // (sin, arctan …: not sinh) is not given to it, and an answer of Giac's with one is not shown ("angle"). Until then ∫₀^(π/2) ln(sin x) dx
  // in degrees was Giac's −π·ln 2/2, the integral for x in radians, and laplace(sin(t)) 1/(s² + 1)
  const CAS_TRIG = new RegExp('(^|[^\\p{L}\\p{N}_])(?:a|arc)?(?:' + QalcCore.functions.CIRCULAR.join('|') + ')\\s*\\(|(^|[^\\p{L}\\p{N}_])(?:atan2|cis|sinc)\\s*\\(', 'u');
  const casAngled = (opts, e) => !!(opts && opts.angle && opts.angle !== 'rad' && CAS_TRIG.test(QalcCore.write.withOwn(String(e || '')))); // ((NG-62) also the sin in a function of the user's own)
  // ((2.1.0, B-10 M02) stop: a function that says the calculation was stopped (= tapped "Calculating…"): looked at after the waits for
  // Giac and before its answer is kept as ans ({ fail: 'stopped' }); until then an answer that came after the stop was kept and shown)
  // ((2.1.0, fix/interval-answer) Giac's answer of a definite integral as "[exact, its numerical value]", Giac's own sign that the exact
  // value cancels ("// ∫ ~= 0.0438544883413" in its messages): the exact value is the answer (the two were shown as a vector,
  // "[−1.1E37±2.2E37  0.0438544883413]"). Any other answer as it is
  function giacPairExact(expr, gr) {
    const t = String((gr && gr.result) || '').trim();
    if (!/^\s*integrate\(/.test(String(expr || '')) || !/∫ ~=/.test(String((gr && gr.messages) || '')) || t[0] !== '[' || t[t.length - 1] !== ']') return t;
    let depth = 0, cut = -1;
    for (let i = 1; i < t.length - 1; i++) {
      const c = t[i];
      if ('([{'.indexOf(c) >= 0) depth++;
      else if (')]}'.indexOf(c) >= 0) depth--;
      else if (c === ',' && depth === 0) { if (cut >= 0) return t; cut = i; }
    }
    return cut > 0 && /^-?\d+(?:\.\d+)?(?:e[+-]?\d+)?$/i.test(t.slice(cut + 1, -1).trim()) ? t.slice(1, cut).trim() : t;
  }
  // ((2.2.1) Giac's infinity without a sign (1/x at 0, Σ (−3)ⁿ, but also Σ 3ⁿ and Σ −3ⁿ): it only says that there is no finite value. Until then it was
  // +∞: limit(1/x, 0), sum(-3^n, 0, ∞, n). A sum of terms that keep their sign (20 of them, far out) goes to the infinity of that sign; anything else has
  // no value (a limit: its two sides are looked at, casSidesFail)
  async function casSigned(expr, C, t) {
    if (t !== 'infinity') return t;
    const e = String(expr || '').trim(), a = /^sum\(.*\)$/s.test(e) ? topArgs(e.slice('sum('.length)) : null;
    if (!a || a.length < 3 || a.join(',').length !== e.length - 'sum()'.length || !/^\+?(?:∞|inf|infinity)$/.test(a[2].trim())) return 'undef';
    const v = ((a.length > 3 ? a[3] : C.variable(a[0])) || '').trim().replace(/^\\/, ''), fg = /^[A-Za-z]$/.test(v) ? C.toGiac(a[0], v) : null;
    if (!fg) return 'undef';
    const r = await Bridge.giac('eval', { expr: 'seq(sign(evalf(subst(' + fg + ',' + v + '=qck))),qck,100,119)', timeout: 8000 }), s = r && r.ok ? String(r.result).replace(/[^-\d.,]/g, '').split(',') : [];
    return s.length === 20 && s.every((x) => /^1(?:\.0*)?$/.test(x)) ? '+infinity' : s.length === 20 && s.every((x) => /^-1(?:\.0*)?$/.test(x)) ? '-infinity' : 'undef';
  }
  async function casTry(expr, kind, rLib, opts, limitMs, store, stop) {
    if (casAngled(opts, expr)) return { fail: 'angle' };
    let C;
    try { C = await casLoad(); } catch (e) { return null; }
    const g = C.toGiac(expr), took = g ? C.picks(expr) : [], known = took.length ? await Bridge.send('user_defs') : null; // ((GT-a) a variable not written that has a value: not a variable)
    if (!g || (known && (!known.ok || (known.variables || []).some((v) => took.includes(v.name))))) return null;
    const gr = await Bridge.giac('eval', { expr: g, timeout: limitMs });
    if (stop && stop()) return { fail: 'stopped' };
    if (!gr || !gr.ok) return (gr && gr.code === 'refused' && { fail: 'refused', text: trf('t.could-not-calculate-the.a2db03', 'Could not calculate: the function {0} cannot be used in QCalc', '計算できませんでした（関数 {0} は QCalc では使えません）', String(gr.name || '?')) }) || (gr && gr.code !== 'absent' && !gr.timeout && gr.code !== 'timeout' && (await casSidesFail(expr, C))) || { fail: gr && gr.code === 'absent' ? 'absent' : gr && (gr.timeout || gr.code === 'timeout') ? 'timeout' : 'error' };
    const gText = await casSigned(expr, C, giacPairExact(expr, gr)); // ((fix/interval-answer) [exact, numerical value]: the exact value
    let back = C.fromGiac(gText), rule = null;
    if (gText === 'undef') { const sd = await casSidesFail(expr, C); if (sd) return sd; } // ((fix/limit-sides) e^(1/x) at 0
    // ((2.1.0, feature/cas-rules, PoC-11, D-024, D-028) a definite integral Giac leaves as it is: the general rules with their conditions (cas.js
    // RULES), defined in Giac's session first (one started again has none). An answer of a rule is checked below as any answer only Giac
    // gave, and against Giac's own numerical integral; one that does not agree is not shown
    const call = back.none === 'unsolved' && C.rulesCall ? C.rulesCall(expr) : null;
    if (call) {
      const d = await Bridge.giac('eval', { expr: C.rulesDefs(), timeout: Math.min(limitMs, 5000) });
      const rr = d && d.ok ? await Bridge.giac('eval', { expr: call, timeout: limitMs }) : null;
      const b2 = rr && rr.ok ? C.fromGiac(rr.result) : null;
      // ((fix/cas-wrong) not an answer with a letter: the rules take numbers only, so a letter is the rest of the expression (+ sin(y)),
      // which Giac's numerical value below cannot check)
      if (b2 && !b2.none && !b2.letters.length) { back = b2; rule = String(rr.result); }
    }
    if (back.none) return (await casPoleFail(expr, C)) || { fail: back.none }; // ((fix/interior-pole) Giac's undef: a pole inside?
    if (casAngled(opts, back.expr + ' ' + gr.result)) return { fail: 'angle' }; // ((fix/cas-wrong) atan(2) in degrees: not shown
    const libHas = !!(rLib && rLib.ok && rLib.result && !casUnsolved(rLib, expr));
    // ((2.1.0, fix/cas-wrong, B-10 H07) a definite integral: a pole inside the interval looked for first, before any check by numbers (a
    // numerical value that agrees can be the principal value, ∫₁⁻¹ 1/x dx = 0): with one, Giac's finite answer is not shown, and it is said
    // that the integral diverges (an answer ±∞ stays: ∫₋₁¹ 1/x² dx = +∞)
    if (!/∞|infinity/.test(back.expr) && /^\s*integrate\(/.test(expr)) { const pf = await casPoleFail(expr, C); if (pf) return pf; }
    const scalar = !/[\[\]]/.test(back.expr) && !back.letters.some((v) => !/^[ei]$/.test(v));
    let chk = 'unknown'; // ((2.1.0, B-7) its check: verified, unknown (contradicted: not shown)
    // ((2.1.0, feature/cas-rules, D-028) "exact": only Giac's exact form beside the engine's decimal, when they agree; a form with i (the
    // engine's value real: −i·√π·erf(i)/2 for ∫₀¹ e^(x²) dx) or letters is not one; else the engine's answer stays as it is
    if (kind === 'exact') {
      if (!libHas || !scalar || /(^|[^\p{L}\p{N}_])i(?![\p{L}\p{N}_(])/u.test(back.expr)) return { keep: true };
      if (await casSame(back.expr, rLib.result.split(/ [=≈] /).pop(), opts) !== true) return { keep: true };
      // (shown only as "exact ≈ decimal", and not an exact form of numbers of 13 digits or more (a fraction of 40 digits: the decimal
      // stays the answer, as plainerForms does for the engine's own): looked at before anything is kept as ans
      const look = await Bridge.send('calc', { expr: back.expr, opts, timeout: Math.min(limitMs, 5000), store: false, preview: true });
      let lt = look && look.ok && !look.timeout ? String(look.result || '') : '';
      // (the engine showing it only as a decimal with the settings of now: its exact form as below, "533/6720 ≈ 0.0793…")
      if (lt && !/ [=≈] /.test(lt) && !/[.]\d|[0-9]e[−-]?\d/i.test(back.expr)) {
        const ex = await Bridge.send('calc', { expr: back.expr, opts: Object.assign({}, opts, { approx: 'exact' }), timeout: Math.min(limitMs, 5000), store: false, preview: true });
        const exact = ex && ex.ok && ex.result && !ex.approx && !ex.timeout ? ex.result.split(' = ')[0] : '';
        if (exact && exact !== lt) lt = exact + ' ≈ ' + lt;
      }
      if (!/ [=≈] /.test(lt) || /\d{13,}/.test(lt.split(/ [=≈] /)[0])) return { keep: true };
      chk = 'verified';
    }
    // ((2.1.0, fix/anti-giac) "anti": Giac's antiderivative instead of the engine's with i or decimals in it, only when Giac's has neither
    // and its derivative is the integrand (B-7's check: verified); else the engine's answer stays
    if (kind === 'anti') {
      if (!libHas || scalar || /(^|[^\p{L}\p{N}_])i(?![\p{L}\p{N}_(])|\d\.\d/u.test(back.expr)) return { keep: true };
      try { chk = await casCheck(expr, back.expr, String(gr.result), opts); } catch (e) { chk = 'unknown'; }
      if (chk !== 'verified') return { keep: true };
    }
    // (D-018: both answered and differ: a numerical value of the expression decides; one it does not confirm is not shown)
    if (libHas && scalar && kind !== 'exact') {
      const same = await casSame(back.expr, rLib.result.split(/ [=≈] /).pop(), opts);
      if (same === true) chk = 'verified';
      // (the engine's own exact answer, confirmed by Giac's: it stays, shown as the engine wrote it ("1/2 = 0.5", "√π ≈ 1.77…"), no line of
      // Giac; Giac's is used when the engine's was only a numerical approximation)
      if (same === true && !rLib.approx) return { keep: true };
      if (same === false) {
        const num = await Bridge.ask('calc', { expr, opts: casPlain(opts, { approx: 'approx', precision: 30 }), timeout: Math.min(limitMs, 15000) });
        const v = num && num.ok && num.result && !casUnsolved(num, expr) ? num.result.split(/ [=≈] /).pop() : null;
        const gOk = v ? await casSame(back.expr, v, opts) : null, lOk = v ? await casSame(rLib.result.split(/ [=≈] /).pop(), v, opts) : null;
        if (gOk !== true) return lOk === true ? { keep: true } : { fail: 'differ' };
        chk = 'verified';
      }
    } else if (!libHas && scalar && kind !== 'only' && kind !== 'rule' && /(^|[^\p{L}\p{N}_])integrate\(/u.test(expr)) {
      // ((feature/cas-rules) not for a form of the rules: the engine's numerical integral is what took its whole time limit; a rule's
      // answer is checked against Giac's numerical integral below)
      // (a definite integral the engine could not work out exactly: its numerical value, when it has one, checks Giac's)
      const num = await Bridge.ask('calc', { expr, opts: casPlain(opts, { approx: 'approx', precision: 30 }), timeout: Math.min(limitMs, 15000) });
      const same = num && num.ok && num.result && !casUnsolved(num, expr) ? await casSame(back.expr, num.result.split(/ [=≈] /).pop(), opts) : null;
      if (same === false) return { fail: 'differ' };
      if (same === true) chk = 'verified';
    }
    // ((2.1.0, B-7) an answer only Giac gave: checked; one the check contradicts is not shown (D-024)
    if (!libHas && chk === 'unknown') {
      try { chk = await casCheck(expr, back.expr, gText, opts); } catch (e) { chk = 'unknown'; }
      if (chk === 'contradicted') return (await casPoleFail(expr, C)) || { fail: 'check' }; // ((fix/interior-pole) Giac's principal value
    }
    // ((feature/cas-rules) a rule's answer and Giac's numerical integral of the same (about 12 digits): within 10⁻⁸ of their size
    if (rule && chk === 'unknown') {
      const nq = await Bridge.giac('eval', { expr: 'evalf(' + C.toGiac(expr) + ')', timeout: Math.min(limitMs, 15000) });
      const v = nq && nq.ok ? String(nq.result).trim() : '';
      if (/^-?(\d+(?:\.\d*)?|\.\d+)(e[+-]?\d+)?$/i.test(v)) {
        const same = await casClose(back.expr, v.replace(/e/i, 'E'), true);
        if (same === false) return { fail: 'check' };
        if (same === true) chk = 'verified';
      }
    }
    // (an answer with letters (e^(−t), 1/(s² + 1)) exact: "Automatic" would show e as 0.3678…^t)
    // ((2.1.0, fix/approx-setting) the setting "Always approximate" is 'approx': it was compared with 'always', a value it never has, and
    // Giac's answers came with their exact forms also with that setting (π/(2√2) ≈ 1.11…, the engine's own: 1.11… only))
    const symbolic = back.letters.some((v) => !/^[ei]$/.test(v));
    // ((2.1.0, fix/cas-wrong, B-10 H08) one line, one ans kept: store 'replace' when the engine kept its own answer of this = already
    // (its decimal, or the integral it left as it was): Giac's answer takes its place (set_ans) instead of being kept after it, which
    // moved the ans of the line before to ans3 (7, then ∫₀¹ x⁴(1 − x)⁵ dx: ans2 was 0.000793…, not 7)
    const replace = store === 'replace';
    if (stop && stop()) return { fail: 'stopped' };
    const t0 = clock.now(), q0 = { expr: back.expr, opts: symbolic && opts.approx !== 'approx' ? Object.assign({}, opts, { approx: 'exact' }) : opts, timeout: limitMs, max_chars: MAX_RESULT, tail_chars: TAIL_RESULT }, r0 = await (store ? Bridge.commit('calc', q0, !replace) : Bridge.ask('calc', q0)); // (= : engineCommit; else an ask)
    if (!r0 || !r0.ok || r0.timeout || !r0.result) return { fail: r0 && r0.timeout ? 'timeout' : 'error' };
    // ((fix/interval-answer) the engine lost the digits of Giac's exact value (∫₀¹ x⁸⁰·cos x dx: numbers of 118 digits × sin 1 and cos 1,
    // 0.0±1.1E74 with 15 digits): worked out again with more digits as the engine's own answer (settleLoss); ans set to the value found,
    // or taken back when none is (the engine kept the value it lost the digits of when this stored it)
    const r = await settleLoss(r0, back.expr, opts, limitMs - (clock.now() - t0), stop);
    if (r.lossFail) { if (store && !replace) ansAgain(r0); return { fail: 'error' }; }
    if (replace) await Bridge.send('set_ans', r.lossP && r.lossAns ? { expr: r.lossAns, precision: r.lossP, keep: true } : { expr: back.expr, precision: Number(opts.precision) || curPrecision(), keep: true });
    else if (store && r.lossP && r.lossAns) await Bridge.send('set_ans', { expr: r.lossAns, precision: r.lossP, keep: true });
    // (the exact form Giac found, beside the decimal, when the engine shows only the decimal with the settings of now (π/2 is "≈ 1.57…"
    // with "Automatic"): the engine's exact form of it, as the engine writes "π/(2√2) ≈ 1.11…")
    if (r.approx && !/ ≈ /.test(r.result) && opts.approx !== 'approx' && !/[.]\d|[0-9]e[−-]?\d/i.test(back.expr)) {
      const ex = await Bridge.send('calc', { expr: back.expr, opts: Object.assign({}, opts, { approx: 'exact' }), timeout: Math.min(limitMs, 5000), store: false, preview: true });
      const exact = ex && ex.ok && ex.result ? ex.result.split(' = ')[0] : ''; // (the first form: "π/2", not "π/2 = 0.5π")
      if (exact && !ex.approx && !ex.timeout && exact !== r.result && !(ex.messages || []).some((m) => m.type === 'error')) r.result = exact + ' ≈ ' + r.result.replace(/^≈\s*/, '');
    }
    // (an antiderivative: "+ C", as the engine writes its own)
    const indefinite = /(^|[^\p{L}\p{N}_])integrate\(/u.test(expr) && (() => { const m = /(?:^|[^\p{L}\p{N}_])integrate\(/u.exec(expr); const a = m && topArgs(expr.slice(m.index + m[0].length)); return !!a && a.length <= 2; })();
    if (indefinite && !/\+ C$/.test(r.result)) r.result += ' + C';
    r.cas = { by: 'giac', giac: String(rule || gText).slice(0, 2000), expr: back.expr, check: chk };
    if (rule) r.cas.rule = true;
    casUsed = true; // await-ok: a mark that only becomes true (Giac was used in this session)
    r.srcExpr = expr;
    return { r };
  }
  // ((2.1.0, LOW-5 of the review of 12-13; the owner's answer: Giac everywhere) an expression worked out elsewhere than = (a line edited in
  // place and the lines below worked out again with it, a line with other digits, a line of the calculation notes and a cell of their
  // table): Giac as = asks it (at once, first, or when the engine left it unworked
  // out), nothing kept as ans. engine(): the engine's reply (not asked for a function only Giac has). The reply, Giac's (r.cas set), or
  // Giac's reason it has none
  async function withGiac(ex, opts, limitMs, engine) {
    const k = casKind(ex), t0 = clock.now();
    let r = k === 'only' || k === 'rule' ? null : await engine();
    if (r) r = await settleLoss(r, ex, opts, limitMs - (clock.now() - t0)); // ((2.1.0, fix/interval-answer) digits lost: worked out again, as =
    if (!k) return r;
    const rP = await casPlainReply(r, ex, opts, limitMs); // ((M04) for the choices and the values compared: as a new phone shows it
    // ((2.1.0, feature/cas-rules, D-028) the engine had only a decimal: Giac's exact answer beside it, as =
    if (k === 'fallback' && !casUnsolved(rP, ex)) {
      const anti = casAntiOdd(rP, ex);
      if (!anti && !casApproxOnly(rP, ex)) return r;
      const c = await casTry(ex, anti ? 'anti' : 'exact', rP, opts, Math.min(limitMs, 8000), false);
      return c && c.r ? c.r : r;
    }
    const c = await casTry(ex, k, rP, opts, limitMs, false);
    if (c && c.r) return c.r;
    if (k === 'rule') r = await engine(); // ((feature/cas-rules) the rules gave no answer: the engine, as before
    if (c && c.fail && (k === 'rule' ? r && casUnsolved(r, ex) : c.fail === 'differ' || k === 'only' || casUnsolved(r, ex)) && casFailText(c)) return { ok: true, result: '', messages: [{ type: 'error', text: casFailText(c) }], srcExpr: ex };
    return r || { ok: true, result: '', messages: [{ type: 'error', text: tr('t.could-not-calculate-check.3f897f', 'Could not calculate: check the expression', '計算できませんでした（式を確認してください）') }], srcExpr: ex };
  }
  function undoneMessage(result, messages, expr) {
    const all = String(result || ''), t = all.split(' ≈ ')[0], last = all.split(/ [=≈] /).pop();
    const M = messages || [];
    // ((2.2.1, NG-32) f(x) := [x 1] − [1 1]: the answer is the text of the function made, nothing left undone. Not with an integral, a sum or a limit in it: the engine
    // keeps it without its variable, and f(x) would then be another value, so it is refused as before)
    if (/^".*"$/s.test(all) && QalcCore.lex.defName(expr) && !M.some((m) => m.type === 'error' || (m.unknownFn && m.split)) && !/(?:integrate|sum|product|limit)\(/.test(all)) return '';
    // (1.16.0, the review of 11-24 (4), H8) 1/0 stayed "= 1/0" with a warning, and the lines with it went on (#1 × 2 = 2/0)
    if (M.some((m) => /^Division by zero/.test(String(m.text || ''))) && /\/\s*0(?![\d.,])/.test(t)) return tr('t.could-not-calculate-it.994c04', 'Could not calculate: it divides by zero', '計算できませんでした（ゼロで割っています）');
    if (/\]\s*[+−-]\s*\[/.test(t)) return tr('t.could-not-calculate-the.865ae4', 'Could not calculate: the vectors or matrices are not the same size', '計算できませんでした（ベクトルや行列の大きさが違います）');
    if (/^factorial\(\s*[−-]\s*\d+\s*\)$|^\(\s*[−-]\s*\d+\s*\)!$/.test(t)) return tr('t.could-not-calculate-the.5d9cff', 'Could not calculate: the factorial of a negative integer is not defined', '計算できませんでした（負の整数の階乗は定義されていません）');
    // ((2.0.0, 0-C) a bit operation on a number that is not whole: the engine leaves it as it is (5.5 & 3, ~5.5), or says so of shift())
    if (/&|\||xor|~|<<|>>|shift\(/i.test(String(expr || '')) && (/(?:^|[^&|])\s(?:&|\||xor)\s(?![&|])|(?:^|[^\p{L}\p{N}_])~|(?:^|[^\p{L}\p{N}_])(?:shift|xor)\(/u.test(last) || M.some((m) => /in shift\(\) must be an integer/.test(String(m.text || '')))))
      return tr('t.and-or-xor-and-the-shifts.7f25ee', 'AND, OR, XOR and the shifts work on whole numbers', 'AND・OR・XOR・シフトは整数で使えます');
    // ((2.1.0, M03) a name before "(" that is neither a function nor one unit or variable: the engine's answer is units and letters
    // multiplied, with or without an error of its own (foo(3) = 3 fB·B): no answer, the note says why)
    const split = M.find((m) => m.unknownFn && m.split);
    if (split) return split.text;
    // (G8, G2) an error of the engine: no answer (until then = made a line of it: prime(10^15) = 0, 2.5!! = factorial2(2.5)); a name that
    // is not a function says so
    const err = M.find((m) => m.type === 'error');
    if (err) {
      if (/in (?:factorial2|multifactorial)\(\)/.test(String(err.text))) return tr('t.could-not-calculate-is-for.deb111', 'Could not calculate: !! is for integers from −1 only', '計算できませんでした（!! は −1 以上の整数だけです）');
      const unk = M.find((m) => m.unknownFn);
      return unk ? unk.text : localMessage(err.text) || tr('t.could-not-calculate-check.3f897f', 'Could not calculate: check the expression', '計算できませんでした（式を確認してください）');
    }
    // ((2.2.0, D-058 ③, as corrected 12-19 22:05) 0⁰ left as it is, with why: no set value (a⁰ = 1 is for a ≠ 0; 1 by agreement in places)
    if (QalcCore.symbols.hasZeroPow(last)) return tr('t.0-has-no-set-value-the.af2189', '0⁰ has no set value. The textbooks’ a⁰ = 1 holds for a ≠ 0; some rules, as in the binomial theorem, agree to take it as 1', '0⁰ は決まった値がありません。教科書の a⁰ = 1 は a ≠ 0 のとき。二項定理などでは 1 とする約束もあります');
    // (G1) ∞ − ∞, 0⁰, ∞/∞, 0 × ∞: not defined
    if (/∞\)?\s*[−+-]\s*\(?[+−-]?∞/.test(last) || /(^|[^\d., ])0⁰/.test(last) || /∞\)?\s*\/\s*\(?[+−-]?∞/.test(last) || /(^|[^\d.,])0\s*×\s*\(?[+−-]?∞|∞\)?\s*×\s*0(?![\d.,])/.test(last)) return UNDEFINED(prettyExpr(last.trim()));
    // (F1, G1) a function of numbers left as it is: why, where it can be told
    const fn = UNEVAL_FN.exec(last);
    if (fn) {
      const f = fn[1], num = (x) => (x === 'π' ? Math.PI : Number(String(x).replace('−', '-'))), a = num(fn[2]), b = fn[3] === undefined ? null : num(fn[3]);
      if ((f === 'mod' || f === 'rem') && b === 0) return tr('t.could-not-calculate-it.994c04', 'Could not calculate: it divides by zero', '計算できませんでした（ゼロで割っています）');
      if (!isFinite(a) || Math.abs(a) >= 1e15) return TOO_LARGE();
      // (the call as worked out, gamma(−1), or as typed when the engine has its decimals: tan(1.5707963267949) → tan(π/2))
      const call = sayable(fn[0].replace(/^[^\p{L}]+/u, '')) || typedCall(expr, f);
      if (/^(gamma|lgamma|digamma)$/.test(f) && Number.isInteger(a) && a <= 0) return POLE(call);
      if (f === 'factorial' && Number.isInteger(a) && a < 0) return POLE(call);
      if (f === 'zeta' && a === 1) return POLE(call);
      if (/^(tan|sec|cot|csc)$/.test(f)) return POLE(call);
      if (/^(factorial|gamma|lgamma|fibonacci|lucas)$/.test(f) && (f !== 'factorial' || Number.isInteger(a))) return TOO_LARGE(); // (factorial(0.5), left by something not read as a number: no answer, not "too large")
      return tr('t.could-not-calculate-no.61c6f6', 'Could not calculate: no answer was found', '計算できませんでした（答えを求められませんでした）');
    }
    if (/\d(?:E[−+-]?\d+)?\)?\s*!(?!=)/.test(all)) return TOO_LARGE();
    // (W5) an integral, a sum or a limit left as it is, a power of a matrix the engine leaves (√([1 2; 3 4]))
    if (/∫\(|(?:^|[^\p{L}\p{N}_])integrate\(/u.test(last)) return tr('t.could-not-calculate-the.e456bc', 'Could not calculate: the integral could not be found', '計算できませんでした（積分できませんでした）');
    if (/[Σ∏]\(|(?:^|[^\p{L}\p{N}_])(?:sum|product)\(/u.test(last)) return tr('t.could-not-calculate-the-sum.a93517', 'Could not calculate: the sum could not be worked out', '計算できませんでした（和を計算できませんでした）');
    if (/(?:^|[^\p{L}\p{N}_])limit\(/u.test(last)) return tr('t.the-limit-does-not-exist-or.185c9c', 'The limit does not exist or could not be found', '極限は存在しないか、求められませんでした');
    if (/√\(\s*\[|\]\s*\)?\s*\^\s*\(?[−-]?\d*\.\d/.test(last)) return tr('t.could-not-calculate-this.27f816', 'Could not calculate: this power of a matrix cannot be worked out', '計算できませんでした（行列のこの累乗は計算できません）');
    // (G1: fibonacci(10^12)) an overflow left the formula with its decimals
    if (M.some((m) => /^Floating point (?:overflow|underflow)/.test(String(m.text || ''))) && !/^[−-]?[\d.]+(?:E[−+-]?\d+)?$/.test(last.trim())) return TOO_LARGE();
    // (G4) a limit not found: the answer still has the variable (limit(sin(1/x), x, 0) = sin(1/x))
    const lim = expr && /^\s*limit\(/.test(expr) ? topArgs(expr.slice(expr.indexOf('(') + 1)) : null;
    const varOf = (a) => (QalcCore.vars.variableIn(String(a).replace(/["']/g, '')) || { v: '' }).v, lv = lim ? (lim.length >= 3 ? varOf(lim[2]) : 'x') : '';
    if (lim && hasVar(last, lv)) return tr('t.the-limit-does-not-exist-or.185c9c', 'The limit does not exist or could not be found', '極限は存在しないか、求められませんでした');
    // ((2.1.0, fix/definite-integral, found with spike/cas-giac) a definite integral answered with an antiderivative: when the engine
    // cannot work out some integrals to ∞ it gives the indefinite one, integrate(sin(x)/x, 0, ∞) = Si(x) + C (π/2), and it was shown as the
    // answer. Not when the limits use the variable (integrate(x, 0, x) is a question of its own)
    const itg = expr && /^\s*integrate\(/.test(expr) ? topArgs(expr.slice(expr.indexOf('(') + 1)) : null;
    if (itg && itg.length >= 3) {
      const iv = varOf(itg.length >= 4 ? itg[3] : (window.QCAS && window.QCAS.variable(itg[0])) || 'x');
      if (iv && itg[1].trim() !== 'undefined' && !hasVar(itg[1], iv) && !hasVar(itg[2], iv) && (/(^|[^\p{L}\p{N}_])C\s*$|^\s*C\s*[−+-]/u.test(t) || hasVar(last, iv))) {
        return tr('t.could-not-calculate-the.e456bc', 'Could not calculate: the integral could not be found', '計算できませんでした（積分できませんでした）');
      }
    }
    return '';
  }
  // the arguments at the top of a call, from just after its "(" to its ")": ['f', 'x', '0'] (null when the parentheses do not close)
  function topArgs(rest) {
    const out = []; let d = 0, cur = '';
    for (const c of rest) {
      if ('([{'.indexOf(c) >= 0) d++;
      else if (')]}'.indexOf(c) >= 0) { if (d === 0) { out.push(cur); return out; } d--; }
      if (c === ',' && d === 0) { out.push(cur); cur = ''; continue; }
      cur += c;
    }
    return null;
  }
  // (1.16.0, the review of 11-24 (5)) the expression as the engine is given it (the line keeps what was typed): G5 inf as ∞; G2 the factorial of a
  // decimal as Γ(x + 1) (0.5! = √π/2); G6 sum(f, n, 1, 10) → sum(f, 1, 10, n), as product and integrate (the variable second, a common way); G9 gcd and
  // lcm of whole numbers worked out here (the engine refused a 0: gcd(0, 5)); G7 the factorial of a number of 10^8 or more: too large at once (until
  // then 20 s and no word). ((2.2.1 stage 4, K7) no text in quotes read or rewritten (QalcCore.lex.hideTexts): until then len("inf") was len("∞"))
  const orderNote = (f) => (f === 'integrate' ? tr('t.read-in-the-order-integrate.cf2caa', 'Read in the order integrate(expression, lower limit, upper limit, variable)', 'integrate(式, 下端, 上端, 変数) の順に読み替えました')
    : f === 'limit' ? tr('t.read-in-the-order-limit.52aaac', 'Read in the order limit(expression, value approached, variable)', 'limit(式, 近づける値, 変数) の順に読み替えました')
      : trf('t.read-in-the-order-expression.2fcd2c', 'Read in the order {0}(expression, lower limit, upper limit, variable)', '{0}(式, 下限, 上限, 変数) の順に読み替えました', f));
  const INFINITE_SUM = () => tr('t.an-infinite-sum-cannot-be.581406', 'An infinite sum cannot be worked out (with a large upper limit you get a close value)', '無限の和は計算できません（上端を大きな数にすると近い値が出ます）');
  function engineForm(e) { const T = Bridge.treeForm(String(e || '')); return T && T.refused ? { expr: String(e), error: formatProblem(String(e), true), notes: [] } : T ? { expr: T.expr, error: T.said.large ? TOO_LARGE() : T.said.infinite && !casOn() ? INFINITE_SUM() : '', notes: T.said.read.map(orderNote).concat(T.said.variable.map((v) => trf('t.is-read-as-the-variable.52a099', '{0} is read as the variable', '{0} を変数として読みました', v))) } : engineFormOld(e); }
  function engineFormOld(e) { const H = QalcCore.lex.hideTexts(String(e || '')), r = engineFormOutside(H.text); r.expr = H.back(r.expr); return r; }
  function engineFormOutside(e) {
    let s = QalcCore.forms.readForms(QalcCore.vars.apart(String(e || ''))); // ((2.2.1, C1 to C6) ln²(x), √5e-2, 2e3², ln sin x, log2 8(5), 50%² as textbooks read them)
    const notes = [];
    s = s.replace(/(^|[^\p{L}\p{N}_])inf(?![\p{L}\p{N}_])/gu, '$1∞');
    // (1.16.0, the review of 11-24 (6), W2) a date written as it is (2026-12-31, 2026/11/24) is a date, not a subtraction or a division
    s = s.replace(/(^|[^\d.,"\p{L}_])(\d{4})([-/])(\d{1,2})\3(\d{1,2})(?![\d.,"\p{L}_])/gu, (all, pre, y, sep, mo, d) =>
      (Number(mo) >= 1 && Number(mo) <= 12 && Number(d) >= 1 && Number(d) <= 31 ? pre + '"' + y + '-' + mo.padStart(2, '0') + '-' + d.padStart(2, '0') + '"' : all));
    // (W3) "30% of 200": 30/100 × 200. ((12-15, fix/pilot-price-split-reading) (?<!\d): a match never starts inside a run of digits, which
    // gives the same matches, in a time that grows with the length, not its square: #n of a value of 200,000 digits took 45 s here)
    s = s.replace(/(?<!\d)(\d+(?:\.\d+)?)\s*%\s*of\s+/gi, '($1/100) × ');
    // (W4) solve with a list of equations and a list of variables: multisolve
    s = s.replace(/(^|[^\p{L}\p{N}_\\])solve\((?=\s*\[)/gu, (all, pre, at, str) => { const a = topArgs(str.slice(at + all.length)); return a && a.length === 2 && /^\s*\[/.test(a[1]) ? pre + 'multisolve(' : all; });
    const big = (x) => { const m = /^10\s*\^\s*(\d+)$/.exec(x.replace(/[()\s]/g, '').replace('^', ' ^ ').trim()) || /^10\^(\d+)$/.exec(x.replace(/[()\s]/g, '')); const v = m ? Math.pow(10, Number(m[1])) : Number(x.replace(/[()\s]/g, '')); return v >= 1e8; };
    for (const m of s.matchAll(/(?<!\d)(\d[\d.]*(?:E\d+)?|\(\s*10\s*\^\s*\d+\s*\))\s*!+(?!=)|factorial2?\(\s*(\d[\d.]*(?:E\d+)?|10\s*\^\s*\d+)\s*\)/g)) {
      const x = m[1] || m[2];
      if (x && big(x)) return { expr: s, error: TOO_LARGE(), notes };
    }
    s = QalcCore.forms.gammas(s); // (0.5!, (0.5)!, (5e-1)!, sin(0.5)!: RD-1, RD-4)
    s = s.replace(/(^|[^\p{L}\p{N}_])factorial\(\s*([−-]?\d+\.\d+)\s*\)/gu, (all, pre, x) => pre + 'gamma(' + x + ' + 1)');
    // (W1, G6) the variable second, as in other calculators and Wolfram Alpha (the engine read it as the lower limit or the value
    // approached, and gave wrong answers without a word: integrate(x^2, x) = +∞, sum(k, k, 1, 10) = 0, limit(sin(x)/x, x, 0) =
    // sin(x)/x): when the second argument is a one-letter name used in the expression, it is the variable. integrate(f, x) is the
    // indefinite integral in x; integrate(f, x, a, b), sum(f, n, a, b), product(…) → (f, a, b, x); limit(f, x, a) → limit(f, a, x);
    // the variable as an unknown (\t, not the tonne). From the last call to the first, so that the calls inside are done first.
    // ((2.1.0, fix/var-backslash) the variable written \t (as the letters of the x key put it, varText) is a variable too: integrate(\t^2,
    // \t, 0, 3) was read with \t as the lower limit and Giac gave −t³, sum(\k, \k, 1, 10) gave 2k − k²; and the variable in its own place
    // (integrate(t^2, 0, 3, t), limit(f, a, t), diff(t^3, t)) is made an unknown in the expression as well: t was the tonne (∫ = 3 t²,
    // d/dt an error). e and i are a variable only when written \e, \i.)
    // ((2.2.0, D-058 ②) a small Greek letter but π too: normalizeExpr gives it as \θ, an unknown, so integrate(θ^2, θ, 0, 3), sum(σ, σ, 1, 4)
    // and limit(sin(θ)/θ, θ, 0) are read as with t; until then the second argument \θ was the lower limit or an error)
    // ((2.2.1, refactor/calculus-sweep-221) read by QalcCore.vars, the one place that says where a variable is: 2x, x², πx, 2πt, xln x)
    const C = QalcCore.vars.readCalls(s);
    s = C.expr;
    for (const f of C.read) notes.push(orderNote(f));
    // (W5) a sum or a product to ∞: not worked out by the engine (it says that the limit must be an integer)
    // ((2.1.0, feature/cas-giac) with Giac: Giac works it out (D-018), the engine is not asked first)
    if (C.endless && !casOn()) return { expr: s, error: INFINITE_SUM(), notes };
    // G9 ((2.2.1, GC-1) only with a 0 among them, the value in brackets, the others left to the engine: 2 gcd(12, 8) was sent as 2 4, and the answer was 24)
    s = s.replace(/(^|[^\p{L}\p{N}_])(gcd|lcm)\(\s*([−-]?\d+(?:\s*,\s*[−-]?\d+)+)\s*\)/gu, (all, pre, f, list) => {
      const ns = list.split(',').map((x) => { const v = BigInt(x.trim().replace('−', '-')); return v < 0n ? -v : v; }), g2 = (a, b) => { while (b) { [a, b] = [b, a % b]; } return a; };
      return ns.includes(0n) ? pre + '(' + (f === 'gcd' ? ns.reduce(g2) : 0n).toString() + ')' : all; // (the lcm with a 0 is 0)
    });
    return { expr: s, error: '', notes };
  }
  // (G3) an indefinite integral with an infinite constant from the engine (∫ e^(x²) dx = (+∞) − i√π erf(ix)/2): the constant left out
  // (an antiderivative is up to a constant), erf(i·z) as i·erfi(z), and worked out again: √π/2 × erfi(x) + C
  // ((2.1.0, fix/variable-exact, the owner's decision of 12-13 15:31) an answer with a variable that the engine gave only with decimals in
  // it, "Automatic": its exact form, which "Automatic" does not put in front when it is large (the engine's limit of 5, as qalc's:
  // diff(e^(2x)·sin(9x), x, 2) = 36 × 7.389…^x × cos(9x) − 77 × 7.389…^x × sin(9x); ∫ x³·e^(−x) dx = C − 0.3678…^x × x³ − …), asked
  // again with "Always exact" and put beside it, "exact ≈ decimal", as for Giac's answers with letters. Only for the symbolic functions,
  // with no decimals typed, and not a form with a number of 13 digits or more (as Giac's answers)
  const EXACT_AGAIN = /(^|[^\p{L}\p{N}_])(diff|derivative|integrate|taylor|laplace|ilaplace|dsolve|sum|product|limit)\s*\(/u;
  // ((fix/cas-wrong, B-10 A11) opts: the settings the answer was worked out with (a line edited in place keeps its own angle): the exact
  // form is asked again with them, only "approx" changed. Until then with the settings of now: a line of radians edited in degrees had
  // its exact form worked out in degrees (x ≈ −1.976…·x)
  async function exactAgain(r, expr, opts) {
    const e = String(expr || ''), t = String((r && r.result) || ''), o = opts || engineOpts.shown();
    if (!r || !r.ok || r.timeout || !t || !r.approx || (o.approx || S.approx) !== 'auto' || !EXACT_AGAIN.test(e) || /\d\.\d/.test(e)) return r;
    if (/ [=≈] /.test(t) || !/\d\.\d/.test(t) || !/(^|[^\p{L}\p{N}_])'?[a-df-hj-zA-Z]'?(?![\p{L}\p{N}_(])/u.test(t)) return r;
    const ex = await Bridge.send('calc', { expr: e, opts: Object.assign({}, o, { approx: 'exact' }), timeout: 5000, store: false, preview: true, input: true, max_chars: MAX_RESULT, tail_chars: TAIL_RESULT });
    const exact = ex && ex.ok && ex.result && !ex.approx && !ex.timeout && !(ex.messages || []).some((m) => m.type === 'error') ? String(ex.result).split(' = ')[0].trim() : '';
    if (!exact || exact === t || /\d\.\d|\d{13,}/.test(exact) || casUnsolved(ex, e)) return r;
    r.result = exact + ' ≈ ' + t;
    if (ex.input) r.input = ex.input;
    return r;
  }
  async function fixIntegral(r, expr, opts) {
    r = await exactAgain(r, expr, opts); // ((fix/variable-exact) here: every answer of the engine comes through here, after plainerForms)
    if (!r || !r.ok || !r.result || !/^\s*integrate\(/.test(String(expr || ''))) return r;
    // an indefinite integral: its exact form only (≈ −(0.367 879 441 171 442)^x + C for −1/e^x + C says nothing more)
    const forms = String(r.result).split(/ ≈ /);
    if (forms.length > 1 && /\+\s*C$/.test(forms[0].trim())) { r.result = forms[0].trim(); r.approx = false; }
    if (!/∞|erf\(\s*i/.test(String(r.result) + (r.input || ''))) return r;
    // the exact form as shown (the text to insert has −0.5i for −i/2, and would be worked out again as a decimal)
    let e = r.approx ? String(r.input || '').trim() : String(r.result).split(/ = | ≈ /)[0].trim();
    if (!e) {
      // the preview and = do not ask for the text to insert: asked here (only for these integrals)
      const r1 = await Bridge.ask('calc', { expr, opts: opts || engineOpts.shown(), timeout: 3000, input: true });
      e = String((r1 && r1.ok && r1.input) || '').trim();
    }
    if (!/∞/.test(e) && !/erf\(\s*i/.test(e)) return r;
    const args = topArgs(String(expr).slice(String(expr).indexOf('(') + 1));
    if (!args || (/∞/.test(e) && args.length > 2 && !/undefined/.test(args[1] || ''))) return r;
    const withC = /\+\s*C\s*$/.test(e);
    e = e.replace(/\s*\+\s*C\s*$/, '');
    e = e.replace(/^\(\s*[+−-]?∞\s*\)\s*([+−-])\s*/, (m, sg) => (sg === '+' ? '' : '−')).replace(/\s*[+−-]\s*\(\s*[+−-]?∞\s*\)\s*$/, '');
    if (/∞/.test(e) || !e) return r;
    e = e.replace(/erf\(\s*i\s*(?:×\s*)?('[^']+'|[\p{L}_][\p{L}\p{N}_]*|\([^()]*\))\s*\)/gu, '(i × erfi($1))');
    const r2 = await Bridge.ask('calc', { expr: e, opts: opts || engineOpts.shown(), timeout: 3000, input: true }); // ((A11) the line's settings
    if (!r2.ok || !r2.result || r2.timeout || /∞/.test(r2.result)) return r;
    const plus = withC || /∞/.test(r.result) ? ' + C' : '';
    // the exact form only, as above
    r.result = (r2.approx ? String(r2.result) : String(r2.result).split(/ ≈ /)[0].trim()) + plus;
    if (r2.input) r.input = r2.input + plus;
    r.approx = r2.approx;
    return r;
  }
  // ---- (1.18.0, ④ Check with units, the owner's choices of 11-30) Under an answer with units, one small line: the quantity it is and the
  // answer in the SI base units ("force · SI: 49 kg·m/s²"; "length (SI units)" when it is in them already), under the answer being typed
  // and the answer kept after = only (not in the lines of the history). The engine gives them (calc: units.base, units.dim: the powers of
  // kg m s A K mol cd, "kg1 m1 s-2"); none for an angle, money or an unknown. A sum whose units do not match (1 m + 1 s, which the engine
  // leaves as it is) is a warning (calc: mismatch), also with the setting off.
  // (as a function: the names in the language of the page, tr())
  const QUANTITY = () => ({
    'm1': tr('t.length.3d5497', 'length', '長さ'), 'm2': tr('t.area.699e8a', 'area', '面積'), 'm3': tr('t.volume.d387fc', 'volume', '体積'),
    'kg1': tr('t.mass.96dcf3', 'mass', '質量'), 's1': tr('t.time.714eea', 'time', '時間'), 'K1': tr('t.temperature.7033e9', 'temperature', '温度'),
    'A1': tr('t.electric-current.004eb3', 'electric current', '電流'), 'mol1': tr('t.amount-of-substance.42442a', 'amount of substance', '物質量'), 'cd1': tr('t.luminous-intensity.e60438', 'luminous intensity', '光度'),
    'm1 s-1': tr('t.speed.92b632', 'speed', '速さ'), 'm1 s-2': tr('t.acceleration.80879c', 'acceleration', '加速度'), 'kg1 m1 s-2': tr('t.force.fafec1', 'force', '力'),
    'kg1 m2 s-2': tr('t.energy-work-heat.f3830d', 'energy (work, heat)', 'エネルギー（仕事・熱量）'), 'kg1 m2 s-3': tr('t.power.b573f2', 'power', '仕事率（電力）'), 'kg1 m-1 s-2': tr('t.pressure.3b4c0c', 'pressure', '圧力'),
    'kg1 m1 s-1': tr('t.momentum-impulse.8b2f30', 'momentum (impulse)', '運動量（力積）'), 's-1': tr('t.frequency.48a883', 'frequency', '振動数（周波数）'), 's1 A1': tr('t.electric-charge.a4116d', 'electric charge', '電気量'),
    'kg1 m2 s-3 A-1': tr('t.voltage.cb8dbf', 'voltage', '電圧'), 'kg1 m2 s-3 A-2': tr('t.resistance.181efe', 'resistance', '電気抵抗'), 'kg-1 m-2 s4 A2': tr('t.capacitance.7e1acc', 'capacitance', '電気容量'),
    'kg1 s-2 A-1': tr('t.magnetic-flux-density.6559b9', 'magnetic flux density', '磁束密度'), 'kg1 m2 s-2 A-1': tr('t.magnetic-flux.6ec5df', 'magnetic flux', '磁束'), 'kg1 m2 s-2 A-2': tr('t.inductance.12e8b5', 'inductance', 'インダクタンス'),
    'kg1 m-3': tr('t.density.bbbf26', 'density', '密度'), 'm3 s-1': tr('t.flow-rate.602391', 'flow rate', '流量'), 'kg1 m2 s-1': tr('t.angular-momentum.8a7796', 'angular momentum', '角運動量'),
    'kg1 m2': tr('t.moment-of-inertia.92ca8b', 'moment of inertia', '慣性モーメント'), 'kg1 s-2': tr('t.spring-constant.66ac19', 'spring constant', 'ばね定数'), 'kg1 m2 s-2 K-1': tr('t.heat-capacity.eea53d', 'heat capacity', '熱容量'),
    'm2 s-2 K-1': tr('t.specific-heat.8c609a', 'specific heat', '比熱'), 'kg1 m1 s-3 A-1': tr('t.electric-field.2ec848', 'electric field', '電場の強さ'), 'm-1 A1': tr('t.magnetic-field.a95bf0', 'magnetic field', '磁場の強さ'),
    'kg1 s-1': tr('t.mass-flow-rate.026bd4', 'mass flow rate', '質量流量'), 'kg1 m-1 s-1': tr('t.viscosity.217345', 'viscosity', '粘度'), 'kg1 m2 s-2 mol-1': tr('t.energy-per-mole.cedc5b', 'energy per mole', 'モルあたりのエネルギー'),
    'mol1 m-3': tr('t.concentration.66d80f', 'concentration', 'モル濃度'), 'm2 s-1': tr('t.kinematic-viscosity.f73d15', 'kinematic viscosity', '動粘度'), 'kg-1 m3 s-2': tr('t.unit-of-the-gravitational.593cbc', 'unit of the gravitational constant', '万有引力定数の単位')
  });
  const quantityName = (dim) => own(QUANTITY(), String(dim || '')) || '';
  // a dimension as a unit: "kg1 m-1 s-2" → kg/(m·s²); "" → (a number without a unit)
  function dimText(dim) {
    const sup = (n) => (n === '1' ? '' : n === '2' ? '²' : n === '3' ? '³' : '^' + n);
    const up = [], down = [];
    for (const part of String(dim || '').split(' ').filter(Boolean)) {
      const m = /^([a-zA-Z]+)(-?[\d/]+)$/.exec(part);
      if (!m) continue;
      if (m[2][0] === '-') down.push(m[1] + sup(m[2].slice(1))); else up.push(m[1] + sup(m[2]));
    }
    if (!up.length && !down.length) return tr('t.a-number-without-a-unit.dbcfda', 'a number without a unit', '単位のない数');
    const top = up.length ? up.join('·') : '1';
    return down.length ? top + '/' + (down.length > 1 ? '(' + down.join('·') + ')' : down[0]) : top;
  }
  function mismatchNote(mm) {
    return trf('t.units-that-do-not-match-are.b09dbb', 'Units that do not match are added ({0} and {1}): the answer is not one quantity',
      '単位の合わない量の足し算です（{0} と {1}）。答えは 1 つの量になりません', dimText(mm.a), dimText(mm.b));
  }
  // the line for an answer (units: from the engine; result: the answer's text)
  function showUnitLine(units, result, src) {
    unitEl.textContent = '';
    unitEl.hidden = true;
    unitEl.dataset.for = '';
    unitEl._src = src || null; // ((1.18.0, 11-30 06:43) the answer it is for: a tap gives the card of units, the conversion or "to")
    if (S.show_units === false || !units || typeof units !== 'object' || !units.base || !units.dim) return;
    const q = quantityName(units.dim);
    let base = String(units.base);
    const res = String(result || '').split(/ [=≈] /).pop().replace(/^[=≈]\s*/, '').trim();
    // (an approximate value with 10 significant digits at most: the line is for the units, and stays on one line)
    if (units.approx) base = base.replace(/^([−-]?)(\d+(?:\.\d+)?)/, (all, sg, num) => (num.replace(/[.0]/g, '').length > 10 ? sg + String(Number(Number(num).toPrecision(10))) : all));
    const same = base.replace(/\s/g, '') === res.replace(/\s/g, '');
    if (same && !q) return;
    if (q) unitEl.append(el('span', { class: 'u-q', text: q }));
    if (same) unitEl.append(tr('t.si-units.e388b9', ' (SI units)', '（SI の単位）'));
    else {
      unitEl.append(q ? tr('t.si.52c7ae', ' · SI: ', '　SI：') : tr('t.si.03dd11', 'SI: ', 'SI：'));
      const v = el('span', { class: 'u-val' });
      plainInto(v, groupText((units.approx ? '≈ ' : '') + displayText(base)), !!units.approx);
      unitEl.append(v);
    }
    unitEl.hidden = false;
    unitEl.dataset.for = previewEl.textContent;
    unitEl.title = unitEl.textContent;
  }
  // ((1.18.0, 11-30 06:43) the line is a button: the card of converting units, the conversion with the value, or "to" typed after it)
  unitEl.setAttribute('role', 'button');
  unitEl.tabIndex = 0;
  unitEl.addEventListener('click', () => unitSheet());
  unitEl.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); unitSheet(); } });
  // (the line goes with its answer: when the preview shows something else, it goes)
  new MutationObserver(() => { if (!unitEl.hidden && previewEl.textContent !== unitEl.dataset.for) { unitEl.hidden = true; unitEl.textContent = ''; } })
    .observe(previewEl, { childList: true, characterData: true, subtree: true });
  function showPreview(r) {
    showPreviewIn(r);
    progRefresh(r); // ((1.22.0, 6) the band of the programmer's page)
    // ((1.16.2, E) the same result for the line being edited, in its place)
    livePending = false;
    liveRes = r && r.ok && !r.deferred && !r.timeout && previewEl.childNodes.length && !msgEl.classList.contains('error') ? r : null;
    if (histEdit) syncLiveRow();
  }
  // (1.16.2, R1, the review of 11-24 21:43) the result under the field as dark as the answers of the history (it was the
  // lightest text of the screen); gray only for what is not a result ("…", Calculating…, a hint): .dim
  new MutationObserver(() => { previewEl.classList.toggle('dim', !!previewEl.textContent.trim() && !/^\s*[=≈]/.test(previewEl.textContent)); })
    .observe(previewEl, { childList: true, characterData: true, subtree: true });
  const squashExpr = (x) => String(x || '').replace(/[\s\u2009\u202f]+/g, '').replace(/[×*·⋅]/g, '*').replace(/[÷∕/]/g, '/').replace(/[−‐-]/g, '-');
  function sameAsTyped(parsed, typed) { return !!parsed && squashExpr(parsed) === squashExpr(toDisplay(typed)); }
  function showPreviewIn(r) {
    msgEl.textContent = '';
    msgEl.className = 'msg';
    if (!r) { parsedEl.textContent = ''; previewEl.textContent = ''; return; }
    // ((2.1.0, feature/cas-giac) for Giac: said, not the engine's answer (= asks Giac)
    if (r.casHint) { parsedEl.textContent = ''; previewEl.textContent = ''; msgEl.textContent = r.casHint; return; }
    // ((2.2.0, QRF-78) the reading of the expression before is not left above an error of this one)
    if (!r.ok) { parsedEl.textContent = ''; previewEl.textContent = ''; msgEl.textContent = localMessage(r.error) || ''; msgEl.className = 'msg error'; return; }
    parsedEl.textContent = groupText(toDisplay(r.parsed || ''), true); // (1.16.2, R3)
    // ((1.17.1, the owner's request of 11-29 15:48 ⑤) the way the engine reads the expression, small above the field, only when it
    // says more than the field: "6 × 7" read as "6 × 7" was there twice. It keeps its place (no jump while typing), and its text)
    parsedEl.classList.toggle('same', sameAsTyped(parsedEl.textContent, exprEl.value));
    const err = (r.messages || []).find((m) => m.type === 'error');
    if (r.deferred) previewEl.textContent = tr('t.press-to-run-it-definitions.b7ca43', 'Press = to run it (definitions are not previewed)', '＝ を押すと実行します（定義など）');
    else if (r.timeout) previewEl.textContent = '…';
    else if (undoneMessage(r.result, r.messages, r.srcExpr)) { previewEl.textContent = ''; msgEl.textContent = undoneMessage(r.result, r.messages, r.srcExpr); msgEl.className = 'msg error' + (zeroPowIn(r) ? ' has-sym' : ''); }
    else if (err) { previewEl.textContent = ''; msgEl.textContent = localMessage(err.text); msgEl.className = 'msg error'; }
    else {
      showResult(previewEl, resultText(r));
      fitMatrices(previewEl);
      showUnitLine(r.units, r.result, { expr: exprEl.value, result: r.result, base: 10, approx: r.approx, units: r.units }); // (1.18.0, ④)
      const typing = endsOpen(exprEl.value);
      previewEl.classList.toggle('pending', typing);
      const ign = typing ? '' : ignoredNote(r.messages, r.parsed);
      const warns = (r.messages || []).filter((m) => m.type === 'warning' && !isMisplaced(m)).slice(0, 2), warn = warns[0];
      const notes = warns.map((m) => localMessage(m.text));
      if (ign) { msgEl.append(el('div', { class: 'ignored', role: 'note', text: '⚠ ' + ign })); msgEl.className = 'msg has-ign'; }
      if (r.truncated) notes.push(localMessage(cutMessage(r)));
      if (notes.length) { msgEl.append(notes.join(' ')); if (!warn && !ign) msgEl.className = 'msg note'; }
      const inch = inchNote(exprEl.value);
      if (inch) { if (notes.length) msgEl.append(' '); msgEl.append(inch); if (!warn) msgEl.className = 'msg note'; msgEl.classList.add('has-inch'); }
      const sym = typing ? '' : symbolNote(exprEl.value);
      // (whole, not cut at 2 lines as the other notes: .has-sym, as .has-inch)
      if (sym) { if (msgEl.textContent) msgEl.append(' '); msgEl.append(el('span', { class: 'sym-note', text: sym })); if (!warn && !ign) msgEl.className = 'msg note'; msgEl.classList.add('has-sym'); }
    }
  }
  // ((2.0.0, the review of 12-07 14:38, 7) "2.5 km in m": the engine reads "in" as the inch (2.5 km × in × m = 63.5 m³). The answer stays as
  // it is, with a line under it saying so and the conversion with "to", which one tap puts into the field. The last " in " before a unit
  // is the one meant: "10 in in cm" → "10 in to cm", "2 ft in in" → "2 ft to in"; "5 in" and "3 in + 2 in" have none
  function inchHint(expr) {
    const s = String(expr || '').trim();
    if (!s || s.length > 200 || !/\sin\s/.test(s) || /\sto\s|→|->/.test(s)) return null;
    const m = /^(.*\S)\s+in\s+(\S.*)$/.exec(s);
    if (!m || /[+\-−=,;:()[\]{}<>!?]/.test(m[2]) || !/^[\p{L}°µΩÅ$€£¥][\p{L}\p{Nd}°µΩÅ$€£¥_²³⁻¹/·*^ ]*$/u.test(m[2].trim())) return null;
    return m[1] + ' to ' + m[2].trim();
  }
  // ((2.2.0, D-054 S1, D-058) how the symbols were read, small under the answer: small Greek letters as letters, ¬ as not or as the NOT of
  // the bits (approved 12-19 22:1x), a division before a space and brackets (from the left), lb( as the logarithm to base 2. Each rule
  // once; the part it is about in the text. (log without a base and 6÷2(1+2) are said by the engine's messages, 0⁰ by undoneMessage)
  // ((2.2.0) an answer left as 0⁰: its reason is whole (3 lines in German), not cut at 2 lines as the other messages: .has-sym)
  function zeroPowIn(r) { return QalcCore.symbols.hasZeroPow(String((r && r.result) || '').split(/ [=≈] /).pop()); }
  // ((QRF-47 of ChatGPT's review) read as the calculation reads it: in the engine's form (normalizeExpr(…, true): the decimal comma as ".",
  // ";" as ","), so that β(1,5) with the decimal comma is one argument, 1.5, as worked out (it was said as beta(1;5)); shown as typed (toDisplay))
  function symbolNote(expr) {
    return QalcCore.symbols.readings(normalizeExpr(expr, true)).map((r) => {
      const p = toDisplay(r.part);
      if (r.kind === 'greek') return trf('t.letters-unknowns-not.0d7890', '{0}: letters (unknowns), not constants. Constants by name: fine_structure, golden …', '{0} は文字（未知数）です。定数は名前で入れます（fine_structure、golden など）', r.part);
      // (D-061 ①, the owner's decision of 12-20 05:3x) a Greek letter alone before brackets: ζ(2) worked out as zeta(2) (ψ digamma, β(a, b)
      // beta), or a letter times the bracket, θ(x) = θ × (x), with the engine's function of that look by its name (heaviside, dirac, totient)
      if (r.kind === 'greek-fn') return trf('t.worked-out-as.f40234', '{0}: worked out as {1}', '{0} は {1} として計算しました', p, toDisplay(r.name + r.part.slice(1).trimStart()));
      if (r.kind === 'greek-times') {
        const br = toDisplay(r.part.slice(1).trimStart());
        return r.name ? trf('t.is-a-letter-times-the.a53597', '{0} is {1} × {2} (a letter times the bracket). The function: {3}', '{0} は {1} × {2}（文字 × かっこ）です。関数なら {3}', p, r.part[0], br, toDisplay(r.name) + br)
          : trf('t.is-a-letter-times-the.41667f', '{0} is {1} × {2} (a letter times the bracket)', '{0} は {1} × {2}（文字 × かっこ）です', p, r.part[0], br);
      }
      if (r.kind === 'not-logic') return trf('t.is-worked-out-as-not-1-true.30a43d', '¬{0} is worked out as “not” (1 true, 0 false)', '¬{0} は論理の否定（not）として計算しました（1 は真、0 は偽）', p);
      if (r.kind === 'not-bits') return trf('t.inverts-the-bits-5-6-for-not.04c643', '¬{0} inverts the bits (¬5 = −6). For “not”: ¬(1 > 2)', '¬{0} はビットの反転です（¬5 = −6）。論理の否定は ¬(1 > 2) の形で', p);
      // ((K-3 of the reviewer's second review) n nCr r read as comb(n, r))
      if (r.kind === 'ncr') return trf('t.worked-out-as.f40234', '{0}: worked out as {1}', '{0} は {1} として計算しました', p, toDisplay(r.name));
      if (r.kind === 'spaced-div') return trf('t.from-the-left-a-b-c-because.ef4352', '{0}: from the left, (a÷b) × c, because of the space after the division', '{0}：割り算のあとの空白で、左から (a÷b) × c と計算しました', p);
      return trf('t.is-the-logarithm-to-base-2.0cc13b', '{0} is the logarithm to base 2 (lb after a number is the pound: 5 lb)', '{0} は 2 を底とする対数です（数のあとの lb はポンド：5 lb）', p);
    }).join(' ');
  }
  function inchNote(expr) {
    const fix = inchHint(expr);
    if (!fix) return null;
    const shown = toDisplay(fix);
    return el('span', { class: 'inch-note' }, el('span', { text: tr('t.in-was-worked-out-as-the.99056b', '“in” was worked out as the inch. To convert: ', 'in はインチとして計算しました。換算なら：') }),
      tapButton({ class: 'chip inch-fix', type: 'button', text: shown, 'aria-label': trf('t.put-into-the-field.341099', 'Put {0} into the field', '{0} を入力欄に入れる', shown) }, () => {
        if (histEdit) endHistEdit(true);
        if (kept) releaseKept('clear');
        setExpr(fix); focusExpr();
      }));
  }
  // "The middle of this long result is not shown (456,574 digits)", for a result longer than MAX_RESULT
  function cutMessage(r) {
    const digits = Number(r.digits) || 0, chars = Number(r.chars) || 0;
    const n = (x) => String(x).replace(GROUP3, ',');
    const size = digits && digits >= chars * 0.6 ? ' (' + n(digits) + ' digits)' : chars ? ' (' + n(chars) + ' characters)' : '';
    return 'The middle of this long result is not shown' + size;
  }
  // ============================================================ commit
  let committing = false, stopping = false, busyTimer = null, commitWaiting = false;
  // ((2.1.0, fix/preview-after-eq) the number of = pressed: a preview asked before the last = is not shown when its answer comes after
  // that = was worked out. Until then an = that was decided at once (in degrees, laplace(…): "Giac works in radians") was followed by
  // the reply of the slower preview, which replaced its message (seen with the engine under qemu; on a phone with an engine slower
  // than the hand)
  const previewGen = QalcCore.async.latest('preview');
  // given (1.16.0, the review of 11-24, R5): an expression worked out as a new line without the field being read or changed
  // (the next steps under an answer); until then they were put into the field and what was being typed was lost
  // ((2.1.0, fix/cas-wrong, B-10 M01) an exception while = worked it out (a request that could not be sent; partfrac(., x), which the
  // translation for Giac could not read) left "committing" on, and every = after it said "still working out the calculation before"
  // until the app was started again. Now the busy state and its timers are let go, it is said, and the next = works out as before
  async function commit(given, pasted) { // await-ok(1): one = at a time (committing): its writes are its own answer; the field is checked by its lane
    try { return await commitWork(given, pasted); }
    catch (e) {
      try { console.error('commit', e); } catch (e2) { /* (none) */ }
      if (!committing) throw e;
      committing = false; stopping = false; // await-ok: the busy state of this = let go after its exception
      clearInterval(busyTimer); clearInterval(cancelTimer);
      previewEl.textContent = '';
      msgEl.textContent = tr('t.could-not-calculate.106414', 'Could not calculate: something went wrong inside; the next calculation can be done', '計算できませんでした（内部で問題が起きました。次の計算はできます）');
      msgEl.className = 'msg error';
    }
  }
  async function commitWork(given, pasted) { // await-ok(11): one = at a time (committing): its writes are its own answer; the field is emptied or kept only when its lane did not move // busy-ok: commit lets the mark go after an exception
    const raw = given !== undefined ? String(given).trim() : exprEl.value.trim(), fg = exprEl.gen.now(); // ((2.2.1, stage 2) the field as = found it: its lane
    // ((1.17.1) = again on a kept line does nothing (the owner's choice); a field changed by other means is a new calculation)
    if (kept && given === undefined) {
      if (raw === kept.raw && !keptStale()) { toast(trf('t.already-in-the-history-as.7eca6e', 'Already in the history as #{0}', '履歴の #{0} に記録してあります', kept.h.n), 1800); return; }
      releaseKept('type');
    }
    // ((1.18.0, 11-30 07:28) "=" that records nothing says why)
    if (committing) { toast(tr('t.still-working-out-the.5df412', 'Still working out the calculation before: = again when it is done', '前の計算の途中です。終わってからもう一度 = を押してください'), 2000); return; }
    if (!raw) { if (given === undefined) toast(tr('t.type-an-expression-first.0ffbab', 'Type an expression first', '先に式を入れてください'), 1400); return; }
    // 1.12.0: "=" while the engine is starting is kept, and the expression in the field then is
    // calculated as soon as the engine is ready (startEngine); until 1.11.0 it only said so
    if (!engineReady && given !== undefined) { toast(tr('t.the-calculation-engine-is.1d94cc', 'The calculation engine is starting', '計算エンジンを準備中です'), 1500); return; }
    // ((2.0.0, the review of 12-06, 4) sets and logic: by the tools of IT, a line of theirs)
    if ((given !== undefined || !histEdit) && !histStore.room()) return; // ((2.2.0, QRF-69, QRF-70) no room or number for a new line: said first
    if (given === undefined && !histEdit && itKindOf(raw)) { await itCommit(itKindOf(raw), raw); return; }
    // ((2.2.0, QRF-68) lines pasted into the history (pasted): sets and logic by their tools too, the field left as it is)
    if (pasted && itKindOf(raw)) { await itCommit(itKindOf(raw), raw, true); return; }
    if (!engineReady) { commitWaiting = true; previewEl.textContent = tr('t.starting-the-calculation.6f307d', 'Starting the calculation engine… the result follows', '計算エンジンを準備中です。準備ができたら計算します'); return; } // await-ok: the waits above end this call (return); the line kept for when the engine is ready
    const expr = withoutOpenTo(normalizeExpr(raw));
    if (!expr) { msgEl.textContent = tr('t.nothing-to-calculate-yet.0db0a8', 'Nothing to calculate yet', 'まだ計算する式がありません'); msgEl.className = 'msg error'; return; }
    const fp = formatProblem(raw);
    if (fp) { msgEl.textContent = fp; msgEl.className = 'msg error' + (QalcCore.symbols.stopSymbol(raw) ? ' has-sym' : ''); return; } // ((2.2.0) a reason of a symbol: whole)
    if (expr.indexOf('□') >= 0) {
      selectBox(false);
      msgEl.textContent = tr('t.fill-in-the-boxes-first.4b4d66', 'Fill in the boxes □ first', '先に □ の欄を埋めてください');
      msgEl.className = 'msg error';
      return;
    }
    committing = true;
    previewGen.next();
    stopping = false;
    if (given === undefined) hideFromBand(); // (1.16.2, M1)
    clearTimeout(previewTimer);
    // ((2.1.0, fix/stale-message) the message of the calculation before (an error) is not left while this one is worked out: = right
    // after typing (before the preview's own message came) kept it, and with Giac and its check a line may take seconds: after a failed
    // integral, ∫₀¹ 2/x² dx showed "Could not calculate: the integral could not be found" until its +∞ came (cas-verify.md, LOW). This
    // calculation's own message comes with its answer
    msgEl.textContent = ''; msgEl.className = 'msg';
    // ((1.17.1, the owner's request of 11-29 14:43, ④) with the line kept after =, the preview stays where it is and becomes the big
    // answer: "Calculating…" only when it takes longer)
    if (S.keep_eq !== false && given === undefined && !histEdit) setTimeout(() => { if (committing && !stopping && !/^\s*計算中|^\s*Calculating/.test(previewEl.textContent)) previewEl.textContent = tr('t.calculating.c57377', 'Calculating…', '計算中…'); }, 400);
    else previewEl.textContent = tr('t.calculating.c57377', 'Calculating…', '計算中…');
    // from the first second: the seconds so far, and that a tap stops the calculation
    const limit = timeLimit(), started = clock.now();
    busyTimer = setInterval(() => {
      if (!committing || stopping) return;
      const s = Math.floor((clock.now() - started) / 1000);
      if (s >= 1) previewEl.textContent = trf('t.calculating-s-tap-here-to.3a8990', 'Calculating… {0} s (tap here to stop)', '計算中… {0} 秒（ここをタップで中止）', s);
    }, 1000);
    // (1.15.0) a line of the history being edited: worked out in its place (ans of the lines above it, not stored)
    const editing = given === undefined && histEdit && history.indexOf(histEdit.h) >= 0 ? histEdit.h : null;
    if (given === undefined && histEdit && !editing) endHistEdit(true); // (the line was deleted meanwhile: a new line)
    // (1.16.0, feature/hist-excel: "#12", the answer of line 12, for the engine)
    // ((2.0.0, 0-B) the approximate lines it uses that were worked out with fewer digits than now: worked out again first, when they can be)
    const precAt = curPrecision();
    if (!editing && lineRefs(expr).length) await refineRefs(expr, histNo + 1, precAt, clock.now() + Math.min(limit * 1000, 15000), 0);
    const rx = editing ? null : expandHistRefs(expr, histNo + 1, precAt);
    if (rx && rx.error) { committing = false; clearInterval(busyTimer); previewEl.textContent = ''; msgEl.textContent = rx.error; msgEl.className = 'msg error'; return; }
    // ((2.2.0, ChatGPT's review of 12-20, QRF-41) a definition on = (name := …, f(x) := …, name = …, save(…)) whose right side is longer
    // than the limit of "Save variable" and "Save function" (20,000 characters, the engine's MAX_DEF_INPUT): refused at once, as there,
    // after the lines it uses (#n) are put in. Until then it went to the engine as a calculation, without a limit of length
    if (QalcCore.engine.definitionLength(rx ? rx.expr : expr) > QalcCore.engine.MAX_DEF_INPUT) {
      committing = false; clearInterval(busyTimer); previewEl.textContent = '';
      msgEl.textContent = localMessage('The definition is too long (at most 20,000 characters)'); msgEl.className = 'msg error'; return;
    }
    // ((2.0.0, 0-A-2) a step of RPN with an approximate value whose line is gone: that decimal give or take half a unit of its last digit)
    const uncs = rx && given !== undefined && commitUnc ? commitUnc.filter((u) => applyUnc(rx.expr, [u.d]) !== rx.expr) : [];
    const unc = uncs.map((u) => u.d);
    if (unc.length) rx.expr = applyUnc(rx.expr, unc);
    const refs = rx ? rx.approx.concat(uncs.map((u) => ({ label: u.d, p: u.p, low: !!u.p && u.p < precAt }))) : [];
    // ((1.18.0, found by the table of states × operations of 11-30) the settings it is worked out with, as = is pressed: a chip
    // changed while it is worked out does not make them the line's (the base, the angle, the settings of the kept line))
    const optsAt = keptOpts(), baseAt = Number(S.base), angleAt = S.angle;
    // ((2.1.0, feature/cas-giac) a function only Giac has: Giac at once, not the engine first (it would read the name as units)
    const casK = editing ? null : casKind(rx.expr), casOpts = editing ? null : Object.assign(optsFor(rx.expr), takeNextOpts(raw));
    // ((2.1.0, fix/interval-answer) an answer the engine lost its digits in (settleLoss): worked out again with more digits, within the
    // time limit of this =; the engine's ans set to the value found (it kept the value it lost the digits of), or taken back (ansAgain)
    // when none is found. The line's exact form (its input) comes from the engine's event as before: its exact value
    const t0 = clock.now();
    const settleEq = async (r1) => {
      if (!lossKind(r1, rx.expr, casOpts)) return r1;
      const s1 = await settleLoss(r1, rx.expr, casOpts, limit * 1000 - (clock.now() - t0), () => stopping);
      if (s1.lossP && s1.lossAns) await Bridge.send('set_ans', { expr: s1.lossAns, precision: s1.lossP, keep: true });
      else if (s1.lossFail) ansAgain(r1);
      return s1;
    };
    // ((fix/qrf-52-78, HV-2) no line for no sure digit (HT-1): the engine's ans taken back; a name not given it (its value first, nameless)
    const engineNow = async () => {
      const vd = rx.expr.indexOf('±') >= 0 && /^\s*[\p{L}_][\p{L}\p{N}_]*\s*:?=(?!=)\s*/u.exec(rx.expr), body = vd ? rx.expr.slice(vd[0].length) : '';
      const ask = (e, keep) => Bridge.commit('calc', { expr: e, opts: casOpts, timeout: limit * 1000, max_chars: MAX_RESULT, tail_chars: TAIL_RESULT }, keep); // (= : K2, engineCommit)
      const pre = vd ? settleUnc(await ask(body, false), body, expr, refs) : null; if (pre && pre.lossFail) return pre; // (no name given it)
      const raw0 = await ask(rx.expr, true), u = settleUnc(raw0, rx.expr, expr, refs);
      if (u && u.lossFail) ansAgain(raw0); // (the ans it kept, taken back)
      return settleEq(addNotes(await fixIntegral(plainerForms(u, rx.expr), rx.expr, casOpts), rx.notes));
    };
    let r = editing ? Object.assign(await recalcLine(history.indexOf(editing), expr), { editRun: true })
      : casK === 'only' || casK === 'rule' ? null
      : await engineNow();
    const rEngine = editing ? null : r, stopped = () => stopping; // ((B-10 M02) the engine's answer of this =, kept as ans)
    let ansBack = false;
    // ((2.1.0, feature/cas-giac) Giac: at once ("only"), first ("first"), or when the engine left it unworked out ("fallback"); the
    // engine's answer stands when Giac has none (its message then, or Giac's reason when the engine had none either)
    // ((2.1.0, feature/cas-rules, D-028) a form of the rules ("rule"): Giac with the rules at once; when they give no answer, the engine
    // after it as before, and Giac's reason only when the engine has none either
    // ((2.1.0, fix/cas-check-more, M04) the engine's answer as a new phone shows it, for the choices below and the value compared with Giac's
    // (r itself with those settings; the line shows r)
    const rP = casK && !stopping ? await casPlainReply(r, rx.expr, casOpts, limit * 1000) : r;
    if (casK && !stopping && (casK !== 'fallback' || casUnsolved(rP, rx.expr))) {
      const r0 = r, kept0 = !!(r0 && r0.ok && !r0.timeout && r0.result); // ((fix/cas-wrong, H08) the engine kept its answer as ans (as ansAgain)
      const c = await casTry(rx.expr, casK, rP, casOpts, limit * 1000, kept0 ? 'replace' : true, stopped);
      if (c && c.r) r = addNotes(c.r, rx.notes);
      else {
        if (casK === 'rule' && !stopping) r = await engineNow();
        if (c && c.fail && (casK === 'rule' ? r && casUnsolved(r, rx.expr) : c.fail === 'differ' || c.fail === 'check' || casK === 'only' || casUnsolved(r, rx.expr)) && casFailText(c)) r = { ok: true, result: '', messages: [{ type: 'error', text: casFailText(c) }], srcExpr: rx.expr };
        else if (!r) r = { ok: true, result: '', messages: [{ type: 'error', text: tr('t.could-not-calculate-check.3f897f', 'Could not calculate: check the expression', '計算できませんでした（式を確認してください）') }], srcExpr: rx.expr };
      }
      // (no line: the engine's own answer, kept as ans when it had a value, gives way to the newest line's ans again, as ansAgain)
      if (r0 && r !== r0 && !r.cas) { ansAgain(r0); ansBack = true; }
    } else if (casK === 'fallback' && !stopping && (casApproxOnly(rP, rx.expr) || casAntiOdd(rP, rx.expr))) {
      // ((2.1.0, feature/cas-rules, D-028) the engine had only a decimal (N13: ∫₀¹ x⁷·ln(1 + x) dx ≈ 0.0793…): Giac's exact answer when
      // the two agree, shown "= exact ≈ decimal"; else the engine's answer as before (Giac 8 s at most: it is only the exact form)
      // ((fix/anti-giac) an antiderivative with i or decimals: Giac's, when its check passes (casAntiOdd); ((fix/cas-wrong, H08) the
      // engine kept its own answer as ans already: Giac's takes its place, 'replace')
      const c = await casTry(rx.expr, casAntiOdd(rP, rx.expr) ? 'anti' : 'exact', rP, casOpts, Math.min(limit * 1000, 8000), 'replace', stopped);
      if (c && c.r) r = addNotes(c.r, rx.notes);
    }
    // ((2.1.0, B-10 M02) stopped while Giac worked it out (the engine's part done, or Giac's answer kept as ans just before the stop):
    // "The calculation was stopped", no line, and ans … ans5 as before this = (ansAgain); until then the answer that came after the stop
    // was recorded, or Giac's message for its stopped work shown)
    if (!editing && casK && stopping && !(r && r.code === 'cancelled')) {
      if (!ansBack) ansAgain(r && r.cas ? r : rEngine);
      r = { ok: false, code: 'cancelled' };
    }
    if (editing) {
      committing = false; clearInterval(busyTimer); clearInterval(cancelTimer);
      await applyHistEdit(editing, r, raw, expr, fg); // ((2.2.0, QRF-63) it checks that the line and the field are still the ones of this =
      return;
    }
    if (r.ok && r.result && !r.timeout) await withNotes(r, rx.expr, casOpts || undefined);
    committing = false;
    clearInterval(busyTimer);
    clearInterval(cancelTimer);
    // (feature/ratings, In-App Review: no error just before)
    const hadCalcErr = REVIEW.calcErr; // ((1.19.0) the card of the themes: not just after an error)
    REVIEW.calcErr = !r.ok || !!r.timeout || !r.result;
    if ((!r.ok && r.code !== 'cancelled') || r.timeout) REVIEW.err = true;
    if (!r.ok) {
      previewEl.textContent = '';
      msgEl.textContent = r.code === 'cancelled' ? tr('t.the-calculation-was-stopped.56d42a', 'The calculation was stopped', '計算を中止しました') : (localMessage(r.error) || tr('t.could-not-calculate.87fa13', 'Could not calculate', '計算できませんでした'));
      msgEl.className = 'msg error';
      return;
    }
    if (r.timeout) {
      previewEl.textContent = '';
      msgEl.textContent = trf('t.the-calculation-took-longer.547f0e', 'The calculation took longer than the time limit ({0} s) and was stopped. The time limit can be changed in Settings',
        '制限時間（{0} 秒）を過ぎたため計算を中止しました。制限時間は設定で変えられます', limit)
        + (/(^|[^\p{L}\p{N}_])taylor\(/u.test(raw) ? ' ' + tr('t.a-taylor-series-of-a-lower.8b59cf', '(A Taylor series of a lower degree is faster)', '（テイラー展開は次数を下げると速くなります）') : '');
      msgEl.className = 'msg error';
      return;
    }
    if (!r.result) {
      const err = (r.messages || []).find((m) => m.type === 'error');
      previewEl.textContent = '';
      msgEl.textContent = err ? localMessage(err.text) : tr('t.check-the-expression.aaff70', 'Check the expression', '式を確認してください');
      msgEl.className = 'msg error';
      return;
    }
    if (undoneMessage(r.result, r.messages, rx.expr)) { previewEl.textContent = ''; msgEl.textContent = undoneMessage(r.result, r.messages, rx.expr); msgEl.className = 'msg error' + (zeroPowIn(r) ? ' has-sym' : ''); ansAgain(r); return; } // (C5, H8, F1, G)
    const entry = {
      expr, result: r.result, approx: r.approx, cmp: r.comparison, base: baseAt, angle: angleAt, // (angle: 1.16.0, R3; 1.18.0: as = was pressed)
      msgs: (r.messages || []).filter((m) => m.type !== 'info').slice(0, 3), t: clock.now()
    };
    if (r.cas) entry.cas = r.cas; // ((2.1.0, feature/cas-giac) "Calculated with Giac" under it; the engine's form of Giac's answer for the line worked out again
    if (r.parsed && (r.messages || []).some(isMisplaced)) entry.ign = String(r.parsed).slice(0, 300); // ((2.0.0, 15) what was worked out
    if (r.units && typeof r.units === 'object' && r.units.base) entry.units = { base: String(r.units.base).slice(0, 400), dim: String(r.units.dim || ''), approx: !!r.units.approx }; // (1.18.0, ④)
    if (unc.length) entry.unc = unc; // ((2.0.0, 0-A-2) the approximate decimals in it, for when it is worked out again)
    entry.prec = precAt; // ((2.0.0, 0-B) the digits it was worked out with)
    entry.ansAt = ansNos.slice(); // ((2.1.0, B-10 A02) ans, ans2 … as the engine had them for this =
    if (r.truncated) { // longer than MAX_RESULT: the engine ended it with "…" and sent its end
      entry.cut = true;
      if (typeof r.tail === 'string' && r.tail) entry.tail = r.tail;
      entry.msgs.push({ type: 'warning', text: cutMessage(r) });
    }
    if (earlyInputs.has(r.id)) { setInput(entry, earlyInputs.get(r.id)); earlyInputs.delete(r.id); } // await-ok: the record of this request's own early input
    else {
      sessionEntries.set(r.id, entry);
      if (sessionEntries.size > 20) sessionEntries.delete(sessionEntries.keys().next().value);
    }
    closeNews();
    closeSkinTip(); // ((1.19.0) the card of the themes goes with the next calculation)
    closeBackupTip(); // ((1.21.0) and that of "Export data…")
    if (kept) releaseKept('clear'); // ((1.17.1) a line made by a button (given) after a kept one)
    histStore.add(entry);
    // ((1.21.0) the card that suggests "Export data…" first; the card of the themes only when it did not come)
    if (!entry.msgs.some((m) => m && m.type === 'error')) { countGoodAnswer(); setTimeout(() => { if (!maybeBackupTip(hadCalcErr)) maybeSkinTip(hadCalcErr); }, 400); }
    const over = history.length > 300;
    // the line that goes: the oldest one without a star
    const gone = over ? history.findIndex((x) => !(x && x.star)) : -1;
    if (over) histStore.keep(history);
    const shortened = fitHistory();
    saveHistoryNow();
    if (entry.n) setAnsNos([entry.n].concat(ansNos)); // ((2.1.0, B-10 A02) the engine kept its answer as ans
    if (given === undefined) dropUndo();
    if (given !== undefined) {
      // (the field as it was: its own preview again)
      if (exprEl.value.trim()) exprChanged(); else previewEl.textContent = '';
    } else if (exprEl.gen.current(fg) && S.keep_eq !== false) {
      keepLine(entry, raw, optsAt); // ((1.17.1) the expression and the answer stay in the field)
      if (keptStale()) {
        // ((1.18.0) a setting changed while it was worked out: the line goes into the history as worked out, the expression stays as
        // a new calculation with the settings now, and = makes it a new line (as when a setting changes after =))
        releaseKept('edit', false);
        toast(trf('t.was-worked-out-with-the.5793c2', '#{0} was worked out with the settings before the change; = works it out again', '#{0} は変える前の設定で計算しました。もう一度 = で今の設定で計算します', entry.n), 3000);
      } else flashRecorded(entry); // ((1.18.0, the owner's choice of 11-30) "✓ #12 recorded" for a moment: the line is in the history)
    } else if (exprEl.gen.current(fg)) {
      exprEl.value = '';
      showPreview(null);
      autosize();
      updateSuggest(false);
      updateMathView(); // (1.15.0) the expression in math notation above the field goes with it (it stayed after Enter on a keyboard)
      plotBtnEl.hidden = true;
      pruneTapMarks();
    } else {
      previewEl.textContent = '';
      exprChanged(); // something was typed while the calculation ran: keep it
    }
    saveDraft();
    // only the new line is added (and the oldest one taken away when the history is full), unless
    // the lines on the screen are no longer the history (the first result, an older long result
    // shortened). The oldest lines may not be drawn yet (olderLeft, renderHistory).
    if (over) { if (gone >= 0 && gone < olderLeft) olderLeft--; else { const first = histEl.querySelector(':scope > .h-item'); if (first) first.remove(); } }
    if (histFiltered() || !histEl.querySelector(':scope > .h-item') || histEl.querySelectorAll(':scope > .h-item').length !== history.filter((x) => !x.star).length - 1 - olderLeft) renderHistory(true);
    else {
      // ((1.16.5, the owner's conditions: 200000 digits) the older long answers just shortened are drawn again, not the whole
      // history: with answers of 200,000 digits, every = shortened one and drew all the lines again, the older ones after)
      if (shortened.size) redrawEntries(shortened);
      const item = historyItem(entry);
      histEl.append(item);
      refreshSteps();
      fitMatrices(item);
      histEl.scrollTop = histEl.scrollHeight;
      histPinned = true;
    }
    announce(entry);
    // (a variable defined: definitionMade reads the names of the user's variables again, so that a letter with a value of
    // its own gets no slider in a graph, 1.15.0)
    definitionMade(r, expr);
    startupMark('first');
  }
  // ---- (1.17.1, the owner's requests of 11-29 14:28 and 14:43) the line just worked out kept in the field, as on a calculator. Its
  // expression stays in the field, gray, with its number before it (#84); its answer is big under it, where the preview was (④). The
  // line is in the history at once (numbered and saved: the app closed keeps it, ⑥ the field is empty then) but not drawn there while
  // it is in the field, so that it is not seen twice (①). It goes back to the end of the history, with a short move up, when the
  // field is left (②): a number or a function typed (a new calculation), an operator (going on from ans), ⌫ ◀ ▶ or a tap on the
  // expression (changed, = then makes a new line ③), AC, a line of the history tapped, selected or searched, a sheet, the menu or
  // another screen. = again does nothing. After a line of the history was edited the field is emptied, as before.
  const entryEl = exprEl.closest('.entry'); // (the section of the field; the field itself is in a box that scrolls, .wscroll)
  const keptNoEl = el('span', { id: 'keptno', class: 'kept-no', 'aria-hidden': 'true', hidden: true });
  exprEl.parentNode.insertBefore(keptNoEl, exprEl);
  const KEPT_MAX = 2000; // (the first characters of a long answer: the whole line is in the history, and ⤢)
  // ((1.18.0, the owner's report of 11-30 07:28) the settings that make the answer, as the line kept was worked out with them: when they
  // change (RAD → DEG, exact → approximate, another base, other digits …), the line goes back into the history as it was and the
  // expression stays in the field as a new calculation, its answer under it with the new settings; "=" makes it a new line. Until
  // then the answer under the field (the new settings) and the line #n (the old ones) differed, and "=" did nothing)
  const keptOpts = () => { try { return JSON.stringify(engineOpts.shown()); } catch (e) { return ''; } };
  function keptStale() { return !!kept && kept.opts !== keptOpts(); }
  // what is typed goes on from the answer: an operator, a power, a factorial or a percentage, a conversion
  function keptGoesOn(text, isOp) { return !!isOp || /^\s*(?:[+\-−×÷*/^·!%²³⁻\uFF0B\uFF0D\uFF0A\uFF0F]|to\b|→|mod\b)/i.test(String(text || '')); }
  // ((1.18.0, the owner's report of 11-30 07:28 and choice of 11-30) the line kept after = is in the history at once but shows in the list
  // only with the next calculation, which looked as if nothing was recorded: its number shows "✓ #12 recorded" for about 1.5 s)
  let flashTimer = null;
  function flashRecorded(h) {
    if (!kept || kept.h !== h) return;
    clearTimeout(flashTimer);
    keptNoEl.textContent = trf('t.recorded.d9d12c', '✓ #{0} recorded', '✓ #{0} 記録', h.n);
    keptNoEl.classList.add('kept-ok');
    flashTimer = setTimeout(() => { keptNoEl.classList.remove('kept-ok'); if (kept && kept.h === h) keptNoEl.textContent = '#' + h.n; }, 1500);
  }
  function keepLine(h, raw, opts) {
    if (!h.n) numberLines();
    kept = { h, raw, opts: opts !== undefined ? opts : keptOpts() };
    entryEl.classList.add('kept');
    keptNoEl.textContent = '#' + h.n;
    keptNoEl.hidden = false;
    exprEl.setSelectionRange(exprEl.value.length, exprEl.value.length);
    // ((1.17.1, the owner's request of 11-29 15:48) the answer at most one line high, two where the history has room (a phone of
    // 412 × 915: 356 px), so that the history keeps about its room; a longer one is cut with "…", ⤢ shows it all)
    entryEl.style.setProperty('--kept-lines', histEl.clientHeight >= 300 ? '2' : '1');
    syncTyping();
    msgEl.textContent = ''; msgEl.className = 'msg';
    parsedEl.textContent = '';
    // (the marks of the lines whose answers were tapped into it go, as when the field was emptied after =: the calculation is done)
    if (tapMarks.length) { tapMarks = []; paintTapMarks(); }
    let t = displayResult(h);
    if (t.length > KEPT_MAX) t = t.slice(0, KEPT_MAX) + ' …';
    showResult(previewEl, t);
    fitMatrices(previewEl);
    showUnitLine(h.units, h.result, h); // (1.18.0, ④)
    keptCut();
    // (made to fit again at its new size: the preview grows into it in .16 s, style.css; ((2.2.1, fix/ui-last-221, UL-01) and at the end of the growth itself, transitionend below)
    setTimeout(() => { if (kept && kept.h === h) { fitMatrices(previewEl); keptCut(); } }, 220);
    const notes = (h.msgs || []).filter((m) => m && m.type === 'warning' && !isMisplaced(m)).slice(0, 2).map((m) => localMessage(m.text));
    const ign = ignoredNote(h.msgs, h.ign);
    if (ign) { msgEl.append(el('div', { class: 'ignored', role: 'note', text: '⚠ ' + ign })); msgEl.className = 'msg has-ign'; }
    if (notes.length) { msgEl.append(notes.join(' ')); if (!ign) msgEl.className = 'msg'; }
    const inch = h.expr ? inchNote(h.expr) : null;
    if (inch) { if (notes.length) msgEl.append(' '); else msgEl.className = 'msg note'; msgEl.append(inch); msgEl.classList.add('has-inch'); }
    // ((2.1.0, feature/cas-giac, D-021) "Calculated with Giac" under the answer at once, as under its line of the history: the line kept
    // here is drawn in the history only with the next calculation)
    if (h.cas && h.cas.by === 'giac') { if (msgEl.childNodes.length) msgEl.append(' '); else msgEl.className = 'msg note'; msgEl.append(el('span', { class: 'kept-cas', text: tr('t.calculated-with-giac.cf468f', 'Calculated with Giac', 'Giac で計算') })); }
    wholeBtn.hidden = false;
    plotBtnEl.hidden = true;
    // ((2.0.0, 12-08) the line is done: no suggestions for its last word (after "100 USD to EUR" and = the row offered "eurocent");
    // they come back as soon as something is typed or the caret is put in the field)
    sugGen.next(); updateArgHint(); showSuggest([]);
    updateNextBox();
    autosize();
  }
  // ((1.17.1, the owner's request of 11-29 15:48) the kept expression in one line, as high as one typed line: smaller letters to fit
  // the width, down to 70 % as while typing, then cut with a soft edge on the right and scrolled sideways with a finger; its start
  // in sight. Its number (#n) is before it (style.css: the box of the field is a row then), in the middle of its line, and ⤢ is
  // at its right end, so that the row above the field holds nothing more than while typing
  function keptFit() {
    const base = 26 * textScale(), min = base * 0.7;
    let fs = base;
    if (exprEl.style.width) exprEl.style.width = '';
    exprEl.style.fontSize = fs + 'px';
    exprEl.style.height = 'auto';
    while (exprEl.scrollWidth > exprEl.clientWidth + 1 && fs > min + 0.05) { fs = Math.max(min, fs * 0.93); exprEl.style.fontSize = fs.toFixed(2) + 'px'; }
    exprEl.style.height = exprEl.scrollHeight + 'px';
    exprEl.style.overflowY = 'hidden';
    const lh = parseFloat(getComputedStyle(exprEl).lineHeight) || fs * 1.25;
    keptNoEl.style.marginTop = Math.max(0, Math.round(2 + (lh - keptNoEl.offsetHeight) / 2)) + 'px';
    wholeBtn.hidden = false;
    exprEl.style.marginRight = (wholeBtn.offsetWidth + 8) + 'px';
    wholeBtn.style.top = Math.round(exprEl.offsetTop + 2 + (lh - wholeBtn.offsetHeight) / 2) + 'px';
    exprEl.scrollLeft = 0;
    const sc = exprEl.parentNode;
    if (sc && sc.scrollLeft) sc.scrollLeft = 0;
    edgeFade(exprEl);
  }
  // how: 'type' (what is typed takes the place of the expression: the caller sets the field), 'edit' (the expression stays to be
  // changed), 'clear' (the field is emptied); quiet: no move of the line
  function releaseKept(how, quiet) {
    if (!kept) return;
    const h = kept.h;
    kept = null;
    entryEl.classList.remove('kept');
    syncTyping();
    keptNoEl.hidden = true;
    clearTimeout(flashTimer); keptNoEl.classList.remove('kept-ok');
    exprEl.style.marginRight = ''; wholeBtn.style.top = '';
    if (wrapMode() === 'edge') exprEl.classList.remove('cut-l', 'cut-r'); else edgeFade(exprEl);
    const it = Array.from(histEl.querySelectorAll(':scope > .h-item.h-kept')).find((x) => x._h === h);
    if (it) {
      it.hidden = false;
      it.classList.remove('h-kept');
      fitMatrices(it);
      placeNumbers();
      if (!quiet && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        it.classList.add('h-back');
        setTimeout(() => it.classList.remove('h-back'), 320);
      }
      if (histPinned) histEl.scrollTop = histEl.scrollHeight;
    }
    previewEl.classList.remove('kept-cut', 'kept-more', 'kept-mx'); previewEl.style.maxHeight = '';
    if (how === 'clear') { exprEl.value = ''; showPreview(null); autosize(); updateMathView(); updateSuggest(false); wholeBtn.hidden = true; plotBtnEl.hidden = true; }
    else if (how === 'edit') exprChanged();
    else { previewEl.textContent = ''; msgEl.textContent = ''; msgEl.className = 'msg'; }
    // ((2.0.0, found with the photos of the manual) once more after the field is set: called above only, the field still held the line
    // kept, and a field emptied here (🕘, a form, a "Try it") kept the row of the next steps away until something was typed)
    syncTyping();
    saveDraft();
  }
  window.addEventListener('resize', () => { if (kept) { keptFit(); fitMatrices(previewEl); keptCut(); } }); // (turned, a split screen: fitted to the new width; UL-01: and at the end of its growth, the next)
  previewEl.addEventListener('transitionend', (e) => { if (kept && e.target === previewEl && e.propertyName === 'font-size') { fitMatrices(previewEl); keptCut(); } });
  // ((1.17.1, the owner's request of 11-29 15:48) the kept answer as high as its lines allow (one, or two where the history has
  // room): when it is longer, only its start is seen and it says so: a number with a power of ten keeps "× 10ⁿ" in sight and its
  // digits end with "…" (≈ 3.273 39… × 10¹⁵⁰, never a number that looks smaller); another answer ends with "…" where it is cut
  const KEPT_HIST = 56; // ((2.0.0, 13) the least height the history keeps for an answer in math notation kept after =
  function keptCut() {
    if (!kept) return;
    previewEl.classList.remove('kept-cut', 'kept-more');
    previewEl.style.maxHeight = '';
    // (a matrix: as large and as high as the preview while typing, and it scrolls, style.css; ⤢)
    previewEl.classList.toggle('kept-mx', !!previewEl.querySelector('.mx'));
    previewEl.classList.remove('kept-math', 'kept-text');
    if (previewEl.classList.contains('math') || previewEl.classList.contains('kept-mx')) return;
    // ((2.0.0, the review of 12-07 15:52, 13) an answer in math notation (11/12 drawn as a fraction) has the height it needs: the history
    // gives the room, keeping KEPT_HIST px; when that is not enough, the answer is one line of text instead ("= 11/12 ≈ 0.9166…", cut with …)
    if (previewEl.querySelector(':scope > .r-line.math')) {
      previewEl.classList.add('kept-math');
      const room = previewEl.clientHeight + histEl.clientHeight - KEPT_HIST;
      if (previewEl.scrollHeight <= room + 1) return;
      previewEl.classList.remove('kept-math', 'two');
      previewEl.textContent = '';
      previewEl.append(el('span', { class: 'r-line nw', text: resultLines(displayResult(kept.h)).map((l) => l.trim()).join('  ') }));
      previewEl.classList.add('kept-text');
    }
    const first = previewEl.querySelector('.r-line');
    if (!first) return;
    const n = parseInt(getComputedStyle(entryEl).getPropertyValue('--kept-lines'), 10) || 1;
    const lh = parseFloat(getComputedStyle(first).lineHeight) || 0;
    if (lh) { const em = lh / (parseFloat(getComputedStyle(previewEl).fontSize) || lh); previewEl.style.maxHeight = 'calc(' + n * em + 'em + 1px)'; previewEl.style.setProperty('--kept-lh', em + 'em'); } // num-ok: draw (UL-01: in em, it grows with the letters: in px, read while they grew, it cut them on a slow phone)
    // (too high, or a line that does not break wider than the screen)
    const over = () => previewEl.scrollHeight > previewEl.clientHeight + 2 || Array.from(previewEl.querySelectorAll(':scope > .r-line')).some((l) => l.scrollWidth > l.clientWidth + 2);
    if (!over()) return;
    previewEl.classList.add('kept-cut');
    for (const l of previewEl.querySelectorAll(':scope > .r-line')) {
      const ex = l.querySelector(':scope > .r-exp');
      if (!ex) continue;
      if (!l.querySelector(':scope > .r-man')) {
        const man = el('span', { class: 'r-man' });
        while (l.firstChild && l.firstChild !== ex) man.append(l.firstChild);
        l.insertBefore(man, ex);
      }
      l.classList.add('r-pow');
      // (its digits first smaller, down to 60 %, so that some of them are seen beside the power with large text)
      const man = l.querySelector(':scope > .r-man');
      let k = parseFloat(l.style.fontSize) || 1;
      for (let i = 0; i < 6 && k > 0.6 && man.scrollWidth > man.clientWidth + 1; i++) {
        k = Math.max(0.6, k * (man.clientWidth + l.clientWidth) / (man.scrollWidth + l.clientWidth) - 0.01);
        l.style.fontSize = k.toFixed(3) + 'em';
      }
    }
    if (over()) previewEl.classList.add('kept-more');
  }
  // (from saveHistory) a line kept that is no longer the newest one (another line came by other means) or that is gone
  function keptStillNewest() {
    if (!kept) return;
    if (history.indexOf(kept.h) < 0) { kept.h = null; releaseKept('clear', true); return; }
    if (history[history.length - 1] !== kept.h) releaseKept('clear');
  }
  // "x = 5" and "f(x) := x^2" define a variable or a function. From then on every expression uses
  // it (x is 5 in the forms too), which is easy to do by mistake when an equation was meant: a
  // message says so and offers to take the definition back.
  const definedVars = Object.assign(new Set(), { whole: new Set(), funcs: new Set(), bodies: new Map(), values: new Map() }); // the names of the user's variables (whole: those whose value is a whole number; funcs: the functions) // cache-ok: state (the names the engine has)
  // ((2.2.0, D-054 S2) given to the core once: readSymbols and readings keep these letters without the page passing them (FP-D1: normalizeExpr
  // and symbolNote no longer read definedVars, declared here, from earlier parts in a try/catch)
  Bridge.refused = (t) => formatProblem(t, true); // ((2.2.1, C9) ln^-1(x) in a graph or a tool)
  QalcCore.symbols.useDefined(() => definedVars, (n) => definedVars.funcs.has(n) || tempFuncs.has(n), (n) => definedVars.whole.has(n), (n) => tempFuncs.get(n) || definedVars.bodies.get(n) || null, (n) => (definedVars.values.has(n) ? definedVars.values.get(n) : null)); if (window.QMath) QMath.useNames((n) => definedVars.has(n)); // ((2.2.1, MV-A) xy defined by the user is one name, not x · y)
  // (1.16.0) the functions made with f(x) := … (temporary: the engine does not list them in user_defs, see userDefs):
  // name → { sig: "f(x)" as typed, expr: its expression as the engine wrote it }. Kept for the page's session (a page
  // opened again keeps the engine, and with it these functions; a new start of the app has neither)
  const tempFuncs = (() => {
    const m = new Map(); // cache-ok: state (the functions of the session)
    try { for (const [k, v] of JSON.parse(sessionStorage.getItem('qalc.tempfuncs') || '[]')) if (v && typeof v.sig === 'string' && typeof v.expr === 'string') m.set(String(k), v); } catch (e) { }
    const keep = () => { try { sessionStorage.setItem('qalc.tempfuncs', JSON.stringify(Array.from(m))); } catch (e) { } }; // storage-ok: as long as the engine's session (a new start has neither)
    return { get size() { return m.size; }, has: (k) => m.has(k), get: (k) => m.get(k), entries: () => Array.from(m),
      set: (k, v) => { m.set(k, v); keep(); }, delete: (k) => { m.delete(k); keep(); } };
  })();
  let defCount = 0; // variables and functions of the user (the button "Variables" above the input field)
  async function refreshDefined() { // await-ok(1): the engine answers in order: the answer of the newest request comes last
    const r = await Bridge.send('user_defs');
    if (!r.ok) return;
    for (const s of [definedVars, definedVars.whole, definedVars.funcs, definedVars.bodies, definedVars.values]) s.clear(); // await-ok: the engine answers in order: the answer of the newest request comes last
    for (const v of r.variables || []) { definedVars.add(v.name); definedVars.values.set(v.name, v.value); if (/^[−-]?\d+$/.test(v.value)) definedVars.whole.add(v.name); } for (const f of r.functions || []) { definedVars.funcs.add(f.name); definedVars.bodies.set(f.name, { expr: f.expr }); } // await-ok: the engine answers in order: the answer of the newest request comes last
    defCount = (r.variables || []).length + (r.functions || []).filter((f) => !tempFuncs.has(f.name)).length + tempFuncs.size; // await-ok: the engine answers in order: the answer of the newest request comes last
    updateVarsBtn();
  }
  // the arguments of save(…) as the engine writes it, split at the commas outside brackets and quotes; null for
  // anything else (save(2, 'k') + 1, or a bracket not closed)
  function saveArgs(p) {
    const m = /^save\((.*)\)$/.exec(p || '');
    if (!m) return null;
    const out = [];
    let depth = 0, q = '', cur = '';
    for (const c of m[1]) {
      if (q) { cur += c; if (c === q) q = ''; continue; }
      if (c === '"' || c === "'") { q = c; cur += c; continue; }
      if ('([{'.indexOf(c) >= 0) depth++;
      else if (')]}'.indexOf(c) >= 0 && --depth < 0) return null;
      if (c === ',' && !depth) { out.push(cur.trim()); cur = ''; continue; }
      cur += c;
    }
    out.push(cur.trim());
    return depth || q ? null : out;
  }
  function definitionMade(r, expr) {
    // (the engine writes save(2, 'k', "Temporary", 'k') for k := 2, save(5 centimeters, 'r', "Temporary", 'r', 1) or
    // save(5, 'x', "Temporary", "", 1) for r = 5 cm and x = 5, and save(x² + 1, "f(x)") for f(x) := x² + 1: the name is
    // always the second argument, in single or double quotes. 1.15.0: until then a third argument was looked for,
    // which the engine does not always write, so from 1.8.0 the message and its Undo were never shown; and the name
    // is read as the second argument, not the last one in quotes, which is the title or the category "Temporary")
    const args = saveArgs(r.parsed);
    const nm = args && args.length >= 2 ? /^(['"])(.+)\1$/.exec(args[1]) : null;
    if (!nm) return;
    const fm = /^\s*([^\s(]+)\s*\(/.exec(nm[2]);
    const D = QalcCore.vars.definitionTyped(nm[2].trim(), args[0]); // ((2.2.1, NG-32) f(\p) with 'p'² in it, as the engine is given it: f(p), p²)
    const name = fm ? fm[1] : nm[2].trim();
    const kind = fm || new RegExp('^\\s*' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*\\(').test(expr) ? 'function' : 'variable';
    if (kind === 'function') tempFuncs.set(name, { sig: fm ? D.sig : name + '(x)', expr: D.expr, body: (/^"(.+)"$/.exec(String(r.result)) || [])[1] }); // (body: its expression in \x, \y, \z; in expr an "a" is "are")
    invalidateCatalogs();
    const shown = kind === 'function' ? name + '()' : name;
    toast(kind === 'function' ? trf('t.is-defined.99d754', '{0} is defined', '{0} を定義しました', shown)
      : trf('t.is-now-in-every-expression.ec33b3', '{0} is now {1} in every expression', 'これ以降、{0} は {1} として計算します', shown, clip(r.result, 24)), 9000,
    [tr('t.undo.39fc72', 'Undo', '取り消す'), async () => {
      const d = await Bridge.send('delete_def', { kind, name });
      if (!d.ok) { toast(localMessage(d.error)); return; }
      if (kind === 'function') tempFuncs.delete(name); // await-ok: after the engine's answer to this deletion, in the order sent
      invalidateCatalogs();
      await refreshDefined();
      toast(trf('t.the-definition-of-was-taken.6f83a1', 'The definition of {0} was taken back', '{0} の定義を取り消しました', shown));
      if (CF.id) formChanged(); else exprChanged();
    }]);
  }
  function setInput(h, input) {
    if (typeof input !== 'string' || !input) return;
    input = ansResolved(h, input);
    if (input === null) return;
    if (input.length > MAX_INPUT) h.big = true;
    else h.input = input;
    rpnFill(h); // ((2.0.1, fix/ans-input) ans in it; (2.0.0, 0-A-2) a value of the RPN stack that is this line gets its exact form)
  }
