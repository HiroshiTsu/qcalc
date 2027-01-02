  // -------------------------------------------------- calculus in the 2D graph
  // For a function of the graph: draw its derivative or antiderivative, its tangent at x = a, and
  // mark its zeros and extrema (found in the drawn values, made precise by the engine).
  function buildCalc2d() {
    const f = el('select', { 'aria-label': tr('t.function.f1e410', 'Function', '関数') });
    const at = el('input', { 'data-bk': 'cval', inputmode: 'text', autocapitalize: 'off', 'data-fk': '', placeholder: 'a', 'aria-label': tr('t.x-of-the-tangent.31162e', 'x of the tangent', '接線の x') });
    const out = el('div', { class: 'area-cross' });
    const sel = () => P.series[Number(f.value)];
    // ((1.18.1, the review of 11-30) with no line y = f(x) (parametric, polar or implicit lines alone) the four buttons below did
    // nothing, and the tangent without its x neither: they say why)
    const need = () => {
      const s1 = sel();
      if (!s1) toast(tr('t.these-tools-are-for-lines-y.8e3efb', 'These tools are for curves y = f(x): draw one first (not for parametric, polar or implicit curves)', 'この道具は y = f(x) の線に使えます。先に y = f(x) の線を描いてください（媒介変数・極座標・陰関数の線には使えません）'), 3500);
      return s1;
    };
    // ((2.2.1, WW-5) a graph made with other settings (the angle unit …) drawn again first: its zeros and extrema were worked out in degrees
    // on a curve drawn in radians
    const needFresh = async () => { const j = P.fresh(); if (j) await j; return need(); };
    const addLine = (expr) => {
      const lines = P.ta.value.split('\n').map((t) => t.trim()).filter(Boolean);
      if (lines.indexOf(expr) >= 0) return;
      if (lines.length >= 6) { toast(tr('t.up-to-6-functions.7fb607', 'Up to 6 functions', '関数は 6 つまでです'), 1800); return; }
      P.ta.value = lines.concat(toDisplay(expr)).join('\n');
      P.keep = true;
      P.go.click();
    };
    const box = el('div', { class: 'area-box' },
      el('div', { class: 'plot-range calc-row' }, el('span', { text: tr('t.function.f1e410', 'Function', '関数') }), f),
      el('div', { class: 'calc-btns' },
        tapButton({ class: 'btn', text: tr('t.draw-f.64ae2a', "Draw f′", 'f′（導関数）を描く') }, () => { const s1 = need(); if (s1) addLine(`diff(${shownExpr(s1.expr)})`); }),
        tapButton({ class: 'btn', text: tr('t.draw-f.35221d', 'Draw ∫f', '∫f（原始関数）を描く') }, () => { const s1 = need(); if (s1) addLine(`integrate(${shownExpr(s1.expr)})`); }),
        tapButton({ class: 'btn', text: tr('t.zeros-and-extrema.0b0485', 'Zeros and extrema', '零点・極値を表示'), 'data-act': 'zeros' }, async () => { const s1 = await needFresh(); if (s1) markFeatures(s1, out); })),
      el('div', { class: 'plot-range', 'data-row': 'tangent' }, el('span', { text: tr('t.tangent-at-x.234ff2', 'Tangent at x =', '接線 x =') }), at,
        tapButton({ class: 'btn primary', 'data-fk-do': '', text: tr('t.draw.bfa50c', 'Draw', '描く') }, async () => {
          const s1 = await needFresh();
          if (!s1) return;
          if (!at.value.trim()) { toast(tr('t.type-the-x-of-the-tangent.4e3d5a', 'Type the x of the tangent first', '先に接線の x を入れてください'), 2500); at.focus(); return; }
          const line = await drawTangent(s1, normalizeExpr.typed(at.value));
          if (line) addLine(line);
        })),
      out);
    box.hidden = true;
    const toggle = el('button', { class: 'btn area-toggle', text: tr('t.calculus.1803c8', 'Calculus ▾', '微分・接線・極値 ▾'), 'data-act': 'calculus' });
    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', () => { box.hidden = !box.hidden; toggle.classList.toggle('on', !box.hidden); toggle.setAttribute('aria-expanded', String(!box.hidden)); if (!box.hidden) calcFunctionsChanged(); });
    P.calcUI = { f, out, box, toggle };
    return el('div', { class: 'area-wrap' }, toggle, box);
  }
  // ((2.0.0, group 2, item 11) measuring on the graph: two points tapped (on a line: its x made round for the view and its y worked out
  // exactly by the engine; elsewhere: the place tapped, made round), then the distance, the slope and the angle by the engine, = when exact
  // and ≈; the same on the surfaces of the 3D graph (measure3d). Free (the reviewer's rules of 12-06)
  const measRound = (v, span) => { const st = Math.pow(10, Math.floor(Math.log10(Math.abs(span) / 40 || 1))); const dec = Math.max(0, -Math.round(Math.log10(st))); return Number((Math.round(v / st) * st).toFixed(dec)).toString(); };
  async function measShow(expr, deg) {
    const r = await Bridge.send('calc', { expr, opts: engineOpts.shown(deg ? { angle: 'deg' } : {}), timeout: 4000 }); // shown-only: a measure on the graph, to read
    return r.ok && r.result && !(r.messages || []).some((m) => m.type === 'error') ? displayResult({ result: r.result, tail: r.tail, approx: r.approx }) : '';
  }
  // the lines of the answer of two points: the distance, (2D) the slope and the angle with the x axis, each with its expression
  async function measAnswer(A, B, three) {
    const d = (k) => '(' + B[k] + ') − (' + A[k] + ')';
    const dist = three ? `sqrt((${d('x')})^2 + (${d('y')})^2 + (${d('z')})^2)` : `sqrt((${d('x')})^2 + (${d('y')})^2)`;
    const rows = [[tr('t.distance.423208', 'Distance', '距離'), dist, await measShow(dist)]];
    if (!three) {
      const dx = numberOr(await askNumber(d('x')), NaN, () => NaN);
      if (dx === 0) rows.push([tr('t.slope.638d02', 'Slope', '傾き'), '', tr('t.none-a-vertical-line.a4d7c0', 'none (a vertical line)', 'なし（縦の線）')]);
      else { const sl = `(${d('y')}) / (${d('x')})`; rows.push([tr('t.slope.638d02', 'Slope', '傾き'), sl, await measShow(sl)]); }
      const an = `atan2(${d('y')}, ${d('x')})`;
      rows.push([tr('t.angle-with-the-x-axis.34b894', 'Angle with the x axis', 'x 軸との角度'), an, await measShow(an, true)]);
    }
    return rows;
  }
  // ((2.0.0, found by the full suite f200a: the search for buttons that do nothing, DB118) "Tap two points" (and "Measure ▾", which starts it)
  // showed nothing when the graph or the line of help was out of sight (the line already said "Tap point A"): the graph comes into sight
  // and the message says what to tap; the answer comes into sight when it is there
  // ((2.3.1, XB02) what comes into sight by itself, an answer that was waited for, does not while a box for a formula is typed in: the panel went on to the area, and the box was
  // behind the keys or above the screen (on a slow phone, whose answers come after the tap on the box). Every such scroll goes through here
  QC.toSight = (node, how) => { if (!EK.box) { try { node.scrollIntoView(how); } catch (e) { node.scrollIntoView(false); } } };
  function measBegin(canvas, msg) {
    if (canvas) { const r = canvas.getBoundingClientRect(); if (r.top < 0 || r.bottom > innerHeight) QC.toSight(canvas, { block: 'nearest' }); }
    toast(msg, 2600);
  }
  const measSeen = (box) => { const r = box.getBoundingClientRect(); if (r.bottom > innerHeight || r.top < 0) QC.toSight(box, { block: 'nearest' }); };
  function buildMeasure2d() {
    const out = el('div', { class: 'area-cross meas-out', 'aria-live': 'polite' });
    const info = el('div', { class: 'meas-info' });
    const go = tapButton({ class: 'btn', text: tr('t.tap-two-points.338053', 'Tap two points', '2 点をタップ') }, () => { P.meas = { pts: [] }; info.textContent = tr('t.tap-point-a-on-the-graph-a.0f2309', 'Tap point A on the graph (on a curve or anywhere)', 'グラフの上の点 A をタップ（線の上でも、どこでも）'); measBegin(P.canvas, info.textContent); out.textContent = ''; draw(); });
    const clr = tapButton({ class: 'btn', text: tr('t.clear.719ea3', 'Clear', '消す') }, () => { P.meas = null; info.textContent = ''; out.textContent = ''; draw(); });
    const box = el('div', { class: 'area-box' }, el('div', { class: 'calc-btns' }, go, clr), info, out,
      el('div', { class: 'form-hint', text: tr('t.on-a-line-the-point-is-on.82681c', 'On a curve, the point stays on the curve: its x is rounded to suit the view and its y is worked out exactly. The answers are worked out by the engine: = exact, ≈ rounded. Lengths of curves and areas: “Area and length”.', '線の近くをタップすると線の上の点になり、x は表示に合わせて丸め、y は正確に計算します。答えはエンジンで計算します（= は正確、≈ は丸めた値）。曲線の長さと面積は「面積・長さ」で求められます。') }));
    box.hidden = true;
    const toggle = el('button', { class: 'btn area-toggle', text: tr('t.measure.012db0', 'Measure ▾', '計測 ▾') });
    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', () => { box.hidden = !box.hidden; toggle.classList.toggle('on', !box.hidden); toggle.setAttribute('aria-expanded', String(!box.hidden)); if (!box.hidden && !P.meas) go.click(); if (box.hidden) { P.meas = null; draw(); } });
    P.measUI = { out, info };
    return el('div', { class: 'area-wrap' }, toggle, box);
  }
  // a tap while measuring: point A, then B, then the answer (a third tap starts again)
  async function measTap(best, d) {
    const M = P.meas, U = P.measUI, v = P.view, live = () => P.meas === M; // ((2.2.1, stage 2) the measure of this drawing (a new one: P.meas made again)
    if (!M || !U) return false;
    if (M.pts.length >= 2) { M.pts = []; U.out.textContent = ''; }
    const pt = {};
    if (best && best.expr && best.t === undefined && !best.kind) {
      pt.x = measRound(best.x, v.x1 - v.x0);
      const ye = textOr(await askText(`(${best.expr}) where x = (${pt.x})`), '', () => '');
      if (!ye || /where/.test(ye) || !live()) return true;
      pt.y = ye; pt.nx = Number(pt.x); pt.ny = numberOr(await askNumber(ye), NaN, () => NaN); pt.on = toDisplay(shownExpr(best.expr));
      if (!live()) return true;
    } else if (best) { pt.x = measRound(best.x, v.x1 - v.x0); pt.y = measRound(best.y, v.y1 - v.y0); pt.nx = Number(pt.x); pt.ny = Number(pt.y); }
    else { pt.x = measRound(d.x, v.x1 - v.x0); pt.y = measRound(d.y, v.y1 - v.y0); pt.nx = Number(pt.x); pt.ny = Number(pt.y); }
    if (M.pts.length >= 2) return true; // ((2.2.1, GR-8) named when it is put in, not before the wait: two quick taps were both "A")
    pt.label = M.pts.length ? 'B' : 'A';
    M.pts.push(pt);
    U.info.textContent = M.pts.map((q) => q.label + ' (' + toDisplay(q.x) + ', ' + toDisplay(q.y) + ')' + (q.on ? tr('t.on.bac8e7', ' on ', '：') + q.on : '')).join('   ') + (M.pts.length < 2 ? '   ' + tr('t.now-tap-point-b.f42643', 'Now tap point B', '次に点 B をタップ') : '');
    draw();
    if (M.pts.length === 2) {
      U.out.textContent = tr('t.calculating.c57377', 'Calculating…', '計算中…');
      const [A0, B0] = M.pts, rows = await measAnswer({ x: A0.x, y: A0.y }, { x: B0.x, y: B0.y }, false);
      if (!live()) return true;
      U.out.textContent = '';
      for (const [name, expr, val] of rows) U.out.append(el('div', { class: 'meas-row' }, el('span', { class: 'meas-n', text: name + ' ' }), el('span', { class: 'meas-v', text: val || '—' }),
        expr ? tapButton({ class: 'chip meas-use', text: tr('t.into-the-history.89b3ad', 'Into the history', '履歴へ'), 'aria-label': name + ': ' + tr('t.into-the-history.9f5573', 'into the history', '履歴へ') }, () => { closePanel(); commit(toDisplay(expr)); }) : null));
      measSeen(U.out);
    }
    return true;
  }
  function calcFunctionsChanged() {
    const U = P.calcUI, keep = U.f.value;
    U.f.textContent = '';
    P.series.forEach((s1, i) => U.f.append(el('option', { value: String(i), text: clip(toDisplay(shownExpr(s1.expr)), 34) })));
    U.f.value = keep !== '' && P.series[Number(keep)] ? keep : '0';
    // ((2.3.1, GZ-2) the zeros and extrema listed are those of a function that is no longer drawn (another one typed, a slider moved), or it was said that there are none in a
    // range that is no longer the drawn one: until then they stood under the new graph as if they were its own
    const s1 = U.of && P.series.find((q) => q.expr === U.of.expr);
    if (U.of && (!s1 || (U.of.none && (s1.x[0] !== U.of.from || s1.x[s1.x.length - 1] !== U.of.to)))) { U.of = null; U.out.textContent = ''; P.marks = (P.marks || []).filter((k) => k.tangent); }
  }
  // the tangent of f at x = a: its line as an expression (to draw), the point marked, the equation shown
  // ((2.2.1, WW-1) the lane graphTangent: a newer tangent, or other functions drawn (the box drawn again, a slider moved: P.items made
  // again; not the same functions sampled again for a moved view), makes this one stop after its waits without a mark, a line or a
  // message. Until then the tangent of the function drawn before was added to the new graph
  async function drawTangent(f, a) {
    const items0 = P.items, g = P.tangentGen.next(), live = () => P.items === items0 && P.tangentGen.current(g);
    const y0 = textOr(await askText(`(${f.expr}) where x = ${a}`), '', () => ''), m = textOr(await askText(`diff(${f.expr}, x, 1, ${a})`), '', () => '');
    if (!live()) return '';
    if (!y0 || !m || (QalcCore.answer.leftCall(y0 + ' ' + m) || /where/.test(y0 + m))) { toast(tr('t.could-not-find-the-tangent.0f812d', 'Could not find the tangent there', 'その点の接線を求められませんでした'), 2200); return ''; }
    const line = `(${m}) × (x − (${a})) + (${y0})`;
    const x = numberOr(await askNumber(a), NaN, () => NaN), y = numberOr(await askNumber(y0), NaN, () => NaN), slope = numberOr(await askNumber(m), NaN, () => NaN);
    if (!live()) return '';
    // ((2.3.0, NG-249) no real value or slope there (1/ln(x) at −1.5: until then a line with complex numbers was drawn), or a corner or a jump: the
    // slopes on the two sides stay apart (|x| at 0 had the tangent y = 0)
    if (![x, y, slope].every(isFinite) || !await P.lineShape.smoothAt(f.expr, x, y, slope)) { if (live()) toast(tr('t.could-not-find-the-tangent.0f812d', 'Could not find the tangent there', 'その点の接線を求められませんでした'), 2200); return ''; }
    const eq = textOr(await askText(line), '', () => '');
    if (!live()) return '';
    P.marks = (P.marks || []).filter((k) => !k.tangent);
    if (isFinite(x) && isFinite(y)) P.marks.push({ x, y, label: 'y = ' + (eq || line), tangent: true });
    // the simplified line (9x − 16) is drawn; it does not count for the y range of the view
    const drawn = eq && !/[=≈]/.test(eq) ? eq : line;
    (P.guides = P.guides || new Set()).add(normalizeExpr(drawn)); // cache-ok: state (the guides drawn)
    draw();
    return drawn;
  }
  // zeros (f = 0) and extrema (f′ = 0 with a change of the slope) of f, marked and listed
  // ((2.2.1, WW-1) the lane graphZeros: a newer "Zeros and extrema", or other functions drawn (as drawTangent), makes this one stop
  // after its waits; its "Calculating…" is taken away when no newer one writes there. Until then the zeros and extrema of the
  // function drawn before were marked and listed on the new graph
  async function markFeatures(f, out) {
    const items0 = P.items, g = P.zerosGen.next(), live = () => P.items === items0 && P.zerosGen.current(g);
    const gone = () => { if (P.zerosGen.current(g)) out.textContent = ''; };
    out.textContent = tr('t.calculating.c57377', 'Calculating…', '計算中…');
    const zeros = await findCrossings(f, null);
    zeros.splice(0, zeros.length, ...zeros.filter((z) => !z.jump));
    if (!live()) { gone(); return; }
    const ext = [];
    // secantsolve() does not work out diff() inside it: the derivative first, as an expression
    const df = textOr(await askText(`diff(${f.expr})`), '', () => '');
    if (!live()) { gone(); return; }
    for (let k = 1; k + 1 < f.x.length && ext.length < 12; k++) {
      // (two neighbours of the same height: the top lies between them)
      const n = f.y[k + 1] === f.y[k] && k + 2 < f.x.length ? k + 2 : k + 1, a = f.y[k - 1], b = f.y[k], c = f.y[n], lo = f.x[k - 1], hi = f.x[n];
      if ([a, b, c].some((v) => v === null || !isFinite(v))) continue;
      const d0 = b - a, d1 = c - b;
      if ((d0 > 0 && d1 < 0) || (d0 < 0 && d1 > 0)) {
        const r = df && !QalcCore.answer.leftCall(df) ? await Bridge.send('calc', { expr: `secantsolve(${df}, ${engineNum(lo)}, ${engineNum(hi)})`, opts: engineOpts.value({ precision: 16, approx: 'approx', grouping: false }), timeout: 1500 }) : null;
        if (!live()) { gone(); return; }
        let x = numberOr(numberOf(kindOf(r)), NaN, () => NaN); // (then the place of the largest value drawn)
        // ((2.3.0, NG-247) a root of f′ in the bracket: an extremum, when f′ is 0 there. Else f′ has none (a corner, |x|) or f breaks (1/x at 0, whose two
        // samples beside 0 were its "min" and "max"; floor(x)): looked at closer
        if (ext.length && Math.abs(ext[ext.length - 1].x - x) <= 1e-6 * (hi - lo)) x = NaN; // ((2.4.0, R10) the root of the one before, in both brackets: a max and a min cannot be at one x)
        x = await P.lineShape.topIn(f.expr, df, x, lo, hi, d0 > 0);
        if (!live()) { gone(); return; }
        if (x !== null) ext.push({ x: Math.abs(x) < 1e-5 * (hi - lo) ? 0 : x, max: d0 > 0 }); // (the 0 of sin(x)/x, where the engine divides by 0)
      }
    }
    // (the values at the extrema first, then everything written at once: a newer drawing in the meantime leaves the marks as they are)
    const ys = [];
    for (const e of ext) {
      const y = numberOr(await askNumber(`(${f.expr}) where x = ${engineNum(e.x)}`), NaN, () => NaN);
      if (!live()) { gone(); return; }
      ys.push(isFinite(y) ? y : seriesY(f, e.x));
    }
    await P.lineShape.zerosTouched(f, ext, ys, zeros, live);
    if (!live()) { gone(); return; }
    zeros.sort((p, q) => p.x - q.x);
    P.marks = (P.marks || []).filter((k) => k.tangent);
    out.textContent = '';
    if (P.calcUI) P.calcUI.of = { expr: f.expr, none: !zeros.length && !ext.length, from: f.x[0], to: f.x[f.x.length - 1] };
    const nice = (v, axis) => niceNumber(v) || short(v, axis);
    const pair = (x, y) => pairText(nice(x, 'x'), nice(y, 'y'));
    for (const z of zeros) { P.marks.push({ x: z.x, y: 0, label: '' }); out.append(el('span', { class: 'area-chip', text: tr('t.zero-x.8904dc', 'zero x = ', '零点 x = ') + toDisplay(z.text.length < 14 ? z.text : short(z.x, 'x')) })); }
    ext.forEach((e, k) => {
      const yy = ys[k];
      P.marks.push({ x: e.x, y: yy, label: e.max ? tr('t.max.070602', 'max', '極大') : tr('t.min.b6c935', 'min', '極小') });
      out.append(el('span', { class: 'area-chip', text: (e.max ? tr('t.max.d26585', 'max ', '極大 ') : tr('t.min.2ae4b5', 'min ', '極小 ')) + pair(e.x, yy) }));
    });
    if (ext.length >= 12 || zeros.to < f.x[f.x.length - 1]) out.append(el('span', { class: 'area-chip', text: '…' })); // (more than these in the range)
    if (!zeros.length && !ext.length) out.textContent = tr('t.no-zeros-or-extrema-in-the.3a89aa', 'No zeros or extrema in the drawn range', '描いた範囲に零点・極値はありません');
    draw();
  }

