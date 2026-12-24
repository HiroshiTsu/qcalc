  // --------------------------------------------- partial derivatives (3D graph)
  // The partial derivative of a surface by x or y, as short as it can be had (1.15.0): the engine's, and for a surface of
  // r = √(x² + y²) only (a doughnut, a sphere written with r, a cone), f′(r) · x / r by the chain rule, worked out with r
  // as the variable, whichever is shorter. (The engine's for the doughnut was twice as long, and its long formula made
  // the edges slow to find on a phone.)
  async function partialOf(e, v) {
    const d1 = textOr(await askText(`diff(${e}, ${v})`), '', () => '');
    const R = /(?:√|sqrt)\(\s*x\s*\^\s*2\s*\+\s*y\s*\^\s*2\s*\)/g;
    if (!R.test(e)) return d1;
    const e2 = e.replace(R, '(x)');
    if (hasVar(e.replace(R, '(1)'), 'x') || hasVar(e.replace(R, '(1)'), 'y')) return d1;
    const g = textOr(await askText(`diff(${e2}, x)`), '', () => '');
    if (!g || QalcCore.answer.leftCall(g) || /undefined/.test(g)) return d1;
    const rr = 'x^2 + y^2';
    const g2 = QalcCore.vars.put(g, 'x', '\u0001').replace(/\u0001(?:²|\^2)(?![\p{N}])/gu, '(' + rr + ')').replace(/\u0001/g, '√(' + rr + ')');
    const d2 = g2 === '0' ? '0' : `(${g2}) × ${v} / √(${rr})`;
    return !d1 || QalcCore.answer.leftCall(d1) || /undefined/.test(d1) || toDisplay(d2).length < toDisplay(d1).length ? d2 : d1;
  }
  function buildPartial3d() {
    const f = el('select', { 'aria-label': tr('t.surface.cda05c', 'Surface', '曲面') });
    const add = async (v) => {
      const D0 = Q3.data, s1 = D0 && D0.series[Number(f.value)], live = () => Q3.data === D0; // ((2.2.1, stage 2) of the surfaces drawn now
      if (!s1) return;
      // worked out first: the 3D graph puts numbers for y into the expression before diff() could
      // see y, so diff(f, y) would be drawn wrong
      const d = await partialOf(s1.label || s1.expr, v);
      if (!live()) return;
      if (!d || QalcCore.answer.leftCall(d) || /undefined/.test(d)) { toast(tr('t.could-not-find-the-partial.09125e', 'Could not find the partial derivative', '偏導関数を求められませんでした'), 2200); return; }
      const expr = normalizeExpr(d);
      const lines = Q3.ta.value.split('\n').map((t) => t.trim()).filter(Boolean);
      if (lines.indexOf(expr) >= 0) return;
      if (lines.length >= 4) { toast(tr('t.up-to-4-surfaces.4b608f', 'Up to 4 surfaces', '曲面は 4 つまでです'), 1800); return; }
      Q3.ta.value = lines.concat(toDisplay(expr)).join('\n');
      Q3.keep = true;
      Q3.go.click();
    };
    const box = el('div', { class: 'area-box' },
      el('div', { class: 'plot-range calc-row' }, el('span', { text: tr('t.surface.cda05c', 'Surface', '曲面') }), f),
      el('div', { class: 'calc-btns' },
        tapButton({ class: 'btn', text: tr('t.draw-f-x.8c1d8e', 'Draw ∂f/∂x', '∂f/∂x を描く') }, () => add('x')),
        tapButton({ class: 'btn', text: tr('t.draw-f-y.56288e', 'Draw ∂f/∂y', '∂f/∂y を描く') }, () => add('y'))));
    box.hidden = true;
    const toggle = el('button', { class: 'btn area-toggle', text: tr('t.partial-derivatives.ed59f1', 'Partial derivatives ▾', '偏微分 ▾') });
    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', () => { box.hidden = !box.hidden; toggle.classList.toggle('on', !box.hidden); toggle.setAttribute('aria-expanded', String(!box.hidden)); if (!box.hidden) partialSurfacesChanged(); });
    Q3.partUI = { f, box };
    return el('div', { class: 'area-wrap' }, toggle, box);
  }
  function partialSurfacesChanged() {
    const U = Q3.partUI;
    if (!U) return;
    const keep = U.f.value;
    U.f.textContent = '';
    (Q3.data ? Q3.data.series : []).forEach((s1, i) => U.f.append(el('option', { value: String(i), text: clip(toDisplay(s1.expr), 34) })));
    U.f.value = keep !== '' && Q3.data && Q3.data.series[Number(keep)] ? keep : '0';
  }

