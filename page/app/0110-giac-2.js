  // ((2.0.1, fix/ans-input) The engine's exact text of a result worked out from an approximate ans names ans: "ans + 1" after √2. Kept
  // as it was, the line used later (#2, the line tapped, ans after the app started again) was the ans of then, a wrong value: √2,
  // ans + 1 (2.414…), 10, #2 gave 11. ans (and ans2 …) is the line before this one (two before …), as resolveRefs() reads it: the text
  // of that line in its place when that line has an exact text, or no text (the line's decimals are used, as for an approximate
  // line without an exact form). Lines saved with such a text before 2.0.1: insertText() leaves it.
  // ((2.2.1, R2 of the review of 12-22) ans … ans9 as the engine reads them (QalcCore.lex: also ans², outside texts in quotes)
  const hasAns = (s) => QalcCore.lex.ansIn(String(s == null ? '' : s)).length > 0;
  function ansResolved(h, input, used) {
    if (!hasAns(input)) return input;
    let i = history.indexOf(h);
    if (i < 0) i = history.length; // (the line is added after its text came)
    let ok = true;
    const out = referenceParts(input, (t) => QalcCore.lex.replaceAns(t, (n, m) => {
      const pre = '', a = ansOf(h, i, n), p = a && a.k !== undefined ? history[a.k] : null; // ((2.1.0, B-10 A02) as the engine had it)
      const v = p && ((typeof p.input === 'string' && p.input && !hasAns(p.input)) || (!p.input && !p.approx)) ? insertText(p, h) : null;
      if (!v) { ok = false; return m; }
      if (used) used.push(p); // ((2.2.1, NG-119) what is approximate in it stays so: ans + 1 is 0.39… + 1
      return pre + (/^[−-]/.test(v) ? '(' + v + ')' : v); // (insertText() gave one term or one in parentheses; −2 in parentheses too)
    }));
    return ok ? out : null;
  }
  // The engine reports the exact text of each new ans after the result (see qalc-engine.cc).
  const sessionEntries = new Map(), earlyInputs = new Map(); // cache-ok: state (the session)
  // ((2.1.0, found with LOW-4) the calculations of = whose answer was not kept in the history (1/0, sqrt(, foo(3) …): the engine took it
  // as ans all the same (the event "ans" with its id); the page gives the newest line's ans again (ansAgain)
  const unkeptAns = new Set(); // cache-ok: state (the session)
  // ((2.2.1, JV-6, refactor/native-calls-221) what the phone was asked for (a method of QalcNative: QalcCore.native.CALLS) and could not do, said; until
  // then the button did nothing: a link no app opens, a text too long to share, no printing
  function nativeFailed(name, why) {
    if (!QalcCore.native.said(name)) return;
    toast(why === 'long' ? tr('t.this-is-too-long-for-the.ee2b3a', 'This is too long for the phone', '長すぎるため、端末の機能に渡せません')
      : name === 'openUrl' ? tr('t.no-app-on-this-phone-can.8403e9', 'No app on this phone can open this link', 'このリンクを開けるアプリが、この端末にありません')
        : name === 'saveState' ? tr('t.could-not-save-the-phone-s.47c18f', 'Could not save: the phone’s storage may be full', '保存できませんでした。端末の空き容量が足りないかもしれません')
          : tr('t.the-phone-could-not-do-this.a62dc0', 'The phone could not do this', 'この端末では実行できませんでした'), 3500);
  }
  Bridge.setEventHandler((ev) => {
    if (ev.event === 'pro') { proChanged(ev); return; }
    // ((2.0.1) the file of a saved value could not be written (StateStore): see store.fileFailed)
    if (ev.event === 'statefail') { store.fileFailed(String(ev.name || ''), Number(ev.gen)); return; }
    if (ev.event === 'saved') { fileSaved(ev); return; }
    if (ev.event === 'shared') { if (!ev.ok) toast(tr('t.could-not-share-the-image.1b1bc8', 'Could not share the image', '画像を共有できませんでした'), 3500); else reviewMoment('share'); return; }
    if (ev.event === 'nativefail') { nativeFailed(String(ev.name || ''), String(ev.why || '')); return; }
    if (ev.event === 'review') { reviewDone(ev); return; }
    if (ev.event === 'quick') { quickAnswer(ev); return; }
    if (ev.event === 'import') { importArrived(ev); return; } // (1.15.0: calculation notes read in)
    if (ev.event === 'backupfile') { backupArrived(ev); return; } // ((1.21.0) a data file read in: "Read data…")
    if (ev.event === 'cadfile') { cadArrived(ev); return; } // ((2.0.0, item 31) a file for the CAD tool read by the phone
    // ((2.0.0, item 33) what the AR screen measured; ((the review of 12-07 14:38, 2) the tool opened first when the page was loaded again)
    if (ev.event === 'realview') { realArrived(ev); return; } // ((2.1.0, feature/filament-viewer) what the realistic view gave back
    if (ev.event === 'armeasure') { loadAR().then((Q) => { if (!Q.isOpen()) Q.open(arApi()); Q.result(ev); }).catch((e) => { try { console.error('ar.js', e); } catch (e2) { } }); return; }
    if (ev.event !== 'ans') return;
    if (unkeptAns.delete(ev.id)) return; // ((2.1.0) the ans of an answer that was not kept: the page gives the newest line's (ansAgain))
    ev.input = String(ev.input);
    setAnsFromPage(false); // (the app keeps this ans for its next start)
    const h = sessionEntries.get(ev.id);
    if (h) { sessionEntries.delete(ev.id); setInput(h, ev.input, String(ev.value)); saveHistory(); if (h === history[history.length - 1]) refreshSteps(); return; }
    earlyInputs.set(ev.id, [ev.input, String(ev.value)]);
    if (earlyInputs.size > 20) earlyInputs.delete(earlyInputs.keys().next().value);
  });
  // screen readers hear only the newest result (and only the beginning of a long one)
  function announce(h) {
    const st = $('#status');
    // ((1.22.0, found while checking the new languages) the expression as shown: with the decimal comma it was read out as the engine
    // keeps it, "1.5 + 1" for 1,5 + 1)
    if (st) st.textContent = clip(toDisplay(h.expr), 200) + tr('t.x.d3bc9a', ', ', '、') + clip(displayResult(h, true), 200) + (h.msgs || []).filter((m) => m.type === 'near').map((m) => tr('t.x.d3bc9a', ', ', '、') + displayResult({ result: String(h.result).includes('±') ? m.text : m.text.replace(/±[\d.E−+-]+/g, ''), approx: true }, true)).join(''); // reply-ok: the width is said where the answer has one
    progRefresh({ ok: true, result: h.result, approx: h.approx, base: h.base }); // ((1.22.0, 6) the band of the programmer's page)
  }

  // "Calculating… (tap here to stop)". The engine handles one request at a time, so a preview that was
  // still running may be the one that gets stopped; the request is repeated until this calculation ends.
  const STOP = QC.stop = QC.stops(Bridge, { now: () => clock.now(), busy: () => committing, stopping: () => stopping, tool: () => tgt() !== exprEl, typed: () => exprEl.value,
    mark() { stopping = true; QC.turn.drop(); previewEl.textContent = tr('t.stopping.827c97', 'Stopping…', '中止しています…'); },
    words: (s) => (s === undefined ? tr('t.calculating.c57377', 'Calculating…', '計算中…') : trf('t.calculating-s-tap-here-to.3a8990', 'Calculating… {0} s (tap here to stop)', '計算中… {0} 秒（ここをタップで中止）', s)),
    wait(stop) {
      const t = $('#toast'), on = t.classList.contains('show'), own = on && t.firstChild && t.firstChild.nodeValue === STOP.words;
      if (!stop) { if (own) t.classList.remove('show'); } else if (!on) { STOP.words = tr('t.calculating.c57377', 'Calculating…', '計算中…'); toast(STOP.words, 600000, [tr('t.stop.9e2534', 'Stop', '中止'), stop]); t.classList.add('wait'); } // (wait: below, for it stays as long as the work, and the bar above has the keys of the screen)
    },
    say: () => toast(tr('t.the-calculation-was-stopped.56d42a', 'The calculation was stopped', '計算を中止しました'), 2000) });
  previewEl.addEventListener('click', () => { if (committing) STOP.eq(); });

  // ===================================================== calculus forms
  // Derivatives, integrals, limits, sums, products, differential equations and substituting a value
  // are entered in a form instead of a template: boxes laid out the way the mathematics is written
  // (the limits above and below ∫, the variable under lim …). The form takes the place of the history
  // and the input field, and the keys type into the box that has the focus (editTarget). "Insert"
  // puts the expression into the input field, where a needed box that is still empty becomes □ to be
  // filled in; "Calculate" (or =) inserts it and calculates it. The result is previewed while typing.
  const cformEl = $('#cform');
  const CF = { id: null, boxes: {}, order: [], sel: [0, 0], dir: '', gen: QalcCore.async.latest('formCard'), timer: null, nodes: null, reveal: false,
    hist: [], hi: -1, histK: '', histT: 0, histT0: 0, typing: false, restoring: false, navSel: null, base: null };
  function formBoxes() { return CF.id ? CF.order.map((k) => CF.boxes[k]) : []; }
  // the layout: rows, columns, an operator with a box above and below it, symbols and labels
  const cfRow = (...c) => el('div', { class: 'cf-row' }, ...c);
  const cfCol = (...c) => el('div', { class: 'cf-col' }, ...c);
  const cfOp = (top, sym, bottom) => el('div', { class: 'cf-op' }, top || el('span'), sym, bottom || el('span'));
  const cfBig = (t, cls) => el('span', { class: 'cf-big' + (cls ? ' ' + cls : ''), text: t, 'aria-hidden': 'true' });
  const cfT = (t) => el('span', { class: 'cf-t', text: t });
  const cfLbl = (t, box) => el('label', { class: 'cf-lbl' }, typeof t === 'string' ? el('span', { text: t }) : t, box);
  // A form: its title, the boxes in the order "Next" goes through them ([key, placeholder, needed,
  // value when empty]), the layout, and the expression it makes (g(key) gives a box's value, □ for a
  // needed box that is empty, '' for an optional one).
  const FORMS = {
    int: {
      title: tr('t.integral.e3b59c', 'Integral', '積分'),
      boxes: [['f', 'f(x)', true], ['a', tr('t.lower.346e3e', 'lower', '下端')], ['b', tr('t.upper.c538c1', 'upper', '上端')], ['v', 'x', false, 'x']],
      hint: tr('t.leave-both-limits-empty-for.a6f006', 'Leave both limits empty for the indefinite integral', '上端と下端を空にすると不定積分になります'),
      layout: (B) => [cfRow(cfOp(B.b, cfBig('∫', 'int'), B.a), B.f, cfT('d'), B.v)],
      build: (g) => {
        const f = g('f'), a = g('a'), b = g('b'), v = g('v');
        if (!a && !b) return v === 'x' ? `integrate(${f})` : `integrate(${f}, undefined, undefined, ${v})`;
        return `integrate(${f}, ${a || '□'}, ${b || '□'}${v === 'x' ? '' : ', ' + v})`;
      }
    },
    diff: {
      title: tr('t.derivative.95562b', 'Derivative', '微分'),
      boxes: [['f', 'f(x)', true], ['v', 'x', false, 'x'], ['n', '1', false, '1'], ['at', tr('t.none.3c6b18', '(none)', '（なし）')]],
      hint: tr('t.with-a-value-of-the-variable.ec324b', 'With a value of the variable, the result is the derivative at that point', '変数の値を入れると、その点での微分係数になります'),
      layout: (B, N) => [cfRow(N.op = el('span', { class: 'cf-tex' }), B.f),
        el('div', { class: 'cf-opts' }, cfLbl(tr('t.variable.b46d01', 'variable', '変数'), B.v), cfLbl(tr('t.order.cce55e', 'order', '階数'), B.n),
          cfLbl(N.at = el('span', { text: 'x =' }), B.at))],
      update: (g, N) => {
        const v = g('v').replace(/^\\/, ''), n = g('n');
        const d = n === '1' ? '\\frac{\\mathrm{d}}{\\mathrm{d}' + v + '}' : '\\frac{\\mathrm{d}^{' + n + '}}{\\mathrm{d}' + v + '^{' + n + '}}';
        renderTeX(N.op, d, v + ' ' + n);
        N.at.textContent = v + ' =';
      },
      build: (g) => {
        const f = g('f'), v = g('v'), n = g('n'), at = g('at');
        if (at) return `diff(${f}, ${v}, ${n}, ${at})`;
        if (n !== '1') return `diff(${f}, ${v}, ${n})`;
        return v === 'x' ? `diff(${f})` : `diff(${f}, ${v})`;
      }
    },
    lim: {
      title: tr('t.limit.24d948', 'Limit', '極限'),
      boxes: [['f', 'f(x)', true], ['v', 'x', false, 'x'], ['a', 'a', true]],
      dirs: true,
      layout: (B) => [cfRow(cfOp(null, cfBig('lim', 'lim'), cfRow(B.v, cfT('→'), B.a)), B.f)],
      build: (g, dir) => {
        const f = g('f'), v = g('v'), a = g('a');
        return `limit(${f}, ${a}${v !== 'x' || dir ? ', ' + v : ''}${dir ? ', ' + dir : ''})`;
      }
    },
    sum: {
      title: tr('t.sum.fc9ce1', 'Sum', '総和'),
      boxes: [['f', 'f(x)', true], ['v', 'x', false, 'x'], ['a', tr('t.from.0b1e95', 'from', '始め'), true], ['b', tr('t.to.4374aa', 'to', '終わり'), true]],
      layout: (B) => [cfRow(cfOp(B.b, cfBig('Σ'), cfRow(B.v, cfT('='), B.a)), B.f)],
      build: (g) => `sum(${g('f')}, ${g('a')}, ${g('b')}${g('v') === 'x' ? '' : ', ' + g('v')})`
    },
    prod: {
      title: tr('t.product.dd3b86', 'Product', '総乗'),
      boxes: [['f', 'f(x)', true], ['v', 'x', false, 'x'], ['a', tr('t.from.0b1e95', 'from', '始め'), true], ['b', tr('t.to.4374aa', 'to', '終わり'), true]],
      layout: (B) => [cfRow(cfOp(B.b, cfBig('Π'), cfRow(B.v, cfT('='), B.a)), B.f)],
      build: (g) => `product(${g('f')}, ${g('a')}, ${g('b')}${g('v') === 'x' ? '' : ', ' + g('v')})`
    },
    dsolve: {
      title: tr('t.differential-equation.2269b4', 'Differential equation', '微分方程式'),
      boxes: [['r', 'f(x, y)', true], ['y0', tr('t.none.3c6b18', '(none)', '（なし）')]],
      hint: tr('t.y-is-dy-dx-without-y-0-the.bf817a', 'y′ is dy/dx. Without y(0) the result is the general solution (with a constant C)', 'y′ は dy/dx です。y(0) を空にすると一般解（定数 C を含む）になります'),
      layout: (B) => [cfCol(cfRow(cfTeX("y' =", 'y′ ='), B.r), cfRow(cfTeX('y(0) =', 'y(0) ='), B.y0))],
      build: (g) => `dsolve(diff(y, x) = ${g('r')}${g('y0') ? ', ' + g('y0') : ''})`
    },
    solve: {
      title: tr('t.solve-equations.c5cff4', 'Solve equations', '方程式を解く'),
      eqs: true,
      boxes: [],
      build: () => solveExpr()
    },
    mat: {
      title: tr('t.matrix.58947e', 'Matrix', '行列'),
      matrix: true,
      boxes: [],
      build: () => matrixExpr()
    },
    // (1.15.0) the Taylor polynomial: taylor(f, x, a, n) of the engine (qalc-engine.cc), its terms from the lowest degree
    // up with O(…) at the end; 📈 compares f with the polynomial in the 2D graph
    taylor: {
      title: tr('t.taylor-series.6f2ca4', 'Taylor series', 'テイラー展開'),
      boxes: [['f', 'f(x)', true], ['v', 'x', false, 'x'], ['a', '0', false, '0'], ['n', '5', false, '5']],
      hint: tr('t.the-polynomial-up-to-degree.5a1aab', 'The polynomial up to degree n (20 at most) about x = a, with exact coefficients where it can', '中心 x = a のまわりの n 次までの多項式を、できるだけ正確な係数で求めます（次数は 20 まで）'),
      layout: (B, N) => [cfRow(N.op = el('span', { class: 'cf-tex' }), B.f),
        el('div', { class: 'cf-opts' }, cfLbl(tr('t.variable.b46d01', 'variable', '変数'), B.v), cfLbl(N.at = el('span', { text: tr('t.center-x.d75e4e', 'center x =', '中心 x =') }), B.a), cfLbl(tr('t.degree.7955b9', 'degree', '次数'), B.n))],
      update: (g, N) => {
        const v = g('v').replace(/^\\/, ''), n = g('n');
        renderTeX(N.op, 'T_{' + n + '}', 'T' + n);
        N.at.textContent = trf('t.center.74cc96', 'center {0} =', '中心 {0} =', v);
      },
      build: (g) => `taylor(${g('f')}, ${g('v')}, ${g('a')}, ${g('n')})`
    },
    subst: {
      title: tr('t.substitute-a-value.e2dd62', 'Substitute a value', '値を代入'),
      boxes: [['f', 'f(x)', true], ['v', 'x', false, 'x'], ['a', tr('t.value.f32b67', 'value', '値'), true]],
      layout: (B) => [cfRow(B.f, cfBig('|', 'bar'), B.v, cfT('='), B.a)],
      build: (g) => `${wrapValue(g('f'))} where ${g('v')} = ${g('a')}`
    }
  };
  // the width of a text in ch: Japanese (full-width) characters count twice
  const textWidth = (t) => Array.from(t).reduce((n, c) => n + (/[\u1100-\u115f\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\ufe30-\ufe4f\uff00-\uff60\uffe0-\uffe6]/.test(c) ? 2 : 1), 0);
  // a symbol or label written in TeX (y′ =)
  const cfTeX = (texSrc, text) => { const n = el('span', { class: 'cf-t' }); renderTeX(n, texSrc, text); return n; };
  function renderTeX(node, texSrc, fallback) {
    try { if (window.katex) { window.katex.render('\\displaystyle ' + texSrc, node, { throwOnError: false, strict: 'ignore' }); return; } } catch (e) { }
    node.textContent = fallback;
  }
  // ---- what a box holds, checked. A box takes one expression. Its parentheses are closed when
  // some are missing (as "=" does for the whole input), so that "(x + 1" in the box of the function
  // does not swallow the limits that follow it; a ")" too many, or a "," or ";" outside parentheses,
  // would change what the whole expression means and is reported on the box instead (formProblems).
  function scanBox(t) {
    let d = 0, sq = 0, extra = false, comma = false, bracket = false;
    for (const c of t) {
      if (c === '(') d++;
      else if (c === ')') { if (d) d--; else extra = true; }
      else if (c === '[') { sq++; bracket = true; }
      else if (c === ']') { if (sq) sq--; bracket = true; }
      else if ((c === ',' || c === ';') && !d && !sq) comma = true;
    }
    return { open: d, extra, comma, bracket };
  }
  // the text of a box as it goes into the expression
  function boxText(k) {
    const b = CF.boxes[k];
    const t = b ? normalizeExpr(b.value) : '';
    return t ? t + ')'.repeat(scanBox(t).open) : '';
  }
  const isName = QalcCore.names.isFormName;
  // A variable such as k or t is an unknown for the engine only as \k or \t (t alone is the tonne).
  // The letter typed in the other boxes means the variable of the form, so it is written the same way.
  function asUnknown(t, name) {
    if (!t || !name || name[0] !== '\\') return t;
    const l = name.slice(1);
    return QalcCore.names.wordAs(t, l, name);
  }
  // A letter as the unknown of a form: \t for a letter that is a unit or a constant, and also for a
  // letter that the user gave a value (after "x = 5", x is written \x: the form integrates or
  // solves for x all the same; the result then shows it as 'x').
  const formUnknown = (l) => (definedVars.has(l) ? '\\' + l : varText(l));
  // (2.6.0) … and without its \ where it is the same expression so, sum(k^2, 1, 5, k): the \ was seen in the field and in the history
  const formPlain = (e) => { const sent = (t) => { const n = QalcCore.tree.parse(t); return n.k === 'refused' || n.k === 'other' ? '' : String(QalcCore.write.forEngine(n)); }, p = e.split('\\').join(''); return p !== e && sent(p) && sent(p) === sent(e) ? p : e; };
  // the letter of the form that the user gave a value, or ''
  function formDefinedVar() {
    const F = FORMS[CF.id];
    if (!definedVars.size) return '';
    if (F.matrix) return CF.mat.op === 'eig' && definedVars.has('x') ? 'x' : '';
    if (F.eqs) { const ns = eqNames(); return (ns.length ? ns : ['x', 'y', 'z', 'w', 'u', 'v'].slice(0, CF.eq.n)).find((l) => definedVars.has(l)) || ''; }
    if (!CF.boxes.v) return '';
    const v = normalizeExpr(CF.boxes.v.value) || 'x';
    return definedVars.has(v) ? v : '';
  }
  // the variable of the form as the engine reads it (\k), or '' (x, y, z, n as they are, or none)
  function formVar() {
    if (!CF.boxes.v || FORMS[CF.id].eqs) return '';
    const v = normalizeExpr(CF.boxes.v.value) || 'x';
    return /^\p{L}$/u.test(v) ? formUnknown(v) : '';
  }
  function formValue(k) {
    const d = FORMS[CF.id].boxes.find((b) => b[0] === k);
    let v = boxText(k);
    if (k === 'v') {
      const t = v || (d[3] !== undefined ? d[3] : '');
      return /^\p{L}$/u.test(t) ? formUnknown(t) : t; // a variable t is written \t
    }
    v = asUnknown(v, formVar());
    return v || (d[3] !== undefined ? d[3] : d[2] ? '□' : '');
  }
  // the letters to solve for in the equations form ("x, y" or "x y")
  function eqNames() {
    const v = CF.boxes.v ? normalizeExpr(CF.boxes.v.value) : '';
    return v.split(/[\s,、]+/).filter(Boolean);
  }
  const countEq = (t) => (t.match(/(^|[^<>!=])=(?!=)/g) || []).length;
  // the boxes that cannot be used as they are: [{ k, msg }]
  function formProblems() {
    const F = FORMS[CF.id], out = [];
    const add = (k, msg) => { if (CF.boxes[k] && !out.some((x) => x.k === k)) out.push({ k, msg }); };
    for (const k of CF.order) {
      const t = normalizeExpr(CF.boxes[k].value);
      if (!t) continue;
      const sc = scanBox(t), cell = CF.boxes[k].classList.contains('cell');
      if (sc.extra) add(k, tr('t.there-is-a-without-its.d2cc5c', 'There is a ")" without its "("', '「)」に対応する「(」がありません'));
      else if (sc.comma && !(F.eqs && k === 'v')) {
        // (with a decimal comma, the message says so: 1.12.0, F)
        add(k, cell ? (commaMode ? tr('t.a-cell-takes-one-number-or.8370a8', 'A cell takes one number or expression: ";" cannot be used (the decimal sign is ",")', '1 つの欄には数か式を 1 つだけ入れます。「;」は使えません（小数点は「,」）') : tr('t.a-cell-takes-one-number-or.275698', 'A cell takes one number or expression: "," and ";" cannot be used (the decimal point is ".")', '1 つの欄には数か式を 1 つだけ入れます。「,」や「;」は使えません（小数点は「.」）'))
          : tr('t.and-cannot-be-used-in-this.660c21', '"," and ";" cannot be used in this box', 'この欄に「,」や「;」は使えません'));
      } else if (sc.bracket && cell) add(k, tr('t.a-cell-takes-one-number-or.e40101', 'A cell takes one number or expression, not a matrix', '欄の中に行列（[ ]）は入れられません'));
    }
    if (F.eqs) {
      for (let i = 0; i < CF.eq.n; i++) {
        const l = boxText('l' + i), r = boxText('r' + i), n = countEq(l) + countEq(r);
        if (n > (r ? 0 : 1)) add(countEq(r) ? 'r' + i : 'l' + i, tr('t.an-equation-has-one-its-left.c8b141', 'An equation has one "=": its left side goes into the first box and its right side into the second', '「=」は 1 つの式に 1 つだけです（左の欄に左辺、右の欄に右辺を入れます）'));
      }
      const names = eqNames(), n = CF.eq.n;
      if (names.some((x) => !isName(x))) add('v', tr('t.the-letters-to-solve-for-are.4b12a5', 'The letters to solve for are written like x, y', '解く文字は「x, y」のように文字で入れてください'));
      else if (names.length && names.length !== n) {
        add('v', n > 1 ? trf('t.equations-are-solved-for.5fa87b', '{0} equations are solved for {0} letters (for example {1})', '式が {0} つなので、解く文字も {0} つ入れてください（例：{1}）',
          n, ['x', 'y', 'z', 'w', 'u', 'v'].slice(0, n).join(', '))
          : tr('t.one-equation-is-solved-for.aa640b', 'One equation is solved for one letter', '式が 1 つのときは、解く文字も 1 つです'));
      }
    } else if (CF.boxes.v) {
      const v = normalizeExpr(CF.boxes.v.value);
      if (v && !isName(v)) add('v', tr('t.the-variable-is-one-letter.c889b7', 'The variable is one letter or name, such as x or t', '変数は x や t のような文字 1 つにしてください'));
    }
    if (CF.id === 'diff') {
      const n = normalizeExpr(CF.boxes.n.value);
      if (n && !/^[1-9]\d{0,2}$/.test(n)) add('n', tr('t.the-order-is-a-whole-number.baa228', 'The order is a whole number from 1', '階数は 1 以上の整数にしてください'));
    }
    return out;
  }
  // the needed boxes that are empty; for an integral, both limits or neither (one limit alone: the other is needed)
  function formMissing() {
    const F = FORMS[CF.id];
    if (F.matrix) return [];
    if (F.eqs) return CF.order.filter((k) => k[0] === 'l' && !CF.boxes[k].value.trim());
    const empty = (k) => !CF.boxes[k].value.trim();
    const out = F.boxes.filter((b) => b[2] && empty(b[0])).map((b) => b[0]);
    if (CF.id === 'int' && empty('a') !== empty('b')) out.push(empty('a') ? 'a' : 'b');
    return out;
  }
  // init: values of the boxes ({ f: 'x^2', n: '2' }), the box to start in (focus), the direction of a limit (dir)
  QC.now.io.form = () => CF.id || null; QC.now.io.openForm = (id) => openForm(id); function openForm(id, init) {
    const F = FORMS[id];
    if (!F) return;
    init = init || {}; QC.wide.close(); // (2.4.0, K-4)
    if (CF.id) closeForm();
    CF.id = id;
    CF.boxes = {};
    CF.order = init.order || F.boxes.map((b) => b[0]);
    CF.dir = init.dir || '';
    CF.nodes = {};
    // the expression replaces what is selected in the input field, or goes where the caret is;
    // a selection is put into the box of the function
    const len = exprEl.value.length;
    const ss = exprEl.selectionStart, se = exprEl.selectionEnd;
    CF.sel = [Math.min(ss === null || ss === undefined ? len : ss, len), Math.min(se === null || se === undefined ? len : se, len)];
    let selected = exprEl.value.slice(CF.sel[0], CF.sel[1]);
    if (selected === '□') selected = '';
    const given = (o) => !!(o.matrix || o.eqs || o.f !== undefined || o.r !== undefined);
    // an expression that this form made, alone in the input field, is read back into the boxes
    // and replaced by the new one ("integrate(x^2, 0, 1)" and the ∫ key: x^2, 0 and 1)
    if (!given(init) && !selected.trim() && exprEl.value.trim()) {
      const back = formFromExpr(id, exprEl.value);
      if (back) { init = Object.assign({}, init, back); CF.dir = init.dir || ''; CF.sel = [0, len]; }
    }
    // else the boxes are as they were left when the form was closed without being used (formDrafts)
    // (the matrix that was used is kept for a new calculation: not while an expression is being
    // typed, where the form is opened for a second matrix: [1, 2; 3, 4] × …)
    const kept = formDrafts[id] && formDrafts[id].vals && !(formDrafts[id].used && exprEl.value.trim()) ? formDrafts[id] : null;
    const D = !given(init) && !selected.trim() ? kept : null;
    // ((2.2.1, FD-1) init: in the engine's form (formFromExpr, a line of the history): written in the number format of now. Until then the form of
    // integrate(1,5x; 0; 2,5) opened from the field had 1.5x and 2.5 in its boxes with the decimal comma
    if (!F.matrix && !F.eqs) {
      for (const [k, ph] of F.boxes) {
        const b = makeFormBox(k, ph, k === 'f' || k === 'r' ? 'wide' : '');
        b.value = init[k] !== undefined ? toDisplay(String(init[k])) : D ? String(D.vals[k] || '') : '';
        CF.boxes[k] = b;
      }
      if (D && !init.dir && D.dir) CF.dir = D.dir;
      // (for a differential equation the box of its right side y′ = …)
      const fk = CF.boxes.f ? 'f' : CF.boxes.r ? 'r' : '';
      if (selected && fk && init[fk] === undefined) CF.boxes[fk].value = selected.trim();
    } else if (F.eqs) {
      if (D) CF.eq = { n: Math.max(1, Math.min(Number(D.n) || 1, EQ_MAX)), vals: Object.assign({}, D.vals) };
      else {
        // equations: from init.eqs, else an equation (or an expression = 0) selected in the input field
        const eqs = init.eqs ? init.eqs.map(toDisplay) : (selected && selected.trim() ? [selected.trim()] : ['']);
        CF.eq = { n: Math.min(eqs.length, EQ_MAX), vals: { v: init.vars || '' } };
        eqs.slice(0, EQ_MAX).forEach((e, i) => {
          const m = /^(.*?)\s*=\s*(.*)$/.exec(e);
          CF.eq.vals['l' + i] = m ? m[1] : e;
          CF.eq.vals['r' + i] = m ? m[2] : '';
        });
      }
    } else {
      // a matrix: from init.matrix, else from a matrix that is selected in the input field, else
      // the matrix that was entered last (kept until "Clear"), else 2 × 2
      const m = parseMatrix(init.matrix || (selected && toInternal(selected.trim())));
      const size = (n) => Math.max(1, Math.min(Number(n) || 2, MAT_MAX));
      if (!m && D) CF.mat = { rows: size(D.rows), cols: size(D.cols), op: init.op !== undefined ? init.op : D.op || '', vals: Object.assign({}, D.vals) };
      else {
        const rows = m ? m.rows : [['', ''], ['', '']];
        CF.mat = { rows: rows.length, cols: rows[0].length, op: init.op || '', vals: {} };
        rows.forEach((r, i) => r.forEach((x, j) => { CF.mat.vals['c' + i + '_' + j] = toDisplay(x); }));
      }
    }
    CF.hist = []; CF.hi = -1; CF.typing = false; CF.navSel = null; CF.base = null;
    const next = tapButton({ class: 'cf-next' }, () => formNext()); const nextT = tr('t.next-box.c1152f', 'Next box ▶', '次の欄 ▶'), nextA = nextT.search(/\S+ ▶$/); next.append(nextT.slice(0, nextA), el('span', { text: nextT.slice(nextA) })); // (▶ stays with the last word)
    const close = tapButton({ class: 'icon-btn', 'aria-label': tr('t.close.bbfa77', 'Close', '閉じる'), 'data-act': 'close-form', html: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="none"/></svg>' }, () => closeForm());
    // undo and redo of what was done in the form, and a menu (clear; rows and columns of a matrix)
    const arrow = (d) => '<svg viewBox="0 0 24 24" width="20" height="20"' + (d > 0 ? ' style="transform:scaleX(-1)"' : '') + '><path d="M9 7L4 12l5 5M4 12h10a5 5 0 0 1 0 10h-3" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';
    CF.nodes.undo = tapButton({ class: 'icon-btn cf-ic', 'aria-label': tr('t.undo.39fc72', 'Undo', '元に戻す'), title: tr('t.undo.39fc72', 'Undo', '元に戻す'), html: arrow(-1) }, () => formStep(-1));
    CF.nodes.redo = tapButton({ class: 'icon-btn cf-ic', 'aria-label': tr('t.redo.471b94', 'Redo', 'やり直す'), title: tr('t.redo.471b94', 'Redo', 'やり直す'), html: arrow(1) }, () => formStep(1));
    const more = tapButton({ class: 'icon-btn cf-ic cf-more', 'aria-label': tr('t.more-clear-rows-and-columns.24376e', 'More: clear, rows and columns', 'その他（消去、行と列）'), text: '⋯' }, () => formMenu());
    const body = el('div', { class: 'cf-body' });
    if (F.matrix) matrixLayout(body);
    else if (F.eqs) equationsLayout(body);
    else body.append(...F.layout(CF.boxes, CF.nodes));
    if (F.dirs) {
      const seg = CF.nodes.seg = el('div', { class: 'seg cf-seg', role: 'group', 'aria-label': tr('t.direction.fd8e45', 'Direction', '近づき方') });
      for (const [d, t] of [['', tr('t.both-sides.d7031f', 'Both sides', '両側')], ['1', tr('t.from-the-right.2e047e', 'From the right (+)', '右から（+）')], ['−1', tr('t.from-the-left.e09808', 'From the left (−)', '左から（−）')]]) {
        const b = tapButton({ text: t }, () => { CF.dir = d; for (const x of seg.children) x.classList.toggle('on', x === b); formChanged(); });
        b.dataset.d = d;
        b.classList.toggle('on', d === CF.dir);
        seg.append(b);
      }
      body.append(seg);
    }
    if (CF.boxes.v && !F.eqs) {
      // the variable: one tap on a letter puts it into the variable box
      CF.nodes.vars = el('div', { class: 'cf-vars', role: 'group', 'aria-label': tr('t.variable.19de69', 'Variable', '変数') });
      for (const l of ['x'].concat(VAR_LETTERS)) {
        CF.nodes.vars.append(tapButton({ class: 'cf-var', text: l }, () => { CF.boxes.v.value = l; formChanged(); CF.boxes.v.focus(); }));
      }
      CF.nodes.vars.hidden = true;
      body.append(CF.nodes.vars);
    }
    CF.nodes.expr = el('div', { class: 'cf-expr' });
    CF.nodes.note = el('div', { class: 'cf-hint cf-note', hidden: true });
    CF.nodes.res = el('div', { class: 'cf-res', 'aria-live': 'polite' });
    CF.nodes.msg = el('div', { class: 'cf-msg' });
    cformEl.textContent = '';
    // (beside the title of the matrix form: where the cell being edited is, "row 2, column 3", as
    // the name box of a spreadsheet shows it)
    CF.nodes.pos = F.matrix ? el('small', { class: 'cf-pos' }) : null;
    cformEl.append(el('div', { class: 'cf-bar' }, close, el('div', { class: 'cf-title' }, F.title, CF.nodes.pos), CF.nodes.undo, CF.nodes.redo, more, next),
      body, CF.nodes.hint = el('div', { class: 'cf-hint', text: (F.matrix ? MAT_HINT[CF.mat.op] : F.eqs ? eqHint() : F.hint) || '' }), CF.nodes.note, CF.nodes.expr, CF.nodes.res, CF.nodes.msg,
      el('div', { class: 'cf-actions' },
        CF.nodes.graph = tapButton({ class: 'btn cf-graph', text: '📈', title: tr('t.graph.9a7405', 'Graph', 'グラフ'), 'aria-label': tr('t.draw-a-graph.aa4cd0', 'Draw a graph', 'グラフに描く') }, () => formGraph()),
        tapButton({ class: 'btn', text: tr('t.insert.95802d', 'Insert', '式に入れる'), 'data-act': 'insert-form' }, () => formInsert(false)),
        tapButton({ class: 'btn primary', text: tr('t.calculate.8e5903', 'Calculate', '計算する') }, () => formCalculate())));
    if (id === 'taylor') { CF.nodes.graph.textContent = '📈 ' + tr('t.compare-in-a-graph.a8ca2a', 'Compare in a graph', 'グラフで比べる'); CF.nodes.graph.setAttribute('aria-label', tr('t.compare-f-and-the-polynomial.e2f677', 'Compare f and the polynomial in a graph', 'f と多項式をグラフで比べる')); }
    cformEl.hidden = false;
    document.body.classList.add('cform-open'); kmSync();
    const first = init.focus || formMissing()[0] || CF.order[0];
    editTarget = CF.boxes[first] || CF.boxes[CF.order[0]];
    CF.reveal = true; // a form opened with its boxes filled in (from the history) shows its result
    // (a form as its key made it, with no draft and nothing brought along: not kept as a draft)
    CF.base = !D && !given(init) && !selected.trim() ? JSON.stringify(formSnapshot()) : null;
    formChanged();
    focusExpr();
    // what is already in the first box is selected: typing replaces it, ◀ ▶ edit it
    if (editTarget && editTarget.value) { try { editTarget.select(); CF.navSel = editTarget; } catch (e) { } }
  }
  function makeFormBox(k, ph, cls) {
    const b = el('input', { class: 'cf-box' + (cls ? ' ' + cls : ''), placeholder: ph, inputmode: exprEl.inputMode === 'text' ? 'text' : 'none',
      autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', enterkeyhint: 'go', 'aria-label': ph });
    b.dataset.k = k;
    b.addEventListener('focus', () => {
      editTarget = b;
      for (const x of formBoxes()) x.classList.toggle('on', x === b);
      // the letters for the variable show while its box is being edited ("Solve for" of equations too)
      if (CF.nodes && CF.nodes.vars) CF.nodes.vars.hidden = k !== 'v';
      showCellPos(b);
    });
    // a tap puts the caret into the text (a box reached with "Next box", Enter or the arrows is selected as a whole)
    b.addEventListener('pointerdown', () => { CF.navSel = null; });
    b.addEventListener('input', (e) => {
      if (e.isComposing) return;
      CF.navSel = null;
      const p = b.selectionStart, q = b.value; b.value = normalizeJa(q); if (b.value !== q) b.setSelectionRange(p, p);
      CF.reveal = true; CF.typing = true; formChanged();
    });
    b.addEventListener('compositionend', () => { b.value = normalizeJa(b.value); CF.reveal = true; CF.typing = true; formChanged(); });
    b.addEventListener('keydown', (e) => {
      if (e.isComposing || e.keyCode === 229) return;
      const mod = e.ctrlKey || e.metaKey, key = e.key;
      if (mod && (key === 'z' || key === 'Z')) { e.preventDefault(); formStep(e.shiftKey ? 1 : -1); return; }
      if (mod && (key === 'y' || key === 'Y')) { e.preventDefault(); formStep(1); return; }
      if (key === 'Enter') { e.preventDefault(); formEnter(b, e); return; }
      if (key === 'Escape') { e.preventDefault(); closeForm(); return; }
      if (mod || e.altKey || e.shiftKey) return;
      // the arrow keys leave a box at the end of its text, or at once while the box is selected as
      // a whole; in a matrix ↑ and ↓ go to the row above and below
      const whole = CF.navSel === b && b.selectionStart === 0 && b.selectionEnd === b.value.length;
      const at = (pos) => b.selectionStart === pos && b.selectionEnd === pos;
      let to = '';
      if (key === 'ArrowUp' || key === 'ArrowDown') to = b.classList.contains('cell') ? (key === 'ArrowUp' ? 'up' : 'down') : '';
      else if (key === 'ArrowLeft' && (whole || at(0))) to = 'prev';
      else if (key === 'ArrowRight' && (whole || at(b.value.length))) to = 'next';
      if (to && formMove(b, to)) e.preventDefault();
    });
    // some keyboards send a line break as text instead of an Enter key press
    b.addEventListener('beforeinput', (e) => { if (e.inputType === 'insertLineBreak' || e.inputType === 'insertParagraph') { e.preventDefault(); formEnter(b, null); } });
    // a table copied from a spreadsheet goes into the cells (a matrix), several lines into the equations
    b.addEventListener('paste', (e) => {
      const text = e.clipboardData ? e.clipboardData.getData('text') : '';
      if (text && formPaste(b, text)) e.preventDefault();
    });
    return b;
  }

  // ---- the matrix form: a grid of cells (an empty cell is 0), its size, and what to calculate
  // up to 30 × 30 (the grid scrolls; determinants and inverses of that size take well under a second,
  // eigenvalues — the roots of det(A − x·I) — some seconds from about 12 × 12 on)
  const MAT_MAX = 30;
  const MAT_OPS = [['', tr('t.matrix.58947e', 'Matrix', '行列のまま')], ['det', tr('t.determinant.41aa45', 'Determinant', '行列式')], ['inv', tr('t.inverse.bbe739', 'Inverse', '逆行列')],
    ['tr', tr('t.transpose.fa2574', 'Transpose', '転置')], ['rk', tr('t.rank.dd48a1', 'Rank', '階数')], ['eig', tr('t.eigenvalues.79c996', 'Eigenvalues', '固有値')], ['sys', tr('t.linear-system-ax-b.d5f9fc', 'Linear system Ax = b', '連立方程式 Ax = b')]];
  const MAT_HINT = {
    '': tr('t.an-empty-cell-is-0-a-table.7a9221', 'An empty cell is 0. A table copied in a spreadsheet can be pasted into the cells. For a product, insert the first matrix, type ×, then open this form again', '空の欄は 0 です。表計算ソフトでコピーした表は、欄に貼り付けるとまとめて入ります。行列の積は、1 つ目を「式に入れる」→ × → もう一度この画面で 2 つ目を入れます'),
    // (libqalculate's solve gives the real solutions of a cubic or higher when there are any: x³ = 1 gives 1)
    eig: tr('t.the-eigenvalues-are-the.cf7a3e', 'The eigenvalues are the solutions of det(A − x·I) = 0 (from 3 × 3 on, complex ones may be left out)', '固有値は det(A − x·I) = 0 の解として求めます（3 行以上では、複素数の固有値は出ないことがあります）'),
    sys: tr('t.coefficients-on-the-left-the.4b5f17', 'Coefficients on the left, the right side b on the right of the line. The result is the values of x₁, x₂, …', '線の左に係数、右に右辺 b を入れます。結果は x₁, x₂, … の値です')
  };
  const squareOps = ['det', 'inv', 'eig', 'sys'];
  // "[1, 2; 3, 4]", "[−2  1; 1.5  −0.5]" (the engine's text) or "[1; 2; 3]" as rows of cells, or null
  function parseMatrix(t) {
    if (!t) return null;
    t = t.trim();
    if (outerParens(t)) t = t.slice(1, -1).trim();
    if (t[0] !== '[' || t[t.length - 1] !== ']') return null;
    const split = (s, seps) => {
      const out = []; let d = 0, cur = '';
      for (let i = 0; i < s.length; i++) {
        const c = s[i];
        if ('([{'.indexOf(c) >= 0) d++;
        else if (')]}'.indexOf(c) >= 0) d--;
        if (d === 0 && seps(s, i)) { out.push(cur); cur = ''; if (s[i] === ' ') while (s[i + 1] === ' ') i++; continue; }
        cur += c;
      }
      out.push(cur);
      return out.map((x) => x.trim());
    };
    const inner = t.slice(1, -1);
    if (/[[\]]/.test(inner)) return null;
    const rows = split(inner, (s, i) => s[i] === ';').map((r) => (r.indexOf(',') >= 0 ? split(r, (s, i) => s[i] === ',') : split(r, (s, i) => s[i] === ' ' && s[i + 1] === ' ')));
    const cols = rows[0].length;
    if (!rows.length || rows.length > MAT_MAX || cols > MAT_MAX || rows.some((r) => r.length !== cols)) return null;
    return { rows };
  }
  function matrixLayout(body) {
    const M = CF.mat;
    // + and − change the number of rows or columns by one; held down, they keep going (as ⌫ does)
    const step = (dim, d) => {
      const change = () => {
        const n = M[dim] + d;
        if (n < 1 || n > MAT_MAX) return false;
        saveMatrixCells();
        M[dim] = n;
        buildMatrixGrid();
        formChanged();
        return true;
      };
      const b = el('button', { class: 'cf-step', text: d > 0 ? '+' : '−', 'aria-label': (d > 0 ? tr('t.more.91b4aa', 'More ', '増やす：') : tr('t.fewer.773eb9', 'Fewer ', '減らす：')) + (dim === 'rows' ? tr('t.rows.6c30d2', 'rows', '行') : tr('t.columns.4f1b1d', 'columns', '列')) });
      let timer = null, repeated = false;
      const stop = () => { clearTimeout(timer); clearInterval(timer); timer = null; };
      b.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        stop();
        repeated = false;
        timer = setTimeout(() => { timer = setInterval(() => { repeated = true; if (!change()) stop(); }, 90); }, 450);
      });
      for (const t of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(t, stop);
      // a click after a hold that already counted is not one more step
      b.addEventListener('click', () => { if (repeated) { repeated = false; return; } vibrate(); change(); });
      return b;
    };
    CF.nodes.rowsN = el('b'); CF.nodes.colsN = el('b');
    body.append(el('div', { class: 'cf-size' },
      el('span', { class: 'cf-sz' }, el('span', { text: tr('t.rows.52d0b3', 'Rows', '行') }), step('rows', -1), CF.nodes.rowsN, step('rows', 1)),
      el('span', { class: 'cf-sz' }, el('span', { text: tr('t.columns.cf723c', 'Columns', '列') }), step('cols', -1), CF.nodes.colsN, step('cols', 1))));
    CF.nodes.grid = el('div', { class: 'cf-mat' });
    body.append(el('div', { class: 'cf-brk' }, CF.nodes.grid));
    const ops = CF.nodes.ops = el('div', { class: 'cf-ops', role: 'group', 'aria-label': tr('t.calculate.8e5903', 'Calculate', '計算') });
    for (const [op, label] of MAT_OPS) {
      const b = tapButton({ class: 'cf-op-btn', text: label }, () => {
        saveMatrixCells();
        M.op = op;
        CF.reveal = 'op'; // a calculation was chosen: its result comes into view (the boxes may leave it)
        for (const x of ops.children) x.classList.toggle('on', x === b);
        buildMatrixGrid();
        formChanged();
      });
      b.dataset.op = op;
      b.classList.toggle('on', op === M.op);
      ops.append(b);
    }
    body.append(ops);
    buildMatrixGrid();
  }
  function saveMatrixCells() {
    for (const k of Object.keys(CF.boxes)) CF.mat.vals[k] = CF.boxes[k].value;
  }
  // (re)makes the cells for the current size; with "Ax = b" a column for b after a line
  function buildMatrixGrid() {
    const M = CF.mat, keep = editTarget && editTarget.dataset.k;
    const sys = M.op === 'sys';
    CF.boxes = {};
    CF.order = [];
    CF.nodes.grid.textContent = '';
    CF.nodes.grid.style.gridTemplateColumns = 'repeat(' + M.cols + ', auto)' + (sys ? ' 2px auto' : '');
    for (let i = 0; i < M.rows; i++) {
      for (let j = 0; j < M.cols; j++) {
        const k = 'c' + i + '_' + j;
        const b = makeFormBox(k, '0', 'cell');
        b.setAttribute('enterkeyhint', 'next');
        b.setAttribute('aria-label', trf('t.row-column.8d1f39', 'Row {0}, column {1}', '{0} 行 {1} 列', i + 1, j + 1));
        b.value = M.vals[k] || '';
        CF.boxes[k] = b; CF.order.push(k);
        CF.nodes.grid.append(b);
      }
      if (sys) {
        const k = 'b' + i;
        const b = makeFormBox(k, '0', 'cell rhs');
        b.setAttribute('enterkeyhint', 'next');
        b.setAttribute('aria-label', 'b' + (i + 1));
        b.value = M.vals[k] || '';
        CF.boxes[k] = b; CF.order.push(k);
        CF.nodes.grid.append(el('span', { class: 'cf-bar-v' }), b);
      }
    }
    CF.nodes.rowsN.textContent = M.rows;
    CF.nodes.colsN.textContent = M.cols;
    if (CF.nodes.hint) CF.nodes.hint.textContent = MAT_HINT[M.op] || '';
    editTarget = CF.boxes[keep] || CF.boxes[CF.order[0]];
    if (document.body.classList.contains('cform-open')) focusExpr();
    showCellPos(editTarget);
  }
  // [row, column] of a cell (the column of b: the number of columns), or null
  function cellPos(b) {
    const k = b && b.dataset ? b.dataset.k : '';
    let m = /^c(\d+)_(\d+)$/.exec(k || '');
    if (m) return [Number(m[1]), Number(m[2])];
    m = /^b(\d+)$/.exec(k || '');
    return m && CF.mat ? [Number(m[1]), CF.mat.cols] : null;
  }
  function showCellPos(b) {
    if (!CF.nodes || !CF.nodes.pos) return;
    const p = cellPos(b);
    CF.nodes.pos.textContent = !p ? '' : p[1] === CF.mat.cols ? 'b' + (p[0] + 1) : trf('t.row-column.8d1f39', 'Row {0}, column {1}', '{0} 行 {1} 列', p[0] + 1, p[1] + 1);
  }
  function matrixExpr() {
    const M = CF.mat;
    const v = (k) => boxText(k) || '0';
    const rows = [];
    for (let i = 0; i < M.rows; i++) {
      const r = [];
      for (let j = 0; j < M.cols; j++) r.push(v('c' + i + '_' + j));
      rows.push(r.join(', '));
    }
    // ((2.3.0, NG-355) one cell with 1:30 is the time, in brackets: [1:30] is the row 1 to 30, for who types it)
    const inBrackets = (list) => '[' + (list.length === 1 && list[0].includes(':') ? '(' + list[0] + ')' : list.join('; ')) + ']', m = inBrackets(rows);
    switch (M.op) {
      case 'det': return 'det(' + m + ')';
      // A^(−1) rather than inverse(A): the same result, but inverse() takes seconds from about 12 × 12 on
      // and more than 30 s at 16 × 16, where ^(−1) takes milliseconds even at 30 × 30
      case 'inv': return m + '^(−1)';
      case 'tr': return 'transpose(' + m + ')';
      case 'rk': return 'rk(' + m + ')';
      case 'eig': { const x = formUnknown('x'); return 'solve(det(' + m + ' − ' + x + ' × identity(' + M.rows + ')) = 0' + (x === 'x' ? '' : ', ' + x) + ')'; }
      case 'sys': {
        const b = [];
        for (let i = 0; i < M.rows; i++) b.push(v('b' + i));
        return m + '^(−1) × ' + inBrackets(b);
      }
    }
    return m;
  }
  // ---- the equations form: one equation, or a system (+ adds one), and the variables to solve for
  const EQ_MAX = 6;
  function equationsLayout(body) {
    CF.nodes.eqs = el('div', { class: 'cf-eqs' });
    CF.nodes.eqBtns = el('div', { class: 'cf-size' },
      tapButton({ class: 'cf-op-btn', text: tr('t.add-an-equation.07a7e7', '+ Add an equation', '＋ 式を追加') }, () => { if (CF.eq.n < EQ_MAX) { saveEqCells(); CF.eq.n++; buildEquations(); const to = CF.order.find((k) => k !== 'v' && k[0] === 'l' && !CF.boxes[k].value); if (to) focusBox(CF.boxes[to]); formChanged(); } }), // ((2.6.0, NG-1403) the next key goes into the new equation; it went into the one before, x + y = 5x)
      CF.nodes.eqDel = tapButton({ class: 'cf-op-btn', text: tr('t.remove-the-last.56b1c0', '− Remove the last', '− 最後の式を消す') }, () => { if (CF.eq.n > 1) { saveEqCells(); CF.eq.n--; buildEquations(); formChanged(); } }));
    body.append(CF.nodes.eqs, CF.nodes.eqBtns);
    CF.nodes.vars = el('div', { class: 'cf-vars' });
    body.append(CF.nodes.vars);
    buildEquations();
  }
  function saveEqCells() { for (const k of Object.keys(CF.boxes)) CF.eq.vals[k] = CF.boxes[k].value; }
  function buildEquations() {
    const E = CF.eq, keep = editTarget && editTarget.dataset.k;
    CF.boxes = {};
    CF.order = [];
    CF.nodes.eqs.textContent = '';
    for (let i = 0; i < E.n; i++) {
      const l = makeFormBox('l' + i, tr('t.left-side.f1a1f6', 'left side', '左辺'), 'wide'), r = makeFormBox('r' + i, '0', 'wide');
      l.value = E.vals['l' + i] || ''; r.value = E.vals['r' + i] || '';
      CF.boxes['l' + i] = l; CF.boxes['r' + i] = r; CF.order.push('l' + i, 'r' + i);
      // × takes this equation away (the ones below move up)
      const del = E.n > 1 ? tapButton({ class: 'cf-eq-del', text: '×', 'aria-label': tr('t.remove-equation.304625', 'Remove equation ', '式を消す：') + (i + 1) }, () => removeEquation(i)) : null;
      CF.nodes.eqs.append(cfRow(l, cfT('='), r, del));
    }
    // the variables: x, or x, y (, z …) for a system; tap the letters to choose others
    const v = makeFormBox('v', E.n > 1 ? 'x, y' : 'x', '');
    v.value = E.vals.v || '';
    CF.boxes.v = v; CF.order.push('v');
    CF.nodes.eqs.append(cfRow(el('span', { class: 'cf-lbl', text: tr('t.solve-for.c5e020', 'Solve for', '解く文字') }), v));
    CF.nodes.vars.textContent = '';
    for (const letter of ['x'].concat(VAR_LETTERS)) {
      CF.nodes.vars.append(tapButton({ class: 'cf-var', text: letter }, () => {
        // one equation: the letter; a system: the letters tapped one after another
        const cur = v.value.split(',').map((t) => t.trim()).filter(Boolean);
        if (CF.eq.n === 1) v.value = letter;
        else if (cur.indexOf(letter) < 0) v.value = cur.concat(letter).slice(-CF.eq.n).join(', ');
        formChanged();
      }));
    }
    CF.nodes.vars.hidden = keep !== 'v';
    CF.nodes.eqDel.disabled = E.n < 2;
    if (CF.nodes.hint) CF.nodes.hint.textContent = eqHint();
    editTarget = CF.boxes[keep] || CF.boxes.l0;
    if (document.body.classList.contains('cform-open')) focusExpr();
  }
  const eqHint = () => (CF.eq.n > 1 ? tr('t.a-system-of-equations-the.c3b212', 'A system of equations: the result is the values of the variables in their order', '連立方程式：結果は「解く文字」の順の値です')
    : tr('t.an-empty-right-side-is-0.454210', 'An empty right side is 0', '右辺が空なら 0 です'));
  function removeEquation(i) {
    const E = CF.eq;
    if (E.n < 2) return;
    saveEqCells();
    for (let j = i; j + 1 < E.n; j++) { E.vals['l' + j] = E.vals['l' + (j + 1)] || ''; E.vals['r' + j] = E.vals['r' + (j + 1)] || ''; }
    delete E.vals['l' + (E.n - 1)]; delete E.vals['r' + (E.n - 1)];
    E.n--;
    buildEquations();
    formChanged();
  }
  // the letters to solve for as the engine reads them (\t)
  const eqVarNames = () => {
    const names = eqNames().map((t) => (/^\p{L}$/u.test(t) ? formUnknown(t) : t));
    // (no letter given: x, or x, y, z … in "solveExpr"; they are named when one of them has a value)
    const usual = ['x', 'y', 'z', 'w', 'u', 'v'].slice(0, CF.eq.n);
    return names.length || !usual.some((l) => definedVars.has(l)) ? names : usual.map(formUnknown);
  };
  // one side of an equation, with those letters written the same way
  function eqSide(k) {
    let t = boxText(k);
    for (const n of eqVarNames()) t = asUnknown(t, n);
    return t;
  }
  function solveExpr() {
    const E = CF.eq;
    const eqs = [];
    for (let i = 0; i < E.n; i++) {
      const l = eqSide('l' + i), r = eqSide('r' + i);
      // an equation typed as a whole into the first box ("x^2 = 4") is used as it is
      eqs.push(!r && countEq(l) === 1 ? l : (l || '□') + ' = ' + (r || '0'));
    }
    const names = eqVarNames();
    if (E.n === 1) return names.length && names[0] !== 'x' ? `solve(${eqs[0]}, ${names[0]})` : `solve(${eqs[0]})`;
    const all = names.length ? names : ['x', 'y', 'z', 'w', 'u', 'v'].slice(0, E.n).map(varText);
    return `multisolve([${eqs.join(', ')}], [${all.join(', ')}])`;
  }
  // what keeps the form from being calculated (a non-square matrix), or ''
  function matrixProblem() {
    const M = CF.mat;
    return squareOps.indexOf(M.op) >= 0 && M.rows !== M.cols ? tr('t.this-needs-a-square-matrix.eb2908', 'This needs a square matrix (as many rows as columns)', '行と列の数が同じ行列（正方行列）で使えます') : '';
  }
  function closeForm() {
    if (!CF.id) return;
    clearTimeout(CF.timer);
    CF.gen.next();
    CF.id = null;
    editTarget = null;
    cformEl.hidden = true;
    cformEl.textContent = '';
    document.body.classList.remove('cform-open'); kmSync();
    focusExpr();
  }
  // "Next box": the box after the one that has the focus (from the last one back to the first)
  function formNext() {
    const i = CF.order.indexOf(editTarget && editTarget.dataset.k);
    focusBox(CF.boxes[CF.order[(i + 1) % CF.order.length]]);
  }
  // A box reached with "Next box", Enter or the arrows is selected as a whole, as a cell of a
  // spreadsheet is: what is typed replaces it, the arrows (and ◀ ▶) go on to the next box, and a
  // tap into the text edits it.
  function focusBox(b) {
    if (!b) return false;
    editTarget = b;
    b.focus();
    if (b.value) { b.select(); CF.navSel = b; } else CF.navSel = null;
    try { b.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch (e) { }
    return true;
  }
  // to: 'next' or 'prev' (the order of "Next box", without going round), 'up' or 'down' (the cells of a matrix)
  function formMove(b, to) {
    const k = b.dataset.k;
    if (to === 'next' || to === 'prev') {
      const i = CF.order.indexOf(k) + (to === 'next' ? 1 : -1);
      return i >= 0 && i < CF.order.length && focusBox(CF.boxes[CF.order[i]]);
    }
    const p = cellPos(b);
    if (!p) return false;
    const i = p[0] + (to === 'down' ? 1 : -1);
    return focusBox(CF.boxes[p[1] === CF.mat.cols ? 'b' + i : 'c' + i + '_' + p[1]]);
  }
  // Enter. In a matrix as in a spreadsheet: the cell below (Shift: above); after the last row the
  // top of the next column; after the last cell the matrix is calculated. In the other forms: the
  // next box that still has to be filled in, and when there is none, calculate. Ctrl + Enter calculates.
  function formEnter(b, e) {
    if (e && (e.ctrlKey || e.metaKey)) { formCalculate(); return; }
    const p = cellPos(b);
    if (p) {
      if (formMove(b, e && e.shiftKey ? 'up' : 'down') || (e && e.shiftKey)) return;
      if (focusBox(CF.boxes[p[1] + 1 === CF.mat.cols && CF.boxes.b0 ? 'b0' : 'c0_' + (p[1] + 1)])) return;
      formCalculate();
      return;
    }
    // (the next one after this box in the order of "Next box", going round)
    const missing = formMissing(), at = CF.order.indexOf(b.dataset.k);
    for (let d = 1; d < CF.order.length; d++) {
      const k = CF.order[(at + d) % CF.order.length];
      if (missing.indexOf(k) >= 0) { focusBox(CF.boxes[k]); return; }
    }
    formCalculate();
  }
  function formChanged() {
    if (!CF.id) return;
    const F = FORMS[CF.id];
    for (const b of formBoxes()) {
      b.style.width = Math.max(b.classList.contains('wide') ? 7 : 3, textWidth(b.value || b.placeholder) + 1.5) + 'ch';
      b.classList.remove('missing', 'bad');
    }
    if (F.update) F.update(formValue, CF.nodes);
    const expr = F.build(formValue, CF.dir);
    CF.nodes.expr.textContent = toDisplay(formPlain(expr)); // ((2.2.1, fix/form-preview-221, FP-a) in the number format of now, as the boxes
    if (CF.nodes.graph) CF.nodes.graph.hidden = !formGraphable();
    CF.nodes.msg.textContent = '';
    clearTimeout(CF.timer);
    const seq = CF.gen.next();
    if (!CF.restoring) formRemember();
    // (a letter the user gave a value stays the unknown of the form: said here, as the result shows it as 'x')
    const dv = formDefinedVar();
    CF.nodes.note.hidden = !dv;
    CF.nodes.note.textContent = dv ? trf('t.has-a-value-of-its-own-a.b132bc', '{0} has a value of its own (a user variable). Here it is the unknown all the same', '{0} には値が定義されています（ユーザー定義の変数）。この画面では {0} を文字のまま扱います', dv) : '';
    // a box that cannot be used as it is: marked, with what is wrong (nothing is calculated)
    const bad = formProblems();
    if (bad.length) {
      for (const x of bad) CF.boxes[x.k].classList.add('bad');
      CF.nodes.res.textContent = '';
      CF.nodes.msg.className = 'cf-msg error';
      CF.nodes.msg.textContent = bad[0].msg;
      if (CF.nodes.graph) CF.nodes.graph.hidden = true;
      revealResult();
      return;
    }
    const problem = F.matrix ? matrixProblem() : '';
    if (problem) {
      CF.nodes.res.textContent = '';
      CF.nodes.msg.className = 'cf-msg error';
      CF.nodes.msg.textContent = problem;
      revealResult();
      return;
    }
    if (formMissing().length) {
      CF.nodes.res.textContent = '';
      CF.nodes.msg.className = 'cf-msg';
      CF.nodes.msg.textContent = tr('t.fill-in-the-boxes-to-see-the.658df0', 'Fill in the boxes to see the result', '欄を埋めると結果を表示します');
      return;
    }
    CF.timer = setTimeout(async () => {
      if (!engineReady) return;
      CF.nodes.res.textContent = '…';
      if (await previewRefs(expr, CF.nodes, () => CF.gen.current(seq) && !!CF.id)) { revealResult(); return; } // ((2.2.1, FM-2) #n in a box
      const r = await Bridge.send('calc', { expr, opts: engineOpts.shown(), auto: true, timeout: 1500, max_chars: 20000 }); // shown-only: only shown (the preview of the form)
      if (!CF.gen.current(seq) || !CF.id) return;
      const k = kindOf(r), late = k.kind === 'absent' && k.why === 'late', none = whyNone(r, expr);
      CF.nodes.msg.className = 'cf-msg error';
      if (late && CF.id === 'taylor') { CF.nodes.res.textContent = ''; CF.nodes.msg.className = 'cf-msg'; CF.nodes.msg.textContent = tr('t.it-takes-long-press.2d97f2', 'It takes a long time: press "Calculate" (with the time limit of the settings), or try a lower degree', '時間がかかります。「計算する」を押す（設定の制限時間まで計算します）か、次数を下げてみてください'); }
      else if (late) { CF.nodes.res.textContent = ''; CF.nodes.msg.className = 'cf-msg'; CF.nodes.msg.textContent = tr('t.press-calculate-to-calculate.08bcb2', 'Press "Calculate" to calculate it (it takes longer)', '時間がかかるため「計算する」で計算してください'); }
      // ((2.2.1, fix/form-preview-221, FM-1) an answer the engine did not work out, as after = and in the notes (undoneMessage): the form of ∫ showed
      // "= Si(x) + C" for sin(x)/x from 0 to ∞, where "Calculate" says that it could not be found
      else if (none) {
        CF.nodes.res.textContent = ''; CF.nodes.msg.textContent = k.kind === 'novalue' && k.why === 'empty' ? tr('t.check-the-boxes.b02edb', 'Check the boxes', '欄を確認してください') : none;
        if (k.kind === 'novalue' && (k.why === 'empty' || k.why === 'error')) markFaultyBox(seq);
      }
      else {
        showReply(CF.nodes.res, r);
        const warn = (r.messages || []).find((m) => m.type === 'warning');
        if (warn) { CF.nodes.msg.className = 'cf-msg warning'; CF.nodes.msg.textContent = localMessage(warn.text); }
      }
      revealResult();
    }, 250);
  }
  // A tall form (a matrix, several equations) scrolls, with its buttons kept at the bottom: the result
  // and its message are brought into view below the boxes, but only as far as the box being edited
  // stays in view, and only after typing or choosing a calculation (CF.reveal) — not after + or − of
  // the matrix size, which would move those buttons away from a finger that taps them again.
  function revealResult() {
    const f = cformEl, msg = CF.nodes && CF.nodes.msg, why = CF.reveal;
    if (!why) return;
    CF.reveal = false;
    if (!msg || f.scrollHeight <= f.clientHeight) return;
    const fr = f.getBoundingClientRect();
    const actions = f.querySelector('.cf-actions');
    const need = msg.getBoundingClientRect().bottom - (fr.bottom - (actions ? actions.offsetHeight : 0));
    if (need <= 0) return;
    const bar = f.querySelector('.cf-bar');
    const room = why !== 'op' && editTarget && f.contains(editTarget) ? editTarget.getBoundingClientRect().top - fr.top - (bar ? bar.offsetHeight : 0) - 6 : need;
    const by = Math.min(need, room);
    if (by > 0) f.scrollTop += by;
  }
  // puts the expression into the input field; calc: and calculates it
  function formInsert(calc) {
    if (!CF.id || QC.turn.wait(() => formInsert(calc), calc ? '=' : '↵', true)) return;
    const id = CF.id, text = toDisplay(formPlain(FORMS[id].build(formValue, CF.dir)));
    const [s, e] = CF.sel;
    closeForm();
    if (!FORMS[id].matrix) delete formDrafts[id]; else if (formDrafts[id]) formDrafts[id].used = true;
    saveDrafts();
    const v = exprEl.value;
    exprEl.value = v.slice(0, s) + text + v.slice(e);
    const box = text.indexOf('□');
    if (box >= 0) exprEl.setSelectionRange(s + box, s + box + 1);
    else exprEl.setSelectionRange(s + text.length, s + text.length);
    exprChanged();
    focusExpr();
    if (calc) commit();
  }
  function formCalculate() {
    if (!CF.id) return;
    const bad = formProblems();
    if (bad.length) { CF.reveal = true; formChanged(); focusBox(CF.boxes[bad[0].k]); CF.navSel = null; return; }
    if (FORMS[CF.id].matrix && matrixProblem()) { formChanged(); return; }
    const missing = formMissing();
    if (missing.length) {
      for (const k of missing) CF.boxes[k].classList.add('missing');
      CF.nodes.msg.className = 'cf-msg error';
      CF.nodes.msg.textContent = tr('t.fill-in-the-boxes-marked-in.3c2d9f', 'Fill in the boxes marked in red', '赤い枠の欄を埋めてください');
      editTarget = CF.boxes[missing[0]];
      editTarget.focus();
      return;
    }
    formInsert(true);
  }

  // ---- kept, undone, redone, cleared
  // What a form holds is kept while it is edited (formDrafts, saved with the page state): a form
  // closed with × or Back, or by leaving the app, shows the same boxes when it is opened again. A
  // form that was used ("Insert", "Calculate") starts empty the next time; the matrix form keeps
  // its matrix, so that the determinant, the inverse… of the same matrix can follow one another
  // ("Clear all boxes" in the ⋯ menu empties it). Every change is also a step of Undo and Redo.
  const formDrafts = (() => { const d = store.kept('qalc.forms', {}); return d && typeof d === 'object' ? d : {}; })();
  const saveDrafts = debounce(() => store.persist('qalc.forms', formDrafts), 400);
  // ((2.2.1, the owner 12-21 18:30) another number format: the drafts written in it, and the boxes of the form that is open
  store.onFormat('qalc.forms', () => formDrafts, (v) => {
    if (!v || typeof v !== 'object') return;
    for (const k of Object.keys(formDrafts)) delete formDrafts[k];
    Object.assign(formDrafts, v);
    store.persist('qalc.forms', formDrafts);
    if (CF.id && formDrafts[CF.id]) { formRestore(formDrafts[CF.id]); CF.hist = [JSON.stringify(formDrafts[CF.id])]; CF.hi = 0; }
  });
  function formSnapshot() {
    const F = FORMS[CF.id], vals = {};
    const keep = (src) => { for (const k of Object.keys(src)) if (src[k]) vals[k] = src[k]; };
    if (F.matrix) { saveMatrixCells(); keep(CF.mat.vals); return { vals, rows: CF.mat.rows, cols: CF.mat.cols, op: CF.mat.op }; }
    if (F.eqs) { saveEqCells(); keep(CF.eq.vals); return { vals, n: CF.eq.n }; }
    for (const k of CF.order) if (CF.boxes[k].value) vals[k] = CF.boxes[k].value;
    return { vals, dir: CF.dir };
  }
  function formRestore(snap) {
    const F = FORMS[CF.id];
    if (F.matrix) { Object.assign(CF.mat, { rows: snap.rows, cols: snap.cols, op: snap.op || '', vals: Object.assign({}, snap.vals) }); buildMatrixGrid(); }
    else if (F.eqs) { CF.eq.n = snap.n; CF.eq.vals = Object.assign({}, snap.vals); buildEquations(); }
    else { for (const k of CF.order) CF.boxes[k].value = snap.vals[k] || ''; CF.dir = snap.dir || ''; }
    if (CF.nodes.ops) for (const x of CF.nodes.ops.children) x.classList.toggle('on', x.dataset.op === CF.mat.op);
    if (CF.nodes.seg) for (const x of CF.nodes.seg.children) x.classList.toggle('on', x.dataset.d === CF.dir);
  }
  // called for every change (formChanged): a new step, or the same step while one box is being typed in
  function formRemember() {
    const obj = formSnapshot(), snap = JSON.stringify(obj);
    const typing = CF.typing, now = clock.now(), k = editTarget ? editTarget.dataset.k : '';
    CF.typing = false;
    if (CF.hi < 0 || CF.hist[CF.hi] !== snap) {
      if (typing && CF.hi > 0 && CF.hi === CF.hist.length - 1 && k === CF.histK && now - CF.histT < 1000 && now - CF.histT0 < 4000) CF.hist[CF.hi] = snap;
      else {
        CF.hist.length = CF.hi + 1;
        CF.hist.push(snap);
        if (CF.hist.length > 200) CF.hist.shift();
        CF.hi = CF.hist.length - 1;
        CF.histT0 = now;
      }
      CF.histK = typing ? k : '';
      CF.histT = now;
    }
    keepDraft(obj);
    updateFormBar();
  }
  // The draft of the open form. None for an empty form, and none for a form that holds only what
  // its key put there (CF.base: order 2 for d²/dx², y for ∂/∂y, the determinant for det): the
  // next key then starts from its own settings, not from those of the key before.
  function keepDraft(obj) {
    const empty = !Object.keys(obj.vals).length && !obj.dir && !obj.op && (obj.n === undefined || obj.n === 1) && (obj.rows === undefined || (obj.rows === 2 && obj.cols === 2));
    if (empty || JSON.stringify(obj) === CF.base) delete formDrafts[CF.id]; else formDrafts[CF.id] = obj;
    saveDrafts();
  }
  function updateFormBar() {
    if (!CF.nodes || !CF.nodes.undo) return;
    CF.nodes.undo.disabled = CF.hi <= 0;
    CF.nodes.redo.disabled = CF.hi >= CF.hist.length - 1;
  }
  // Undo (−1) and Redo (+1)
  function formStep(d) {
    const i = CF.hi + d;
    if (!CF.id || i < 0 || i >= CF.hist.length) return;
    CF.hi = i;
    const obj = JSON.parse(CF.hist[i]);
    CF.restoring = true;
    formRestore(obj);
    CF.reveal = true; CF.navSel = null;
    formChanged();
    CF.restoring = false;
    keepDraft(obj);
    updateFormBar();
    focusExpr();
  }
  function formClear() {
    const F = FORMS[CF.id];
    if (F.matrix) { CF.mat.vals = {}; buildMatrixGrid(); }
    else if (F.eqs) { CF.eq.vals = {}; buildEquations(); }
    else { for (const k of CF.order) CF.boxes[k].value = ''; }
    editTarget = CF.boxes[CF.order[0]];
    CF.navSel = null;
    formChanged();
    focusExpr();
  }
  // the ⋯ menu of a form
  async function formMenu() {
    const F = FORMS[CF.id], items = [['clear', tr('t.clear-all-boxes.debd80', 'Clear all boxes', 'すべての欄を消去')]];
    const p = F.matrix ? cellPos(editTarget) || [0, 0] : null;
    if (p) {
      const M = CF.mat, i = p[0], j = Math.min(p[1], M.cols - 1);
      if (M.rows < MAT_MAX) items.push(['rowIns', trf('t.insert-a-row-above-row.ca3460', 'Insert a row above row {0}', '{0} 行目の上に行を入れる', i + 1)]);
      if (M.rows > 1) items.push(['rowDel', trf('t.delete-row.e61d69', 'Delete row {0}', '{0} 行目を削除', i + 1)]);
      if (M.cols < MAT_MAX) items.push(['colIns', trf('t.insert-a-column-left-of.e87f2c', 'Insert a column left of column {0}', '{0} 列目の左に列を入れる', j + 1)]);
      if (M.cols > 1) items.push(['colDel', trf('t.delete-column.9ea637', 'Delete column {0}', '{0} 列目を削除', j + 1)]);
      items.push(['copy', tr('t.copy-as-a-table-for-a.ed7ecd', 'Copy as a table (for a spreadsheet)', '表としてコピー（表計算ソフトに貼り付け用）')]);
    }
    items.push(['help', tr('t.how-to-use-this-form.508e8d', 'How to use this form ›', 'このフォームの使い方 ›')]); // (1.12.0, H) its section of the user manual
    const id = CF.id, a = await sheet(F.title, items);
    if (!a || CF.id !== id) { focusExpr(); return; }
    if (a === 'help') { openManual(FORM_HELP[id] || 'forms'); return; }
    if (a === 'clear') formClear();
    else if (a === 'copy') {
      const c = matrixCells();
      copyText(c.rows.map((r, i) => r.map((x) => normalizeExpr(x) || '0').concat(CF.mat.op === 'sys' ? [normalizeExpr(c.b[i]) || '0'] : []).join('\t')).join('\n'));
      toast(tr('t.copied-paste-it-into-a.8efdb4', 'Copied: paste it into a spreadsheet', 'コピーしました（表計算ソフトに貼り付けられます）'), 2400);
      focusExpr();
    } else matrixEdit(a, p[0], Math.min(p[1], CF.mat.cols - 1));
  }
  // the cells of the matrix as rows (and the column b), and back
  function matrixCells() {
    saveMatrixCells();
    const M = CF.mat, rows = [], b = [];
    for (let i = 0; i < M.rows; i++) {
      const r = [];
      for (let j = 0; j < M.cols; j++) r.push(M.vals['c' + i + '_' + j] || '');
      rows.push(r); b.push(M.vals['b' + i] || '');
    }
    return { rows, b };
  }
  function setMatrixCells(rows, b, focus) {
    const M = CF.mat;
    M.vals = {};
    rows.forEach((r, i) => { r.forEach((x, j) => { if (x) M.vals['c' + i + '_' + j] = x; }); if (b[i]) M.vals['b' + i] = b[i]; });
    M.rows = rows.length; M.cols = rows[0].length;
    buildMatrixGrid();
    if (focus && CF.boxes[focus]) editTarget = CF.boxes[focus];
    CF.navSel = null;
    formChanged();
    focusExpr();
    showCellPos(editTarget);
  }
  // a row or a column put in or taken out at the cell that is being edited
  function matrixEdit(what, i, j) {
    const c = matrixCells(), cols = c.rows[0].length;
    if (what === 'rowIns') { c.rows.splice(i, 0, new Array(cols).fill('')); c.b.splice(i, 0, ''); }
    else if (what === 'rowDel') { c.rows.splice(i, 1); c.b.splice(i, 1); i = Math.min(i, c.rows.length - 1); }
    else if (what === 'colIns') for (const r of c.rows) r.splice(j, 0, '');
    else if (what === 'colDel') { for (const r of c.rows) r.splice(j, 1); j = Math.min(j, cols - 2); }
    setMatrixCells(c.rows, c.b, 'c' + i + '_' + j);
  }
  // Text pasted into a box. A table from a spreadsheet (cells separated by tabs, rows by line
  // breaks), a CSV, numbers separated by spaces or a matrix "[1, 2; 3, 4]" fills the cells of the
  // matrix form from the cell that is being edited, and the matrix grows as far as needed. Several
  // lines pasted into the equations form are one equation each. Returns false for anything else
  // (the text is then pasted as usual).
  const NUM_RE = /^[−+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][−+-]?\d+)?$/;
  // ((2.3.1, S-09) The one door of a table that comes from elsewhere (pasted into a box, a CSV file): its rows, their numbers with the decimal sign of the page and no groups, or null when it is not to go in.
  // cut, seps, units: QC.text.tableWays. Two ways to read it: asked, with the rows where they differ; no way (1,5 beside 2.25): said, nothing goes in. said: what to tell with it ("," taken for the decimal sign)
  /** @returns {Promise<{ rows: string[][], sep: string | null, said: string } | null>} */
  async function tableIn(cut, seps, units, least = 1) {
    const wide = (x) => (/[０-９]/.test(x) && /^[\s\d０-９.,，．%％+＋\-−－¥￥$€£₩()（）]*$/.test(x) ? normalizeJa(x) : x);
    if (!cut(null).length) return null;
    const T = QC.text.tableWays((sep) => cut(sep).map((r) => r.map((x) => wide(x.trim()))), least > 1 ? seps.filter((x) => x) : seps, NF.dec, !!units, NF.group.trim() ? NF.group : ' '); // (a place of two columns: not one of 1,234)
    const fit = T.ways.map((w, i) => i).filter((i) => T.ways[i].some((r) => r.length >= least)); // (least: the columns the place needs)
    if (fit.length && fit.length < T.ways.length) { T.ways = fit.map((i) => T.ways[i]); T.seps = fit.map((i) => T.seps[i]); }
    if (T.clash) { messageSheet(trf('t.not-put-in-the-decimal-sign.290f98', 'Not put in: the decimal sign is “,” in {0} and “.” in {1}. Write the numbers in one way first', '入力しませんでした：小数点が {0} では「,」、{1} では「.」です。どちらかにそろえてから入れてください', T.clash[0], T.clash[1])); return null; }
    let at = 0;
    if (T.ways.length > 1) {
      const text = T.ways.map((w) => w.map((r) => r.join(' | '))), apart = [];
      for (let i = 0; i < text[0].length && apart.length < 3; i++) if (text.some((t) => t[i] !== text[0][i])) apart.push(i);
      const asked = sheet(tr('t.these-numbers-can-be-read-in.eedcfe', 'These numbers can be read in more than one way. Which is right?', 'この数は 2 通り以上に読めます。どれが正しいですか？'), T.ways.map((w, i) => ['w' + i,
        ((n, s) => (n === 1 ? trf('t.1-column.47eb8c', '1 column: {0}', '1 列：{0}', s) : trf('t.columns.c53a13', '{0} columns: {1}', '{0} 列：{1}', n, s)))(w.reduce((n, r) => Math.max(n, r.length), 0), clip(apart.map((j) => text[i][j]).join(' / '), 60))]));
      QC.text.wayTables(T.ways, apart); const k = await asked;
      if (!k) return null;
      at = T.ways.findIndex((w, i) => k === 'w' + i);
    }
    return { rows: T.ways[at], sep: T.seps[at], said: T.sign ? trf('t.was-read-as-the-decimal-sign.9fc0ee', '“{0}” was read as the decimal sign', '「{0}」を小数点として読みました', T.sign) : '' };
  }
  const splitRow = (l) => (/\t/.test(l) ? l.split('\t') : /;/.test(l) ? l.split(';') : !commaMode && /,/.test(l) ? l.split(',') : l.trim().split(/\s+/));
  // ((2.3.1, WA-2) the rows of a text pasted into a table. An empty cell between others in a column, and a row of empty cells (tabs alone), are rows: left out, the values below them
  // moved up beside other cells, and x 3 had the y of 5. Those at the ends go, and the blank lines between rows of several cells, which no spreadsheet writes
  tableIn.rowsOf = (t) => {
    const L = t.replace(/\r\n?/g, '\n').split('\n'), some = L.filter((l) => l.trim()), wide = some.some((l) => /[\t;]/.test(l)) || some.every((l) => l.trim().split(/\s+/).length > 1);
    let a = 0, z = L.length;
    while (a < z && !L[a].trim()) a++;
    while (z > a && !L[z - 1].trim()) z--;
    return L.slice(a, z).filter((l) => l.trim() || !wide || l.includes('\t'));
  };
  // the lines of a pasted text; whole: how the place cuts a line of what is no table; seps: the signs that may stand between its cells
  tableIn.lines = (lines, units, whole = splitRow, seps = ['\t', '', ';', ',', ' ']) => tableIn((sep) => lines.map((l) => (sep === null ? whole(l) : sep === '' ? [l] : sep === ' ' ? l.trim().split(/\s+/) : l.split(sep))), seps, units);
  tableIn.tell = (T) => { if (T.said) toast(T.said, 3500); };
  // a text pasted into a box of a table that is more than a value of the page's own form: several cells, or a number with the other sign (1,234 where the page has a decimal point)
  tableIn.fits = (t) => /[\t\n;]/.test(t.trim()) || t.includes(commaMode ? '.' : ',');
  // (P1) a pasted cell as a value in the engine's form, or null for a word (a heading, the name of an item): the groups of
  // digits of a spreadsheet left out (1,200 / 1.200,50 with a decimal comma / 1 200), (300) of accounting as −300
  function pasteValue(x) {
    let s = ungroupPasted(x);
    if (!/[0-9]/.test(s)) return null;
    s = normalizeExpr(s).replace(/^-(?=[\d¥$€£₩(])/, '−');
    return s || null;
  }
  // (P1, P2) a cell of a spreadsheet as typed: its groups of digits left out (1,200 → 1200; 1.200,50 → 1200,50 with a decimal
  // comma; 1 200 → 1200), and (300) of accounting as −300; a cell that is not a number with groups stays as it is
  function ungroupPasted(x) {
    let s = normalizeJa(String(x || '').replace(/[\u00a0\u202f\u2009]/g, ' ').trim());
    const acc = /^\(\s*([¥$€£₩]?\s*\d[\d.,\s]*)\)$/.exec(s);
    if (acc) s = '−' + acc[1];
    return s.replace(/^([−+-]?[¥$€£₩]?\s*)(\d{1,3}(?:([,.\s])\d{3})(?:\3\d{3})*)(?=$|[.,]\d+$|\s*[%A-Za-z¥$€£₩])/, (all, pre, n, g) => {
      // (a group sign that is not the decimal sign of the number format)
      if (g === (commaMode ? ',' : '.')) return all;
      return pre + n.split(g).join('');
    });
  }
  // (P1) text pasted into the input field: its lines, when it holds two or more values (in lines and tabs); else null
  function pastedValues(text) {
    // ((2.2.0, A12) trimEnd: /\s+$/ looked again from each space of a long run of spaces inside the text (7, 16,000 spaces, 2: 0.09 s)
    const t = String(text || '').replace(/\r\n?/g, '\n').replace(/^\n+/, '').trimEnd();
    if (!/[\n\t]/.test(t)) return null;
    const lines = t.split('\n').filter((l) => l.trim() !== '');
    return lines.map((l) => l.split('\t').map(pasteValue)).flat().filter((v) => v !== null).length < 2 ? null : lines;
  }
  // ... its cells and values, read through the door of the tables; null: not to go in
  async function pastedCells(lines) {
    const T = await tableIn.lines(lines, true, (l) => l.split('\t'), ['\t', '', ';', ',']);
    if (!T) return null;
    const rows = T.rows, vals = rows.map((r) => r.map(pasteValue)), n = vals.flat().filter((v) => v !== null).length;
    // the columns that hold values (a heading row and the names of the items left out)
    const valCols = vals.reduce((w, r) => Math.max(w, r.filter((v) => v !== null).length), 0);
    return { rows, vals, n, valCols, said: T.said };
  }
  // ((2.2.0, ChatGPT's 2nd review QRF-67) a paste into the box of a line being edited: two or more values are asked about as in the field;
  // one line goes in as it is, its line breaks and tabs as spaces (until then always so: 12 and 345 pasted became "12 345")
  function pasteText(raw) {
    const P = pastedValues(raw);
    if (P) { pasteChoice(P); return; }
    const t = String(raw || '').replace(/\s*[\r\n]+\s*/g, ' ').replace(/\t+/g, ' ').trim();
    if (QC.ends.unsure(t)) QC.ends.put(t); else if (t) insert(QalcCore.answer.pastedAnswer(t, decSign('0.0').charAt(1)) || t); // (AS-1: an answer of QCalc in two forms, 27/32 = 0.84375: its exact one)
  }
  // ((2.3.0, D-122, proposal 2) "Paste" over the empty field while something was copied in another app in the last 10 minutes. What was copied is
  // not read before the button is tapped (Android 12 and later tell the user of each reading): until then only that there is a text, and when
  // it was copied (QalcNative.clipState). Asked for when the app is shown or gets the focus; what was pasted once is not offered again
  const CLIP = { stamp: 0, used: 0, most: 10 * 60000 }, clipApi = () => { const N = window.QalcNative || window.QalcDev; return N && N.clipState ? N : null; };
  const clipBtn = tapButton({ id: 'clipbtn', class: 'clip-btn', type: 'button', hidden: true, 'aria-label': tr('t.paste-what-was-copied.ec9bdb', 'Paste what was copied', 'コピーした数を貼り付ける'), text: tr('t.paste.db2483', 'Paste', '貼り付け') }, () => clipPaste());
  $('.entry').append(clipBtn);
  function clipShow() {
    const age = clock.now() - CLIP.stamp;
    clipBtn.hidden = !CLIP.stamp || CLIP.stamp === CLIP.used || age > CLIP.most || !!exprEl.value.trim() || !!CF.id || !!histEdit;
  }
  function clipLook() {
    const N = clipApi();
    if (!N) return;
    let t = '';
    try { t = String(N.clipState() || ''); } catch (e) { t = ''; }
    CLIP.stamp = /^\d{1,16}$/.test(t) ? parseInt(t, 10) : 0; // num-ok: index (a time)
    clipShow();
  }
  function clipPaste() {
    const N = clipApi();
    let t = '';
    try { t = String((N && N.clipText()) || '').trim(); } catch (e) { t = ''; }
    CLIP.used = CLIP.stamp;
    clipShow();
    if (!/\p{Nd}/u.test(t)) { toast(tr('t.there-is-no-number-in-what.b15bde', 'There is no number in what was copied', 'コピーした内容に数がありません')); focusExpr(); return; }
    pasteText(t);
    if (/[\uff01-\uff5e]/.test(t)) exprEl.dispatchEvent(new InputEvent('input', { bubbles: true })); // (full-width signs, as when typed)
    focusExpr();
  }
  window.qalcClip = Object.assign(clipLook, { show: clipShow }); // (MainActivity.onWindowFocusChanged)
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') clipLook(); });
  async function pasteChoice(text) {
    const P = await pastedCells(text);
    if (!P) { focusExpr(); return; }
    const flat = P.vals.flat().filter((v) => v !== null);
    const peek = clip(flat.slice(0, 4).map(toDisplay).join(', ') + (flat.length > 4 ? ', …' : ''), 60);
    const acts = [['sum', tr('t.add-them-up-with-headings.dd3555', 'Add them up with + (headings and other words left out)', '＋でつないで合計（見出しなどの文字は飛ばす）'), 'accent'],
      ['notes', tr('t.put-them-into-the.61d0c9', 'Put them into the calculation notes as lines (a new memo)', '計算メモに行として入れる（新しいメモ）')],
      ['stats', P.valCols >= 2 ? tr('t.use-them-as-data-of-the.f61291', 'Use them as data of the statistics (x and y)', '統計のデータにする（x と y）') : tr('t.use-them-as-data-of-the.a87d3d', 'Use them as data of the statistics (values)', '統計のデータにする（値）')]];
    if (P.valCols >= 2) acts.push(['mat', tr('t.make-a-matrix-of-them.09d535', 'Make a matrix from them', '行列にする')]);
    // ((1.16.2, H) lines of the history, as if each were typed and = pressed; not while a line of the history is edited)
    if (!histEdit) acts.push(['hist', tr('t.make-them-lines-of-the.66516c', 'Make them lines of the history (worked out one by one)', '履歴の行にする（1 行ずつ計算）')]);
    const k = await sheet(trf('t.values-pasted-what-to-do.7b5956', '{0} values pasted ({1}): what to do with them?', '{0} 個の値を貼り付けました（{1}）。どうしますか？', P.n, peek) + (P.said ? '\n' + P.said : ''), acts);
    if (!k) { focusExpr(); return; }
    if (k === 'hist') { await pasteToHistory(P); return; }
    if (k === 'sum') {
      // 1200 + 850 + (−300): a value with a sign or a space (12 kg) in parentheses
      const sum = flat.map((v, i) => (/^[−+-]|\s/.test(v) && (i > 0 || /\s/.test(v)) ? '(' + v + ')' : v)).join(' + ');
      exprEl.focus();
      // ((2.2.0, QRF-66) into an expression (text left outside what is chosen): the sum in brackets, as the sum of lines chosen goes in
      // (K-A): 2×(3 + 4), not 2×3 + 4)
      const outside = exprEl.value.slice(0, exprEl.selectionStart) + exprEl.value.slice(exprEl.selectionEnd);
      insert(toDisplay(outside.trim() && flat.length > 1 ? '(' + sum + ')' : sum));
      exprChanged(true);
      return;
    }
    // ((2.2.0, ChatGPT's 2nd review QRF-59) the columns of the table as they are: the columns that hold a value somewhere (a column of
    // names left out as a whole) and the rows that hold one (a heading row left out). An empty cell keeps its place: in a matrix a 0 there,
    // in the statistics its row left out (said), so that a value never moves into another column. Until then the values of each row were
    // taken from the left, and "1, empty, 3" gave the pair (1, 3) and the row [1, 3, 0])
    const used = [];
    for (const r of P.vals) r.forEach((v, j) => { if (v !== null && used.indexOf(j) < 0) used.push(j); });
    const cols = used.sort((a, b) => a - b), data = P.vals.filter((r) => r.some((v) => v !== null)), at = (r, j) => (r[j] === null || r[j] === undefined ? null : r[j]);
    if (k === 'stats') {
      const two = cols.length >= 2;
      const pairs = two ? data.map((r) => [at(r, cols[0]), at(r, cols[1])]).filter((r) => r[0] !== null && r[1] !== null) : flat.map((v) => [v]);
      const rows = pairs.slice(0, STAT_MAX); // (in the engine's form: statsWith writes them)
      if (two && pairs.length < data.length) toast(trf('t.rows-with-an-empty-cell-were.79e994', 'Rows with an empty cell were left out ({0}): the two values of a row stay together', '空欄のある行は除きました（{0} 行）。同じ行の 2 つの値を組にします', data.length - pairs.length), 3500);
      else if (pairs.length > STAT_MAX) toast(tr('t.the-part-that-did-not-fit.186a50', 'The part that did not fit was left out', '入りきらない分は除きました'), 2600);
      if (!rows.length) return;
      statsWith({ cols: two ? 2 : 1, rows, mode: 'data' });
      return;
    }
    if (k === 'mat') {
      const fields = cols.slice(0, MAT_MAX), rows = data.slice(0, MAT_MAX).map((r) => fields.map((j) => (at(r, j) === null ? '0' : r[j])));
      openForm('mat', { matrix: '[' + rows.map((r) => r.join(', ')).join('; ') + ']' });
      if (data.length > MAT_MAX || cols.length > MAT_MAX) toast(tr('t.the-part-that-did-not-fit.186a50', 'The part that did not fit was left out', '入りきらない分は除きました'), 2600);
      return;
    }
    // the notes: a line for each row; a row of words (a heading) as a note ("# Item Amount"), the name of an item and its value
    // as "apples = 1200" (the name usable in the lines below), a row of several values a line for each value
    const lines = [];
    for (let i = 0; i < P.rows.length && lines.length < NOTE_MAX; i++) {
      const words = P.rows[i].filter((c, j) => c && P.vals[i][j] === null), vs = P.vals[i].filter((v) => v !== null).map(toDisplay);
      if (!vs.length) { lines.push('# ' + words.join(' ')); continue; }
      const name = QalcCore.names.noteName(words.join('_')).slice(0, 24);
      if (vs.length === 1 && name && QalcCore.names.noteLine(name + ' = 1')) { lines.push(name + ' = ' + vs[0]); continue; }
      if (words.length) lines.push('# ' + words.join(' '));
      lines.push(...vs);
    }
    const p = openNotesTool();
    if (p.importLines) await p.importLines({ lines: lines.slice(0, NOTE_MAX), csv: '', rows: null, title: '', name: '', direct: 'new', pasted: true });
  }
  // (1.16.2, H, the owner's wish of 11-24 19:09) Rows pasted into the field made lines of the history: from each row one
  // expression, worked out from the top as if it were typed and = pressed (ans goes on from line to line; #12 is the line
  // 12 of the history now). The expression of a row: the first column of QCalc's "Copy as a table" (expression, tab,
  // answer), else the first cell with a value or an expression (groups of digits as ungroupPasted); a row of words only
  // (a heading) is left out. "Calculating 3 / 20" with Stop meanwhile; a row that cannot be worked out is not put in, and
  // the end says which; Undo takes all the lines put in away, and the variables they defined back as they were. When the
  // history (300 lines) is too short for them, it says first that older lines go (those with ★ stay).
  function pastedExpr(c) {
    // ((2.2.0, QRF-68) full-width digits made ASCII first, as the field and pastedValues read them: "１２" was no expression)
    let s = normalizeJa(String(c || '')).trim();
    if (s[0] === "'") s = s.slice(1).trim(); // (a cell kept as text by "Copy as a table": = + @ first)
    s = s.replace(/∶/g, ':'); // (the colon of 12:30 written as ∶ by "Copy as a table", so that it is not a time)
    if (!s || !/[0-9√∛π∞#]/.test(s)) return null;
    s = ungroupPasted(s);
    return normalizeExpr(s) ? s : null;
  }
  async function pasteToHistory(P) {
    const items = [];
    P.rows.forEach((r, i) => { for (const c of r) { const e = pastedExpr(c); if (e) { items.push({ row: i + 1, expr: e }); break; } } });
    if (!items.length) { toast(tr('t.there-is-no-expression-to.4bb248', 'There is no expression to work out', '計算する式がありません'), 2200); return; }
    if (!engineReady) { toast(tr('t.the-calculation-engine-is.1d94cc', 'The calculation engine is starting', '計算エンジンを準備中です'), 1500); return; }
    const MAXH = 300, stars = history.filter((x) => x && x.star).length, over = history.length + items.length - MAXH;
    // ((2.2.0, ChatGPT's 2nd review, QRF-69, QRF-70) the numbers for all the rows, and room beside the lines with ★
    if (!histStore.room(items.length, true) || !histStore.room()) return;
    if (over > 0 && !(await confirmSheet(trf('t.the-history-keeps-lines.082522', 'The history keeps {0} lines: {1} older lines will go (lines with ★ stay). Put them in?', '履歴は {0} 行までなので、古い行が {1} 行消えます（★ の行は残ります）。入れますか？', MAXH, Math.min(over, Math.max(0, history.length - stars))), tr('t.put-them-in.b8bc8d', 'Add them', '入れる')))) { focusExpr(); return; }
    const before = history.slice(), defs0 = await userDefs();
    const added = [], failed = [];
    let stop = false;
    for (let k = 0; k < items.length && !stop; k++) {
      toast(trf('t.calculating.ec686b', 'Calculating {0} / {1}', '計算中 {0} / {1}', k + 1, items.length), 120000, [tr('t.stop.9e2534', 'Stop', '中止'), () => { stop = true; }]);
      const last0 = history[history.length - 1];
      await commit(items[k].expr, true); // ((QRF-68) pasted: sets and logic by their tools, as = takes them)
      const last = history[history.length - 1];
      if (last && last !== last0) added.push(last); else failed.push(items[k].row);
    }
    // (the field as it was: the error of a row that failed is not left under it)
    if (exprEl.value.trim()) exprChanged(); else showPreview(null);
    const left = items.length - added.length - failed.length;
    // ((2.2.0, ChatGPT's 2nd review, QRF-69) the lines that are still in the history (a line taken away at once by the 300 is not counted as put in)
    let msg = trf('t.lines-put-into-the-history.a50d67', '{0} lines added to the history', '{0} 行を履歴に入れました', added.filter((h) => history.includes(h)).length);
    if (failed.length) msg += ' ' + trf('t.rows-could-not-be-worked-out.6c6c0c', '{0} rows could not be worked out and were not put in (row {1}{2})', '計算できなかった {0} 行は除きました（{1} 行目{2}）', failed.length, failed.slice(0, 6).join(tr('t.x.d3bc9a', ', ', ' 行目、')), failed.length > 6 ? tr('t.x.34942e', ', …', 'など') : '');
    if (left > 0) msg += ' ' + trf('t.stopped-rows-not-worked-out.862b70', 'Stopped: {0} rows not worked out', '中止しました（{0} 行は計算していません）', left);
    if (!added.length) { toast(msg, 6000); return; }
    toast.undo(msg, 9000, { label: tr('t.undo.4908a5', '⤶ Undo', '⤶ 元に戻す'), before, put: () => undoPasteToHistory(before, added, defs0) });
  }
  async function undoPasteToHistory(before, added, defs0) {
    const set = new Set(added);
    if (histEdit && set.has(histEdit.h)) endHistEdit(true);
    // (the lines worked out since stay, as with Undo of "Clear the whole history")
    const later = history.filter((x) => !set.has(x) && before.indexOf(x) < 0);
    histStore.keep(before.concat(later));
    historyChanged();
    // the variables and functions the lines defined: as they were before (taken away when there was none)
    const names = new Set(added.map((x) => QalcCore.linenames.gives(x)).filter(Boolean));
    if (names.size && defs0 && defs0.ok) {
      for (const nm of names) {
        const v = defs0.variables.find((d) => d.name === nm), f = defs0.functions.find((d) => d.name === nm);
        if (v) await defineAgain('variable', nm, nm, v.value, v.temporary, true);
        else if (f) await defineAgain('function', nm, f.sig || nm, f.expr, f.temporary, true);
        else {
          await Bridge.send('delete_def', { kind: 'variable', name: nm });
          await Bridge.send('delete_def', { kind: 'function', name: nm });
          tempFuncs.delete(nm); // await-ok: after the engine's answer to this deletion, in the order sent
        }
      }
    }
    await engineAsHistory(true, new Set());
    invalidateCatalogs();
    await refreshDefined();
    toast(trf('t.lines-taken-out-of-the.29a627', '{0} lines removed from the history', '{0} 行を履歴から取り消しました', added.length), 2200);
    exprChanged();
  }
  // { rows } (a matrix written out), { lines, cut } (a table: through tableIn), or null (no table)
  function parseBlock(text) {
    const t = text.replace(/\r\n?/g, '\n').replace(/[\s;]+$/, '');
    const m = parseMatrix(normalizeExpr(t));
    if (m) return { rows: m.rows };
    let lines = tableIn.rowsOf(t);
    if (lines.length === 1 && t.indexOf('\t') < 0 && t.indexOf(';') >= 0) lines = t.split(';');
    let cut;
    const comma = commaMode, num = (x) => NUM_RE.test(x) || (comma && /^[−+-]?(?:\d+(?:,\d*)?|,\d+)(?:[eE][−+-]?\d+)?$/.test(x));
    if (t.indexOf('\t') >= 0) cut = (l) => l.split('\t');
    else if (!comma && lines.every((l) => !l.trim() || l.indexOf(',') >= 0)) { lines = lines.filter((l) => l.trim()); cut = (l) => l.split(','); }
    else if (lines.every((l) => l.trim().split(/\s+/).every(num))) cut = (l) => l.trim().split(/\s+/);
    else cut = (l) => [l];
    return !lines.length || (lines.length === 1 && cut(lines[0]).length === 1 && !tableIn.fits(t)) ? null : { lines, cut };
  }
  async function matrixPaste(b, B) {
    const T = B.rows ? { rows: B.rows, said: '' } : await tableIn.lines(B.lines, true, B.cut);
    if (!T || !b.isConnected) return;
    const w = T.rows.reduce((n, r) => Math.max(n, r.length), 0), block = T.rows.map((r) => r.map((x) => normalizeExpr(x)).concat(new Array(w - r.length).fill(''))), p = cellPos(b);
    const c = matrixCells(), M = CF.mat, sys = M.op === 'sys';
    const i0 = p[0], j0 = p[1];
    let cut = false;
    const rowsN = Math.min(MAT_MAX, Math.max(M.rows, i0 + block.length));
    // with "Ax = b" the column after the last one is b, and the matrix does not grow sideways
    const colsN = sys ? M.cols : Math.min(MAT_MAX, Math.max(M.cols, j0 + block[0].length));
    while (c.rows.length < rowsN) { c.rows.push(new Array(M.cols).fill('')); c.b.push(''); }
    for (const r of c.rows) while (r.length < colsN) r.push('');
    block.forEach((r, di) => r.forEach((x, dj) => {
      const i = i0 + di, j = j0 + dj;
      if (i >= rowsN || j > colsN || (j === colsN && !sys)) { if (x) cut = true; return; }
      if (j === colsN) c.b[i] = toDisplay(x); else c.rows[i][j] = toDisplay(x); // (as typed: 3,5 with a decimal comma)
    }));
    setMatrixCells(c.rows, c.b, b.dataset.k);
    if (cut) toast(tr('t.the-part-that-did-not-fit.186a50', 'The part that did not fit was left out', '入りきらない分は除きました'), 2600);
    else if (T.said) toast(T.said, 3500);
  }
  function formPaste(b, text) {
    const F = FORMS[CF.id];
    if (F.matrix) {
      const B = parseBlock(text);
      if (!B || !cellPos(b)) return false;
      matrixPaste(b, B);
      return true;
    }
    if (F.eqs) {
      const lines = text.replace(/\r\n?/g, '\n').split('\n').map((l) => normalizeExpr(l)).filter(Boolean);
      const m = /^[lr](\d+)$/.exec(b.dataset.k);
      if (lines.length < 2 || !m) return false;
      saveEqCells();
      const E = CF.eq, i0 = Number(m[1]);
      lines.slice(0, EQ_MAX - i0).forEach((l, d) => {
        const q = /^(.*?)\s*=\s*(.*)$/.exec(l);
        E.vals['l' + (i0 + d)] = countEq(l) === 1 && q ? q[1] : l;
        E.vals['r' + (i0 + d)] = countEq(l) === 1 && q ? q[2] : '';
      });
      E.n = Math.min(EQ_MAX, Math.max(E.n, i0 + lines.length));
      buildEquations();
      CF.navSel = null;
      formChanged();
      if (i0 + lines.length > EQ_MAX) toast(trf('t.up-to-equations-the-rest-was.c807bc', 'Up to {0} equations: the rest was left out', '式は {0} つまでです（残りは除きました）', EQ_MAX), 2600);
      return true;
    }
    return false;
  }
  // An expression that a form made, read back into the boxes of that form (the values for
  // openForm), or null: "integrate(x^2, 0, 1)" is x^2, 0 and 1 in the integral form again.
  function splitTop(t, sep) {
    const out = []; let d = 0, cur = '';
    for (const c of t) {
      if ('([{'.indexOf(c) >= 0) d++;
      else if (')]}'.indexOf(c) >= 0 && --d < 0) return null;
      if (c === sep && d === 0) { out.push(cur.trim()); cur = ''; } else cur += c;
    }
    if (d !== 0) return null;
    out.push(cur.trim());
    return out;
  }
  function formFromExpr(id, text) {
    const t = normalizeExpr(text);
    const args = (name) => (t.slice(0, name.length + 1) === name + '(' && t[t.length - 1] === ')' ? splitTop(t.slice(name.length + 1, -1), ',') : null);
    const letter = (v) => (v || '').replace(/^\\/, ''); // \k is shown as k in the variable box
    const opt = (v) => (v && v !== 'undefined' ? v : '');
    let a;
    switch (id) {
      case 'int': a = args('integrate'); return a && a.length <= 4 && a[0] ? { f: a[0], a: opt(a[1]), b: opt(a[2]), v: letter(a[3]) } : null;
      case 'diff': a = args('diff'); return a && a.length <= 4 && a[0] ? { f: a[0], v: letter(a[1]), n: a[2] || '', at: a[3] || '' } : null;
      case 'taylor': a = args('taylor'); return a && a.length <= 4 && a[0] ? { f: a[0], v: letter(a[1]), a: a[2] || '', n: a[3] || '' } : null;
      case 'lim': a = args('limit'); return a && a.length >= 2 && a.length <= 4 ? { f: a[0], a: a[1], v: letter(a[2]), dir: a[3] === '1' ? '1' : /^[−-]1$/.test(a[3] || '') ? '−1' : '' } : null;
      case 'sum': case 'prod': a = args(id === 'sum' ? 'sum' : 'product'); return a && (a.length === 3 || a.length === 4) ? { f: a[0], a: a[1], b: a[2], v: letter(a[3]) } : null;
      case 'dsolve': {
        a = args('dsolve');
        const m = a && a.length <= 2 ? /^diff\(y(?:, x)?\) = (.*)$/.exec(a[0]) : null;
        return m ? { r: m[1], y0: a[1] || '' } : null;
      }
      case 'solve': {
        a = args('solve');
        if (a && a.length <= 2 && a[0]) return { eqs: [a[0]], vars: letter(a[1]) };
        a = args('multisolve');
        const inner = (x) => (x && x[0] === '[' && x[x.length - 1] === ']' ? splitTop(x.slice(1, -1), ',') : null);
        const es = a && a.length === 2 ? inner(a[0]) : null, vs = es ? inner(a[1]) : null;
        return es && vs && es.length <= EQ_MAX ? { eqs: es, vars: vs.map(letter).join(', ') } : null;
      }
      case 'subst': {
        const m = /^(.*) where (\\?[\p{L}_][\p{L}\p{Nd}_]*) = (.*)$/u.exec(t);
        return m ? { f: outerParens(m[1]) ? m[1].slice(1, -1) : m[1], v: letter(m[2]), a: m[3] } : null;
      }
      case 'mat': {
        const one = (name) => { const x = args(name); return x && x.length === 1 ? x[0] : ''; };
        let op = '', m = t;
        if ((a = one('det'))) { op = 'det'; m = a; }
        else if ((a = one('transpose'))) { op = 'tr'; m = a; }
        else if ((a = one('rk'))) { op = 'rk'; m = a; }
        else if (t.slice(-5) === '^(−1)') { op = 'inv'; m = t.slice(0, -5); }
        return parseMatrix(m) ? { matrix: m, op } : null;
      }
    }
    return null;
  }
  // The engine found an error in the expression of the form: the box it comes from is marked, when
  // one box alone has the error too (boxes that hold only a number are not asked about).
  async function markFaultyBox(seq) {
    const ks = CF.order.filter((k) => { const t = boxText(k); return t && !NUM_RE.test(t) && !(k === 'v'); }).slice(0, 12);
    for (const k of ks) {
      const r = await Bridge.send('calc', { expr: boxText(k), opts: engineOpts.shown(), timeout: 800 }); // shown-only: only whether it has an error
      if (!CF.gen.current(seq) || !CF.id) return;
      const b = kindOf(r);
      if (b.kind === 'novalue' && b.why === 'error' && CF.boxes[k]) { CF.boxes[k].classList.add('bad'); return; }
    }
  }

  // ---- 📈 in a form: the graph that goes with it. A function and its derivative (with the tangent
  // at the point), a function and its integral (the area of a definite one), the point of a limit
  // or of a substitution, the solution of a differential equation, the two sides of an equation
  // with their crossing points, the lines (2D) or planes (3D) of a system with its solution, the
  // characteristic polynomial with the eigenvalues, the rows of a matrix as points.
  const hasVar = QalcCore.vars.uses, hasX = (t) => hasVar(t, 'x');
  const r6 = (v) => engineNum(+(+v).toPrecision(6));
  function eqVars() {
    const v = normalizeExpr(CF.boxes.v ? CF.boxes.v.value : '');
    return v ? v.split(',').map((t) => t.trim()).filter(Boolean) : [];
  }
  function formGraphable() {
    if (!CF.id || formMissing().length) return false;
    const F = FORMS[CF.id];
    if (F.matrix) {
      const M = CF.mat;
      if (matrixProblem()) return false;
      if (M.op === 'sys') return M.rows === M.cols && (M.rows === 2 || M.rows === 3);
      if (M.op === 'eig') return M.rows <= 4;
      return M.op === '' && (M.cols === 2 || M.cols === 3);
    }
    if (F.eqs) {
      const n = CF.eq.n, vs = eqVars();
      if (n === 1) return (!vs.length || vs[0] === 'x') && hasX(solveExpr());
      return (n === 2 || n === 3) && (!vs.length || vs.join(',') === ['x', 'y', 'z'].slice(0, n).join(','));
    }
    if (CF.boxes.v && formValue('v') !== 'x') return false;
    if (CF.id === 'dsolve') return true;
    return ['int', 'diff', 'lim', 'subst', 'taylor'].indexOf(CF.id) >= 0 && hasX(formValue('f'));
  }
  // the numbers in a result ("[4/5; 7/5] = [0.8; 1.4]", "[3  2]", "x = 2"), or null
  async function resultNumbers(expr) {
    const r = await Bridge.send('calc', { expr, opts: engineOpts.value({ approx: 'approx', precision: 12, grouping: false }), timeout: 3000 });
    const k = kindOf(r);
    if ((k.kind !== 'value' && k.kind !== 'form') || /\bi\b|undefined/.test(k.text)) return null; // (the points and the range of a graph: without them it is drawn all the same)
    const t = k.last;
    const m = parseMatrix(t);
    const cells = m ? [].concat(...m.rows) : [t];
    // ((R3) approximate numbers of 12 digits, marked so for the ratchet: to draw with (formGraph: the points and the range of a graph)
    // and shown with 6 decimals by the distributions (F6), never kept as a value)
    const out = cells.map((c) => Number(c.replace(/−/g, '-').replace(/\s/g, '').replace(/E/g, 'e'))); // num-ok: approx
    return out.length && out.every(isFinite) ? out : null;
  }
  const around = (xs, w) => [r6(Math.min(...xs) - w), r6(Math.max(...xs) + w)];
  // (a point as it is written in the number format of now: (−1.5, 2), with the decimal comma (−1,5; 2))
  const pairText = (...v) => toDisplay('(' + v.map((x) => (typeof x === 'number' ? short(x) : x)).join(', ') + ')');
