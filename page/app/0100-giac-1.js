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
  const casOn = () => { try { return Bridge.giacPresent(); } catch (e) { return false; } };
  // ((2.2.1, S5) from the tree of the expression, QalcCore.asks: ∫(x², x), sin x and 2laplace(…) too, as they are read; until then by patterns on its text. "rule"
  // (2.1.0, feature/cas-rules, D-028): a definite integral of a form the rules of cas.js work out, ln(sin …), ln(cos …), ln(1 ± …)/x: Giac at once with the
  // rules (the engine tried ln(sin kx) for its whole time limit and found nothing); when they give no answer, the engine after)
  function casKind(expr) {
    const e = String(expr || '');
    return casOn() && !QalcCore.lex.giacRefused(e) ? QalcCore.asks.giacKind(e, GIAC_ONLY) : null; // ((2.2.1 stage 4, K7) none for what toGiac does not send, the same rule: "= works it out in Giac" was said for laplace(t => 2, t, s))
  }
  const lateReply = (r) => { const k = kindOf(r); return k.kind === 'absent' && k.why === 'late'; };
  // whether the engine left it unworked out: no answer to show (undoneMessage), or the function still there
  function casUnsolved(r, expr) {
    if (!r || !r.ok) return !(r && (r.code === 'cancelled'));
    const got = kindOf(r);
    if (got.kind === 'absent' && got.why === 'late') return true;
    if (!r.result) return true;
    // (2.3.0, NG-462) x·y′ = 2y: the engine's 0 is for x = 0 alone, and C·x², for all the others, was only in a note
    if (noted(r, 'onlyAt') && QalcCore.asks.calls(String(expr || ''), 'dsolve').length) return true;
    if (undoneMessage(r.result, r.messages, expr, r.asked)) return true;
    return QalcCore.answer.leftCall(QalcCore.answer.lastForm(String(r.result)));
  }
  // ((2.1.0, feature/cas-rules, D-028) the engine's answer of a definite integral or a sum only a decimal: the engine found no exact form
  // (not one it found and the page does not show first, a fraction of 5 digits or more: plainerForms), the setting "Automatic", no
  // decimals typed (0.5 asks for decimals)
  const typedDecimal = (e) => (QalcCore.asks.asked(String(e || '')) || {}).decimal;
  function casApproxOnly(r, expr) {
    if (!came(r) || r.cas || !r.approx || r.plainer || S.approx !== 'auto') return false;
    if (!QalcCore.asks.calls(String(expr || ''), 'integrate', 'sum').length || typedDecimal(expr)) return false;
    const t = String(r.result).trim();
    return /^(?:≈\s*)?[−+-]?\d[\d.]*(?:E[−+-]?\d+)?$/.test(t); // (that number and no other form)
  }
  // ((2.1.0, fix/anti-giac, the owner's decision of 12-13 15:31; B-9: I07) an antiderivative the engine gave with i or with decimals in it
  // (∫√(1 − x²) dx = 0.5 × √(1 − x²) × x − 0.5i × ln(ix + √(1 − x²)) + C: arcsin as a complex logarithm), the integrand typed without
  // i and decimals, "Automatic": Giac's antiderivative instead, when it has neither and its derivative is the integrand (casCheck,
  // verified); else the engine's answer stays
  function casAntiOdd(r, expr) {
    if (!came(r) || r.cas || S.approx !== 'auto') return false;
    const e = String(expr || '').trim(), I = QalcCore.asks.integral(e); // (the integral alone, not a part of an expression)
    if (!I || I.definite || typedDecimal(e) || QalcCore.asks.uses(I.f, 'i')) return false;
    const t = firstForm(String(r.result));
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
    absent: tr('t.could-not-calculate-this.49919f', 'Could not calculate: this needs Giac, which is not in this version of the app', '計算できませんでした（Giac が必要ですが、このアプリの版には入っていません）'),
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
    return kindOf(p).kind !== 'absent' && p.ok ? settleLoss(await fixIntegral(plainerForms(p, expr), expr, o), expr, o, limitMs - (clock.now() - t0)) : r; // (as the engine's answer of = comes: engineNow)
  }
  // the checks of Giac's answers, by the numbers of the engine and by Giac (cas.js checks): casCheck 'verified', 'contradicted' (not shown) or 'unknown'
  const casAsks = { calc: (expr, more, opts) => Bridge.ask('calc', { expr, opts: casPlain(opts, more), timeout: 8000 }),
    giac: async (e) => { const r = await Bridge.giac('eval', { expr: e, timeout: 8000 }); return r && r.ok && r.result !== undefined ? String(r.result).trim() : null; } };
  const casChecks = async () => (await casLoad()).checks(casAsks);
  const casSame = async (a, b, opts) => (await casChecks()).same(a, b, opts), casClose = async (a, b, loose) => (await casChecks()).close(a, b, loose);
  const casBoolNum = async (expr) => (await casChecks()).bool(expr), casCheck = async (expr, ans, giacAns, opts) => (await casChecks()).check(expr, ans, giacAns, opts);
  // ((2.1.0, fix/interior-pole, the owner's decision of 12-13 15:31; B-9: interior_pole) a definite integral that has no value found (Giac
  // has none, or its answer did not pass its check: ∫₀¹ 1/(x − ½) dx = 0 is the principal value): when the integrand has a pole inside the
  // interval, it is said so, "The integral diverges (x = ½ is a pole inside the interval)". A pole: a real singular point c of f (Giac's
  // singular()) strictly inside, where (x − c)·f tends to a number that is not 0, or to ±∞, from one side at least: f is then at least as
  // large as k/|x − c| on that side, and its integral there is infinite. A point that can be taken away (sin x / x at 0) or whose integral
  // is finite (1/√|x − 1|, ln|x|: (x − c)·f → 0) is not one: nothing is said then, as before. { fail: 'pole', text } or null
  async function casPoleFail(expr, C) {
    const I = QalcCore.asks.integral(String(expr || '').trim());
    if (!I || !I.definite) return null;
    const v = I.v.replace(/^\\/, ''), fg = C.toGiac(I.f, v);
    if (!fg || !/^[A-Za-z]$/.test(v) || !C.toGiac(I.from) || !C.toGiac(I.to)) return null;
    const g = async (q) => { const r = await Bridge.giac('eval', { expr: q, timeout: 8000 }); return r && r.ok && r.result !== undefined ? String(r.result).trim() : null; };
    const sing = await g('singular(' + fg + ',' + v + ')');
    if (!sing || !/^\[.+\]$/.test(sing)) return null;
    for (const s0 of topArgs(sing.slice(1, -1) + ')') || []) {
      const sg = s0.trim(), c = C.fromGiac(sg);
      if (/(^|[^A-Za-z])i([^A-Za-z]|$)/.test(sg) || c.none || c.letters.length) continue; // (not real, or with a letter: tan's π/2 + n·π)
      const inside = await casBoolNum('(((' + c.expr + ') > (' + I.from + ')) and ((' + c.expr + ') < (' + I.to + '))) or (((' + c.expr + ') > (' + I.to + ')) and ((' + c.expr + ') < (' + I.from + ')))');
      if (inside !== true) continue;
      for (const dir of [1, -1]) {
        const L = await g('limit((' + v + '-(' + sg + '))*(' + fg + '),' + v + ',' + sg + ',' + dir + ')');
        if (!L) continue;
        const Le = /infinity/.test(L) ? null : C.fromGiac(L);
        const pole = /^[+-]?infinity$/.test(L) || (!!Le && !Le.none && !Le.letters.length && (await casBoolNum('abs(' + Le.expr + ') > 0')) === true);
        if (!pole) continue;
        const shown = await Bridge.send('calc', { expr: c.expr, opts: engineOpts.shown({ approx: 'exact', fraction: 'fraction' }), timeout: 3000, store: false, preview: true }); // (1/2, π/2) // shown-only: the point said in the message
        const at = came(shown) ? firstForm(String(shown.result)) : c.expr;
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
    const c = QalcCore.asks.calls(String(expr || '').trim(), 'limit').find((q) => q.whole), a = c ? c.args : [];
    if (a.length < 2 || a.length > 3) return null; // (no side given)
    const v = (a.length > 2 ? a[2] : 'x').replace(/^\\/, ''), fg = C.toGiac(a[0], v), pg = C.toGiac(a[1]);
    if (!fg || !pg || !/^[A-Za-z]$/.test(v) || /inf|∞/.test(a[1])) return null;
    const side = async (dir) => {
      const r = await Bridge.giac('eval', { expr: 'limit(' + fg + ',' + v + ',' + pg + ',' + dir + ')', timeout: 8000 });
      const t = r && r.ok && r.result !== undefined ? String(r.result).trim() : '';
      if (/^\+infinity$/.test(t)) return { inf: 1, text: '+∞' };
      if (/^-infinity$/.test(t)) return { inf: -1, text: '−∞' };
      const b = t && !/infinity|undef|bounded_function/.test(t) ? C.fromGiac(t) : null;
      if (!b || b.none || b.letters.length) return null;
      const shown = await Bridge.send('calc', { expr: b.expr, opts: engineOpts.shown({ approx: 'exact', fraction: 'fraction' }), timeout: 3000, store: false, preview: true }); // shown-only: the point said in the message
      return came(shown) ? { e: b.expr, text: firstForm(String(shown.result)) } : null;
    };
    const L = await side(-1), R = L ? await side(1) : null;
    if (!L || !R) return null;
    const same = L.inf || R.inf ? L.inf === R.inf : await casBoolNum('abs((' + L.e + ') − (' + R.e + ')) ≤ 10^(−30)');
    if (same !== false) return null;
    return { fail: 'sides', text: trf('t.the-limit-does-not-exist.dda71b', 'The limit does not exist (from the left {0}, from the right {1})', '極限はありません（左から {0}、右から {1}）', L.text, R.text) };
  }
  // Giac's answer for expr (the engine's form), worked out by the engine and kept as ans: { r } (r.cas set) or { fail: why } or null
  // (nothing asked: an expression Giac is not given). rLib: the engine's own reply (null for "only"). For a line kept (= ), store.
  // ((2.1.0, fix/cas-wrong) Giac works in radians: with the angle in degrees or gradians, an expression with a trigonometric function
  // (sin, arctan …: not sinh) is not given to it, and an answer of Giac's with one is not shown ("angle"). Until then ∫₀^(π/2) ln(sin x) dx
  // in degrees was Giac's −π·ln 2/2, the integral for x in radians, and laplace(sin(t)) 1/(s² + 1)
  const casAngled = (opts, e) => !!(opts && opts.angle && opts.angle !== 'rad' && QalcCore.asks.angled(QalcCore.write.withOwn(String(e || '')))); // ((NG-62) also the sin in a function of the user's own)
  // ((2.1.0, B-10 M02) stop: a function that says the calculation was stopped (= tapped "Calculating…"): looked at after the waits for
  // Giac and before its answer is kept as ans ({ fail: 'stopped' }); until then an answer that came after the stop was kept and shown)
  // ((2.1.0, fix/interval-answer) Giac's answer of a definite integral as "[exact, its numerical value]", Giac's own sign that the exact
  // value cancels ("// ∫ ~= 0.0438544883413" in its messages): the exact value is the answer (the two were shown as a vector,
  // "[−1.1E37±2.2E37  0.0438544883413]"). Any other answer as it is
  function giacPairExact(expr, gr) {
    const t = String((gr && gr.result) || '').trim();
    if (!QalcCore.asks.integral(String(expr || ''), true) || (!/∫ ~=/.test(String((gr && gr.messages) || '')) && /\[/.test(String(expr))) || t[0] !== '[' || t[t.length - 1] !== ']') return t;
    let depth = 0, cut = -1;
    for (let i = 1; i < t.length - 1; i++) {
      const c = t[i];
      if ('([{'.indexOf(c) >= 0) depth++;
      else if (')]}'.indexOf(c) >= 0) depth--;
      else if (c === ',' && depth === 0) { if (cut >= 0) return t; cut = i; }
    }
    const num = cut > 0 ? t.slice(cut + 1, -1).trim() : '', N = String.raw`-?\d+(?:\.\d+)?(?:e[+-]?\d+)?`;
    if (new RegExp('^' + N + '$', 'i').test(num)) return t.slice(1, cut).trim();
    // ((2.3.0, NG-460) the numerical value has i in it, ∫₂³ sin x · ln(x − 3) dx: Giac's exact value is not that (−0.37 + 4.91i for −0.37 + 1.80i), and the number has some
    // 6 digits right: neither is the answer; as an integral Giac leaves. The two were shown as a vector)
    return new RegExp('^(?:' + N + String.raw`\s*[+-]\s*)?(?:-?\d+(?:\.\d+)?(?:e[+-]?\d+)?\*)?-?i$`, 'i').test(num) ? 'integrate(exp(x^x),x,0,1)' : t;
  }
  // ((2.2.1) Giac's infinity without a sign (1/x at 0, Σ (−3)ⁿ, but also Σ 3ⁿ and Σ −3ⁿ): it only says that there is no finite value. Until then it was
  // +∞: limit(1/x, 0), sum(-3^n, 0, ∞, n). A sum of terms that keep their sign (20 of them, far out) goes to the infinity of that sign; anything else has
  // no value (a limit: its two sides are looked at, casSidesFail)
  async function casSigned(expr, C, t) {
    if (t !== 'infinity') return t;
    const c = QalcCore.asks.calls(String(expr || '').trim(), 'sum').find((q) => q.whole), a = c ? c.args : [];
    if (a.length < 3 || !/^\+?(?:∞|inf|infinity)$/.test(a[2])) return 'undef';
    const v = (a[3] || 'x').replace(/^\\/, ''), fg = /^[A-Za-z]$/.test(v) ? C.toGiac(a[0], v) : null;
    if (!fg) return 'undef';
    const r = await Bridge.giac('eval', { expr: 'seq(sign(evalf(subst(' + fg + ',' + v + '=qck))),qck,100,119)', timeout: 8000 }), s = r && r.ok ? String(r.result).replace(/[^-\d.,]/g, '').split(',') : []; // reply-ok: Giac's list of signs
    return s.length === 20 && s.every((x) => /^1(?:\.0*)?$/.test(x)) ? '+infinity' : s.length === 20 && s.every((x) => /^-1(?:\.0*)?$/.test(x)) ? '-infinity' : 'undef';
  }
  // ((2.2.1, NG-417) store 'later': nothing kept as ans here; what to give the engine as ans is in r.setAns, for who shows the answer
  async function casTry(expr, kind, rLib, opts, limitMs, store, stop) {
    const later = store === 'later';
    if (later) store = false;
    expr = ansPutIn(expr);
    if (casAngled(opts, expr)) return { fail: 'angle' };
    let C;
    try { C = await casLoad(); } catch (e) { return null; }
    const g = C.toGiac(expr), took = g ? C.picks(expr) : [], known = took.length ? await Bridge.send('user_defs') : null; // ((GT-a) a variable not written that has a value: not a variable)
    if (!g || (known && (!known.ok || (known.variables || []).some((v) => took.includes(v.name))))) return null;
    const gr = await Bridge.giac('eval', { expr: g, timeout: limitMs });
    if (stop && stop()) return { fail: 'stopped' };
    if (!gr || !gr.ok) return (gr && gr.code === 'refused' && { fail: 'refused', text: trf('t.could-not-calculate-the.a2db03', 'Could not calculate: the function {0} cannot be used in QCalc', '計算できませんでした（関数 {0} は QCalc では使えません）', String(gr.name || '?')) }) || (gr && gr.code !== 'absent' && !lateReply(gr) && (await casSidesFail(expr, C))) || { fail: gr && gr.code === 'absent' ? 'absent' : lateReply(gr) ? 'timeout' : 'error' };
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
      const b2 = rr && rr.ok ? C.fromGiac(giacPairExact(expr, rr)) : null;
      // ((fix/cas-wrong) not an answer with a letter: the rules take numbers only, so a letter is the rest of the expression (+ sin(y)),
      // which Giac's numerical value below cannot check)
      if (b2 && !b2.none && !b2.letters.length) { back = b2; rule = String(rr.result); }
    }
    if (back.none) return (await casPoleFail(expr, C)) || { fail: back.none }; // ((fix/interior-pole) Giac's undef: a pole inside?
    if (casAngled(opts, back.expr)) return { fail: 'angle' }; // ((fix/cas-wrong) atan(2) in degrees: not shown
    if (stop && stop()) return { fail: 'stopped' }; // ((NG-417) a search given up asks no more
    const libHas = !!(rLib && rLib.ok && rLib.result && !casUnsolved(rLib, expr));
    // ((2.1.0, fix/cas-wrong, B-10 H07) a definite integral: a pole inside the interval looked for first, before any check by numbers (a
    // numerical value that agrees can be the principal value, ∫₁⁻¹ 1/x dx = 0): with one, Giac's finite answer is not shown, and it is said
    // that the integral diverges (an answer ±∞ stays: ∫₋₁¹ 1/x² dx = +∞)
    if (!/∞|infinity/.test(back.expr) && QalcCore.asks.integral(expr)) { const pf = await casPoleFail(expr, C); if (pf) return pf; }
    const scalar = !/[\[\]]/.test(back.expr) && !back.letters.some((v) => !/^[ei]$/.test(v));
    let chk = 'unknown'; // ((2.1.0, B-7) its check: verified, unknown (contradicted: not shown)
    // ((2.1.0, feature/cas-rules, D-028) "exact": only Giac's exact form beside the engine's decimal, when they agree; a form with i (the
    // engine's value real: −i·√π·erf(i)/2 for ∫₀¹ e^(x²) dx) or letters is not one; else the engine's answer stays as it is
    if (kind === 'exact') {
      if (!libHas || !scalar || /(^|[^\p{L}\p{N}_])i(?![\p{L}\p{N}_(])/u.test(back.expr)) return { keep: true };
      if ((stop && stop()) || await casSame(back.expr, lastForm(rLib.result), opts) !== true || (stop && stop())) return { keep: true };
      // (shown only as "exact ≈ decimal", and not an exact form of numbers of 13 digits or more (a fraction of 40 digits: the decimal
      // stays the answer, as plainerForms does for the engine's own): looked at before anything is kept as ans
      const look = await Bridge.send('calc', { expr: back.expr, opts, timeout: Math.min(limitMs, 5000), store: false, preview: true });
      let lt = came(look) ? String(look.result) : '';
      // (the engine showing it only as a decimal with the settings of now: its exact form as below, "533/6720 ≈ 0.0793…")
      if (lt && !/ [=≈] /.test(lt) && !/[.]\d|[0-9]e[−-]?\d/i.test(back.expr)) {
        const ex = await Bridge.send('calc', { expr: back.expr, opts: Object.assign({}, opts, { approx: 'exact' }), timeout: Math.min(limitMs, 5000), store: false, preview: true });
        const exact = came(ex) && !ex.approx ? firstForm(ex.result) : '';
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
      const same = await casSame(back.expr, lastForm(rLib.result), opts);
      if (same === true) chk = 'verified';
      // (the engine's own exact answer, confirmed by Giac's: it stays, shown as the engine wrote it ("1/2 = 0.5", "√π ≈ 1.77…"), no line of
      // Giac; Giac's is used when the engine's was only a numerical approximation)
      if (same === true && !rLib.approx) return { keep: true };
      if (same === false) {
        const num = await Bridge.ask('calc', { expr, opts: casPlain(opts, { approx: 'approx', precision: 30 }), timeout: Math.min(limitMs, 15000) });
        const v = came(num) && !casUnsolved(num, expr) ? lastForm(num.result) : null;
        const gOk = v ? await casSame(back.expr, v, opts) : null, lOk = v ? await casSame(lastForm(rLib.result), v, opts) : null;
        if (gOk !== true) return lOk === true ? { keep: true } : { fail: 'differ' };
        chk = 'verified';
      }
    } else if (!libHas && scalar && kind !== 'only' && kind !== 'rule' && QalcCore.asks.calls(expr, 'integrate').length) {
      // ((feature/cas-rules) not for a form of the rules: the engine's numerical integral is what took its whole time limit; a rule's
      // answer is checked against Giac's numerical integral below)
      // (a definite integral the engine could not work out exactly: its numerical value, when it has one, checks Giac's)
      const num = await Bridge.ask('calc', { expr, opts: casPlain(opts, { approx: 'approx', precision: 30 }), timeout: Math.min(limitMs, 15000) });
      const same = came(num) && !casUnsolved(num, expr) ? await casSame(back.expr, lastForm(num.result), opts) : null;
      if (same === false) return { fail: 'differ' };
      if (same === true) chk = 'verified';
    }
    // ((2.1.0, B-7) an answer only Giac gave: checked; one the check contradicts is not shown (D-024)
    // ((2.2.1, NG-419) also beside an answer of the engine that its number was not compared with (Σ to n, first): the engine's stays then
    if (chk === 'unknown') {
      try { chk = await casCheck(expr, back.expr, gText, opts); } catch (e) { chk = 'unknown'; }
      if (chk === 'contradicted' && libHas) return { keep: true };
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
    const got = kindOf(r0);
    if (!came(r0)) return { fail: got.kind === 'absent' && got.why === 'late' ? 'timeout' : 'error' };
    // ((fix/interval-answer) the engine lost the digits of Giac's exact value (∫₀¹ x⁸⁰·cos x dx: numbers of 118 digits × sin 1 and cos 1,
    // 0.0±1.1E74 with 15 digits): worked out again with more digits as the engine's own answer (settleLoss); ans set to the value found,
    // or taken back when none is (the engine kept the value it lost the digits of when this stored it)
    const r = await settleLoss(r0, back.expr, opts, limitMs - (clock.now() - t0), stop);
    if (r.lossFail) { if (store && !replace) ansAgain(r0); return { fail: 'error' }; }
    const setAns = r.lossP && r.lossAns ? { expr: r.lossAns, precision: r.lossP, keep: true } : { expr: back.expr, precision: Number(opts.precision) || curPrecision(), keep: true }; // num-ok: count
    if (later) r.setAns = setAns;
    if (replace) await Bridge.send('set_ans', setAns);
    else if (store && r.lossP && r.lossAns) await Bridge.send('set_ans', { expr: r.lossAns, precision: r.lossP, keep: true });
    // (the exact form Giac found, beside the decimal, when the engine shows only the decimal with the settings of now (π/2 is "≈ 1.57…"
    // with "Automatic"): the engine's exact form of it, as the engine writes "π/(2√2) ≈ 1.11…")
    if (r.approx && !r.result.includes(' ≈ ') && // reply-ok: a second form is put beside the one it has
         opts.approx !== 'approx' && !/[.]\d|[0-9]e[−-]?\d/i.test(back.expr)) {
      const ex = await Bridge.send('calc', { expr: back.expr, opts: Object.assign({}, opts, { approx: 'exact' }), timeout: Math.min(limitMs, 5000), store: false, preview: true });
      const k = kindOf(ex), exact = (k.kind === 'value' || k.kind === 'form') && !k.approx ? k.first : ''; // (the first form: "π/2", not "π/2 = 0.5π")
      if (exact && exact !== r.result) r.result = exact + ' ≈ ' + lastForm(' ' + r.result).trim();
    }
    // (an antiderivative: "+ C", as the engine writes its own)
    const indefinite = QalcCore.asks.calls(expr, 'integrate').some((c, i) => !i && (c.args.length < 3 || c.args[1] === 'undefined'));
    if (indefinite && !r.result.endsWith('+ C')) r.result += ' + C'; // reply-ok: the constant is put in
    // (2.3.0, NG-461) Giac's own decimals (about 12 digits right), none typed: the eigenvalues of [1 3 0; 3 4 5; 0 5 4] were "= [−2.46473533985 …]"
    if (/\.\d{6}/.test(gText) && !typedDecimal(expr)) r.approx = true;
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
  // (soon: { job }, given by who can put the exact form into its line later (a line edited): as =, the decimal after LATE_MS (NG-417))
  async function withGiac(ex, opts, limitMs, engine, soon) {
    const k = casKind(ex), t0 = clock.now();
    if (k) Bridge.late.end();
    let r = k === 'only' || k === 'rule' ? null : await engine();
    if (r) r = await settleLoss(r, ex, opts, limitMs - (clock.now() - t0)); // ((2.1.0, fix/interval-answer) digits lost: worked out again, as =
    if (!k) return r;
    const rP = await casPlainReply(r, ex, opts, limitMs); // ((M04) for the choices and the values compared: as a new phone shows it
    // ((2.1.0, feature/cas-rules, D-028) the engine had only a decimal: Giac's exact answer beside it, as =
    if (k === 'fallback' && !casUnsolved(rP, ex)) {
      const anti = casAntiOdd(rP, ex);
      if (!anti && !casApproxOnly(rP, ex)) return r;
      const c = soon && !anti ? await Bridge.late.soon((stop) => casTry(ex, 'exact', rP, opts, Math.min(limitMs, 8000), 'later', stop), ex, opts, () => stopping) : await casTry(ex, anti ? 'anti' : 'exact', rP, opts, Math.min(limitMs, 8000), false);
      if (soon && Bridge.late.job && !Bridge.late.job.follows) soon.job = Bridge.late.job; // await-ok: the caller's own
      return c && c.r ? c.r : r;
    }
    const c = await casTry(ex, k, rP, opts, limitMs, false);
    if (c && c.r) return c.r;
    if (k === 'rule') r = await engine(); // ((feature/cas-rules) the rules gave no answer: the engine, as before
    if (c && c.fail && (k === 'rule' ? r && casUnsolved(r, ex) : c.fail === 'differ' || k === 'only' || casUnsolved(r, ex)) && casFailText(c)) return { ok: true, result: '', messages: [{ type: 'error', text: casFailText(c) }], srcExpr: ex };
    return r || { ok: true, result: '', messages: [{ type: 'error', text: tr('t.could-not-calculate-check.3f897f', 'Could not calculate: check the expression', '計算できませんでした（式を確認してください）') }], srcExpr: ex };
  }
  // ((2.2.1, fix/answer-forms-221, NG-42, NG-43) what the text of the answer says is told by QalcCore.answer.undone, the one place; here its reason in
  // words, with what the messages and the expression say. asked: how it was asked (r.asked, put by Bridge.send)
  function undoneMessage(result, messages, expr, asked) {
    const all = String(result || ''), t = all.split(' ≈ ')[0], last = QalcCore.answer.lastForm(all), how = asked || QalcCore.answer.askedAs(engineOpts.shown()), u = QalcCore.answer.undone(all, how);
    const M = messages || []; if (u.why === 'slope') return tr('t.the-error-of-the-answer.487eb7', 'The error of the answer cannot be worked out at this value. Without the ±, the value alone can be calculated', 'この値では、答えの誤差を求められません。± を付けずに打つと、値だけを計算できます'); // ((2.3.1, ER-16) √(0 ± 0.1): √0 is 0, but the slope that its error is multiplied by is none; it was "it divides by zero")
    if (expr) { const no = Bridge.unitWhy(expr, last); if (no) return no; } // ((2.2.1, NG-32, NG-63) f(x) := [x 1] − [1 1], f(x) := sum(t x, 1, 3, t): the answer is the text of the function made, nothing left undone in it: the engine has it, and refused
    // here f was no function of the user's for the page (u(2) was then 2 u). Its variables have names of their own (write.ts, define), so it is right for every argument
    if (/^(["']).*\1$/s.test(all) && QalcCore.lex.defName(expr) && !M.some((m) => m.type === 'error' || (m.unknownFn && m.split))) return '';
    // (1.16.0, the review of 11-24 (4), H8) 1/0 stayed "= 1/0" with a warning, and the lines with it went on (#1 × 2 = 2/0)
    if (noted(M, 'zero') && /\/\s*0(?![\d.,])/.test(t)) return tr('t.could-not-calculate-it.994c04', 'Could not calculate: it divides by zero', '計算できませんでした（ゼロで割っています）');
    if (u.why === 'sizes') return tr('t.could-not-calculate-the.865ae4', 'Could not calculate: the vectors or matrices are not the same size', '計算できませんでした（ベクトルや行列の大きさが違います）');
    if (u.why === 'negfact') return tr('t.could-not-calculate-the.5d9cff', 'Could not calculate: the factorial of a negative integer is not defined', '計算できませんでした（負の整数の階乗は定義されていません）');
    // ((2.0.0, 0-C) a bit operation on a number that is not whole: the engine leaves it as it is (5.5 & 3, ~5.5), or says so of shift())
    if (QalcCore.asks.bitwise(String(expr || '')) && (/(?:^|[^&|])\s(?:&|\||xor)\s(?![&|])|(?:^|[^\p{L}\p{N}_])~|(?:^|[^\p{L}\p{N}_])(?:shift|xor)\(/u.test(last) || noted(M, 'bits')))
      return tr('t.and-or-xor-and-the-shifts.7f25ee', 'AND, OR, XOR and the shifts work on whole numbers', 'AND・OR・XOR・シフトは整数で使えます');
    // ((2.1.0, M03) a name before "(" that is neither a function nor one unit or variable: the engine's answer is units and letters
    // multiplied, with or without an error of its own (foo(3) = 3 fB·B): no answer, the note says why)
    const split = M.find((m) => m.unknownFn && m.split);
    if (split) return split.text;
    // (G8, G2) an error of the engine: no answer (until then = made a line of it: prime(10^15) = 0, 2.5!! = factorial2(2.5)); a name that
    // is not a function says so
    const err = M.find((m) => m.type === 'error');
    if (err) {
      if (isNote(err, 'dfact')) return tr('t.could-not-calculate-is-for.deb111', 'Could not calculate: !! is for integers from −1 only', '計算できませんでした（!! は −1 以上の整数だけです）');
      const unk = M.find((m) => m.unknownFn);
      return unk ? unk.text : localMessage(err.text) || tr('t.could-not-calculate-check.3f897f', 'Could not calculate: check the expression', '計算できませんでした（式を確認してください）');
    }
    // ((2.2.0, D-058 ③, as corrected 12-19 22:05) 0⁰ left as it is, with why: no set value (a⁰ = 1 is for a ≠ 0; 1 by agreement in places)
    if (u.why === 'zeropow') return tr('t.0-has-no-set-value-the.af2189', '0⁰ has no set value. The textbooks’ a⁰ = 1 holds for a ≠ 0; some rules, as in the binomial theorem, agree to take it as 1', '0⁰ はの値は決まっていません。教科書の a⁰ = 1 は a ≠ 0 のとき。二項定理などでは 1 とする約束もあります');
    // (G1) ∞ − ∞, 0⁰, ∞/∞, 0 × ∞: not defined
    if (u.why === 'notdefined') return UNDEFINED(prettyExpr(last.trim()));
    // (F1, G1) a function of numbers left as it is: why, where it can be told
    if (u.why === 'zero') return tr('t.could-not-calculate-it.994c04', 'Could not calculate: it divides by zero', '計算できませんでした（ゼロで割っています）');
    // (the call as worked out, gamma(−1), or as typed when the engine has its decimals: tan(1.5707963267949) → tan(π/2))
    if (u.why === 'pole') return POLE(sayable(u.call) || typedCall(expr, u.name));
    if (u.why === 'large') return TOO_LARGE();
    if (u.why === 'none' || u.why === 'evenroot') { // ((2.3.2, EQ-1) ⁴√(−16), which came back as it was typed: √(−16) is 4i, and the power has the value of this one)
      const c = u.why === 'evenroot' && QalcCore.asks.calls(String(expr || ''), 'root')[0], x = c && c.args.length === 2 ? prettyExpr(toDisplay(c.args[0].trim())).replace(/-/g, '−') : '';
      return x && sayable(x) ? trf('t.could-not-calculate-has-no.b7489e', 'Could not calculate: {0} has no real value. {1} gives the complex value', '計算できませんでした（{0} に実数の値はありません。複素数の値は {1} で求められます）', typedCall(expr, 'root'), '(' + x + ')^(1/' + c.args[1].trim() + ')') : tr('t.could-not-calculate-no.61c6f6', 'Could not calculate: no answer was found', '計算できませんでした（答えを求められませんでした）'); }
    if (u.why === 'integral') return tr('t.could-not-calculate-the.e456bc', 'Could not calculate: the integral could not be found', '計算できませんでした（積分できませんでした）'); // (W5) an integral, a sum or a limit left as it is, a power of a matrix the engine leaves (√([1 2; 3 4]))
    if (u.why === 'sum') return tr('t.could-not-calculate-the-sum.a93517', 'Could not calculate: the sum could not be worked out', '計算できませんでした（和を計算できませんでした）');
    if (u.why === 'limit') return tr('t.the-limit-does-not-exist-or.185c9c', 'The limit does not exist or could not be found', '極限は存在しないか、求められませんでした');
    if (u.why === 'matpower') return tr('t.could-not-calculate-this.27f816', 'Could not calculate: this power of a matrix cannot be worked out', '計算できませんでした（行列のこの累乗は計算できません）');
    // (G1: fibonacci(10^12)) an overflow left the formula with its decimals
    if (noted(M, 'overflow') && !/^[−-]?[\d.]+(?:E[−+-]?\d+)?$/.test(last.trim())) return TOO_LARGE();
    // (G4) a limit not found: the answer still has the variable (limit(sin(1/x), x, 0) = sin(1/x))
    const lim = expr ? QalcCore.asks.calls(expr, 'limit').find((c) => c.first) : null, bare = (v) => String(v || 'x').replace(/["'\\]/g, ''), lv = lim ? bare(lim.args[2]) : '';
    // ((2.2.1, NG-600) not when the variable is outside the limit or the integral too: ∫₀¹ … dx × x is 0.39x)
    const outside = (text, v) => hasVar(String(expr).split(text).join('1'), v);
    if (lim && hasVar(last, lv) && !outside(lim.text, lv)) return tr('t.the-limit-does-not-exist-or.185c9c', 'The limit does not exist or could not be found', '極限は存在しないか、求められませんでした');
    // ((2.1.0, fix/definite-integral, found with spike/cas-giac) a definite integral answered with an antiderivative: when the engine
    // cannot work out some integrals to ∞ it gives the indefinite one, integrate(sin(x)/x, 0, ∞) = Si(x) + C (π/2), and it was shown as the
    // answer. Not when the limits use the variable (integrate(x, 0, x) is a question of its own)
    // ((NG-601) and with something beside it, x × ∫ sin(x)/x dx from 0 to ∞ = Cx + Si(x) × x: its constant C, that nobody typed, anywhere in the answer)
    const ints = expr ? QalcCore.asks.calls(expr, 'integrate') : [];
    if (ints.length && !(how.base > 12) && hasVar(QalcCore.answer.noCoulombs(last), 'C') && !hasVar(expr, 'C') && ints.every((c) => c.args.length > 2 && c.args[1] !== 'undefined')) {
      return tr('t.could-not-calculate-the.e456bc', 'Could not calculate: the integral could not be found', '計算できませんでした（積分できませんでした）');
    }
    const itg = expr ? QalcCore.asks.integral(expr, true) : null;
    if (itg && itg.definite) {
      const iv = bare(itg.v);
      if (iv && !hasVar(itg.from, iv) && !hasVar(itg.to, iv) && (QalcCore.answer.withConstant(t, how.base) || (hasVar(last, iv) && !outside(itg.text, iv)))) {
        return tr('t.could-not-calculate-the.e456bc', 'Could not calculate: the integral could not be found', '計算できませんでした（積分できませんでした）');
      }
    }
    return '';
  }
  // the words for a reply without an answer, '' when there is one: none came, it was not sent, it has no value or was left as it is
  function whyNone(r, expr) {
    const k = kindOf(r), check = () => tr('t.could-not-calculate-check.3f897f', 'Could not calculate: check the expression', '計算できませんでした（式を確認してください）');
    if (k.kind === 'absent') return Bridge.noAnswer(k.why);
    if (k.kind === 'novalue' && k.why === 'refused') return localMessage(k.message) || check();
    return undoneMessage(r.result, r.messages, expr, r.asked) || (k.kind === 'novalue' && k.why === 'empty' ? check() : '');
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
  // (1.16.0, the review of 11-24 (5)) the expression as the engine is given it (the line keeps what was typed): G5 inf as ∞; G6 sum(f, n, 1, 10) → sum(f, 1, 10, n), as product and integrate (the variable second, a common way); G7 the factorial of a number of 10^8 or more: too large at once (until
  // then 20 s and no word). (The factorial of a decimal, G2, and gcd and lcm with a 0, G9, are the engine's since 2.2.2: R16.) ((2.2.1 stage 4, K7) no text in quotes read or rewritten (QalcCore.lex.hideTexts): until then len("inf") was len("∞"))
  const orderNote = (f) => (f === 'integrate' ? tr('t.read-in-the-order-integrate.cf2caa', 'Read in the order integrate(expression, lower limit, upper limit, variable)', 'integrate(式, 下端, 上端, 変数) の順に読み替えました')
    : f === 'limit' ? tr('t.read-in-the-order-limit.52aaac', 'Read in the order limit(expression, value approached, variable)', 'limit(式, 近づける値, 変数) の順に読み替えました')
      : trf('t.read-in-the-order-expression.2fcd2c', 'Read in the order {0}(expression, lower limit, upper limit, variable)', '{0}(式, 下限, 上限, 変数) の順に読み替えました', f));
  const INFINITE_SUM = () => tr('t.an-infinite-sum-cannot-be.581406', 'An infinite sum cannot be worked out (with a large upper limit you get a close value)', '無限の和は計算できません（上端を大きな数にすると近い値が出ます）');
  function engineForm(e) { const T = Bridge.treeForm(String(e || '')); return T && T.refused ? { expr: String(e), error: formatProblem(String(e), true), notes: [] } : T ? { expr: T.expr, error: T.said.large ? TOO_LARGE() : T.said.infinite && !casOn() ? INFINITE_SUM() : '', notes: T.said.read.map(orderNote).concat(T.said.variable.map((v) => trf('t.is-read-as-the-variable.52a099', '{0} is read as the variable', '{0} を変数として読みました', v))) } : { expr: String(e), error: '', notes: [] }; }
  // (G3) an indefinite integral with an infinite constant from the engine (∫ e^(x²) dx = (+∞) − i√π erf(ix)/2): the constant left out
  // (an antiderivative is up to a constant), erf(i·z) as i·erfi(z), and worked out again: √π/2 × erfi(x) + C
  // ((2.1.0, fix/variable-exact, the owner's decision of 12-13 15:31) an answer with a variable that the engine gave only with decimals in
  // it, "Automatic": its exact form, which "Automatic" does not put in front when it is large (the engine's limit of 5, as qalc's:
  // diff(e^(2x)·sin(9x), x, 2) = 36 × 7.389…^x × cos(9x) − 77 × 7.389…^x × sin(9x); ∫ x³·e^(−x) dx = C − 0.3678…^x × x³ − …), asked
  // again with "Always exact" and put beside it, "exact ≈ decimal", as for Giac's answers with letters. Only for the symbolic functions,
  // with no decimals typed, and not a form with a number of 13 digits or more (as Giac's answers)
  // ((fix/cas-wrong, B-10 A11) opts: the settings the answer was worked out with (a line edited in place keeps its own angle): the exact
  // form is asked again with them, only "approx" changed. Until then with the settings of now: a line of radians edited in degrees had
  // its exact form worked out in degrees (x ≈ −1.976…·x)
  async function exactAgain(r, expr, opts) {
    const e = String(expr || ''), t = String((r && r.result) || ''), o = opts || engineOpts.shown();
    if (!came(r) || !r.approx || (o.approx || S.approx) !== 'auto' || !QalcCore.asks.calls(e, 'diff', 'integrate', 'taylor', 'laplace', 'ilaplace', 'dsolve', 'sum', 'product', 'limit').length || typedDecimal(e)) return r;
    if (/ [=≈] /.test(t) || !/\d\.\d/.test(t) || !/(^|[^\p{L}\p{N}_])'?[a-df-hj-zA-Z]'?(?![\p{L}\p{N}_(])/u.test(t)) return r;
    const ex = await Bridge.send('calc', { expr: e, opts: Object.assign({}, o, { approx: 'exact' }), timeout: 5000, store: false, preview: true, input: true, max_chars: MAX_RESULT, tail_chars: TAIL_RESULT });
    const k = kindOf(ex), exact = (k.kind === 'value' || k.kind === 'form') && !k.approx ? k.first : '';
    if (!exact || exact === t || /\d\.\d|\d{13,}/.test(exact) || casUnsolved(ex, e)) return r;
    r.result = exact + ' ≈ ' + t;
    if (ex.input) r.input = ex.input;
    return r;
  }
  async function fixIntegral(r, expr, opts) {
    r = await exactAgain(r, expr, opts); // ((fix/variable-exact) here: every answer of the engine comes through here, after plainerForms)
    const I = r && r.ok && r.result ? QalcCore.asks.integral(String(expr || ''), true) : null;
    if (!I) return r;
    // an indefinite integral: its exact form only (≈ −(0.367 879 441 171 442)^x + C for −1/e^x + C says nothing more)
    const forms = String(r.result).split(/ ≈ /); // reply-ok: the forms of an integral with the constant ∞, written again
    if (forms.length > 1 && /\+\s*C$/.test(forms[0].trim())) { r.result = forms[0].trim(); r.approx = false; }
    if (!/∞|erf\(\s*i/.test(String(r.result) + (r.input || ''))) return r; // reply-ok: as above
    // the exact form as shown (the text to insert has −0.5i for −i/2, and would be worked out again as a decimal)
    let e = r.approx ? String(r.input || '').trim() : firstForm(String(r.result));
    if (!e) {
      // the preview and = do not ask for the text to insert: asked here (only for these integrals)
      const r1 = await Bridge.ask('calc', { expr, opts: opts || engineOpts.shown(), timeout: 3000, input: true });
      e = String((r1 && r1.ok && r1.input) || '').trim();
    }
    if (!/∞/.test(e) && !/erf\(\s*i/.test(e)) return r;
    if (/∞/.test(e) && I.definite) return r;
    const withC = /\+\s*C\s*$/.test(e);
    e = e.replace(/\s*\+\s*C\s*$/, '');
    e = e.replace(/^\(\s*[+−-]?∞\s*\)\s*([+−-])\s*/, (m, sg) => (sg === '+' ? '' : '−')).replace(/\s*[+−-]\s*\(\s*[+−-]?∞\s*\)\s*$/, '');
    if (/∞/.test(e) || !e) return r;
    e = e.replace(/erf\(\s*i\s*(?:×\s*)?('[^']+'|[\p{L}_][\p{L}\p{N}_]*|\([^()]*\))\s*\)/gu, '(i × erfi($1))');
    const r2 = await Bridge.ask('calc', { expr: e, opts: opts || engineOpts.shown(), timeout: 3000, input: true }); // ((A11) the line's settings
    const k2 = kindOf(r2);
    if ((k2.kind !== 'value' && k2.kind !== 'form') || k2.text.includes('∞')) return r;
    const plus = withC || r.result.includes('∞') ? ' + C' : ''; // reply-ok: the constant is written again
    // the exact form only, as above
    r.result = (r2.approx ? k2.text : k2.text.split(' ≈ ')[0]) + plus;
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
    'kg1 m-3': tr('t.density.bbbf26 (matter)', 'density', '密度'), 'm3 s-1': tr('t.flow-rate.602391', 'flow rate', '流量'), 'kg1 m2 s-1': tr('t.angular-momentum.8a7796', 'angular momentum', '角運動量'),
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
    return trf('t.units-that-do-not-match-are.b09dbb', 'Units that do not match were added together ({0} and {1}): the answer is not one quantity',
      '単位の合わない量の足し算です（{0} と {1}）。答えは 1 つの量になりません', dimText(mm.a), dimText(mm.b));
  }
  // ((2.3.1, S-15, S-24; gate 3 of handoff/plan/no-silent-reading.md, D-189) GATE 3: every answer of the engine (Bridge.send) comes through here, and is not taken at its word: is it the quantity that
  // "to" asked for? 70 kg to N was 70 N·m/Sv, 5 m to kg 5 m and 5 mg/dL to mmol/L 0.05 g/L, without a word. The unit asked for is asked of the engine by itself (1 N to N), so that every
  // unit it knows is known here, with no table: its dimension, and its units as an answer has them, for those that have no dimension in the engine (money, data, lm, rad)
  const targets = new Map(), byItself = new Set(); // cache-ok: state (what a unit of the engine measures never changes; not kept while there are names of the user's)
  // the units of an answer, each with its power: km/h → h-1 km1; (a sum, a list: those of all its values)
  /** @param {string} t @returns {string} */
  function unitsNamed(t) {
    const out = new Set();
    (/** @param {any} n @param {number} k */ function walk(n, k) {
      if (n.k === 'name') { if ((n.as === 'word' || n.as === 'own') && !'xyz'.includes(n.name)) /* (own: B of 3 B is the byte in an answer, whatever B is to the user) */ out.add((n.name.length > 3 && n.name.endsWith('s') ? n.name.slice(0, -1) : n.name) + k); }
      else if (n.k === 'prod') n.x.forEach((f) => walk(f.v, f.op === '/' ? -k : k));
      else if (n.k === 'pow') { const e = n.exp.k === 'group' ? n.exp.x : n.exp; walk(n.base, k * (e.k === 'num' ? Number(e.text) : e.k === 'neg' && e.x.k === 'num' ? -Number(e.x.text) : 1)); } // num-ok: count
      else if (n.k === 'call') out.add(n.name + '(' + unitsNamed(n.args.map((x) => t.slice(x.a, x.b)).join(' ')) + ')'); // (√(sr) is no sr)
      else if (n.k !== 'refused' && n.k !== 'other') QalcCore.tree.parts(n).forEach((x) => walk(x, k));
    })(QalcCore.tree.parse(t), 1);
    return Array.from(out).sort().join(' ');
  }
  const OF_UNITS = { approx: 'auto' }; // (what a unit measures is asked with decimals allowed, whatever is set: with "Always exact" the engine tells no dimension of one with π in it, and 3 pc to km, 60 rpm to Hz were refused)
  async function targetOf(to) {
    if (to[0] === '+' || targets.has(to)) return to[0] === '+' ? targetOf(to.slice(1)) : targets.get(to); // (180 cm to +ft: in feet and inches, EN-1)
    // (a constant, to Z_0, to c: 1 Z_0 to Z_0 is told as Z_0, which has no units; by itself it is 376.7 Ω)
    const it = QalcCore.tree.parse(to), fixed = it.k === 'name' && it.as !== 'own' && QalcCore.meaning.meaningOf(it.name).is === 'value';
    // (km/L with a variable L: after to it is the litre, but 1 km/L has the variable in it. So it is asked in the engine's own words, where the variable has another name, L__v. One made in an older version may
    // not have: then the same unit with a prefix, daL, is no name of the user's; and where there is none that is read, mi, ft, no unit comes back, and what is given is stopped)
    const u0 = QalcCore.vars.standsApart(to) ? null : ((u) => (u !== null && u !== to && engineForm(normalizeExpr('1 ' + u)).error ? null : u))(QalcCore.vars.notMine(to)), inEngine = u0 === null, self = inEngine ? Bridge.asSent('1*(' + to + ') to ' + to) : (/^\d/.test(u0) ? '' : '1 ') + u0 + (fixed ? '' : ' to ' + u0), f = inEngine ? { expr: self } : engineForm(normalizeExpr(self));
    if (f.error) return null;
    byItself.add(f.expr);
    const u = await casAsks.calc(f.expr, OF_UNITS);
    if (!u || !u.ok) return null; // (no answer: asked again the next time)
    // (an unknown is no unit: dry is dr · y)
    const letter = (x) => (x.k === 'name' ? x.as === 'word' && 'xyz'.includes(x.name) : x.k !== 'refused' && x.k !== 'other' && QalcCore.tree.parts(x).some(letter));
    const v = { free: letter(it), dim: (u.units && u.units.dim) || '', named: fixed ? to + '1' : u0 === to || inEngine ? unitsNamed(lastForm(u.result)) : unitsNamed('1 ' + to) };
    // (lm/sr is the candela, and as it stands has no dimension that the engine tells: without "to" it is worked out. 100 lm/sr to cd and 5 cd to lm/sr were refused)
    if (!v.dim && /(?:^| )[kmµμ]?l[mx]-?\d .*sr|sr-?\d .*l[mx]/.test(v.named)) { const w = engineForm(inEngine ? Bridge.asSent('1*(' + to + ')') : normalizeExpr((/^\d/.test(u0) ? '' : '1 ') + u0)), c = w.error ? null : await casAsks.calc(w.expr, OF_UNITS); v.dim = (c && c.ok && c.units && c.units.dim) || ''; }
    if (!definedVars.size) targets.set(to, v); // await-ok: the same for every asking
    return v;
  }
  // a dimension with the powers of each base unit added up: kg1 m1 s-2
  const dimSum = (d) => { const p = {}; for (const x of d.split(' ')) { const m = /^([a-zA-Z]+)(-?\d+)$/.exec(x); if (m) p[m[1]] = (p[m[1]] || 0) + parseInt(m[2], 10); } return JSON.stringify(Object.keys(p).sort().filter((k) => p[k]).map((k) => k + p[k])); }; // num-ok: count
  const powersOf = (d, k) => d.split(' ').map((p) => (k > 0 ? p : p.replace(/^([^\d-]+)(-?)(?=\d+$)/, (_, u, m) => u + (m ? '' : '-')))).sort().join(' ');
  // the units of what is converted, asked of the engine by themselves (100 Ω: Ω); null: a variable, a function, ± … stands in it, and it is not known
  async function sourceOf(x) {
    const by = new Map(); // cache-ok: the units of this one
    let mine = false; // (a name of the user's in it: 5 m with m := 4 is 20, and no length; or a constant, whose units the engine tells: G · kg²/m² is a force)
    const walk = (n, k) => { // is it numbers and units alone?
      if (n.k === 'num') return true;
      if (n.k === 'name') { if (n.as !== 'own' && (n.as !== 'word' || 'xyz'.includes(n.name))) return false; if (n.as === 'own' || QalcCore.meaning.meaningOf(n.name).is !== 'unit') mine = true; by.set(n.name, (by.get(n.name) || 0) + k); return true; }
      if (n.k === 'neg' || n.k === 'group') return walk(n.x, k);
      if (n.k === 'prod') return !n.x.some((f, i) => i && f.op !== '/' && f.v.k === 'num') && n.x.every((f) => walk(f.v, f.op === '/' ? -k : k)); // (5 ft 3 in is a sum)
      return n.k === 'pow' && n.exp.k === 'num' && /^\d$/.test(n.exp.text) && walk(n.base, k * parseInt(n.exp.text, 10)); // num-ok: count
    };
    if (!walk(x, 1)) return null;
    if (!by.size) return { dim: '', named: '' };
    const all = Array.from(by.keys(), (u) => u + (by.get(u) === 1 ? '' : '^(' + by.get(u) + ')')).map((t) => t.replace(/^(.*[23])\^/, '($1)^')).join('*');
    if (!mine) return targetOf(all);
    const f = engineForm(normalizeExpr(all)), u = f.error ? null : await casAsks.calc(f.expr, OF_UNITS);
    return u && u.ok ? { dim: (u.units && u.units.dim) || '', named: unitsNamed(lastForm(u.result)) } : null;
  }
  // One dimension, but another quantity (ChatGPT's review of 12-26): Hz and Bq are both 1/s, Gy and Sv both J/kg, and none is the other; nor is the reactive power (var) W or VA. Told by the unit that
  // was written: 1/s and J/kg by themselves are of either
  const KINDS = /(?:^| )(?:da|[a-zA-Zµμ])?(?:(Hz)|(Bq|Ci|Rd)|(Gy|rad_radioactivity|RadRadioactivity)|(Sv|rem)|(VAr))-?\d/, KIND_NAME = () => ['', '', tr('t.radioactivity.363e07', 'radioactivity', '放射能'), tr('t.absorbed-dose.136e5e', 'absorbed dose', '吸収線量'), tr('t.equivalent-dose.eb3880', 'equivalent dose', '線量当量'), tr('t.reactive-power.aaab1f', 'reactive power', '無効電力')];
  const oneOfKinds = (named, typed) => { const m = KINDS.exec(named) || (/(?<![A-Za-z])[kMGTmµμ]?VAr(?![A-Za-z])/.test(typed) ? ['', '', '', '', '', 'VAr'] : null); return m ? Array.from(m).findIndex((x, i) => i > 0 && !!x) : 0; };
  const otherKind = (a, b, law) => (a !== b && (/^(?:12|21|34|43)$/.test('' + a + b) || a === 5 || b === 5)) || (/Hz/.test(law) && (a === 2 || b === 2));
  // … and those that are often meant for each other, the number the same: a torque in N·m for work in J, VA for W. Given, and said
  const TORQUE = /(?:^| )(?:[kMGmcdµμ]?N|[kM]?lbf|kgf|gf|ozf|dyn|pdl)1(?: |$)/, APPARENT = /(?<![A-Za-z])[kMGTmµμ]?VA(?![A-Za-z])/; Bridge.rowNamed = (x) => { const m = /^(?:ans([2-5]?)|#(\d+))$/.exec(x), byNo = (n) => history.find((h) => h && h.n === n); return !m ? null : m[2] ? byNo(Number(m[2])) : m[1] ? byNo(ansNos[Number(m[1]) - 1]) : history[ansNowIndex()]; }; // num-ok: index (the line that ans, ans2 or #12 is)
  const nearKind = (dim, had, unit, from, to) => (dimSum(dim) === dimSum('kg1 m2 s-2') && TORQUE.test(from) !== TORQUE.test(to) ? trf('t.was-taken-as-work-energy-a.d0397d', '{0} was taken as work (energy): a torque has the same unit but is a different quantity', '{0} は仕事（エネルギー）として換算しました。トルクは、単位が同じでも別の量です', had)
    : dimSum(dim) === dimSum('kg1 m2 s-3') && APPARENT.test(had) !== APPARENT.test(unit) ? tr('t.worked-out-for-a-power.87b0fe', 'Worked out for a power factor of 1: VA is apparent power, W is real power', '力率 1 として換算しました。VA は皮相電力、W は有効電力です') : '');
  // Three ways out (SOUDAN-231.md, 4): the quantity asked for: as it is. Another one by a known relation (one over it: Ω to S, mpg to L/100km; E = hν and E = kT: J to Hz, J to K): with what was done
  // said, and marked (r.notThat: no tool takes it for a number of the unit). Any other: no answer, both quantities named, and what the engine had kept of it as ans is taken back (store)
  Bridge.quantityGate = async (r, typed, expr, store, opts) => {
    if (r && r.ok && QalcCore.answerunit && typeof r.result === 'string' && !expr.includes(' to ') && !(opts && (opts.ungated || (opts.units && opts.units !== 'optimal')))) { // ((2.3.2, RU-1, US-1) 10 USD/h, 6 L/100 km × 1.2, 30 cm × 20 cm × 10 cm, 5 kcal × 3: in the unit as it was typed, asked once more; it came in ¥/s, μm², mm³, cal_th)
      const P = QalcCore.tree.parse, T = P(QalcCore.asks.definedAs(typed) || typed), last = (h) => (h ? QalcCore.answer.lastForm(String(h.result)) : ''), row = Bridge.rowNamed, body = (f) => String((f && (f.expr || f)) || '').replace(/\\(?=[xyz])/g, ''), named = (x) => (x.endsWith('()') ? body(tempFuncs.get(x.slice(0, -2)) || definedVars.bodies.get(x.slice(0, -2))) : definedVars.values.get(x)), of = (x) => { const t = /^(?:ans|#)/.test(x) ? last(row(x)) : named(x); return t ? P(String(t)) : null; }, /* (as it is kept: 5 $/h is shown in ¥/h, and ans × 3 h is $15) */ kept = (x) => { const h = row(x), t = h && h.input && String(h.input).length < 300 ? P(String(h.input)) : null; return t && t.k !== 'refused' && t.k !== 'other' ? t : of(x); }, U = QalcCore.answerunit, money = U.typedMoney(T, last(r), kept); if (r.approx && U.byRate(T, last(r), kept)) r.rated = true; if (money) return Object.assign(r, { again: Bridge.asSent(expr + ' to ' + money), read: r.parsed, money: true }); /* ($20 × 8: $160, and ≈ ¥25101.07 beside it, D-226) */ const u = U.answerUnit(T, P(last(r)), of, QC.give.mine()); return u ? Object.assign(r, { again: Bridge.asSent(expr + ' to ' + u), read: r.parsed }) : r; } // num-ok: index
    if (!r || !r.ok || typeof r.result !== 'string' || byItself.has(expr) || !expr.includes(' to ') || (opts && opts.ungated)) return r; // (ungated: the answer that this gate itself asks for; it came back without its radian, W for W·rad)
    let n = QalcCore.tree.parse(typed);
    while (n.k === 'define' || n.k === 'where') n = n.x; // (a := 70 kg to N; x to N where x = 70 kg)
    if (n.k !== 'to') return r;
    const form = QalcCore.tree.parse(n.to);
    if (form.k === 'call' && form.name !== 'sqrt') return r; // (to base 16: a form of the answer)
    const want0 = await targetOf(n.to), of0 = want0 && await sourceOf(n.x);
    if (!want0) return r;
    // (the units as they are named in the answer: with another base, 0b101 MB/s, or another way to write numbers, asked once more as it is written without the settings. F7-3: exact forms and polar
    // ones too, whose units the engine does not tell: sqrt(2) m to cm with "Always exact" and (1+2i) m to cm with cos and sin were refused)
    const plain = opts && ((opts.base && opts.base !== 10) || opts.approx === 'exact' || (opts.complex && opts.complex !== 'rect')) ? await casAsks.calc(expr, { approx: 'auto', complex: 'rect', ungated: true }) : r, written = lastForm(String((plain && plain.ok && plain.result) || '')), text = unitsNamed(written);
    const got = (r.units && r.units.dim) || (plain && plain.units && plain.units.dim) || '';
    // (rpm is 1/s for the engine, and rad/s and °/s have no dimension there: a speed of rotation too, but beside Hz, which counts the turns, S-14; 3000 rpm to rad/s was refused, U-20)
    const spin = (v, by) => (v && /^[kM]?rpm1$/.test(v.named) && by && by.named && (by.dim === '' || (by.dim === 's-1' && !/Hz1|rpm1/.test(by.named))) ? Object.assign({}, v, { dim: '' }) : v);
    const want = spin(want0, of0), of = spin(of0, want0), from = of ? of.dim : got;
    // (what is converted, where it can be told by itself: numbers and units; and what came. 100 Ω to S comes in S, whatever it was made of)
    const is = (d) => powersOf(d, 1) === powersOf(want.dim, 1);
    const named = of ? of.named : text, came = text, same = got && want.dim ? is(got) : came === want.named || !!(want.dim && of && of.dim && is(of.dim) && !/(?:^| )(?:rad|sr)-?\d/.test(came)), money = !!of && !of.dim && !of.named && /^(?:[A-Z]{3}|[¥$€£₩₹])1$/.test(want.named), /* (100 USD to EUR with USD := 3 is 300, and no money) */ equal = same && (!of || is(of.dim)) && !money, unit = toDisplay(n.to), had = toDisplay(typed.slice(n.x.a, n.x.b).trim());
    // (one over it, and the engine converts that; not a time and a frequency. The answer is in the unit then: its own dimension is the one of the unit)
    const over = same && !equal && from && want.dim && powersOf(want.dim, -1) === powersOf(from, 1) && !/^s-?1$/.test(from);
    const whatIs = (dim, units) => (dim && (quantityName(dim) || dimText(dim))) || units.replace(/(?<![-\d])1(?= |$)/g, '').replace(/ /g, '·') || dimText('');
    // (energy into a frequency or a temperature, 3 thm to Bq: the answer is in Bq, and so is the dimension it tells; the engine puts its constant J_to_Hz into what it has read, r.parsed: QCalc実装3)
    const by = same && /\b\w+_to_(\w+)\b/.exec(String(r.parsed || ''));
    const law = by ? by[0].replace(/^.*?([A-Za-z]+)_to_([A-Za-z]+)$/, '$1 $2').split(' ').filter((u) => u !== 'J').sort().join(' ') : '';
    const how = over ? tr('t.one-over-it.31acd1', 'reciprocal', '逆数') : by ? ({ K: 'E = kT', Hz: 'E = hν', 'Hz K': 'hν = kT', kg: 'E = mc²', m: 'E = hc/λ' })[law] || by[0] : '';
    const kFrom = oneOfKinds(named, had), kTo = oneOfKinds(want.named, unit);
    // (the radian is 1: 5 N m × 3000 rpm to W comes as 1571 W·rad, 300 rad/s × 0.5 m as 150 m·rad/s, 10 m/s / (0.5 m) to rad/s as 20 s⁻¹. The answer has it written, and is given as before 2.3.1; not in a unit that is of one quantity alone, KINDS: in Hz 1 is a turn, and 60 rpm is no 6.28 Bq; nor from one, 50 Hz is not 50 rad/s, but 2π × 50 Hz is 314)
    const noAngle = (t) => t.split(' ').filter((p) => p && !/^(?:rad|sr)-?\d+$/.test(p)).join(' '), flat = !by && came !== want.named && /(?:^| )(?:rad|sr)-?\d/.test(came + ' ' + want.named) && !(/(?:^| )sr-?\d/.test(came + ' ' + want.named) && !/rad|rpm/.test(named)) /* (rad² is shown as sr; a luminance is no illuminance) */ && noAngle(came) !== '' && noAngle(came) === noAngle(want.named) && !kTo && (!kFrom || (kFrom === 1 && /π|pi(?![a-z])|rad/.test(had)));
    // (a price or a pay into a money by its name alone, PU-1: 3 $/h to € comes as 2.64 €/h, the same quantity with that money in it, as until 2.3.0. The engine tells no dimension of money: by the units
    // named, that money once, beside others that are none)
    const MONEY = /^(?:[A-Z]{3}|\p{Sc})-?\d+$/u, price = !want.dim && !got && /^(?:[A-Z]{3}|\p{Sc})1$/u.test(want.named) && came !== want.named && came.split(' ').filter((u) => MONEY.test(u)).join() === want.named;
    const kind = (k, dim, units) => KIND_NAME()[k] || whatIs(dim, units);
    const passed = QalcCore.gate.gate('quantity', r, () => ((equal || over || by || flat || price) && !want.free && !(same && otherKind(kFrom, kTo, law)) ? null : { what: unit, first: kind(kTo, want.dim, want.named), second: kind(kFrom, from || (of0 ? of0.dim : ''), named) }));
    if (QalcCore.gate.isStop(passed)) {
      if (store) ansAgain(r);
      const T = passed, fall = from && want.dim && dimSum(from + ' m1 s-2') === dimSum(want.dim); // (kg to N, kg/cm² to MPa)
      return { ok: false, gate: T.gate, messages: [], error: trf('t.is-a-unit-of-another.e8d37a', '{0} is a unit of another quantity ({1}); this is: {2}', '{0} は別の量（{1}）の単位です。これは：{2}', T.what, T.first, T.second).replace(/ ?[（(]([^()（）]*)[)）]/, (all, q) => (q === T.what ? '' : all)) + (fall ? '\n' + trf('t.its-weight-on-earth.8e7812', 'Its weight on Earth: {0}', '地球での重さなら：{0}', had + ' × ' + decSign('9.80665') + ' m/s² to ' + unit) : '') };
    }
    // (… and asked once more without it: 1571 W, 150 m/s, 20 rad/s. The answer is one to go on with, + 1 W too)
    const cut = expr.indexOf(' to '), one = QalcCore.tree.parse(typed).k === 'to' && cut === expr.lastIndexOf(' to ');
    const k = !one || over ? 0 : QalcCore.measures.radiansOver(came, want.named, flat && !equal, unit, written);
    if (k && !expr.includes(')*(rad^(')) return Object.assign(passed, { again: Bridge.asSent('(' + expr.slice(0, cut) + ')*(rad^(' + -k + '))' + expr.slice(cut)) });
    const near = equal ? nearKind(want.dim, had, unit, named, want.named) : '';
    if (near) passed.messages = [{ type: 'warning', text: near }].concat(passed.messages || []);
    if (price && !equal) passed.notThat = true; // (€/h, and no € for a place that needs a number)
    if (!how) return passed;
    passed.notThat = true; // (for a place that needs a number)
    passed.messages = [{ type: 'warning', text: trf('t.was-turned-into-a-unit-of.8fe573', '{0} was turned into {1}, a unit of another quantity ({2})', '{0} を、別の量の単位 {1} に変えました（{2}）', had, unit, how) }].concat(passed.messages || []);
    return passed;
  };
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
    if ((same && !q) || (/^m-?2$/.test(String(units.dim)) && res.includes('/'))) return; // ((2.3.2, SC-3) 7.2 L / (100 km), 12.5 km/L: "area · SI: 0.000 000 072 m²" says nothing of a consumption)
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
    unitEl.inert = false; showPreviewIn(r);
    progRefresh(r); // ((1.22.0, 6) the band of the programmer's page)
    liveRes = kindOf(r).kind !== 'absent' && r.ok && previewEl.childNodes.length && !msgEl.classList.contains('error') ? r : null; if (liveRes) liveRes.of = exprEl.value; // (the expression it belongs to: exprChanged, openWhole)
    if (histEdit) syncLiveRow();
  }
  // (1.16.2, R1, the review of 11-24 21:43) the result under the field as dark as the answers of the history (it was the
  // lightest text of the screen); gray only for what is not a result ("…", Calculating…, a hint): .dim
  new MutationObserver(() => { previewEl.classList.toggle('dim', !!previewEl.textContent.trim() && !/^\s*(?:[^\s\d=≈]\S* )?[=≈]/.test(previewEl.textContent)); })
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
    // ((2.3.1, D-195) the key sin puts sin() with the caret inside: nothing is wrong yet, "=" says what is missing; and gcd(12): how many values it takes, as a note, not in red)
    if (err && QalcCore.tree.awaits(asRead(exprEl.value.trim()))) { parsedEl.textContent = ''; previewEl.textContent = ''; return; }
    if (err && isNote(err, 'few')) { parsedEl.textContent = ''; previewEl.textContent = ''; msgEl.textContent = localMessage(err.text); msgEl.className = 'msg note'; return; }
    if (r.deferred) previewEl.textContent = tr('t.press-to-run-it-definitions.b7ca43', 'Press = to run it (definitions are not previewed)', '＝ を押すと実行します（定義など）');
    else if (kindOf(r).kind === 'absent') previewEl.textContent = '…';
    else if (undoneMessage(r.result, r.messages, r.srcExpr, r.asked)) { previewEl.textContent = ''; msgEl.textContent = undoneMessage(r.result, r.messages, r.srcExpr, r.asked); msgEl.className = 'msg error' + (zeroPowIn(r) ? ' has-sym' : ''); }
    else if (err) { previewEl.textContent = ''; msgEl.textContent = localMessage(err.text); msgEl.className = 'msg error'; }
    else {
      QC.seen.show(QC.seen.reply(exprEl.value, r), QC.seen.own(asRead(exprEl.value), resultText(r)), r.messages);
      fitMatrices(previewEl);
      showUnitLine(r.units, r.result, { expr: exprEl.value, result: r.result, base: 10, approx: r.approx, units: r.units }); // (1.18.0, ④)
      const typing = isOpen(exprEl.value);
      previewEl.classList.toggle('pending', typing);
      const ign = typing ? '' : ignoredNote(r.messages, r.parsed);
      const warns = (r.messages || []).filter((m) => m.type === 'warning' && !isMisplaced(m)).slice(0, 2), warn = warns[0];
      const notes = warns.map((m) => localMessage(m.text));
      if (ign) { msgEl.append(el('div', { class: 'ignored', role: 'note', text: '⚠ ' + ign })); msgEl.className = 'msg has-ign'; }
      if (r.truncated) notes.push(localMessage(cutMessage(r)));
      if (notes.length) { msgEl.append(notes.join(' ')); if (!warn && !ign) msgEl.className = 'msg note'; }
      const inch = inNote(exprEl.value);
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
    // ((2.3.1, D-181) two amounts that measure the same are converted already; here are those that are not known to: 5 kg in cm is offered no conversion that cannot be)
    const n = QalcCore.tree.parse(s), to = QalcCore.tree.parse(m[1] + ' to ' + m[2].trim()), l = to.k === 'to' ? QalcCore.measures.measureOf(to.x) : null, by = QalcCore.tree.parse(m[2].trim()), r = by.k === 'refused' || by.k === 'other' ? null : QalcCore.measures.measureOf(by);
    if (n.k === 'to' || (l !== null && r !== null)) return null;
    return m[1] + ' to ' + m[2].trim();
  }
  // ((2.2.0, D-054 S1, D-058) how the symbols were read, small under the answer: small Greek letters as letters, ¬ as not or as the NOT of
  // the bits (approved 12-19 22:1x), a division before a space and brackets (from the left), lb( as the logarithm to base 2. Each rule
  // once; the part it is about in the text. (log without a base and 6÷2(1+2) are said by the engine's messages, 0⁰ by undoneMessage)
  // ((2.2.0) an answer left as 0⁰: its reason is whole (3 lines in German), not cut at 2 lines as the other messages: .has-sym)
  function zeroPowIn(r) { return QalcCore.symbols.hasZeroPow(lastForm(String((r && r.result) || ''))); }
  // ((QRF-47 of ChatGPT's review) read as the calculation reads it: in the engine's form (normalizeExpr(…, true): the decimal comma as ".",
  // ";" as ","), so that β(1,5) with the decimal comma is one argument, 1.5, as worked out (it was said as beta(1;5)); shown as typed (toDisplay))
  function symbolNote(expr) {
    return QalcCore.asks.readings(normalizeExpr(expr, true)).filter((r) => r.kind !== 'in-to').map((r) => {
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
      if (r.kind === 'word') return localMessage('"' + r.part + '" is a built-in name and cannot be used'); // (NG-357: as the engine says it of pi)
      if (/^(?:ncr|power-of-ten|minus-ten|unopened)$/.test(r.kind)) return trf('t.worked-out-as.f40234', '{0}: worked out as {1}', '{0} は {1} として計算しました', p, toDisplay(r.name));
      if (r.kind === 'spaced-div') return trf('t.from-the-left-a-b-c-because.ef4352', '{0}: from the left, (a÷b) × c, because of the space after the division', '{0}：割り算のあとの空白で、左から (a÷b) × c と計算しました', p);
      return trf('t.is-the-logarithm-to-base-2.0cc13b', '{0} is the logarithm to base 2 (lb after a number is the pound: 5 lb)', '{0} は 2 を底とする対数です（数のあとの lb はポンド：5 lb）', p);
    }).join(' ');
  }
  // ((2.3.1, D-181) what "in" (a, en, zu …) was read as, while typing and after =: "to" between two amounts of the same kind, or the inch)
  function inNote(expr) {
    const r = expr.includes(' ') ? QalcCore.asks.readings(normalizeExpr(expr, true)).find((x) => x.kind === 'in-to') : null;
    return r ? el('span', { class: 'inch-note', text: trf('t.worked-out-as.f40234', '{0}: worked out as {1}', '{0} は {1} として計算しました', toDisplay(r.part), toDisplay(r.name)) }) : inchNote(expr);
  }
  function inchNote(expr) {
    const fix = inchHint(expr);
    if (!fix) return null;
    const shown = toDisplay(fix);
    return el('span', { class: 'inch-note' }, el('span', { text: tr('t.in-was-worked-out-as-the.99056b', '“in” was worked out as the inch. To convert: ', 'in はインチとして計算しました。換算なら：') }),
      tapButton({ class: 'chip inch-fix', type: 'button', text: shown, 'aria-label': trf('t.put-into-the-field.341099', 'Put {0} into the field', '{0} を入力欄に入れる', shown) }, () => {
        const put = () => { if (histEdit) endHistEdit(true); if (kept) releaseKept('clear'); setExpr(fix); focusExpr(); };
        QC.turn.put(put, shown);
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
  let committing = false, stopping = false, busyTimer = null, commitWaiting = false; const STARTING = () => tr('t.starting-the-calculation.6f307d', 'Starting the calculation engine… the result follows', '計算エンジンを準備中です。準備ができたら計算します');
  // ((2.2.1, NG-736) an = being worked out is waited for before the engine is given the ans of the history (an edit taken back, a file read): the engine keeps the
  // answer of that = as ans, and an ans sent after it, that of the line before, took its place
  // (what = asks the engine: K2, engineCommit; keep: the answer is its ans)
  Bridge.eqCalc = (expr, opts, limit, keep) => Bridge.commit('calc', { expr, opts, timeout: (limit || timeLimit()) * 1000, max_chars: MAX_RESULT, tail_chars: TAIL_RESULT }, keep);
  Bridge.eqDone = async () => { while (committing) await new Promise((r) => setTimeout(r, 15)); };
  // ((2.1.0, fix/preview-after-eq) the number of = pressed: a preview asked before the last = is not shown when its answer comes after
  // that = was worked out. Until then an = that was decided at once (in degrees, laplace(…): "Giac works in radians") was followed by
  // the reply of the slower preview, which replaced its message (seen with the engine under qemu; on a phone with an engine slower
  // than the hand)
  const previewGen = QalcCore.async.latest('preview');
  const LATE_PAGE = { busy: () => committing, again: (h) => { if (kept && kept.h === h) keepLine(h, kept.raw, kept.opts); } }; // ((NG-417) see Bridge.late
  // (NG-660: a keyboard's keys pressed while a calculation is worked out wait for it as those of the screen)
  const DOING = { Enter: ['=', () => action('eq')], Backspace: ['⌫', () => action('del')], ArrowLeft: ['◀', () => action('left')], ArrowRight: ['▶', () => action('right')], Home: ['⇤', () => fieldEnd(false)], End: ['⇥', () => fieldEnd(true)], Delete: ['⌦', () => { if (fieldStep()) action('del'); }],
    'Ctrl+A': ['Ctrl+A', () => { if (mlOn()) ML.el.executeCommand('selectAll'); else exprEl.select(); }] }; // ((NG-908) it was done at once, before the keys that waited: 1+2, Ctrl+A, 789 became 1+2789)
  const fieldEnd = (end) => { if (mlOn()) ML.el.executeCommand(end ? 'moveToMathfieldEnd' : 'moveToMathfieldStart'); else { const n = end ? exprEl.value.length : 0; exprEl.setSelectionRange(n, n); } };
  const fieldStep = () => { const at = () => (mlOn() ? ML.el.position : exprEl.selectionStart), was = at(); action('right'); return at() !== was; };
  const later = (e, k) => { e.preventDefault(); e.stopImmediatePropagation(); const d = DOING[k]; if (d) QC.turn.at(d[1], d[0]); else QC.turn.at(() => QC.turn.type(k), k); }; // (in the textbook input as text, as when nothing is waited for: / by insert opened a fraction, and what was typed on stood in its denominator; NG-381)
  const waits = (e) => QC.turn.busy() && tgt() === exprEl && !!e.target.closest && (!!e.target.closest('.entry') || (!!histEdit && e.target === histEdit.cell)); // (the field, or the box of the line being edited)
  document.addEventListener('keydown', (e) => {
    const k = e.key; if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && /^a$/i.test(k) && waits(e)) { later(e, 'Ctrl+A'); return; }
    if (waits(e) && !e.isComposing && e.keyCode !== 229 && !e.ctrlKey && !e.metaKey && !e.altKey && (k.length === 1 || (DOING[k] && !e.shiftKey))) later(e, k);
  }, true);
  const word = { on: false }; // (a word being composed goes in as a whole, by its own way)
  for (const ev of ['compositionstart', 'compositionend']) document.addEventListener(ev, () => { if (ev === 'compositionstart') word.on = true; else setTimeout(() => { word.on = false; }, 0); }, true);
  document.addEventListener('beforeinput', (e) => { // (a phone's keyboard says no key)
    if (e.isComposing || word.on || !waits(e)) return;
    if (e.inputType === 'insertText' && e.data) later(e, e.data); else if (e.inputType === 'deleteContentBackward') later(e, 'Backspace');
  }, true);
  document.addEventListener('paste', (e) => { // (NG-376: until then it went in before the keys that waited, and was lost with the expression of the = being worked out)
    if (!waits(e)) return;
    const t = e.clipboardData ? e.clipboardData.getData('text') : '';
    e.preventDefault(); e.stopImmediatePropagation(); QC.turn.at(() => { if (kept) releaseKept('clear'); pasteText(t); }, t.trim().slice(0, 24));
  }, true);
  // given (1.16.0, the review of 11-24, R5): an expression worked out as a new line without the field being read or changed
  // (the next steps under an answer); until then they were put into the field and what was being typed was lost
  // ((2.1.0, fix/cas-wrong, B-10 M01) an exception while = worked it out (a request that could not be sent; partfrac(., x), which the
  // translation for Giac could not read) left "committing" on, and every = after it said "still working out the calculation before"
  // until the app was started again. Now the busy state and its timers are let go, it is said, and the next = works out as before
  async function commit(given, pasted) { // await-ok(3): one = at a time (committing, and those that wait for the names or, at the start, for the rest of the page: QC.turn): its writes are its own answer; the field is checked by its lane
    const busy = committing;
    // ((NG-660) = while a calculation is worked out comes after it, as the keys pressed meanwhile; keyTurn, 0080)
    if (given === undefined && QC.turn.wait(() => commit(), '=')) return;
    const own = !QC.turn.busy();
    if (own) { QC.turn.start(); if (given === undefined) $('#status').textContent = ''; } // (the same words twice are said twice)
    try { const rest = QC.start.rest(); if (rest) { if (!engineReady) previewEl.textContent = STARTING(); await QC.turn.until(rest); } if (QC.names.now()) { const said = tr('t.calculating.c57377', 'Calculating…', '計算中…'), t = setTimeout(() => { previewEl.textContent = said; }, 400); await QC.names.done(); clearTimeout(t); if (previewEl.textContent === said) previewEl.textContent = ''; } return await commitWork(given, pasted).finally(() => { if (!busy && Bridge.late.job && !Bridge.late.job.follows) Bridge.late.end(); }); } // ((NG-417) no line was made: nothing to add it to
    catch (e) {
      try { console.error('commit', e); } catch (e2) { /* (none) */ }
      if (!committing) throw e;
      committing = false; stopping = false; // await-ok: the busy state of this = let go after its exception
      clearInterval(busyTimer); QC.stop.done();
      previewEl.textContent = '';
      msgEl.textContent = tr('t.could-not-calculate.106414', 'Could not calculate: an internal error occurred; you can go on with the next calculation', '計算できませんでした（内部で問題が起きました。次の計算はできます）');
      msgEl.className = 'msg error';
    } finally { if (own) { const was = given === undefined ? unanswered() : ''; if (given === undefined) sayNote(); QC.turn.end(); if (was && !QC.turn.busy() && exprEl.value.trim()) QC.steps.before(was); } }
  }
  // ((2.3.2, feature/next-39, TB-5) a screen reader was told of an answer only: after = with an error it heard nothing, and how a line was read ("," as
  // the separator of values, sin(30) in radians) was only on the screen. The message under the field goes to it too, after the answer if there is one)
  function sayNote() {
    const st = $('#status'), short = msgEl.querySelector('.or-short'), note = msgEl.textContent.replace(short ? short.textContent : '', '').replace(/\s+/g, ' ').trim(); // ((2.5.0, SC01) without the short mark of old rates, which is for the eyes: it was said, then the whole warning)
    if (!st || !note || committing || $('#toast').textContent === note) return;
    st.textContent = /error/.test(msgEl.className) ? note : st.textContent && !st.textContent.endsWith(note) ? st.textContent + tr('t.x.d3bc9a', ', ', '、') + note : note;
  }
  // ((2.3.0, NG-377) keys wait and the = before them gave no answer (an error, the time is up): its reason went as the first of them went in, before it could be read: shown a while. And a
  // number that was to begin the next calculation is not put behind the expression that failed (1 ÷ 0 = 5 + 1 = gave 1 ÷ 05 + 1 = 1.2): it begins, and that expression can be brought back
  function unanswered() {
    if (!QC.turn.asked() || kept || !exprEl.value.trim() || !/error/.test(msgEl.className)) return '';
    toast(msgEl.textContent, 4000);
    const next = QC.turn.next();
    if (histEdit || rpnKeys || keptGoesOn(next) || /^(?:[=⌫◀▶⇤⇥⌦✎#↶↷]|AC|ENTER)/.test(next)) return '';
    const was = exprEl.value; exprEl.value = ''; exprEl.gen.next(); mlFromField(); return was;
  }
  // ((2.2.1, NG-310) the lines (their numbers) that an expression uses, with the exact text the engine still has to say of them: pressed at once after
  // its =, 2^0.5 was used as its decimal, 1.4142135623731, and the answer had 13 digits. The engine says it right after the reply of that =, before
  // the reply of anything asked later: one short question, and it has come (no time to guess). Nothing is asked when none is waited for
  async function exactCame(ns) {
    if (Array.from(sessionEntries.values()).some((h) => ns.includes(h.n))) await Bridge.send('rates_info');
  }
  async function commitWork(given, pasted) { // await-ok(17): one = at a time (committing): its writes are its own answer; the field is emptied or kept only when its lane did not move // busy-ok: commit lets the mark go after an exception
    let raw = given !== undefined ? String(given).trim() : exprEl.value.trim(); const fg = exprEl.gen.now(); // ((2.2.1, stage 2) the field as = found it: its lane
    // ((1.17.1) = again on a kept line does nothing (the owner's choice); a field changed by other means is a new calculation)
    if (kept && given === undefined) {
      if (raw === kept.raw && !keptStale()) { toast(trf('t.already-in-the-history-as.7eca6e', 'Already in the history as #{0}', '履歴の #{0} に記録してあります', kept.h.n), 1800); return; }
      releaseKept('type');
    }
    // ((1.18.0, 11-30 07:28) "=" that records nothing says why)
    if (committing) { toast(tr('t.still-working-out-the.5df412', 'Still working out the previous calculation: press = again when it is done', '前の計算の途中です。終わってからもう一度 = を押してください'), 2000); return; }
    if (!raw) { if (given === undefined) toast(tr('t.type-an-expression-first.0ffbab', 'Type an expression first', '先に式を入れてください'), 1400); return; } const fn = QalcCore.vars.functionLine(raw), def = fn ? await asRead.meant(fn, raw, given === undefined) : raw; if (!def) return; const asTyped = raw; raw = def; // ((2.5.0) f(x) = x² + 1 defines f, as with :=. (2.6.0) asTyped: what the field holds until the line is done)
    // 1.12.0: "=" while the engine is starting is kept, and the expression in the field then is
    // calculated as soon as the engine is ready (startEngine); until 1.11.0 it only said so
    if (!engineReady && given !== undefined) { toast(tr('t.the-calculation-engine-is.1d94cc', 'The calculation engine is starting', '計算エンジンを準備中です'), 1500); return; }
    // ((2.0.0, the review of 12-06, 4) sets and logic: by the tools of IT, a line of theirs)
    if ((given !== undefined || !histEdit) && !histStore.room()) return; // ((2.2.0, QRF-69, QRF-70) no room or number for a new line: said first
    stopPreview();
    if (given === undefined && !histEdit && itKindOf(raw)) { await itCommit(itKindOf(raw), raw); return; }
    // ((2.2.0, QRF-68) lines pasted into the history (pasted): sets and logic by their tools too, the field left as it is)
    if (pasted && itKindOf(raw)) { await itCommit(itKindOf(raw), raw, true); return; }
    if (!engineReady) { commitWaiting = true; if (!QC.give.failed) previewEl.textContent = STARTING(); return; } // await-ok: the waits above end this call (return); the line kept for when the engine is ready
    const expr = asRead(raw);
    if (!expr) { msgEl.textContent = tr('t.nothing-to-calculate-yet.0db0a8', 'Nothing to calculate yet', 'まだ計算する式がありません'); msgEl.className = 'msg error'; return; }
    // ((2.3.1, D-189) 5 km to, and =: the unit is still to be typed. The preview shows 5 km meanwhile; = kept 5 km as the answer, without a word)
    const fp = formatProblem(raw) || asRead.left(raw) || (normalizeExpr(raw) !== expr ? trf('t.a-value-is-missing-at.df56d7', 'A value is missing at “{0}”', '「{0}」の部分に、数か式が足りません', raw.trim().slice(raw.trim().lastIndexOf(' ') + 1)) : '');
    if (fp) { showPreview(null); msgEl.textContent = fp; msgEl.className = 'msg error' + (QalcCore.symbols.stopSymbol(raw) ? ' has-sym' : ''); return; } // ((2.2.0) a reason of a symbol: whole; (2.3.2, LO-2) the pale answer of what stands before 9 sin( is not left above it)
    if (expr.indexOf('□') >= 0) {
      selectBox(false);
      msgEl.textContent = tr('t.fill-in-the-boxes-first.4b4d66', 'Fill in the boxes □ first', '先に □ の欄を埋めてください');
      msgEl.className = 'msg error';
      return;
    }
    committing = true;
    stopping = false;
    if (given === undefined) hideFromBand(); // (1.16.2, M1)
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
    const limit = timeLimit(), started = QC.stop.begin();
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
    if (!editing) await Bridge.heldDone(); // ((NG-736) the lines below an edit being worked out again: their ans and #n are read after it
    if (!editing && lineRefs(expr).length) await exactCame(lineRefs(expr));
    if (!editing && Bridge.definesAns(expr)) await exactCame(ansNos); // ((2.2.2, NG-439) k := ans keeps the value
    if (!editing && lineRefs(expr).length) await refineRefs(expr, histNo + 1, precAt, clock.now() + Math.min(limit * 1000, 15000), 0);
    const rx = editing ? null : expandHistRefs(expr, histNo + 1, precAt);
    if (rx && rx.error) { committing = false; clearInterval(busyTimer); previewEl.textContent = ''; msgEl.textContent = rx.error; msgEl.className = 'msg error'; return; }
    // ((2.3.0, NG-544; 2.2.2, NG-439) ans in a definition is the answer it is now: put in where every request is sent (ansFixed, 0120))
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
    const refs = rx ? rx.approx.concat(uncs.map((u) => ({ label: QalcCore.width.bare(u.d), p: u.p, low: !!u.p && u.p < precAt }))) : [];
    // ((1.18.0, found by the table of states × operations of 11-30) the settings it is worked out with, as = is pressed: a chip
    // changed while it is worked out does not make them the line's (the base, the angle, the settings of the kept line))
    const optsAt = keptOpts(), baseAt = Number(S.base), angleAt = S.angle; // num-ok: count
    // ((2.1.0, feature/cas-giac) a function only Giac has: Giac at once, not the engine first (it would read the name as units)
    const casK = editing ? null : casKind(rx.expr), casOpts = editing ? null : Object.assign(optsFor(rx.expr), takeNextOpts(raw));
    // ((2.1.0, fix/interval-answer) an answer the engine lost its digits in (settleLoss): worked out again with more digits, within the
    // time limit of this =; the engine's ans set to the value found (it kept the value it lost the digits of), or taken back (ansAgain)
    // when none is found. The line's exact form (its input) comes from the engine's event as before: its exact value
    const t0 = clock.now();
    const again = rx ? ansPutIn(rx.expr, precAt) : null; // (for what is asked after the first answer, which is the engine's ans then)
    const settleEq = async (r1) => {
      if (!lossKind(r1, again, casOpts)) return r1;
      const s1 = await settleLoss(r1, again, casOpts, limit * 1000 - (clock.now() - t0), () => stopping);
      if (s1.lossP && s1.lossAns) await Bridge.send('set_ans', { expr: s1.lossAns, precision: s1.lossP, keep: true });
      else if (s1.lossFail) ansAgain(r1);
      return s1;
    };
    // ((fix/qrf-52-78, HV-2) no line for no sure digit (HT-1): the engine's ans taken back; a name not given it (its value first, nameless)
    const engineNow = async () => {
      const hd = rx.expr.indexOf('±') >= 0 ? QalcCore.names.headOf(rx.expr) : null, vd = !!hd && hd.args === null && !hd.body.startsWith('='), body = vd ? hd.body.trimStart() : '';
      const ask = (e, keep) => Bridge.eqCalc(e, casOpts, limit, keep);
      const pre = vd ? settleUnc(await ask(body, false), body, expr, refs) : null; if (pre && pre.lossFail) return pre; // (no name given it)
      const raw0 = await ask(rx.expr, true), u = settleUnc(raw0, rx.expr, expr, refs);
      if (u && u.lossFail) ansAgain(raw0); // (the ans it kept, taken back)
      return settleEq(addNotes(await fixIntegral(plainerForms(u, rx.expr), again, casOpts), rx.notes));
    };
    const soon = { job: null }; // ((NG-417) the exact form still looked for when the line is recorded
    if (casK) Bridge.late.end();
    let r = editing ? Object.assign(await recalcLine(history.indexOf(editing), expr, soon), { editRun: true })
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
    const rP = casK && !stopping ? await casPlainReply(r, again, casOpts, limit * 1000) : r;
    if (casK && !stopping && (casK !== 'fallback' || casUnsolved(rP, rx.expr))) {
      const r0 = r, kept0 = Bridge.wasKept(r0); // ((fix/cas-wrong, H08) the engine kept its answer as ans (as ansAgain)
      const c = await casTry(again, casK, rP, casOpts, limit * 1000, kept0 ? 'replace' : true, stopped);
      if (c && c.r) r = addNotes(c.r, rx.notes);
      else {
        if (casK === 'rule' && !stopping) r = await engineNow();
        if (c && c.fail && (casK === 'rule' ? r && casUnsolved(r, rx.expr) : c.fail === 'differ' || c.fail === 'check' || casK === 'only' || casUnsolved(r, rx.expr)) && casFailText(c)) r = { ok: true, result: '', messages: [{ type: 'error', text: casFailText(c) }], srcExpr: rx.expr };
        else if (!r) { // (a function of Giac alone with something in it that Giac does not take, eigenvalues([2 1; 1 3 km]): named)
          const n = (QalcCore.asks.calls(rx.expr, ...GIAC_ONLY)[0] || {}).name;
          r = { ok: true, result: '', messages: [{ type: 'error', text: n ? trf('t.could-not-calculate-check.6d054c', 'Could not calculate {0}: check what is in the brackets', '「{0}」を計算できませんでした。かっこの中を確認してください', n) : tr('t.could-not-calculate-check.3f897f', 'Could not calculate: check the expression', '計算できませんでした（式を確認してください）') }], srcExpr: rx.expr };
        }
      }
      // (no line: the engine's own answer, kept as ans when it had a value, gives way to the newest line's ans again, as ansAgain)
      if (r0 && r !== r0 && !r.cas) { ansAgain(r0); ansBack = true; }
    } else if (casK === 'fallback' && !stopping && (casApproxOnly(rP, rx.expr) || casAntiOdd(rP, rx.expr))) {
      // ((2.1.0, feature/cas-rules, D-028) the engine had only a decimal (N13: ∫₀¹ x⁷·ln(1 + x) dx ≈ 0.0793…): Giac's exact answer when
      // the two agree, shown "= exact ≈ decimal"; else the engine's answer as before (Giac 8 s at most: it is only the exact form)
      // ((fix/anti-giac) an antiderivative with i or decimals: Giac's, when its check passes (casAntiOdd); ((fix/cas-wrong, H08) the
      // engine kept its own answer as ans already: Giac's takes its place, 'replace')
      const anti = casAntiOdd(rP, rx.expr), ms = Math.min(limit * 1000, 8000), c = anti ? await casTry(again, 'anti', rP, casOpts, ms, 'replace', stopped) : await Bridge.late.soon((stop) => casTry(again, 'exact', rP, casOpts, ms, 'later', stop), again, casOpts, stopped);
      if (!anti && Bridge.late.job && !stopping) soon.job = Bridge.late.job; // await-ok: this ='s own
      if (c && c.r) { if (c.r.setAns && !stopping) await Bridge.send('set_ans', c.r.setAns); r = addNotes(c.r, rx.notes); }
    }
    // ((2.1.0, B-10 M02) stopped while Giac worked it out (the engine's part done, or Giac's answer kept as ans just before the stop):
    // "The calculation was stopped", no line, and ans … ans5 as before this = (ansAgain); until then the answer that came after the stop
    // was recorded, or Giac's message for its stopped work shown)
    if (!editing && casK && stopping && !(r && r.code === 'cancelled')) {
      if (!ansBack) ansAgain(r && r.cas ? r : rEngine);
      r = { ok: false, code: 'cancelled' };
    }
    if (editing) {
      committing = false; clearInterval(busyTimer); QC.stop.done();
      await heldHistEdit(editing, r, raw, expr, fg); // ((2.2.0, QRF-63) it checks that the line and the field are still the ones of this =
      if (soon.job && editing.result === r.result) Bridge.late.follow(editing, soon.job, LATE_PAGE); if (fn && fn.constant && !fn.known && raw !== asTyped && !histEdit && editing.expr === expr) asRead.said(fn);
      return;
    }
    if (came(r)) await withNotes(r, again, casOpts || undefined, raw || true); // (raw: ans is put in in again, and 5 ans is told as it was typed)
    committing = false;
    clearInterval(busyTimer);
    QC.stop.done();
    // (feature/ratings, In-App Review: no error just before)
    const hadCalcErr = REVIEW.calcErr; // ((1.19.0) the card of the themes: not just after an error)
    const got = kindOf(r);
    REVIEW.calcErr = !came(r);
    if (got.kind === 'absent' ? got.why !== 'stopped' && got.why !== 'later' : got.kind === 'novalue' && got.why === 'refused') REVIEW.err = true;
    if (!r.ok) {
      previewEl.textContent = '';
      msgEl.textContent = r.code === 'cancelled' ? tr('t.the-calculation-was-stopped.56d42a', 'The calculation was stopped', '計算を中止しました') : (localMessage(r.error) || tr('t.could-not-calculate.87fa13', 'Could not calculate', '計算できませんでした'));
      msgEl.className = 'msg error';
      return;
    }
    if (got.kind === 'absent' && got.why === 'late') {
      previewEl.textContent = '';
      msgEl.textContent = trf('t.the-calculation-took-longer.547f0e', 'The calculation took longer than the time limit ({0} s) and was stopped. The time limit can be changed in Settings',
        '制限時間（{0} 秒）を過ぎたため計算を中止しました。制限時間は設定で変えられます', limit)
        + (QalcCore.asks.calls(normalizeExpr(raw), 'taylor').length ? ' ' + tr('t.a-taylor-series-of-a-lower.8b59cf', '(A Taylor series of a lower degree is faster)', '（テイラー展開は次数を下げると速くなります）') : '');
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
    if (undoneMessage(r.result, r.messages, rx.expr, r.asked)) { previewEl.textContent = ''; msgEl.textContent = undoneMessage(r.result, r.messages, rx.expr, r.asked); msgEl.className = 'msg error' + (zeroPowIn(r) ? ' has-sym' : ''); ansAgain(r); return; } // (C5, H8, F1, G)
    const entry = {
      expr, result: r.result, approx: r.approx, cmp: r.comparison, base: baseAt, angle: angleAt, // (angle: 1.16.0, R3; 1.18.0: as = was pressed)
      msgs: (r.messages || []).filter((m) => m.type !== 'info').slice(0, 3), t: clock.now()
    };
    if (r.cas) entry.cas = r.cas; // ((2.1.0, feature/cas-giac) "Calculated with Giac" under it; the engine's form of Giac's answer for the line worked out again
    if (r.parsed && (r.messages || []).some(isMisplaced)) entry.ign = String(r.parsed).slice(0, 300); // ((2.0.0, 15) what was worked out
    if (r.units && typeof r.units === 'object' && r.units.base) entry.units = { base: String(r.units.base).slice(0, 400), dim: String(r.units.dim || ''), approx: !!r.units.approx }; // (1.18.0, ④)
    if (unc.length) entry.unc = unc; // ((2.0.0, 0-A-2) the approximate decimals in it, for when it is worked out again)
    entry.read = QalcCore.history.READING; // ((2.3.0, NG-323)
    entry.prec = precAt; // ((2.0.0, 0-B) the digits it was worked out with)
    entry.ansAt = ansNos.slice(); // ((2.1.0, B-10 A02) ans, ans2 … as the engine had them for this =
    if (r.truncated) { // longer than MAX_RESULT: the engine ended it with "…" and sent its end
      entry.cut = true;
      if (typeof r.tail === 'string' && r.tail) entry.tail = r.tail;
      entry.msgs.push({ type: 'warning', text: cutMessage(r) });
    }
    if (r !== rEngine || r.lossP) Bridge.innerAns.refuse(entry); // await-ok: the record of this request's own answer (not the engine's first one: NG-439)
    if (r.keptAs) { earlyInputs.delete(r.id); setInput(entry, r.keptAs, ''); } /* (x := 5 $/h: what x is, not what the engine tells of its definition, 0.2179 ¥/s) */ else if (earlyInputs.has(r.id)) { setInput(entry, ...earlyInputs.get(r.id)); earlyInputs.delete(r.id); } // await-ok: the record of this request's own early input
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
    if (given !== undefined) {
      // (the field as it was: its own preview again)
      if (exprEl.value.trim()) exprChanged(); else previewEl.textContent = '';
    } else if ((exprEl.gen.current(fg) || exprEl.value.trim() === asTyped) && S.keep_eq !== false) { // (the same text: not typed on, as keys wait; NG-660)
      if (raw !== asTyped) asRead.given(raw); keepLine(entry, raw, optsAt); // ((1.17.1) the expression and the answer stay in the field)
      if (keptStale()) {
        // ((1.18.0) a setting changed while it was worked out: the line goes into the history as worked out, the expression stays as
        // a new calculation with the settings now, and = makes it a new line (as when a setting changes after =))
        releaseKept('edit', false);
        toast(trf('t.was-worked-out-with-the.5793c2', '#{0} was worked out with the settings before the change; press = to work it out again', '#{0} は、変更前の設定で計算しました。もう一度 = を押すと、今の設定で計算します', entry.n), 3000);
      } else flashRecorded(entry); // ((1.18.0, the owner's choice of 11-30) "✓ #12 recorded" for a moment: the line is in the history)
    } else if (exprEl.gen.current(fg) || exprEl.value.trim() === asTyped) {
      exprEl.value = '';
      showPreview(null);
      autosize();
      updateSuggest(false);
      updateMathView(); // (1.15.0) the expression in math notation above the field goes with it (it stayed after Enter on a keyboard)
      plotBtnEl.hidden = true;
      pruneTapMarks();
    } else {
      previewEl.textContent = '';
      // something was typed while the calculation ran (a phone's keyboard, a word composed: keys wait for it): it stays, and what stands after the expression of this = is the next one (NG-660)
      const more = given === undefined && exprEl.value.startsWith(asTyped) ? exprEl.value.slice(asTyped.length).trim() : '';
      if (more) exprEl.value = '';
      exprChanged();
      if (more) QC.turn.wait(() => insert(more, 0, keptGoesOn(more)), more, false, true); // (before the keys pressed after it)
    }
    if (given === undefined) QC.steps.begin();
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
    definitionMade(r, expr, rx ? rx.expr : expr, entry); if (fn && fn.constant && !fn.known && raw !== asTyped && given === undefined && (kept ? kept.h === entry : !exprEl.value)) asRead.said(fn);
    QC.start.mark('first');
    Bridge.late.follow(entry, soon.job, LATE_PAGE);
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
  // ((2.3.0, NG-374) mod and to with a space after ans: "to km" as one piece, as a phone's keyboard or the voice gives it, was the word "ansto"; to := 3 is a definition, not ans to …)
  keptGoesOn.from = (text) => (text.toLowerCase() !== text.toUpperCase() ? 'ans ' : 'ans') + text;
  function keptGoesOn(text, isOp) { return !!isOp || !String(text || '').includes(':=') && /^\s*(?:[+\-−×÷*/^·!%²³⁻\uFF0B\uFF0D\uFF0A\uFF0F]|to\b|→|mod\b)/i.test(String(text || '')); }
  // ((1.18.0, the owner's report of 11-30 07:28 and choice of 11-30) the line kept after = is in the history at once but shows in the list
  // only with the next calculation, which looked as if nothing was recorded: its number shows "✓ #12 recorded" for about 1.5 s)
  let flashTimer = null;
  function flashRecorded(h) {
    if (!kept || kept.h !== h) return;
    clearTimeout(flashTimer);
    keptNoEl.textContent = trf('t.recorded.d9d12c', '✓ #{0} recorded', '✓ #{0} 記録', h.n);
    keptNoEl.classList.add('kept-ok');
    keptFit();
    flashTimer = setTimeout(() => { keptNoEl.classList.remove('kept-ok'); if (kept && kept.h === h) { keptNoEl.textContent = '#' + h.n; keptFit(); } }, 1500); // ((2.3.0, NG-846) the room of the words is the expression's again)
  }
  // ((2.2.2, NG-846) the answer kept, cut to its room: always from the answer as it is, not from what the last cut left of it (its digits in a box of their own, smaller letters, or a
  // fraction written as text because the screen was low: it stayed text when the screen was high again)
  QC.give.kept = () => keptShow();
  function keptShow(first) { const h = kept.h;
    if (first || previewEl.matches('.kept-cut, .kept-text, .kept-fit')) {
      let t = QC.seen.line(h);
      if (t.length > KEPT_MAX) t = t.slice(0, KEPT_MAX) + ' …';
      previewEl.style.maxHeight = '';
      QC.seen.show(t, QC.seen.own(h.expr, displayResult(h)), h.msgs);
      fitMatrices(previewEl);
      showUnitLine(h.units, h.result, h); // (1.18.0, ④)
    } else fitMatrices(previewEl);
    keptCut();
  }
  function keepLine(h, raw, opts) {
    if (!h.n) numberLines();
    kept = { h, raw, opts: opts !== undefined ? opts : keptOpts() }; saveDraft(); // (IP-3: the line is done: started again, the field held 1+1 as being typed, and 5 made it 1+15)
    // ((2.2.1, NG-613) nothing is typed in the notation now: with it the field was out of sight (nat-same, x + 1), and after = the answer stood alone, with no expression and no #n)
    entryEl.classList.remove('natural', 'nat-same');
    entryEl.classList.add('kept');
    keptNoEl.textContent = '#' + h.n;
    keptNoEl.hidden = false;
    exprEl.setSelectionRange(exprEl.value.length, exprEl.value.length);
    // ((1.17.1, the owner's request of 11-29 15:48) the answer at most one line high, two where the history has room (a phone of
    // 412 × 915: 356 px), so that the history keeps about its room; a longer one is cut with "…", ⤢ shows it all)
    keptRoom();
    syncTyping();
    msgEl.textContent = ''; msgEl.className = 'msg';
    parsedEl.textContent = '';
    // (the marks of the lines whose answers were tapped into it go, as when the field was emptied after =: the calculation is done)
    if (tapMarks.length) { tapMarks = []; paintTapMarks(); }
    keptShow(true);
    // (made to fit again at its new size: the preview grows into it in .16 s, style.css; ((2.2.1, fix/ui-last-221, UL-01) and at the end of the growth itself, transitionend below)
    setTimeout(() => { if (kept && kept.h === h) keptShow(); }, 220);
    const notes = (h.msgs || []).filter((m) => m && m.type === 'warning' && !isMisplaced(m)).slice(0, 2).map((m) => QC.give.oldRates(m) || lineMessage(m));
    const ign = ignoredNote(h.msgs, h.ign);
    if (ign) { msgEl.append(el('div', { class: 'ignored', role: 'note', text: '⚠ ' + ign })); msgEl.className = 'msg has-ign'; }
    if (notes.length) { notes.forEach((x, i) => msgEl.append(i ? ' ' : '', x)); if (!ign) msgEl.className = 'msg'; }
    const inch = h.expr ? inNote(h.expr) : null;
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
    // ((2.2.2, NG-846) (⤢ takes its room before the letters are fitted: put after them, the letters of the first time were as large as without it, and of the next times smaller)
    wholeBtn.hidden = false;
    exprEl.style.marginRight = (wholeBtn.offsetWidth + 8) + 'px';
    exprEl.style.fontSize = fs + 'px';
    exprEl.style.height = 'auto';
    while (exprEl.scrollWidth > exprEl.clientWidth + 1 && fs > min + 0.05) { fs = Math.max(min, fs * 0.93); exprEl.style.fontSize = fs.toFixed(2) + 'px'; }
    exprEl.style.height = exprEl.scrollHeight + 'px';
    exprEl.style.overflowY = 'hidden';
    const lh = parseFloat(getComputedStyle(exprEl).lineHeight) || fs * 1.25;
    keptNoEl.style.marginTop = Math.max(0, Math.round(2 + (lh - keptNoEl.offsetHeight) / 2)) + 'px';
    QC.give.whole(true);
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
    previewEl.classList.remove('kept-cut', 'kept-more', 'kept-mx', 'kept-fit'); previewEl.style.maxHeight = '';
    if (how === 'clear') { exprEl.value = ''; mlFromField(); showPreview(null); autosize(); updateMathView(); updateSuggest(false); wholeBtn.hidden = true; plotBtnEl.hidden = true; }
    else if (how === 'edit') exprChanged();
    else { previewEl.textContent = ''; msgEl.textContent = ''; msgEl.className = 'msg'; }
    if (how !== 'edit') QC.steps.begin(true); // (a new calculation: ↶ does not go back before the =)
    // ((2.0.0, found with the photos of the manual) once more after the field is set: called above only, the field still held the line
    // kept, and a field emptied here (🕘, a form, a "Try it") kept the row of the next steps away until something was typed)
    syncTyping();
    saveDraft();
  }
  // ((2.2.2, NG-846) by the history as high as it is with one line, not with the lines of before: the number of before would decide its own)
  function keptRoom() { entryEl.style.setProperty('--kept-lines', '1'); if (histEl.clientHeight >= 300) entryEl.style.setProperty('--kept-lines', '2'); }
  onScreen(3, () => { if (kept) { keptRoom(); keptFit(); if (kept.h) keptShow(); } else if (previewEl.textContent) fitMatrices(previewEl); }); // (turned, a split screen: fitted to the new width; UL-01: and at the end of its growth, the next)
  previewEl.addEventListener('transitionend', (e) => { if (kept && e.target === previewEl && e.propertyName === 'font-size' && kept.h) keptShow(); });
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
    previewEl.classList.remove('kept-math', 'kept-text', 'kept-fit');
    if (previewEl.classList.contains('math') || previewEl.classList.contains('kept-mx')) return;
    // ((2.0.0, the review of 12-07 15:52, 13) an answer in math notation (11/12 drawn as a fraction) has the height it needs: the history
    // gives the room, keeping KEPT_HIST px; when that is not enough, the answer is one line of text instead ("= 11/12 ≈ 0.9166…", cut with …)
    if (previewEl.querySelector(':scope > .r-line.math') || (previewEl.classList.contains('two') && previewEl.scrollHeight > previewEl.clientHeight + 2)) { // ((2.3.2, FM-1) or an exact answer in letters with its decimal under it, 25π ≈ 78.539…: the decimal was cut, "= 25π …")
      previewEl.classList.add('kept-math');
      const room = previewEl.clientHeight + histEl.clientHeight - KEPT_HIST;
      if (previewEl.scrollHeight <= room + 1) return;
      previewEl.classList.remove('kept-math', 'two');
      previewEl.textContent = '';
      previewEl.append(el('span', { class: 'r-line nw', text: resultLines(displayResult(kept.h, true)).map((l) => l.trim()).join('  ') }));
      previewEl.classList.add('kept-text');
    }
    const first = previewEl.querySelector('.r-line');
    if (!first) return;
    const n = parseInt(getComputedStyle(entryEl).getPropertyValue('--kept-lines'), 10) || 1;
    const lh = parseFloat(getComputedStyle(first).lineHeight) || 0;
    if (lh) { const em = lh / (parseFloat(getComputedStyle(previewEl).fontSize) || lh); const nr = /** @type {HTMLElement | null} */ (previewEl.querySelector(':scope > .r-near')), under = nr && !previewEl.classList.contains('near1') ? nr.offsetHeight : 0; previewEl.style.maxHeight = 'calc(' + (under ? Math.max(n, Math.min(2, Math.round(first.offsetHeight / lh))) : n) * em + 'em + ' + (1 + under) + 'px)'; previewEl.style.setProperty('--kept-lh', em + 'em'); } // num-ok: draw (UL-01: in em, it grows with the letters: in px, read while they grew, it cut them on a slow phone)
    // (too high, or a line that does not break wider than the screen)
    const over = () => previewEl.scrollHeight > previewEl.clientHeight + 2 || Array.from(previewEl.querySelectorAll(':scope > .r-line')).some((l) => l.scrollWidth > l.clientWidth + 2);
    if (!over() || QC.give.smaller(first, over)) return; // ((2.6.0) ≈ 447,815,029 … of 447,815,029,956.79 with large letters)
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
    // ((2.2.1, NG-612) the "…" stands over the end of the last line in sight: a line that is whole gets out of its way ("= Si(1)" was "= Si(…" with ≈ 0.946… under it)
    const shown = previewEl.classList.contains('kept-more') && Array.from(previewEl.querySelectorAll(':scope > .r-line'))[n - 1];
    if (shown && shown.scrollWidth <= shown.clientWidth + 2) { shown.style.paddingRight = '1.35em'; if (shown.scrollWidth > shown.clientWidth + 2) shown.style.paddingRight = ''; }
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
  const definedVars = Object.assign(new Set(), { funcs: new Set(), bodies: new Map(), values: new Map(), made: new Map(), as: new Map(), near: new Set(), spread: false, lines: /** @type {any} */ (null) }); // the names of the user's variables (funcs: the functions; made: 'variable:k' → what the engine has of it, for the Undo of a new one; lines: which line of the history defined them, 0380) // cache-ok: state (the names the engine has)
  // ((2.2.0, D-054 S2) given to the core once: readSymbols and readings keep these letters without the page passing them (FP-D1: normalizeExpr
  // and symbolNote no longer read definedVars, declared here, from earlier parts in a try/catch)
  Bridge.refused = (t) => formatProblem(t, true); // ((2.2.1, C9) ln^-1(x) in a graph or a tool)
  QalcCore.symbols.useDefined(() => definedVars, (n) => definedVars.funcs.has(n) || tempFuncs.has(n), (n) => tempFuncs.get(n) || definedVars.bodies.get(n) || null, (n) => (!definedVars.values.has(n) ? null : definedVars.near.has(n) ? QalcCore.value.withoutWidth(definedVars.values.get(n)) : definedVars.values.get(n)), (n) => definedVars.as.get(n)); // (as: its name in the engine, NG-844)
  if (window.QMath) QMath.useNames((n) => definedVars.has(n)); // ((2.2.1, MV-A) xy defined by the user is one name, not x · y)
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
  async function refreshDefined() { // await-ok(2): the engine answers in order: the answer of the newest request comes last
    let r = await Bridge.send('user_defs');
    if (!r.ok) r = await Bridge.send('user_defs'); // ((T-24) once more: without the list a name just made is not known)
    if (!r.ok) return;
    const named = () => JSON.stringify([Array.from(definedVars.as), Array.from(definedVars.funcs)]), before = named();
    for (const s of [definedVars, definedVars.funcs, definedVars.bodies, definedVars.values, definedVars.made, definedVars.as, definedVars.near]) s.clear(); // await-ok: the engine answers in order: the answer of the newest request comes last
    for (const v of r.variables || []) { definedVars.add(v.name); definedVars.values.set(v.name, v.value); definedVars.as.set(v.name, v.as || v.name); definedVars.made.set('variable:' + v.name, v); } for (const f of r.functions || []) { definedVars.funcs.add(f.name); definedVars.made.set('function:' + f.name, f); definedVars.bodies.set(f.name, { expr: f.expr }); } // await-ok: the engine answers in order: the answer of the newest request comes last
    defCount = (r.variables || []).length + (r.functions || []).filter((f) => !tempFuncs.has(f.name)).length + tempFuncs.size; // await-ok: the engine answers in order: the answer of the newest request comes last
    nearNames.read(r.variables || []);
    definedVars.spread = Array.from(definedVars.values.values()).concat((r.functions || []).map((f) => f.expr), tempFuncs.entries().map((x) => x[1].expr)).some((t) => /±|uncertainty|interval/.test(String(t))); // await-ok: the engine answers in order: the answer of the newest request comes last
    // (what was written with the names of before is old from here on, not from when they were asked for: c, the speed of light, written between c := 3 and this answer, stayed that)
    if (named() !== before) Bridge.fresh.defsChanged(); // await-ok: the engine answers in order: the answer of the newest request comes last
    definedVars.lines.read(); // await-ok: the engine answers in order: the answer of the newest request comes last
    updateVarsBtn();
  }
  // ((2.3.0, NG-578) the names made of an approximate line, a := #1 of 0.84147 with 5 digits: their ± says only how far the digits are right, which the engine does not keep. Kept with the
  // value they had, so that a name made again another way is not one of them)
  const nearNames = {
    of: Object.assign({}, store.get('qalc.near', {})),
    made(name, near) { if (near) nearNames.of[name] = ''; else if (name in nearNames.of) delete nearNames.of[name]; else return; store.persist('qalc.near', nearNames.of); },
    // (is one of them in what is sent to the engine? Its answer has its digits then, as that of #1)
    used: (e) => definedVars.near.size > 0 && QalcCore.names.usesOne(e, Array.from(definedVars.near, (n) => definedVars.as.get(n) || n)),
    read(list) {
      let changed = false;
      for (const v of list) if (v.name in nearNames.of) {
        if (nearNames.of[v.name] === '') { nearNames.of[v.name] = v.value; changed = true; }
        if (nearNames.of[v.name] === v.value) definedVars.near.add(v.name);
      }
      if (changed) store.persist('qalc.near', nearNames.of);
    }
  };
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
  // ((2.3.1, LB-1) what the engine has just been given as a definition, kept by the page: the expression of a function (f(3) is written out with it when the
  // user's own a, or a sum, is in it) and how near a variable is. The one place, after = and for a line of the history: { name, kind, was }, or null
  function definitionKept(r, expr, sent, h) {
    // (the engine writes save(2, 'k', "Temporary", 'k') for k := 2, save(5 centimeters, 'r', "Temporary", 'r', 1) or
    // save(5, 'x', "Temporary", "", 1) for r = 5 cm and x = 5, and save(x² + 1, "f(x)") for f(x) := x² + 1: the name is
    // always the second argument, in single or double quotes. 1.15.0: until then a third argument was looked for,
    // which the engine does not always write, so from 1.8.0 the message and its Undo were never shown; and the name
    // is read as the second argument, not the last one in quotes, which is the title or the category "Temporary")
    // ((2.3.1, D-184) a long one comes back cut, save(1111…: the name as it was typed. It was not in the list of the names, and k19 + 1 after 3,000 digits was said to be unknown)
    const typed = QalcCore.names.defines(expr), args = saveArgs(r.parsed) || (typed && /^\s*save\(/.test(r.parsed) ? [typed.body, "'" + typed.name + (typed.args === null ? '' : '(' + typed.args + ')') + "'"] : null);
    const nm = args && args.length >= 2 ? /^(['"])(.+)\1$/.exec(args[1]) : null;
    if (!nm) return null;
    const fm = /^\s*([^\s(]+)\s*\(/.exec(nm[2]);
    const D = QalcCore.vars.definitionTyped(nm[2].trim(), args[0]); // ((2.2.1, NG-32) f(\p) with 'p'² in it, as the engine is given it: f(p), p²)
    const name = fm ? fm[1] : nm[2].trim();
    const kind = fm || new RegExp('^\\s*' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*\\(').test(expr) ? 'function' : 'variable';
    // ((NG-63) as it was typed: the engine keeps a sum or an integral without its variable)
    const own = QalcCore.vars.definitionOf(Bridge.typedOf(expr));
    // ((NG-307) what the name was until now: Undo puts it back. It deleted the name, and the value kept before k := 2 was lost)
    const temp = kind === 'function' && tempFuncs.get(name), was = temp ? Object.assign({ temporary: true }, temp) : definedVars.made.get(kind + ':' + name) || null;
    if (kind === 'function') tempFuncs.set(name, own || { sig: fm ? D.sig : name + '(x)', expr: D.expr, body: (/^(["'])(.*\\[xyz].*)\1$/.exec(String(r.result)) || [])[2] }); // reply-ok: the text of the function made // (body: its expression in \x, \y, \z; in expr an "a" is "are". Of 1/3, with none of them, the engine tells a date, "−0001-03-01")
    else nearNames.made(name, !!r.nearValue || String(sent || '').includes('±') && !QalcCore.asks.spreadShown(normalizeExpr.withPM(String(expr), String(sent)), sent));
    definedVars.lines.keep(name, h, expr, kind === 'function');
    return { name, kind, was };
  }
  function definitionMade(r, expr, sent, h) {
    const d = definitionKept(r, expr, sent, h);
    if (!d) return;
    const { name, kind, was } = d;
    if (kind === 'variable' && was && !was.temporary) keepSaved(name);
    invalidateCatalogs();
    const shown = kind === 'function' ? name + '()' : name;
    toast.undo(kind === 'function' ? trf('t.is-defined.99d754', '{0} is defined', '{0} を定義しました', shown)
      : trf('t.is-now-in-every-expression.ec33b3', '{0} is now {1} in every expression', 'これ以降、{0} は {1} として計算します', shown, clip(r.result, 24)), 9000,
    definitionBack(kind, name, shown, was));
  }
  function setInput(h, input, value) {
    if (value) Bridge.innerAns.set(h, value);
    if (typeof input !== 'string' || !(input = QalcCore.value.notLost(h.result, input, h.base, String(value || '')))) return;
    if (Bridge.spreadLost(h, input)) input = QalcCore.value.spreadBack(input, String(value || '')) || input;
    const used = [];
    input = ansResolved(h, QalcCore.value.inputKept(input, h.result, !!h.approx, h.prec), used);
    if (input === null) return;
    const f = QalcCore.value.solutions(h.result, input, h.base, h.prec) || QalcCore.value.answered(input, String(value || ''), h, used); // ((2.2.1, NG-97, NG-119) with what is approximate in it, and how far
    if (value) widthKnown.add(h);
    if (f.input.length > MAX_INPUT) h.big = true;
    else { delete h.near; Object.assign(h, f); } // (how far the answer before it was known goes with that answer)
    rpnFill(h); // ((2.0.1, fix/ans-input) ans in it; (2.0.0, 0-A-2) a value of the RPN stack that is this line gets its exact form)
  }
