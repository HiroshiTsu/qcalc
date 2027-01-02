  // ------------------------------------------------------ area (2D graph)
  // The area between a function and the x axis, or between two functions, from a to b:
  // integrate(abs(f − g), a, b) by the engine (exact when it can be), shaded in the graph. The
  // crossing points are found in the drawn values and made exact with solve() or precise with
  // secantsolve(); tapping one of the ranges between them puts it into a and b.
  function buildArea2d() {
    const f1 = el('select', { 'aria-label': tr('t.function.f1e410', 'Function', '関数') }), f2 = el('select', { 'aria-label': tr('t.and.cffa50', 'and', 'と') });
    const a = el('input', { 'data-bk': 'cval', inputmode: 'text', autocapitalize: 'off', 'data-fk': '', 'data-fk-next': '', placeholder: 'a', 'aria-label': tr('t.from-x.4db63b', 'from x =', 'x の始め'), 'data-range': 'a' });
    const b = el('input', { 'data-bk': 'cval', inputmode: 'text', autocapitalize: 'off', 'data-fk': '', placeholder: 'b', 'aria-label': tr('t.to-x.ac5921', 'to x =', 'x の終わり'), 'data-range': 'b' });
    const cross = el('div', { class: 'area-cross' });
    const out = el('div', { class: 'area-out', 'aria-live': 'polite' });
    const ins = el('button', { class: 'btn', text: tr('t.put-into-the-input-field.ac9626', 'Put into the input field', '式を入力欄に入れる'), hidden: true });
    // 1.12.0 (BG05): "Area" and "Length" are one switch. Until 1.11.0 they were two buttons that each
    // calculated once (and looked like a switch that did not switch); the length was added below the
    // area, out of sight, and the graph showed both. Now the chosen one is shown, in the results and
    // in the graph, and calculated again by itself when the range, the functions or an edge change.
    const go = tapButton({ class: 'area-mode', 'aria-pressed': 'false', text: tr('t.area.2745de', 'Area', '面積') }, () => setAreaMode('area'));
    const lenBtn = tapButton({ class: 'area-mode', 'aria-pressed': 'false', text: tr('t.length.3bade3', 'Length', '長さ・周') }, () => setAreaMode('len'));
    const modes = el('span', { class: 'seg mini area-modes', role: 'group', 'aria-label': tr('t.result-to-show.cb59b7', 'Result to show', '出す結果') }, go, lenBtn);
    const len = el('div', { class: 'area-out', 'aria-live': 'polite' });
    const rev = buildRevolution(); // 1.11.0: solids of revolution
    // 1.12.0 (B0a): "Area and length ▾" and "Make a solid ▾" are two switches side by side, and
    // each can be opened alone. The functions and the range (with the crossing points) are shared:
    // shown when either is open, so a change in one is the other's too; the shading and the edges
    // (↔) of the range work with either. Until 1.11.0 the solid was inside "Area and length".
    const common = el('div', { class: 'area-common' },
      el('div', { class: 'plot-range' }, f1, el('span', { text: tr('t.and.cffa50', 'and', 'と') }), f2, el('span', { text: tr('t.x.da39a3', '', 'の間') })),
      el('div', { class: 'plot-range' }, el('span', { text: tr('t.x.925900', 'x:', 'x：') }), a, el('span', { text: tr('t.to.3a59c4', ' to ', ' 〜 ').trim() }), b),
      cross);
    const areaOnly = el('div', { class: 'area-only' },
      el('div', { class: 'plot-range area-mode-row' }, modes),
      out, len, ins,
      el('div', { class: 'form-hint', text: tr('t.the-area-is-shaded-in-the.481b12', 'The area is shaded in the graph. Drag one of its two edges (↔) to change the range, or tap a range between crossing points. Parts below the x axis (or below the other function) count as positive. "Length" gives the length of the curve, or the perimeter of the region between two functions.', '面積を求める部分はグラフに色が付きます。両端の ↔ をドラッグすると範囲を変えられ、交点の間の範囲はタップでも選べます。x 軸（またはもう一方の関数）より下の部分もプラスとして数えます。「長さ・周」は曲線の長さ（2 つの関数の間なら囲まれた部分の周の長さ）です。') }),
      buildShapes2d(),
      tapButton({ class: 'btn geo-link', text: tr('t.more-shapes-rectangle.6557f1', 'More shapes: rectangle, triangle, cylinder… ›', 'ほかの図形（長方形・三角形・円柱など）›') }, () => openShapes()))
    const box = el('div', { class: 'area-box' }, common, areaOnly, rev.box);
    areaOnly.hidden = true;
    box.hidden = true;
    const toggle = el('button', { class: 'btn area-toggle', text: tr('t.area-and-length.7598bf', 'Area and length ▾', '面積・長さ ▾'), 'data-act': 'area' });
    // opened: the area between the first function and the x axis (or the second function) is shown at once
    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', () => setAreaOpen(!P.areaUI.areaOpen));
    for (const f of [f1, f2]) f.addEventListener('change', () => { P.areaUI.auto = true; P.areaUI.back = null; P.areaUI.keep(false); areaPairChanged(); });
    store.onFormat('qalc.area', () => ({ a: a.value, b: b.value }), (v) => { a.value = v.a; b.value = v.b; });
    // a typed range is calculated when it is left (or Enter): the chosen result follows by itself
    for (const inp of [a, b]) {
      inp.addEventListener('change', () => computeArea());
      // (feature/ratings, VR01) typed by the person: the range found for a new graph no longer replaces it (below)
      inp.addEventListener('input', () => areaTyped(inp === a ? 'a' : 'b'));
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); inp.blur(); } });
    }
    // the expression of the result shown: the integral of the area, or of the length
    ins.addEventListener('click', () => { const e = P.areaUI.mode === 'len' ? P.lenExpr : P.areaExpr; if (e) useExample(e); });
    // a tap on the result offers the three actions of every tool
    out.addEventListener('click', () => { const U = P.areaUI; if (P.areaExpr && U.areaText && U.areaKey) resultSheet({ title: tr('t.area.2745de', 'Area', '面積'), expr: P.areaExpr, shown: U.areaText, value: { ask: P.areaExpr, near: true } }); });
    len.addEventListener('click', () => { const U = P.areaUI; if (P.lenExpr && U.lenText && U.lenKey) resultSheet({ title: U.lenName || tr('t.length.3bade3', 'Length', '長さ・周'), expr: P.lenExpr, shown: valueShown(U.lenText, 'graph', 'len'), value: { ask: P.lenExpr, near: true } }); });
    P.areaUI = { f1, f2, a, b, cross, out, ins, box, common, areaOnly, areaOpen: false, len, rev, toggle, go, lenBtn, mode: store.get('qalc.area.mode', 'area') === 'len' ? 'len' : 'area', pairGen: QalcCore.async.latest('areaRange'), lenGen: QalcCore.async.latest('areaLength') };
    // ((2.2.1, fix/random-walk-221, RW-8) the second function chosen and the range typed (or an edge dragged, a range between crossing points tapped)
    // are kept with the functions they are for (qalc.area): the app started again put its own range in their place. back: what was kept, given once
    // to the first graph drawn, when it is of the same functions
    P.areaUI.back = store.kept('qalc.area', null);
    P.areaUI.exprs = () => P.series.map((s) => s.expr).join('\n');
    P.areaUI.keep = (range) => { if (P.series && P.series.length) store.persist('qalc.area', Object.assign({ exprs: P.areaUI.exprs(), f1: f1.value, f2: f2.value }, range ? { a: a.value, b: b.value } : {})); };
    showAreaMode();
    // ((2.3.1, T-09) the area, the length and the solid are of the functions drawn and of the range and k as they were worked out: with others in the boxes they cannot be tapped
    P.fits = QC.fn.answersFor([() => [P.ta], () => Array.from(box.querySelectorAll('input:not([type=range]):not([type=checkbox])')).filter((x) => !x.closest('.shape-params'))], () => [out, ins, len, rev.msg, rev.outs, rev.moreOuts]);
    box.addEventListener('input', P.fits.see);
    syncAreaBox(); // "Make a solid" open since the last time (qalc.rev, also of 1.11.0)
    return el('div', { class: 'area-wrap' }, el('div', { class: 'area-toggles' }, toggle, rev.toggle), box);
  }
  // the shared part is shown while either switch is open; the area's own part with "Area and length"
  function syncAreaBox() {
    const U = P.areaUI;
    U.box.hidden = !(U.areaOpen || !U.rev.box.hidden);
    U.areaOnly.hidden = !U.areaOpen;
    U.toggle.classList.toggle('on', U.areaOpen); U.toggle.setAttribute('aria-expanded', String(U.areaOpen));
    revLit(U.rev); // ((1.18.1) not lit when nothing can be turned; (1.18.3) nor when the solid could not be made)
    syncCurveMode();
  }
  // "Area and length ▾" opened or closed: opened, the area between the first function and the x axis
  // (or the second function), between crossing points when there are some, is shown at once
  function setAreaOpen(on) {
    const U = P.areaUI;
    if (!U) return;
    const wasShown = !U.box.hidden;
    U.areaOpen = on;
    syncAreaBox();
    if (on && !wasShown) { U.auto = true; areaFunctionsChanged(); }
    else if (on) computeArea();
    else if (U.box.hidden) { P.area = null; P.revAxis = null; P.revCurve = null; U.rev.gen.next(); draw(); }
    else draw(); // the solid stays: the graph no longer shows the area's value
  }
  // "Make a solid ▾" opened or closed (buildRevolution): opened alone, the region is chosen as for the
  // area (the first function and the x axis, between crossing points) and shaded, and the solid follows
  function revToggled(open) {
    const U = P.areaUI;
    if (!U) return;
    const wasShown = !U.box.hidden;
    syncAreaBox();
    if (open && !(P.series && P.series.length)) { computeRevolution(true); return; } // ((1.18.1) a parametric or polar line, or why not)
    if (open && !wasShown) { U.auto = true; areaFunctionsChanged(); }
    else if (open) { if (P.area) computeRevolution(true); else computeArea(true); }
    else if (U.box.hidden) { P.area = null; P.revAxis = null; P.revCurve = null; draw(); }
    else { P.revCurve = null; draw(); }
  }
  // "⟳ 3D" (1.12.0, BG20: until then it opened "Make a solid" in 2D only, and the 3D view needed "View in 3D"
  // as well, though the button says 3D). With Pro: the solid of "Make a solid" (the shaded region around the
  // axis chosen, the x axis at first) is calculated in 2D, and then the 3D view opens at once, where the
  // solid grows from 0° to 360° and its volume is shown large; "← Back to 2D" goes back to the same region
  // and axis. Without Pro: the solid in 2D (its mirrored cut and its volume, free), with the row "Turn it in
  // 3D (QCalc Pro)" above the results, and the first time a line that says what happened.
  // ((1.18.3) the solid could not be made: why, kept (R.failText); as a toast too when "⟳ 3D" asked for it within the last minute; and
  // "⟳ 3D" not lit. A wrong k says why under its field (fail(' ')))
  function revFailed(R, text) {
    const t = String(text || '').trim() || (R.kErr && R.kErr.textContent.trim()) || tr('t.could-not-calculate-the.038fe0', 'Could not calculate the solid', '回転体を計算できませんでした');
    R.failText = t;
    if (R.asked && clock.now() - R.asked < 60000) { R.asked = 0; toast(t, 4000); }
    revLit(R);
  }
  function revLit(R) { if (P.revBtn && R) P.revBtn.classList.toggle('on', !R.box.hidden && canTurn() && !R.failText); }
  function revTo3d() {
    const U = P.areaUI, R = U && U.rev;
    if (!R) return;
    // ((1.18.1) nothing that can be turned (no line, or only implicit ones): it says why, and does not light)
    if (!canTurn()) { toast(noFnReason(true), 4000); return; }
    // ((1.18.3, the owner's report of 12-01 14:04: the 8 x = cos t, y = sin 2t: "⟳ 3D" seemed to do nothing; why was in the box, out of
    // sight) the solid that could not be made says why at the button too, each time: at once when it is known, else when the
    // calculation ends (revFailed)
    R.asked = clock.now();
    if (!R.box.hidden && R.failText) { R.asked = 0; toast(R.failText, 4000); return; }
    const pro = may3d(), first = !pro && !store.get('qalc.rev3dfree', false); // (feature/ratings: or the free trial of 3D)
    // (the hint about the axes, shown the first time "Make a solid" opens, waits for a later time: it is
    // about the 2D graph, which is left at once with Pro, and the line below says more without it)
    const hint = store.get('qalc.revhint', false);
    if (R.box.hidden) { store.persist('qalc.revhint', true); R.open(); store.persist('qalc.revhint', hint); }
    if (R.box.hidden) return;
    if (R.failText) { R.asked = 0; toast(R.failText, 4000); return; }
    if (!pro) {
      R.proRow.hidden = false; R.view.hidden = true;
      if (first) { store.persist('qalc.rev3dfree', true); setTimeout(() => toast(tr('t.the-solid-and-its-volume-are.a9af2d', 'The solid and its volume are shown in 2D. Turning it in 3D is a QCalc Pro feature.', '2D のグラフに立体の形と体積を表示しました。3D で回して見るのは QCalc Pro の機能です'), 6000), 300); }
      return;
    }
    if (R.three && !R.view.hidden) R.show3d();
    else R.go3d = clock.now(); // (as soon as the solid is calculated: revReady)
  }
  // the hint about the axes, the first time the solid is seen in the 2D graph (B0; BG20: also on coming back
  // from the 3D view, when "⟳ 3D" opened it at once)
  function revHint() {
    if (store.get('qalc.revhint', false)) return;
    store.persist('qalc.revhint', true);
    // ((2.2.1, UI-08) only over the graph: until then it stayed up to 6 s over the tool or the calculator opened next, and covered its boxes)
    const node = Array.from(document.querySelectorAll('.panel.open')).pop(), up = () => !!node && node.classList.contains('open');
    setTimeout(() => {
      if (!up()) return;
      const say = tr('t.tap-an-axis-to-turn-around.be72e7', 'Tap an axis to turn around it. Drag an edge ↔ to change the range.', '軸をタップすると、回す軸が変わります。端の ↔ をドラッグすると、範囲が変わります');
      toast(say, 6000);
      const gone = new MutationObserver(() => { if (up()) return; gone.disconnect(); if ($('#toast').textContent === say) $('#toast').classList.remove('show'); });
      gone.observe(node, { attributes: true, attributeFilter: ['class'] });
    }, 400);
  }
  // the solid of "Make a solid" is calculated (the 3D view can be opened): with Pro, "⟳ 3D" pressed before
  // opens it now; without Pro, the row "Turn it in 3D (QCalc Pro)" stands for "View in 3D" (BG20)
  function revReady(R) {
    R.asked = 0; // ((1.18.3) made: no reason to tell)
    if (!may3d() && !R.proRow.hidden) R.view.hidden = true;
    const t = R.go3d;
    R.go3d = 0;
    if (t && clock.now() - t < 60000 && may3d()) R.show3d();
  }
  // shapes to draw and measure: a circle (radius r), an ellipse (half axes a and b)
  const PARAM_NAMES = { r: tr('t.radius-r.589124', 'radius r', '半径 r'), a: tr('t.half-axis-a-x.870083', 'half axis a (x)', 'x 方向の半径 a'), b: tr('t.half-axis-b-y.08e72b', 'half axis b (y)', 'y 方向の半径 b') };
  const SHAPES2D = [['circle', tr('t.circle.1cc782', 'Circle', '円'), ['r'], ['2']], ['ellipse', tr('t.ellipse.8580e3', 'Ellipse', '楕円'), ['a', 'b'], ['3', '2']]];
  // (defs: [key, name, sizes, first values, names read out of the sizes]; more: a second button { text, fn }, D6)
  function buildShapes(defs, run, more) {
    const sel = el('select', { 'aria-label': tr('t.shape.ea5c1a', 'Shape', '図形') });
    for (const [k, t] of defs) sel.append(el('option', { value: k, text: t }));
    const params = el('span', { class: 'shape-params' });
    const inputs = {};
    const build = () => {
      params.textContent = '';
      const d = defs.find((x) => x[0] === sel.value);
      d[2].forEach((n, i) => {
        const key = d[0] + ':' + n;
        inputs[key] = inputs[key] || el('input', { 'data-bk': 'cval', inputmode: 'text', autocapitalize: 'off', 'data-fk': '', value: toDisplay(d[3][i]) });
        inputs[key].setAttribute('aria-label', d[1] + ' ' + (d[4] ? d[4][i] : PARAM_NAMES[n] || n));
        params.append(el('span', { text: n + ' =' }), inputs[key]);
      });
    };
    sel.addEventListener('change', build);
    build();
    const sizes = () => {
      const d = defs.find((x) => x[0] === sel.value), v = {};
      for (const n of d[2]) v[n] = normalizeExpr.typed(inputs[d[0] + ':' + n].value);
      if (d[2].some((n) => !v[n])) { toast(tr('t.enter-the-sizes.6112b0', 'Enter the sizes', '大きさを入れてください'), 1800); return null; }
      return v;
    };
    const go = tapButton({ class: 'btn', 'data-fk-do': '', text: tr('t.draw.bfa50c', 'Draw', '描く') }, () => { const v = sizes(); if (v) run(sel.value, v); });
    const second = more ? tapButton({ class: 'btn shape-more', text: more.text }, () => { const v = sizes(); if (v) more.fn(sel.value, v); }) : null;
    return el('div', { class: 'plot-range shapes' }, el('span', { text: tr('t.example.0f01ed', 'Example', '図形の例') }), sel, params, go, ...(second ? [second] : []));
  }
  function buildShapes2d() { return buildShapes(SHAPES2D, drawShape2d); }
  // a circle (v.r) or an ellipse (v.a, v.b) in the 2D graph, with its area and perimeter:
  // the upper and the lower half as two functions; area and perimeter between them
  async function drawShape2d(k, v) {
    const sq = async (t) => (await symText(`(${t})^2`)) || `(${t})^2`;
    let top, w;
    if (k === 'circle') { top = `√(${await sq(v.r)} − x^2)`; w = v.r; }
    else { top = `${/^[\d.]+$/.test(v.b) ? v.b : '(' + v.b + ')'} √(1 − x^2 / ${await sq(v.a)})`; w = v.a; }
    const n = numberOr(await askNumber(w), NaN, Bridge.noAnswer);
    if (typeof n === 'string') { toast(n, 2400); return; } // (NG-303)
    if (!(n > 0)) { toast(tr('t.the-size-must-be-a-positive.c5d493', 'The size must be a positive number', '大きさは正の数にしてください'), 2000); return; }
    const neg = /^[\d.]+$/.test(w) ? '−' + w : `−(${w})`;
    openPlotWith([top, '−' + top], { range: [r6(-n * 1.3), r6(n * 1.3)], equal: true, area: { a: neg, b: w, between: true, length: true } });
  }
  // the functions of the graph were drawn again: the lists of functions follow them
  function areaFunctionsChanged() {
    const U = P.areaUI, keep1 = U.f1.value, keep2 = U.f2.value;
    U.f1.textContent = ''; U.f2.textContent = '';
    P.series.forEach((s, i) => {
      U.f1.append(el('option', { value: String(i), text: clip(toDisplay(shownExpr(s.expr)), 30) }));
      U.f2.append(el('option', { value: String(i), text: clip(toDisplay(shownExpr(s.expr)), 30) }));
    });
    U.f2.prepend(el('option', { value: 'axis', text: tr('t.the-x-axis.7ad8df', 'the x axis', 'x 軸') }));
    // the same choice as before while the number of functions stays the same; else the first
    // function and the second one (or the x axis)
    const same = U.count === P.series.length;
    U.count = P.series.length;
    const ok = (k) => k !== '' && !!P.series[Number(k)];
    U.f1.value = same && ok(keep1) ? keep1 : '0';
    U.f2.value = same && (keep2 === 'axis' || ok(keep2)) ? keep2 : (P.series.length > 1 ? '1' : 'axis');
    if (U.f2.value === U.f1.value && !(same && keep2 === keep1)) U.f2.value = 'axis'; // ((2.2.1, NG-610) the same function chosen twice stays so)
    if (U.back && P.series.length) {
      if (U.back.exprs !== U.exprs() || (P.pending && P.pending.area)) U.back = null;
      else if (ok(U.back.f1) && (U.back.f2 === 'axis' || ok(U.back.f2))) { U.f1.value = U.back.f1; U.f2.value = U.back.f2; }
    }
    syncCurveMode(); // ((1.18.1) the functions and the range shown with functions; with a line, its row)
    if (!U.box.hidden) areaPairChanged();
  }
  const areaG = () => (P.areaUI.f2.value === 'axis' ? null : P.series[Number(P.areaUI.f2.value)]);
  // the crossing points of the two functions in the drawn values, then exact or precise ones
  // (feature/ratings, VR01) a or b changed by the person (typed, or an edge of the area dragged): counted, so that a
  // search of the crossing points begun before does not write its range over it
  function areaTyped(k) { const U = P.areaUI; U.typed = U.typed || { a: 0, b: 0 }; U.typed[k]++; }
  async function areaPairChanged() {
    const U = P.areaUI, f = P.series[Number(U.f1.value)], g = areaG();
    const auto = U.auto;
    U.auto = false;
    // (feature/ratings, VR01) on a slow phone the search below can take seconds: a or b typed in the meantime stays
    // (until 1.13.0 the range found was written over it, and the area or the solid was of the range found)
    // (from when the graph was asked for, when this search follows a new graph: its plot may wait for the engine too)
    U.typed = U.typed || { a: 0, b: 0 };
    const typed0 = U.typedBase ? { a: U.typedBase.a, b: U.typedBase.b } : { a: U.typed.a, b: U.typed.b };
    // a newer call (another graph, another pair, an example) makes this one stop before it writes
    // a and b, whatever order the engine answers in (1.8.2)
    const seq = U.pairGen.next();
    P.area = null; U.out.textContent = ''; U.ins.hidden = true; U.len.textContent = ''; U.lenShown = false; U.areaKey = U.lenKey = '';
    U.cross.textContent = '';
    draw();
    // ((1.18.1) no function: the solid of a parametric or polar line, and the reason the area has nothing (said, not nothing))
    if (!f) { if (U.areaOpen) U.out.textContent = U.len.textContent = noFnReason(false); if (U.rev && !U.rev.box.hidden) computeRevolution(true); return; }
    P.revCurve = null;
    const pts = await findCrossings(f, g);
    if (!U.pairGen.current(seq) || U.f1.value !== String(P.series.indexOf(f))) return; // changed in the meantime
    // 1.9.3: the part of the range on the screen where the functions have real values. Where both
    // stop together at the same height (the two halves of a circle at ±2), the curves meet without
    // crossing: that point is a crossing point too, and the range to start with is the part with
    // real values (until 1.9.2 it was the whole range on the screen: −2.6 to 2.6 for the circle)
    let real = null, view = null;
    if (P.dataX) {
      // the part of the graph on the screen (the values reach further than the screen after moving it)
      const v = P.view || {}, lo = Math.max(P.dataX[0], isFinite(v.x0) ? v.x0 : -Infinity), hi = Math.min(P.dataX[1], isFinite(v.x1) ? v.x1 : Infinity);
      // ((2.2.1, GR-22) an end of the range drawn as it was typed (1/3); an end of the screen with 6 digits. Until then both had 6: from 0 to 1/3 the
      // area and the solid were worked out to 0.333333)
      const end = (x, i) => (P.rangeText && x === P.dataX[i] ? { n: x, t: P.rangeText[i] } : { n: +x.toPrecision(6), t: engineNum(+x.toPrecision(6)) }), p = end(lo, 0), q = end(hi, 1);
      view = { lo: p.n, hi: q.n, a: p.t, b: q.t };
      if (view.hi > view.lo) real = await realParts(g ? [f.expr, g.expr] : [f.expr], view.a, view.b, view.lo, view.hi);
      if (!U.pairGen.current(seq) || U.f1.value !== String(P.series.indexOf(f))) return;
      if (real && real.clipped) {
        const span = P.view ? Math.abs(P.view.y1 - P.view.y0) : 1;
        for (const p of real.parts) for (const [x, t] of [[p.lo, p.a], [p.hi, p.b]]) {
          if (x <= view.lo || x >= view.hi || pts.some((c) => Math.abs(c.x - x) < 1e-9 * Math.max(1, Math.abs(x)))) continue;
          const dv = numberOr(await askNumber(subXY(`abs((${f.expr}) − (${g ? g.expr : '0'}))`, '(' + t + ')', 'y')), NaN, () => NaN);
          if (isFinite(dv) && dv <= 1e-9 * Math.max(1, span)) pts.push({ x, text: t });
        }
        pts.sort((p, q) => p.x - q.x);
        if (!U.pairGen.current(seq) || U.f1.value !== String(P.series.indexOf(f))) return;
      }
    }
    P.areaCross = pts;
    if (pts.length) {
      U.cross.append(el('span', { class: 'area-lbl', text: tr('t.crossing-points.e06523', 'Crossing points: ', '交点：') + toDisplay(pts.map((p) => short(p.x, 'x')).join(', ')) }));
      const range = (i, j) => {
        const c = tapButton({ class: 'area-chip', text: toDisplay(short(pts[i].x, 'x')) + ' 〜 ' + toDisplay(short(pts[j].x, 'x')) }, () => { U.a.value = toDisplay(pts[i].text); U.b.value = toDisplay(pts[j].text); computeArea(); });
        U.cross.append(c);
      };
      for (let i = 0; i + 1 < pts.length && i < 6; i++) range(i, i + 1);
      if (pts.length > 2) range(0, pts.length - 1);
    }
    // the range to start with: from the first to the last crossing point, else the part of the
    // drawn range where the functions have real values
    let lo = null, hi = null;
    if (pts.length >= 2) { lo = pts[0].text; hi = pts[pts.length - 1].text; }
    else if (real && real.clipped && real.parts.length) { lo = String(real.parts[0].a); hi = String(real.parts[real.parts.length - 1].b); }
    else if (view) { lo = view.a; hi = view.b; }
    // (VR01) only into a field the person has not changed since this search began
    const was = U.back && typeof U.back.a === 'string' && typeof U.back.b === 'string' ? U.back : null;
    U.back = null;
    if (lo !== null && U.typed.a === typed0.a) U.a.value = was ? was.a : toDisplay(lo);
    if (hi !== null && U.typed.b === typed0.b) U.b.value = was ? was.b : toDisplay(hi);
    if (auto) await computeArea(true);
    else if (U.rev && !U.rev.box.hidden) computeRevolution(true);
  }
  // An edge of the shaded area was dragged (setupPlotGestures): a or b follows it. When the finger
  // lifts, the edge snaps to a crossing point close by (its exact value) or to a round number, and
  // the area (and the length, if it was shown) is calculated again.
  function areaEdgeMoved(k, done) {
    const U = P.areaUI, A = P.area, v = P.view, px = (v.x1 - v.x0) / (P.canvas.clientWidth || 1);
    let x = A[k], text;
    const near = (P.areaCross || []).find((c) => Math.abs(c.x - x) < px * 12);
    if (near) { x = near.x; text = near.text; }
    else {
      const q = Math.pow(10, Math.floor(Math.log10(px * 6))); // a round step of a few pixels
      x = +(Math.round(x / q) * q).toPrecision(10);
      text = String(x);
    }
    U[k].value = toDisplay(text);
    areaTyped(k);
    if (!done) return;
    A[k] = x;
    computeArea(); // the result the switch shows (1.12.0; until 1.11.0 the area, and the length only if it had been shown)
  }
  // Where f and g (or the x axis) cross, in the drawn values, made exact with solve() or precise
  // with secantsolve(): [{ x, text }] (text is the exact value when there is one)
  // ((2.2.1, GR-14) with where they were looked for: from … to (up to the last one when the search stopped at its limit), of f and g;
  // steep: a jump taken for a pole and left out. o.span: the height that tells a pole, o.max: null when there are more than these)
  async function findCrossings(f, g, o) {
    // the functions are sampled at different points: g is read at the points of f
    const gy = (k) => seriesY(g, f.x[k]);
    const found = /** @type {any[]} */ ([]), max = o && o.max ? o.max : 12;
    let steep = false, to = f.x[f.x.length - 1];
    for (let k = 1; k < f.x.length; k++) {
      const d0 = f.y[k - 1] - gy(k - 1), d1 = f.y[k] - gy(k);
      if (!isFinite(d0) || !isFinite(d1) || f.y[k] === null || f.y[k - 1] === null) continue;
      if (d0 === 0 || (d0 < 0) !== (d1 < 0)) {
        // not across a pole (tan(x)): the values on both sides stay moderate
        const span = o ? o.span : P.view ? (P.view.y1 - P.view.y0) : 1;
        const far = Math.abs(d0 - d1) > span * 2;
        if (far) { if (d0 !== 0 && await P.lineShape.breakIn(`(${f.expr}) − (${g ? g.expr : '0'})`, f.x[k - 1], f.x[k]) !== null) { steep = true; continue; } } // ((2.3.0, NG-248) a steep line that crosses is a crossing: the break decides)
        found.push({ lo: f.x[k - 1], hi: f.x[k], d: Math.max(Math.abs(d0), Math.abs(d1)), x: d0 === 0 ? f.x[k - 1] : f.x[k - 1] + (f.x[k] - f.x[k - 1]) * d0 / (d0 - d1) });
        if (found.length > max) { to = f.x[k]; break; }
      }
    }
    // ((2.4.0, R11) a 0 at the last point: every other 0 is found with the point after it (1 − x on 0 … 1 had no zero, x − 1 had one)
    const n = f.x.length - 1, end = n > 0 && to === f.x[n] && f.y[n] !== null && f.y[n - 1] !== null ? f.y[n] - gy(n) : NaN, before = end === 0 ? f.y[n - 1] - gy(n - 1) : 0;
    if (end === 0 && isFinite(before) && before !== 0) found.push({ lo: f.x[n - 1], hi: f.x[n], d: Math.abs(before), x: f.x[n] });
    if (o && found.length > max) return null;
    const pts = Object.assign(found.filter((p, i) => i === 0 || p.x !== found[i - 1].x), { f, g, from: f.x[0], to, steep });
    const fe = f.expr, ge = g ? g.expr : '0';
    // exact crossing points when the engine can solve the equation
    let exact = [];
    const rs = await Bridge.send('calc', { expr: `solve((${fe}) = (${ge}))`, opts: engineOpts.value({ precision: 15, grouping: false }), timeout: 1500 });
    const solved = kindOf(rs);
    if (solved.kind === 'value' || solved.kind === 'form') exact = splitRoots(solved.text); // (else, and with no answer: the crossings are looked for one by one)
    // ((2.4.0, R10) each crossing its own root: the nearest one between its two points, else (a root as rounded, beside them) the nearest no
    // other crossing has, less than their distance away. Until then the first one within a millionth of x: 1000000 for the root 1000000.5 too
    const nearest = (p, ok) => exact.reduce((b, r) => (ok(r) && (!b || Math.abs(r.v - p.x) < Math.abs(b.v - p.x)) ? r : b), null);
    for (const p of pts) { const h = 1e-14 * Math.abs(p.x), e = nearest(p, (r) => r.v >= p.lo - h && r.v <= p.hi + h); if (e) { p.root = e; e.taken = true; } }
    for (const p of pts) { const e = p.root || nearest(p, (r) => !r.taken && Math.abs(r.v - p.x) < p.hi - p.lo); if (e) { p.root = e; e.taken = true; } }
    for (const p of pts) {
      const e = p.root;
      if (e) { p.text = e.text; p.x = e.v; continue; }
      // (a value too small for a double, exp(1/x) at −0.001: not a zero)
      if (p.hi !== p.lo && (p.x === p.lo || p.x === p.hi) && /E[-−]\d{3}/.test(textOr(await askText(`((${fe}) − (${ge})) where x = ${engineNum(p.x)}`), '', () => ''))) { p.jump = 'small'; p.text = short(p.x); continue; }
      const r = await Bridge.send('calc', { expr: `secantsolve((${fe}) − (${ge}), ${engineNum(p.lo)}, ${engineNum(p.hi)})`, opts: engineOpts.value({ precision: 16, approx: 'approx', grouping: false }), timeout: 1500 });
      const v = numberOr(numberOf(kindOf(r)), NaN, () => NaN);
      p.x = isFinite(v) && v >= p.lo && v <= p.hi ? v : p.x; // (R10: a root found outside of the two points is another one)
      // ((2.3.0, NG-248) the sign changes, but there is no zero: a jump (floor(x) − 1/2 at 1). Kept as the place where the area is cut
      const at = numberOr(await askNumber(`((${fe}) − (${ge})) where x = ${engineNum(p.x)}`), NaN, () => NaN);
      if (!(Math.abs(at) <= 1e-6 * p.d)) { const b = await P.lineShape.breakIn(`(${fe}) − (${ge})`, p.lo, p.hi); if (b) { p.jump = b.kind; p.x = b.v; p.text = b.text; continue; } }
      // 10 digits read well in the boxes for a and b (the area hardly changes: f − g is 0 there)
      p.text = niceNumber(p.x) || short(p.x, 10);
    }
    // (the same crossing found from two neighbours: once; in order)
    pts.sort((p, q) => p.x - q.x);
    for (let i = pts.length - 1; i > 0; i--) if (pts[i].x - pts[i - 1].x <= Math.min(1e-9 * Math.max(1e-3, Math.abs(pts[i].x)), 1e-3 * (pts[i].hi - pts[i].lo))) pts.splice(pts[i].jump ? i : i - (pts[i - 1].jump ? 1 : 0), 1);
    return pts;
  }
  // ((2.2.1, GR-14) the crossing points of f and g over lo … hi (texts a, b), or null when they cannot be told: those of the graph when they
  // were looked for there, else looked for in new samples of a … b. Until then those of the drawn range were taken for any a … b: sin(x)
  // drawn 0 … 3 had the area 0 from 0 to 2π. null for more than the area is cut into (8 pieces), and for a jump that may be a pole)
  async function crossingsOver(f, g, a, b, lo, hi) {
    const C = P.areaCross;
    if (C && C.f === f && C.g === g && !C.steep && lo >= C.from && hi <= C.to) return C;
    const r = await Bridge.send('plot', { exprs: g ? [f.expr, g.expr] : [f.expr], min: a, max: b, steps: 600, var: 'x', opts: engineOpts.value({ grouping: false }), timeout: 8000 });
    if (!r.ok || !Array.isArray(r.series) || r.series.length !== (g ? 2 : 1)) return null;
    const F = Object.assign({ expr: f.expr }, r.series[0]), G = g ? Object.assign({ expr: g.expr }, r.series[1]) : null;
    // the height of the middle 90 % of f − g (a pole reaches far out of it)
    const d = F.x.map((x, i) => (F.y[i] === null ? NaN : F.y[i] - seriesY(G, x))).filter(isFinite).sort((p, q) => p - q);
    if (!d.length) return null;
    const pts = await findCrossings(F, G, { span: d[Math.floor(0.95 * (d.length - 1))] - d[Math.floor(0.05 * (d.length - 1))], max: 7 });
    return pts && !pts.steep ? pts : null;
  }
  // (a number of JavaScript as the calculator writes numbers: −2.5811, 1E−7; until 2.3.1 the zeros at a graph were "-2.5811" beside "−0.4")
  // ((2.6.0, L20) digits: 'x' or 'y', a place in the graph: 5, and more where the graph is far from 0 and the 5 do not tell the place (the maximum at 1000000.25 of a graph 4 wide was "1000000"):
  // to about a ten-thousandth of what is drawn
  const placeDigits = (v, axis) => { const w = axis === 'x' ? P.dataX && P.dataX[1] - P.dataX[0] : P.view && P.view.y1 - P.view.y0; return w > 0 && v ? Math.max(5, Math.min(15, Math.ceil(Math.log10(Math.abs(v) / w)) + 4)) : 5; }; // num-ok: draw
  const short = (v, digits) => String(+(+v).toPrecision(typeof digits === 'string' ? placeDigits(v, digits) : digits || 5)).replace('e+', 'E').replace('e', 'E').replace(/-/g, '−');
  // the roots in a result of solve(): "[1  0]", "[((√(5) + 5) / 2)  (5/2 − √(5) / 2)] ≈ [3.61…  1.38…]", "2"
  function splitRoots(t) {
    const parts = t.split(' ≈ ');
    const exactPart = parts[0].split(' = ')[0], approxPart = parts[parts.length - 1].split(' = ').pop();
    const list = (x) => { const m = parseMatrix(x.trim()); return m ? m.rows[0] : [x.trim()]; };
    const ex = list(exactPart), ap = list(approxPart);
    if (ex.length !== ap.length) return [];
    return ex.map((e, i) => ({ text: e.replace(/^\((.*)\)$/, '$1'), v: Number(ap[i].replace(/−/g, '-')) })).filter((r) => isFinite(r.v));
  }
  // auto: asked for by opening the tools or drawing a graph, not with the "Area" button (a short time
  // limit). 1.11.0: then the solid of revolution, when its part of the tools is open
  // the area or the length (whichever the switch shows), then the solid if it is open
  async function computeArea(auto) {
    const U = P.areaUI;
    if (!U) return;
    if (!auto) U.keep(true); // (a range of one's own, not the one found)
    if (P.fresh()) return; // ((2.2.1, WW-5) a graph made with other settings is drawn again first, and this is worked out again at its end
    P.fits.made(1);
    if (!U.areaOpen) await computeAreaOnly(auto, true); // only "Make a solid" open: the shaded region (B0a)
    else if (U.mode === 'len') { await computeAreaOnly(auto, true); await computeLength(); }
    else await computeAreaOnly(auto);
    if (U.rev && !U.rev.box.hidden) await computeRevolution(auto);
    revealArea();
  }
  // ((2.2.1, NG-606) the graph could not be drawn again for the settings of now: why (text), in the place of the results of the area and the solid
  function areaNotDrawn(text) {
    const U = P.areaUI;
    P.area = null;
    if (U && !U.box.hidden) {
      U.areaKey = U.lenKey = ''; U.ins.hidden = true; U.cross.textContent = '';
      if (U.areaOpen) U.out.textContent = U.len.textContent = text;
      if (U.rev && !U.rev.box.hidden) { const R = U.rev; R.gen.next(); R.go3d = 0; R.view.hidden = true; R.three = null; R.msg.textContent = text; R.outs.textContent = ''; R.moreOuts.textContent = ''; R.more.hidden = true; revFailed(R, text); }
    }
    draw();
  }
  // what the result depends on: when it is the same, a result already calculated is shown at once
  function areaKey() {
    const U = P.areaUI, f = P.series[Number(U.f1.value)], g = areaG();
    return f ? [f.expr, g ? g.expr : '', U.a.value, U.b.value, JSON.stringify(engineOpts.shown())].join('\u0001') : '';
  }
  function showAreaMode() {
    const U = P.areaUI, m = U.mode;
    U.go.classList.toggle('on', m === 'area'); U.lenBtn.classList.toggle('on', m === 'len');
    U.go.setAttribute('aria-pressed', String(m === 'area')); U.lenBtn.setAttribute('aria-pressed', String(m === 'len'));
    U.out.hidden = m !== 'area'; U.len.hidden = m !== 'len';
    U.ins.hidden = !(m === 'len' ? U.lenKey && P.lenExpr : U.areaKey && P.areaExpr);
  }
  function setAreaMode(m) {
    const U = P.areaUI;
    if (!U) return;
    U.mode = m;
    store.persist('qalc.area.mode', m);
    showAreaMode();
    if (P.area) draw(); // the graph shows the value chosen
    const key = areaKey();
    if (key && (m === 'len' ? U.lenKey : U.areaKey) === key) { revealArea(); return; }
    computeArea();
  }
  // the result in view (the panel scrolls to it when it is below the screen)
  function revealArea() {
    const U = P.areaUI, node = U && (U.mode === 'len' ? U.len : U.out);
    if (!node || node.hidden || !node.textContent) return;
    const r = node.getBoundingClientRect(), vh = window.innerHeight || document.documentElement.clientHeight;
    if (r.bottom > vh || r.top < 0) {
      const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      QC.toSight(node, { block: 'nearest', behavior: still ? 'auto' : 'smooth' });
    }
  }
  // shadeOnly: only the shaded region in the graph (for the length), not the area itself
  async function computeAreaOnly(auto, shadeOnly) {
    const U = P.areaUI, f = P.series[Number(U.f1.value)];
    if (!f) { if (!shadeOnly || U.areaOpen) U.out.textContent = U.len.textContent = noFnReason(false); return; } // ((1.18.1) said, not nothing)
    const a = normalizeExpr.typed(U.a.value), b = normalizeExpr.typed(U.b.value);
    if (!a || !b) { (shadeOnly ? U.len : U.out).textContent = tr('t.enter-the-range-of-x-a-and-b.cc12e6', 'Enter the range of x (a and b)', 'x の範囲（a と b）を入れてください'); return; }
    const g = areaG(), key = areaKey(), live = () => areaKey() === key; // (another range or other functions meanwhile: that run writes, 1.12.0)
    if (!shadeOnly) { U.out.textContent = tr('t.calculating.c57377', 'Calculating…', '計算中…'); U.areaKey = ''; U.ins.hidden = true; }
    // the limits as numbers, for the shading and to find the crossing points between them
    const nums = await limitNums(a, b);
    // f − g keeps its sign between crossing points: the area is the sum of |∫(f − g)| over those
    // pieces, which the engine can often give exactly (with abs() inside it often cannot)
    const d = g ? `(${f.expr}) − (${g.expr})` : f.expr;
    // 1.9.3: only where the functions have real values (the parts of a..b)
    let real = null;
    if (nums.length === 2 && nums.every(isFinite) && nums[0] !== nums[1]) {
      const lo = Math.min(nums[0], nums[1]), hi = Math.max(nums[0], nums[1]);
      real = await realParts(g ? [f.expr, g.expr] : [f.expr], nums[0] < nums[1] ? a : b, nums[0] < nums[1] ? b : a, lo, hi);
      if (!live()) return;
      if (real && !real.parts.length) { if (!shadeOnly) { U.out.textContent = noRealText(); U.areaKey = key; } P.area = null; draw(); return; }
      if (real && !real.clipped) real = null;
    }
    if (shadeOnly) {
      const keep = P.area && P.area.f === f && P.area.g === g ? P.area : null;
      if (nums.length === 2 && nums.every(isFinite)) {
        P.area = { f, g, a: Math.min(nums[0], nums[1]), b: Math.max(nums[0], nums[1]), text: keep && keep.a === Math.min(nums[0], nums[1]) && keep.b === Math.max(nums[0], nums[1]) ? keep.text : '', lenText: '' };
        draw();
      }
      return;
    }
    const pieces = [], spans = real ? real.parts : nums.length === 2 && nums.every(isFinite) && nums[0] !== nums[1] ? [{ lo: Math.min(...nums), hi: Math.max(...nums), a: nums[0] <= nums[1] ? a : b, b: nums[0] <= nums[1] ? b : a }] : [];
    const known = nums.length === 2 && nums.every(isFinite), up = known && nums[0] <= nums[1];
    const cross = known && nums[0] !== nums[1] ? await crossingsOver(f, g, up ? a : b, up ? b : a, Math.min(nums[0], nums[1]), Math.max(nums[0], nums[1])) : [];
    if (!live()) return;
    const crossIn = (lo, hi) => { const eps = (hi - lo) * 1e-9; return (cross || []).filter((p) => p.x > lo + eps && p.x < hi - eps).map((p) => p.text); };
    if (real) {
      for (const p of real.parts) {
        const bounds = [p.a].concat(crossIn(p.lo, p.hi), [p.b]);
        for (let i = 0; i + 1 < bounds.length; i++) pieces.push(`abs(integrate(${d}, ${bounds[i]}, ${bounds[i + 1]}))`);
      }
    } else {
      let cuts = [];
      if (known) {
        cuts = crossIn(Math.min(nums[0], nums[1]), Math.max(nums[0], nums[1]));
        if (!up) cuts.reverse();
      }
      const bounds = [a].concat(cuts, [b]);
      for (let i = 0; i + 1 < bounds.length; i++) pieces.push(`abs(integrate(${d}, ${bounds[i]}, ${bounds[i + 1]}))`);
    }
    // (where the sign changes cannot be told: the integral of |f − g|, not |∫(f − g)|, which would take one half from the other)
    const expr = cross && pieces.length <= 8 ? pieces.join(' + ') : real ? real.parts.map((p) => `integrate(abs(${d}), ${p.a}, ${p.b})`).join(' + ') : `integrate(abs(${d}), ${a}, ${b})`;
    // (the engine works with the digits shown + 4: 12 when recommended, 24 at most; feature/screen-digits). ((2.2.1, SH-1) max_decimals -1: the digits of the tool, not the decimal places of the calculator: with 0 of them the area 1/9 was ≈ 0)
    // (over a break the engine finds nothing, and looks for it all its time: floor(x))
    const broken = !auto && spans.length ? await P.areaParts.byPieces(d, spans, live, true) : null;
    if (!live()) return;
    const r = broken ? { ok: false } : await Bridge.send('calc', { expr, opts: engineOpts.tool({ precision: digitsPrecision('graph', null, null, 'area') }), timeout: auto ? Math.min(5000, timeLimit() * 1000) : timeLimit() * 1000 });
    if (!live()) return;
    const k = kindOf(r), late = k.kind === 'absent' && k.why === 'late';
    // ((2.3.0, NG-258) the engine's value against the numeric one: ∫ sgn(x − 1) dx from 0 to 3 is 3 for the engine and not 1, and sin(x + 1)² has a
    // form without a number. When they do not agree, piece by piece as below, where each piece is checked again)
    const wrong = (k.kind === 'value' || k.kind === 'form') && spans.length > 0 && !await P.areaParts.agrees(numberOr(QalcCore.answer.numberOf(k), NaN, () => NaN), d, spans, crossIn, expr);
    if (!live()) return;
    // ((2.3.0, NG-251) the engine finds no integral over a pole or a jump (1/x, floor(x), 1/∛x): cut there and worked out piece by piece, as the solids
    const own = broken || (wrong || (k.kind !== 'value' && k.kind !== 'form' && spans.length && (k.kind !== 'absent' || late)) ? await P.areaParts.byPieces(d, spans, live) : null);
    if (!live()) return;
    if (own) {
      U.out.textContent = '';
      U.areaText = own.inf ? tr('t.infinite.1937d7', 'infinite', '無限大') : valueShown(shownValue(own), 'graph', 'area');
      showResult(U.out, tr('t.area.011a4b', 'Area ', '面積 ') + U.areaText);
      if (real) U.out.append(el('div', { class: 'form-hint', text: realNote(!!g, real.parts) }));
      P.areaExpr = expr; U.areaKey = key; showAreaMode();
      P.area = own.inf ? null : { f, g, a: Math.min(nums[0], nums[1]), b: Math.max(nums[0], nums[1]), text: shortValue(tr('t.area.2745de', 'Area', '面積'), own.text, true), lenText: P.area && P.area.lenText };
      draw();
      return;
    }
    if (wrong || k.kind !== 'value' && k.kind !== 'form') {
      U.out.textContent = late ? (auto ? tr('t.it-takes-long-tap-area-again.205e00', 'It takes a long time: tap "Area" again to calculate it with the full time limit', '時間がかかります。もう一度「面積」をタップすると、制限時間いっぱいまで計算します') : tr('t.it-took-too-long-the-time.c9f6ae', 'It took too long (the time limit can be changed in the settings)', '時間がかかりすぎました（制限時間は設定で変えられます）'))
        : k.kind === 'absent' ? Bridge.noAnswer(k.why) : localMessage((k.kind === 'novalue' && k.message) || '') || tr('t.could-not-calculate-the-area.727463', 'Could not calculate the area', '面積を計算できませんでした');
      if (k.kind !== 'absent' || (late && !auto)) U.areaKey = key; // an automatic try that ran out of time, an engine that was stopped: a tap on "Area" tries again
      P.area = null; draw();
      return;
    }
    U.out.textContent = '';
    // (an integral that has no exact form, ∫(…) ≈ 0.7468: its value)
    const shown = QalcCore.answer.leftCall(k.first) ? '≈ ' + k.last : k.text;
    U.areaText = shown.indexOf('≈ ') === 0 ? valueShown(shown, 'graph', 'area') : resultText(roundedResult('graph', Object.assign({}, r, { result: shown }), 'area')); // (as shown: BG13)
    showResult(U.out, tr('t.area.011a4b', 'Area ', '面積 ') + U.areaText);
    if (real) U.out.append(el('div', { class: 'form-hint', text: realNote(!!g, real.parts) }));
    P.areaExpr = expr;
    U.areaKey = key;
    showAreaMode();
    if (nums.length === 2 && nums.every(isFinite)) {
      P.area = { f, g, a: Math.min(nums[0], nums[1]), b: Math.max(nums[0], nums[1]), text: shortValue(tr('t.area.2745de', 'Area', '面積'), shown, r.approx), lenText: P.area && P.area.lenText };
      draw();
    }
  }
  // the shaded area: along f from a to b and back along g (or the x axis)
  // the value of a drawn function at x, between its sampled points (0 for the x axis, NaN where it has none)
  function seriesY(s, x) {
    if (!s) return 0;
    const xs = s.x;
    let lo = 0, hi = xs.length - 1;
    if (hi < 0 || x < xs[0] || x > xs[hi]) return NaN;
    if (hi === 0) return s.y[0] === null ? NaN : s.y[0];
    while (hi - lo > 1) { const m = (lo + hi) >> 1; if (xs[m] <= x) lo = m; else hi = m; }
    const y0 = s.y[lo], y1 = s.y[hi];
    if (y0 === null || y1 === null || !isFinite(y0) || !isFinite(y1)) return NaN;
    return xs[hi] === xs[lo] ? y0 : y0 + (y1 - y0) * (x - xs[lo]) / (xs[hi] - xs[lo]);
  }
  function drawArea(g, sx, sy) {
    const A = P.area, f = A.f, gs = A.g;
    const yAt = seriesY;
    const xs = [A.a].concat(f.x.filter((x) => x > A.a && x < A.b), [A.b]);
    // the outline of the region, with the point (x, y) put at px(x, y), py(x, y)
    const path = (px, py) => {
      g.beginPath();
      let open = false;
      const close = (back) => { if (!open) return; for (let i = back.length - 1; i >= 0; i--) { const y = yAt(gs, back[i]); g.lineTo(px(back[i], y), py(back[i], y)); } g.closePath(); open = false; };
      let seg = [];
      for (const x of xs) {
        const y1 = yAt(f, x), y2 = yAt(gs, x);
        if (!isFinite(y1) || !isFinite(y2)) { close(seg); seg = []; continue; }
        if (!open) { g.moveTo(px(x, y1), py(x, y1)); open = true; } else g.lineTo(px(x, y1), py(x, y1));
        seg.push(x);
      }
      close(seg);
    };
    g.save();
    g.fillStyle = f.color;
    g.globalAlpha = 0.22;
    path((x) => sx(x), (x, y) => sy(y));
    g.fill();
    // 1.12.0 (B0): what turning makes, seen in 2D: the region mirrored on the other side of the axis,
    // faint (the solid cut by a plane through the axis)
    const M = P.revAxis;
    if (M && revOpen()) {
      const mx = M.kind === 'v' ? (x) => sx(2 * M.v - x) : (x) => sx(x), my = M.kind === 'h' ? (x, y) => sy(2 * M.v - y) : (x, y) => sy(y);
      g.globalAlpha = 0.1;
      path(mx, my);
      g.fill();
      g.globalAlpha = 0.45; g.strokeStyle = f.color; g.lineWidth = 1; g.setLineDash([4, 3]);
      g.stroke();
      P.canvas.dataset.mirror = M.kind + ':' + M.v;
      // 1.12.0 (B2): the lines of the method used, n of them over the region and its mirror image:
      // disks or washers across the axis (axis along x), shells along the axis (axis up)
      const RV = P.areaUI.rev;
      if (RV.kind === 'rev' && RV.slices) {
        const n = RV.nSlices;
        g.globalAlpha = 0.85; g.lineWidth = 1.4; g.setLineDash([]); g.strokeStyle = f.color;
        for (let i = 0; i < n; i++) {
          const x = A.a + (A.b - A.a) * (i + 0.5) / n, y1 = yAt(f, x), y2 = yAt(gs, x);
          if (!isFinite(y1) || !isFinite(y2)) continue;
          g.beginPath();
          g.moveTo(sx(x), sy(y1)); g.lineTo(sx(x), sy(y2));
          if (M.kind === 'h') { g.moveTo(sx(x), sy(2 * M.v - y1)); g.lineTo(sx(x), sy(2 * M.v - y2)); }
          else { g.moveTo(sx(2 * M.v - x), sy(y1)); g.lineTo(sx(2 * M.v - x), sy(y2)); }
          g.stroke();
        }
        P.canvas.dataset.slices = (M.kind === 'h' ? 'washer' : 'shell') + ':' + n;
      } else delete P.canvas.dataset.slices;
    } else delete P.canvas.dataset.mirror;
    // 1.12.0 (B1): the cross sections, seen in 2D: at five places a band across the region and a small
    // picture of the shape standing on it (drawn slanted: up is to the upper right)
    const RS = P.areaUI && P.areaUI.rev;
    if (!(M && revOpen())) delete P.canvas.dataset.slices;
    if (RS && RS.kind === 'sec' && revOpen()) {
      const n = 5, k = RS.shape, ppy = Math.abs(sy(1) - sy(0)) || 1;
      const up = (z) => [z * ppy * 0.5, -z * ppy * 0.25]; // a height z on the screen, slanted
      g.globalAlpha = 0.9; g.strokeStyle = f.color; g.lineWidth = 1.6; g.setLineDash([]);
      for (let i = 0; i < n; i++) {
        const x = A.a + (A.b - A.a) * (i + 0.5) / n, y1 = yAt(f, x), y2 = yAt(gs, x);
        if (!isFinite(y1) || !isFinite(y2)) continue;
        const lo = Math.min(y1, y2), hi = Math.max(y1, y2), w = hi - lo, X = sx(x);
        if (w * ppy < 4) continue;
        g.globalAlpha = 0.9; g.lineWidth = 2.6;
        g.beginPath(); g.moveTo(X, sy(lo)); g.lineTo(X, sy(hi)); g.stroke();
        // the outline of the shape, from its points (across, height): across from lo to hi
        const sc = 0.45; // (small pictures)
        let pts;
        if (k === 'sq') pts = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([u, z]) => [u, z * w]);
        else if (k === 'rect') pts = [[0, 0], [1, 0], [1, 1], [0, 1]].map(([u, z]) => [u, z * w * (Number(String(RS.skIn.value).replace('−', '-')) || 0.5)]);
        else if (k === 'eq') pts = [[0, 0], [1, 0], [0.5, w * Math.sqrt(3) / 2]];
        else if (k === 'rl') pts = [[0, 0], [1, 0], [0, w]];
        else if (k === 'rh') pts = [[0, 0], [1, 0], [0.5, w / 2]];
        else if (k === 'semi') { pts = []; for (let t = 0; t <= 16; t++) { const a = Math.PI * t / 16; pts.push([0.5 - 0.5 * Math.cos(a), w / 2 * Math.sin(a)]); } }
        else pts = [[0, 0], [1, 0], [1, 0.5 * w], [0, 0.5 * w]];
        g.lineWidth = 1.4;
        g.beginPath();
        pts.forEach(([u, z], j) => { const [dx, dy] = up(z * sc); const px = X + dx, py = sy(lo + u * w) + dy; if (j) g.lineTo(px, py); else g.moveTo(px, py); });
        g.closePath();
        g.globalAlpha = 0.22; g.fillStyle = f.color; g.fill();
        g.globalAlpha = 0.9; g.stroke();
      }
      P.canvas.dataset.sections = k + ':' + n;
    } else delete P.canvas.dataset.sections;
    g.restore();
  }
  // k of y = k or x = k as typed back into its box: rounded to the step it was dragged in
  function fmtK(v, step) {
    const d = step ? Math.max(0, -Math.floor(Math.log10(step) + 1e-9)) : 2;
    const t = (+v.toFixed(Math.min(6, d))).toString();
    return t[0] === '-' ? '−' + t.slice(1) : t;
  }
  // the axis, k and the range of the solid, to undo a change (1.12.0, B0: ↶ as for the expression)
  function revState() {
    const U = P.areaUI, R = U && U.rev;
    return R ? { axis: R.axis, k: R.k.value, a: U.a.value, b: U.b.value } : null;
  }
  function revUndoable(prev) {
    const U = P.areaUI, R = U && U.rev;
    if (!R) return;
    prev = prev || revState();
    setTimeout(() => {
      const now = revState();
      if (!now || JSON.stringify(now) === JSON.stringify(prev)) return;
      const axisName = (st) => (st.axis === 'h' ? 'y = ' + st.k : st.axis === 'v' ? 'x = ' + st.k : (REV_AXES.find((x) => x[0] === st.axis) || ['', ''])[1]);
      const text = now.axis !== prev.axis || now.k !== prev.k ? trf('t.axis.c7654e', 'Axis: {0}', '軸：{0}', axisName(now)) : trf('t.x-from-to.0266d4', 'x from {0} to {1}', 'x：{0} 〜 {1}', now.a, now.b);
      toast.undo(text, 5000, { label: tr('t.undo.6840d5', '↶ Undo', '↶ 元に戻す'), before: prev, now: revState, put: revRestore });
    }, 0);
  }
  function revRestore(st) {
    const U = P.areaUI, R = U && U.rev;
    if (!R || !st) return;
    R.k.value = st.k; U.a.value = st.a; U.b.value = st.b;
    R.setAxis(st.axis, true);
    computeArea();
  }
  // "Make a solid" is open (and the tools of the 2D graph shown)
  function revOpen() { const U = P.areaUI; return !!(U && !U.box.hidden && U.rev && !U.rev.box.hidden); }

