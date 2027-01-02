  // ----------------------------------------------------------- 3D plot
  // z = f(x, y). The engine computes the values on a grid (plot3d); the page lays the surfaces over
  // the pixels itself with a depth buffer (surfacePaint, 1.9.2; until 1.9.1 the cells were painted
  // from back to front) on a 2D canvas, so no WebGL is needed.
  // Coordinates: the box is u, v in [-1, 1] (x, y) and w in [-ZS, ZS] (z).
  const ZS = 0.72;
  const VIEW3D = { az: -0.62, el: 0.52, zoom: 1 };
  // ---- the view of the 3D graph (feature/3d-view): a rotation R, a 3 × 3 matrix by rows (the camera's axes in the box's axes; see
  // math3d.js). ((refactor/math3d) rotAzEl, rotMul, rotAxis, rotFix and the quaternions of the smooth turn are in math3d.js.)
  const { rotAzEl, rotMul, rotAxis, rotFix, flipZ, rotQuat, quatRot, quatSlerp } = window.QalcMath3d;
  // the set views (feature/3d-view): the first one (slanted), from the front (from −y: x to the right, z up),
  // from above (x to the right, y up) and from the side (from +x: y to the right, z up)
  const VIEWS3D = () => [
    ['slant', tr('t.slanted-first-view.d54271', 'Slanted (first view)', '斜め（最初の向き）'), rotAzEl(VIEW3D.az, VIEW3D.el)],
    ['front', tr('t.from-the-front.8d1f7e', 'From the front', '正面'), rotAzEl(0, 0)],
    ['top', tr('t.from-above.8d30e7', 'From above', '上'), rotAzEl(0, Math.PI / 2)],
    ['side', tr('t.from-the-side.a6a95a', 'From the side', '横'), rotAzEl(-Math.PI / 2, 0)]
  ];
  // the first view: the slanted one, its size and no shift
  function resetView3d() { Object.assign(Q3, VIEW3D); Q3.rot = rotAzEl(VIEW3D.az, VIEW3D.el); Q3.pan = [0, 0]; Q3.viewAnim = null; }
  // the end of a turn (a finger lifted, a set view reached): the full drawing, with the lamp back at the upper
  // left of the screen, fading in over 0.2 s (1.12.0, BG08, BG19)
  function endTurn3d() {
    if (!Q3.turning) return;
    if (Q3.shLock) Q3.fadeInNext = true;
    Q3.shLock = null;
    Q3.turning = false; Q3.turnN = 0; Q3.turnMs = 0; Q3.turnList = []; requestDraw3d();
  }
  // a set view: turned to it smoothly in 0.35 s (at once with "reduce motion"), back to the middle
  function setView3d(R) {
    const from = rotQuat(flipZ(Q3.rot)), to = rotQuat(flipZ(R)), p0 = (Q3.pan || [0, 0]).slice();
    clearMark3d();
    const done = () => { Q3.rot = R.slice(); Q3.pan = [0, 0]; Q3.viewAnim = null; if (Q3.turning) endTurn3d(); else draw3d(); };
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { done(); return; }
    const t0 = performance.now(), id = {};
    Q3.viewAnim = id;
    const step = (now) => {
      if (Q3.viewAnim !== id) return;
      const k = Math.min(1, (now - t0) / 350), e = 1 - Math.pow(1 - k, 3);
      if (k >= 1) { done(); return; }
      Q3.rot = flipZ(quatRot(quatSlerp(from, to, e))); Q3.pan = [p0[0] * (1 - e), p0[1] * (1 - e)];
      Q3.turning = true; draw3d();
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  const VIEW_ICON = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/></svg>';
  function closeViewMenu3d() {
    if (Q3.viewMenu) { Q3.viewMenu.remove(); Q3.viewMenu = null; }
    if (Q3.viewBtn) Q3.viewBtn.setAttribute('aria-expanded', 'false');
  }
  // (a touch anywhere else closes it, as the letters of the x key; its own button does by itself)
  document.addEventListener('pointerdown', (e) => { if (Q3.viewMenu && !(/** @type {Element} */ (e.target)).closest('.view3d-menu, button.views')) closeViewMenu3d(); }, true);
  QC.ui.onBack(() => { if (!Q3.viewMenu) return false; closeViewMenu3d(); return true; });
  function toggleViewMenu3d() {
    if (Q3.viewMenu) { closeViewMenu3d(); return; }
    const b = Q3.viewBtn, wrap = b && b.closest('.plot-wrap');
    if (!wrap) return;
    const m = el('div', { class: 'view3d-menu', role: 'menu' }, ...VIEWS3D().map(([k, name, R]) =>
      el('button', { role: 'menuitem', 'data-view': k, text: name, onclick: () => { closeViewMenu3d(); setView3d(R); } })));
    wrap.appendChild(m);
    const place = () => {
      // ((2.3.0, NG-857) z: with large letters the page is drawn larger, and a rect is counted in the pixels of the screen: the list stood past the left edge)
      const wr = wrap.getBoundingClientRect(), br = b.getBoundingClientRect(), z = QC.ui.drawn(wrap), W = wr.width / z, H = wr.height / z, x = (br.left - wr.left) / z; // num-ok: draw
      m.style.maxWidth = Math.max(120, x - 10) + 'px'; if (m.scrollWidth > m.clientWidth) m.style.maxWidth = ''; // (its own button and the one under it are not covered: German at 320 px) num-ok: draw
      m.style.right = Math.max(4, Math.min(W - x + 6, W - m.offsetWidth - 4)) + 'px'; // num-ok: draw
      m.style.top = Math.max(4, Math.min((br.top - wr.top) / z, H - m.offsetHeight - 4)) + 'px'; // (UL-09: all of it in the graph) num-ok: draw
    };
    place(); QC.ui.onSize(wrap, () => { if (Q3.viewMenu === m) place(); }); // ((2.2.2, NG-846) beside its button on a screen turned too)
    Q3.viewMenu = m;
    b.setAttribute('aria-expanded', 'true');
  }
  const Q3 = Object.assign({ exprs: [], range: [], res: 41, data: null, mark: null, raf: 0, started: false, rot: rotAzEl(VIEW3D.az, VIEW3D.el), pan: [0, 0], gen: QalcCore.async.latest('plot3d') }, VIEW3D);
  // ((2.2.1, the whole review of 12-21, WW-5) the 3D graph drawn again (Q3.drawAgain) when its samples were made with other settings, one
  // drawing at a time: as P.fresh (0180)
  Q3.fresh = () => {
    if (!Q3.sampleKey || Q3.sampleKey === Bridge.fresh.freshKey(QalcCore.fresh.SAMPLES) || !Q3.drawAgain || !Q3.data) return null;
    if (!Q3.freshJob) Q3.freshJob = Promise.resolve(Q3.drawAgain()).finally(() => { Q3.freshJob = null; });
    return Q3.freshJob;
  };
  // ((2.2.1, WW-3) the lines of the 3D box that define or change something left out: .refused (.more as given)
  /** @param {string[] & { more?: number }} list @returns {string[] & { refused: string[], more?: number }} */
  function keptLines(list) {
    const out = /** @type {string[] & { refused: string[], more?: number }} */ (list.filter((e) => QalcCore.engine.isAutoSafe(e)));
    out.refused = list.filter((e) => !QalcCore.engine.isAutoSafe(e));
    out.more = list.more;
    return out;
  }
  const hexRgb = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  function build3d() {
    const ta = el('textarea', { 'data-bk': 'cfx', rows: 2, placeholder: tr('t.functions-one-per-line-up-to.9dabf7', 'Functions (one per line, up to 4, variables x and y)', '関数（1行に1つ、最大4つ。変数は x と y）'), spellcheck: 'false', autocapitalize: 'off' });
    ta.value = store.kept('qalc.plot3d.exprs', 'sin(x) cos(y)');
    const input = (key, def) => el('input', { 'data-bk': 'cval', value: store.kept(key, def), inputmode: 'text', autocapitalize: 'off' });
    const xmin = input('qalc.plot3d.xmin', '-5'), xmax = input('qalc.plot3d.xmax', '5');
    const ymin = input('qalc.plot3d.ymin', '-5'), ymax = input('qalc.plot3d.ymax', '5');
    // ((2.2.1, UI-07) read aloud as the boxes of the 2D graph are, y in the place of x; until then "-5, edit box")
    const boxFrom = tr('t.graph-x-from.4460db', 'Graph: x from', 'グラフの x の始め'), boxTo = tr('t.graph-x-to.916310', 'Graph: x to', 'グラフの x の終わり');
    for (const [x, name] of [[xmin, boxFrom], [xmax, boxTo], [ymin, boxFrom.replace(/\bx\b/, 'y')], [ymax, boxTo.replace(/\bx\b/, 'y')]]) x.setAttribute('aria-label', name);
    // ((2.2.1, stage 3, K4) another number format: the box and the ranges written in it (as they are kept)
    store.onFormat('qalc.plot3d.exprs', () => ta.value, (v) => { ta.value = v; });
    for (const [k, i] of [['xmin', xmin], ['xmax', xmax], ['ymin', ymin], ['ymax', ymax]]) store.onFormat('qalc.plot3d.' + k, () => i.value, (v) => { i.value = v; });
    const res = el('select', { 'aria-label': tr('t.grid.701c48', 'Grid', '細かさ') },
      el('option', { value: '25', text: tr('t.coarse-25-25.036f22', 'Coarse (25×25)', '粗い（25×25）') }), el('option', { value: '41', text: tr('t.normal-41-41.9cb61b', 'Normal (41×41)', '標準（41×41）') }), el('option', { value: '61', text: tr('t.fine-61-61.ab94f5', 'Fine (61×61)', '細かい（61×61）') }));
    res.value = String(store.get('qalc.plot3d.res', '41'));
    if (!res.value) res.value = '41';
    QC.ui.wholeChoice(res);
    const go = el('button', { class: 'btn primary', text: tr('t.draw.bfa50c', 'Draw', '描画') });
    for (const x of [xmin, xmax, ymin, ymax]) x.dataset.fk = ''; // ((2.3.0) the calculator's keys: qc-keys.js)
    ta.dataset.fk = 'x y z'; go.dataset.fkDo = '';
    ta.addEventListener('input', () => { if (Q3.fits) Q3.fits.see(); });
    ta.addEventListener('fk', () => { ta.dataset.fk = fkLetters('x y z', ta.value, true); });
    const canvas = el('canvas', { role: 'img', 'aria-label': tr('t.3d-graph.ed15f4', '3D graph', '3D グラフ') });
    const tip = el('div', { class: 'plot-tip', 'aria-live': 'polite' });
    const ctl = el('div', { class: 'plot-ctl' },
      el('button', { text: '+', 'aria-label': tr('t.zoom-in.4fc05f', 'Zoom in', '拡大'), onclick: () => zoom3d(1.25) }),
      el('button', { text: '−', 'aria-label': tr('t.zoom-out.a4ae4b', 'Zoom out', '縮小'), onclick: () => zoom3d(0.8) }),
      el('button', { text: '⟲', 'aria-label': tr('t.reset-the-view.242cb3', 'Reset the view', '向きと大きさを戻す'), onclick: () => { resetView3d(); closeViewMenu3d(); clearMark3d(); draw3d(); } }),
      // (feature/3d-view) the set views: from the front, from above, from the side, or the first one
      Q3.viewBtn = el('button', { class: 'views', 'aria-label': tr('t.set-views-front-top-side.017afa', 'Set views (front, top, side)', '決まった向き（正面・上・横）'), 'aria-haspopup': 'true', 'aria-expanded': 'false', onclick: () => toggleViewMenu3d(), html: VIEW_ICON }),
      Q3.eqBtn = el('button', { class: 'eq', text: '1:1', 'aria-label': tr('t.the-same-scale-on-the-x-y.984557', 'The same scale on the x, y and z axes', 'x・y・z の目盛りの間隔をそろえる'), onclick: () => { setEqual3d(!Q3.equalNow); clearMark3d(); draw3d(); } }),
      // 1.12.0 (D4): a picture or a moving picture of the graph to the share sheet
      el('button', { class: 'share-g', text: '↗', 'aria-label': tr('t.share-the-graph.13c8af', 'Share the graph', 'グラフを共有'), onclick: () => shareGraph3d() }));
    // (the choice made with 1:1 for the functions it was made for; a value saved before 1.9.3 for all
    // graphs, true or false, counts as no choice)
    const eq = store.kept('qalc.plot3d.equal', 'auto');
    Q3.equal = eq && typeof eq === 'object' && typeof eq.on === 'boolean' && typeof eq.exprs === 'string' ? eq : 'auto';
    // ((1.16.2, B2) the edges of the sample drawn last, for its formulas drawn again after the page was opened again)
    if (!Q3.sampleRims) Q3.sampleRims = rimsKept();
    const wrap = el('div', { class: 'plot-wrap' }, canvas, ctl, tip);
    // (1.15.0) the sliders of the letters (QCalc Pro in 3D)
    Q3.sl = sliderBox({ key: SL_KEY3D, redraw: sliderRedraw3d, locked: () => PRO_GATES.sliders3d === 'pro' && !hasPro(), anyStep: false,
      gif: (l) => sliderGif(l, { key: SL_KEY3D, redraw: sliderRedraw3d, busy: (b) => (b === undefined ? !!Q3.gifBusy : (Q3.gifBusy = b)), capture: (t) => frame3d(t), canvas: () => Q3.canvas, words: () => legendWords(Q3.legend), box: () => Q3.sl }) });
    const legend = el('div', { class: 'legend' });
    const msg = el('div', { class: 'form-hint' });
    // 1.12.0 (B2): for a solid of revolution, how far it is turned (0–360°; 180° is the solid cut in
    // half along its axis) and ▶ to watch it turn again
    const angle = el('input', { type: 'range', min: '0', max: '360', step: '5', value: '360', 'aria-label': tr('t.angle-turned-degrees.768116', 'Angle turned (degrees)', '回した角度（度）') });
    const angleVal = el('span', { class: 'rev-angle-v', text: '360°' });
    const play = tapButton({ class: 'btn', 'aria-label': tr('t.turn-it-again-from-0.6a9cc3', 'Turn it again from 0°', '0° からもう一度回す'), text: '▶' }, () => { if (Q3.revInfo) startGrow(Q3.revInfo, true); });
    const half = tapButton({ class: 'btn', text: tr('t.cut-in-half.04f38e', 'Cut in half', '半分に切る') }, () => setAngle3d(180));
    angle.addEventListener('input', () => setAngle3d(Number(angle.value)));
    const angleRow = el('div', { class: 'plot-range rev-angle', hidden: true }, el('span', { text: tr('t.angle.1fd704', 'Angle', '角度') }), angle, angleVal, play, half);
    // 1.12.0 (BG20): a solid made in the 2D graph ("⟳ 3D", "View in 3D"): its volume, large, and the way back
    const backVol = el('div', { class: 'rev3d-vol', 'aria-live': 'polite' });
    const backBtn = tapButton({ class: 'btn rev3d-back-btn', text: tr('t.back-to-2d.235aa5', '← Back to 2D', '← 2D に戻る') }, () => {
      // (D6: a solid of "Shapes": back to the tool)
      if (Q3.from2d && Q3.from2d.onBack) { Q3.from2d.onBack(); return; }
      if (!P.setMode) return;
      P.setMode('2d');
      const U = P.areaUI;
      if (U && U.rev && !U.rev.box.hidden) revHint();
    });
    const backRow = el('div', { class: 'rev3d-back', hidden: true }, backBtn, backVol);
    // (feature/ratings) the free trial of 3D: said above the graph while it lasts
    const tryRow = el('div', { class: 'try3d-row', role: 'note', hidden: !TRY3D.on },
      el('span', { class: 'try3d-i', 'aria-hidden': 'true', text: '🎁' }),
      el('span', { text: tr('t.a-free-trial-of-3d-once-only.d4d198', 'A free trial of 3D, once only. It ends when you close the 3D view (GIF and STL stay QCalc Pro).', '1 回だけの無料のお試しです。3D を閉じると終わります（GIF・STL は QCalc Pro）') }));
    // 1.12.0 (D6): the height of the liquid of a tank of "Shapes" (also for the keyboard and a screen reader;
    // the level can be dragged in the graph too)
    const levelRange = el('input', { type: 'range', min: '0', max: '100', step: '1', value: '0', 'aria-label': tr('t.height-of-the-liquid.c82f16', 'Height of the liquid', '液面の高さ') });
    const levelVal = el('span', { class: 'rev-angle-v' });
    levelRange.addEventListener('input', () => { const T = Q3.model && Q3.model.tank; if (T) setLevel3d(Number(levelRange.value) * levelStep(T), false); });
    levelRange.addEventListener('change', () => { const T = Q3.model && Q3.model.tank; if (T) setLevel3d(Number(levelRange.value) * levelStep(T), true); });
    const levelRow = el('div', { class: 'plot-range rev-angle tank-level', hidden: true }, el('span', { text: tr('t.level.7c7f5d', 'Level', '液面') }), levelRange, levelVal);
    // ((2.0.0, item 29) a model of the CAD tool cut across x, y or z: on or off (a switch drawn as "See-through"), the axis, where (a slider,
    // also for the keyboard and a screen reader) and the area of the cut; the model cuts and measures (Md.cut, cad.js)
    const secCut = () => Q3.model && Q3.model.cut;
    const secBtn = tapButton({ class: 'btn cut-btn', 'aria-pressed': 'false', text: tr('t.section.f2c6b5', 'Section', '断面') }, () => { const C = secCut(); if (!C) return; C.set({ on: !C.on }); syncSecRow(); requestDraw3d(); });
    const secAxes = el('div', { class: 'cut-axes', role: 'radiogroup', 'aria-label': tr('t.cut-across.e9ac64', 'Cut direction', '切る向き') });
    ['x', 'y', 'z'].forEach((a, i) => secAxes.append(tapButton({ class: 'chip cut-ax', role: 'radio', 'aria-checked': 'false', 'data-ax': String(i), text: a }, () => { const C = secCut(); if (!C) return; C.set({ axis: i, on: true }); syncSecRow(); requestDraw3d(); })));
    const secRange = el('input', { type: 'range', min: '0', max: '1000', step: '1', value: '500', 'aria-label': tr('t.where-the-cut-is.c614cd', 'Cut position', '切る位置') });
    const secVal = el('span', { class: 'rev-angle-v cut-v' });
    const secFlip = tapButton({ class: 'chip cut-flip', 'aria-label': tr('t.keep-the-other-side.db89e1', 'Keep the other side', '反対側を残す'), text: '⇄' }, () => { const C = secCut(); if (!C) return; C.set({ side: -C.side, on: true }); syncSecRow(); requestDraw3d(); });
    const secOut = el('div', { class: 'cut-out', 'aria-live': 'polite' });
    secRange.addEventListener('input', () => { const C = secCut(); if (!C) return; C.set({ f: Number(secRange.value) / 1000, on: true }); syncSecRow(); requestDraw3d(); });
    const secRow = el('div', { class: 'plot-range rev-angle cut-row', hidden: true }, secBtn, secAxes, secFlip, el('div', { class: 'cut-slide' }, secRange, secVal), secOut);
    // ((2.0.0, item 30) what a model shows under itself (the CAD tool: measuring on it, its values): Md.extra()
    const modelExtra = el('div', { class: 'model-extra', hidden: true });
    Object.assign(Q3, { secRow, secBtn, secAxes, secFlip, secRange, secVal, secOut, modelExtra });
    Object.assign(Q3, { canvas, tip, legend, msg, ta, go, inputs: [xmin, xmax, ymin, ymax], resEl: res, angle, angleVal, angleRow, backRow, backVol, backBtn, levelRow, levelRange, levelVal, tryRow });
    // (feature/3d-view, every 3D view drawn with WebGL 2) see-through and how opaque, what is see-through (each formula,
    // the solid, the container and the liquid of a tank: off, the keys taken out of it), and the box with its grid and
    // axes; kept on this phone. Without WebGL 2 the see-through cannot be chosen, and says so
    const sv = store.get('qalc.plot3d.see', null);
    Q3.see = { on: !!(sv && sv.on === true), a: sv && sv.a >= 0.1 && sv.a <= 0.9 ? sv.a : 0.35, box: !(sv && sv.box === false), off: sv && sv.off && typeof sv.off === 'object' ? sv.off : {} };
    const saveSee = () => store.persist('qalc.plot3d.see', Q3.see);
    const seeBtn = tapButton({ class: 'btn see-btn', 'aria-pressed': 'false', text: tr('t.see-through.a09334', 'Transparent', '透明') }, () => { if (!gl3dReady()) return; Q3.see.on = !Q3.see.on; if (Q3.see.on) seeSomething(); saveSee(); syncSeeRow(); draw3d(); });
    const seeRange = el('input', { type: 'range', min: '10', max: '90', step: '5', 'aria-label': tr('t.how-opaque.e71c63', 'Opacity (%)', '濃さ（%）') });
    const seeVal = el('span', { class: 'rev-angle-v' });
    // (1.16.2, A3) the slider's words on the screen too (its value is how opaque, not how see-through: "See-through 75%"
    // read as 75 % see-through); the same words as its name, which screen readers read
    const seeLbl = el('span', { class: 'see-lbl', text: tr('t.how-opaque.d7b23e', 'Opacity', '濃さ'), 'aria-hidden': 'true' });
    // (the slider can be moved while the see-through is off, by a finger, the keyboard or a screen reader: it turns the
    // see-through on, as a phone showed a slider that did not move until "See-through" was pressed first)
    seeRange.addEventListener('input', () => {
      if (!(gl3dWanted() && gl3dReady())) return;
      const was = Q3.see.on;
      Q3.see.a = Number(seeRange.value) / 100; Q3.see.on = true;
      if (!was) seeSomething();
      saveSee(); syncSeeRow();
      if (was) requestDraw3d(); else draw3d();
    });
    // (a tap on the knob that does not move it, or a key at the end of the slider, sends no input event: it turns the
    // see-through on too; a finger that scrolls the page from the slider ends with pointercancel, not pointerup)
    const seeFromRange = () => {
      if (!(gl3dWanted() && gl3dReady()) || Q3.see.on) return;
      Q3.see.on = true; seeSomething(); saveSee(); syncSeeRow(); draw3d();
    };
    seeRange.addEventListener('pointerup', seeFromRange);
    seeRange.addEventListener('keydown', (e) => { if (/^(Arrow|Page|Home$|End$)/.test(e.key)) seeFromRange(); });
    const boxBtn = tapButton({ class: 'btn box-btn', 'aria-pressed': 'true', text: tr('t.box-and-axes.a63bbc', 'Box and axes', '箱と目盛り') }, () => { Q3.see.box = !Q3.see.box; saveSee(); syncSeeRow(); draw3d(); });
    const seeNote = el('span', { class: 'see-note', id: 'see-note', hidden: true, text: tr('t.not-available-on-this-device.001a53', 'Not available on this device', 'この端末では使えません') });
    // (what is see-through: a chip for each formula, the solid, the container and the liquid of a tank)
    const seeChips = el('div', { class: 'see-chips', role: 'group', 'aria-label': tr('t.see-through-what.bb24f6', 'What to make transparent', '透明にするもの'), hidden: true });
    // (the words, the slider and its value kept together on one line, as the row wraps on a phone)
    const seeOp = el('span', { class: 'see-op' }, seeLbl, seeRange, seeVal);
    const seeRow = el('div', { class: 'plot-range rev-angle see-row', hidden: true }, seeBtn, seeOp, boxBtn, seeNote, seeChips);
    Object.assign(Q3, { seeRow, seeBtn, seeOp, seeLbl, seeRange, seeVal, boxBtn, seeNote, seeChips, saveSee });
    // ((2.1.0, feature/filament-viewer, D-026, D-027; PoC-6) the model drawn by Filament on the phone (RealViewActivity), only in builds
    // that have it; the line under it: what could not be done, or (with the setting) what drew it and how fast
    const realBtn = tapButton({ class: 'btn real-btn', text: tr('t.realistic-view.51bad7', 'Realistic view', 'リアル表示') }, () => openReal());
    const realOut = el('div', { class: 'real-out muted', 'aria-live': 'polite', hidden: true });
    const realRow = el('div', { class: 'plot-range rev-angle real-row', hidden: true }, realBtn, realOut);
    Object.assign(Q3, { realRow, realBtn, realOut });
    const read = () => {
      const kept = keptLines(plotExprs(ta.value, 4)); // ((2.2.1, WW-3) a line that defines or changes something is not drawn: noted
      if (Q3.fits) Q3.fits.made(0);
      Q3.exprs = kept; Q3.refused = kept.refused.map(toDisplay);
      Q3.range = [xmin, xmax, ymin, ymax].map((e) => normalizeExpr.typed(e.value));
      Q3.res = Number(res.value) || 41;
      // (1.12.0, BG21: the formulas of a solid made elsewhere, as read the first time; others drawn later end it)
      if (Q3.solid && Q3.solid.fresh) { Q3.solid.fresh = false; Q3.solid.exprs = Q3.exprs.join('\n'); }
      // (1.15.0: the formulas of a solid of revolution made in 2D, as read the first time: drawn again, it stays)
      if (Q3.revPending) { Q3.revPending = false; Q3.revExprs = Q3.exprs.join('\n'); }
    };
    Q3.read = read;
    Q3.drawAgain = () => compute3d(); // ((2.2.1, WW-5) the surfaces drawn, drawn again for other settings (Q3.fresh)
    go.addEventListener('click', () => {
      endModel3d(false); // (a solid of "Shapes", D6: other formulas are drawn now)
      if (!Q3.keep) {
        Q3.points = null; Q3.pending = null; // they belong to the graph they were made for
        // the round shape of a sample or a sphere (1:1) and the marked sample stay while the same
        // surfaces are drawn again with another grid or range; other surfaces drop them (1.8.3)
        if (plotExprs(ta.value, 4).join('\n') !== Q3.exprs.join('\n')) { Q3.equalOnce = false; if (Q3.cards) Q3.cards.clear(); }
      }
      // (1.15.0) the solid of revolution made in 2D (its volume above the graph, "← Back to 2D", the angle and "Cut in
      // half") stays only while its own formulas are drawn again (another grid or range); other formulas end it,
      // also a sample or a partial derivative, which keep the points and the 1:1 of the graph (Q3.keep) but are another
      // graph. (Until 1.15.0 Q3.keep kept the solid too: its volume stayed above a donut.)
      if (!Q3.revPending && plotExprs(ta.value, 4).join('\n') !== Q3.revExprs) endRev3d();
      Q3.keep = false;
      store.persist('qalc.plot3d.exprs', ta.value); store.persist('qalc.plot3d.res', res.value);
      store.persist('qalc.plot3d.xmin', xmin.value); store.persist('qalc.plot3d.xmax', xmax.value);
      store.persist('qalc.plot3d.ymin', ymin.value); store.persist('qalc.plot3d.ymax', ymax.value);
      document.activeElement && document.activeElement.blur();
      read();
      compute3d();
    });
    setup3dGestures(wrap);
    Q3.start = () => {
      // (D6: after a solid of "Shapes", the formulas of the form are drawn again)
      if (Q3.started) { if (!Q3.data && store.get('qalc.plot3d.ok', true)) { read(); compute3d(); } else draw3d(); return; }
      Q3.started = true;
      read();
      if (store.get('qalc.plot3d.ok', true)) setTimeout(compute3d, 260);
      else msg.textContent = tr('t.press-draw-to-draw-the-graph.8a474d', 'Press "Draw" to draw the graph', '「描画」を押すとグラフを描きます');
    };
    Q3.partialEl = buildPartial3d();
    Q3.cards = graphCards(true);
    return el('div', { class: 'plot-mode' },
      Q3.form = el('div', { class: 'plot-form' }, ta,
        el('div', { class: 'ranges3d' },
          el('div', { class: 'plot-range' }, el('span', { text: tr('t.x.925900', 'x:', 'x：') }), xmin, el('span', { text: tr('t.to.3a59c4', ' to ', ' 〜 ').trim() }), xmax),
          el('div', { class: 'plot-range' }, el('span', { text: tr('t.y.cc5a7b', 'y:', 'y：') }), ymin, el('span', { text: tr('t.to.3a59c4', ' to ', ' 〜 ').trim() }), ymax)),
        el('div', { class: 'plot-range' }, el('span', { text: tr('t.grid.e4e845', 'Grid:', '細かさ：') }), res, go)),
      tryRow, backRow, wrap, Q3.sl.box, angleRow, levelRow, secRow, modelExtra, seeRow, realRow, legend, Q3.cards.note, msg, el('div', { class: 'tools' }, Q3.partialEl, buildVolume3d(), buildMeasure3d()), Q3.cards,
      el('div', { class: 'form-hint', text: tr('t.drag-to-rotate-pinch-to-zoom.04234f', 'Drag to rotate, pinch to zoom, tap to show the coordinates. The range of z is chosen automatically (extremely large values are not drawn).', 'ドラッグで回転、2本指で拡大・縮小、タップで座標を表示します。z の範囲は自動で決まります（極端に大きな値の部分は描きません）。') }));
  }
  // the z range: all values, or without the extreme ones when a few values are huge (poles)
  function zRange3d(vals) {
    if (!vals.length) return [-1, 1];
    vals.sort((a, b) => a - b);
    let lo = vals[0], hi = vals[vals.length - 1];
    if (vals.length >= 50) {
      const plo = vals[Math.floor(vals.length * 0.01)], phi = vals[Math.ceil(vals.length * 0.99) - 1];
      if (phi > plo && hi - lo > 3 * (phi - plo)) { const m = (phi - plo) * 0.15; lo = Math.max(lo, plo - m); hi = Math.min(hi, phi + m); }
    }
    if (!(hi - lo > Math.max(Math.abs(lo), Math.abs(hi)) * 1e-9)) { const d = Math.abs(lo) * 0.5 || 1; lo -= d; hi += d; }
    return [lo, hi];
  }
  // The 3D graph of surfaces and points from elsewhere (a matrix: planes of a linear system, rows as
  // points). opts: points [{x, y, z, label}], range [x0, x1, y0, y1]. 3D graphs are a QCalc Pro feature.
  function openPlot3dWith(exprs, opts) {
    if (!open3dOk(tr('t.3d-graphs-are-a-qcalc-pro.ee2039', '3D graphs are a QCalc Pro feature', '3D グラフは QCalc Pro の機能です'))) return;
    opts = opts || {};
    endModel3d(false); // (D6)
    if (Q3.cards) Q3.cards.clear(); // (another graph than a sample, 1.8.2)
    const list = exprs.filter(Boolean).slice(0, 4);
    store.persist('qalc.plot3d.exprs', toDisplay(list.join('\n')));
    if (opts.range) ['xmin', 'xmax', 'ymin', 'ymax'].forEach((k, i) => store.persist('qalc.plot3d.' + k, toDisplay(String(opts.range[i]))));
    store.persist('qalc.plot.mode', '3d');
    store.persist('qalc.plot3d.ok', true);
    Q3.points = opts.points || null;
    Q3.equalOnce = !!opts.equal;
    // ((1.16.2, B1, B2) the 1:1 and the edges kept with the formulas, for the page opened again)
    if (opts.equal) keepEqual3d(toDisplay(list.join('\n')));
    Q3.growNext = opts.grow || null;
    // (the edges of a solid of revolution, from its shape: specRims, 1.12.0 BG09)
    Q3.rimSpec = opts.rims ? Object.assign({ exprs: list.join('\n') }, opts.rims) : null;
    if (Q3.rimSpec) keepRims3d(Q3.rimSpec, false);
    Q3.revInfo = opts.grow || null; // (the angle row of B2)
    if (Q3.angleRow) Q3.angleRow.hidden = !Q3.revInfo;
    // (a solid made in the 2D graph, BG20: its volume large above the graph, and "← Back to 2D")
    Q3.from2d = opts.back || null;
    // (1.15.0: its formulas are noted when they are read; other formulas drawn later end it)
    Q3.revExprs = null; Q3.revPending = !!(opts.grow || opts.back);
    showBack3d();
    // (1.12.0, BG21: the values of a solid made elsewhere for "Volume and surface", which opens closed)
    Q3.solid = opts.solid ? Object.assign({ fresh: true }, opts.solid) : null;
    if (opts.solid) closeVolumeBox();
    Q3.pending = null;
    // (1.11.0: a finer grid when asked for, as for a solid of revolution with its round rims)
    if (opts.res && (Number(store.get('qalc.plot3d.res', '41')) || 41) < opts.res) store.persist('qalc.plot3d.res', String(opts.res));
    if (opts.res && Q3.resEl && Number(Q3.resEl.value) < opts.res) Q3.resEl.value = String(opts.res);
    const built = !!panels.plot;
    openPlot();
    showBack3d();
    if (built && Q3.ta) {
      Q3.ta.value = toDisplay(list.join('\n'));
      if (opts.range) Q3.inputs.forEach((e, i) => { e.value = toDisplay(String(opts.range[i])); });
      P.setMode('3d');
      Q3.keep = true;
      Q3.go.click();
      // ((2.0.0, found by the full suite f200d, RW05) the panel scrolled down to "View in 3D" (below the rows of measuring since 2.0):
      // the 3D graph begins above what is seen, and the solid grew there out of sight: its top (with the row "← Back") brought into view
      requestAnimationFrame(() => {
        const t = Q3.backRow && !Q3.backRow.hidden ? Q3.backRow : Q3.canvas, b = panels.plot && panels.plot.body;
        if (t && b && t.getBoundingClientRect().top < b.getBoundingClientRect().top) t.scrollIntoView({ block: 'start' });
      });
    }
  }
  // the end of a solid of revolution made in 2D, when other formulas are drawn (1.15.0)
  function endRev3d() {
    Q3.revInfo = null; Q3.grow = null; Q3.growNext = null; Q3.rimSpec = null; Q3.from2d = null; Q3.revExprs = null; Q3.revPending = false;
    showBack3d();
    if (Q3.angleRow) Q3.angleRow.hidden = true;
    if (Q3.canvas) delete Q3.canvas.dataset.grow;
  }
  // the row above the 3D graph for a solid made in the 2D graph (BG20)
  // (D6: a solid of "Shapes": its values as the tool shows them, a line each, and "← Back to the shape")
  function showBack3d() {
    if (!Q3.backRow) return;
    const F = Q3.from2d;
    Q3.backRow.hidden = !F;
    if (Q3.backBtn) Q3.backBtn.textContent = F && F.back ? F.back : tr('t.back-to-2d.235aa5', '← Back to 2D', '← 2D に戻る');
    Q3.backVol.textContent = '';
    if (F && F.lines) { for (const t of F.lines()) if (t) Q3.backVol.append(el('div', { text: t })); }
    else Q3.backVol.textContent = F && F.vol ? tr('t.volume.fa15ea', 'Volume ', '体積 ') + F.vol : '';
  }
  // ---- a solid or a tank of "Shapes" in the 3D graph (1.12.0, D6; QCalc Pro)
  // link, from the shapes tool: model (shapeModel), title (the name of the shape), lines() (the values shown
  // large above the graph, as the tool shows them: the volume and the surface area, or the amount of liquid
  // and the capacity), rows() (the rows of the tool, for "Volume and surface", as with BG21), levelText()
  // (a tank: the amount and how full at the level, the same numbers as in lines()), setLevel(h, final) (a tank:
  // the height of the liquid into the tool). "← Back to the shape" closes the graph: the tool is under it,
  // with the same shape and sizes.
  function openSolid3d(link) {
    if (!link.gated && !open3dOk(tr('t.turning-the-solid-in-3d-is-a.af3c16', 'Turning the solid in 3D is a QCalc Pro feature', '3D で回して見るのは QCalc Pro の機能です'))) return;
    const Md = link.model;
    Md.levelText = link.levelText;
    if (Md.tank) { Md.tank.hShow = Md.tank.h; Md.scale = link.scale || null; }
    if (Q3.cards) Q3.cards.clear();
    Q3.model = Md; Q3.link = link; Q3.fill = null;
    Q3.points = null; Q3.pending = null; Q3.rimSpec = null; Q3.grow = null;
    Q3.equalOnce = true;
    Q3.revInfo = Md.grow === 'rev' ? 'mesh' : null;
    if (Q3.angleRow) Q3.angleRow.hidden = !Q3.revInfo;
    showAngle3d(360);
    // (1.13.0: a solid from a profile has its own title and button, link.valuesTitle, link.hint and link.back)
    Q3.from2d = { lines: link.lines, back: link.back || tr('t.back-to-the-shape.f55cc8', '← Back to the shape', '← 図形に戻る'), onBack: link.onBack || (() => closePanel()) }; // ((1.18.1) a solid of a line: back to 2D)
    // (the values of the tool for "Volume and surface", which opens closed; they stay while no other
    // formulas are drawn, BG21)
    Q3.solid = { fresh: false, exprs: (Q3.exprs || []).join('\n'), src: link.src || link, model: true, // ((1.18.2) src: the solid of a line, R, whose surface areas come after the 3D view opens (solidRefresh))
      title: link.valuesTitle || tr('t.values-from-shapes.7c3207', 'Values from "Shapes": ', '「図形」の値：') + link.title,
      hint: link.hint || tr('t.the-values-found-in-shapes.e4a132', 'The values found in "Shapes". Other formulas drawn here are measured as an ordinary 3D graph.', '「図形」で出した値です。ここで別の式を描くと、ふつうの 3D グラフとして測ります。'),
      values: link.rows };
    closeVolumeBox();
    resetView3d();
    clearMark3d();
    Q3.data = null;
    store.persist('qalc.plot.mode', '3d');
    const built = !!panels.plot;
    Q3.opening3d = true;
    try { openPlot(); } finally { Q3.opening3d = false; }
    showBack3d(); showModel3d();
    if (built && P.setMode) P.setMode('3d');
    requestAnimationFrame(() => { if (Q3.model === Md) compute3d(); });
  }
  // the parts of the 3D view that belong to formulas (the form, the samples, partial derivatives) hidden while
  // a model is shown, and the row of the level for a tank
  function showModel3d() {
    const Md = Q3.model;
    if (Q3.form) Q3.form.hidden = !!Md;
    if (Q3.cards) Q3.cards.hidden = !!Md;
    if (Q3.partialEl) Q3.partialEl.hidden = !!Md;
    if (Q3.levelRow) Q3.levelRow.hidden = !(Md && Md.tank);
    if (Q3.modelExtra) {
      const x = Md && Md.extra ? Md.extra() : null;
      if (Q3.modelExtra.firstChild !== x) { Q3.modelExtra.textContent = ''; if (x) Q3.modelExtra.append(x); }
      Q3.modelExtra.hidden = !x;
    }
    syncLevelRow();
    syncSecRow();
    syncSeeRow();
    syncRealRow();
  }
  // ---- ((2.1.0, feature/filament-viewer, D-026, D-027; PoC-6) the realistic view: a model with a mesh (not a tank), in a build that has
  // the viewer (QalcNative.realOpen; the tests stand in with window.QalcRealDev)
  function realHost() { const N = window.QalcNative; return N && N.realOpen ? N : window.QalcDev && window.QalcRealDev ? window.QalcRealDev : null; }
  function syncRealRow() {
    if (!Q3.realRow) return;
    const Md = Q3.model;
    Q3.realRow.hidden = !(Md && Md.mesh && !Md.tank && realHost());
  }
  // ((R3, 2.2.0) loaded once for all who ask, again after a failure: QalcCore.async.once, core/src/async.ts)
  const realLoading = QalcCore.async.once(() => new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = 'realview.js'; sc.onload = () => (window.QREAL ? res(window.QREAL) : rej(new Error('realview.js'))); sc.onerror = () => { sc.remove(); rej(new Error('realview.js')); }; document.head.append(sc); }));
  function loadReal() {
    if (window.QREAL) return Promise.resolve(window.QREAL);
    return realLoading();
  }
  // (a file of the CAD tool: its whole mesh, not the one made smaller for the screen, so that the sizes are the file's; coloured as
  // the 3D view colours it. Another model: the mesh the 3D view draws)
  async function realMesh(Md) {
    if (Md.doc && window.QCAD && window.QCAD.fullMesh) {
      const F = await window.QCAD.fullMesh();
      if (F) {
        const rgb = Md.colors && Md.colors.solid, V = F.v;
        if (rgb) for (let o = 0; o < V.length; o += 11) { V[o + 6] = rgb[0]; V[o + 7] = rgb[1]; V[o + 8] = rgb[2]; }
        return F;
      }
    }
    return Md.mesh(1);
  }
  // the texts of the viewer (its English ones are in RealViewActivity)
  function realTexts() {
    return { close: tr('t.close.bbfa77', 'Close', '閉じる'), hint: tr('t.one-finger-turns-it-two.720aa4', 'One finger turns it, two fingers zoom, a double tap shows it whole', '1 本指で回す、2 本指で拡大・縮小、2 回タップで全体'),
      tech_more: tr('t.drawn-with-filament-the-full.703ec1', 'Drawn with Filament ({0}). The full list: Settings › Technologies in use', 'Filament（{0}）で描いています。一覧は「設定」›「使っている技術」にあります'),
      failed: tr('t.could-not-open-the-realistic.3cc0d9', 'Could not open the realistic view', 'リアル表示を開けませんでした') };
  }
  function openReal() {
    const Md = Q3.model;
    if (!Md || !Md.mesh) return;
    const doc = Md.doc, title = (doc && (doc.name || doc.format)) || (Q3.link && Q3.link.title) || '';
    const fail = () => { Q3.realOut.hidden = false; Q3.realOut.textContent = tr('t.could-not-open-the-realistic.3cc0d9', 'Could not open the realistic view', 'リアル表示を開けませんでした'); };
    Q3.realOut.hidden = false; Q3.realOut.textContent = tr('t.opening.b1b853', 'Opening…', '開いています…');
    Promise.all([loadReal(), realMesh(Md)]).then(([Q, M]) => {
      const info = { title, unit: doc ? doc.base || doc.unit || '' : '', simplified: !!(M && M.simplified), vulkan: S.real_vulkan !== false, fps: S.real_fps === true, dec: NF.dec, t: realTexts() };
      if (!Q.open(M, info, realHost())) fail();
    }).catch((e) => { try { console.error('realview.js', e); } catch (e2) { } fail(); });
  }
  // what drew the realistic view the last time in this session, for "Technologies in use": { backend: 'vulkan' or 'opengl', vulkanWhy }
  let realLast = null;
  // what the viewer gave back: nothing to say after a look (the line hidden), unless Vulkan could not start, the sizes drawn are not
  // those sent (Filament's box against the box sent), it could not open, or the setting asks for the frames per second
  function realArrived(ev) {
    if (ev.backend === 'vulkan' || ev.backend === 'opengl') realLast = { backend: ev.backend, vulkanWhy: String(ev.vulkanWhy || '') };
    loadReal().then((Q) => { // await-ok: the 3D view's own box, written when its script has come
      const r = Q.result(ev), out = Q3.realOut;
      if (!out) return;
      if (ev.error) { out.hidden = false; out.textContent = tr('t.could-not-open-the-realistic.3cc0d9', 'Could not open the realistic view', 'リアル表示を開けませんでした'); return; }
      const say = [];
      if (ev.vulkanWhy === 'failed') say.push(tr('t.vulkan-could-not-be-started.2ac1ba', 'Vulkan could not be started, so it was drawn with OpenGL ES', 'Vulkan を始められなかったので、OpenGL ES で描きました'));
      if (r.same === false) say.push(trf('t.the-sizes-drawn-differ-from.6284b8', 'The sizes drawn differ from the model by {0}', '描いた大きさがモデルと {0} 違います', String(r.maxDiff)));
      if (!ev.cancelled && S.real_fps === true) {
        const ms = Number(ev.openMs), fps = Number(ev.fps);
        say.push('Filament · ' + (ev.backend === 'vulkan' ? 'Vulkan' : 'OpenGL ES') + ' · ' + trf('t.opened-in-ms.09fdf4', 'opened in {0} ms', '開くまで {0} ms', ms >= 0 ? String(Math.round(ms)) : '—') +
          (fps >= 0 ? ' · ' + Math.round(fps) + ' fps' : '') + (r.same === true ? ' · ' + tr('t.sizes-the-same.35592b', 'sizes the same', '大きさ 一致') : ''));
      }
      out.textContent = say.join(tr('t.x.94c67d', '. ', '。'));
      out.hidden = !say.length;
    }).catch(() => { /* (no script) */ });
  }
  // the row of the cut (a model of the CAD tool): its state from the model, and the numbers when they come (Md.cut.onChange)
  function syncSecRow() {
    if (!Q3.secRow) return;
    const C = Q3.model && Q3.model.cut;
    Q3.secRow.hidden = !C;
    if (!C) return;
    C.onChange = () => { if (Q3.model && Q3.model.cut === C) syncSecRow(); };
    Q3.secBtn.setAttribute('aria-pressed', String(C.on)); Q3.secBtn.classList.toggle('on', C.on);
    for (const b of Q3.secAxes.querySelectorAll('.cut-ax')) { const on = C.on && Number(b.dataset.ax) === C.axis; b.classList.toggle('on', on); b.setAttribute('aria-checked', String(on)); } // num-ok: index
    Q3.secRange.value = String(Math.round(C.f * 1000));
    const lab = C.label();
    Q3.secRange.setAttribute('aria-valuetext', lab);
    Q3.secVal.textContent = C.on ? lab : '';
    Q3.secOut.textContent = C.text();
    Q3.secOut.hidden = !C.on;
    Q3.secFlip.hidden = !C.on;
  }
  // the row of see-through and the box (feature/3d-view): shown in every 3D view (since 11-22 20:40); the see-through
  // button cannot be pressed without WebGL 2 (or with the test switch "3D with WebGL" off), with a note, and the slider
  // is not shown; with WebGL 2 the slider can always be moved (moved while the see-through is off, it turns it on); with
  // the see-through on, a chip for each thing drawn chooses whether it is see-through. "See-through" and "Box and axes"
  // are drawn as switches (a track and a knob before the words, style.css), on or off at a glance in every language
  function syncSeeRow() {
    if (!Q3.seeRow) return;
    const Md = Q3.model, shown = !!(Q3.data || Md);
    Q3.seeRow.hidden = !shown;
    if (!shown) return;
    const ok = gl3dWanted() && gl3dReady(), on = ok && Q3.see.on, pc = Math.round(Q3.see.a * 100);
    Q3.seeBtn.disabled = !ok; Q3.seeBtn.setAttribute('aria-pressed', String(on)); Q3.seeBtn.classList.toggle('on', on);
    if (ok) Q3.seeBtn.removeAttribute('aria-describedby'); else Q3.seeBtn.setAttribute('aria-describedby', 'see-note');
    Q3.seeNote.hidden = ok;
    Q3.seeRange.disabled = !ok; Q3.seeRange.hidden = !ok; Q3.seeRange.value = String(pc);
    Q3.seeVal.hidden = !ok; Q3.seeVal.textContent = pc + QC.PCT; Q3.seeLbl.hidden = !ok; Q3.seeOp.hidden = !ok;
    const box = Q3.see.box !== false;
    Q3.boxBtn.setAttribute('aria-pressed', String(box)); Q3.boxBtn.classList.toggle('on', box);
    // the chips (only when there are two things or more to choose from)
    const G = gl3dGroups(Q3.data, Md), ch = Q3.seeChips;
    ch.textContent = '';
    ch.hidden = !on || G.list.length < 2;
    if (ch.hidden) return;
    // (1.16.2, the owner's note of 11-24 18:15, (ウ)) the chips are the choice of what is see-through: said before them, and a
    // chosen one has ✓ (a phone kept both of a torus's halves taken out, and "See-through" seemed not to work)
    ch.append(el('span', { class: 'see-chips-lbl', text: tr('t.what-is-see-through.32d762', 'Make transparent:', '透明にするもの：'), 'aria-hidden': 'true' }));
    const selOf = (it) => (it.k === 9 ? G.groups[9].see > 0 : G.groups[it.k].see > 0);
    // (1.16.2, A4) a tank whose container is taken out is drawn opaque, and nothing inside it is seen: its liquid cannot be
    // chosen then, and a line says why
    const shut = !!(Md && Md.tank && G.list.some((x) => x.key === 'glass') && !(G.groups[9].see > 0));
    for (const it of G.list) {
      const sel = selOf(it), locked = shut && it.key === 'liquid';
      const b = tapButton({ class: 'chip see-chip' + (sel ? ' on' : ''), 'aria-pressed': String(sel), 'data-key': it.key }, () => {
        if (locked) return;
        Q3.see.off = Q3.see.off || {};
        Q3.see.off[it.key] = sel;
        // ((イ) the last chosen one taken out: the see-through goes off, and next time it is on everything is see-through
        // again, so that it is never on with nothing see-through)
        if (sel && !G.list.some((x) => x !== it && selOf(x))) {
          Q3.see.on = false;
          for (const x of G.list) delete Q3.see.off[x.key];
        }
        Q3.saveSee(); syncSeeRow(); draw3d();
      });
      if (sel) b.append(el('span', { class: 'see-ck', text: '✓', 'aria-hidden': 'true' }));
      if (it.color) b.append(el('span', { class: 'see-sw', style: 'background:' + it.color, 'aria-hidden': 'true' }));
      b.append(el('span', { text: it.label }));
      if (locked) { b.disabled = true; b.setAttribute('aria-describedby', 'see-shut'); }
      ch.append(b);
    }
    if (shut) ch.append(el('span', { class: 'see-shut', id: 'see-shut', text: tr('t.seen-when-the-container-is.dc9b23', 'Seen when the container is transparent', '容器を透明にすると見えます') }));
  }
  // (1.16.2, (ア)) the see-through turned on, or found on, with nothing of what is drawn see-through (every chip taken out
  // earlier, kept for each formula): their keys out of the list of what is taken out, so that all of it is see-through (a tank:
  // as by default, the container see-through and the liquid not). Says whether it changed anything.
  function seeSomething() {
    const S = Q3.see;
    if (!S || !S.on || !S.off) return false;
    const L = gl3dGroups(Q3.data, Q3.model, true).list;
    if (!L.length) return false;
    const any = L.some((it) => (S.off[it.key] === undefined ? it.key !== 'liquid' : !S.off[it.key]));
    if (any) return false;
    for (const it of L) delete S.off[it.key];
    return true;
  }
  // a size written on a model ({ sym, val, unit } → "r = 15 cm"; D7: the digits of the 3D picture)
  const labText = (o) => (!o ? '' : typeof o === 'string' ? o : o.sym + ' = ' + digPic(o.val, 'dim') + (o.unit ? ' ' + o.unit : ''));
  // the slider of the level (for the keyboard and a screen reader): steps of about a hundredth of the tank's
  // height, rounded (the same rounding as a drag)
  function levelStep(T) { return Math.pow(10, Math.floor(Math.log10(T.top)) - 2); }
  function syncLevelRow() {
    const Md = Q3.model, T = Md && Md.tank, r = Q3.levelRange;
    if (!T || !r) return;
    const st = levelStep(T);
    r.max = String(Math.round(T.top / st)); r.value = String(Math.round(T.h / st));
    const lh = labText(Md.lab.h) || 'h = ' + digPic(T.h, 'dim'), txt = lh + (Md.levelText ? tr('t.x.d3bc9a', ', ', '、') + Md.levelText() : '');
    r.setAttribute('aria-valuetext', txt);
    Q3.levelVal.textContent = lh;
  }
  // the level of the liquid moved here (a drag, the slider): drawn at once, and into the tool (final: when
  // the finger is lifted, or the slider let go)
  function setLevel3d(h, final) {
    const Md = Q3.model, T = Md && Md.tank;
    if (!T) return;
    const st = levelStep(T);
    h = Math.max(0, Math.min(T.top, Math.round(h / st) * st));
    if (h > T.top) h = T.top;
    const was = T.h;
    T.h = T.hShow = +h.toPrecision(12); Q3.fill = null;
    if (Q3.link && Q3.link.setLevel && (was !== T.h || final)) Q3.link.setLevel(T.h, final);
    syncLevelRow();
    if (Q3.canvas) Q3.canvas.dataset.level = String(T.h);
    requestDraw3d();
  }
  // the tool's values changed (the level, after the engine): the values above the graph, in "Volume and
  // surface", and the amount at the level
  function modelValuesChanged(link) {
    if (!Q3.model || Q3.link !== link) return;
    showBack3d(); solidRefresh(link); syncLevelRow(); requestDraw3d();
  }
  // the liquid rises to its level when the tank is first shown (not with "reduce motion")
  function startFill(Md) {
    const T = Md.tank;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { T.hShow = T.h; if (Q3.canvas) Q3.canvas.dataset.fill = 'still'; return; }
    const F = Q3.fill = { t0: 0 };
    T.hShow = 0;
    const step = (now) => {
      if (Q3.fill !== F || Q3.model !== Md) return;
      if (!F.t0) F.t0 = now;
      const f = Math.min(1, (now - F.t0) / 1400), e = 1 - Math.pow(1 - f, 3);
      T.hShow = T.h * e;
      if (Q3.canvas) Q3.canvas.dataset.fill = String(Math.round(f * 100));
      if (f >= 1) { Q3.fill = null; T.hShow = T.h; }
      draw3d();
      if (Q3.fill === F) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  // the end of a model in the 3D graph (other formulas are drawn, or the graph is closed); redraw: draw the
  // formulas of the form again at once
  function endModel3d(redraw) {
    if (!Q3.model) return false;
    Q3.model = null; Q3.link = null; Q3.levelHit = null; Q3.fill = null;
    if (Q3.solid && Q3.solid.model) Q3.solid = null;
    Q3.from2d = null; Q3.revInfo = null; Q3.grow = null; Q3.equalOnce = false;
    if (Q3.angleRow) Q3.angleRow.hidden = true;
    Q3.data = null;
    if (Q3.canvas) { delete Q3.canvas.dataset.model; delete Q3.canvas.dataset.level; delete Q3.canvas.dataset.fill; }
    closeVolumeBox();
    showBack3d(); showModel3d();
    if (redraw && Q3.read) { Q3.read(); compute3d(); }
    return true;
  }
  // is the point (clientX, clientY) near the level of the liquid (its box with the amount, its outline on the
  // screen, or inside it)? Only a drag that starts there moves the level; the others turn the graph.
  function nearLevel3d(cx, cy) {
    const H = Q3.levelHit, c = Q3.canvas;
    if (!H || !c || !Q3.model || !Q3.model.tank) return false;
    const r = c.getBoundingClientRect(), z = QC.ui.drawn(c), x = (cx - r.left) / z, y = (cy - r.top) / z, b = H.box; // num-ok: draw
    if (b && x >= b.x - 10 && x <= b.x + b.w + 10 && y >= b.y - 10 && y <= b.y + b.h + 10) return true;
    const R = H.ring;
    if (R.length < 3) return Math.abs(y - H.wallY) < 16;
    let inside = false, best = Infinity;
    for (let i = 0, j = R.length - 1; i < R.length; j = i++) {
      const [xi, yi] = R[i], [xj, yj] = R[j];
      if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
      const dx = xj - xi, dy = yj - yi, L2 = dx * dx + dy * dy, t = L2 ? Math.max(0, Math.min(1, ((x - xi) * dx + (y - yi) * dy) / L2)) : 0;
      best = Math.min(best, Math.hypot(xi + t * dx - x, yi + t * dy - y));
    }
    return inside || best < 18;
  }
  // ---- the digits of the tools for shapes, tanks, solids and the graph (1.12.0, D7; one setting with the digits
  // of each screen since feature/screen-digits)
  // One setting (S.digits) for the shapes tool (with the tanks), "Solid from a profile", the graph (its area,
  // length, 3D values and "Make a solid") and the numbers in the 3D picture. It is opened from ⋯ "Digits shown…"
  // of each of them and from the list in the settings (digitsSheet), as the digits of the other tools are:
  // recommended (each place its own: 6 significant digits after "≈" for the shapes, the tanks and the profiles,
  // 8 for the area, the length, "Make a solid" and the 3D values of the graph, % with one decimal), or a number
  // of decimal places or of significant digits, the same for every result or for each kind of quantity (volume,
  // area, length, weight, %), and on its own for the numbers in the 3D picture (recommended: 3 significant
  // digits, % with one decimal). The exact part of a result (11250π) stays as the engine gives it. Rounding half
  // up, down or up; trailing zeros kept or not (when digits are chosen); tables saved as CSV with all the digits
  // or as shown. The numbers the page works out itself (doubles) have 12 digits at most (15 in 1.12.0: a saved
  // 13 to 15 counts as 12 for them); the engine's answers as many as are chosen (numeric integration: 20).
  const DIG_KINDS = () => [['vol', tr('t.volume-liquid.b573ed', 'Volume, liquid', '体積・液量')], ['area', tr('t.area.2745de', 'Area', '面積')], ['len', tr('t.length-height.0d825c', 'Length, height', '長さ・高さ')], ['mass', tr('t.weight.69c0b8', 'Weight', '重さ')], ['pct', '%']];
  const DIG_MAX = 12;
  const DIG_DEF = () => ({ mode: 'auto', n: 2, per: false, kinds: {}, pic: { mode: 'auto', n: 3 }, round: 'half', zeros: true, csv: 'full' });
  // the most digits that can be chosen for the answers of the engine: the precision it can work with − 4
  const digEngineMax = () => Math.max(DIG_MAX, maxPrecision() - 4);
  // ((2.1.0, fix/backup-digits, B-10 R6-13) src: another value to read so (a file's), in place of the setting
  function digits(src) {
    const d = src === undefined ? S.digits : src, D = DIG_DEF();
    if (!d || typeof d !== 'object') return D;
    const ok = (m) => m === 'auto' || m === 'dec' || m === 'sig', num = (n, sig) => (Number.isInteger(n) && n >= (sig ? 1 : 0) && n <= MAX_PRECISION ? n : null);
    const one = (o, def) => { o = o && typeof o === 'object' ? o : {}; const m = ok(o.mode) ? o.mode : def.mode; const n = num(o.n, m === 'sig'); return { mode: m, n: n === null ? (m === 'sig' ? Math.max(1, def.n) : def.n) : n }; };
    const top = one(d, D), kinds = {};
    for (const [k] of DIG_KINDS()) if (d.kinds && d.kinds[k]) kinds[k] = one(d.kinds[k], { mode: 'auto', n: 2 });
    return Object.assign(D, top, { per: !!d.per, kinds, pic: one(d.pic, D.pic), round: ['half', 'down', 'up'].indexOf(d.round) >= 0 ? d.round : 'half', zeros: d.zeros !== false, csv: d.csv === 'shown' ? 'shown' : 'full' });
  }
  // true when anything of the shared digits is not as at first
  const digitsGroupChanged = () => { const d = digits(); return d.mode !== 'auto' || d.per || d.pic.mode !== 'auto' || d.round !== 'half' || !d.zeros || d.csv !== 'full'; };
  // the rule for a number in the 3D picture: what 'amount' (at the level), 'pct', 'scale' (the marks of the
  // scale) or 'dim' (the sizes written on the solid); recommended: up to 3 significant digits (the amount with
  // trailing zeros as set, 9.60; the marks and the sizes without them, 15 cm), % with one decimal
  function digSpecPic(what) {
    const p = digits().pic;
    if (p.mode === 'dec' || p.mode === 'sig') return { mode: p.mode, n: Math.min(p.n, DIG_MAX) };
    return what === 'pct' ? { mode: 'dec', n: 1 } : { mode: 'sig', n: 3, trim: what !== 'amount' };
  }
  // x rounded by a rule as plain digits ("35342.92", "-0.050"): from its 15 significant digits, as a whole
  // number q times 10^sc, so that no binary fraction moves the rounding (2.675 to 2 places is 2.68)
  function digRound(x, spec) {
    if (!isFinite(x)) return String(x);
    const d = digits(), how = d.round, zeros = d.zeros && !spec.trim;
    const m = /^(\d)(?:\.(\d+))?e([+-]\d+)$/.exec(Math.abs(x).toExponential(14));
    let q = BigInt(m[1] + (m[2] || '')), sc = Number(m[3]) - (m[2] || '').length;
    while (q > 0n && q % 10n === 0n) { q /= 10n; sc++; }
    if (q === 0n) sc = 0;
    const len = (v) => (v === 0n ? 1 : v.toString().length);
    // (dropping the last digits: rounded half up, down or up, away from zero)
    const cut = (drop) => {
      if (drop <= 0) return;
      const p = 10n ** BigInt(drop), r = q % p;
      q /= p; sc += drop;
      if ((how === 'half' && r * 2n >= p) || (how === 'up' && r > 0n)) q += 1n;
    };
    if (spec.mode === 'dec') {
      cut(-spec.n - sc);
      if (zeros && sc > -spec.n) { q *= 10n ** BigInt(sc + spec.n); sc = -spec.n; }
    } else {
      cut(len(q) - spec.n);
      if (len(q) > spec.n && q % 10n === 0n) { q /= 10n; sc++; }
      if (zeros && len(q) < spec.n) { const k = spec.n - len(q); q *= 10n ** BigInt(k); sc -= k; }
    }
    let s = q.toString();
    if (sc >= 0) s += '0'.repeat(q === 0n ? 0 : sc);
    else { const f = -sc; s = s.padStart(f + 1, '0'); s = s.slice(0, s.length - f) + '.' + s.slice(s.length - f); }
    if (!zeros && s.indexOf('.') >= 0) s = QalcCore.numbers.cutZeros(s).replace(/\.$/, '');
    return (x < 0 && /[1-9]/.test(s) ? '-' : '') + s;
  }
  // the text of a rounded number: the decimal sign of the number format, groups of three digits when asked
  function digText(x, spec, group) {
    let s = digRound(x, spec);
    const neg = s[0] === '-';
    if (neg) s = s.slice(1);
    let [i, f] = s.split('.');
    if (group) i = i.replace(GROUP3, NF.group);
    return (neg ? '−' : '') + i + (f !== undefined ? NF.dec + f : '');
  }
  // a number in the 3D picture
  const digPic = (x, what) => digText(x, digSpecPic(what), true);
  // the kind of a row of the shapes tool (its power of the length, or a %)
  const geoKind = (def) => (def[5] === '%' || def[0] === tr('t.full.10b28a', 'Full', '満杯に対して') ? 'pct' : def[3] === 3 ? 'vol' : def[3] === 2 ? 'area' : 'len');
  // a number of a table saved as CSV: all its digits (15 significant, the decimal sign of the file), or as shown
  const csvNum = (x) => (isFinite(x) ? String(+x.toPrecision(15)).replace('.', commaMode ? ',' : '.') : '');
  // what to work out again when the shared digits change: the tools that are open (their run), the graph's
  // values, the 3D picture, and the list in the settings
  const digRuns = new Set(); // cache-ok: state (the runs of digits)
  function digitsChanged() {
    saveSettings();
    for (const c of digUIs) c.sync();
    for (const f of digRuns) { try { f(); } catch (e) { /* a tool closed meanwhile */ } }
    try { if (digitsRefresh.graph) digitsRefresh.graph(); } catch (e) { /* the graph not open */ }
    if (Q3.model) { syncLevelRow(); requestDraw3d(); }
    try { if (panels.settings && panels.settings.digitsList) panels.settings.digitsList(); } catch (e) { /* no settings yet */ }
  }
  // The rows of the shared digits under "More ▾" of their sheet: each kind of quantity on its own, the 3D
  // picture, the rounding and the tables saved as CSV (the digits themselves and the trailing zeros are at
  // the top of the sheet, as for every tool). { body, sync }
  const digUIs = new Set(); // cache-ok: state (the runs of digits)
  function digitsGroupRows() {
    const set = (f) => { const d = digits(); f(d); S.digits = d; digitsChanged(); };
    // a number of digits typed: only digits (no minus sign), at most max (at least 1 for significant digits)
    const numIn = (label, get, put, sigOf, maxOf, warn) => {
      const i = el('input', { class: 'dig-n', 'data-bk': 'count', inputmode: 'numeric', maxlength: String(String(maxOf()).length), 'aria-label': label, autocomplete: 'off' });
      i.addEventListener('input', () => {
        const max = maxOf();
        let t = i.value.replace(/[^0-9]/g, '');
        if (t.length > String(max).length) t = t.slice(0, String(max).length);
        let n = t === '' ? null : Number(t), clipped = false;
        if (n !== null && n > max) { n = max; clipped = true; }
        if (n !== null && n < 1 && sigOf()) { n = 1; clipped = true; }
        if (n !== null) t = String(n);
        if (i.value !== t) i.value = t;
        warn.hidden = !clipped;
        if (n !== null) set((d) => put(d, n));
      });
      i.addEventListener('blur', () => { i.value = String(get(digits())); });
      const w = el('span', { class: 'dig-nw' }, i, el('span', { class: 'dig-unit', text: tr('t.digits.1cc8d4', 'digits', '桁') }));
      w.input = i;
      return w;
    };
    const kindWarn = el('div', { class: 'form-hint dig-warn', role: 'status', hidden: true });
    const picWarn = el('div', { class: 'form-hint dig-warn', role: 'status', hidden: true, text: trf('t.from-0-to-digits-1-to.ecca32', 'From 0 to {0} digits (1 to {0} significant digits).', '0〜{0} 桁です（有効数字は 1〜{0} 桁）。', DIG_MAX) });
    // how: recommended, decimal places or significant digits
    const modeSeg = (get, put) => {
      const s = el('span', { class: 'seg mini', role: 'group' });
      const items = [['auto', tr('t.recommended.9ef937', 'Recommended', 'おすすめ')], ['dec', tr('t.decimal-places.ecba46', 'Decimal places', '小数点以下の桁数')], ['sig', tr('t.significant-digits.f8900b', 'Significant digits', '有効数字の桁数')]];
      const bs = items.map(([m, t]) => { const b = tapButton({ text: t }, () => set((d) => put(d, m))); b.dataset.m = m; return b; });
      s.append(...bs);
      s.sync = () => { const m = get(digits()); for (const b of bs) { b.classList.toggle('on', b.dataset.m === m); b.setAttribute('aria-pressed', String(b.dataset.m === m)); } };
      return s;
    };
    const rowOf = (label, ...kids) => el('div', { class: 'dig-row' }, el('span', { class: 'dig-lbl', text: label }), ...kids);
    // each kind of quantity on its own
    const perBox = el('input', { type: 'checkbox' });
    perBox.addEventListener('change', () => set((d) => { d.per = perBox.checked; if (d.per) for (const [k] of DIG_KINDS()) if (!d.kinds[k]) d.kinds[k] = { mode: d.mode, n: d.n }; }));
    const perList = el('div', { class: 'dig-kinds' });
    const kindRows = DIG_KINDS().map(([k, label]) => {
      const seg = modeSeg((d) => (d.kinds[k] || { mode: 'auto' }).mode, (d, m) => { const o = d.kinds[k] || { mode: 'auto', n: 2 }; o.mode = m; if (m === 'sig' && o.n < 1) o.n = 1; d.kinds[k] = o; });
      seg.setAttribute('aria-label', label);
      const n = numIn(label + tr('t.number-of-digits.fed6a4', ': number of digits', '：桁数'), (d) => (d.kinds[k] || { n: 2 }).n, (d, v) => { const o = d.kinds[k] || { mode: 'dec', n: 2 }; o.n = v; if (o.mode === 'auto') o.mode = 'dec'; d.kinds[k] = o; }, () => ((digits().kinds[k] || {}).mode === 'sig'), digEngineMax, kindWarn);
      perList.append(rowOf(label, seg, n));
      return { k, seg, n };
    });
    const same = tapButton({ class: 'btn', text: tr('t.the-same-for-all.9409e1', 'The same for all', 'すべて同じにする') }, () => set((d) => { d.per = false; }));
    perList.append(kindWarn, same);
    // the 3D picture
    const picSeg = modeSeg((d) => d.pic.mode, (d, m) => { d.pic.mode = m; if (m === 'sig' && d.pic.n < 1) d.pic.n = 1; });
    picSeg.setAttribute('aria-label', tr('t.numbers-in-the-3d-picture.3d1cd9', 'Numbers in the 3D picture', '3D の絵の中の数'));
    const picN = numIn(tr('t.numbers-in-the-3d-picture.26cc5a', 'Numbers in the 3D picture: number of digits', '3D の絵の中の数：桁数'), (d) => Math.min(d.pic.n, DIG_MAX), (d, n) => { d.pic.n = n; if (d.pic.mode === 'auto') d.pic.mode = 'sig'; }, () => digits().pic.mode === 'sig', () => DIG_MAX, picWarn);
    const picNote = el('div', { class: 'form-hint', text: trf('t.recommended-3-significant.4bc9d3', 'Recommended: 3 significant digits, % with 1 decimal place (the amount at the level, the scale, the sizes). Up to {0} digits.', 'おすすめ：有効数字 3 桁、% は小数点以下 1 桁（液面のそばの量、目盛り、寸法）。{0} 桁までです。', DIG_MAX) });
    const choice = (label, opts, get, put) => {
      const s = el('span', { class: 'seg mini', role: 'group', 'aria-label': label });
      const bs = opts.map(([v, t]) => { const b = tapButton({ text: t }, () => set((d) => put(d, v))); b.dataset.v = v; return b; });
      s.append(...bs);
      s.sync = () => { const v = String(get(digits())); for (const b of bs) { b.classList.toggle('on', b.dataset.v === v); b.setAttribute('aria-pressed', String(b.dataset.v === v)); } };
      return s;
    };
    const roundSeg = choice(tr('t.rounding.905cc3', 'Rounding', '丸め方'), [['half', tr('t.round-half-up.72a961', 'Round half up', '四捨五入')], ['down', tr('t.round-down.9acd53', 'Round down', '切り捨て')], ['up', tr('t.round-up.abfee3', 'Round up', '切り上げ')]], (d) => d.round, (d, v) => { d.round = v; });
    const csvSeg = choice(tr('t.tables-saved-as-csv.2b285f', 'Tables saved as CSV', 'CSV で保存する表'), [['full', tr('t.all-the-digits.dafaf4', 'All the digits', '全部の桁')], ['shown', tr('t.as-shown.54346c', 'As shown', '表示どおり')]], (d) => d.csv, (d, v) => { d.csv = v; });
    const body = el('div', { class: 'dig-body' },
      el('label', { class: 'dig-row dig-per' }, perBox, el('span', { text: tr('t.each-kind-of-quantity-on-its.89564e', 'Set for each kind of quantity', '量の種類ごとに決める') })), perList,
      rowOf(tr('t.in-the-3d-picture.516bd7', 'In the 3D picture', '3D の絵の中'), picSeg, picN), picWarn, picNote,
      rowOf(tr('t.rounding.905cc3', 'Rounding', '丸め方'), roundSeg), rowOf(tr('t.csv-files.d84c12', 'CSV files', 'CSV ファイル'), csvSeg));
    const ui = {
      body,
      sync() {
        const d = digits();
        perBox.checked = d.per; perList.hidden = !d.per;
        kindWarn.textContent = trf('t.from-0-to-digits-1-to.ecca32', 'From 0 to {0} digits (1 to {0} significant digits).', '0〜{0} 桁です（有効数字は 1〜{0} 桁）。', digEngineMax());
        for (const r of kindRows) { const o = d.kinds[r.k] || { mode: 'auto', n: d.n }; r.seg.sync(); if (document.activeElement !== r.n.input) r.n.input.value = String(o.n); r.n.hidden = o.mode === 'auto'; }
        picSeg.sync(); if (document.activeElement !== picN.input) picN.input.value = String(Math.min(d.pic.n, DIG_MAX)); picN.hidden = d.pic.mode === 'auto';
        roundSeg.sync(); csvSeg.sync();
      }
    };
    ui.sync();
    return ui;
  }
  // the box of the graph around points only (no surface)
  function points3dData() {
    const ps = Q3.points;
    const lo = (k) => Math.min(...ps.map((p) => p[k])), hi = (k) => Math.max(...ps.map((p) => p[k]));
    const pad = (a, b) => { const m = (b - a) * 0.15 || 1; return [a - m, b + m]; };
    const [x0, x1] = pad(lo('x'), hi('x')), [y0, y1] = pad(lo('y'), hi('y')), [z0, z1] = pad(lo('z'), hi('z'));
    return { xs: [x0, x1], ys: [y0, y1], nx: 2, ny: 2, series: [], z0, z1 };
  }
  // 3D: one drawing at a time, as in 2D (sliderRedraw2d); while a slider moves, the range of z only grows and the edges
  // are not worked out again
  function sliderRedraw3d(final) {
    Q3.slFinal = Q3.slFinal || final;
    if (Q3.slJob) { Q3.slAgain = true; return Q3.slJob; }
    Q3.slJob = (async () => {
      try {
        do {
          Q3.slAgain = false;
          const fin = Q3.slFinal; Q3.slFinal = false;
          Q3.slDraws = (Q3.slDraws || 0) + 1;
          await compute3d(!fin);
        } while (Q3.slAgain);
      } finally { Q3.slJob = null; } // await-ok: the mark of this redraw, let go when it ends
    })();
    return Q3.slJob;
  }
  // a frame of the 3D graph for a moving picture (the solid drawn with WebGL 2 into the canvas), with the value under it
  function frame3d(text) {
    const c = Q3.canvas, glLayer = GL3D.cv && !GL3D.cv.hidden;
    if (glLayer) { Q3.composite = true; try { draw3d(); } finally { Q3.composite = false; } }
    const out = frameWithBand(c, text);
    if (glLayer) requestDraw3d();
    return out;
  }
  async function compute3d(quick) {
    // (D6) a solid or a tank of "Shapes": drawn from its own triangles, no engine
    if (Q3.model) {
      const Md = Q3.model;
      Q3.data = modelData(Md);
      Q3.legend.textContent = '';
      if (Md.tank) {
        Q3.legend.append(el('span', { class: 'msw', style: '--c:' + rgbCss(Md.colors.liquid), text: tr('t.liquid.4ad3e2 (matter)', 'Liquid', '液体') }), el('span', { class: 'msw glass', text: tr('t.container-clear.4c6118', 'Container (clear)', '容器（透明）') }));
      } else Q3.legend.append(el('span', { class: 'msw', style: '--c:' + rgbCss(Md.colors.solid), text: Q3.link ? Q3.link.title : '' }));
      if (Md.k === 'prism') Q3.legend.append(el('span', { class: 'note', text: tr('t.drawn-with-a-square-base-of.21a884', '(drawn with a square base of that area)', '（底面は、その面積の正方形で描いています）') }));
      Q3.msg.textContent = ''; Bridge.graphSays(Q3, '');
      clearMark3d();
      if (!Md.started) {
        Md.started = true;
        if (Md.grow) { startGrow('mesh'); if (Md.grow !== 'rev' && Q3.angleRow) Q3.angleRow.hidden = true; }
        if (Md.tank) startFill(Md);
      }
      syncSeeRow();
      draw3d();
      return;
    }
    if (!Q3.exprs.length && Q3.points && Q3.points.length) {
      Q3.data = points3dData();
      Q3.legend.textContent = '';
      Q3.legend.append(el('span', { style: '--c:' + COLORS[0], text: tr('t.points.dffb35', 'Points: ', '点：') + Q3.points.length }));
      Q3.msg.textContent = ''; Bridge.graphSays(Q3, '');
      clearMark3d();
      draw3d();
      return;
    }
    if (!Q3.exprs.length && Q3.refused && Q3.refused.length) { Q3.sl.set([]); Q3.data = null; Q3.msg.textContent = Bridge.refusedNote(Q3.refused); Bridge.graphSays(Q3, Q3.msg.textContent); draw3d(); return; }
    if (!Q3.exprs.length) { Q3.sl.set([]); Q3.msg.textContent = tr('t.enter-a-function-for-example.5deb83', 'Enter a function (for example sin(x) cos(y)), or tap a sample', '関数を入れてください（例：sin(x) cos(y)）。下のサンプルもタップで描けます'); Bridge.graphSays(Q3, Q3.msg.textContent, true); return; }
    // (1.15.0) the letters with a slider: their values put in for the engine (the formulas as written stay in Q3.exprs)
    const slLetters = sliderLetters(Q3.exprs, true);
    const slVals = slLetters.length ? sliderValues(SL_KEY3D, slLetters) : null;
    const exprs = Q3.exprs.map((e) => withSliders(e, slVals));
    Q3.sl.set(slLetters);
    Q3.canvas.dataset.sliders = slVals ? Object.keys(slVals).map((l) => l + '=' + slVals[l]).join(',') : '';
    if (Q3.slDraws) Q3.canvas.dataset.slDraws = String(Q3.slDraws);
    if (!quick) { Q3.msg.textContent = tr('t.calculating.c57377', 'Calculating…', '計算中…'); Q3.msg.hidden = false; }
    // (the 1:1 chosen for other functions is dropped: these are automatic until 1:1 is pressed, 1.9.3)
    if (Q3.equal && Q3.equal.exprs !== undefined && Q3.equal.exprs !== Q3.exprs.join('\n')) { Q3.equal = 'auto'; store.persist('qalc.plot3d.equal', 'auto'); }
    clearVolume();
    const seq = Q3.gen.next();
    const [x0, x1, y0, y1] = Q3.range;
    const key = Bridge.fresh.freshKey(QalcCore.fresh.SAMPLES); // ((2.2.1, WW-5, K4) the definitions and settings these samples are made with
    const r = await Bridge.send('plot3d', { exprs, xmin: x0 === undefined ? '-5' : x0, xmax: x1 === undefined ? '5' : x1, ymin: y0 === undefined ? '-5' : y0, ymax: y1 === undefined ? '5' : y1, nx: Q3.res, ny: Q3.res, opts: engineOpts.shown(), timeout: 15000 });
    if (!Q3.gen.current(seq)) return; // ((2.2.1, stage 2) a newer 3D graph meanwhile: nothing of this one (its error, its swapped range)
    if (!r.ok && /^invalid [xy] range$/.test(r.error || '') && !Q3.swapped) {
      const k = r.error === 'invalid x range' ? 0 : 2;
      const a = numberOr(await askNumber(Q3.range[k]), NaN, () => NaN), b = numberOr(await askNumber(Q3.range[k + 1]), NaN, () => NaN);
      if (Q3.gen.current(seq) && isFinite(a) && isFinite(b) && a > b) {
        const t = Q3.inputs[k].value; Q3.inputs[k].value = Q3.inputs[k + 1].value; Q3.inputs[k + 1].value = t;
        const q = Q3.range[k]; Q3.range[k] = Q3.range[k + 1]; Q3.range[k + 1] = q;
        ['xmin', 'xmax', 'ymin', 'ymax'].forEach((n, i) => store.persist('qalc.plot3d.' + n, Q3.inputs[i].value));
        Q3.swapped = true;
        try { await compute3d(); } finally { Q3.swapped = false; } // await-ok: the mark of this swap, let go when the drawing it asked for ends
        return;
      }
      if (!Q3.gen.current(seq)) return; // (the guard reads the wait of the swapped drawing above, which returns)
    }
    if (!r.ok) {
      Q3.msg.textContent = r.error === 'invalid x range' ? tr('t.check-the-range-of-x.2c4676', 'Check the range of x', 'x の範囲を確認してください') : r.error === 'invalid y range' ? tr('t.check-the-range-of-y.15403d', 'Check the range of y', 'y の範囲を確認してください') : (localMessage(r.error) || tr('t.could-not-calculate-the.b1e144', 'Could not calculate the graph', 'グラフを計算できませんでした'));
      Bridge.graphSays(Q3, Q3.msg.textContent, true);
      return;
    }
    if (!Array.isArray(r.series) || !Array.isArray(r.x) || !Array.isArray(r.y)) { Q3.msg.textContent = tr('t.the-calculation-took-too.1405b8', 'The calculation took too long and was stopped', '時間がかかりすぎたため計算を中止しました'); Bridge.graphSays(Q3, Q3.msg.textContent, true); return; }
    if (!quick) Q3.letterNotes = await Bridge.letterNotes(exprs);
    if (!Q3.gen.current(seq)) return;
    const own = quick ? exprs : await withoutC(exprs, r.series.map((s) => s.z));
    if (!Q3.gen.current(seq)) return;
    Q3.sampleKey = key;
    const nx = r.x.length, ny = r.y.length, vals = [];
    const series = r.series.map((s, i) => {
      const z = new Float64Array(nx * ny);
      for (let k = 0; k < z.length; k++) {
        const v = s.z[k];
        z[k] = typeof v === 'number' && isFinite(v) ? v : NaN;
        if (z[k] === z[k]) vals.push(z[k]);
      }
      const color = COLORS[i % COLORS.length];
      return { expr: own[i], label: Q3.exprs[i], z, complete: s.complete !== false, color, rgb: hexRgb(color) };
    });
    for (const p of Q3.points || []) vals.push(p.z);
    let [z0, z1] = zRange3d(vals);
    // (while a slider moves the range of z only grows: the picture does not jump; when it stops, the range fits again)
    if (quick && Q3.slZ) { z0 = Math.min(z0, Q3.slZ[0]); z1 = Math.max(z1, Q3.slZ[1]); }
    Q3.slZ = quick ? [z0, z1] : null;
    const data = { xs: r.x, ys: r.y, nx, ny, series, z0, z1, seq };
    // (for the tests, 1.12.0 BG09: the most grid points at which two surfaces have the same value)
    { const tz = (z1 - z0) * 1e-9 || 1e-12; let most = 0; for (let a = 0; a < series.length; a++) for (let b = a + 1; b < series.length; b++) { let n = 0; const za = series[a].z, zb = series[b].z; for (let k = 0; k < za.length; k++) if (za[k] === za[k] && Math.abs(za[k] - zb[k]) <= tz) n++; most = Math.max(most, n); } data.same = most; }
    solidColors(data);
    const err = (r.messages || []).find((m) => m.type === 'error');
    const note = (Q3.refused && Q3.refused.length ? Bridge.refusedNote(Q3.refused) + ' ' : '') + (err ? localMessage(err.text)
      : series.some((s) => !s.complete) ? tr('t.the-calculation-took-too.f10935', 'The calculation took too long: only part of the graph was calculated', '時間がかかりすぎたため、途中までしか計算できませんでした')
      : !vals.length ? tr('t.there-are-no-real-values.f1f144', 'There are no real values (check the expression and the ranges of x and y)', '実数の値がありません（式と、x と y の範囲を確認してください）')
      : plotNote(null, Q3.exprs, series.filter((q) => !q.z.some((v) => v === v)).map((q) => q.label), 4, true)) + (Q3.letterNotes || []).map((t) => ' ' + t).join('');
    const wrong = err || series.some((q) => !q.complete || !q.z.some((v) => v === v)) || (Q3.refused && Q3.refused.length) ? note : '';
    let shown = false;
    const show = () => {
      if (shown || !Q3.gen.current(seq)) return;
      shown = true;
      Q3.data = data;
      syncSeeRow();
      clearMark3d();
      // (1.12.0, BG09: the solid turns into being once its edges are known; until then "Calculating…")
      if (Q3.growNext && rimsReady()) { const ax = Q3.growNext; Q3.growNext = null; startGrow(ax); }
      // (1.15.0: a surface that rises out of the box toward its edge is drawn when the engine has found where it leaves it)
      Q3.msg.textContent = Q3.growNext ? tr('t.calculating.c57377', 'Calculating…', '計算中…') : !data.edgesExact && series.some((q) => q.rising) ? [note, tr('t.working-out-where-a-surface.018bfa', 'Working out where a surface leaves the box…', '曲面が箱から出る所を計算中…')].filter(Boolean).join(' ') : note; Bridge.graphSays(Q3, wrong);
      legend3d(data, vals.length > 0);
      if (!quick && Q3.volUI && !Q3.volUI.box.hidden) volumeSurfacesChanged();
      if (!quick && Q3.partUI && !Q3.partUI.box.hidden) partialSurfacesChanged();
      store.persist('qalc.plot3d.ok', false);
      draw3d();
      store.persist('qalc.plot3d.ok', true);
    };
    // The edges of the surfaces (1.12.0, BG09): known at once from the shape of a solid of revolution
    // (specRims, nothing left to the engine), or first guessed for other surfaces (guessRims) and then
    // found with the engine (refineRims), so that the first drawing has no saw teeth. A surface that
    // leaves the box is shown when the places where it does are found (refineClips, 1.9.5), so that it
    // does not appear torn first and whole a moment later; if that takes more than 2.5 seconds, it is
    // shown as it is and drawn again afterwards. (Until 1.11.0 every surface with an edge waited for
    // refineRims, up to 2.5 seconds, and was then shown with saw teeth, in two colors.)
    const spec = [Q3.rimSpec, Q3.sampleRims].find((q) => q && q.exprs === Q3.exprs.join('\n')) || null;
    let refined = !!spec && specRims(series, r.x, r.y, spec);
    const guessed = refined ? null : guessRims(series, r.x, r.y);
    function rimsReady() { return refined || !guessed || !guessed.length; }
    // (fix/3d-first-colors) surfaces that differ only in their sign, f and −f, with an edge: one solid from the first
    // drawing, their first guesses of the edge meeting at the middle; until then they were two surfaces in two colors
    // until the engine had found their edges, and their guesses, a little apart, left saw teeth along the edge
    const mirrors = spec && spec.groups ? [] : mirroredPairs(series, z0, z1);
    if (guessed && mirrors.length) meetMirrored(series, mirrors, z0, z1);
    const settle = (final) => {
      // (surfaces that close up into one solid are known when their edges are, 1.9.3; those of a solid
      // of revolution from its shape; f and −f are taken as one until their edges are found, and are two
      // only when the edges found do not meet)
      data.groups = spec && spec.groups ? spec.groups : joinedSolid(series, r.x, r.y, z0, z1);
      if (!final) data.groups = withPairs(data.groups, mirrors);
      solidColors(data);
      // the range of z reaches the edges (half a sphere alone: its rim at z = 0 lies below the lowest
      // grid value, and was cut off; 1.9.3), unless that would widen it by more than half
      let lo = data.z0, hi = data.z1;
      for (const s of series) for (const key in s.rim || {}) { const v = s.rim[key].z; if (v === v && v !== undefined) { if (v < lo) lo = v; if (v > hi) hi = v; } }
      if ((lo < data.z0 || hi > data.z1) && hi - lo <= 1.5 * (data.z1 - data.z0)) { data.z0 = lo; data.z1 = hi; }
    };
    settle(false);
    if (quick) { if (Q3.slZ) { data.z0 = Math.min(data.z0, Q3.slZ[0]); data.z1 = Math.max(data.z1, Q3.slZ[1]); Q3.slZ = [data.z0, data.z1]; } show(); return; }
    const tolZ = (data.z1 - data.z0) * 4e-5, leaves = series.some((q) => q.z.some((v) => v === v && (v < data.z0 - tolZ || v > data.z1 + tolZ)));
    if (!leaves) show();
    const late = setTimeout(show, 2500);
    const tR = clock.now();
    if (!refined && !devFlag('norefine')) refined = await refineRims(series, r.x, r.y, seq, guessed);
    if (!Q3.gen.current(seq)) { clearTimeout(late); return; }
    // ((1.16.2, B4) f and −f on a coarse grid: more halvings where their edges are still apart near the middle)
    if (refined && !spec && guessed && mirrors.length) { await refineMirrored(series, mirrors, guessed, seq, data.z0, data.z1); if (!Q3.gen.current(seq)) { clearTimeout(late); return; } }
    if (!spec) settle(true);
    // where the surfaces leave the box at its top or bottom (1.9.5)
    const tC = clock.now();
    const clipped = devFlag('norefine') ? false : await refineClips(series, r.x, r.y, data.z0, data.z1, seq);
    // (1.15.0: from now on the edges are as exact as they can be: the cells there are drawn, cut where the engine found
    // the edges, or on the straight line where it could not)
    if (Q3.gen.current(seq) && !devFlag('norefine')) data.edgesExact = true;
    // (for the tests: how long the edges took, and the surfaces that rise toward an edge)
    if (Q3.canvas) Q3.canvas.dataset.edges = JSON.stringify({ rims: !!refined, rimMs: tC - tR, clips: clipped, clipMs: clock.now() - tC, clipJobs: Q3.clipJobs, shownBefore: shown, n: series.length, rising: series.map((q) => !!q.rising) });
    clearTimeout(late);
    if (!Q3.gen.current(seq)) return;
    if (shown) {
      if (Q3.growNext && rimsReady()) { const ax = Q3.growNext; Q3.growNext = null; Q3.msg.textContent = note; startGrow(ax); }
      if (refined || clipped || data.edgesExact) { if (!Q3.growNext) { Q3.msg.textContent = note; Bridge.graphSays(Q3, wrong); } legend3d(data, vals.length > 0); draw3d(); }
    } else show();
    if (Q3.pending) { const run = Q3.pending; Q3.pending = null; run(); }
  }
  // The legend of the 3D graph: for one surface, or surfaces that all close up into one solid (1.9.3),
  // the function(s) and the colors of the heights; otherwise each function in its color, and the
  // surfaces of a solid together in its one color (1.9.5).
  function legend3d(data, any) {
    const series = data.series;
    Q3.legend.textContent = '';
    if (data.oneSolid && any) {
      // ((1.18.3) the ends with the digits of the grid's step, one more when the step is 1 or 2 × 10^k (−1.0 … 1.0, −2.0 … 2.0): as
      // shown since 1.16.0, when another function of the same name gave the step (binStep); step / 10 before that showed −1.00 … 1.00)
      const step = niceStep(data.z1 - data.z0, 4);
      Q3.legend.append(el('span', { class: 'zbar' }, series.map((s) => toDisplay(s.label || s.expr)).join(tr('t.x.d3bc9a', ', ', '、')) + tr('t.z.6b6662', '   z: ', '　z：') + fmt(data.z0, step / 5).replace(/^-/, '−'), el('i'), fmt(data.z1, step / 5).replace(/^-/, '−')));
      return;
    }
    const done = new Set();
    series.forEach((s, i) => {
      if (done.has(i)) return;
      const g = (data.groups || []).find((m) => m.includes(i));
      if (g) {
        g.forEach((m) => done.add(m));
        Q3.legend.append(el('span', { style: '--c:' + s.color, text: g.map((m) => toDisplay(series[m].label || series[m].expr)).join(tr('t.x.d3bc9a', ', ', '、')) }));
      } else {
        Q3.legend.append(el('span', { style: '--c:' + s.color, text: toDisplay(s.label || s.expr) + (s.z.some((v) => v === v) ? '' : tr('t.no-values.ee3ea1', ' (no values)', '（値なし）')) }));
      }
    });
  }
  // Which surfaces close up into a solid, as the two halves of a sphere or of a doughnut do? Each of
  // them ends at an edge (refineRims), and most of its edge points are those of the other surfaces of
  // the solid, at the same place and height (1.9.3). A solid is drawn as one object, whatever other
  // surfaces are drawn with it (1.9.5: until then, adding ∂f/∂x to a sphere made it two-colored
  // again). Gives the solids as lists of the numbers of their surfaces.
  function joinedSolid(series, xs, ys, z0, z1) {
    if (series.length < 2) return [];
    const rx = Math.abs(xs[xs.length - 1] - xs[0]) || 1, ry = Math.abs(ys[ys.length - 1] - ys[0]) || 1, tz = 0.02 * (z1 - z0);
    const up = series.map((s, i) => i), find = (i) => (up[i] === i ? i : (up[i] = find(up[i])));
    const whole = series.map((s, i) => {
      const keys = s.rim ? Object.keys(s.rim).filter((k) => s.rim[k].z === s.rim[k].z && s.rim[k].z !== undefined) : [];
      if (keys.length < 4) return false;
      const by = series.map(() => 0);
      let met = 0;
      for (const k of keys) {
        const e = s.rim[k];
        let any = false;
        series.forEach((o, j) => {
          if (j !== i && o.rim && o.rim[k] && Math.abs(o.rim[k].z - e.z) <= tz && Math.abs(o.rim[k].x - e.x) / rx + Math.abs(o.rim[k].y - e.y) / ry < 2e-3) { by[j]++; any = true; }
        });
        if (any) met++;
      }
      // (joined to each surface that has a fair share of its edge)
      by.forEach((c, j) => { if (c >= 0.2 * keys.length) up[find(i)] = find(j); });
      return met >= 0.8 * keys.length;
    });
    const groups = new Map();
    series.forEach((s, i) => { const r = find(i); if (!groups.has(r)) groups.set(r, []); groups.get(r).push(i); });
    return [...groups.values()].filter((g) => g.length >= 2 && g.every((i) => whole[i]));
  }
  // (fix/3d-first-colors) The pairs of surfaces that differ only in their sign, as f and −f (the two halves of a sphere or
  // of a doughnut typed as two formulas): no value at the same grid points, and opposite values at all the others, some
  // not 0. Only surfaces with an edge (grid points without a value next to ones with: refineRims has edges to find) count:
  // the two halves of a double cone, which have none, stay two surfaces. Gives [[i, j], …].
  function mirroredPairs(series, z0, z1) {
    const pairs = [], used = new Set(), big = Math.max(Math.abs(z0), Math.abs(z1), 1e-300);
    const edged = (s) => Object.keys(s.rim || {}).length >= 4;
    for (let a = 0; a < series.length; a++) {
      for (let b = a + 1; b < series.length && !used.has(a); b++) {
        if (used.has(b) || !edged(series[a]) || !edged(series[b])) continue;
        const za = series[a].z, zb = series[b].z;
        let ok = za.length === zb.length, some = false;
        for (let k = 0; ok && k < za.length; k++) {
          const p = za[k] === za[k], q = zb[k] === zb[k];
          if (p !== q) ok = false;
          else if (p) { if (Math.abs(za[k] + zb[k]) > 1e-9 * big) ok = false; else if (Math.abs(za[k]) > 1e-9 * big) some = true; }
        }
        if (ok && some) { pairs.push([a, b]); used.add(a); used.add(b); }
      }
    }
    return pairs;
  }
  // The first guesses of the edges of f and −f (guessRims), the same places at opposite heights, made to meet at the middle
  // (0) where they are near it (within 15 % of the range of z): a surface that ends as a square root there is near its edge
  // at the last grid point. Two that end apart (±(√(1 − x² − y²) + 1)) keep their guesses.
  function meetMirrored(series, pairs, z0, z1) {
    const near = 0.3 * (z1 - z0);
    for (const [a, b] of pairs) {
      const ra = series[a].rim || {}, rb = series[b].rim || {};
      for (const key in ra) {
        const e = ra[key], o = rb[key];
        if (!o || !isFinite(e.z) || !isFinite(o.z) || Math.abs(e.x - o.x) + Math.abs(e.y - o.y) > 1e-12 * (1 + Math.abs(e.x) + Math.abs(e.y)) || Math.abs(e.z - o.z) > near) continue;
        e.z = o.z = (e.z + o.z) / 2;
      }
    }
  }
  // the solids found, with the pairs f and −f not in one yet
  function withPairs(groups, pairs) {
    const out = groups.map((g) => g.slice());
    for (const [a, b] of pairs) {
      const ga = out.find((g) => g.includes(a)), gb = out.find((g) => g.includes(b));
      if (!ga && !gb) out.push([a, b]);
      else if (ga && !gb) ga.push(b);
      else if (gb && !ga) gb.push(a);
    }
    return out;
  }
  // The colors of the surfaces (1.9.5): one surface alone, or surfaces that all make one solid, are
  // colored by height (oneSolid); the surfaces of a solid drawn with others share the color of its
  // first surface (drawRgb); the rest keep their own.
  function solidColors(data) {
    const series = data.series, groups = data.groups || [];
    data.oneSolid = series.length === 1 || (groups.length === 1 && groups[0].length === series.length);
    series.forEach((s, i) => { const g = groups.find((m) => m.includes(i)); s.drawRgb = g ? series[g[0]].rgb : s.rgb; s.drawColor = g ? series[g[0]].color : s.color; });
  }
  // Where a surface leaves the box, above z1 or below z0. The cells with a corner beyond the range were
  // left out, so a steep surface ended in steps, which looked like spikes (∂f/∂x of a sphere,
  // −x/√(4 − x² − y²), rises without end toward its rim). On each grid line from a point inside the
  // range to one beyond it, or to an edge found by refineRims that lies beyond it, the place where the
  // surface reaches z1 or z0 is found by halving the step 12 times (all such lines at once, in one
  // calculation per step), and draw3d cuts the cells there, along the top or the bottom of the box
  // (1.9.5). Sets s.clip (key of the grid line → { x, y, z }, z being z0 or z1); false if nothing was
  // found or it could not be calculated.
  async function refineClips(series, xs, ys, z0, z1, seq) {
    // (a little stricter than draw3d, which keeps points up to 1/20000 of the range beyond it)
    const nx = xs.length, ny = ys.length, jobs = [], tol = (z1 - z0) * 4e-5;
    const inR = (v) => v === v && v >= z0 - tol && v <= z1 + tol;
    series.forEach((s, si) => {
      s.clip = null;
      const z = s.z;
      const add = (key, ka, kb) => {
        const a = inR(z[ka]), b = inR(z[kb]);
        if (a === b) return;
        const p = a ? ka : kb, q = a ? kb : ka;
        let qx = xs[q % nx], qy = ys[(q / nx) | 0], zq = z[q];
        if (!(zq === zq)) {
          // (no value beyond: the edge found by refineRims, when its height is beyond the range)
          const e = s.rim && s.rim[key];
          if (!e || !(e.z === e.z) || e.z === undefined || inR(e.z)) return;
          qx = e.x; qy = e.y; zq = e.z;
        }
        jobs.push({ si, key, px: xs[p % nx], py: ys[(p / nx) | 0], zp: z[p], qx, qy, zq, top: zq > z1 });
      };
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const k = j * nx + i;
        if (i + 1 < nx) add('h' + k, k, k + 1);
        if (j + 1 < ny) add('v' + k, k, k + nx);
      }
    });
    Q3.clipJobs = jobs.length;
    if (!jobs.length || jobs.length > 2400) return false;
    const opts = engineOpts.tool({ approx: 'approx', precision: 12, grouping: false, complex: 'rect', base: 10, notation: 'auto' });
    const B = batchOf(series.map((s) => s.expr));
    for (let step = 0; step < 12; step++) {
      for (let b0 = 0; b0 < jobs.length; b0 += B) {
        const part = jobs.slice(b0, b0 + B);
        const mids = part.map((jb) => [(jb.px + jb.qx) / 2, (jb.py + jb.qy) / 2]);
        const expr = '[' + part.map((jb, n) => '(' + subXY(series[jb.si].expr, engineNum(mids[n][0]), engineNum(mids[n][1])) + ')').join(', ') + ']';
        const r = await Bridge.send('calc', { expr, opts, timeout: 5000, max_chars: 200000 });
        const C = cellsOf(r);
        if (!Q3.gen.current(seq) || C.kind === 'absent' || C.cells.length !== part.length) return false;
        const cells = C.cells;
        part.forEach((jb, n) => {
          const v = Number(cells[n].replace(/−/g, '-'));
          if (inR(v)) { jb.px = mids[n][0]; jb.py = mids[n][1]; jb.zp = v; } else { jb.qx = mids[n][0]; jb.qy = mids[n][1]; jb.zq = isFinite(v) ? v : NaN; }
        });
      }
    }
    for (const jb of jobs) {
      const s = series[jb.si], zt = jb.top ? z1 : z0;
      // (between the last point inside and the first beyond, where the straight line reaches the range)
      const f = jb.zq === jb.zq && jb.zq !== jb.zp ? Math.max(0, Math.min(1, (zt - jb.zp) / (jb.zq - jb.zp))) : 0;
      if (!s.clip) s.clip = {};
      s.clip[jb.key] = { x: jb.px + f * (jb.qx - jb.px), y: jb.py + f * (jb.qy - jb.py), z: zt };
    }
    return true;
  }
  // How many values one calculation asks for (1.11.0): the engine refuses a vector of more than about
  // 15 000 characters ("The expression is nested too deeply"), so the values of a long expression are
  // asked for in smaller batches. Until 1.10.x it was always 300: the edge of a long surface (a solid
  // of revolution around a vertical axis) was not found, and the surface was drawn with saw teeth
  const batchOf = (es) => Math.max(8, Math.min(300, Math.floor(9000 / (Math.max(...es.map((e) => subXY(e, '0.1234567890123', '0.1234567890123').length)) + 4))));
  // The grid lines from a point with a value to one without (the edge of a surface): [{ si, key, p, q }]
  // (p the point with the value)
  function rimJobs(series, nx, ny) {
    const jobs = [];
    series.forEach((s, si) => {
      const z = s.z, ok = (k) => z[k] === z[k];
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const k = j * nx + i;
        if (i + 1 < nx && ok(k) !== ok(k + 1)) jobs.push({ si, key: 'h' + k, p: ok(k) ? k : k + 1, q: ok(k) ? k + 1 : k });
        if (j + 1 < ny && ok(k) !== ok(k + nx)) jobs.push({ si, key: 'v' + k, p: ok(k) ? k : k + nx, q: ok(k) ? k + nx : k });
      }
    });
    return jobs;
  }
  // The edges of the surfaces of a solid of revolution, known from its shape (1.12.0, BG09: until then
  // they were found by halving the step with the engine, 200 to 300 calculations, and the solid was
  // shown with saw teeth and in two colors until they were found, which took seconds on a phone, the
  // turning of the solid into being included). spec (openPlot3dWith's rims):
  // - { kind: 'h' } the axis along x, the surfaces ±√(Q(x)² − y²): Q at a column of the grid is
  //   √(z² + y²) of any of its points; the edge across a column is y = ±Q, z = 0; along a row, where
  //   Q(x) = |y| (by halving the step on Q, a function in spec.Q when the shape gives one, as a profile
  //   does, otherwise on the straight line between the columns)
  // - { kind: 'v', surf: [{ iv: [[a, b], …], z: { b: height } }] } the axis along z, each surface
  //   present where ρ = √(x² + y²) is in its intervals: its edges are the circles ρ = a and ρ = b,
  //   crossed by the grid lines where the circle is, at the heights given (from the engine, at the ends
  //   of the region)
  // - { kind: 'ring', c, R } (fix/3d-first-colors) a sphere (c = 0) or a doughnut about the z axis, the samples: the
  //   surfaces ±√(R² − (ρ − c)²), whose edges are the circles ρ = c − R (when above 0) and ρ = c + R, at z = 0, where
  //   they stand upright. Until then the samples' edges were guessed first and found with the engine (refineRims): the
  //   sphere and the doughnut were first drawn with saw teeth along their edges, and in two colors.
  // Sets s.rim as refineRims does; returns false when it could not (another kind of surface).
  function specRims(series, xs, ys, spec) {
    const nx = xs.length, ny = ys.length, jobs = rimJobs(series, nx, ny);
    if (!jobs.length) { series.forEach((s) => { s.rim = {}; }); return true; }
    const Qs = series.map((s, si) => {
      if (spec.kind !== 'h') return null;
      const q = new Float64Array(nx).fill(NaN);
      for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const z = s.z[j * nx + i]; if (z === z) { const v = Math.sqrt(z * z + ys[j] * ys[j]); if (!(v <= q[i])) q[i] = v; } }
      return q;
    });
    series.forEach((s) => { s.rim = {}; });
    for (const jb of jobs) {
      const s = series[jb.si], zin = s.z[jb.p], sg = zin < 0 ? -1 : 1;
      const xa = xs[jb.p % nx], ya = ys[(jb.p / nx) | 0], xb = xs[jb.q % nx], yb = ys[(jb.q / nx) | 0];
      if (spec.kind === 'h') {
        const Q = Qs[jb.si], ia = jb.p % nx, ib = jb.q % nx;
        if (jb.key[0] === 'v') {
          // (across a column: |y| = Q there)
          const qv = Q[ia];
          if (!(qv === qv)) continue;
          s.rim[jb.key] = { x: xa, y: yb > ya ? Math.max(ya, Math.min(yb, qv)) : Math.min(ya, Math.max(yb, -qv)), z: 0 };
          continue;
        }
        // (along a row: where Q(x) = |y|)
        // (the height there: 0 where the edge crosses the row, more where the solid ends in a flat face or
        // a step of a profile)
        const yy = Math.abs(ya), fn = spec.Q && spec.Q[jb.si];
        let f, qx;
        if (fn) {
          let lo = 0, hi = 1;
          for (let n = 0; n < 40; n++) { const m = (lo + hi) / 2, v = fn(xa + (xb - xa) * m); if (v === v && v >= yy) lo = m; else hi = m; }
          f = lo; qx = fn(xa + (xb - xa) * f);
        } else {
          const qa = Q[ia];
          let qb = Q[ib];
          if (!(qb === qb)) { const ic = 2 * ia - ib; qb = ic >= 0 && ic < nx && Q[ic] === Q[ic] ? 2 * qa - Q[ic] : 0; }
          f = qa !== qb ? Math.max(0, Math.min(1, (qa - yy) / (qa - qb))) : 0;
          qx = qa + (qb - qa) * f;
        }
        s.rim[jb.key] = { x: xa + (xb - xa) * f, y: ya, z: sg * Math.sqrt(Math.max(0, (qx === qx ? qx * qx : 0) - yy * yy)) };
        continue;
      }
      if (spec.kind === 'ring') {
        // (the circle that the line leaves through: the inner one into the hole of a doughnut, else the outer one)
        const lo = spec.c - spec.R, hi = spec.c + spec.R, rb = Math.hypot(xb, yb);
        const edge = rb <= lo ? lo : rb >= hi ? hi : NaN;
        if (!(edge > 0)) continue;
        const dx = xb - xa, dy = yb - ya, A = dx * dx + dy * dy, B = 2 * (xa * dx + ya * dy), C = xa * xa + ya * ya - edge * edge, D = B * B - 4 * A * C;
        let t = 0;
        if (A > 0 && D >= 0) { const r1 = (-B - Math.sqrt(D)) / (2 * A), r2 = (-B + Math.sqrt(D)) / (2 * A); t = r1 >= -1e-9 && r1 <= 1 + 1e-9 ? r1 : r2; }
        t = Math.max(0, Math.min(1, t));
        s.rim[jb.key] = { x: xa + dx * t, y: ya + dy * t, z: 0 };
        continue;
      }
      if (spec.kind === 'v') {
        const sp = spec.surf && spec.surf[jb.si];
        if (!sp) continue;
        const ra = Math.hypot(xa, ya), rb = Math.hypot(xb, yb);
        // (the end of the interval of the surface that the line leaves)
        let edge = null;
        for (const [a, b] of sp.iv) { if (ra >= a - 1e-12 && ra <= b + 1e-12) edge = rb > ra ? b : a; }
        if (edge === null) continue;
        // where the line from (xa, ya) to (xb, yb) meets the circle ρ = edge
        const dx = xb - xa, dy = yb - ya, A = dx * dx + dy * dy, B = 2 * (xa * dx + ya * dy), C = xa * xa + ya * ya - edge * edge, D = B * B - 4 * A * C;
        let t = 0;
        if (A > 0 && D >= 0) { const r1 = (-B - Math.sqrt(D)) / (2 * A), r2 = (-B + Math.sqrt(D)) / (2 * A); t = r1 >= -1e-9 && r1 <= 1 + 1e-9 ? r1 : r2; }
        t = Math.max(0, Math.min(1, t));
        const zk = sp.z && sp.z[String(edge)];
        // (slant: the surface ends at a slant, not upright as a sphere at its rim)
        s.rim[jb.key] = { x: xa + dx * t, y: ya + dy * t, z: zk === undefined || !(zk === zk) ? zin : zk, slant: true };
      }
    }
    return spec.kind === 'h' || spec.kind === 'v' || spec.kind === 'ring';
  }
  // First guesses of the edges of other surfaces (1.12.0, BG09), without the engine, so that a surface
  // with an edge (a sphere) is not shown with saw teeth while refineRims looks for it: near its edge z²
  // of a surface such as √(r² − x² − y²) is close to a straight line, so the line through z² at the
  // two points inside is followed out to 0 (and no farther than the point without a value). Sets s.rim;
  // the guesses are kept in jb.g for refineRims.
  function guessRims(series, xs, ys) {
    const nx = xs.length, ny = ys.length, jobs = rimJobs(series, nx, ny);
    series.forEach((s) => { s.rim = {}; s.rising = false; });
    for (const jb of jobs) {
      const z = series[jb.si].z, k2 = 2 * jb.p - jb.q;
      const sameLine = jb.key[0] === 'v' || ((k2 / nx) | 0) === ((jb.p / nx) | 0);
      const za = z[jb.p], zb = k2 >= 0 && k2 < nx * ny && sameLine ? z[k2] : NaN;
      let f = 0.5, zr = za;
      if (zb === zb) {
        const a2 = za * za, b2 = zb * zb;
        // (z² falls toward the edge: where the straight line reaches 0, as a share of the step)
        if (b2 > a2) { f = Math.min(1, a2 / (b2 - a2)); zr = (za < 0 ? -1 : 1) * Math.sqrt(Math.max(0, a2 - (b2 - a2) * f)); }
        // (1.15.0) rising toward the edge, steeply (a derivative near where it has no finite value, as at the rim of a
        // sphere or a doughnut): it leaves the box before the edge, somewhere not known yet. Beyond the box (no point
        // is drawn there), the cell waits for the engine's points (refineRims, refineClips) instead of being drawn as
        // a spike to the grid point; a gentle rise keeps the guess at the grid point.
        else if (Math.abs(za) > 2 * Math.abs(zb) + 1e-12 * Math.abs(za)) { f = 0; zr = za < 0 ? -Infinity : Infinity; series[jb.si].rising = true; }
        else { f = 0; zr = za; }
      }
      const xa = xs[jb.p % nx], ya = ys[(jb.p / nx) | 0], xb = xs[jb.q % nx], yb = ys[(jb.q / nx) | 0];
      jb.g = f;
      series[jb.si].rim[jb.key] = { x: xa + (xb - xa) * f, y: ya + (yb - ya) * f, z: zr };
    }
    return jobs;
  }
  // The edge of a surface with no real values beyond it (a sphere: √(r² − x² − y²)). On each grid
  // line from a point with a value to one without, the last point with a real value is found by
  // halving the step 12 times (all such lines at once, in one calculation per step), so the drawing
  // reaches the edge, and the two halves of a sphere meet instead of leaving a torn band between them.
  // (1.12.0, BG09: from the first guesses of guessRims, when given: the guess is tried first, and then
  // the step is halved 8 times; when the engine fails or is too slow, what was found is kept)
  async function refineRims(series, xs, ys, seq, guessed) {
    const nx = xs.length, ny = ys.length, jobs = guessed || rimJobs(series, nx, ny);
    if (!jobs.length || jobs.length > 2400) return false;
    for (const jb of jobs) {
      jb.px = xs[jb.p % nx]; jb.py = ys[(jb.p / nx) | 0]; jb.qx = xs[jb.q % nx]; jb.qy = ys[(jb.q / nx) | 0];
      jb.z = series[jb.si].z[jb.p];
    }
    // (plain decimal numbers whatever the settings of the results are: base 16 or 2 decimals, 1.8.3)
    const opts = engineOpts.tool({ approx: 'approx', precision: 12, grouping: false, complex: 'rect', base: 10, notation: 'auto' });
    const B = batchOf(series.map((s) => s.expr));
    const keep = () => { series.forEach((s) => { s.rim = {}; }); for (const jb of jobs) series[jb.si].rim[jb.key] = { x: jb.px, y: jb.py, z: jb.z }; };
    // (with guesses: first the guess itself, then 8 halvings of what is left)
    const steps = guessed ? 9 : 12;
    let done = 0;
    for (let step = 0; step < steps; step++) {
      for (let b0 = 0; b0 < jobs.length; b0 += B) {
        const part = jobs.slice(b0, b0 + B);
        const mids = part.map((jb) => { const f = guessed && step === 0 && jb.g > 0.02 && jb.g < 0.98 ? jb.g : 0.5; return [jb.px + (jb.qx - jb.px) * f, jb.py + (jb.qy - jb.py) * f]; });
        const expr = '[' + part.map((jb, n) => '(' + subXY(series[jb.si].expr, engineNum(mids[n][0]), engineNum(mids[n][1])) + ')').join(', ') + ']';
        const r = await Bridge.send('calc', { expr, opts, timeout: 5000, max_chars: 200000 });
        if (!Q3.gen.current(seq)) return false;
        const C = cellsOf(r), cells = C.kind === 'cells' ? C.cells : []; // (no answer in time: what was found so far)
        // (the engine failed or was too slow: what was found so far, after a few halvings, is kept)
        if (cells.length !== part.length) { if (done >= 4) { keep(); return true; } return false; }
        part.forEach((jb, n) => {
          const v = Number(cells[n].replace(/−/g, '-'));
          if (isFinite(v)) { jb.px = mids[n][0]; jb.py = mids[n][1]; jb.z = v; } else { jb.qx = mids[n][0]; jb.qy = mids[n][1]; }
        });
      }
      done++;
    }
    keep();
    return true;
  }
  // (1.16.2, B4, the reviewer's note of 11-24 18:40) f and −f typed as two formulas (a sphere, a doughnut) and drawn on a
  // coarse grid (25×25): after refineRims the last point found with a value is still some way from the edge (8 halvings
  // of a longer step), and a surface that ends as a square root is still high there (the doughnut: ±0.045 apart, more
  // than joinedSolid allows), so the two halves stayed two surfaces in two colors with a seam. Where the two found edges
  // are apart, but near each other (as meetMirrored), the step of f is halved again (up to 10 times, all such lines in one
  // calculation per step) until its height there is small; −f has the same edge at the opposite height. Two halves that
  // end apart (±(√(1 − x² − y²) + 1)) stay apart: their heights there do not become small. Gives whether it changed any.
  async function refineMirrored(series, pairs, jobs, seq, z0, z1) {
    const tz = 0.02 * (z1 - z0), near = 0.3 * (z1 - z0), todo = [];
    for (const [a, b] of pairs) {
      for (const jb of jobs) {
        if (jb.si !== a) continue;
        const e = series[a].rim && series[a].rim[jb.key], o = series[b].rim && series[b].rim[jb.key];
        if (!e || !o || !isFinite(e.z) || !isFinite(o.z) || Math.abs(e.x - o.x) + Math.abs(e.y - o.y) > 1e-9 * (1 + Math.abs(e.x) + Math.abs(e.y))) continue;
        const d = Math.abs(e.z - o.z);
        if (d > tz && d <= near && jb.px !== undefined) todo.push({ jb, b });
      }
    }
    if (!todo.length || todo.length > 1200) return false;
    const opts = engineOpts.tool({ approx: 'approx', precision: 12, grouping: false, complex: 'rect', base: 10, notation: 'auto' });
    const B = batchOf(series.map((s) => s.expr)), t0 = clock.now();
    let left = todo;
    for (let step = 0; step < 10 && left.length && clock.now() - t0 < 4000; step++) {
      for (let b0 = 0; b0 < left.length; b0 += B) {
        const part = left.slice(b0, b0 + B);
        const mids = part.map(({ jb }) => [(jb.px + jb.qx) / 2, (jb.py + jb.qy) / 2]);
        const expr = '[' + part.map(({ jb }, n) => '(' + subXY(series[jb.si].expr, engineNum(mids[n][0]), engineNum(mids[n][1])) + ')').join(', ') + ']';
        const r = await Bridge.send('calc', { expr, opts, timeout: 5000, max_chars: 200000 });
        if (!Q3.gen.current(seq)) return false;
        const C = cellsOf(r), cells = C.kind === 'cells' ? C.cells : []; // (no answer in time: what was found so far)
        if (cells.length !== part.length) { left = []; break; }
        part.forEach(({ jb }, n) => {
          const v = Number(cells[n].replace(/−/g, '-'));
          if (isFinite(v)) { jb.px = mids[n][0]; jb.py = mids[n][1]; jb.z = v; } else { jb.qx = mids[n][0]; jb.qy = mids[n][1]; }
        });
      }
      left = left.filter(({ jb }) => !(Math.abs(jb.z) * 2 <= tz / 2));
    }
    for (const { jb, b } of todo) {
      series[jb.si].rim[jb.key] = { x: jb.px, y: jb.py, z: jb.z };
      series[b].rim[jb.key] = { x: jb.px, y: jb.py, z: -jb.z };
    }
    return true;
  }
  // 1:1:1 — automatic: on when the three ranges are about as long as each other (a sphere, a cone),
  // off for flat surfaces over wide ranges. The button sets it on or off for the functions being drawn
  // ({ exprs, on }); other functions are automatic again (1.9.3: until 1.9.2 the choice held for every
  // graph, so after 1:1 was turned off once, every sphere came out flattened).
  // (1.16.2, B1) the 1:1 of a sample, a sphere or a solid made elsewhere, kept with its formulas as the button keeps it
  // (qalc.plot3d.equal { exprs, on }): Android may end the page of the app to free memory, and it is loaded again (until
  // 1.16.1 only Q3.equalOnce, in memory, made them round: opened again, a doughnut came out tall). Other formulas are
  // automatic again, as before.
  function keepEqual3d(text) {
    Q3.equal = { exprs: plotExprs(text, 4).join('\n'), on: true };
    store.persist('qalc.plot3d.equal', Q3.equal);
  }
  // (1.16.2, B2) the exact edges of a sample (a sphere, a doughnut) or of a solid of revolution, kept with their formulas
  // (qalc.plot3d.rims), and given back when the page is opened again (rimsKept): one solid in one color, without saw
  // teeth. A sample without them clears them (as in memory: Q3.sampleRims); too large ones are not kept.
  function keepRims3d(spec, clear) {
    let s = '';
    try { s = spec ? JSON.stringify(spec) : ''; } catch (e) { s = ''; }
    if (s && s.length <= 60000) store.persist('qalc.plot3d.rims', JSON.parse(s));
    else if (clear || s) store.persist('qalc.plot3d.rims', null);
  }
  function rimsKept() {
    const k = store.get('qalc.plot3d.rims', null);
    const num = (v) => typeof v === 'number' && isFinite(v);
    const ok = k && typeof k === 'object' && typeof k.exprs === 'string' && k.exprs && /^(ring|h|v)$/.test(k.kind) &&
      Array.isArray(k.groups) && k.groups.every((g) => Array.isArray(g) && g.every((i) => Number.isInteger(i) && i >= 0 && i < 8)) &&
      (k.kind !== 'ring' || (num(k.c) && num(k.R) && k.R > 0)) &&
      (k.kind !== 'v' || (Array.isArray(k.surf) && k.surf.every((q) => q && Array.isArray(q.iv) && q.z && typeof q.z === 'object')));
    return ok ? k : null;
  }
  function setEqual3d(on) {
    Q3.equal = { exprs: Q3.exprs.join('\n'), on: !!on };
    Q3.equalOnce = false;
    store.persist('qalc.plot3d.equal', Q3.equal);
  }
  function equal3dNow(rx, ry, rz) {
    if (Q3.equalOnce) return true; // a sphere drawn from the examples
    if (Q3.equal && Q3.equal.exprs === Q3.exprs.join('\n')) return Q3.equal.on;
    const a = Math.max(rx, ry) / Math.min(rx, ry), b = rz / Math.max(rx, ry);
    return a <= 1.25 && b >= 0.6 && b <= 1.6;
  }
  function clearMark3d() { Q3.mark = null; if (Q3.tip) Q3.tip.style.display = 'none'; }
  function zoom3d(f) { Q3.zoom = Math.max(0.4, Math.min(6, Q3.zoom * f)); clearMark3d(); draw3d(); }
  function requestDraw3d() { if (!Q3.raf) Q3.raf = requestAnimationFrame(() => { Q3.raf = 0; draw3d(); }); }
  // ---- the solid that is measured by "Volume and surface" (1.8.4)
  const VOL_FADE = 0.5; // how far the parts that are not measured fade into the background
  // a CSS color (#rgb, #rrggbb or rgb()) as [r, g, b], or null
  const cssRgb = (s) => { let m = /^#([0-9a-f]{3})$/i.exec(s); if (m) return m[1].split('').map((h) => parseInt(h + h, 16)); m = /^#([0-9a-f]{6})$/i.exec(s); if (m) return hexRgb(s); m = /rgba?\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(s); return m ? [+m[1], +m[2], +m[3]] : null; };
  const mixRgb = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const hslRgb = (h, s, l) => {
    const a = s * Math.min(l, 1 - l), f = (n) => { const k = (n + h / 30) % 12; return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))); };
    return [f(0), f(8), f(4)];
  };
