  async function formGraph() {
    if (!formGraphable()) return;
    const id = CF.id, F = FORMS[id], g = formValue;
    const sorry = (id, en, ja) => toast(tr(id, en, ja), 2600);
    if (F.matrix) {
      const M = CF.mat, m = matrixExpr();
      const cell = (i, j) => boxText('c' + i + '_' + j) || '0';
      if (M.op === 'sys') {
        const vs = ['x', 'y', 'z'].slice(0, M.rows);
        const eqs = [];
        for (let i = 0; i < M.rows; i++) eqs.push(vs.map((v, j) => `(${cell(i, j)}) × ${v}`).join(' + ') + ` = (${boxText('b' + i) || '0'})`);
        return plotSystem(eqs, await resultNumbers(m));
      }
      if (M.op === 'eig') {
        const rows = [];
        for (let i = 0; i < M.rows; i++) { const r = []; for (let j = 0; j < M.cols; j++) r.push(cell(i, j)); rows.push(r.join(', ')); }
        const p = textOr(await askText(`det([${rows.join('; ')}] − x × identity(${M.rows}))`), '', () => '');
        if (!p || !hasX(p)) return sorry('t.could-not-draw-the.415b23', 'Could not draw the characteristic polynomial', '固有多項式を描けませんでした');
        const ev = await resultNumbers(m);
        return openPlotWith([p], { zeros: true, range: ev ? around(ev, Math.max(2, (Math.max(...ev) - Math.min(...ev)) * 0.3)) : null });
      }
      // the rows as points
      const rows = [];
      for (let i = 0; i < M.rows; i++) { const r = []; for (let j = 0; j < M.cols; j++) r.push(cell(i, j)); rows.push(r); }
      return plotMatrixRows(rows);
    }
    if (F.eqs) {
      const E = CF.eq, v = (k) => eqSide(k);
      if (E.n > 1) {
        const eqs = [];
        for (let i = 0; i < E.n; i++) eqs.push(v('l' + i) + ' = ' + (v('r' + i) || '0'));
        return plotSystem(eqs, await resultNumbers(solveExpr()));
      }
      const L = v('l0'), R = v('r0') || '0';
      const roots = await resultNumbers(solveExpr());
      const range = roots ? around(roots, Math.max(3, (Math.max(...roots) - Math.min(...roots)) * 0.3)) : null;
      return R === '0' ? openPlotWith([L], { zeros: true, range }) : openPlotWith([L, R], { roots: true, range });
    }
    const f = CF.boxes.f ? g('f') : '';
    const near = async (a, w) => { const x = numberOr(await askNumber(a), NaN, () => NaN); return isFinite(x) ? { x, range: around([x], w) } : null; };
    if (id === 'int') {
      const a = g('a'), b = g('b');
      if (!a && !b) return openPlotWith([f, `integrate(${f})`]);
      const an = numberOr(await askNumber(a), NaN, () => NaN), bn = numberOr(await askNumber(b), NaN, () => NaN);
      if (!isFinite(an) || !isFinite(bn)) return openPlotWith([f]);
      const w = Math.abs(bn - an) * 0.4 || 1;
      return openPlotWith([f], { area: { a, b }, range: around([an, bn], w) });
    }
    if (id === 'diff') {
      const n = g('n'), at = g('at');
      const exprs = [f, n === '1' ? `diff(${f})` : `diff(${f}, x, ${n})`];
      if (!at) return openPlotWith(exprs);
      const p = await near(at, 3);
      if (n === '1') return openPlotWith(exprs, { tangentAt: at, range: p && p.range });
      return openPlotWith(exprs, { marks: [{ x: at, label: 'x = ' + at }], range: p && p.range });
    }
    if (id === 'taylor') {
      // f and its Taylor polynomial (the polynomial as the engine writes it to be typed in), around the center
      const r = await Bridge.send('calc', { expr: F.build(g), opts: engineOpts.value({ grouping: false }), timeout: timeLimit() * 1000, input: true });
      const k = kindOf(r);
      if ((k.kind !== 'value' && k.kind !== 'form') || !r.input) return toast(k.kind === 'novalue' && k.message ? localMessage(k.message) : k.kind === 'absent' && k.why === 'late' ? tr('t.the-taylor-series-took-too.cfe6a8', 'The Taylor series took too long: try a lower degree', 'テイラー展開に時間がかかりすぎました。次数を下げてみてください') : tr('t.could-not-draw-the-taylor.739939', 'Could not draw the Taylor polynomial', 'テイラー多項式を描けませんでした'), 3200);
      const p = await near(g('a'), 3);
      // (the polynomial from its lowest degree up, as the result shows it, without O(…); else as the engine writes it)
      const asc = k.text.replace(/ \+ O\(.*\)$/, '');
      return openPlotWith([f, asc && asc !== k.text ? asc : r.input], { range: p && p.range });
    }
    if (id === 'lim' || id === 'subst') {
      const a = g('a');
      const inf = /∞|infinity|inf\b/.test(a);
      if (inf) return openPlotWith([f], { range: /^[−-]/.test(a) ? ['-60', '0'] : ['0', '60'] });
      const p = await near(a, 5);
      const y = numberOr(await askNumber(F.build(g, CF.dir)), NaN, () => NaN);
      const lbl = id === 'lim' ? tr('t.limit.a69610', 'limit ', '極限 ') + (isFinite(y) ? toDisplay(short(y)) : '') : pairText(p ? p.x : a, y);
      return openPlotWith([f], { range: p && p.range, pts: p && isFinite(y) ? [{ x: p.x, y, label: lbl }] : null, marks: p && !isFinite(y) ? [{ x: a }] : null });
    }
    if (id === 'dsolve') {
      const sol = textOr(await askText(F.build(g)), '', () => '');
      if (!sol || /dsolve|diff\(|[=|]/.test(sol) || hasVar(sol, 'y')) return sorry('t.could-not-draw-the-solution.ef6954', 'Could not draw the solution', '解をグラフにできませんでした');
      if (/(^|[^\p{L}_])C(?![\p{L}\p{Nd}_])/u.test(sol)) return sorry('t.enter-y-0-to-draw-the.33e64d', 'Enter y(0) to draw the solution (the general solution has a constant C)', 'y(0) を入れると解をグラフにできます（一般解は定数 C を含むため）');
      const y0 = numberOr(await askNumber(g('y0')), NaN, () => NaN);
      return openPlotWith([sol], { range: ['-4', '4'], pts: isFinite(y0) ? [{ x: 0, y: y0, label: 'y(0) = ' + toDisplay(short(y0)) }] : null });
    }
  }
  // the rows of a matrix (2 or 3 columns) as points in the 2D or 3D graph
  async function plotMatrixRows(rows) {
    const pts = [];
    for (const r of rows) {
      const v = [];
      for (const c of r) { const x = numberOr(await askNumber(c), NaN, Bridge.noAnswer); if (typeof x === 'string') { toast(x, 2400); return; } v.push(x); } // ((NG-303) no answer is not "not a number")
      if (!v.every(isFinite)) { toast(tr('t.all-elements-must-be-numbers.4decc3', 'All elements must be numbers', 'すべての要素が数値のときに描けます'), 2400); return; }
      pts.push(r.length === 2 ? { x: v[0], y: v[1] } : { x: v[0], y: v[1], z: v[2] });
    }
    if (rows[0].length === 2) openPlotWith([], { points: pts });
    else openPlot3dWith([], { points: pts });
  }
  // the equations of a system in x, y (lines in 2D) or x, y, z (planes in 3D), with the solution
  async function plotSystem(eqs, sol) {
    const v = eqs.length === 2 ? 'y' : 'z';
    const fs = [];
    for (const e of eqs) {
      const t = textOr(await askText(`solve(${e}, ${v})`), '', () => '');
      if (!t || /[=|[\]]|solve/.test(t) || hasVar(t, v)) {
        return toast(eqs.length === 2 ? tr('t.an-equation-cannot-be.c84d28', 'An equation cannot be written as y = …, so it cannot be drawn (a vertical line x = c)', 'y = … の形にできない式（縦の直線 x = 一定 など）があるため描けません')
          : tr('t.an-equation-cannot-be.c40150', 'An equation cannot be written as z = …, so it cannot be drawn', 'z = … の形にできない式があるため描けません'), 3000);
      }
      fs.push(t);
    }
    const ok = sol && sol.length === eqs.length;
    if (eqs.length === 2) return openPlotWith(fs, { range: ok ? around([sol[0]], 5) : null, pts: ok ? [{ x: sol[0], y: sol[1], label: pairText(sol[0], sol[1]) }] : null });
    openPlot3dWith(fs, { range: ok ? around([sol[0]], 3).concat(around([sol[1]], 3)) : null, points: ok ? [{ x: sol[0], y: sol[1], z: sol[2], label: pairText(sol[0], sol[1], sol[2]) }] : null });
  }

  // ---- graphs from everywhere (1.8.4): an expression, an equation, a function or a matrix made in
  // the input field, in the history, in the user's functions or in a form goes to the graph that
  // fits it. graphRoute(text) says what would be drawn (null: nothing), graphOf(text) draws it.
  //  - an expression in x: the 2D graph; in y (with or without x): the 3D graph z = f(x, y)
  //  - y = f(x), f(x) = … (also the other way round): 2D; z = f(x, y), f(x, y) = …: 3D
  //  - an equation in x: its two sides in 2D with their crossing points (as the equation form does)
  //  - an equation in x and y (x² + y² = 4): solved for y by the engine, every solution in 2D;
  //    with z as well (x + y + z = 1): solved for z, in 3D
  //  - a matrix of numbers with 2 or 3 columns ([1 2; 3 4], [[1, 2], [3, 4]]): its rows as points
  // Several functions in one line (sin(x), cos(x)) are drawn together, as in the graph itself.
  function matrixRows(t) {
    const m = parseMatrix(t);
    // typed with single spaces ([1 2; 3 4]): numbers apart by spaces are the columns
    const num = /^[−-]?(?:\d+(?:\.\d*)?|\.\d+)(?:E[−-]?\d+)?$/i;
    if (m && m.rows[0].length === 1 && m.rows.every((r) => r[0].split(/\s+/).every((c) => num.test(c)))) {
      const rows = m.rows.map((r) => r[0].split(/\s+/));
      return rows.every((r) => r.length === rows[0].length) ? rows : null;
    }
    if (m) return m.rows;
    if (!/^\[\s*\[/.test(t) || !/\]\s*\]$/.test(t)) return null; // [[1, 2], [3, 4]]: a list of rows
    const rows = splitTop(t.slice(1, -1), ',');
    if (!rows || !rows.every((r) => /^\[[^[\]]*\]$/.test(r))) return null;
    const out = rows.map((r) => (splitTop(r.slice(1, -1), ',') || []).map((c) => c.trim()));
    return out.length && out[0].length && out.every((r) => r.length === out[0].length) ? out : null;
  }
  function graphRoute(text) {
    let t = normalizeExpr(text || '');
    if (!t || t.length > 500 || t.indexOf('□') >= 0 || /[<>≤≥≠]| to |→|\bsolve\(|dsolve|integrate\([^)]*,|diff\([^)]*,[^)]*,[^)]*,/.test(t)) return null;
    if (t.includes(',')) { // ((2.2.1, NG-235) log x, 2 is one function in the field: with its brackets, as the box of the graph has a comma between two graphs)
      const n = /** @type {any} */ (QalcCore.tree.parse(t));
      let more = false;
      const look = /** @param {any} x */ (x) => { if (x.k === 'call' && x.bare && x.args.length > 1) more = true; QalcCore.tree.mapped(x, look); return x; };
      if (n.k !== 'other' && n.k !== 'refused') look(n);
      if (more) t = QalcCore.typed.typedText(n);
    }
    if (outerParens(t)) t = t.slice(1, -1).trim();
    const rows = matrixRows(t);
    if (rows) return (rows[0].length === 2 || rows[0].length === 3) && rows.every((r) => r.every((c) => !['x', 'y', 'z'].some((v) => hasVar(c, v)))) ? { kind: 'points', rows, three: rows[0].length === 3 } : null;
    if (/[[\]]/.test(t)) return null;
    const vx = (s) => hasVar(s, 'x'), vy = (s) => hasVar(s, 'y'), vz = (s) => hasVar(s, 'z');
    const sides = splitTop(t.replace(/:=/g, '='), '=');
    if (!sides) return null;
    if (sides.length === 1) {
      if (vz(t)) return null;
      if (vy(t)) return { kind: 'f', exprs: [t], three: true };
      return vx(t) ? { kind: 'f', exprs: [t] } : null;
    }
    if (sides.length !== 2 || !sides[0] || !sides[1]) return null;
    const [L, R] = sides;
    // one side names the other: y = …, z = …, f(x) = …, f(x, y) = …
    const named = (a, b) => {
      const head = /^[\p{L}_][\p{L}\p{Nd}_]*\(\s*x\s*(,\s*y\s*)?\)$/u.exec(a);
      if (a === 'y' && vx(b) && !vy(b) && !vz(b)) return { kind: 'f', exprs: [b] };
      if (a === 'z' && (vx(b) || vy(b)) && !vz(b)) return { kind: 'f', exprs: [b], three: true };
      if (head && !vz(b) && (head[1] || !vy(b)) && (vx(b) || vy(b))) return { kind: 'f', exprs: [b], three: !!head[1] };
      return null;
    };
    const n = named(L, R) || named(R, L);
    if (n) return n;
    const e = L + ' = ' + R;
    if (vz(e)) return (vx(e) || vy(e)) ? { kind: 'solve', eq: e, v: 'z', three: true } : null;
    if (vy(e)) return { kind: 'solve', eq: e, v: 'y' };
    return vx(e) ? { kind: 'sides', L, R } : null;
  }
  async function graphOf(text) {
    const g = graphRoute(text);
    if (!g) return false;
    if (g.kind === 'points') { await plotMatrixRows(g.rows); return true; }
    if (g.kind === 'f') { if (g.three) openPlot3dWith(g.exprs); else openPlotWith(g.exprs); return true; }
    if (g.kind === 'sides') {
      const roots = await resultNumbers(`solve(${g.L} = ${g.R}, x)`);
      const range = roots ? around(roots, Math.max(3, (Math.max(...roots) - Math.min(...roots)) * 0.3)) : null;
      if (g.R === '0') openPlotWith([g.L], { zeros: true, range }); else openPlotWith([g.L, g.R], { roots: true, range });
      return true;
    }
    // solved for y (2D) or z (3D): one solution, or a list of them ("[√(4 − x²)  −√(4 − x²)]")
    const s = textOr(await askText(`solve(${g.eq}, ${g.v})`), '', () => '');
    const m = s && parseMatrix(s);
    const fs = !s || /solve|[=|<>]/.test(s) ? null : m ? [].concat(...m.rows) : [s];
    if (!fs || !fs.length || fs.some((f) => hasVar(f, g.v))) {
      toast(g.three ? tr('t.this-equation-cannot-be.9e0bef', 'This equation cannot be written as z = …, so it cannot be drawn', 'z = … の形にできない式なので描けません')
        : tr('t.this-equation-cannot-be.d46d78', 'This equation cannot be written as y = …, so it cannot be drawn (a vertical line x = c, for example)', 'y = … の形にできない式なので描けません（縦の直線 x = 一定 など）'), 3000);
      return true;
    }
    if (g.three) openPlot3dWith(fs.slice(0, 4)); else openPlotWith(fs.slice(0, 6));
    return true;
  }
  // the name of the graph that graphRoute chose, for a menu
  const graphLabel = (g) => (g.kind === 'points' ? (g.three ? tr('t.draw-as-points-3d-graph.557153', 'Draw as points (3D graph)', '点としてグラフに描く（3D）') : tr('t.draw-as-points-2d-graph.112811', 'Draw as points (2D graph)', '点としてグラフに描く（2D）'))
    : g.three ? tr('t.draw-a-3d-graph.c279f5', 'Draw a 3D graph', '3D グラフにする') : tr('t.draw-a-graph.aa4cd0', 'Draw a graph', 'グラフにする'));

  // ---- 📈 next to the input field: the graph of what is typed (graphRoute)
  const plotBtnEl = $('#plotbtn');
  plotBtnEl.addEventListener('pointerdown', (e) => e.preventDefault());
  plotBtnEl.addEventListener('click', () => { vibrate(); graphOf(exprEl.value); });
  function plottable(t) {
    return !!graphRoute(t);
  }

  // ---- □: a box of a template to be filled in, in the input field ("Next box" goes to the next one)
  const nextBoxEl = $('#nextbox');
  nextBoxEl.addEventListener('pointerdown', (e) => e.preventDefault());
  nextBoxEl.addEventListener('click', () => { vibrate(); selectBox(true); });
  // "Next box ▶" is shown when there is a □ to fill in, or when the caret can step out of parentheses
  // ((2.5.0) the last number of the expression chosen with one tap, to be typed over: 12 + 345678 to 12 + 9 was ⌫ six times. In the row of ↶, which is there already: the history does not
  // move while a number is typed. Not for a number of one or two digits, nor one alone in the field (AC))
  const lastNumB = el('b'), lastNumEl = el('button', { class: 'undo lastnum', id: 'lastnum', type: 'button', hidden: true, 'aria-label': tr('t.select-the-last-number.9d8c44', 'Select the last number', '最後の数を選ぶ') }, el('span', { class: 'ln-w', text: tr('t.last-number.62c271', 'Last number', '最後の数を選ぶ') }), ' ', lastNumB);
  function lastNumberAt() {
    const v = exprEl.value, r = kept || exprEl.selectionStart !== exprEl.selectionEnd || exprEl.selectionEnd < v.trimEnd().length ? null : QalcCore.typed.lastNumber(v, commaMode);
    return r && r[1] - r[0] > 2 && /[^\s+\-−(]/.test(v.slice(0, r[0])) ? r : null;
  }
  nextBoxEl.before(lastNumEl);
  lastNumEl.addEventListener('pointerdown', (e) => e.preventDefault());
  lastNumEl.addEventListener('click', () => {
    const r = lastNumberAt();
    if (!r) return;
    vibrate(); focusExpr();
    exprEl.setSelectionRange(r[0], r[1]); lastNumEl.hidden = true;
    if (!mlOn() || editTarget) return;
    let n = 0; // (the textbook input: each figure and the point is one place)
    for (const c of Array.from(ML.el.getValue('latex')).reverse()) if (/[\d.,]/.test(c)) n++; else if (!'{}'.includes(c)) break;
    if (n) ML.el.selection = { ranges: [[ML.el.lastOffset - n, ML.el.lastOffset]] };
  });
  // (no room for all: "Variables 3" gives its place while the number is typed, then the words are cut short)
  function lastNumRoom() {
    const row = lastNumEl.parentElement; if (!row) return; // (a page without its rows: the tests in Node)
    row.classList.remove('no-vars', 'num-short', 'num-none');
    for (const c of ['no-vars', 'num-short']) if (!lastNumEl.hidden && Array.from(row.children).some((x) => { const q = x.getBoundingClientRect(), w = row.getBoundingClientRect(); return q.width && (q.right > w.right + 1 || q.left < w.left - 1); })) row.classList.add(c);
    // ((2.6.0) in the natural display the button took the place of the expression: 1234 + 5678 was seen as …8 at 360 px. The number alone; and where the expression is whole without it, or has less than 130 px beside it ("……" of 123456789012.34 + …), no button: a tap on the number chooses it)
    const cut = () => !lastNumEl.hidden && !!lastNumEl.closest('.natural') && !mathEl.hidden && mathEl.scrollWidth > mathEl.clientWidth + 1;
    if (cut()) { row.classList.add('num-short'); const w = mathEl.clientWidth; if (cut()) { row.classList.add('num-none'); if (w >= 130 && mathEl.scrollWidth > mathEl.clientWidth + 1) row.classList.remove('num-none'); } } // num-ok: draw
  }
  if (typeof MutationObserver === 'function') new MutationObserver(lastNumRoom).observe(lastNumEl.parentElement, { subtree: true, attributes: true, attributeFilter: ['hidden'] }); // (a button of the row comes or goes)
  onScreen(0.5, lastNumRoom); // (turned: the words of the button first, then the display (1) moves to its caret in the room that is left; the other way round its end was cut, SS03)
  function updateNextBox() { QC.ends.show(); QC.offers.update(); const box = exprEl.value.indexOf('□') >= 0; nextBoxEl.hidden = !box && !beforeClose(); if (!nextBoxEl.hidden) nextBoxEl.textContent = !box && KM.isNew() ? tr('t.leave-box.35f736', 'Leave box ▶', '枠の外へ ▶') : tr('t.next-box.c1152f', 'Next box ▶', '次の欄 ▶'); const at = nextBoxEl.hidden ? lastNumberAt() : null; const t = at ? exprEl.value.slice(at[0], at[1]) : '', n = t.length > 9 ? t.slice(0, 4) + '…' + t.slice(-3) : t, other = !!t && lastNumB.textContent !== n; if (other) lastNumB.textContent = n; lastNumEl.hidden = !at; if (other) lastNumRoom(); } // ((2.5.1, D-250) which number it is: in a short row the number alone, without the words)
  // the caret is right before a ")" (the last box of a template was filled in: (1)/(3|))
  function beforeClose() {
    const p = exprEl.selectionEnd;
    return exprEl.selectionStart === p && /^\s*\)/.test(exprEl.value.slice(p));
  }
  // selects the next □ after the caret (from the end back to the start); with no □ left, the caret
  // goes out of the parentheses it is in, so that what follows comes after the fraction (or function)
  function selectBox(fromCaret) {
    const v = exprEl.value;
    let i = v.indexOf('□', fromCaret ? exprEl.selectionEnd : 0);
    if (i < 0) i = v.indexOf('□');
    if (i < 0) {
      if (!fromCaret || !beforeClose()) return false;
      const p = exprEl.selectionEnd + /^\s*\)/.exec(v.slice(exprEl.selectionEnd))[0].length;
      exprEl.setSelectionRange(p, p);
      exprChanged();
      focusExpr();
      return true;
    }
    exprEl.setSelectionRange(i, i + 1);
    exprChanged();
    focusExpr();
    return true;
  }

  // ============================================================ history
  function firstPart(result) { return QalcCore.value.firstPart(result); }
  // (1.16.0) "#n" in an expression: the answer of line n, in the calculation notes (n: the line's place, feature/notes-table)
  // and in the history (n: the line's own number, feature/hist-excel). get(n) gives the value in the engine's form, or
  // { error } (n is "?" for a line of the notes that was deleted). The engine itself reads "#" as the start of a comment, so
  // every expression with a reference is expanded before it goes to the engine.
  // ((2.1.0, fix/hist-csv-refs, B-10 A05) numbers of up to 9 digits: the history's numbers keep growing (the lines go, their numbers stay),
  // and #1000000 was left as it was until then, sent to the engine, which reads "#" as the start of a comment (2 + #1000000 was 2 +)
  const LINE_REF = /#(\d{1,9}|\?)(?!\d)/g;
  // ((2.2.0, ChatGPT's 2nd review, QRF-64) what is in quotes ("…", '…') is text, not a reference: "#1" and "ans" in a text stay as they
  // are when #n and ans are found, put in, renumbered (clear and its Undo, a file read, the notes) or said to be gone. Until then
  // "ans" + "#1" + #1 was "(23)" + "(23)" + (23), and "#99" alone said that there is no line #99. referenceParts(s, f): f on the parts
  // outside quotes; referenceText(s): s with what is in quotes made spaces (for finding); replaceRefs(s, f): #n outside quotes replaced
  // ((2.2.1 stage 4, K7) the texts in quotes as the one reading of the core reads them (QalcCore.lex, as the engine: a quote right after a
  // value is the unit of feet or inches, 5'3" and x'). Until then any two quotes made a text here: in 5'3" + #1 + 2' the #1 was hidden)
  function referenceParts(s, convert) { return QalcCore.lex.mapOutsideTexts(s, convert); }
  function referenceText(s) { return QalcCore.lex.outsideTexts(s); }
  function replaceRefs(s, f) { return referenceParts(s, (t) => t.replace(LINE_REF, f)); }
  // ((K7) the references of the core's reading: #n with at most 9 digits, as LINE_REF; a longer one is no line (expandLineRefs says so))
  const lineRefs = (e) => QalcCore.lex.refsIn(e).filter((n) => n === '?' || n.length <= 9).map((n) => (n === '?' ? '?' : Number(n))); // num-ok: index (the number of a line)
  function expandLineRefs(expr, get) {
    // ((2.1.0, B-10 A05) "#" with more digits than a number of a line can have: no such line, never sent to the engine as a comment)
    const long = /#(\d{10,})/.exec(referenceText(expr));
    if (long) return { expr: String(expr), error: trf('t.there-is-no-line-numbered.d1d0b5', 'There is no line numbered #{0}', '#{0} という番号の行はありません', long[1]), notes: [] };
    let error = '';
    const out = replaceRefs(String(expr), (all, k, at, str) => {
      if (error) return '0';
      // (1.16.0, the review of 11-24 (4), H6) "#1.5" was (100).5 = 50 without a word. ((2.1.0, A04) The expression here is in the
      // engine's form (normalizeExpr: toInternal), where the decimal sign is always "." and "," is between arguments: max(#1;2) typed
      // with the decimal comma is max(#1,2) here, and was refused as "#1 has “,” right after it". The sign said is the one typed)
      const nx = str[at + all.length];
      if (nx === '.' && /\d/.test(str[at + all.length + 1] || '')) { error = trf('t.has-right-after-it.0c2f47', '#{0} has “{1}” right after it', '#{0} のすぐ後に「{1}」があります', k, NF.dec); return '0'; }
      const v = get(k === '?' ? '?' : Number(k));
      if (v && typeof v === 'object') { error = v.error; return '0'; }
      return '(' + v + ')';
    });
    if (error) return { expr: out, error, notes: [] };
    const ef = engineForm(out); // (1.16.0, the reviews of 11-24 (5), (6): G2, G5, G6, G7, G9, W1–W5)
    return { expr: ef.expr, error: ef.error, notes: ef.notes };
  }
  // ((2.2.1, refactor/one-refs-221, R15) the one place where #n and ans (ans2 …) of an expression become the answers they are. h: the line of the history it
  // is (being edited, worked out again, asked about): its ans are the lines it was made with (ansAt), its approximate decimals (unc) get their width, and an
  // ans whose line is gone stops it. No line: a new one; its ans stay ans, the engine's own, which has every digit (ansPutIn: put in, for what is asked after
  // that ans has changed, and for Giac, which has none). own: the number that #n must be below; uses: what the engine reads in it, when it was asked just now. Until then three ways, each with a part
  // of this (expandHistRefs; withAns with ansGone before it; editRefs), and who took one of them left out the rest (MM-1, FM-2, DL-a, QRF-53, 56)
  // ((2.0.0, 0-B) prec: the digits it is worked out with (the setting); approx: the approximate lines it used, for settleUnc)
  // ((2.2.1, NG-427) log #1, 2: read before the answer is put in, log(#1, 2), as log 8, 2 is; the answer in its brackets, log (8), 2, closed the function, and the 2 was left beside it)
  const bareOfRefs = (expr) => { const r = QalcCore.tree.takesAnswer(expr) ? engineForm(expr) : null; return r && !r.error ? r.expr : expr; };
  // ((2.2.1, NG-349) values put in for names (the notes, the formula of one's own): each name first as a line that is not there, #9000001 …, and the expression read so, before
  // they are put in: ln x² with x = 3 is ln(3²), as in the field; ln (3)² is (ln 3)². value(v, before, after): the text of it
  Bridge.putNames = (text, put, value) => {
    return replaceRefs(bareOfRefs(text), (all, k, at, str) => (k > 9000000 && k <= 9000000 + put.length ? value(put[k - 9000001], str.slice(0, at), str.slice(at + all.length)) : all)); // num-ok: index
  };
  // ((2.3.0, NG-352) a formula of one's own (C = 2πr) as the question for the quantity find: the values (for the engine) in the places of the others, which are found by the
  // reading that asked for them (functions.quantities). Two readings of the names did not agree: πr was asked for as one letter, and m(a + b) had no m)
  Bridge.formulaOf = (eq, find, values) => {
    const vals = [], put = (side) => {
      const t = normalizeExpr(side);
      let s = '', i = 0;
      for (const q of QalcCore.functions.quantities(t)) {
        if (q.name !== find && !Object.prototype.hasOwnProperty.call(values, q.name)) continue;
        s += t.slice(i, q.a) + (q.name === find ? 'x' : '#' + (9000000 + vals.push(values[q.name]))); i = q.b;
      }
      return Bridge.putNames(s + t.slice(i), vals, (v) => v);
    };
    return 'solve((' + eq.split('=').map(put).join(') = (') + '), x)';
  };
  /** @param {{ h?: any, own?: number, uses?: any }} at */
  // ((2.3.0, NG-172) for a line worked out again, in the angle unit of that line; else in the one of now)
  const resolveRefs = (expr, at, prec) => QalcCore.value.inUnit(String((at.h && at.h.angle) || ''), () => refsPut(expr, at, prec));
  // an exact answer put in as a value and not as what was typed, 1 × (5): the engine does not tell what is as it was typed, and ansπ (2.3.1, UW02) and #1π (D-195)
  // were 15.7… with no 5π. One with a unit or a name in it as it is
  const asValue = (v) => (/^(?:[\d.\s()+*×·/÷^π−-]|pi|sqrt)+$/.test(v) ? '1*(' + v + ')' : v);
  /** @param {{ h?: any, own?: number, uses?: any }} at */
  function refsPut(expr, at, prec) {
    const used = [], notValue = (d, n) => trf('t.defines-a-function-not-a.2d0abc', '#{0} defines a function, not a value. Type {1}, for example', '#{0} は関数の定義で、値ではありません。たとえば {1} と入れてください', n, toDisplay(d.name + '(' + d.args.split(/[,;]/).map((_, k) => k + 3).join(', ') + ')')), pr = prec || curPrecision(), h = at.h || null, i = h ? history.indexOf(h) : history.length, own = at.own || (h ? h.n : histNo + 1);
    const letters = QalcCore.write.lettered(expr); // (numbers and signs alone, #1 + 1, #2 ÷ 3: nothing in them that the engine leaves as it was typed)
    const cannot = (n, h) => ({ error: madeFunction(h) ? notValue(madeFunction(h), n) : trf('t.the-answer-of-cannot-be-used.9e0bd0', 'The answer of #{0} cannot be used in a calculation (too long, or text)', '#{0} の答えは計算に使えません（長すぎる・文字）', n) });
    const rx = expandLineRefs(bareOfRefs(expr), (n) => {
      const line = n === '?' ? null : history.find((x) => x && x.n === n);
      // (1.16.0, H7) a number never given (#999): no line has that number; one given before: the line was deleted
      if (!line && n !== '?' && n > histNo) return { error: trf('t.there-is-no-line-numbered.d1d0b5', 'There is no line numbered #{0}', '#{0} という番号の行はありません', n) };
      if (!line) return { error: trf('t.that-line-is-no-longer-in.4ab28b', '#{0}: that line is no longer in the history', '#{0}：その行は履歴にありません（消されました）', n === '?' ? '?' : n) };
      if (own && n >= own) return { error: trf('t.is-not-a-line-above-this-one.4729a8', '#{0} is not a line above this one', '#{0} はこの行より上の行ではありません', n) };
      const rv = rowValue(line, pr), a = rv.approx;
      if (a) { if (!used.some((x) => x.label === a.label)) used.push(a); return a.text; }
      const v = QalcCore.result.operandText(rv.op);
      return v === null ? cannot(n, line) : v.length <= 1000 && (letters || /pi|sqrt/.test(v)) ? asValue(v) : v;
    });
    rx.approx = used;
    rx.error = rx.error || (h ? ansGone(expr, i, at.uses) : noAnsYet(expr) || ansUses(expr).map((d) => history[ansNowAt(d)]).filter((p) => madeFunction(p)).map((p) => cannot(p.n, p).error)[0]);
    // ((NG-734) a new line whose ans has a width of its own (5 ± 0.1): put in as #n is; ans × 3 of the engine's own ans is shown by it as 15, without the ±
    if (!rx.error && !h) rx.expr = putAns(rx.expr, (n) => { const k = ansNowAt(n), v = k >= 0 && QalcCore.value.ofRow(history[k]); return v && (QalcCore.value.measured(v) || QalcCore.value.isTurned(history[k])) ? k : -1; }, pr, used);
    if (rx.error || !h) return rx;
    rx.expr = applyUnc(putAns(rx.expr, (n) => ansIdx(i, n), pr, used, false, true), h.unc);
    return rx;
  }
  // the ans words of expr (read by QalcCore.lex, as the engine reads them: ans² is ans squared) as the answers of their lines (at(n): the index of the line of
  // ans, ans2 …), an approximate one with its width and put into used; an ans with no line stays. ((2.2.0, QRF-55) a long exact line: its exact form kept
  // for this session (bigExact), as #n of it
  // ((2.2.2, NG-439) inner: an approximate line with no exact form as the engine has it (Bridge.innerAns: every digit it keeps), not as it is shown)
  // ((2.3.1, UW02) asAns: an exact number as the engine takes its own ans, a value and not what was typed, 1 × (5): what is as it was typed is not told, and ansπ worked out again was 15.7… with no 5π, ans + 1 after
  // 5π 16.7… A value with a unit or a name in it as it is
  function putAns(expr, at, prec, used, inner, asAns) {
    if (!ansUses(expr).length) return expr;
    return referenceParts(bareOfRefs(expr), (t) => QalcCore.lex.replaceAns(t, (n, m) => {
      const k = at(n), p = k >= 0 ? history[k] : null, rv = p ? rowValue(p, prec) : null, own = inner && rv && rv.approx ? Bridge.innerAns.get(p) : '', a = own ? null : rv && rv.approx, v = own ? own : a ? a.text : rv ? QalcCore.result.operandText(rv.op) : null;
      if (a && !used.some((x) => x.label === a.label)) used.push(a);
      return v === null ? m : '(' + (asAns && !a ? asValue(v) : v) + ')';
    }));
  }
  // ((2.2.1, NG-604, NG-605) a new line with its ans put in. For what is asked after its first answer: the engine's ans is that answer by then (more digits for a
  // lost one, an integral asked another way, the notes: 2, ans × ∫ x⁹⁰ ln(1 + x) dx "lost its digits" with 1,380 too); and for Giac, which has no ans
  // (laplace(ans × t), ∫ sin(ans x)/x dx could not be worked out, with #1 they were)
  const ansPutIn = (expr, prec) => putAns(expr, ansNowAt, prec || curPrecision(), []);
  // ((2.2.2, NG-439) the value the engine gave with an answer (the event "ans"), for a line whose answer is that one: not what was worked out another way after it (refuse)
  Bridge.innerAns = (() => {
    const m = new WeakMap(); // cache-ok: state (the session)
    return { set: (h, v) => { if (!m.has(h)) m.set(h, { v: v.length <= 8000 ? v : '', src: h.result }); }, refuse: (h) => m.set(h, { v: '', src: '' }), get: (h) => { const c = m.get(h); return c && c.src === h.result ? c.v : ''; } };
  })();
  // ((2.2.2, NG-439) a definition keeps the answers it uses as they are now: ans is another one after the next calculation, and the engine kept the word (1/3, kk := ans × 2,
  // then 5: kk was 10, not 2/3; g(x) := x × ans too). name = … has always kept the value. What cannot be written in it (a text, or too long): a variable gets its value from
  // the engine, as with "="; a function is refused
  // (whether e defines something with an ans in it)
  Bridge.definesAns = (e) => !QalcCore.engine.isAutoSafe(e) && ansUses(ansApart(e)).length > 0;
  const isOwnName = (w) => Array.from(QalcCore.symbols.givenNames()).includes(w);
  const ansApart = (e) => QalcCore.vars.ansApart(e, isOwnName);
  function ansFixed(typed) {
    const expr = ansApart(typed), { name, kept, body, saves } = QalcCore.vars.nameAndBody(expr);
    if (kept) return { expr: typed }; // (name = …: the engine's own way)
    const near = [], out = putAns(expr, ansNowAt, curPrecision(), near);
    const fits = (t) => !ansUses(t).length && Array.from(t).length <= QalcCore.engine.MAX_DEF_INPUT;
    if (fits(out) && !near.length) return { expr: out };
    // (an approximate answer: worked out by the engine from the ans it has, all its digits, as after "=", unless another name of the user's in it is to stay a name)
    const byEngine = name && !saves ? { expr: 'save((' + body + '), "' + name + '", "Temporary", "", 1)' } : null;
    if (byEngine && !QalcCore.lex.namesIn(body).some(isOwnName)) return byEngine;
    const inner = putAns(expr, ansNowAt, curPrecision(), [], true);
    return fits(inner) ? { expr: inner } : byEngine || ansNot(expr);
  }
  function ansNot(expr) {
    const no = history[ansNowAt(ansUses(expr)[0])];
    return { error: trf('t.the-answer-of-cannot-be-used.9e0bd0', 'The answer of #{0} cannot be used in a calculation (too long, or text)', '#{0} の答えは計算に使えません（長すぎる・文字）', no ? no.n : '?') };
  }
  {
    const send = Bridge.send, field = { calc: 'expr', define_func: 'expr', define_var: 'value' };
    Bridge.send = (cmd, p) => {
      const k = field[cmd]; let t = k && p ? p[k] : null;
      if (typeof t === 'string' && t.length > 9000 && (cmd === 'define_func' || (cmd === 'calc' && madeFunction({ expr: t })))) { const d = QalcCore.vars.digitsKept(t); if (d !== t) p = Object.assign({}, p, { [k]: t = d }); } // (FD-E6)
      if (typeof t !== 'string' || !(cmd === 'calc' ? Bridge.definesAns(t) : ansUses(ansApart(t)).length)) return send(cmd, p);
      const own = cmd === 'calc' ? '' : putAns(ansApart(t), ansNowAt, curPrecision(), [], true), f = cmd === 'calc' ? ansFixed(t) : ansUses(own).length ? ansNot(ansApart(t)) : { expr: own };
      return f.error ? Promise.resolve({ ok: false, code: 'ref', error: f.error, messages: [] }) : send(cmd, Object.assign({}, p, { [k]: f.expr }));
    };
  }
  // #n only, below the number own (a new line)
  function expandHistRefs(expr, own, prec) { return resolveRefs(expr, { own }, prec); }
  // ((2.2.1, fix/refs-gate-221, RG-1) #n in any request of the page: the answer of that line put in here, the one place. "=", the preview and the
  // lines of the history put it in before (nothing is left for this); a box of a tool, of a shape, of a definition did not, and the engine reads
  // # as the start of a comment: #1 km in the converter was 0 mi, with no word. A line that is gone: the message, and nothing is sent.
  // calc: an approximate line with its uncertainty, the answer settled as after = (settleUnc); any other request: its decimal
  {
    const send0 = Bridge.send;
    // ((2.3.0, NG-577) a name with a ± of its own in it: the engine shows the ±, as of one typed (2 a with a = 5 ± 0.1 was 10)
    const send = (cmd, p) => send0(cmd, cmd === 'calc' && definedVars.spread && p && p.opts && typeof p.expr === 'string' && p.expr.length < 5000 && QalcCore.asks.spread(p.expr, p.expr) ? Object.assign({}, p, { opts: Object.assign({}, p.opts, { spread: true }) }) : p);
    Bridge.send = (cmd, p) => {
      const has = (t) => typeof t === 'string' && QalcCore.lex.refsIn(t).length > 0;
      const keys = p && typeof p === 'object' ? Object.keys(p).filter((k) => k !== 'name' && [].concat(p[k]).some(has)) : [];
      if (!keys.length) return send(cmd, p);
      const q = Object.assign({}, p), prec = p.opts && Number(p.opts.precision), refs = []; // num-ok: count
      let error = null;
      const put = (t) => {
        if (!has(t)) return t;
        const rx = expandHistRefs(t, histNo + 1, prec);
        error = error || rx.error;
        refs.push(...rx.approx);
        return cmd === 'calc' ? rx.expr : rx.approx.reduce((e, a) => e.split(a.text).join(a.plain), rx.expr);
      };
      for (const k of keys) q[k] = Array.isArray(p[k]) ? p[k].map(put) : put(p[k]);
      if (error) return Promise.resolve({ ok: false, code: 'ref', error, messages: [] });
      const r = send(cmd, q);
      return cmd === 'calc' && refs.length ? Promise.resolve(r).then((x) => settleUnc(x, q.expr, p.expr, refs, prec)) : r;
    };
  }
  // ((2.2.1 stage 4, K1: §2.1 of ChatGPT's plan, moved out of expandHistRefs as it was) what a line gives the next calculation, one
  // decision: op, a QalcCore.result Operand. A long exact answer: its expression, worked out again with the same answer (HT-2); an
  // approximate line with no exact form: its decimal with its uncertainty (0-B; approx: what refApprox gives, for settleUnc); else the
  // exact form the engine gave (insertText), as a decimal when it is one; none when the line is shortened or its answer is a text
  // ((2.2.1, NG-738) whether a C in the answer of the line is the constant of an integral, of this line or of the one that is its ans; else it is coulombs
  function hasConstant(h, deep = 0) {
    const t = String(h.expr || ''), i = history.indexOf(h);
    return QalcCore.asks.constantIn(t) || (deep < 20 && QalcCore.lex.ansIn(t).some((n) => { const k = i >= 0 ? ansIdx(i, n) : -1; return k >= 0 && hasConstant(history[k], deep + 1); }));
  }
  // ((2.6.0, FD-E5) the line that defines a function (its head), or null: the engine tells its text, "\\x^2", and #1 + 1 was “"\\x^2" + 1”, 1/3 a date
  const madeFunction = (h) => { const e = String((h && h.expr) || ''), d = e.includes(':=') ? QalcCore.names.defines(e) : null; return d && d.sign === ':=' && d.args !== null ? d : null; };
  /** @returns {{ op: import('../../core/src/result.ts').Operand, approx: ReturnType<typeof refApprox> }} */
  function rowValue(line, pr) {
    if (madeFunction(line)) return { op: QalcCore.result.noOperand('text'), approx: null };
    const R = QalcCore.result, bx = QalcCore.value.forUnit(QalcCore.vars.unitsKept(bigGet(line)), line);
    if (bx) return { op: R.exactOperand(bx), approx: null };
    const v = insertText(line), a = refApprox(line, pr), one = a ? a.text.split('±') : [];
    // (one approximate decimal, or a value with some in it: 1.13 m)
    if (a) return { op: one[0] === a.plain ? { kind: 'approx', center: a.plain, radius: one[1], digits: a.p } : R.exactOperand(a.text), approx: a };
    const t = v ? v.replace(/^\((.*)\)$/, '$1') : '';
    return { op: v ? R.exactOperand(QalcCore.value.ownSpread(hasConstant(line) ? QalcCore.answer.constantKept(t) : t)) : R.noOperand(line.cut || line.big ? 'cut' : 'text'), approx: null };
  }
  // Text to insert when a history result is reused. Normally the engine's exact text ("7/3"
  // where the screen shows "2 + 1/3 ≈ 2.333333333", "255" for a result shown as 0xFF), in
  // parentheses unless it is a single number or name. Returns null when it cannot be reused.
  // (at: the line that it is worked out for, in the angle unit of that line; none: in the one of now, NG-172)
  // (insertText: qc-num.js)
  function wrapValue(t) { return QalcCore.value.wrapValue(t); }
  // ((2.1.0, fix/price-shown-value, B-10 R6-06, J6-02) a line kept from a tool shown rounded: what is shown, what the next calculations use
  // (#n), and how the amount was rounded as its purpose ("Shown 1,600円 · the next calculations use 1,648円 · 1円未満は切り捨て")
  function shownRoundNote(h) {
    if (!h || !h.shownRound || !h.input) return '';
    const unit = String(h.result).endsWith('円') ? '円' : ''; // reply-ok: the unit of a money tool's line
    const used = (APPROX_DEC.test(h.input) ? groupedNum(h.input.replace(/^−/, '-')) : toDisplay(QalcCore.vars.ownTyped(h.input))) + unit;
    const how = roundHowText(h.round);
    return '\n' + trf('t.shown-the-next-calculations.14984a', 'Shown {0} · the next calculations use {1}', '表示 {0} ／ 次の計算 {1}', displayText(h.result), used) + (how ? (LANG === 'ja' ? ' ／ ' : ' · ') + how : '');
  }
  // how an amount kept was rounded as its purpose, in the language of now: { m: 'down' | 'near' | 'up', step: '1' | '0.01', cur: 'JPY' }
  function roundHowText(r) {
    if (!r || !/^(down|near|up)$/.test(r.m) || !/^(1|0\.0{0,5}1)$/.test(String(r.step)) || !/^[A-Z]{3}$/.test(String(r.cur))) return '';
    const s = toDisplay(String(r.step)) + (r.cur === 'JPY' && LANG === 'ja' ? '円' : ' ' + r.cur);
    return r.m === 'down' ? trf('t.rounded-down-to.271f8d', 'Rounded down to {0}', '{0}未満は切り捨て', s) : r.m === 'up' ? trf('t.rounded-up-to.146e30', 'Rounded up to {0}', '{0}未満は切り上げ', s) : trf('t.rounded-to-the-nearest.e5ad90', 'Rounded to the nearest {0}', '{0}未満は四捨五入', s);
  }
  // for history saved by older versions, which has only the displayed text
  function legacyInsertText(h) { return QalcCore.value.legacyInsertText(h); }
  // ((2.0.0, 0-A-2) an approximate value with no exact form (a numerical integral, a root found by search …: the engine gives its decimal,
  // with only the digits it is sure of) is used as that decimal give or take half a unit of its last digit, so that an answer made from it
  // is ≈ and shows no more digits than it can be sure of. The expression shown keeps the plain decimal; the engine gets "(0.78343051±5E-9)".
  const APPROX_DEC = QalcCore.value.APPROX_DEC;
  // the decimal of a value that is approximate with no exact form, or '' ("0.78343051" for "0.78343051", '' for "3/7", "√(2)" or "5")
  function approxDecimal(text, approx) { return QalcCore.value.approxDecimal(text, approx); }
  // ((2.2.1, refactor/kept-values-221) a value kept for the next calculation (#n, ans, M+, RPN, a line edited or worked out again, the tools): what it is,
  // exact or how far right, is told in one place, QalcCore.value (Kept: ofRow, ofItem; answered, replied: what a line keeps of an answer; forEngine: what the
  // engine is given of it). Here is only what has to be asked of the engine
  // an answer that came without its two ends (nothing kept as ans): how far the value of ex may be from dec is asked, when dec has fewer digits than asked for
  async function sureZeros(dec, ex, opts, ms, shown) {
    const row = { approx: true, prec: Number(opts.precision) || curPrecision() }; // num-ok: count
    const one = ms >= 200 ? QalcCore.value.oneSpread(dec, shown) : ''; if (one) return QalcCore.value.spreadBack(dec, await endsOf(one, ex, opts, ms)) || dec;
    if (!QalcCore.value.asksFar(dec, row) || ms < 200) return dec;
    return QalcCore.value.replied(dec, await farFrom(dec, ex, opts, ms), row).input;
  }
  // ((2.3.2, ER-3) the two ends of the value of ex, 1.67±0.12 m, as the event "ans" tells them: in the unit of what is kept (one: 1 m)
  async function endsOf(one, ex, opts, ms) {
    const u = Bridge.treeForm(one), e = u && !u.refused ? '((' + ex + ')/(' + u.expr + '))' : '', r = e ? await lineAgain('[lowerEndpoint(' + e + '), upperEndpoint(' + e + ')]', Object.assign({}, opts, { approx: 'approx', fraction: 'decimal', base: 10 }), ms) : null;
    return came(r) ? QalcCore.width.endsTold(lastForm(String(r.result))) : '';
  }
  async function endsOfEach(answer, ex, opts, row) { const q = QalcCore.value.endsAsked(answer, ex), r = q ? await lineAgain(q, Object.assign({}, opts, { approx: 'approx', fraction: 'decimal', base: 10 }), 2000) : null; return came(r) ? QalcCore.value.endsGiven(answer, lastForm(String(r.result)), row) : null; } // (ER-18: a list, a complex number)
  // how far the value of ex may be from the decimal dec, both its ends taken: a decimal, or '' when the engine does not say
  async function farFrom(dec, ex, opts, ms) {
    try {
      // ((NG-126) how far the value may be from dec itself, not from its middle: dec may be rounded, 2.631869608418 of 2.63186960841805 ± 5E−15. Until then
      // it got zeros that were not sure, and #n worked out again with more digits did not agree with it)
      const r = await lineAgain('upperEndpoint(abs((' + ex + ')-(' + dec.replace(/−/g, '-') + ')))', Object.assign({}, opts, { approx: 'approx', fraction: 'decimal', base: 10 }), ms);
      return came(r) ? approxDecimal(lastForm(String(r.result)), true) : '';
    } catch (e) { return ''; }
  }
  // half a unit of the last digit of a decimal: "0.78343051" → "5E-9", "12" → "5E-1", "1.25E7" → "5E4"
  function halfUlp(dec) { return QalcCore.value.halfUlp(dec); }
  // ((2.2.1, the reviewer's whole review of 12-21, CW-1) the value to keep of an answer of the engine (the memory keys): what the next
  // calculation needs, as a line of the history keeps it, not the answer shown. Its exact form (r.input: 2^(3/10), 1/3), or the decimal of
  // an approximate value give or take half a unit of its last digit (0.78343051±5E-9, as #n puts an approximate line in); only without
  // r.input (an exact form not worked out in time), the answer shown, with its ± when approximate. An answer to an expression with the
  // ± of such a value has its digits that are right (settleUnc). '' when there is no value. Until then the memory kept the answer shown:
  // 2^0.3 M+ kept 1.23114441334492, and MR^10 was ≈ 8.00000000000024 (8 with #n); an approximate value had no ±, and what was worked
  // out from it was shown "="
  async function keptValue(r, engineExpr, shownExpr, opts, refs) {
    settleUnc(r, engineExpr, shownExpr, refs || [], curPrecision());
    if (!r || !r.ok || !r.result) return '';
    const truth = QalcCore.value.truthOf(r.result); if (truth) return truth;
    const own = typeof r.input === 'string' && r.input && !hasAns(r.input) && !QalcCore.value.widthLost(r.result, r.input, opts.base), form = QalcCore.value.shownForm(String(r.result), own ? r.input : ''), row = { result: form.result, base: 10, approx: r.approx || form.approx, prec: curPrecision(), expr: shownExpr }; // reply-ok: the value kept
    const sol = own ? QalcCore.value.solutions(r.result, r.input, opts.base, curPrecision()) : null, each = sol || !r.approx ? null : await endsOfEach(own ? r.input : form.result, engineExpr, opts, row); // (NG-171)
    const k = QalcCore.value.ofRow(sol || each ? Object.assign(row, sol || each) : own ? Object.assign(row, { input: r.approx ? await sureZeros(r.input, engineExpr, opts, 2000, String(r.result)) : r.input }) : row);
    // (money by a rate with every digit, and no ±: a rate has six digits, and MR would put ($(113.78±5E-13)) into the field)
    const t = k ? QalcCore.value.moneyBare(QalcCore.value.forEngine(k, Infinity).text.replace(/^\((.*)\)$/, '$1')) : '';
    return QalcCore.asks.constantIn(engineExpr) ? QalcCore.answer.constantKept(t) : t; // ((NG-738) the constant of an integral, not coulombs
  }
  // the expression for the engine with each approximate decimal of the list given its uncertainty (a decimal that is a whole number token,
  // not a part of a longer number or of a name)
  function applyUnc(expr, unc) { return QalcCore.value.applyUnc(expr, unc); }
  // "1.566861020±0.000000010" → "1.5668610": each "a±b" in an answer (also the parts of a complex number) as the digits that are right
  // whatever the value is in a − b … a + b (rounded there, they all give the same digits), one digit at least; with its exponent if it has one
  // ((R3, 2.2.0) moved as it was to the core: QalcCore.engine.settlePM (core/src/engine.ts, with PM_NUM): each "a±b" as its digits that
  // are right
  function settlePM(text) { return QalcCore.engine.settlePM(text); }
  // an answer of the engine to an expression that got uncertainties from the app (not typed: "±" is not in the expression shown): its
  // digits that are right, and ≈ (as the engine's interval display writes "a±b" when the expression has ±)
  // ((2.0.0, 0-B) refs: the approximate values it used ({ label: "#12", p: the digits it was worked out with, low: fewer than now }): the
  // note "#12 was worked out with 15 digits, so the answer is right to about 15 digits" when the answer has fewer digits than the setting)
  function settleUnc(r, engineExpr, shownExpr, refs, prec) {
    // ((NG-234, NG-734) a value with a ± of its own used, in the text, of a line or of ans: the answer has one
    if (!r || !r.ok || (String(engineExpr || '').indexOf('±') < 0 && !nearNames.used(String(engineExpr || ''))) || QalcCore.asks.spreadShown(normalizeExpr.withPM(String(shownExpr || ''), String(engineExpr)), engineExpr) || (refs || []).some((x) => x && x.measured)) return QalcCore.engine.thinSettled(r, String(engineExpr || ''));
    // ((fix/hist-table-220, HT-1: the reviewer's review of the history table of 12-20) no digit of the answer is right (an "a±b" with
    // pmRight 0, or the engine's "interval(lo, hi)"): no answer, and why. Until then "3.5±3.5" was shown "≈ 4" (#1 × 1E30 mod 7 of a
    // numerical integral, #1 mod 7 of 2^100000: the answer is 2) and the interval as it was written ("interval(−500000.000000001, …)")
    if (r.result && !r.comparison && QalcCore.engine.pmLost(String(r.result)) && !/(^|[^\p{L}\p{N}_])interval\s*\(/u.test(String(shownExpr || ''))) {
      const label = (refs || []).map((x) => x && x.label).filter(Boolean).slice(0, 2).join(', ') || 'ans';
      return { ok: true, result: '', lossDone: true, lossFail: true, messages: [{ type: 'error', text: trf('t.no-digit-of-this-answer-is.470b4c', 'No digit of this answer is sure: {0} is an approximate value, and this calculation lost its digits (⋯ of {0} › Work it out with other digits may give them)', '正しいと確かめられる桁が残りませんでした（{0} は近似値なので、この計算で桁が失われました。{0} の ⋯ ›「桁数を変えて計算し直す」で求められることがあります）', label) }] };
    }
    const right = typeof r.result === 'string' ? settlePM(QalcCore.value.moneySpread(r.result)) : r.result; // (with every digit that is right, a 0 too)
    // (an amount by a rate as money is shown; a typed one, €12345.678 × 1.2345678, with every digit)
    if (right !== r.result) { const t = QalcCore.width.bareIn(right), long = QalcCore.value.moneyLong(String(engineExpr || '')); r.result = !long.length || long.some(Bridge.byRate) ? QalcCore.value.moneyShown(t) : t; } // ((2.2.1, NG-97) shown without the zeros at the end, as every answer (20.11, not 20.110000000000)
    if (r.result && !r.comparison) r.approx = true; // (made from an approximate value: ≈, also when the engine's digits hide the uncertainty)
    if (typeof r.input === 'string' && r.input.indexOf('±') >= 0) r.input = settlePM(r.input);
    const low = (refs || []).filter((x) => x && x.low);
    if (low.length && r.result && !r.comparison) {
      const m = /[−-]?\d+(?:\.\d+)?(?:E[−+-]?\d+)?/.exec(String(right).split(/ [=≈] /).pop().replace(/[\u202f\u2009]/g, ''));
      const got = m ? sigDigits(m[0]) : 0;
      if (got && got < (prec || curPrecision())) r.messages = (r.messages || []).concat(low.slice(0, 2).map((x) => ({ type: 'warning',
        text: trf('t.was-worked-out-with-digits.3d00ee', '{0} was worked out with {1} digits, so the answer is right to about {2} digits', '{0} は {1} 桁で計算した値なので、答えが正しいのは約 {2} 桁までです', x.label, x.p, got) })));
    }
    return r;
  }
  // ((2.1.0, fix/interval-answer, the final evaluation of 12-14: 3 wrong answers of 200) An answer the engine lost its digits in: it
  // works an exact value out (a definite integral F(b) − F(a), a sum …) with the digits of the setting, and when its terms are large and
  // cancel, no digit is left that it is sure of. It then gives an interval "a±b" with b over a (∫₀¹ x⁶⁰·eˣ dx: −1.1E37±2.2E37, the value
  // 0.0438…), or "0" (≈, ∫₀¹ x⁹⁰·ln(1 + x) dx, the value 0.00755…), or a few digits (∫₀¹ x⁸⁰·ln(1 + x) dx: 0.0084816 of 15). The page
  // showed them as the answer. Such an answer is worked out again with more digits (4 × + 20, three times at most, within the time
  // limit, no more than the digits allowed now: free 1,000), with the settings of a new phone, and shown with the digits of the setting:
  // the exact form when the engine gives one, beside the decimal; else "Could not calculate exactly". The engine is not changed.
  //   'interval'  an "a±b" of the engine (none typed, none given by the page: settleUnc) with fewer digits right than the setting
  //   'settle'    the same with all the digits of the setting right: those digits, ≈ (as settleUnc), no new calculation
  //   'zero'      ≈ 0, in an expression with integrate, sum, product, limit or diff, the answer not a numerical integral of the engine
  //               ("Definite integral was approximated": its own 0 of an odd function is right, and with more digits it takes minutes);
  //               with "Always approximate", ≈ 0 with 80 and 340 digits too is taken as 0 (an exact 0 is ≈ 0 there)
  //   'short'     the same expressions, ≈ a decimal with 5 digits or more fewer than the setting (its digits are right: if no more are
  //               found, it stays as it was)
  // 'zero' and 'short' only with the settings that show the engine's digits as they are (no fixed decimals, base 10 …: casShownPlain)
  // the significant digits right in each "a±b" of a text, the fewest of them (0 when one has none: "−1.1E37±2.2E37", "0±2048")
  // ((R3) moved as it was to the core: QalcCore.engine.pmRight)
  function pmRight(text) { return QalcCore.engine.pmRight(text); }
  function lossKind(r, expr, opts) {
    if (!came(r) || r.comparison || r.cas || r.lossDone) return '';
    if (QalcCore.asks.spread(String(expr || ''), expr)) return ''; // (9 ± 1% too: uncertainty(9, 1/100) to the engine, NG-509)
    // ((2.2.0, D-053) montecarlo: its ± is the spread of a random sample (a new one at each =), not digits lost: more digits never make
    // it smaller, and the answer was "could not calculate exactly". Shown as the engine gives it, 0.3416±0.0096)
    if (QalcCore.asks.calls(String(expr || ''), 'montecarlo').length) return '';
    const o = opts || engineOpts.shown(), prec = Number(o.precision) || curPrecision(), t = String(r.result);
    if (t.indexOf('±') >= 0) return pmRight(t) >= prec ? 'settle' : 'interval';
    if (!r.approx || !casShownPlain(o) || !QalcCore.asks.calls(String(expr || ''), 'integrate', 'sum', 'product', 'limit', 'diff').length || noted(r, 'numbers')) return '';
    const last = t.split(/ [=≈] /).pop().replace(/[\s\u202f\u2009]/g, '');
    if (/^[−-]?0(?:\.0+)?$/.test(last)) return 'zero';
    if (APPROX_DEC.test(last) && sigDigits(last) <= prec - 5) return 'short';
    return '';
  }
  // a decimal with no 0 at the end of its digits after the point, as the engine writes it ("0.43850" → "0.4385", "1.20E5" → "1.2E5")
  const decNoEndZeros = (d) => QalcCore.value.decNoEndZeros(d);
  // what a reply worked out with more digits gives, with prec digits right: { exact, dec } (dec: a decimal with prec digits at least, or
  // '' when the exact form is all), { zero: true } (≈ 0 again), or null
  // ends: whether the expression may end so, 0.5 (few): not an integral or a sum worked out by numbers, whose digits stop where its method does
  function lossFound(q, prec, ends) {
    const k = kindOf(q);
    if (!came(q) || q.comparison || (k.kind === 'novalue' && k.why === 'error')) return null;
    const t = String(q.result).trim();
    if (t.indexOf('±') >= 0) {
      const one = /^[−-]?\d+(?:\.\d+)?(?:E[−+-]?\d+)?±\d+(?:\.\d+)?(?:E[−+-]?\d+)?$/.test(t.replace(/^≈\s*/, '').replace(/[\s\u202f\u2009]/g, ''));
      return one && pmRight(t) >= prec ? { exact: '', dec: settlePM(t.replace(/^≈\s*/, '').replace(/[\s\u202f\u2009]/g, '')) } : null;
    }
    const forms = t.split(' ≈ '), last = forms[forms.length - 1].replace(/[\s\u202f\u2009]/g, '');
    if (!q.approx) {
      const exact = forms[0].split(' = ')[0].trim();
      if (APPROX_DEC.test(exact.replace(/[\s\u202f\u2009]/g, ''))) return { exact: '', dec: exact.replace(/[\s\u202f\u2009]/g, ''), whole: true }; // (an exact decimal)
      if (forms.length < 2) return { exact, dec: '' };
      return APPROX_DEC.test(last) && sigDigits(last) >= prec ? { exact, dec: last } : null;
    }
    if (/^[−-]?0(?:\.0+)?$/.test(last)) return { zero: true };
    return !APPROX_DEC.test(last) ? null : sigDigits(last) >= prec ? { exact: '', dec: last } : ends ? { exact: '', dec: last, few: true } : null; // (few: 0.5, taken when it is so again with more digits)
  }
  // r worked out again (see LOSS_FN): r as it was when nothing is wrong; else a new reply: settled (lossP: the digits it was worked out
  // with, lossAns: the expression of its value for set_ans), or, for 'interval' and 'zero' not settled, no answer and the message why
  async function settleLoss(r, expr, opts, limitMs, stopped) {
    const kind = lossKind(r, expr, opts);
    if (!kind) return r;
    const o = opts || engineOpts.shown(), prec = Number(o.precision) || curPrecision(), t0 = clock.now();
    if (kind === 'settle') return Object.assign({}, r, { result: settlePM(String(r.result)), approx: true, lossDone: true });
    // ((2.2.1, NG-118) a 0 whose two ends are 0 too is 0: nothing was lost in log₂ 3 × (3 rem 3) summed, that the engine only calls approximate. (∫₀¹ x⁹⁰·ln(1 + x) dx,
    // shown 0 too, has 0.0083 for its end)
    if (kind === 'zero' && limitMs > 400 && await farFrom('0', expr, o, Math.min(limitMs, 8000)) === '0') return Object.assign({}, r, { lossDone: true });
    // ((R3, 2.2.0) the loop moved as it was to the core: QalcCore.engine.raiseDigits (4 × P + 20 at a time, at most 3 times, within the
    // time), with the engine given to it. (≈ 0 again: with "Always approximate" an exact 0 is ≈ 0 too (∫₀^{2π} sin x dx), and 0 with 80
    // and 340 digits is taken; with "Automatic" an exact 0 is "0" (not ≈), so it goes on to more digits, and with none found it is not shown)
    const ends = !QalcCore.asks.calls(String(expr || ''), 'integrate', 'sum', 'product', 'limit', 'diff', 'romberg', 'montecarlo').length;
    const raised = await QalcCore.engine.raiseDigits({ prec, max: maxPrecision(), limitMs, start: t0, now: () => clock.now(), stopped,
      ask: (P, left) => Bridge.send('calc', { expr, opts: casPlain(o, { precision: P }), timeout: left, store: false, preview: true, input: true, max_chars: MAX_RESULT }),
      read: (q) => lossFound(q, prec, ends), zeroSettles: kind === 'zero' && o.approx === 'approx' });
    const P = raised.P, found = raised.found, timedOut = raised.timedOut;
    if (found && found.zero) return Object.assign({}, r, { lossDone: true, lossP: P, lossAns: '' }); // (≈ 0 with 80 and 340 digits too: 0)
    if (!found) {
      if (kind === 'short' || (stopped && stopped())) return Object.assign({}, r, { lossDone: true });
      return { ok: true, result: '', lossDone: true, lossFail: true, srcExpr: expr, messages: [{ type: 'error', text: timedOut
        ? tr('t.could-not-calculate-exactly.84072e', 'Could not calculate exactly: the answer lost its digits, and working it out with more digits took longer than the time limit', '正確に計算できませんでした（桁を上げた計算が制限時間内に終わりませんでした）')
        : trf('t.could-not-calculate-exactly.2facc8', 'Could not calculate exactly: the answer lost its digits, also with {0} digits', '正確に計算できませんでした（{0} 桁まで上げても、正しいと確かめられる桁が残りませんでした）', P) }] };
    }
    const dec = found.dec ? (found.whole ? found.dec : decNoEndZeros(roundSig(found.dec, prec).text)) : '';
    let result = found.exact ? found.exact + (dec ? ' ≈ ' + dec : '') : dec, approx = !found.exact && !found.whole;
    if (!casShownPlain(o) && dec) {
      // (fixed decimals, another base …: the decimal shown as the settings show it, worked out by the engine from its digits)
      const left = limitMs - (clock.now() - t0);
      // (fraction 'decimal': a decimal typed is exact to the engine, and would come back as 438544883412709/10^16)
      const v = left > 200 ? await Bridge.send('calc', { expr: dec.replace(/^−/, '-'), opts: Object.assign({}, o, { approx: 'approx', fraction: 'decimal' }), timeout: left, store: false, preview: true, max_chars: MAX_RESULT }) : null;
      if (!came(v)) return Object.assign({}, r, { lossDone: true });
      result = lastForm(String(v.result)); approx = true;
    }
    return Object.assign({}, r, { result, approx, input: undefined, lossDone: true, lossP: P, lossAns: found.input || found.exact || found.dec });
  }
  // the preview under the field (1.5 s, while typing): an answer whose digits are lost is not shown ("…", as one that takes longer); one
  // whose interval has the digits of the setting right shows them; = works it out again (settleLoss)
  function lossPreview(r, expr, opts) {
    const k = lossKind(r, expr, opts);
    if (k === 'interval' || k === 'zero') return Object.assign({}, r, { result: '', timeout: true });
    if (k === 'settle') return Object.assign({}, r, { result: settlePM(String(r.result)), approx: true });
    return r;
  }

  // ((2.0.0, 0-B) decimals as whole numbers: "1.25E7" → { d: 125n, x: 5 } (125 × 10^5))
  function decParts(dec) { return QalcCore.value.decParts(dec); }
  // the significant digits of a decimal: "0.7834305107" → 10, "1.25E7" → 3, "120" → 3
  function sigDigits(dec) { return QalcCore.value.sigDigits(dec); }
  // a decimal rounded to k significant digits, and one unit of its last digit: { text, ulp } (as it was when it has k or fewer)
  function roundSig(dec, k) { return QalcCore.value.roundSig(dec, k); }
  // two approximate decimals that can be the same value (each give or take half a unit of its last digit)
  function decAgree(a, b) { return QalcCore.value.decAgree(a, b); }
  // ((2.0.0, 0-B) the digits of the setting now, as the engine gets them
  const curPrecision = () => Math.min(Number(S.precision) || DEFAULTS.precision, maxPrecision()); // num-ok: count
  // ((2.0.1, fix/ans-precision, D-012) the digits ans is given back with in a new engine (set_ans): those the line was worked out with
  // (h.prec, from 2.0.0; else the precision of now), no more than the precision allowed now (free: 1000). Until 2.0.1 the engine used
  // its own (about 40 digits): √2 with 200,000 digits, the app started again, ans had about 40)
  const ansPrecision = (h) => Math.min(Number(h && h.prec) || curPrecision(), maxPrecision());
  // ((2.1.0, fix/ans-restore, MEDIUM-1 of the review of 12-12, and the line of ln 2) What a new engine gets as ans, from the newest line
  // (set_ans with the line's digits): { expr, precision } to send now, or null.
  //  - an exact value (1/3, 6, 2/3): its text, now (no long work);
  //  - an approximate value with an exact form (√2, e^π): its exact text, kept in ansLater and sent before the first request that uses
  //    ans (Bridge.send), so that the first calculations after a start do not wait for e^π worked out again with 200,000 digits (4.2 s on
  //    a PC before 2.1.0), and ans is still the value of the exact form with the line's digits (ln(ans) after e^π is π); when the exact
  //    form took longer than set_ans may (15 s), the decimal the line keeps, with "approx";
  //  - an approximate value without one (ln 2 with 200,000 digits, whose text is too long to keep: big; a numerical integral): its saved
  //    decimal as it is shown, now, with "approx" (the engine makes it a floating-point number with the line's digits again, as ans was;
  //    the digits stay text, no Number). Not as an exact decimal (until 2.1.0 for a line that was not big: with 200,000 digits the next
  //    answers took minutes) nor with "±" half a unit of the last digit (as #n has it: one or two digits fewer). Until 2.1.0 a big line
  //    gave nothing, and ans was "undefined" after a start.
  // Each with "keep": the engine then gives the event "ans" with the value, and the app keeps it for a new engine (after a calculation
  // stopped by force: a preview that took too long) and for its next start, as after a calculation (until 2.1.0 the value the page gave
  // was lost then).
  function ansBack(h) {
    ansLater = null;
    if (!h) return null;
    const p = ansPrecision(h), k = QalcCore.value.ofRow(h), cash = QalcCore.answer.onlyMoney(lastForm(String(h.result))), to = (t) => (cash ? t + ' to ' + cash : t); // ((D-226) $160 by itself is ¥25101.07 to the engine, ≈)
    if (!k) return null; if (k.exact && !h.approx) return { expr: to(k.text), precision: p, keep: true };
    // (an exact form shown ≈, or 1.13 m with the width of its decimals; one approximate decimal at once, as the engine's own)
    if (!approxDecimal(k.text, true)) { const d = QalcCore.value.shownDecimal(h); ansLater = { expr: to(QalcCore.value.forEngine(k, p).text), precision: p, or: d ? { expr: to(d), precision: p, approx: true, keep: true } : null }; return null; }
    return { expr: to(approxDecimal(k.text, true)), precision: p, approx: true, keep: true };
  }
  // An approximate line with no exact form, used as #n: its decimal give or take half a unit of its last digit (the answer ≈, its digits
  // the right ones); worked out again with the digits of now when it had fewer and can be (refineRefs: hpCache); a decimal with many
  // more digits than now rounded to the digits of now and 10 more (also a line too long to be put in whole, 20,000 characters: big)
  const hpCache = new WeakMap();
  // ((2.2.1, fix/next-value-221, HL-1) a decimal that is exact and only shown rounded by the settings (255.5 with 0 decimal places is 256, 151.29 in
  // base 16): the engine says ≈ of what it shows, and #n took it for an approximate value, 255.5±0.05: #1 × 1000 was ≈ 260000. Asked of the
  // engine once more with every decimal place in base 10 (knowSure), and then used as it is. Kept for this session only
  const sureCache = new WeakMap(), widthKnown = new WeakSet(); // cache-ok: state (the session). widthKnown: the lines whose zeros came with the answer
  const isSure = (h) => { const c = sureCache.get(h); return !!c && c.sure && c.src === h.result; };
  // ((fix/hist-table-220, HT-2) a line whose exact answer is too long to keep (h.big: over MAX_INPUT characters, 2^100000; or its text taken
  // away by fitHistory): its expression, worked out again now and giving the same answer as the line, is what #n uses, exact (as the engine's
  // ans keeps it). Until then #n was the decimal shown with 10 digits, give or take half a unit of its last digit: #1 mod 7 was ≈ 4 (2), and
  // #1 − 2^100000 ≈ 5 × 10³⁰⁰⁸⁷ (0). Kept for this session only (not saved: the history stays small)
  const bigCache = new WeakMap();
  const bigGet = (h) => { const c = h && bigCache.get(h); return c && c.src === h.result ? c.ex : ''; };
  // ((2.2.0, ChatGPT's 2nd review, QRF-57) what was worked out again from an answer, forgotten when the line gets another (putEntry): the
  // same text shown can be another value (2^100000 edited to 2^100000 + 1 shows the same 15 digits)
  function forgetWorked(h) { bigCache.delete(h); hpCache.delete(h); sureCache.delete(h); }
  const bigTried = (h) => { const c = h && bigCache.get(h); return !!c && c.src === h.result; }; // ((HV-7) kept, or marked as not to be kept)
  const hpGet = (h, prec) => { const c = hpCache.get(h); return c && c.p >= prec && c.src === h.result ? c.v : null; }; // ('': asked, and it had no more digits; null: not asked)
  // ((2.2.0, ChatGPT's 2nd review, QRF-58) the values of the lines selected (vals: insertText of each, changed in place) with the uncertainty
  // of an approximate line, as #n puts them in (refApprox), and settle(r, sum): the answer of their sum settled as #n's (settleUnc: "no digit
  // is sure" when it lost every digit). For the bar of the lines selected (0400)
  function selUnc(list, vals) {
    const refs = [], prec = curPrecision(), shown = list.map((h) => '#' + h.n).join(' + ');
    list.forEach((h, i) => { const a = refApprox(h, prec); if (a) refs.push(a); if (a || vals[i]) vals[i] = a ? a.text : QalcCore.value.ownSpread(vals[i]); });
    return { settle: (r, sum) => settleUnc(r, sum, shown, refs, prec) };
  }
  // ((QRF-53) whether the answer of line h can be put into a calculation (exact, its long exact form kept, or a decimal of it)
  function lineUsable(h) { return !!(h && !madeFunction(h) && (bigGet(h) || QalcCore.value.ofRow(h))); }
  // #n of an approximate line: { text: "0.7834305107±5E-11", plain, label, p, low } or null (exact: as it is)
  function refApprox(h, prec) {
    const k = isSure(h) ? null : QalcCore.value.ofRow(h);
    const own = k && QalcCore.value.measured(k); if (own) return Object.assign({ label: '#' + h.n, measured: true }, own, { text: QalcCore.value.ownSpread(own.text, h.n) }); // ((NG-734) 5 ± 0.1; as NG-234 writes it: (512±1)*3 is 1.5 × 10³ to the engine, NG-905
    if (!k || k.exact) return null;
    if (!sureCache.has(h)) knowSure(h); // (a line of before the start of the app: known the next time, and at "=": refineRefs)
    return Object.assign({ label: '#' + h.n }, QalcCore.value.forEngine(k, prec, hpGet(h, prec) || ''));
  }
  // (what is never the same worked out again: random numbers, the time of now)
  const NO_AGAIN = { test: (e) => { const a = QalcCore.asks.asked(String(e || '')); return !!a && Array.from(a.names).concat(a.calls.map((c) => c.name)).some((n) => /^(?:rand\w*|now|today|yesterday|tomorrow|timestamp|time|date)$/i.test(n)); } };
  // the approximate lines that expr uses as #n, worked out again with prec digits when they were worked out with fewer (the lines they use
  // first), in the time left; kept only when the new value agrees with the old one (a value that changed: rates, a variable defined again)
  async function refineRefs(expr, own, prec, deadline, depth) {
    if (!depth && !stopping) await sureRefs(expr, prec, own); // ((HL-1)
    for (const n of new Set(lineRefs(expr))) {
      if (n === '?' || (own && n >= own) || stopping || clock.now() > deadline - 300) continue;
      const i = history.findIndex((x) => x && x.n === n), h = history[i];
      // ((2.2.1, the reviewer's whole review of 12-21, CW-4) not a line that defines something (a := …, f(x) := …, name = …, save(…)): worked
      // out again it defined it again (a := 5, then #1 + 0 of the line a := sqrt(2): a was √2 again, with nothing said). Its digits with
      // their ± are what #n uses
      if (!h || h.cmp || !QalcCore.engine.isAutoSafe(String(h.expr || ''))) continue; // ((2.2.1, stage 1, K2) := inside or 2save(…) too, not only a definition
      if (h.big && !h.cut && !h.tool && !h.noans) { if (!bigTried(h) && !NO_AGAIN.test(h.expr)) await bigExact(h, i, deadline, depth); continue; } // ((HT-2, HV-7)
      // ((2.2.1, CW-4, D-077) an approximate line only when it was worked out here, with the digits it was worked out with (h.prec): not a
      // line read from a history file (the expressions of a file are not worked out on their own: its digits shown with their ±, nothing
      // made up), nor one of before 2.0.0. Until then such a line was worked out again from its expression (an integral of the file, with
      // the variables of now), its digits taken as those shown. (A long line, h.big, is one of this phone: a file does not make one)
      const k = QalcCore.value.ofRow(h), d = k && !k.exact && approxDecimal(k.text, true) ? QalcCore.value.decOf(k.near[0]) : ''; // (one approximate decimal)
      if (!d || !h.prec || hpGet(h, prec) !== null || Number(h.prec) >= prec || NO_AGAIN.test(h.expr)) continue;
      if ((depth || 0) < 4) await refineRefs(h.expr, h.n, prec + 5, deadline, (depth || 0) + 1);
      const left = deadline - clock.now();
      if (left < 300 || stopping) return;
      try {
        // ((QRF-53) the line's own ans and approximate decimals (editRefs); a line deleted meanwhile is not worked out)
        const rx = editRefs(h.cas && h.cas.expr ? h.cas.expr : h.expr, h, prec + 5);
        if (rx.error || !history.includes(h)) continue;
        const ex = rx.expr;
        const o = Object.assign(lineOpts(h), { precision: prec + 5 }), r = settleUnc(await lineAgain(ex, o, Math.min(left, 8000)), ex, h.expr, rx.approx); // (5 digits more, so that the answer has all its digits)
        if (!came(r) || r.comparison) continue;
        const got = approxDecimal(typeof r.input === 'string' && r.input ? r.input : lastForm(String(r.result)), true);
        if (!got || !decAgree(got, d)) continue;
        // ((2.2.1, NG-602) kept only when it is right to more digits than the line's own: worked out from a line that was not worked out again in the time, it has no
        // more, and until then it took the place of the line's own, with the note "#2 was worked out with 15 digits" gone. An answer the engine gives with no more
        // digits than that is not asked for again at each =)
        const v = await sureZeros(got, ex, o, Math.min(deadline - clock.now(), 8000)), more = sigDigits(v) > sigDigits(d);
        if (more || !lineRefs(h.expr).length) hpCache.set(h, { p: prec + 5, v: more ? v : '', src: h.result }); // await-ok: of the answer it was asked for (src)
      } catch (e) { try { console.warn('history: #' + n + ' not worked out again', e && e.message); } catch (e2) { } }
    }
  }
  // ((2.2.1, fix/next-value-221, NK-1) the value of a row shown with the settings of the calculator (the notes) or rounded (the converter), for #n: the
  // form the engine gives a line after = (√(2), 1/7), whatever is shown. Until then #n was the text shown: in base 2 the notes' 10 was
  // "0000 1010", read as 1010, and √2 with 1 decimal place was 1.4. x: { ask: the expression ('': not asked), base: that of the text shown (that of
  // the settings when left out), rounded: the text shown is not the whole value, opts; near: ((2.2.1, D-130) the graphs, the shapes and the solids,
  // whose value may be worked out on the page another way than expr says (its own angle, the drawn points): taken only when the number shown
  // is of it, to a unit of its last digit; else the number shown, as until then }. text: what is kept, in the engine's form
  // ((2.3.1, the gate of the history, D-189) agrees: false when the expression of the line does not give the number shown (worked out by the engine, whatever
  // the tool did); null when that cannot be told (a duration, no answer in the time). keepResult keeps no line with false
  // expr: ((2.3.1, T-22) with the numbers its lines have when the answer is there: a clear, its Undo or a file read meanwhile gives a line another number, and #1 was then
  // another line, without a word (#?: it is gone)
  async function askExact(x, text, expr) {
    const named = new Map(lineRefs(expr || '').map((k) => [String(k), history.find((h) => h && String(h.n) === String(k))])); // cache-ok: work (one text)
    const asked = !!x && typeof x.ask === 'string', got = asked ? await askValue(x, text) : Object.assign({}, x);
    // (asked for this very number already (near): not once more, an integral may take seconds)
    if (!(asked && x.near && x.ask === expr)) got.agrees = /^measured/.test(got.asShown || '') ? null : (await askValue({ ask: expr, near: true, base: asked ? got.base : 10 }, text)).agrees;
    got.expr = named.size ? replaceRefs(expr, (all, k) => { const l = named.get(String(k)); return !l ? all : history.includes(l) ? '#' + l.n : '#?'; }) : expr;
    return got;
  }
  async function askValue(x, text) {
    const now = engineOpts.shown(), o0 = engineOpts.value({ fraction: 'auto' }, x.opts || {});
    // (F7-4: whether the line gives the answer shown is asked with 20 digits at least: with the digits set to 5, 3 pc to km, 92570327000000, was not kept, compared with 9.2570E13)
    const o = x.near ? Object.assign({}, o0, { precision: Math.max(Number(o0.precision) || 0, 20) }) : o0, r = x.ask ? await lineAgain(x.ask, o, 4000) : null; // num-ok: count
    const given = came(r) && typeof r.input === 'string' && !hasAns(r.input) ? r.input : '';
    const input = approxDecimal(given, r && r.approx) || QalcCore.value.oneSpread(given) ? await sureZeros(given, x.ask, o, 2000) : given; // ((2.2.1, NG-97)
    // (F7-5: a tool that does not say in which base its number is shows it as it is set, or with decimals: it is another number only where it is one in both. With base 2, π r² ≈ 1.00111 was not kept)
    let agrees = x.near && input ? await sameAsShown(input, text, x.base) : null;
    if (agrees === false && !x.base && now.base && String(now.base) !== '10') agrees = await sameAsShown(input, text, now.base);
    // (GE-2: an approximate value with a unit, 28.274333882308139146 m², is no more exact than one without: kept as exact, #1 × 2 was "= 56.548667764616278292 m²")
    const val = input ? QalcCore.value.ofRow({ input, approx: !!(r && r.approx), expr: x.ask }) : null, whole = !val || val.exact;
    if (x.near) return { agrees, input: agrees ? input : '', asked: true, base: 10, rounded: false, exact: whole, dec: false };
    return { input, asked: true, base: x.base || now.base, rounded: !!x.rounded, exact: !!input && whole, dec: !!approxDecimal(input, true) };
  }
  // whether (true, false; null: it cannot be told) the number shown (the last of "= 9π/100 m² ≈ 0.282743 m²"; the words in brackets after it left out) is the value, to a unit of its last digit
  // base: that of the number shown (2: the notes with the settings in base 2: √2 is 1.0110…, and was refused as another number than 1.4142; T-23)
  async function sameAsShown(value, text, base) {
    if (base && String(base) !== '10') {
      const b = Number(base); // num-ok: count (the base)
      const d = /^(?:0[xo])?([\da-f]+)(?:\.([\da-f]+))?$/i.exec(String(text).split(/(?:^|\s)[=≈]\s/).pop().replace(/\s/g, '')); // regex-ok: an answer shown in another base
      if (!d || !(b >= 2 && b <= 16)) return null; // (a unit, a power, a minus or the complement of two: it cannot be told)
      const f = d[2] || '', digits = Array.from(d[1] + f, (c) => parseInt(c, 16)); // num-ok: count (one digit)
      if (digits.some((x) => x >= b)) return null;
      const n = digits.reduce((s, x) => s * BigInt(b) + BigInt(x), 0n), unit = '(' + b + '^' + f.length + ')';
      const ask = async (/** @type {string} */ e) => QalcCore.answer.truthOf(await lineAgain(e, engineOpts.value({ approx: 'approx', precision: 30 }), 3000));
      const same = await ask(`abs((${value}) − (${n}/${unit})) ≤ ${/≈/.test(String(text)) || f ? '1.01' : '0.999'}/${unit}`);
      return same === false && (await ask(`(${value}) < 0`)) !== false ? null : same; // (−5 is 1111 1011, its complement of two)
    }
    const t = String(text).split(/(?:^|\s)[=≈]\s/).pop().replace(/[\u202f\u2009]/g, '').replace(/(?:\s+\(|（)[^()（）]*[)）]$/, '').replace(/^\+|^1 : |円$/g, '').trim(); // (+20 %, a ratio 1 : 3, 1458円: the number of it)
    const m = /^([−-]?\d+(?:\.(\d+))?)(?:E([−-]?\d+))?(?![\d.])(?:$| ?([\p{L}°%‰][^+=≈]*)$)/u.exec(t); // regex-ok: an answer shown, not an expression (a unit after it: m/s², J/(kg·K), K^−1)
    if (!m) return !/\d\.\d/.test(t) || null; // (an exact form: 4440π mm³)
    const e = (m[3] || '0').replace('−', '-'), unit = m[4] ? ' × (1 ' + m[4].trim() + ')' : '';
    // ((2.2.1, NG-5) the zeros at the end of a whole number may be those of its rounding, 4912670 m² for 4912666.3 (its first two digits are not))
    const places = (m[2] || '').length - (m[2] || m[3] ? 0 : Math.max(0, Math.min(m[1].length - QalcCore.numbers.cutZeros(m[1]).length, m[1].replace(/\D/g, '').length - 2)));
    // ((2.3.1) a number that is said to be the whole answer (no ≈): less than a unit, 2 + 3 is not 6)
    const near = /≈/.test(String(text)) || m[2] ? '1.01' : '0.999';
    const r = await lineAgain(`abs((${value}) − (${t})) ≤ ${near} × 10^(${e} − (${places}))${unit}`, engineOpts.value({ approx: 'approx', precision: 30 }), 3000);
    return QalcCore.answer.truthOf(r);
  }
  // ((HL-1) whether the decimal of line h is exact: a line worked out here (h.prec), ≈, whose value is a decimal other than the one shown (shown
  // whole and ≈, it is approximate); its expression asked again with nothing of the display. The lines it uses first (an exact one of them had its ±)
  async function knowSure(h, prec, depth) {
    prec = prec || curPrecision();
    if (!h || !h.approx || h.cmp || h.tool || h.noans || h.big || h.cas || !h.prec) return;
    const c = sureCache.get(h);
    if (c && c.src === h.result) return c.work;
    const d = QalcCore.width.bare(approxDecimal(insertText(h), true));
    // ((2.2.1, NG-97) shown whole: only its zeros may be missing (a line kept before 2.2.1, or edited), when it has fewer digits than it was worked out with;
    // not before the engine's event has given its value (no input yet)
      const whole = String(h.base) === '10' && lastPlain(String(h.result)) === d;
      if (!d || (whole && (widthKnown.has(h) || !h.input || !QalcCore.value.asksFar(h.input, h))) || !QalcCore.engine.isAutoSafe(String(h.expr || '')) || NO_AGAIN.test(h.expr)) return;
    const own = { src: h.result, sure: false, work: null };
    sureCache.set(h, own); // (asked once: who asks meanwhile waits for the same answer)
    return (own.work = (async () => {
      for (const n of new Set(lineRefs(h.expr))) if (n !== '?' && n < h.n && (depth || 0) < 4) await knowSure(history.find((x) => x && x.n === n), prec, (depth || 0) + 1);
      const rx = editRefs(h.expr, h, prec), ex = QalcCore.asks.unbased(String(rx.expr || ''));
      if (rx.error || rx.hidden || rx.past || !history.includes(h)) return;
      const o = engineOpts.value(h.angle ? { angle: h.angle } : {}, { precision: h.prec, approx: 'auto', fraction: 'auto' });
      const r = await lineAgain(ex, o, 1500), got = came(r) ? QalcCore.width.bare(approxDecimal(String(r.input || r.result), true)) : '';
      if (whole) {
        const z = got === d && r.approx ? await sureZeros(d, ex, o, 1500) : d;
        if (z !== d && own.src === h.result && history.includes(h)) { h.input = z; saveHistory(); } // await-ok: of the answer it was asked for (src)
        return;
      }
      if (got) own.sure = !r.approx && got === d; // await-ok: own is of the answer it was asked for (src). (no answer in the time: approximate, as it says)
    })().catch((e) => { try { console.warn('history: #' + h.n + ' not looked at again', e && e.message); } catch (e2) { } }));
  }
  // the lines a text uses; the newest line as soon as it is kept (the preview puts #n in at once)
  const sureRefs = async (expr, prec, own) => {
    // (the ans of a line worked out again, whose number is own, is a line as #n is: 0.1 to hex, ans × 3)
    const at = own ? history.findIndex((x) => x && x.n === own) : -1;
    if (at >= 0) for (const p of QalcCore.lex.ansIn(expr).map((d) => history[ansIdx(at, d)])) await knowSure(p, prec, 0);
    for (const n of new Set(lineRefs(expr))) if (n !== '?') await knowSure(history.find((x) => x && x.n === n), prec, 0);
  };
  // ((HT-2) line h (at i) worked out again from its expression with the digits and the angle it was worked out with: kept for #n when the
  // answer is the same as the line's (not when a value it used has changed since, or it used an approximate value: "±")
  // a line of the history worked out again for #n (refineRefs, bigExact): its exact form asked too, not kept as ans
  // ((2.2.1, CW-4) as a preview, which changes nothing: a definition (a save(…) inside, a := …) is not run, the engine says it is deferred
  // and the line keeps its digits; until then it was run again)
  const lineAgain = (expr, opts, ms) => (Bridge.ofNone(), Bridge.ask)('calc', { expr, opts, timeout: ms, input: true, max_chars: MAX_RESULT });
  const ungrouped = (t) => t.replace(/[\u202f\u2009]/g, '');
  async function bigExact(h, i, deadline, depth) {
    // ((fix/qrf-52-78, HV-7: QCalc実装2's review of the history table, 12-20) a line that cannot be kept is marked so (ex ''), and is not worked
    // out again at every #n of it (until then up to 8 s at each =, and at each line below worked out again); a time limit is not a mark
    const never = () => { bigCache.set(h, { src: h.result, ex: '' }); };
    try {
      const prec = Number(h.prec) || curPrecision(); // num-ok: count (the digits it was worked out with)
      if ((depth || 0) < 4 && lineRefs(h.expr).length) await refineRefs(h.expr, h.n, prec, deadline, (depth || 0) + 1);
      const left = deadline - clock.now();
      if (left < 300 || stopping) return;
      const rx = resolveRefs(h.cas && h.cas.expr ? h.cas.expr : h.expr, { h }, prec), ex = rx.expr;
      if (rx.error) { never(); return; }
      // (not from an approximate value, and no ans left to the engine: an ans whose line is gone would be the engine's ans of now)
      if (QalcCore.asks.unsure(ex) || lineRefs(ex).length || hasAns(ex)) { never(); return; }
      // ((fix/qrf-52-78, QRF-55: ChatGPT's 2nd review) what is kept must not read anything that can change later (a variable, a function of
      // the user, a currency, the angle, the time): the whole integer when the line shows it and the engine gives the same digits again
      // (frozen), or an expression of numbers and + − × ÷ ^ ( ) only (2^100000). Anything else stays the decimal of the line with its ± (or
      // "no digit is sure"). Until then the expression was kept when it gave the same 15 digits shown: #2 mod 7 of 2^100000 + myv was
      // worked out with the myv of now (= 2 for 0), and #2 of 2^n after n = 3 was 2^3
      const literal = ungrouped(String(h.result));
      const canFreeze = !h.approx && /^[−-]?\d+$/.test(literal), plain = QalcCore.vars.neverChanges(ex); // ((2.2.1, HT-3) a decimal point too: 10^−150000 + 1.25; (2.6.0, L01) a unit and 1E100000 too)
      if (!canFreeze && !plain) { never(); return; }
      const r = await lineAgain(ex, Object.assign(lineOpts(h), { precision: prec }), Math.min(left, 8000));
      if (!came(r)) return;
      if (r.truncated || r.comparison || r.result !== h.result) { never(); return; }
      const frozen = canFreeze && r.input === literal;
      if (frozen || plain) bigCache.set(h, { src: h.result, ex: frozen ? literal : ex }); else never();
    } catch (e) { try { console.warn('history: #' + h.n + ' not worked out again', e && e.message); } catch (e2) { } }
  }

  // (1.16.0, fix/hist-tap, the owner's report of 11-24 05:50) A tap on an answer works as a click on a cell while a formula
  // is typed in a spreadsheet:
  //  - the answer's value goes in at the caret; a tap on another answer with nothing typed since takes the place of the
  //    value the tap before put in (until 1.15.0 each tap was added after the last: [7 15; 10 22](1/5523)[7 15; 10 22] …,
  //    hidden multiplications);
  //  - after an operator (+, ×, "(", ",", "to" …) it goes after it; right after a number, a name, ")" or "]" a × is put in
  //    first, as it is seen in the field (and before a number, a name or "(" right after the caret, a × after it);
  //  - into an empty field (and so right after "=") as before;
  //  - the lines whose answers are in the expression are marked in color, as the cells a formula refers to (tapMarks).
  // (tapRef, the last value put in by a tap, and tapMarks are declared with histPinned, above)
  const TAP_OPS = /^(?:to|mod|rem|per|and|or|xor|not)$/i; // (the words that are operators; "in" is the inch)
  // the expression up to the caret ends with a value (so a value put after it would be multiplied without a sign)
  function endsWithValue(t) {
    const b = t.replace(/\s+$/, '');
    if (!b) return false;
    const w = /([\p{L}_][\p{L}\p{N}_]*)$/u.exec(b);
    if (w) {
      if (TAP_OPS.test(w[1]) && (b.length === w[1].length || /\s$/.test(b.slice(0, -w[1].length)))) return false;
      if (isFunctionName(w[1])) return false; // "sqrt" typed: the value is its argument, in parentheses (insertResult)
      return true;
    }
    return /[\p{N})\]}!%‰°′″'"π∞⁰¹²³⁴⁵⁶⁷⁸⁹]$/u.test(b);
  }
  // the text after the caret begins with a value (so a value put before it would be multiplied without a sign)
  function startsWithValue(t) {
    if (!t || /^\s/.test(t)) return false;
    const w = /^([\p{L}_][\p{L}\p{N}_]*)/u.exec(t);
    if (w) return !TAP_OPS.test(w[1]);
    return /^[\p{N}(\[√∛∜π∞]/u.test(t);
  }
  function isFunctionName(n) {
    if (own(ARG_FUNCS(), n) || own(ARG_ALIAS, n)) return true;
    return !!(catalogs.functions && catalogs.functions.some((it) => it.name === n));
  }
  // (asRef, 1.16.0 feature/hist-excel: "#12", the line by its number, instead of its value; the same taps and marks)
  function insertResult(h, asRef) {
    if (QC.turn.at(() => insertResult(h, asRef), '#' + (h.n || '?'))) return;
    if (kept && tgt() === exprEl) releaseKept('clear'); // ((1.17.1) an answer tapped after =: a new calculation with its value)
    if (QC.fold.goes) QC.fold.set(false); // ((1.17.1, C④) the keys folded by scrolling back come back to go on)
    // ((2.2.0, ChatGPT's 2nd review, QRF-70) a line without a number (the numbers ran out): said, not "#undefined"
    if (asRef && !h.n) { histStore.room(); return; }
    const t = asRef ? '#' + h.n : insertText(h);
    if (t === null) { toast(tr('t.this-result-is-too-long-to.1e10d4', 'This result is too long to insert (use the ans key)', 'この結果はそのまま挿入できません（ans キーで使えます）'), 2600); return; }
    const f = tgt(), text = asRef ? t : toDisplay(t), ml = f === exprEl && mlOn() ? (back) => QC.textbook.caret(ML.el, exprEl, (tex) => toDisplay(Bridge.readTeX(tex, true)), back) : null; if (ml) ml(false); // (2.4.0: where the caret of the textbook input is; the value went behind all of it)
    // the value of the tap before, with nothing typed and the caret not moved since: the field as it was before it
    let replaced = null;
    if (tapRef && tapRef.f === f && f.value === tapRef.after && f.selectionStart === tapRef.end && f.selectionEnd === tapRef.end) {
      replaced = tapRef.h;
      f.value = tapRef.before;
      // ((2.2.0, ChatGPT's 2nd review, QRF-62) the same selection as the first tap takes the place of the value: "12" of "12 + 3" chosen, answers 5 then 7:
      // "7 + 3" (it was "7×12 + 3": the 12 came back)
      f.setSelectionRange(tapRef.at, tapRef.until);
    } else if (boxSelected(f)) f.value = ''; // (a box of a form chosen as a whole: the value takes its place, as insert does)
    const before = f.value;
    let s = f.selectionStart, e = f.selectionEnd;
    if (s === undefined || s === null) { s = e = before.length; }
    const pre = before.trim() && endsWithValue(before.slice(0, s)) ? '×' : '', post = startsWithValue(before.slice(e)) ? '×' : '';
    const fn = /([\p{L}_][\p{L}\p{N}_]*)$/u.exec(before.slice(0, s)), arg = fn && isFunctionName(fn[1]) && !/^[(#]/.test(text) ? '(' + text + ')' : fn && isFunctionName(fn[1]) ? '(' + text + ')' : text;
    // (a selection is replaced; the caret ends right after the value, before the × that may follow it)
    f.value = before.slice(0, s) + pre + arg + post + before.slice(e);
    const pos = s + pre.length + arg.length;
    f.setSelectionRange(pos, pos);
    tapRef = { f, before, at: s, until: e, after: f.value, end: pos, h };
    // ((1.16.2, M1) the answer's value into the empty field, not while a line is edited: the band says a new line is made)
    if (f === exprEl && !asRef && !histEdit && !before.trim()) showFromBand(h, f.value);
    QC.wide.close(h); targetChanged(); if (ml && mlOn()) ml(true); // (2.4.0, K-4)
    if (f === exprEl) {
      if (replaced && replaced !== h) dropTapMark(replaced);
      addTapMark(h, text);
    }
  }
  // ---- the marks in color of the lines whose answers are in the expression (tapMarks)
  const TAP_COLORS = ['#2563eb', '#dc2626', '#7c3aed', '#059669', '#d97706', '#db2777'];
  function addTapMark(h, text) {
    const m = tapMarks.find((x) => x.h === h);
    if (m) m.text = text;
    else {
      const used = new Set(tapMarks.map((x) => x.color));
      tapMarks.push({ h, text, color: TAP_COLORS.find((c) => !used.has(c)) || TAP_COLORS[tapMarks.length % TAP_COLORS.length] });
    }
    paintTapMarks();
  }
  function dropTapMark(h) { tapMarks = tapMarks.filter((x) => x.h !== h); paintTapMarks(); }
  // (after each change of the field: a value that is no longer in it, or a line no longer in the history, loses its mark)
  function pruneTapMarks() {
    if (!tapMarks.length) return;
    const v = exprEl.value;
    const keep = tapMarks.filter((x) => v.indexOf(x.text) >= 0 && history.indexOf(x.h) >= 0);
    if (keep.length !== tapMarks.length) { tapMarks = keep; paintTapMarks(); }
  }
  function tapMarkOf(h) { return tapMarks.find((x) => x.h === h) || null; }
  function paintTapMark(it) {
    const m = tapMarkOf(it._h);
    it.classList.toggle('h-ref', !!m);
    if (m) it.style.setProperty('--ref', m.color); else it.style.removeProperty('--ref');
    let tag = it.querySelector(':scope > .h-ref-tag');
    if (m && !tag) { tag = el('span', { class: 'sr-only h-ref-tag', text: tr('t.its-answer-is-in-the.b79174', '(its answer is in the expression)', '（この答えを式で使っています）') }); it.append(tag); }
    else if (!m && tag) tag.remove();
  }
  function paintTapMarks() { for (const it of histEl.querySelectorAll('.h-item')) paintTapMark(it); }
  // The history is drawn in chunks (1.12.0): the newest HIST_CHUNK lines at once, then the older
  // ones a chunk at a time, at the top, when the page is idle, keeping what is on the screen in
  // place. Drawing all 300 lines (fractions and roots in math notation) took about a second on a
  // phone at every start, and again after every result once the history was full, as the oldest
  // line then went and the whole history was drawn again. olderLeft: the oldest lines not drawn yet.
  const HIST_CHUNK = 40;
  let olderLeft = 0; const olderJob = QalcCore.async.latest('olderLines');
  function renderHistory(scroll) {
    histEl.textContent = '';
    olderLeft = 0;
    olderJob.next();
    if (!history.length) {
      // nothing calculated yet: say what to do and offer a few examples to try
      const chips = el('div', { class: 'ex-chips' });
      for (const x of STARTERS().filter((x) => !x.more)) chips.append(tapButton(Object.assign({ class: 'ex-chip' + (x.expr ? '' : ' ex-open'), text: x.expr ? toDisplay(x.expr) : x.label }, x.say ? { 'aria-label': x.say + ' (' + toDisplay(x.expr) + ')', title: x.say } : {}), () => runStarter(x)));
      histEl.append(KM.isNew() ? el('div', { class: 'empty first' }, ...KM.first(chips, firstModes())) : el('div', { class: 'empty' },
        el('div', { class: 'empty-t', html: tr('t.type-an-expression-and-press.da50c6', 'Type an expression and press <b>=</b>: the results stay here', '式を入力して <b>=</b> を押すと、ここに結果が残ります') }),
        el('div', { class: 'empty-sub', text: tr('t.tap-a-result-to-insert-it.b1fec6', 'Tap a result to insert it into the expression, or touch and hold it to copy it.', '結果をタップすると式に挿入、長押しするとコピーできます。') }),
        el('div', { class: 'empty-try', text: tr('t.tap-an-example-to-try-it.fb6471', 'Tap an example to try it', '例をタップして試す') }), chips,
        tapButton({ class: 'btn ex-more', text: tr('t.examples-and-tips.8ac652', 'Examples and tips', '使い方と例を見る') }, () => openExamples()),
        firstModes())); // ((2.3.1, D-196) in the place of the line that said where the natural display is turned off)
      histEl.scrollTop = 0; // read from the top (results are followed at the bottom)
      histPinned = false;
      markHistScrolled();
      return;
    }
    firstModes(true); // (there is a line: the choice of the screen does not come back when the history is cleared)
    // lines pinned with a star (1.12.0): at the top, in the order they were calculated
    const pinned = history.filter((h) => h && h.star);
    if (pinned.length) {
      const sec = el('div', { class: 'h-pinned', role: 'group', 'aria-label': tr('t.pinned.f93121', 'Pinned', '固定') }, el('div', { class: 'h-pin-t', text: tr('t.pinned.9bd1be', '★ Pinned', '★ 固定') }));
      for (const h of pinned) sec.append(historyItem(h));
      histEl.append(sec);
    }
    const first = Math.max(0, history.length - QC.start.lines(HIST_CHUNK)); // ((2.3.2, item 46) at the start those that can be seen, the rest when the page has nothing else to do)
    const frag = document.createDocumentFragment();
    for (let i = first; i < history.length; i++) if (!history[i].star) frag.append(historyItem(history[i]));
    histEl.append(frag);
    if (newsCard) histEl.append(newsCard);
    refreshSteps(); // (1.15.0: the next steps under the newest answer)
    fitMatrices(histEl);
    if (scroll) { histEl.scrollTop = histEl.scrollHeight; histPinned = true; }
    olderLeft = first;
    if (olderLeft) drawOlderLater(olderJob.now());
    markHistScrolled();
  }
  function drawOlderLater(job) {
    // ((2.3.2, item 47) not while keys are pressed: it goes on 400 ms after the last. (2.3.1, D-227) Nor before the engine is there (lines(0) is 0 then), 5 s at most, while the end of the history is shown: with answers of 200,000 digits the lines above took a second in between)
    const go = () => { const now = performance.now(), wait = Math.max(bindLongPress.up + 400 - now, now < 5000 && histPinned && QC.start.lines(0) ? 50 : 0); if (wait > 0 && olderJob.current(job)) setTimeout(() => drawOlderLater(job), wait); else drawOlder(job); };
    if (window.requestIdleCallback) window.requestIdleCallback(go, { timeout: 400 });
    else setTimeout(go, 30);
  }
  function drawOlder(job) {
    if (!olderJob.current(job) || olderLeft <= 0) return;
    const to = Math.min(olderLeft, history.length), from = Math.max(0, to - HIST_CHUNK);
    const items = [];
    for (let i = from; i < to; i++) if (!history[i].star) items.push(historyItem(history[i]));
    const fromBottom = histEl.scrollHeight - histEl.scrollTop;
    const firstItem = histEl.querySelector(':scope > .h-item');
    // ((2.3.2, item 47) fitted all together, in a box of their own for a moment: one by one, the browser laid out the whole history for each line, and with 1,000 lines the keys waited up to a second at the start)
    const box = el('div', {}, ...items);
    histEl.insertBefore(box, firstItem); // (below the pinned lines)
    fitMatrices(box);
    box.replaceWith(...items);
    histEl.scrollTop = histEl.scrollHeight - fromBottom; // the lines on the screen stay where they were
    olderLeft = from;
    if (olderLeft) drawOlderLater(job);
  }
  // all lines drawn now (to search them)
  function drawAllOlder() { while (olderLeft > 0) drawOlder(olderJob.now()); }
  // (1.15.0) the expression of a line of the history written as above the input field: × for *, √ for sqrt, π for pi,
  // and a simple power raised (x^2 → x², 10^-3 → 10⁻³); what is in quotes stays. Only the display: touching the line
  // puts back the expression as typed
  function prettyExpr(s) {
    if (!s || s.length > 2000) return s;
    return s.split(/("[^"]*"|'[^']*')/).map((part, i) => (i % 2 ? part : part
      .replace(/\*\*/g, '^')
      .replace(/ *\* */g, ' × ')
      .replace(/(^|[^\p{L}\p{N}_])sqrt\(/gu, '$1√(')
      .replace(/(^|[^\p{L}\p{N}_])cbrt\(/gu, '$1∛(')
      .replace(/(^|[^\p{L}\p{N}_])pi(?![\p{L}\p{N}_])/gu, '$1π')
      // ((1.18.0) 4^2) also: a ")" that closes an outer group is not taken as part of the power)
      .replace(/\^(?:\(([−-]?)(\d{1,4})\)|([−-]?)(\d{1,4}))(?![\d.,(])/g, (m, s1, d1, s2, d2) => supText(d1 !== undefined ? s1 + d1 : s2 + d2))
    )).join('');
  }
  // ((2.5.0, K-6) the expression of a line as it is seen, whatever was typed: 1/3 + 1/4 and √2 × 3. What is edited, copied and written to a file is what was typed)
  const seenExpr = /** @param {string} t @param {any} [tool] @returns {string} */ (t, tool) => groupText(prettyExpr(toDisplay(tool ? t : QalcCore.asks.laidOut(String(t || '')))), true);
  // one line of the history: the expression, the result and its warnings
  function historyItem(h) {
    const res = el('div', { class: 'h-res' });
    // ((2.0.0, the review of 12-06) a line kept by a tool of IT: its mark, what was put in and the answer, as text; a tap opens the tool)
    if (h.tool) {
      res.append(el('span', { class: 'h-tool-ans', text: h.result }));
      // (the small picture: a Venn diagram, the rows of a truth table; drawn by the tools of IT once they are read)
      if (h.mini) { const ph = el('span', { class: 'h-mini' }); res.append(ph); loadIT().then((IT) => { const e = IT.mini(h.mini, itApi()); if (e) ph.append(e); }).catch(() => { }); }
    }
    else showResult(res, QC.seen.line(h), h.msgs);
    // ((1.16.2, R3) the expression with the groups of digits of the answers, 17,400,353,377,512 / 3: only as shown)
    const item = el('div', { class: 'h-item' + (h.tool ? ' h-tool' : '') + (h.star ? ' starred' : '') + (histEdit && histEdit.h === h ? ' editing' : '') }, el('div', { class: 'h-expr' }, h.tool ? el('span', { class: 'wr' }, el('span', { class: 'h-tool-ico', text: h.icon || '◆' }), el('span', { text: ' ' + clip(h.tin || '', 300) })) : el('span', { class: 'wr', text: clip(seenExpr(h.expr, h.tool), 2000) /* (2.6.0: three lines with a typed number of 200,000 digits took a minute at every start; ✎ and ⤢ have all of it) */ })), res);
    item._h = h;
    if (kept && kept.h === h) { item.hidden = true; item.classList.add('h-kept'); } // ((1.17.1) in the field for now)
    if (h.fs && h.fs !== 1) item.style.setProperty('--lfs', String(h.fs)); // (1.16.2, Z4: the size of this line)
    if (h.n > 9) item.style.setProperty('--nd', String(h.n).length); placeNumbers(); // (2.4.0, K-3: the room of its number, style.css; 1.16.2, R4)
    if (histFiltered()) filterSoon(); // ((2.4.0, H-3) every line drawn while the search is open, whoever draws it
    if (histEdit && histEdit.h === h) queueLive(); // (1.16.2, E)
    // (1.16.0, feature/hist-excel) its number, and a line it refers to (#12) that is no longer in the history
    if (!h.n) numberLines();
    // (1.16.0, feature/hist-ux, U1) the number is a button: a tap puts "#12" into the expression, as pointing at a cell in a
    // spreadsheet (a tap on the answer puts its value); touching and holding it opens the menu of the line as elsewhere
    // ((2.2.0, ChatGPT's 2nd review, QRF-70) a line without a number: "#?", not a button that puts "#undefined" in
    item.append(el('button', { class: 'h-no', type: 'button', ...(h.n ? {} : { disabled: true }), text: '#' + (h.n || '?'), 'aria-label': trf('t.put-it-into-the-expression.78ff73', '#{0}: put it into the expression (this line by its number)', '#{0}：式に入れる（番号でこの行を使う）', h.n || '?') }));
    const gone = lineRefs(h.expr).filter((n) => n === '?' || !history.some((x) => x && x.n === n));
    // ((fix/hist-table-220, HT-4) and ans (ans2 …) of a line no longer in the history (deleted, cleared or past 300 lines), as #12 of one: the
    // answer is the one from before (until then nothing was said, and working it out again said "#5: that line is no longer in the history")
    if (!gone.length && Array.isArray(h.ansAt)) {
      for (const m of referenceText(h.expr).matchAll(/(^|[^\p{L}\p{N}_])ans([1-5]?)(?![\p{L}\p{N}_])/gu)) {
        const no = h.ansAt[(m[2] ? +m[2] : 1) - 1]; // num-ok: index (ans2 … ans5)
        if (no !== undefined && no !== null && !(no > 0 && history.some((x) => x && x.n === no))) { gone.push(no > 0 ? no : '?'); break; }
      }
    }
    if (gone.length) item.append(el('div', { class: 'h-msg warning h-gone', text: trf('t.is-no-longer-in-the-history.f7943d', '#{0} is no longer in the history: this answer is the one from before', '#{0} の行は消されました（この答えは消える前の値です）', gone[0]) }));
    if (tapMarks.length) paintTapMark(item);
    if (histFlash.size && histFlash.get(h) > clock.now()) item.classList.add('h-flash');
    if (h.note) item.insertBefore(el('div', { class: 'h-note', text: h.note }), item.firstChild);
    for (const m of (h.msgs || []).filter((x) => x.type !== 'near')) item.append(isMisplaced(m) ? el('div', { class: 'h-msg warning h-ignored', role: 'note', text: '⚠ ' + ignoredNote([m], h.ign) }) : el('div', { class: 'h-msg ' + m.type }, QC.give.oldRates(m) || lineMessage(m)));
    if (h.cas && h.cas.by === 'giac') item.append(el('div', { class: 'h-msg h-cas', text: tr('t.calculated-with-giac.cf468f', 'Calculated with Giac', 'Giac で計算') })); // ((2.1.0, feature/cas-giac, D-021)
    if (h.expr && !h.tool && / in /.test(h.expr)) { const inch = inchNote(h.expr); if (inch) item.append(el('div', { class: 'h-msg note' }, inch)); }
    // ⋯ opens the same menu as touching and holding the line (1.12.0: nothing only by a long touch);
    // the dots are drawn by style.css, so that the text of the line stays the expression and the result
    item.append(el('button', { class: 'h-more', type: 'button', 'aria-label': menuName(h) }));
    // ((1.16.3, W2, the owner's choice of 11-25 06:02) ⤢ "View whole" in the left column, only where there is room for it (a
    // line high enough) or where something goes past the edge (math, a matrix): placeNumbers shows it; a short line keeps
    // its height, and "View whole" in its ⋯ as before)
    item.append(el('button', { class: 'h-wv', type: 'button', text: '⤢', tabindex: '-1', 'aria-label': trf('t.view-whole.dd7512', '#{0}: view in full', '#{0}：全体を見る', h.n) }));
    // (1.16.0, feature/hist-excel: while choosing lines, touching and holding one chooses all the lines from the one chosen
    // last to it, as a range of cells)
    bindLongPress(item, () => { if (!histSel) historyMenu(h); else selectRange(item); }, (target) => {
      if (histSel) { toggleSelected(item); return; }
      if (target.closest('.old-rates')) return; // (K-7: its own click says it whole)
      if (target.closest('.h-more')) { historyMenu(h); return; }
      if (target.closest('.h-wv')) { openWhole(h); return; } // (1.16.3, W2)
      if (target.closest('.h-no')) { if (h.tool && !h.input) { openToolLine(h); return; } insertResult(h, true); focusExpr(); return; } // (U1; (2.5.1, D-250) a line of a tool with a value too: it was in its menu only)
      if (h.tool) { openToolLine(h); return; } // ((2.0.0) the tool, with what was put in)
      // ((1.16.2, E2) a tap on the line being edited, beside its box: the caret into the box)
      if (target.closest('.h-live')) { const c = histEdit && histEdit.cell; if (c) { try { c.focus({ preventScroll: true }); } catch (e) { c.focus(); } } return; }
      if (target.closest('.h-expr')) startHistEdit(h); // (1.15.0: the line edited in place)
      else insertResult(h);
      focusExpr();
    });
    return item;
  }
  // A very long result (thousands of digits) scrolls inside a box at most 70 % as high as the
  // history, so that the history can still be scrolled past it (.h-res in style.css).
  function fitResultBox() {
    const hh = histEl.clientHeight;
    if (!(hh > 0)) return;
    const v = Math.max(96, Math.round(hh * 0.7)) + 'px';
    if (document.documentElement.style.getPropertyValue('--res-max') === v) return;
    // ((1.16.5) while older lines are read, the line in the middle of the history stays where it is when the boxes of long
    // answers follow the history's height (the result under the field, the phone's keyboard): the browser does not keep it, a
    // change of max-height stops its scroll anchoring, and the lines moved by 9 px for each long answer above. At the end of
    // the history, keepHistEnd keeps the end; a line kept in sight (histReveal) is kept by its own run)
    let keep = null;
    if (!histPinned && !(histReveal && performance.now() < histReveal.until)) {
      const top = histEl.getBoundingClientRect().top, mid = top + histEl.clientHeight / 2;
      const it = Array.from(histEl.querySelectorAll(':scope > .h-item')).find((x) => x.getBoundingClientRect().bottom > mid);
      if (it) keep = [it, it.getBoundingClientRect().top - top];
    }
    document.documentElement.style.setProperty('--res-max', v);
    if (keep && keep[0].isConnected) {
      const d = keep[0].getBoundingClientRect().top - histEl.getBoundingClientRect().top - keep[1];
      if (Math.abs(d) >= 1) histEl.scrollTop += d;
    }
  }
  if (window.ResizeObserver) new ResizeObserver(fitResultBox).observe(histEl);
  else window.addEventListener('resize', fitResultBox);
  fitResultBox();
  // A matrix that is wider than the place it is shown in gets smaller characters (down to 60 %);
  // if it is still too wide it can be moved sideways.
  function fitMatrices(root) {
    const inHist = root === histEl || !!(root.closest && root.closest('#history'));
    if (inHist) oneLinesOff(root); // ((1.17.1, C①) measured in two rows first)
    fitLines(root); // (1.15.0: and the lines of the results)
    for (const g of root.querySelectorAll('.mx')) {
      g.style.fontSize = '';
      let scale = 1;
      for (let i = 0; i < 4 && scale > 0.6 && g.clientWidth > 0 && g.scrollWidth > g.clientWidth + 1; i++) {
        scale = Math.max(0.6, scale * g.clientWidth / g.scrollWidth - 0.01);
        g.style.fontSize = (0.84 * scale).toFixed(3) + 'em'; // 0.84em is the size in style.css
      }
    }
    if (inHist) oneLines(root);
    fadesIn(root); // (1.16.2, S2, S3)
    if (inHist) placeNumbers(); // ((1.16.3, W2) ⤢ where something goes past the edge)
  }
  document.addEventListener('qc-width', () => fitMatrices(histEl)); // ((2.2.1, UI-02) the lines of the history got narrower or wider (choosing lines))
  onScreen(9, (font) => { if (font) fitMatrices(histEl); });
  // ((1.17.1, the owner's request of 11-29 16:03 (C①)) a short line of the history in one row: "#12  12 × 7 = 84", when its expression
  // and its answer fit in one row at the size of now (nothing made smaller for it). Two rows as before for a line that does not
  // fit, a matrix or math notation, the exact and the approximate answers, a note, a message, the line being edited (and the line
  // kept in the field, until it is drawn). Taps, touching and holding, the number, the menu, a star, searching and choosing lines
  // are those of the line as before (style.css: the expression takes the room left of the answer)
  const oneItems = (root) => (root.classList && root.classList.contains('h-item') ? [root] : Array.from(root.querySelectorAll('.h-item')));
  function oneLinesOff(root) { for (const it of oneItems(root)) if (it.classList.contains('h-one')) it.classList.remove('h-one', 'h-thin'); }
  function oneLineMay(it) {
    const h = it._h;
    if (!h || h.note || it.hidden || it.classList.contains('editing') || it.classList.contains('live') || !it.offsetParent) return false;
    if (it.querySelector(':scope > .h-msg, :scope > .h-note, :scope > .h-live, .mx, .math, .katex')) return false;
    const res = it.querySelector(':scope > .h-res');
    if (!res || res.classList.contains('two') || res.classList.contains('brk')) return false;
    const lines = res.querySelectorAll(':scope > .r-line');
    if (lines.length !== 1 || lines[0].textContent.length > 60) return false;
    const base = lines[0].classList.contains('r-ap') ? 0.86 : 1, f = lines[0].style.fontSize ? parseFloat(lines[0].style.fontSize) : 1;
    return f >= base - 0.001; // (an answer made smaller to fit the width is a long one)
  }
  function oneLines(root) {
    const cand = oneItems(root).filter(oneLineMay);
    if (!cand.length) return;
    for (const it of cand) it.classList.add('h-one');
    // (the expression gives way to the answer: an answer too wide leaves it cut)
    // (measured by the width of its text: what goes past the left edge of a box aligned right is not in its scrollWidth)
    const no = cand.filter((it) => {
      const ex = it.querySelector(':scope > .h-expr'), wr = ex && ex.querySelector(':scope > .wr');
      if (!ex || !wr || ex.clientWidth < 8) return true;
      const star = it.classList.contains('starred') ? parseFloat(getComputedStyle(ex).fontSize) * 1.3 : 0;
      const over = wr.getBoundingClientRect().width + star - ex.clientWidth - 0.5;
      if (over <= 0) return false;
      // ((2.5.0, K-6) a line that stays on one line with thinner spaces round its signs: .06em less for each, .h-thin)
      const thin = over <= wr.textContent.split(' ').length * 0.06 * parseFloat(getComputedStyle(ex).fontSize) - 1; // num-ok: draw
      if (thin) it.classList.add('h-thin');
      return !thin;
    });
    for (const it of no) it.classList.remove('h-one');
  }
  // (1.16.2, S2 and S3, the review of 11-24 22:22) what is wider than the screen (a matrix, an answer or an expression in math
  // notation) scrolls sideways with a finger, and a soft edge shows on the side where more is hidden (cut-l, cut-r)
  function edgeFade(b) {
    if (!b || !b.isConnected) return;
    const more = b.scrollWidth - b.clientWidth > 2;
    b.classList.toggle('cut-l', more && b.scrollLeft > 2);
    b.classList.toggle('cut-r', more && b.scrollLeft < b.scrollWidth - b.clientWidth - 2);
  }
  QC.give.fade = edgeFade;
  const FADE_SEL0 = '#mathview, .mx, .h-res.math, .preview.math, .wv-box, .entry.kept #expr';
  // ((1.16.3, F1) with "after N characters" and "never": also the expressions, the answers, the result under the field and the
  // boxes to type in)
  const FADE_SEL1 = FADE_SEL0 + ', .h-expr, .h-res, .preview, .r-line.math, .wscroll, #expr, .h-cell';
  const fadeSel = () => (wrapMode() === 'edge' ? FADE_SEL0 : FADE_SEL1);
  function fadesIn(root) {
    if (!root) return;
    const sel = fadeSel();
    if (root.matches && root.matches(sel)) edgeFade(root);
    for (const b of root.querySelectorAll(sel)) edgeFade(b);
  }
  document.addEventListener('scroll', (e) => { const b = e.target; if (b && b.matches && b.matches(fadeSel())) edgeFade(b); }, true);
  window.addEventListener('resize', () => { fadesIn(histEl); fadesIn($('.entry')); });
  // ((1.18.0, found by the independent test of 11-30) a tap handled on pointerup that opens something (the menu of ⋯, a view): the
  // click the browser sends after a finger's tap goes to what is under the finger then, the dimmed background of the menu, which
  // closed the menu at once (a mouse's click goes to what was pressed). The first click within 0.7 s, when it lands on the dimmed
  // background, is dropped; any other click goes on as before (found by the full suite f118c: a click on the menu soon after a tap
  // with no click of its own, as some tests send, was dropped too)
  function dropStrayClick(node) {
    const t0 = performance.now();
    const once = (ev) => {
      window.removeEventListener('click', once, true);
      if (performance.now() - t0 < 700 && ev.target && ev.target.id === 'scrim' && !node.contains(ev.target)) { ev.stopPropagation(); ev.preventDefault(); }
    };
    window.addEventListener('click', once, true);
    setTimeout(() => window.removeEventListener('click', once, true), 700);
  }
  // (up: when a finger last left the page, anywhere: the click after it is of that touch, whichever line has moved under it meanwhile)
  bindLongPress.up = -1e9;
  for (const n of ['pointerup', 'pointercancel']) window.addEventListener(n, () => { bindLongPress.up = performance.now(); }, true);
  QC.give.lifted = () => { bindLongPress.up = 0; }; KM.last = () => history[history.length - 1];
  function bindLongPress(node, onLong, onTap) {
    let timer = null, sx = 0, sy = 0, long = false;
    node.addEventListener('pointerdown', (e) => {
      e.preventDefault(); // keep the focus (and the caret) in the expression field
      sx = e.clientX; sy = e.clientY; long = false;
      timer = setTimeout(() => { timer = null; if (pinchBusy()) return; long = true; vibrate(); onLong(); }, 480); // (1.16.2, Z: not in a pinch)
    });
    node.addEventListener('pointermove', (e) => {
      if (timer && (Math.abs(e.clientX - sx) > 10 || Math.abs(e.clientY - sy) > 10)) { clearTimeout(timer); timer = null; }
    });
    node.addEventListener('pointerup', (e) => {
      QC.press.lifted(node);
      if (timer) { clearTimeout(timer); timer = null; if (!long && !pinchBusy()) { onTap(e.target); dropStrayClick(node); } }
      if (long) {
        // the browser may still send a click, which would land on the menu's dimmed background
        const kill = (ev) => { ev.stopPropagation(); ev.preventDefault(); };
        window.addEventListener('click', kill, true);
        setTimeout(() => window.removeEventListener('click', kill, true), 500);
      }
    });
    node.addEventListener('pointercancel', () => { clearTimeout(timer); timer = null; });
    // ((2.3.0, NG-630) a plain click, as a screen reader, switch access and the keyboard (Enter on ⋯, #n) send it, with no touch before
    // it: until then nothing happened. The click that follows a touch, which has done its work, is left out, on another line too:
    // the lines move when one is tapped, NG-360: one tap chose two lines)
    node.addEventListener('click', (e) => { if (performance.now() - bindLongPress.up > 700) onTap(e.target); });
    node.addEventListener('contextmenu', (e) => e.preventDefault());
  }
  // ((1.16.3, W2, the owner's choice of 11-25 06:02 and wish of 06:04) ⤢ under the ⋯ in every line that is more than the shortest: its
  // expression or its answer on two lines or more (wrapped, or two answers), or something going past the edge (math, a matrix). Where the
  // left column has no room for it, that line only gets a little higher; the shortest lines have none and keep their height.
  // (2.4.0, K-3, D-236) The ⋯, the number and ⤢ have one place in every line, given by style.css alone (--hc, --nx, --nw): until then the
  // number was put beside the first line of the answer here, and stood under the ⋯ in a line of two rows and beside it in one of one row.
  // All read first, then all set, once a frame
  let numQ = false;
  function placeNumbers() {
    if (numQ) return;
    numQ = true;
    requestAnimationFrame(() => {
      numQ = false;
      const spots = [], over = wrapMode() === 'edge' ? '.mx, .r-line.math' : '.mx, .r-line.math, .h-expr, .h-res';
      const tall = (b) => { const r = b && b.getBoundingClientRect(); return !!r && r.height > parseFloat(getComputedStyle(b).fontSize) * 1.75; };
      for (const it of histEl.querySelectorAll('.h-item')) {
        const res = it.querySelector(':scope > .h-res');
        if (!res || !res.offsetParent || !it.querySelector(':scope > .h-wv')) continue;
        const one = it.classList.contains('h-one') && !it.classList.contains('editing') && !it.classList.contains('live'); // ((1.17.1, C①) a line in one row)
        spots.push([it, !one && (tall(it.querySelector(':scope > .h-expr')) || tall(res) || Array.from(it.querySelectorAll(over)).some((b) => b.scrollWidth > b.clientWidth + 2))]);
      }
      for (const [it, want] of spots) it.classList.toggle('wv-on', want);
    });
  }
  window.addEventListener('resize', () => placeNumbers());
  // (1.16.2, Z4, the owner's wish of 11-24 21:38) The text of one line, or of the lines selected, larger or smaller: a factor
  // on the size of the history, kept with the line (h.fs: when the app is opened again and after Delete → Undo; copying, the
  // table and the CSV file do not have it), shown at once as the slider moves, with "Back (the size of the history)". The
  // box of the line when it is edited has its size too. 0.6 to 2 times, and not over 2.5 times the normal size with the size
  // of the history (nothing wider than the screen: the lines wrap).
  const LINE_FS_MIN = 0.6, lineFsMax = () => Math.max(1, Math.min(2, 2.5 / histScale()));
  function lineFsApply(h) {
    for (const it of histEl.querySelectorAll('.h-item')) {
      if (it._h !== h) continue;
      if (h.fs && h.fs !== 1) it.style.setProperty('--lfs', String(h.fs)); else it.style.removeProperty('--lfs');
      fitLines(it); // ((1.17.0) its answer made to fit its new size)
    }
    placeNumbers();
  }
  function lineSizeSheet(list) {
    list = list.filter((h) => history.indexOf(h) >= 0);
    if (!list.length) return;
    if (sheetResolve) closeSheet(null);
    const sh = $('#sheet'), max = lineFsMax(), lo = Math.round(LINE_FS_MIN * 100), hi = Math.floor(max * 100);
    sh.textContent = '';
    const title = list.length === 1 ? trf('t.text-size-of.832be8', 'Text size of #{0}', '#{0} の文字の大きさ', list[0].n) : trf('t.text-size-of-lines.da93bb', 'Text size of {0} lines', '{0} 行の文字の大きさ', list.length);
    const val = el('span', { class: 'ts-val', 'aria-hidden': 'true' });
    const range = el('input', { type: 'range', class: 'ts-range', min: String(lo), max: String(hi), step: '1', 'aria-label': title });
    const back = el('button', { class: 'btn ts-reset', type: 'button', text: tr('t.back-the-size-of-the-history.4225d0', 'Back (the size of the history)', '元に戻す（履歴の大きさに合わせる）') });
    // ((2.2.0, QRF-77) show: only the controls (the sheet opened); the lines change when the slider is moved or Back is tapped. Until then
    // opening and closing the sheet gave every line chosen the size of the first)
    const set = (n, show) => {
      const f = Math.max(lo, Math.min(hi, n)) / 100;
      if (!show) for (const h of list) { if (Math.abs(f - 1) < 0.005) delete h.fs; else h.fs = f; lineFsApply(h); }
      range.value = String(Math.round(f * 100)); val.textContent = Math.round(f * 100) + QC.PCT; range.setAttribute('aria-valuetext', Math.round(f * 100) + QC.PCT);
      back.hidden = list.every((h) => !h.fs || Math.abs(h.fs - 1) < 0.005);
      if (histEdit && list.indexOf(histEdit.h) >= 0) syncLiveRow();
    };
    range.addEventListener('input', () => set(Number(range.value)));
    range.addEventListener('change', () => saveHistory());
    back.addEventListener('click', () => { set(100); saveHistory(); });
    sh.append(el('div', { class: 'stitle', text: title }), el('div', { class: 'ts-box line-ts' }, el('div', { class: 'ts-row' }, range, val), back),
      el('button', { text: tr('t.close.bbfa77', 'Close', '閉じる'), onclick: () => closeSheet(null) }));
    set(Math.round((list[0].fs || 1) * 100), true);
    // (the first line in sight above the sheet)
    const it = Array.from(histEl.querySelectorAll('.h-item')).find((x) => x._h === list[0]);
    if (it) { it.scrollIntoView({ block: 'start' }); pinHistHere(); } // ((1.16.5) the app's own scroll: the end no longer followed if it left it)
    sheetResolve = () => { saveHistory(); };
    $('#scrim').classList.add('show', 'over-panels');
    sh.classList.add('open');
    sh.inert = false;
    range.focus({ preventScroll: true });
  }
  // ((2.3.0, NG-636) "#12: Menu of this result": the name of ⋯ and of the sheet it opens (which began with the time of the line))
  const menuName = (h) => '#' + (h.n || '?') + tr('t.x.ceca32', ': ', '：') + tr('t.menu-of-this-result.3fd714', 'Menu of this result', 'この結果のメニュー');
  async function historyMenu(h) {
    if (history.indexOf(h) < 0) return;
    // when it was calculated, the expression and the result (the time first: the title shows 4 lines at most)
    // a result with x (a function of x): differentiate, integrate, draw it or put in a value for x
    const fx = functionOfX(h);
    // the graph that fits the result, or else the expression (1.8.4: also in x and y, equations, functions)
    const gsrc = [insertText(h), h.expr].find((s) => s && graphRoute(s)) || null, groute = gsrc ? graphRoute(gsrc) : null;
    const gItem = groute ? ['g-plot', graphLabel(groute)] : null;
    // ((2.2.1, DL-b) "other digits" not for a line whose ans (inside a word, ansπ) is not known, or has no exact value; asked for 600 ms at most)
    const rxo = !h.tool && editRefs(h.expr, h), noDigits = !!rxo && !!rxo.own && rxo.hidden && (await Promise.race([rxo.own(), new Promise((r) => setTimeout(() => r(false), 600))])) === false;
    if (history.indexOf(h) < 0) return;
    const more = fx ? [['f-diff', tr('t.differentiate.b1ed3c', 'Differentiate', '微分する')], ['f-int', tr('t.integrate.23d639', 'Integrate', '積分する')],
      gItem || ['f-plot', tr('t.draw-a-graph.aa4cd0', 'Draw a graph', 'グラフにする')], ['f-table', tr('t.table-of-values.1ce7f3', 'Table of values', '値の表')], ['f-subst', tr('t.substitute-a-value-for-x.8c3afc', 'Substitute a value for x', 'x に値を代入する')],
      ['f-solve', tr('t.solve-0-for-x.c633c0', 'Solve = 0 for x', '= 0 として x を求める')]] : [];
    if (!fx && gItem && !(groute.kind === 'points' && !h.cut && insertText(h) && parseMatrix(insertText(h)))) more.push(gItem);
    // a matrix result: edit it and calculate with it in the matrix form
    const mx = !h.cut && insertText(h);
    const mat = mx && parseMatrix(mx) ? mx : null;
    if (mat) more.push(['m-edit', tr('t.matrix-edit-and-calculate.0b8269', 'Matrix: edit and calculate', '行列を編集・計算する')]);
    const mcols = mat ? parseMatrix(mat).rows[0].length : 0;
    if (stepJob(h)) more.unshift(['steps', tr('t.steps-of-the-working.bc80d1', 'Steps of the working', '途中式を見る')]); // (1.18 ①)
    // ((1.18.0, 11-30 06:43) the card of the math of the line)
    const lcard = cardForLine(h), lco = lcard && cardOf(lcard);
    if (lco) more.splice(stepJob(h) ? 1 : 0, 0, ['card', '📖 ' + trf('t.the-math-of-this.94e06d', 'The math of this: {0}', 'この計算の数学：{0}', lco.t)]);
    if (mcols === 2) more.push(['m-plot', tr('t.draw-the-rows-as-points-2d.161b74', 'Draw the rows as points (2D graph)', '各行を点としてグラフに描く（2D）')]);
    else if (mcols === 3) more.push(['m-plot', tr('t.draw-the-rows-as-points-3d.339072', 'Draw the rows as points (3D graph)', '各行を点としてグラフに描く（3D）')]);
    const asked = h.tool ? sheet((h.t ? fmtTime(h.t / 1000) + '\n' : '') + (h.icon || '') + ' ' + clip(h.tin || '', 300) + '\n' + clip(h.result || '', 300), [
      ['open', tr('t.open-in-the-tool.713f5e', 'Open in the tool', '道具で開く'), 'accent'], ...(h.input ? [['ins-ref', trf('t.insert-this-line-by-its.67b5f2', 'Insert #{0} (this line by its number)', '#{0} を式に入れる（番号でこの行を使う）', h.n)]] : []), ['copy-res', tr('t.copy-the-answer.346e2c', 'Copy the answer', '答えをコピー')], ['copy-expr', tr('t.copy-what-was-put-in.b4a757', 'Copy what was put in', '入力をコピー')],
      ['star', h.star ? tr('t.unpin.37752a', '★ Unpin', '★ 固定を外す') : tr('t.pin-at-the-top.737de8', '☆ Pin at the top', '☆ 上に固定')], ['note', h.note ? tr('t.change-the-note.1b2f12', 'Change the note', 'メモを変える') : tr('t.add-a-short-note.9cd96b', 'Add a short note', 'ひとことメモ')],
      ['del', tr('t.delete-this-line.31b65c', 'Delete this line', 'この行を削除'), 'danger']], false, menuName(h)) : sheet((h.t ? fmtTime(h.t / 1000) + (h.edited ? trf('t.edited.809283', ' (edited {0})', '（直した時刻 {0}）', fmtTime(h.edited / 1000)) : '') + '\n' : '') + clip(toDisplay(h.expr), 300) + '\n' + clip(displayText(h.result, false, true), 300) + shownRoundNote(h), more.concat([
      ['details', tr('t.details.dc3dec', 'Details', '詳しく見る')],
      ['whole', tr('t.view-whole.2005f8', 'View in full', '全体を見る')],
      ['copy-expr', tr('t.copy-expression.e3f322', 'Copy expression', '式をコピー')],
      ['share-img', tr('t.share-as-a-picture.80f67a', 'Share as a picture', '画像で共有')], // ((1.22.0, 4) with the small "QCalc" in the corner (setting))
      ['note', h.note ? tr('t.change-the-note.1b2f12', 'Change the note', 'メモを変える') : tr('t.add-a-short-note.9cd96b', 'Add a short note', 'ひとことメモ')],
      ['edit', tr('t.edit-expression.5094b4', 'Edit expression', '式を編集')], ['copy-res', tr('t.copy-result.23400c', 'Copy result', '結果をコピー')],
      ['copy-tex', tr('t.copy-as-latex.d637cb', 'Copy as LaTeX', 'LaTeX でコピー')], ['digits', tr('t.work-it-out-with-other.1a4960', 'Work it out with other digits', '桁数を変えて計算し直す')], // ((1.22.0, 2) the expression and its answer, from the TeX of the math notation)
      ['ins-ans', tr('t.insert-result.1f7337', 'Insert result', '結果を式に挿入')],
      ['ins-ref', trf('t.insert-this-line-by-its.67b5f2', 'Insert #{0} (this line by its number)', '#{0} を式に入れる（番号でこの行を使う）', h.n)],
      ['select', tr('t.select-sum-and-average.3e76b5', 'Select: sum and average', '選ぶ（合計・平均）')],
      ['star', h.star ? tr('t.unpin.37752a', '★ Unpin', '★ 固定を外す') : tr('t.pin-at-the-top.737de8', '☆ Pin at the top', '☆ 上に固定')],
      ['l-size', tr('t.text-size-of-this-line.4c8f38', 'Text size of this line', 'この行の文字の大きさ')],
      ['del', tr('t.delete-this-line.31b65c', 'Delete this line', 'この行を削除'), 'danger']
    ].filter((x) => x[0] !== 'digits' || !noDigits)), !!shownRoundNote(h), menuName(h)); // ((B-10 R6-06, J6-02) with what the next calculations use: read whole, not cut after 4 lines
    if (QC.lineMenu) QC.lineMenu($('#sheet'), { open: tr('t.open.cf9b77', 'Open', '開く'), edit: tr('t.edit.530164', 'Edit', '編集'), 'copy-res': tr('t.copy.af74f7', 'Copy', 'コピー'), 'ins-ref': tr('t.insert.95802d', 'Insert', '式に入れる'), select: tr('t.select.859822', 'Select', '選ぶ'), star: h.star ? tr('t.unpin.2eba6a', 'Unpin', '外す') : tr('t.pin.9c9184', 'Pin', '固定'), del: tr('t.delete.f6fdbe', 'Delete', '削除'), more: tr('t.others-latex-other-digits.1332f9', 'Others (LaTeX, other digits, text size …)', 'そのほか（LaTeX でコピー、桁数を変える、文字の大きさ…）') }, '#' + (h.n || '?'), !!h.star); const a = await asked; // (2.4.0, K-2: qc-linemenu.js)
    if (a === 'open') openToolLine(h);
    else if (a === 'steps') openSteps(h);
    else if (a === 'card') openCard(lcard);
    else if (a === 'm-edit') openForm('mat', { matrix: mat });
    else if (a === 'm-plot') plotMatrixRows(parseMatrix(mat).rows);
    else if (a === 'f-diff') openForm('diff', { f: fx });
    else if (a === 'f-int') openForm('int', { f: fx });
    else if (a === 'f-plot') { if (!(await graphOf(fx))) openPlotWith(fx); }
    else if (a === 'g-plot') graphOf(gsrc);
    else if (a === 'f-solve') openForm('solve', { eqs: [fx + ' = 0'] });
    else if (a === 'f-subst') openForm('subst', { f: fx, focus: 'a' });
    else if (a === 'f-table') openValueTable(fx);
    else if (a === 'details') openDetails(h);
    else if (a === 'whole') openWhole(h);
    else if (a === 'copy-res') { copyText(h.tool ? h.result : copyResultText(h)); reviewMoment('copy'); } // ((1.17.0, item 2) a moment that worked: the review)
    else if (a === 'copy-expr') copyText(h.tool ? h.tin || '' : toDisplay(h.expr)); // ((2.2.1, CE-1) as on the screen, as copySelected; until then 1.5 + 2 with "," set)
    else if (a === 'share-img') shareData(answerPng(h), 'image/png', 'QCalc', 'QCalc-answer');
    else if (a === 'copy-tex') { const t = latexOf(h); if (t) { copyText(t); toast(tr('t.copied-as-latex.5e3ebf', 'Copied as LaTeX', 'LaTeX でコピーしました'), 1600); } }
    else if (a === 'edit') startHistEdit(h);
    else if (a === 'digits') recalcWithDigits(h);
    else if (a === 'ins-ans') insertResult(h);
    else if (a === 'ins-ref') { insertResult(h, true); focusExpr(); }
    else if (a === 'select') openHistSelect(h);
    else if (a === 'l-size') lineSizeSheet([h]);
    else if (a === 'del') {
      const i = history.indexOf(h);
      if (i < 0) return; // the history changed while the menu was open
      // (1.16.0, the review of 11-24, R7: the line being edited is deleted: the editing ends, its expression stays in the field
      // as a new line; Undo brings the line back, not the editing)
      if (histEdit && histEdit.h === h) endHistEdit(true);
      histStore.removeAt(i);
      historyChanged();
      toast.undo(tr('t.line-deleted.78af59', 'Line deleted', '1 行を削除しました'), 5000, { before: h, put: () => {
        if (history.includes(h)) return;
        histStore.insertAt(Math.min(i, history.length), h);
        histStore.keep(history);
        historyChanged();
      } });
    }
    else if ((a === 'star' || a === 'note') && !proGate('history_tools')) return;
    else if (a === 'star') { h.star = !h.star; if (!h.star) delete h.star; historyChanged(); if (h.star) toast(tr('t.pinned-at-the-top-of-the.84dbea', 'Pinned at the top of the history', '履歴のいちばん上に固定しました'), 1800); }
    else if (a === 'note') {
      const t = await promptSheet(tr('t.a-short-note-for-this-line.7abed2', 'A short note for this line', 'この行のひとことメモ'), h.note || '', tr('t.e-g-rent-of-march.3533ed', 'e.g. rent of March', '例：3 月の家賃'));
      if (t === null) return;
      if (t.trim()) h.note = t.trim().slice(0, 120); else delete h.note;
      historyChanged();
    }
  }
