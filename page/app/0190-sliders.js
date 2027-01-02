  // ------------------------------------------------------------------ sliders (1.15.0)
  // A letter in the formulas of a graph that is not one of its variables gets a slider below the graph: a to z and A to Z
  // but e and i (Euler's number, the imaginary unit), t, x and y (the variables; z too in 3D), E and I, X and Y, a letter
  // with a value of its own (a user variable, which keeps its value), and a letter used as a function, as f in f(x).
  // At most 6. Its value is put in the place of the letter in this graph only: in the calculator a, c and g stay the
  // are, the speed of light and the gram. Each slider goes from −5 to 5 in steps of 0.1 at first, starting at 1 (⋯ to
  // change them); its value can be typed (tap it), and ▶ moves it to and fro. Free in the 2D graph; in the 3D graph a
  // QCalc Pro feature (PRO_GATES.sliders3d), as is the moving picture (GIF) of a slider (share_pro). A letter is one
  // name: "a x" or "a*x", not "ax" (one name of two letters).
  const SL_KEY2D = 'qalc.plot.sliders', SL_KEY3D = 'qalc.plot3d.sliders', SL_MAX = 6;
  const SL_NOT = new Set(['e', 'i', 't', 'x', 'y', 'E', 'I', 'X', 'Y']); // cache-ok: constant
  const slIsLetter = (w) => QalcCore.names.isLetter(w) && !SL_NOT.has(w);
  // the letters of formulas (in their order), for sliders
  // the letters of the keys for a box of formulas (data-fk): those of the graph, then those of its sliders (a, r … of a card), to type them too
  const fkLetters = (letters, text, three) => {
    const own = letters.split(' '), l = text.split('\n').filter((s) => s.trim()).map((s) => normalizeExpr.ofX(!three && boxKind(s) === 'polar' ? s.slice(s.indexOf('=') + 1) : s));
    return own.concat(sliderLetters(l, three).filter((x) => x !== 'θ' && !own.includes(x))).join(' ');
  };
  function sliderLetters(texts, three) {
    const out = [];
    for (const t of texts) {
      for (const { name: w } of QalcCore.asks.lettersAt(String(t || ''))) { // ((2.2.1) the k of sum(x k, k, 1, 3) is the sum's own: no slider)
        if (!slIsLetter(w) || (three && w === 'z') || definedVars.has(w) || out.includes(w)) continue;
        out.push(w);
      }
    }
    return out.slice(0, SL_MAX);
  }
  // a formula with the values of the letters put in (vals: letter → the number for the engine)
  function withSliders(s, vals) {
    if (!vals) return s;
    return QalcCore.write.slidersPut(String(s), vals); // (NG-244: sin ax with a = 2 is sin(2x), not sin(2) × x; NG-147)
  }
  // the settings of the sliders: in memory while they move, kept in the store when they stop (key → letter → {min, max, step, v})
  const SL_DEF = { min: -5, max: 5, step: 0.1, v: 1 };
  const SLV = {};
  function sliderOf(key, l) {
    if (!SLV[key]) { const all = store.get(key, null); SLV[key] = all && typeof all === 'object' ? all : {}; }
    const o = Object.assign({}, SL_DEF, SLV[key][l] || {});
    for (const k of ['min', 'max', 'step', 'v']) if (typeof o[k] !== 'number' || !isFinite(o[k])) o[k] = SL_DEF[k];
    if (!(o.max > o.min)) { o.min = SL_DEF.min; o.max = SL_DEF.max; }
    if (!(o.step > 0) || (o.max - o.min) / o.step > 1e5) o.step = SL_DEF.step;
    o.v = Math.min(o.max, Math.max(o.min, o.v));
    return o;
  }
  function sliderSet(key, l, o, keep) {
    if (!SLV[key]) sliderOf(key, l);
    SLV[key][l] = Object.assign({ min: o.min, max: o.max, step: o.step, v: o.v }, o.typed ? { typed: true } : {});
    if (keep) store.persist(key, SLV[key]);
  }
  function sliderValues(key, letters) {
    const vals = {};
    for (const l of letters) { const o = sliderOf(key, l); vals[l] = engineNum(QalcCore.numbers.sliderText(o)); }
    return vals;
  }
  const sliderShown = (o) => decSign(QalcCore.numbers.sliderShort(o)).replace(/^-|(?<=≈ )-/, '−');
  // The box of sliders under a graph. cfg: key (the store), redraw(final) → a promise of the drawing (final: when a slider
  // stops, everything is worked out again, the tools too), locked() (3D without Pro: a line instead of the sliders), gif(l)
  function sliderBox(cfg) {
    const box = el('div', { class: 'sliders', role: 'group', 'aria-label': tr('t.sliders.fce087', 'Sliders', 'スライダー'), hidden: true });
    const S = { box, letters: [], rows: {}, anim: null, lockedNow: null };
    const cur = (l) => sliderOf(cfg.key, l);
    const show = (l) => {
      const R = S.rows[l]; if (!R) return;
      const o = cur(l);
      R.rng.min = String(o.min); R.rng.max = String(o.max); R.rng.step = cfg.anyStep ? 'any' : String(o.step);
      if (Number(R.rng.value) !== o.v) R.rng.value = String(o.v);
      R.val.textContent = sliderShown(o);
      R.val.setAttribute('aria-label', trf('t.tap-to-type-a-value.b4eabe', '{0} = {1} (tap to type a value)', '{0} = {1}（タップで値を入力）', l, sliderShown(o)));
      R.rng.setAttribute('aria-valuetext', l + ' = ' + sliderShown(o));
    };
    const setV = (l, v, final, snap, typed) => {
      const o = cur(l);
      if (snap) v = o.min + Math.round((v - o.min) / o.step) * o.step;
      o.v = Math.min(o.max, Math.max(o.min, v)); o.typed = !!typed;
      sliderSet(cfg.key, l, o, final);
      show(l);
      return cfg.redraw(final);
    };
    const playShown = () => {
      for (const l of S.letters) {
        const R = S.rows[l]; if (!R) continue;
        const on = !!(S.anim && S.anim.l === l);
        R.play.textContent = on ? '■' : '▶';
        R.play.setAttribute('aria-pressed', String(on));
        R.play.setAttribute('aria-label', on ? trf('t.stop.e666ce', 'Stop {0}', '{0} を止める', l) : trf('t.move-to-and-fro.d1630d', 'Move {0} back and forth', '{0} を動かす', l));
      }
    };
    S.stop = (noDraw) => {
      if (!S.anim) return;
      const l = S.anim.l;
      S.anim = null;
      playShown();
      sliderSet(cfg.key, l, cur(l), true);
      if (!noDraw) cfg.redraw(true);
    };
    const play = async (l) => {
      if (S.anim && S.anim.l === l) { S.stop(); return; }
      S.stop(true);
      const a = S.anim = { l, dir: 1 };
      playShown();
      while (S.anim === a) {
        if (!box.isConnected || !box.closest('.panel.open') || box.offsetParent === null || document.hidden) { S.stop(true); break; }
        const o = cur(l), span = o.max - o.min;
        let v = o.v + a.dir * span / 60;
        if (v >= o.max - span * 1e-9) { v = o.max; a.dir = -1; } else if (v <= o.min + span * 1e-9) { v = o.min; a.dir = 1; }
        const t0 = clock.now();
        await setV(l, v, false, false);
        await new Promise((r) => setTimeout(r, Math.max(16, 60 - (clock.now() - t0))));
      }
    };
    const typeValue = async (l) => {
      const o = cur(l);
      const v = await promptSheet(trf('t.value-of.16f0c7', 'Value of {0}', '{0} の値', l), decSign(QalcCore.numbers.sliderText(o)), '', tr('t.ok.9ce3bd', 'OK', 'OK'), '', 'cval');
      if (v === null || !String(v).trim()) return;
      const n = numberOr(await askNumber(normalizeExpr(String(v))), NaN, Bridge.noAnswer);
      if (typeof n === 'string') { toast(n, 2400); return; } // ((NG-303) no answer came: the number may be right)
      if (!isFinite(n)) { toast(tr('t.enter-a-number.44f5c8', 'Enter a number', '数を入れてください'), 1800); return; }
      S.stop(true);
      // (a value outside the range widens it)
      if (n < o.min) o.min = n; if (n > o.max) o.max = n;
      sliderSet(cfg.key, l, o, false);
      setV(l, n, true, false, true);
    };
    const settings = async (l) => {
      if (sheetResolve) closeSheet(null);
      const o = cur(l);
      const sh = $('#sheet');
      sh.textContent = '';
      const field = (label, v) => { const i = el('input', { 'data-bk': 'cval', type: 'text', class: 'sheet-input', value: decSign(String(v)), inputmode: 'text', autocapitalize: 'off', 'aria-label': label, 'data-fk': '' }); return [i, el('label', { class: 'sl-field' }, el('span', { text: label }), i)]; };
      const [a, fa] = field(tr('t.from.3f6605', 'From', '最小'), o.min), [b, fb] = field(tr('t.to.ae79ea', 'To', '最大'), o.max), [st, fs] = field(tr('t.step.dc416e', 'Step', '刻み'), o.step);
      const gifLocked = PRO_GATES.share_pro === 'pro' && !hasPro();
      sh.append(el('div', { class: 'stitle', text: trf('t.slider-of.5cfe04', 'Slider of {0}', '{0} のスライダー', l) }), el('div', { class: 'sl-fields' }, fa, fb, fs),
        el('button', { class: 'accent', 'data-fk-do': '', text: tr('t.ok.9ce3bd', 'OK', 'OK'), onclick: () => closeSheet('ok') }),
        cfg.gif ? el('button', { text: tr('t.moving-picture-gif.c9d165', 'Animation (GIF)', '動く画像（GIF）') + (gifLocked ? '  ⭐ Pro' : ''), onclick: () => closeSheet('gif') }) : '',
        el('button', { text: tr('t.back-to-5-to-5-step-0-1.31d109', 'Back to −5 to 5, step 0.1', '−5〜5・刻み 0.1 に戻す'), onclick: () => closeSheet('reset') }),
        el('button', { text: tr('t.cancel.77dfd2', 'Cancel', 'キャンセル'), onclick: () => closeSheet(null) }));
      const k = await new Promise((resolve) => { sheetResolve = resolve; $('#scrim').classList.add('show', 'over-panels'); sh.classList.add('open'); sh.inert = false; });
      if (k === 'gif') { if (proGate('share_pro')) { S.stop(true); cfg.gif(l); } return; }
      if (k === 'reset') { S.stop(true); Object.assign(o, { min: SL_DEF.min, max: SL_DEF.max, step: SL_DEF.step }); o.v = Math.min(o.max, Math.max(o.min, o.v)); sliderSet(cfg.key, l, o, true); show(l); cfg.redraw(true); return; }
      if (k !== 'ok') return;
      const [n0, n1, ns] = (await Promise.all([a, b, st].map((i) => askNumber(normalizeExpr.typed(i.value || ''))))).map((n) => numberOr(n, NaN, Bridge.noAnswer));
      if (typeof n0 === 'string' || typeof n1 === 'string' || typeof ns === 'string') { toast(String([n0, n1, ns].find((n) => typeof n === 'string')), 2400); return; } // (NG-303)
      if (!isFinite(n0) || !isFinite(n1) || !(n1 > n0)) { toast(tr('t.the-end-must-be-larger-than.5de01c', 'The end must be larger than the start', '最大は最小より大きくしてください'), 2200); return; }
      if (!(ns > 0) || (n1 - n0) / ns > 1e5) { toast(tr('t.check-the-step-more-than-0.c23665', 'Check the step (more than 0, at most 100 000 steps)', '刻みを確認してください（0 より大きく、10 万段まで）'), 2600); return; }
      S.stop(true);
      Object.assign(o, { min: n0, max: n1, step: ns });
      o.v = Math.min(o.max, Math.max(o.min, o.v));
      sliderSet(cfg.key, l, o, true);
      show(l);
      cfg.redraw(true);
    };
    const row = (l) => {
      const o = cur(l);
      const rng = el('input', { type: 'range', class: 'sl-range', min: String(o.min), max: String(o.max), step: String(o.step), 'aria-label': trf('t.value-of.16f0c7', 'Value of {0}', '{0} の値', l) });
      rng.value = String(o.v);
      const val = tapButton({ class: 'sl-val' }, () => typeValue(l));
      const pl = tapButton({ class: 'sl-play', text: '▶' }, () => play(l));
      const more = tapButton({ class: 'sl-more', text: '⋯', 'aria-label': trf('t.slider-of-range-and-step.5213c1', 'Slider of {0}: range and step', '{0} のスライダー：範囲と刻み', l) }, () => settings(l));
      rng.addEventListener('input', () => { if (S.anim) S.stop(true); setV(l, Number(rng.value), false, true); });
      rng.addEventListener('change', () => setV(l, Number(rng.value), true, true));
      S.rows[l] = { rng, val, play: pl };
      return el('div', { class: 'sl-row' }, el('span', { class: 'sl-name', text: l, 'aria-hidden': 'true' }), rng, val, pl, more);
    };
    // the rows for these letters (the same letters: the rows stay, with their values)
    S.set = (letters) => {
      const locked = !!(cfg.locked && cfg.locked());
      if (letters.join() === S.letters.join() && locked === S.lockedNow) { for (const l of letters) show(l); return; }
      S.stop(true);
      S.letters = letters.slice(); S.rows = {}; S.lockedNow = locked;
      box.textContent = '';
      box.hidden = !letters.length;
      if (!letters.length) return;
      if (locked) {
        box.append(el('div', { class: 'sl-lock' }, el('span', { text: letters.map((l) => l + ' = ' + sliderShown(cur(l))).join(tr('t.x.d3bc9a', ', ', '、')) }),
          el('span', { text: tr('t.sliders-in-3d-are-a-qcalc.11e3ca', 'Sliders in 3D are a QCalc Pro feature', '3D のスライダーは QCalc Pro の機能です') }),
          tapButton({ class: 'btn sl-pro', text: tr('t.about-qcalc-pro.bc5f07', 'About QCalc Pro', 'QCalc Pro について') }, () => proGate('sliders3d'))));
        return;
      }
      for (const l of letters) { box.append(row(l)); show(l); }
      playShown();
    };
    S.refresh = () => { const l = S.letters; S.letters = []; S.set(l); };
    return S;
  }
  // 2D: one drawing at a time; values moved while one is drawn are drawn after it (the newest)
  function sliderRedraw2d(final) {
    P.slFinal = P.slFinal || final;
    if (P.slJob) { P.slAgain = true; return P.slJob; }
    P.slJob = (async () => {
      try {
        do {
          P.slAgain = false;
          const fin = P.slFinal; P.slFinal = false;
          P.mark = null; if (P.tip) P.tip.style.display = 'none';
          setItems(P.itemsText !== undefined ? P.itemsText : P.ta.value);
          P.slDraws = (P.slDraws || 0) + 1;
          // (what is shown: the view stays while a slider moves; when it stops, the graph fits the view to itself again
          // unless the view was moved or zoomed by hand)
          const v = P.view;
          if (fin && !P.viewByUser) await compute(...P.xr(), false, false);
          else if (v && P.exprs.length) { const pad = (v.x1 - v.x0) * 0.5; await compute(engineNum(v.x0 - pad), engineNum(v.x1 + pad), true, !fin); }
          else await compute(...P.xr(), !!v, !fin);
        } while (P.slAgain);
      } finally { P.slJob = null; } // await-ok: the mark of this redraw, let go when it ends
    })();
    return P.slJob;
  }
  // The moving picture (GIF) of a slider (QCalc Pro): its value from the start to the end of its range and back, drawn
  // frame by frame with the value under the graph; at most GIF_W pixels wide and 2 MB.
  async function sliderGif(l, cfg) {
    if (cfg.busy()) return;
    cfg.busy(true);
    toast(tr('t.making-the-moving-picture.07ed71', 'Making the animation…', '動く画像を作っています…'), 3000);
    const key = cfg.key, o0 = sliderOf(key, l), keep = o0.v, typed0 = !!o0.typed;
    const N = 20, frames = [];
    try {
      for (let f = 0; f <= N; f++) {
        const o = sliderOf(key, l);
        o.v = o.min + (o.max - o.min) * f / N; o.typed = false;
        sliderSet(key, l, o, false);
        await cfg.redraw(false);
        await new Promise((r) => requestAnimationFrame(() => r()));
        frames.push(cfg.capture(l + ' = ' + sliderShown(o)));
      }
      const all = frames.concat(frames.slice(1, -1).reverse());
      const c0 = all[0];
      let out = null;
      for (let w = Math.min(GIF_W, c0.width); w >= 160 && !out; w = Math.round(w * 0.75)) {
        const h = Math.round(c0.height * w / c0.width), small = el('canvas'); small.width = w; small.height = h;
        const g = small.getContext('2d'), data = [];
        for (const q of all) { g.drawImage(q, 0, 0, w, h); data.push(g.getImageData(0, 0, w, h).data); }
        const bytes = gifEncode(data, w, h, 8);
        if (bytes.length <= GIF_MAX) {
          let bin = '';
          for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
          out = 'data:image/gif;base64,' + btoa(bin);
          cfg.canvas().dataset.gif = JSON.stringify({ w, h, frames: data.length, bytes: bytes.length, letter: l });
        }
      }
      if (out) shareData(out, 'image/gif', cfg.words() + ' — QCalc');
      else toast(tr('t.the-moving-picture-would-be.169cb9', 'The animation would be too large', '動画（GIF）が大きくなりすぎます'), 2500);
    } finally {
      const o = sliderOf(key, l); o.v = keep; o.typed = typed0; sliderSet(key, l, o, true);
      cfg.busy(false);
      cfg.box().set(cfg.box().letters);
      cfg.redraw(true);
    }
  }
  // a frame of the 2D graph: the canvas with a band under it for the value of the slider
  function frameWithBand(canvas, text) {
    const W = canvas.width, H = canvas.height, s = W / (canvas.clientWidth || W), band = Math.round(28 * s);
    const c = el('canvas'); c.width = W; c.height = H + band;
    const g = c.getContext('2d'), cs = getComputedStyle(document.documentElement);
    g.fillStyle = cs.getPropertyValue('--plot-bg').trim() || '#fff'; g.fillRect(0, 0, W, H + band);
    g.drawImage(canvas, 0, 0);
    g.fillStyle = cs.getPropertyValue('--surface').trim() || '#f4f6fa'; g.fillRect(0, H, W, band);
    g.fillStyle = cs.getPropertyValue('--text').trim() || '#111'; g.textBaseline = 'middle'; g.textAlign = 'left';
    g.font = '600 ' + Math.round(14 * s) + 'px system-ui, sans-serif';
    g.fillText(text, 10 * s, H + band / 2);
    return c;
  }
  // the length (and the area: polar, or a parametric line that closes) of a parametric or polar line, by the engine:
  // polar area ½∫r² dθ, length ∫√(r² + r′²) dθ; parametric length ∫√(x′² + y′²) dt, area |½∫(x y′ − y x′) dt|
  const closedCurve = (C) => {
    const pts = []; for (let i = 0; i < (C.xs || []).length; i++) if (C.xs[i] !== null) pts.push([C.xs[i], C.ys[i]]);
    if (pts.length < 3) return false;
    const b = curvesBoxOf(C), size = Math.max(b.x1 - b.x0, b.y1 - b.y0) || 1;
    return Math.hypot(pts[0][0] - pts[pts.length - 1][0], pts[0][1] - pts[pts.length - 1][1]) < size * 1e-3;
  };
  // whether a sampled line crosses or touches itself (then the formula of the area, ½∮(x dy − y dx), adds the loops
  // with their directions, 0 for a figure eight, and counts twice what is gone round twice: no area is given)
  // ((1.18.1) crossOnly: two pieces that cross, not a point come back to, as the cusp of the cardioid: for the solid of a
  // line, whose region stays clear there)
  // ((1.18.3) the points where a line crosses itself (two segments crossing, as crossesItself finds them): [{ x, y }], or null for
  // more than 64 (a line that crosses itself all over)
  function selfCrossings(C) {
    const pts = []; for (let i = 0; i < (C.xs || []).length; i++) if (C.xs[i] !== null) pts.push([C.xs[i], C.ys[i]]);
    const n = pts.length, out = [];
    if (n < 4) return out;
    const b = curvesBoxOf(C), size = Math.max(b.x1 - b.x0, b.y1 - b.y0) || 1, eps = size * 1e-7;
    const G = 64, cell = size / G * 1.0001, segs = new Map();
    const orient = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
    const seen = new Set();
    for (let i = 0; i < n - 1; i++) {
      const p = pts[i], q = pts[i + 1];
      const i0 = Math.floor((Math.min(p[0], q[0]) - b.x0) / cell), i1 = Math.floor((Math.max(p[0], q[0]) - b.x0) / cell);
      const j0 = Math.floor((Math.min(p[1], q[1]) - b.y0) / cell), j1 = Math.floor((Math.max(p[1], q[1]) - b.y0) / cell);
      if ((i1 - i0 + 1) * (j1 - j0 + 1) > 400) continue;
      for (let a = i0; a <= i1; a++) for (let c = j0; c <= j1; c++) {
        const k = a + ',' + c;
        const l = segs.get(k) || []; segs.set(k, l);
        for (const j of l) {
          if (i - j < 2 || (j === 0 && i === n - 2) || seen.has(j + ':' + i)) continue;
          const r = pts[j], s2 = pts[j + 1];
          const d1 = orient(r, s2, p), d2 = orient(r, s2, q), d3 = orient(p, q, r), d4 = orient(p, q, s2);
          if (((d1 > eps * size && d2 < -eps * size) || (d1 < -eps * size && d2 > eps * size)) && ((d3 > eps * size && d4 < -eps * size) || (d3 < -eps * size && d4 > eps * size))) {
            seen.add(j + ':' + i);
            const f = d1 / (d1 - d2);
            out.push({ x: p[0] + f * (q[0] - p[0]), y: p[1] + f * (q[1] - p[1]) });
            if (out.length > 64) return null;
          }
        }
        l.push(i);
      }
    }
    // (one crossing found in two cells of the grid, or by two pairs of segments around one point: once)
    const one = [];
    for (const p of out) if (!one.some((o) => Math.hypot(o.x - p.x, o.y - p.y) <= size * 1e-3)) one.push(p);
    return one;
  }
  function crossesItself(C, crossOnly) {
    const pts = []; for (let i = 0; i < (C.xs || []).length; i++) if (C.xs[i] !== null) pts.push([C.xs[i], C.ys[i]]);
    const n = pts.length;
    if (n < 4) return false;
    const b = curvesBoxOf(C), size = Math.max(b.x1 - b.x0, b.y1 - b.y0) || 1, eps = size * 1e-7;
    const G = 64, cell = size / G * 1.0001;
    const key = (x, y) => Math.floor((x - b.x0) / cell) + ',' + Math.floor((y - b.y0) / cell);
    const grid = new Map();
    const last = Math.hypot(pts[0][0] - pts[n - 1][0], pts[0][1] - pts[n - 1][1]) < size * 1e-3 ? n - 1 : n; // (the end on the start: once)
    // a point come back to (away from its neighbours along the line: ((2.3.0, NG-267) by the length between them and not by their number: near the
    // cusps of the astroid (cos³ t, sin³ t) the points are close together, and it "crossed itself")
    const L = [0]; for (let i = 1; i < n; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    for (let i = 0; i < last && !crossOnly; i++) {
      const k = key(pts[i][0], pts[i][1]);
      const l = grid.get(k) || []; grid.set(k, l);
      for (const j of l) if (i - j > 2 && L[i] - L[j] > size * 1e-2 && (last === n || L[n - 1] - L[i] + L[j] > size * 1e-2) && Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]) < size * 1e-4) return true;
      l.push(i);
    }
    // two segments that cross
    const segs = new Map();
    const orient = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
    for (let i = 0; i < n - 1; i++) {
      const p = pts[i], q = pts[i + 1];
      const i0 = Math.floor((Math.min(p[0], q[0]) - b.x0) / cell), i1 = Math.floor((Math.max(p[0], q[0]) - b.x0) / cell);
      const j0 = Math.floor((Math.min(p[1], q[1]) - b.y0) / cell), j1 = Math.floor((Math.max(p[1], q[1]) - b.y0) / cell);
      if ((i1 - i0 + 1) * (j1 - j0 + 1) > 400) continue; // (a jump across the picture)
      for (let a = i0; a <= i1; a++) for (let c = j0; c <= j1; c++) {
        const k = a + ',' + c;
        const l = segs.get(k) || []; segs.set(k, l);
        for (const j of l) {
          if (i - j < 2 || (j === 0 && i === n - 2)) continue;
          const r = pts[j], s2 = pts[j + 1];
          const d1 = orient(r, s2, p), d2 = orient(r, s2, q), d3 = orient(p, q, r), d4 = orient(p, q, s2);
          if (((d1 > eps * size && d2 < -eps * size) || (d1 < -eps * size && d2 > eps * size)) && ((d3 > eps * size && d4 < -eps * size) || (d3 < -eps * size && d4 > eps * size))) return true;
        }
        l.push(i);
      }
    }
    return false;
  }
  // (1.18.2) the share of the length of a line that lies on another part of it (within 2/10 000 of its size, away from it along the
  // line by more than 1/100 of its size, so that the two sides of a cusp, as that of the cardioid, do not count): about 1 for a
  // line drawn twice over, 0 for one that does not go over itself
  // ((2.3.0, NG-245) How a polar line covers the plane around the origin. In the direction φ it lies at r(φ), −r(φ + π), r(φ + 2π) …, those of its
  // range; the integral of r²/2 counts each. twice: the share of the directions in which two of them are the same point (r = cos θ on 0 … 2π is
  // its circle twice). over: the share of the integral that is counted more than once (the inner loop of r = 1 + 2 cos θ, a spiral of two
  // turns). parts: the pieces [from, to] of θ whose sectors are the region inside, each part of it once: the outermost point of each direction.
  // From the samples, so that no line is taken for another one that only touches it: the petals of r = sin 2θ touch each other at the origin
  // (overlapShare looked at the distance alone there: 1.4 % of the line, refused, NG-245). null: too few samples, or their θ is not known
  function polarCover(C) {
    const T = C.ts, V = C.rs, n = T && V ? T.length : 0;
    if (n < 4 || V.length !== n) return null;
    const lo = T[0], hi = T[n - 1], big = V.reduce((m, r) => Math.max(m, r === null ? 0 : Math.abs(r)), 0), step = (hi - lo) / (n - 1);
    if (!(big > 0) || !(hi > lo) || hi - lo > 200) return null;
    const at = (t) => {
      if (t < lo || t > hi) return null;
      let a = 0, b = n - 1;
      while (b - a > 1) { const m = (a + b) >> 1; if (T[m] <= t) a = m; else b = m; }
      const ra = V[a], rb = V[b], f = (t - T[a]) / (T[b] - T[a]);
      return f <= 0 ? ra : f >= 1 ? rb : ra === null || rb === null ? null : ra + (rb - ra) * f;
    };
    // the points in the direction φ, away from the origin: [k, r], θ = φ + kπ; the outermost first
    const points = (phi) => {
      const out = [];
      for (let k = Math.ceil((lo - phi) / Math.PI - 1e-9); phi + k * Math.PI <= hi + 1e-9; k++) {
        const r = at(Math.min(hi, Math.max(lo, phi + k * Math.PI)));
        if (r !== null && (k % 2 ? -r : r) > 0) out.push([k, Math.abs(r)]);
      }
      return out.sort((p, q) => q[1] - p[1] || p[0] - q[0]);
    };
    const far = (phi) => { const p = points(phi); return p.length ? p[0][0] : null; };
    const M = Math.min(7200, Math.max(1440, Math.ceil(2 * Math.PI / step))), h = 2 * Math.PI / M, from = lo + h / 3, near = Math.max(5e-4, 2 * step * step); // (near: the samples are joined by straight lines)
    let all = 0, more = 0, seen = 0, same = 0, k0 = far(from), start = from;
    const found = [], parts = [];
    const end = (k, a, b) => { if (k !== null && b > a) found.push([Math.max(lo, a + k * Math.PI), Math.min(hi, b + k * Math.PI)]); };
    for (let i = 0; i < M; i++) {
      const phi = from + i * h, p = points(phi);
      p.forEach(([, r], j) => { all += r * r; if (j) more += r * r; });
      if (p.length) { seen++; if (p.some(([, r], j) => j && r > big * 1e-3 && p[j - 1][1] - r < big * near)) same++; }
      const k1 = far(phi + h);
      if (k1 === k0) continue;
      let a = phi, b = phi + h;
      for (let s = 0; s < 45; s++) { const m = (a + b) / 2; if (far(m) === k0) a = m; else b = m; }
      end(k0, start, a);
      start = b; k0 = k1; // (a third one between the two, in less than a step: left out, less than a step of it)
    }
    end(k0, start, from + 2 * Math.PI);
    // (in order, two that go on from each other as one: the turn begins a little after lo)
    for (const [p, q] of found.sort((x, y) => x[0] - y[0])) { const l = parts[parts.length - 1]; if (l && Math.abs(l[1] - p) < 1e-7) l[1] = q; else if (q > p) parts.push([p, q]); }
    return { twice: seen ? same / seen : 0, over: all > 0 ? more / all : 0, parts, area: (all - more) * h / 2 };
  }
  function overlapShare(C) {
    const cover = C.kind === 'polar' ? polarCover(C) : null;
    if (cover) return cover.twice;
    const pts = [];
    for (let i = 0; i < (C.xs || []).length; i++) if (C.xs[i] !== null && isFinite(C.xs[i]) && isFinite(C.ys[i])) pts.push([C.xs[i], C.ys[i]]);
    const n = pts.length;
    if (n < 4) return 0;
    const b = curvesBoxOf(C), size = Math.max(b.x1 - b.x0, b.y1 - b.y0) || 1, tol = size * 2e-4, apart = size * 0.01;
    const L = [0];
    for (let i = 1; i < n; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const total = L[n - 1];
    if (!(total > 0)) return 0;
    const closed = Math.hypot(pts[0][0] - pts[n - 1][0], pts[0][1] - pts[n - 1][1]) < size * 1e-3;
    const along = (i, k) => { const d = Math.abs(L[i] - L[k]); return closed ? Math.min(d, total - d) : d; };
    const G = 64, cell = size / G * 1.0001, grid = new Map(), gx = (x) => Math.floor((x - b.x0) / cell), gy = (y) => Math.floor((y - b.y0) / cell);
    for (let j = 0; j < n - 1; j++) {
      const p = pts[j], q = pts[j + 1], i0 = gx(Math.min(p[0], q[0])), i1 = gx(Math.max(p[0], q[0])), j0 = gy(Math.min(p[1], q[1])), j1 = gy(Math.max(p[1], q[1]));
      if ((i1 - i0 + 1) * (j1 - j0 + 1) > 400) continue; // (a jump across the picture)
      for (let a = i0; a <= i1; a++) for (let c = j0; c <= j1; c++) { const k = a + ',' + c; const l = grid.get(k); if (l) l.push(j); else grid.set(k, [j]); }
    }
    const on = new Uint8Array(n);
    for (let i = 0; i < n; i++) {
      const [px, py] = pts[i], cx = gx(px), cy = gy(py);
      let hit = false;
      for (let a = cx - 1; a <= cx + 1 && !hit; a++) for (let c = cy - 1; c <= cy + 1 && !hit; c++) {
        for (const j of grid.get(a + ',' + c) || []) {
          if (along(i, j) <= apart || along(i, j + 1) <= apart) continue;
          const [ax, ay] = pts[j], [bx, by] = pts[j + 1], dx = bx - ax, dy = by - ay, l2 = dx * dx + dy * dy;
          const f = l2 > 0 ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l2)) : 0;
          if (Math.hypot(px - ax - f * dx, py - ay - f * dy) <= tol) { hit = true; break; }
        }
      }
      on[i] = hit ? 1 : 0;
    }
    let lap = 0;
    for (let i = 0; i + 1 < n; i++) if (on[i] && on[i + 1]) lap += L[i + 1] - L[i];
    return lap / total;
  }
  // the expression of the area inside a polar line whose integral over the whole range is not it: the sum over the parts of polarCover. Where r
  // stops being real (the lemniscate r = √(cos 2θ)) the end lies between two samples: looked for with finer ones. null: the whole range will do
  async function polarAreaParts(C, R, cover) {
    const gaps = C.rs.some((r) => r === null);
    if (!cover || !cover.parts.length || cover.parts.length > 48 || (!gaps && cover.over < 1e-9)) return null;
    const T = C.ts, step = (T[T.length - 1] - T[0]) / (T.length - 1), big = C.rs.reduce((m, r) => Math.max(m, r === null ? 0 : Math.abs(r)), 0);
    const edge = async (t, dir) => { // the last θ from t on with r real
      const i = T.findIndex((x) => Math.abs(x - t) < step * 1e-6);
      if (i < 0 || !(i + dir in T) || C.rs[i] === null || C.rs[i + dir] !== null) return t;
      let a = t, w = Math.abs(T[i + dir] - t); // (the samples are not evenly spaced)
      for (let k = 0; k < 3; k++) {
        const s = await Bridge.send('plot', { exprs: [C.r], min: engineNum(dir > 0 ? a : a - w), max: engineNum(dir > 0 ? a + w : a), steps: 200, var: 't', opts: engineOpts.shown({ angle: 'rad' }), timeout: 6000 }), q = s.ok && s.series && s.series[0];
        if (!q || !q.x.length) return a;
        const at = dir > 0 ? q.y.map((y, j) => j) : q.y.map((y, j) => q.y.length - 1 - j);
        let last = -1;
        for (const j of at) { if (q.y[j] === null) break; last = j; }
        if (last < 0) return a;
        if (Math.abs(q.y[last]) > big * 1e3) return NaN; // (it grows without end there: a pole, not the end of the real values)
        const next = q.x[last + dir];
        a = q.x[last];
        if (next === undefined) return a;
        w = Math.abs(next - a);
      }
      return a;
    };
    const out = [];
    for (const [a, b] of cover.parts) {
      const p = gaps ? await edge(a, -1) : a, q = gaps ? await edge(b, 1) : b;
      if (!isFinite(p) || !isFinite(q)) return null;
      out.push(`integrate((${R})^2 / 2, ${engineNum(p)}, ${engineNum(q)})`);
    }
    return out.join(' + ');
  }
  function curvesBoxOf(C) { let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity; for (let i = 0; i < C.xs.length; i++) { if (C.xs[i] === null) continue; x0 = Math.min(x0, C.xs[i]); x1 = Math.max(x1, C.xs[i]); y0 = Math.min(y0, C.ys[i]); y1 = Math.max(y1, C.ys[i]); } return { x0, x1, y0, y1 }; }
  async function curveValue(C, what, out) {
    const [a, b] = tRange(C.kind).map((s) => normalizeExpr.typed(String(s)));
    // (t is a unit, tonne, for the engine's calculations: x here; also after a number, as in sin(2t), not inside a name)
    const sub = (e) => QalcCore.vars.asX(e, 't');
    let expr;
    if (C.kind === 'polar') { const R = sub(C.r); expr = what === 'area' ? `integrate((${R})^2 / 2, ${a}, ${b})` : `integrate(sqrt((${R})^2 + (diff(${R}, x))^2), ${a}, ${b})`; }
    else { const X = sub(C.x), Y = sub(C.y); expr = what === 'area' ? `abs(integrate(((${X}) × diff(${Y}, x) − (${Y}) × diff(${X}, x)) / 2, ${a}, ${b}))` : `integrate(sqrt(diff(${X}, x)^2 + diff(${Y}, x)^2), ${a}, ${b})`; }
    if (what === 'area' && C.kind === 'param' && crossesItself(C)) { out.textContent = tr('t.area-the-line-crosses-itself.079247', 'Area: the curve crosses itself, so no area is given', '面積：曲線が自分自身と交わるため、求められません'); return; }
    // ((2.2.1, GR-1) nor of a line drawn over itself: r = cos θ on 0 … 2π is its circle twice, and the integral twice its area)
    if (what === 'area' && overlapShare(C) > 0.01) { out.textContent = tr('t.area.2745de', 'Area', '面積') + ': ' + tr('t.the-line-goes-over-itself-so.af4782', 'The curve goes over itself, so the region inside it is not clear', '曲線が自分自身と重なるため、内側の領域が決まりません'); return; }
    out.textContent = tr('t.calculating.c57377', 'Calculating…', '計算中…');
    const cover = what === 'area' && C.kind === 'polar' ? polarCover(C) : null, parts = cover ? await polarAreaParts(C, sub(C.r), cover) : null;
    if (parts) expr = parts;
    const r = await Bridge.send('calc', { expr, opts: engineOpts.value({ angle: 'rad', grouping: false }, what === 'len' || parts ? { approx: 'approx', precision: 12 } : {}), timeout: 5000 });
    const k = kindOf(r), found = k.kind === 'value' ? numberOr(QalcCore.answer.numberOf(k), NaN, () => NaN) : NaN;
    // ((2.3.0, NG-268) the engine's value against the drawn line; where they do not agree, or it has none, by numbers: r = 2 + sgn(sin θ) had the
    // area π and not 5π, and the length of (t, |t|) could not be calculated)
    const own = k.kind === 'absent' && k.why !== 'late' ? null : await P.lineShape.curveOwn(C, what, cover, found, C.kind === 'polar' ? [sub(C.r)] : [sub(C.x), sub(C.y)], a, b, expr);
    const name = what === 'area' ? tr('t.area.2745de', 'Area', '面積') : tr('t.length.3bade3', 'Length', '長さ');
    out.textContent = own && (own.inf || isFinite(own.v)) ? (own.inf ? name + tr('t.x.ceca32', ': ', '：') + tr('t.infinite.1937d7', 'infinite', '無限大') : shortValue(name, engineNum(own.v), true)) : own || k.kind !== 'value' ? name + (k.kind === 'absent' ? ': ' + Bridge.noAnswer(k.why) : tr('t.could-not-be-calculated.03860e', ': could not be calculated', '：計算できませんでした')) : shortValue(name, r.result, r.approx) + (parts && cover.over > 1e-9 ? ' ' + tr('t.a-part-inside-it-twice-is.53c315', '(a part inside it twice is counted once)', '（2 重に囲まれた所は 1 回だけ数えました）') : ''); // await-ok: only its own out, an element of the row of this drawing (curveToolsChanged makes the rows again for each drawing)
  }
  function curveToolsChanged() {
    const box = P.curveTools;
    if (!box) return;
    box.textContent = '';
    if (P.toolsNote) {
      P.toolsNote.hidden = !(P.curves && P.curves.length);
      P.toolsNote.textContent = (P.curves || []).some((c) => c.kind !== 'implicit')
        ? tr('t.the-tools-below-are-for.35b156', 'The tools below are for curves y = f(x): parametric and polar curves have their length and area above', '下の道具は y = f(x) の線に使えます（媒介変数・極座標・陰関数の線には使えません。媒介変数と極座標の長さと面積は上のボタンで出せます）')
        : tr('t.the-tools-below-are-for.831f50', 'The tools below are for curves y = f(x), not for parametric, polar or implicit curves', '下の道具は y = f(x) の線に使えます（媒介変数・極座標・陰関数の線には使えません）');
    }
    for (const C of (P.curves || []).filter((c) => c.kind !== 'implicit')) {
      if (!(C.xs || []).some((x) => x !== null)) continue;
      const row = el('div', { class: 'ct-row' }, el('span', { class: 'ct-name', style: '--c:' + C.color, text: clip(toDisplay(C.text), 30) }));
      const outs = el('div', { class: 'ct-outs', 'aria-live': 'polite' });
      const add = (label, what, aria) => {
        const out = el('div', { class: 'ct-out' });
        row.append(tapButton({ class: 'btn ct-btn', text: label, 'aria-label': aria }, () => { if (!out.parentNode) outs.append(out); curveValue(C, what, out); }));
      };
      add(tr('t.length.3bade3', 'Length', '長さ'), 'len', trf('t.length-of.6b0c01', 'Length of {0}', '{0}の長さ', toDisplay(C.text)));
      if (C.kind === 'polar' || closedCurve(C)) add(tr('t.area.2745de', 'Area', '面積'), 'area', trf('t.area-inside.fe6d45', 'Area inside {0}', '{0}が囲む面積', toDisplay(C.text)));
      box.append(row, outs);
    }
  }
  async function computeCurves(min, max, quick) {
    const C = P.curves || [];
    for (const c of C) { c.error = ''; if (c.kind === 'param' || c.kind === 'polar') await sampleCurve(c); if (P.curves !== C) return; } // ((2.2.1, GR-2) other lines meanwhile: their own run draws them)
    const imp = C.filter((c) => c.kind === 'implicit');
    if (imp.length) {
      const lo = P.view ? 0 : numberOr(await askNumber(min), NaN, () => NaN), hi = P.view ? 0 : numberOr(await askNumber(max), NaN, () => NaN);
      if (P.curves !== C) return;
      // ((2.2.1, GR-3) the range typed from its larger end: turned round, as for y = f(x))
      const win = P.view ? implicitWindow() : implicitWindow(Math.min(lo, hi), Math.max(lo, hi));
      await computeImplicit(imp, win, quick);
    }
  }
  // the box of the parametric and polar lines, and the windows of the implicit ones
  function curvesBox() {
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const C of P.curves || []) {
      if (C.kind === 'implicit') { if (C.win) { x0 = Math.min(x0, C.win.x0); x1 = Math.max(x1, C.win.x1); y0 = Math.min(y0, C.win.y0); y1 = Math.max(y1, C.win.y1); } continue; }
      for (let i = 0; i < (C.xs || []).length; i++) { const x = C.xs[i], y = C.ys[i]; if (x === null) continue; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    }
    return isFinite(x0) && isFinite(y0) ? { x0, x1, y0, y1 } : null;
  }
  function drawCurves(g, sx, sy) {
    for (const C of P.curves || []) {
      g.strokeStyle = C.color; g.lineWidth = 2.2; g.lineJoin = 'round'; g.lineCap = 'round';
      g.beginPath();
      if (C.kind === 'implicit') {
        const s = C.segs || [];
        for (let q = 0; q < s.length; q += 4) { g.moveTo(sx(s[q]), sy(s[q + 1])); g.lineTo(sx(s[q + 2]), sy(s[q + 3])); }
      } else {
        let pen = false;
        for (let i = 0; i < (C.xs || []).length; i++) {
          if (C.xs[i] === null) { pen = false; continue; }
          const px = sx(C.xs[i]), py = sy(C.ys[i]);
          if (pen) g.lineTo(px, py); else g.moveTo(px, py);
          pen = true;
        }
      }
      g.stroke();
    }
  }
  // the point of a line nearest to a tap (in parts of the view): { dist, x, y, color, expr, t? }
  function nearestCurvePoint(d) {
    let best = null;
    const v = P.view, w = v.x1 - v.x0, h = v.y1 - v.y0;
    const consider = (x, y, C, t) => { const dx = (x - d.x) / w, dy = (y - d.y) / h, dist = dx * dx + dy * dy; if (!best || dist < best.dist) best = { dist, x, y, color: C.color, expr: C.text, t, kind: C.kind }; };
    for (const C of P.curves || []) {
      if (C.kind === 'implicit') { const s = C.segs || []; for (let q = 0; q < s.length; q += 4) consider((s[q] + s[q + 2]) / 2, (s[q + 1] + s[q + 3]) / 2, C); }
      else for (let i = 0; i < (C.xs || []).length; i++) if (C.xs[i] !== null) consider(C.xs[i], C.ys[i], C, C.ts[i]);
    }
    return best;
  }
  function openPlot() {
    // (D6: a solid of "Shapes" in the 3D graph ends when the graph is opened for something else)
    if (Q3.model && !Q3.opening3d) endModel3d(false);
    // ((2.2.1, WW-5) a graph made with other settings (the angle unit …) is drawn again when it is opened again
    if (panels.plot) { P.fresh(); Q3.fresh(); }
    const p = panel('plot', tr('t.graph.9a7405', 'Graph', 'グラフ'), (p) => {
      // (D6: and when the graph is closed: "← Back to the shape" and Back)
      // (feature/ratings: and the 3D view is left, which ends the free trial)
      p.onClose = () => { if (Q3.model) endModel3d(false); if (mode3d) { mode3d = false; left3d(); } };
      // 2D (y = f(x)) and 3D (z = f(x, y)); the last one used is shown
      const b2 = el('button', { text: tr('t.2d-y-f-x.229535', '2D  y = f(x)', '2D　y = f(x)') }), b3 = el('button', { text: tr('t.3d-z-f-x-y.2f785b', '3D  z = f(x, y)', '3D　z = f(x, y)') });
      const f2 = el('div', { class: 'plot-mode' }), f3 = build3d();
      let started2d = false, mode3d = false;
      // "?" of the graph: the section of what is open (the solid, the area, "Volume and surface")
      p.help = () => {
        // ((2.0.0, group 6) a model of the CAD tool: the section of its 3D view, given by the link (cad.js: open3d))
        if (!f3.hidden) return Q3.model ? ((Q3.link && Q3.link.help) || 'shapes-3d') : f3.querySelector('.vol-toggle.on') ? 'volume-3d' : 'graph-3d';
        const U = P.areaUI;
        if (U && U.rev && !U.rev.box.hidden) return 'solid';
        if (U && U.areaOpen) return 'area-length';
        return 'graph-2d';
      };
      const setMode = (m) => {
        // (feature/ratings: Pro, or the free trial of 3D going on)
        if (m === '3d' && !can3d()) m = '2d';
        const left = mode3d && m !== '3d';
        mode3d = m === '3d';
        if (mode3d && !Q3.shownAt) Q3.shownAt = clock.now();
        if (left) left3d();
        store.persist('qalc.plot.mode', m);
        b2.classList.toggle('on', m === '2d'); b3.classList.toggle('on', m === '3d');
        b2.setAttribute('aria-pressed', String(m === '2d')); b3.setAttribute('aria-pressed', String(m === '3d'));
        f2.hidden = m !== '2d'; f3.hidden = m !== '3d';
        if (m === '3d') { Q3.start(); return; }
        if (started2d) { draw(); return; }
        started2d = true;
        if (store.get('qalc.plot.ok', true)) setTimeout(() => compute(...P.xr()), 260);
        else msg.textContent = tr('t.press-draw-to-draw-the-graph.8a474d', 'Press "Draw" to draw the graph', '「描画」を押すとグラフを描きます');
      };
      b2.addEventListener('click', () => setMode('2d'));
      b3.dataset.pro = '';
      b3.addEventListener('click', () => {
        if (!open3dOk(tr('t.3d-graphs-are-a-qcalc-pro.ee2039', '3D graphs are a QCalc Pro feature', '3D グラフは QCalc Pro の機能です'))) return;
        setMode('3d');
      });
      const ta = el('textarea', { 'data-bk': 'cfx', rows: 2, placeholder: tr('t.functions-one-per-line.53b8ac', 'Functions (one per line, variable x)', '関数（1行に1つ、変数は x）'), spellcheck: 'false', autocapitalize: 'off' });
      ta.value = store.kept('qalc.plot.exprs', 'sin(x)\nx^2/10');
      const xmin = el('input', { 'data-bk': 'cval', value: store.kept('qalc.plot.min', '-10'), inputmode: 'text', autocapitalize: 'off', 'aria-label': tr('t.graph-x-from.4460db', 'Graph: x from', 'グラフの x の始め') });
      const xmax = el('input', { 'data-bk': 'cval', value: store.kept('qalc.plot.max', '10'), inputmode: 'text', autocapitalize: 'off', 'aria-label': tr('t.graph-x-to.916310', 'Graph: x to', 'グラフの x の終わり') });
      // (1.15.0) the kind of the lines (that of the first line, told from its form; a tap on another kind puts its example
      // in the box, with Undo), and the range row for x, t (parametric) or θ (polar), each kept apart
      const rangeLbl = el('span', { text: tr('t.x.925900', 'x:', 'x：') });
      const kindSeg = el('div', { class: 'seg mini plot-kinds', role: 'group', 'aria-label': tr('t.kind-of-line.5a9bee', 'Kind of curve', '線の種類') });
      const kindBtns = {};
      const KIND_EX = { fx: 'sin(x)', param: 'x = cos(t), y = sin(2t)', polar: 'r = 1 + cos(θ)', implicit: 'x^2 + y^2 = 4' };
      const KIND_PH = () => ({ fx: tr('t.functions-one-per-line.53b8ac', 'Functions (one per line, variable x)', '関数（1行に1つ、変数は x）'), param: tr('t.x-y-variable-t.d40fd4', 'x = …, y = … (variable t)', 'x = …, y = …（変数は t）'), polar: tr('t.r-variable-or-t.c67034', 'r = … (variable θ or t)', 'r = …（変数は θ か t）'), implicit: tr('t.an-equation-in-x-and-y-as-x.bfadd2', 'An equation in x and y, as x^2 + y^2 = 4', 'x と y の式の等式（例：x^2 + y^2 = 4）') });
      const rangeOf = (k) => (k === 'param' || k === 'polar' ? k : 'x');
      let rangeVar = 'x';
      const syncKind = (force) => {
        const k = boxKind(ta.value);
        for (const id of KIND_IDS) { kindBtns[id].classList.toggle('on', id === k); kindBtns[id].setAttribute('aria-pressed', String(id === k)); }
        const rv = rangeOf(k);
        if (rv !== rangeVar || force) {
          if (rv !== rangeVar) {
            if (rangeVar === 'x') { store.persist('qalc.plot.min', xmin.value); store.persist('qalc.plot.max', xmax.value); }
            else { store.persist('qalc.plot.' + rangeVar + '.min', xmin.value); store.persist('qalc.plot.' + rangeVar + '.max', xmax.value); }
          }
          rangeVar = rv;
          const ab = rv === 'x' ? [store.kept('qalc.plot.min', '-10'), store.kept('qalc.plot.max', '10')] : tRange(rv);
          xmin.value = String(ab[0]); xmax.value = String(ab[1]); // (kept as typed, in the number format: BG14)
        }
        const v = rv === 'param' ? 't' : rv === 'polar' ? 'θ' : 'x';
        rangeLbl.textContent = trf('t.x.1aa6c6', '{0}:', '{0}：', v);
        xmin.setAttribute('aria-label', trf('t.graph-from.d47db1', 'Graph: {0} from', 'グラフの {0} の始め', v)); xmax.setAttribute('aria-label', trf('t.graph-to.93a84c', 'Graph: {0} to', 'グラフの {0} の終わり', v));
        ta.placeholder = KIND_PH()[k];
      };
      // ((2.2.1, KD-1) its Undo, taken away when something is typed: until then it put the text of before over what was typed)
      let kindUndo = null;
      const chooseKind = (k) => {
        if (boxKind(ta.value) === k && ta.value.trim()) return;
        const before = ta.value;
        ta.value = toDisplay(KIND_EX[k]);
        syncKind();
        if (k !== 'fx') { P.equal = true; }
        go.click();
        if (before.trim()) toast.undo(tr('t.an-example-of-this-kind-is.29e7f3', 'An example of this kind is in the box', 'この種類の例を入れました'), 4000, { before, now: () => ta.value, put: (t) => { ta.value = t; syncKind(); go.click(); } });
        kindUndo = before.trim() ? $('#toast button') : null;
      };
      for (const k of KIND_IDS) {
        const b = el('button', { type: 'button', text: kindName(k), 'aria-pressed': 'false' });
        b.addEventListener('click', () => chooseKind(k));
        kindBtns[k] = b; kindSeg.append(b);
      }
      ta.addEventListener('input', () => { if (kindUndo) kindUndo.remove(); kindUndo = null; syncKind(); });
      // the range of x for the functions and the implicit lines (from the row when it is for x)
      P.xr = () => (rangeVar === 'x' ? [xmin.value, xmax.value] : [store.kept('qalc.plot.min', '-10'), store.kept('qalc.plot.max', '10')]).map((s) => normalizeExpr.typed(String(s)));
      P.syncKind = syncKind;
      const go = el('button', { class: 'btn primary', text: tr('t.draw.bfa50c', 'Draw', '描画') });
      // ((2.3.0) the calculator's keys (qc-keys.js), with the letters of the line the caret is in; an empty line: of the kind before
      xmin.dataset.fk = xmax.dataset.fk = ''; go.dataset.fkDo = '';
      let base = ta.dataset.fk = 'x y';
      ta.addEventListener('fk', () => {
        const at = ta.selectionStart || 0, t = ta.value.slice(ta.value.lastIndexOf('\n', at - 1) + 1).split('\n')[0], kind = t.trim() ? boxKind(t) : ta.value.trim() ? '' : 'fx';
        if (kind) base = kind === 'param' ? 't x y' : kind === 'polar' ? 'θ r' : 'x y';
        ta.dataset.fk = fkLetters(base, ta.value, false);
      });
      const canvas = el('canvas', { role: 'img', 'aria-label': tr('t.2d-graph.95acd2', '2D graph', '2D グラフ') });
      const tip = el('div', { class: 'plot-tip', 'aria-live': 'polite' });
      const ctl = el('div', { class: 'plot-ctl' },
        el('button', { text: '+', 'aria-label': tr('t.zoom-in.4fc05f', 'Zoom in', '拡大'), onclick: () => zoom(0.5) }),
        el('button', { text: '−', 'aria-label': tr('t.zoom-out.a4ae4b', 'Zoom out', '縮小'), onclick: () => zoom(2) }),
        el('button', { text: '⟲', 'aria-label': tr('t.back-to-the-entered-range.7fea31', 'Back to the entered range', '入力した範囲に戻す'), onclick: () => {
          P.view = null; P.mark = null; P.tip.style.display = 'none';
          compute(...P.xr());
        } }),
        // the same length for one unit on both axes (a circle stays round); kept for the next graphs
        P.eqBtn = el('button', { class: 'eq', text: '1:1', 'aria-label': tr('t.the-same-scale-on-the-x-and.d5c57c', 'The same scale on the x and y axes', 'x と y の目盛りの間隔をそろえる'), onclick: () => {
          P.equal = !P.equal;
          store.persist('qalc.plot.equal', P.equal);
          // ((1.16.2, B3) and for the functions drawn, when their 1:1 was kept with them: the choice made now)
          const kf = store.kept('qalc.plot.equalFor', null), drawn = (P.items || []).map((q) => q.text).join('\n');
          // ((1.18.1) and for parametric, polar and implicit lines alone, whose 1:1 is on unless turned off for them: equal2dFor)
          if ((kf && typeof kf === 'object' && kf.exprs === drawn) || ((P.items || []).length && P.items.every((q) => q.kind !== 'fx'))) store.persist('qalc.plot.equalFor', { exprs: drawn, on: P.equal });
          P.view = null; P.mark = null; P.tip.style.display = 'none';
          draw();
        } }),
        // 1.12.0 (B0): "Make a solid" with one tap: the shaded region turned around the x axis, the
        // volume at once (in the corner of the graph and below it); (BG20) and the solid in 3D at once (Pro):
        // revTo3d
        P.revBtn = el('button', { class: 'rev3d', type: 'button', 'aria-label': tr('t.turn-into-a-solid-shown-in.86d7e6', 'Turn into a solid (shown in 3D)', '回して立体にする（3D で表示）'), onclick: () => revTo3d() },
          el('span', { class: 'rev3d-i', 'aria-hidden': 'true', text: '⟳' }), el('small', { 'aria-hidden': 'true', text: '3D' })),
        // 1.12.0 (D4): a picture of the graph to the share sheet
        el('button', { class: 'share-g', text: '↗', 'aria-label': tr('t.share-a-picture-of-the-graph.b4dacc', 'Share a picture of the graph', 'グラフの画像を共有'), onclick: () => shareGraph2d() }));
      P.equal = P.equal || equal2dFor(ta.value);
      const wrap = el('div', { class: 'plot-wrap' }, canvas, ctl, tip);
      // (1.15.0) the sliders of the letters, under the graph
      P.sl = sliderBox({ key: SL_KEY2D, redraw: sliderRedraw2d,
        gif: (l) => sliderGif(l, { key: SL_KEY2D, redraw: sliderRedraw2d, busy: (b) => (b === undefined ? !!P.gifBusy : gifRoom(P.gifBusy = b)), capture: (t) => frameWithBand(P.canvas, t), canvas: () => P.canvas, words: () => legendWords(P.legend), box: () => P.sl }) });
      const legend = el('div', { class: 'legend' });
      const msg = el('div', { class: 'form-hint' });
      P.curveTools = el('div', { class: 'curve-tools' });
      P.toolsNote = el('div', { class: 'form-hint tools-note', hidden: true });
      f2.append(el('div', { class: 'plot-form' }, kindSeg, ta,
        el('div', { class: 'plot-range' }, rangeLbl, xmin, el('span', { text: tr('t.to.3a59c4', ' to ', ' 〜 ').trim() }), xmax, go)),
      wrap, P.sl.box, P.lessonBox = el('div', { class: 'lesson-box', hidden: true }, el('div', { class: 'lesson-note' }), el('div', { class: 'lesson-info' }), el('div', { class: 'lesson-how' })), legend, msg, P.curveTools, P.toolsNote, el('div', { class: 'tools' }, buildCalc2d(), buildArea2d(), buildMeasure2d()),
      P.cards = graphCards(false),
      el('div', { class: 'form-hint', text: tr('t.drag-to-move-pinch-to-zoom.2c4623', 'Drag to move, pinch to zoom, tap to show the coordinates. The functions are the same as on the calculator.', 'ドラッグで移動、2本指で拡大・縮小、タップで座標を表示します。式に使える関数は計算画面と同じです。') }));
      p.body.append(el('div', { class: 'seg', role: 'group', 'aria-label': tr('t.type-of-graph.3718c8', 'Type of graph', 'グラフの種類') }, b2, b3), f2, f3);
      P.canvas = canvas; P.tip = tip; P.legend = legend; P.msg = msg; P.wrap = wrap;
      P.ta = ta; P.go = go; P.setMode = setMode; P.xmin = xmin; P.xmax = xmax;
      // ((2.2.1, stage 3, K4) another number format: the box and the range written in it (as they are kept)
      store.onFormat('qalc.plot.exprs', () => ta.value, (v) => { ta.value = v; });
      store.onFormat('qalc.plot.min', () => xmin.value, (v) => { xmin.value = v; });
      store.onFormat('qalc.plot.max', () => xmax.value, (v) => { xmax.value = v; });
      // ((2.2.1, fix/random-walk-221, RW-8) what was typed is kept when its box is left, not only with "Draw": the app ended before it had the range of before
      const saveTyped = () => {
        const k = 'qalc.plot.' + (rangeVar === 'x' ? '' : rangeVar + '.');
        store.persist('qalc.plot.exprs', ta.value); store.persist(k + 'min', xmin.value); store.persist(k + 'max', xmax.value);
      };
      for (const x of [ta, xmin, xmax]) x.addEventListener('change', saveTyped);
      ta.addEventListener('input', () => P.fits.see());
      go.addEventListener('click', () => {
        if (P.sl) P.sl.stop(true);
        saveTyped();
        document.activeElement && document.activeElement.blur();
        // points and marks belong to the graph they were made for (a matrix, a form), not to one drawn by hand
        if (!P.keep) {
          P.points = null; P.marks = []; P.pending = null; P.guides = null;
          // the same scale of a sample (a circle) and the marked sample stay while the same functions
          // are drawn again with another range; other functions drop them (1.8.3)
          if (plotItems(ta.value, 6).map((q) => q.text).join('\n') !== (P.items || []).map((q) => q.text).join('\n')) { P.equal = equal2dFor(ta.value); if (P.cards) P.cards.clear(P.lesson && (P.lesson.life ? P.cards.life : P.cards.lessons)); }
        }
        P.keep = false;
        if (P.lesson && lessonKey(ta.value) !== lessonKey(toDisplay(sampleExprs(P.lesson).join('\n')))) { P.lesson = null; if (P.cards) P.cards.clear(); }
        setItems(ta.value); P.fits.made(0);
        P.view = null;
        P.mark = null; P.tip.style.display = 'none'; // the point that was tapped belongs to the graph before
        compute(...P.xr());
      });
      // ((2.2.1, the whole review of 12-21, WW-5) drawn again for other settings (P.fresh): the lines drawn, the view and the range of the
      // area kept ("Draw" would put the range of the area back to its own: 0..1 typed became −10..10); what was worked out on the graph
      // before (the marks of the zeros, a measure) goes, and the area and solid tools are worked out again from the new samples: their
      // crossing points too (they stayed those of radians, −3π … 3π, test-i4-fresh I4-03), the range kept (typedBase: as if typed after)
      P.drawAgain = async () => {
        P.marks = []; P.meas = null;
        if (P.calcUI) P.calcUI.out.textContent = '';
        if (P.measUI) { P.measUI.out.textContent = ''; P.measUI.info.textContent = ''; }
        const keep = !!P.view, was = P.sampleKey;
        // ((2.2.1, stage 2) compute takes its generation of the lane plot before its first wait: a newer drawing meanwhile leaves its view
        // and its area tools as they are)
        const job = compute(...P.xr(), keep), gen = P.drawGen.now();
        await job;
        if (!P.drawGen.current(gen)) return;
        // ((NG-606) not drawn (an end of the range that cannot be read, the time limit): the samples are still those of the other settings. Said, and nothing is worked
        // out from them: the area tools asked for the graph to be drawn again (P.fresh), which failed again, for ever, some 25 requests a second to the engine
        if (P.sampleKey === was && P.fresh.stale()) { areaNotDrawn(P.msg.textContent); return; }
        if (keep && !P.viewByUser) { P.view = null; draw(); } // (the view fitted to the new values, unless moved by hand)
        if (keep && P.areaUI && !P.areaUI.box.hidden) { P.areaUI.auto = true; P.areaUI.typedBase = { a: -1, b: -1 }; areaFunctionsChanged(); P.areaUI.typedBase = null; }
      };
      setupPlotGestures(wrap);
      window.addEventListener('resize', debounce(() => { draw(); draw3d(); }, 120));
      setItems(ta.value); P.fits.made(0);
      syncKind(true);
      // ⋯: the digits of the graph's values (area, length, solids, volume and surface area in 3D)
      digitsButton(p, 'graph');
      digitsRefresh.graph = () => {
        if (P.areaUI && !P.areaUI.box.hidden) computeArea(true);
        if (Q3.volUI && !Q3.volUI.box.hidden) volumeAndSurface(Q3.volUI.gen.next());
      };
      setMode(store.get('qalc.plot.mode', '2d') === '3d' ? '3d' : '2d');
    });
    return p;
  }
  // the graph of one function (a history line: "Draw a graph")
  // The 2D graph of functions from elsewhere (a history line, a form, a matrix). opts:
  //   range [min, max]   the range of x
  //   points [{x, y}]    points to draw (the rows of a matrix)
  //   marks [{x, label}] points on the first function to mark (x is an expression)
  //   area {a, b}        the area under the first function from a to b, shaded
  //   tangentAt a        the tangent of the first function at x = a
  //   roots true         the crossing points of the first two functions are marked
  function openPlotWith(exprs, opts) {
    opts = opts || {};
    P.lesson = opts.lesson || null; // ((1.18.0, ③) a lesson of "Learn by moving", or none)
    // another graph than the sample whose card is marked (an example shape, a form): the mark goes (1.8.2)
    if (!opts.sample && P.cards) P.cards.clear();
    const list = (Array.isArray(exprs) ? exprs : [exprs]).filter(Boolean).slice(0, 6);
    // (the fields as typed: in the number format, BG14)
    store.persist('qalc.plot.exprs', toDisplay(list.join('\n')));
    if (opts.range) { store.persist('qalc.plot.min', toDisplay(String(opts.range[0]))); store.persist('qalc.plot.max', toDisplay(String(opts.range[1]))); }
    // (1.15.0) the range of t (parametric) or θ (polar)
    if (opts.trange) { const k = boxKind(list.join('\n')); if (k === 'param' || k === 'polar') { store.persist('qalc.plot.' + k + '.min', toDisplay(String(opts.trange[0]))); store.persist('qalc.plot.' + k + '.max', toDisplay(String(opts.trange[1]))); } }
    store.persist('qalc.plot.mode', '2d');
    P.points = opts.points || null;
    P.marks = [];
    P.guides = null;
    P.equal = !!opts.equal || equal2dFor(toDisplay(list.join('\n'))); // the same scale on both axes (a circle stays round)
    // ((1.16.2, B3) kept with the functions, as the page may be opened again: Android ends it to free memory)
    if (opts.equal) store.persist('qalc.plot.equalFor', { exprs: equal2dKey(toDisplay(list.join('\n'))), on: true });
    P.pending = opts;
    const built = !!panels.plot;
    if (!built) store.persist('qalc.plot.ok', true);
    openPlot();
    if (built && P.ta) {
      P.ta.value = toDisplay(list.join('\n'));
      if (P.syncKind) P.syncKind(true);
      P.setMode('2d');
      P.keep = true;
      P.go.click();
    }
  }
  // ((2.2.0, refactor/engine-gate-tools, D-056 【１】 EngineGate) the one place where the tools ask the engine a question through the gate
  // (numValue and exactText for now; core/tools/ratchet.mjs counts, as "engine", the places of app.js that ask it directly)
  // ((2.2.1, refactor/reply-kinds-221, R5, R6) the reply by its kind (QalcCore.answer.kindOf): a value, one without, or no answer that came. Until then a number
  // that never came was NaN and a text '', as one that has no value
  /** @param {string} expr @param {{ precision?: number | string }} opts @param {number} timeout @returns {Promise<import('../../core/src/answer.ts').Kind & { parsed: string, messages: any[] }>} */
  async function askEngine(expr, opts, timeout) {
    const r = await Bridge.send('calc', { expr, opts, timeout });
    return Object.assign({}, QalcCore.answer.kindOf(r, Number(opts && opts.precision) || curPrecision()), { parsed: String((r && r.parsed) || ''), messages: (r && r.messages) || [] }); // num-ok: count (the digits asked)  (parsed: how the engine read it, NG-104)
  }
  // the number of an expression (π/2, √2, 1/3): { kind: 'number', x }, 'novalue' or 'absent' (numberOr: what is done with each)
  // (1.11.0: shown as a decimal whatever the setting "Fractions" is: with "auto" the engine shows the
  // input 0.5 as "1/2" and 2.5 as "2 + 1/2", which were not read as numbers: the circle of radius 0.5
  // in the 2D graph was refused with "The size must be a positive number")
  /** @param {unknown} expr @returns {Promise<import('../../core/src/answer.ts').Num>} */
  async function askNumber(expr) {
    if (!String(expr).trim() || QalcCore.box.unread(String(expr))) return { kind: 'novalue', why: 'empty' }; // ((2.2.1, RW-10) "(", "5 +": no value, as the tool then says; nor an empty box, which was 0)
    return QalcCore.answer.numberOf(await askEngine(String(expr), engineOpts.value({ approx: 'approx', precision: 15, grouping: false, fraction: 'decimal' }), 1500));
  }
  // the exact text of a result, as an expression (the part before ≈ or "="): { kind: 'text', text }, 'novalue' or 'absent' (textOr)
  /** @param {string} expr @returns {Promise<import('../../core/src/answer.ts').Txt>} */
  async function askText(expr) { return QalcCore.answer.textOf(await askEngine(expr, engineOpts.value({ grouping: false }), 3000)); }
  // ((2.2.1, GR-23) the formulas of a graph for its tools (area, length, solid, tangent, volume): an indefinite integral as the antiderivative that is drawn, C = 0.
  // Until then the engine's C went on into the answer: the area under integrate(2x, x) was |3C + 7| / 3
  // (vals: what was drawn; a line with no values stays as it is, and is named so in the note)
  async function withoutC(exprs, vals) {
    const out = [];
    for (const [i, e] of exprs.entries()) {
      const t = vals[i] && vals[i].some((v) => typeof v === 'number') && /integrate\s*\(/.test(e) && !QalcCore.vars.uses(e, 'C') ? textOr(await askText(e), '', () => '') : '';
      out.push(t && QalcCore.vars.uses(t, 'C') ? QalcCore.vars.put(t, 'C', '(0)') : e);
    }
    return out;
  }
  // after a graph was drawn: the marks, the area, the tangent asked for by openPlotWith
  async function applyPending() {
    const o = P.pending;
    P.pending = null;
    if (!o) return;
    const f = P.series[0];
    // ((2.2.1, stage 2, K3) the marks, the zeros and the solid asked with the graph (a card, the notes) belong to the functions drawn then:
    // other functions drawn meanwhile (P.items made again) take none of them; until then they were put on the new graph)
    const items0 = P.items, live = () => P.items === items0;
    if (o.marks && f) {
      for (const m of o.marks) {
        const x = numberOr(await askNumber(m.x), NaN, () => NaN);
        if (!live()) return;
        if (isFinite(x)) P.marks.push({ x, y: seriesY(f, x), label: m.label || '' });
      }
    }
    for (const p of o.pts || []) if (isFinite(p.x) && isFinite(p.y)) P.marks.push({ x: p.x, y: p.y, label: p.label || '' });
    if (o.zeros && f) {
      const zs = await findCrossings(f, null);
      if (!live()) return;
      for (const z of zs) if (!z.jump) P.marks.push({ x: z.x, y: 0, label: 'x = ' + toDisplay(z.text.length < 12 ? z.text : short(z.x, 'x')) });
    }
    if (o.roots && P.series.length >= 2) {
      const ps = await findCrossings(P.series[0], P.series[1]);
      if (!live()) return;
      for (const p of ps) if (!p.jump) P.marks.push({ x: p.x, y: seriesY(P.series[0], p.x), label: 'x = ' + toDisplay(short(p.x, 'x')) });
    }
    if (o.tangentAt !== undefined && o.tangentAt !== null && o.tangentAt !== '' && f) {
      const line = await drawTangent(f, String(o.tangentAt));
      if (line && live()) { P.ta.value = P.ta.value.trim() + '\n' + toDisplay(line); P.keep = true; P.go.click(); return; }
    }
    if (o.area && f && P.areaUI) {
      const U = P.areaUI;
      // an example of a solid opens "Make a solid" (alone); the others "Area and length"
      if (!o.area.rev) { U.areaOpen = true; } else if (U.rev.box.hidden) { U.rev.box.hidden = false; U.rev.toggle.classList.add('on'); U.rev.toggle.setAttribute('aria-expanded', 'true'); }
      syncAreaBox();
      areaFunctionsChanged();
      U.f1.value = '0'; U.f2.value = o.area.between && P.series.length > 1 ? '1' : 'axis';
      await areaPairChanged();
      if (!live()) return;
      U.a.value = toDisplay(String(o.area.a)); U.b.value = toDisplay(String(o.area.b));
      await computeArea(); // the result the switch shows (the area or the length/perimeter)
      if (!live()) return;
    }
    draw();
  }
  // ((2.5.0, T-2, D-244 no. 10) what is wrong with what was asked to be drawn, over the picture (the message was under it, below the screen): text, '' when all is drawn.
  // old: nothing was drawn, the picture is still that of before; it is made pale until the next drawing. All of it, the lines typed again as they were too: it is
  // one picture of what was asked before (other lines, another range, other values of the letters), and which of its lines still hold is not known
  // without the calculation that failed. Where the others were drawn (a parametric, polar or implicit line wrong beside them) nothing is pale
  Bridge.graphSays = (G, text, old) => {
    const w = G.canvas.parentNode, was = w.querySelector('.plot-says'), box = was || el('div', { class: 'plot-says', role: 'alert' });
    if (!was) w.append(box);
    if (!old) G.drawn = true;
    const said = old && !G.drawn ? '' : text; // (nothing drawn yet: the message under the graph is enough)
    if (box.textContent !== said) box.textContent = said;
    box.hidden = !said;
    w.classList.toggle('plot-old', !!old && !!G.drawn);
    G.msg.hidden = !!said && G.msg.textContent.trim() === said.trim(); // (not twice)
  };
  async function compute(min, max, keepView, quick) {
    // ((1.18.1, found by the search for buttons that do nothing: a page error) the values of an older drawing that came back after a
    // newer one had begun (a sample tapped, then another line drawn at once) were taken with the newer functions: their lines had no
    // expression (undefined), the older picture was drawn over the newer one, and "Make a solid" stopped on them. Only the newest counts
    const gen = P.drawGen.next();
    if (!P.exprs.length && !(P.curves && P.curves.length)) {
      // only points (the rows of a matrix)
      if (P.points && P.points.length) {
        P.series = [];
        const xs = P.points.map((p) => p.x);
        const x0 = Math.min(...xs), x1 = Math.max(...xs), m = (x1 - x0) * 0.15 || 1;
        P.dataX = [x0 - m, x1 + m];
        P.view = null;
        P.legend.textContent = '';
        P.legend.append(el('span', { style: '--c:' + COLORS[0], text: tr('t.points.dffb35', 'Points: ', '点：') + P.points.length }));
        P.msg.textContent = P.refused && P.refused.length ? Bridge.refusedNote(P.refused) : ''; Bridge.graphSays(P, P.msg.textContent);
        draw();
        applyPending();
      } else if (P.refused && P.refused.length) {
        // ((2.2.1, WW-3) every line defines something: none drawn, and the lines of before are not left on the graph
        P.series = []; P.dataX = null; P.view = null; P.area = null; P.marks = []; P.legend.textContent = '';
        P.msg.textContent = Bridge.refusedNote(P.refused); Bridge.graphSays(P, P.msg.textContent);
        draw();
      } else { P.msg.textContent = tr('t.enter-a-function-for-example.d37d98', 'Enter a function (for example sin(x)), or tap a sample', '関数を入れてください（例：sin(x)）。下のサンプルもタップで描けます'); Bridge.graphSays(P, P.msg.textContent, true); }
      return;
    }
    if (!quick) { P.msg.textContent = tr('t.calculating.c57377', 'Calculating…', '計算中…'); P.msg.hidden = false; }
    // (feature/ratings, VR01) what a and b had been changed by the person when this graph was asked for: typed after it, they stay
    const typedAtDraw = P.areaUI ? Object.assign({ a: 0, b: 0 }, P.areaUI.typed) : null;
    const exprs = P.exprs.slice(), key = Bridge.fresh.freshKey(QalcCore.fresh.SAMPLES); // ((2.2.1, WW-5, K4) the definitions and settings these samples are made with
    const r = exprs.length ? await Bridge.send('plot', { exprs, min: String(min), max: String(max), steps: 600, var: 'x', opts: engineOpts.shown(), timeout: 12000 }) : { ok: true, series: [], messages: [] };
    if (!P.drawGen.current(gen)) return;
    if (!r.ok && r.error === 'invalid range' && !keepView && !P.swapped) {
      // the range the wrong way round ("5 to 1"): the two ends change places
      const a = numberOr(await askNumber(min), NaN, () => NaN), b = numberOr(await askNumber(max), NaN, () => NaN);
      if (!P.drawGen.current(gen)) return;
      if (isFinite(a) && isFinite(b) && a > b && P.xmin) {
        const t = P.xmin.value; P.xmin.value = P.xmax.value; P.xmax.value = t;
        store.persist('qalc.plot.min', P.xmin.value); store.persist('qalc.plot.max', P.xmax.value);
        P.swapped = true;
        try { await compute(max, min); } finally { P.swapped = false; } // await-ok: the mark of this swap, let go when the drawing it asked for ends
        return;
      }
      if (!P.drawGen.current(gen)) return; // (the guard reads the wait of the swapped drawing above, which returns)
    }
    if (!r.ok) { P.msg.textContent = r.error === 'invalid range' ? tr('t.check-the-range-of-x.2c4676', 'Check the range of x', 'x の範囲を確認してください') : (localMessage(r.error) || tr('t.could-not-calculate-the.b1e144', 'Could not calculate the graph', 'グラフを計算できませんでした')); Bridge.graphSays(P, P.msg.textContent, true); return; }
    if (!Array.isArray(r.series)) { P.msg.textContent = tr('t.the-calculation-took-too.1405b8', 'The calculation took too long and was stopped', '時間がかかりすぎたため計算を中止しました'); Bridge.graphSays(P, P.msg.textContent, true); return; }
    if (!quick) P.letterNotes = (await Bridge.letterNotes(exprs.concat((P.curves || []).filter((C) => C.F).map((C) => C.F)))).concat(await Bridge.letterNotes((P.curves || []).flatMap((C) => [C.x, C.y, C.r].filter(Boolean)), 't')); // ((2.2.1) ax: a read as the are)
    if (!P.drawGen.current(gen)) return;
    const own = quick ? exprs : await withoutC(exprs, r.series.map((s) => s.y));
    if (!P.drawGen.current(gen)) return;
    own.forEach((e, i) => { if (e !== exprs[i]) P.slLabels.set(e, shownExpr(exprs[i])); });
    P.sampleKey = key;
    // moving or zooming the graph only reads its values again: the shaded area and its results stay
    const kept = keepView && P.area ? [P.series.indexOf(P.area.f), P.area.g ? P.series.indexOf(P.area.g) : -1] : null;
    P.series = r.series.map((s, i) => ({ expr: own[i], x: s.x, y: s.y, color: (P.exprColors && P.exprColors[i]) || COLORS[i % COLORS.length] }));
    // (1.15.0) the parametric, polar and implicit lines
    if (!keepView) { P.view = null; P.viewByUser = false; }
    if (P.curves && P.curves.length) await computeCurves(min, max, quick);
    if (!P.drawGen.current(gen)) return;
    const err = (r.messages || []).find((m) => m.type === 'error');
    const curveNotes = (P.curves || []).map((C) => (C.error ? C.error : C.kind === 'implicit' && C.empty ? trf('t.no-curve-of-in-the-view-try.29e769', 'No curve of {0} in the view: try another range', '{0}の曲線は表示範囲にありません（範囲を変えてみてください）', JA ? '「' + clip(C.text, 18) + '」' : '"' + clip(C.text, 18) + '" ') : (C.kind !== 'implicit' && !(C.xs || []).some((x) => x !== null)) ? trf('t.no-values-for-check-the.648e7d', 'No values for {0}: check the expression and the range', '{0}の値を計算できません。式と範囲を確認してください', JA ? '「' + clip(C.text, 18) + '」' : '"' + clip(C.text, 18) + '" ') : '')).filter(Boolean);
    const none = P.series.filter((q) => !q.y.some((v) => v !== null)).map((q) => q.expr);
    P.msg.textContent = [P.refused && P.refused.length ? Bridge.refusedNote(P.refused) : '', plotNote(err, P.exprs, none, 6, false)].concat(curveNotes, P.letterNotes || []).filter(Boolean).join(' ');
    Bridge.graphSays(P, err || none.length || curveNotes.length || (P.refused && P.refused.length) ? P.msg.textContent : '');
    let x0 = Infinity, x1 = -Infinity;
    for (const s of P.series) for (const x of s.x) { if (x < x0) x0 = x; if (x > x1) x1 = x; }
    const cb = curvesBox();
    if (cb && !P.series.length) { x0 = cb.x0; x1 = cb.x1; }
    P.dataX = isFinite(x0) ? [x0, x1] : null;
    P.rangeText = [String(min), String(max)]; // (the range asked for, as it is typed: 1/3)
    P.legend.textContent = '';
    for (const q of P.items || []) {
      const s = q.kind === 'fx' ? P.series[P.exprs.indexOf(q.f)] : null;
      if (q.kind === 'fx' && !s) continue;
      const noVals = s ? !s.y.some((v) => v !== null) : q.kind === 'implicit' ? !!q.empty : !(q.xs || []).some((x) => x !== null);
      // ((1.18.3, the owner's request of 12-01 14:04) a parametric or polar line with values has its own row below, with its name and
      // the buttons Length and Area (curveToolsChanged): it is not shown a second time here. The hidden name stays for the words under
      // a shared picture (legendWords))
      const dup = q.kind !== 'fx' && q.kind !== 'implicit' && !noVals;
      P.legend.append(el('span', { style: '--c:' + q.color, hidden: dup, text: toDisplay(q.kind === 'fx' ? shownExpr(s.expr) : q.text) + (noVals ? tr('t.no-values.ee3ea1', ' (no values)', '（値なし）') : '') }));
    }
    // (while a slider moves, only the lines: the tools are worked out again when it stops)
    if (quick) { if (kept && P.series[kept[0]] && (kept[1] < 0 || P.series[kept[1]])) { P.area.f = P.series[kept[0]]; P.area.g = kept[1] < 0 ? null : P.series[kept[1]]; } draw(); return; }
    curveToolsChanged();
    // (1.12.0, C4: the points of the statistics with their regression line)
    if (P.points && P.points.length) P.legend.append(el('span', { class: 'legend-points', style: '--c:' + COLORS[0], text: tr('t.points.dffb35', 'Points: ', '点：') + P.points.length }));
    if (kept && P.series[kept[0]] && (kept[1] < 0 || P.series[kept[1]])) {
      P.area.f = P.series[kept[0]]; P.area.g = kept[1] < 0 ? null : P.series[kept[1]];
    } else {
      P.area = null;
      // with the area tools open, a new graph shows its area at once (unless a form or a shape asks for its own)
      if (P.areaUI) { P.areaUI.auto = !P.areaUI.box.hidden && !(P.pending && P.pending.area); P.areaUI.typedBase = typedAtDraw; areaFunctionsChanged(); P.areaUI.typedBase = null; }
    }
    if (P.calcUI) calcFunctionsChanged();
    store.persist('qalc.plot.ok', false);
    draw();
    store.persist('qalc.plot.ok', true);
    applyPending();
  }
  function autoView() {
    if (!P.dataX) return { x0: -10, x1: 10, y0: -10, y1: 10 };
    // (1.15.0) only parametric, polar and implicit lines: their box, with the same scale on both axes ((1.18.1) when 1:1 is on: it
    // is by default for them, equal2dFor)
    const cb = P.curves && P.curves.length ? curvesBox() : null;
    if (cb && !P.series.length) {
      const imp = P.curves.every((C) => C.kind === 'implicit');
      let x0 = cb.x0, x1 = cb.x1, y0 = cb.y0, y1 = cb.y1;
      if (!imp) { const mx = (x1 - x0) * 0.08 || 1, my = (y1 - y0) * 0.08 || 1; x0 -= mx; x1 += mx; y0 -= my; y1 += my; }
      const W = P.canvas && P.canvas.clientWidth, H = P.canvas && P.canvas.clientHeight;
      // ((1.18.3, the owner's choice of 12-01 18:27: A) parametric and polar lines, whose range both ways is QCalc's: the room of the
      // column of the round buttons is kept free on the right, so that no part of a line is under them, with 1:1 too (the line fits in
      // the part left of the buttons, and the view is widened to the right by the buttons' width). Not in a picture to share
      // (P.noRoom, withoutRoom); a view moved or zoomed by the fingers is the fingers' own, as before)
      const R = !imp && !P.noRoom ? ctlRoom() : 0, Wd = W > R + 120 ? W - R : W;
      if (P.equal && Wd > 0 && H > 0) {
        const ux = (x1 - x0) / Wd, uy = (y1 - y0) / H;
        if (ux > uy) { const c = (y0 + y1) / 2, h = ux * H / 2; y0 = c - h; y1 = c + h; } else { const c = (x0 + x1) / 2, h = uy * Wd / 2; x0 = c - h; x1 = c + h; }
      }
      if (Wd < W) x1 = x0 + (x1 - x0) * W / Wd;
      return { x0, x1, y0, y1 };
    }
    const ys = [];
    // tangent lines do not count (a long straight line would flatten the function)
    let scaled = P.series.filter((s) => !(P.guides && P.guides.has(s.expr)));
    if (!scaled.length) scaled = P.series;
    for (const s of scaled) for (const y of s.y) if (y !== null && isFinite(y)) ys.push(y);
    for (const p of P.points || []) ys.push(p.y);
    if (cb) { ys.push(cb.y0, cb.y1); }
    ys.sort((a, b) => a - b);
    let y0 = -1, y1 = 1;
    if (ys.length) {
      y0 = ys[Math.floor(ys.length * 0.02)];
      y1 = ys[Math.min(ys.length - 1, Math.ceil(ys.length * 0.98))];
      if (ys.length < 50) { y0 = ys[0]; y1 = ys[ys.length - 1]; }
      const eps = Math.max(Math.abs(y0), Math.abs(y1)) * 1e-9 || 1;
      if (y1 - y0 < eps) { y0 -= eps; y1 += eps; }
      const m = (y1 - y0) * (P.points && P.points.length ? 0.15 : 0.08); // points keep off the edges
      y0 -= m; y1 += m;
    }
    let x0 = P.dataX[0], x1 = P.dataX[1];
    const W = P.canvas && P.canvas.clientWidth, H = P.canvas && P.canvas.clientHeight;
    const fit = (w) => { // w: the width that the range of x is given
      const v = { x0, x1, y0, y1 };
      if (P.equal && w > 0 && H > 0) {
        // the same length for one unit on both axes: the narrower range is widened
        const ux = (x1 - x0) / w, uy = (y1 - y0) / H;
        if (ux > uy) { const c = (y0 + y1) / 2, h = ux * H / 2; v.y0 = c - h; v.y1 = c + h; }
        else { const c = (x0 + x1) / 2, h = uy * w / 2; v.x0 = c - h; v.x1 = c + h; }
      }
      if (w < W) v.x1 = v.x0 + (v.x1 - v.x0) * W / w;
      return v;
    };
    // ((2.6.0, SCREENS 08) where a line of a function would go under the column of the round buttons, that column is left free on the right, as for the parametric lines above: x² from −10 to 10 had its last
    // tenth under + − ⟲. The line ends at the range that was typed. Not where the buttons take more than a quarter of the width (two columns on a low screen))
    const v = fit(W), R = P.noRoom ? 0 : ctlRoom(), low = R && R <= W / 4 ? P.wrap.querySelector('.plot-ctl') : null, yb = low ? v.y1 - (low.offsetTop + low.offsetHeight) / H * (v.y1 - v.y0) : 0, xb = v.x1 - R / W * (v.x1 - v.x0);
    return low && scaled.some((s) => s.y.some((y, i) => y !== null && y > yb && y < v.y1 && s.x[i] > xb)) ? fit(W - R) : v; // num-ok: draw
  }
  // ((1.18.3) the width on the right of the 2D graph taken by the column of its round buttons, with their margin and a little more)
  function ctlRoom() {
    const ctl = P.wrap && P.wrap.querySelector('.plot-ctl');
    return ctl && ctl.offsetWidth ? ctl.offsetWidth + (P.wrap.clientWidth - ctl.offsetLeft - ctl.offsetWidth) + 4 : 0;
  }
  // ((1.18.3) a picture of the 2D graph without the room of the buttons: an automatic view is drawn without it for fn, then again with it)
  function withoutRoom(fn) {
    if (!P.view || P.view !== P.autoV || P.noRoom) return fn();
    P.noRoom = true; P.view = P.autoV = autoView(); draw();
    try { return fn(); } finally { P.noRoom = false; P.view = P.autoV = autoView(); draw(); }
  }
  // ((1.18.3) and the frames of a moving picture (the sliders): an automatic view without the room while they are made)
  function gifRoom(on) {
    if (on && !P.noRoom && P.view && P.view === P.autoV) { P.noRoom = P.gifNoRoom = true; P.view = P.autoV = autoView(); draw(); }
    else if (!on && P.gifNoRoom) { P.noRoom = P.gifNoRoom = false; if (P.view && P.view === P.autoV) { P.view = P.autoV = autoView(); draw(); } }
    return on;
  }
  function niceStep(range, n) {
    const raw = range / n;
    const p = Math.pow(10, Math.floor(Math.log10(raw)));
    const f = raw / p;
    return (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * p;
  }
  // axis label: as many digits as needed to tell neighbouring grid lines apart
  function fmt(v, step) {
    if (Math.abs(v) < step * 1e-9) return '0';
    const a = Math.abs(v);
    if (a >= 1e-4 && a < 1e6) return decSign(v.toFixed(Math.max(0, Math.min(10, Math.ceil(-Math.log10(step) - 1e-9)))));
    const d = Math.max(1, Math.min(15, Math.floor(Math.log10(a)) - Math.floor(Math.log10(step)) + 1));
    return decSign(v.toPrecision(d).replace(/e\+?/, 'E'));
  }
  // grid positions between a and b; nothing when the step is too small for the numbers
  // (adding the step would no longer change the value, and a loop would never end)
  function gridValues(a, b, step, max) {
    if (!(step > 0) || !isFinite(a) || !isFinite(b)) return [];
    const i0 = Math.ceil(a / step), n = Math.floor(b / step) - i0;
    if (!(n >= 0 && n <= (max || 400)) || Math.abs(i0) > 2 ** 52) return [];
    const out = [];
    for (let k = 0; k <= n; k++) out.push((i0 + k) * step);
    return out;
  }
  // a view must stay wider than what double-precision numbers can tell apart
  function viewOk(v) {
    const okAxis = (lo, hi) => isFinite(lo) && isFinite(hi) && hi - lo > Math.max(Math.abs(lo), Math.abs(hi)) * 1e-12 && hi - lo < 1e300;
    return okAxis(v.x0, v.x1) && okAxis(v.y0, v.y1);
  }
  function draw() {
    const c = P.canvas;
    if (P.eqBtn) {
      P.eqBtn.classList.toggle('on', !!P.equal); P.eqBtn.setAttribute('aria-pressed', String(!!P.equal));
      // ((1.18.1, the review of 11-30) implicit lines alone are always drawn with the same scale (their window is worked out so from the
      // range of x): 1:1 would do nothing there, so it is not shown)
      P.eqBtn.hidden = !P.series.length && !(P.points && P.points.length) && !!(P.curves && P.curves.length) && P.curves.every((C) => C.kind === 'implicit');
    }
    if (!c || !c.clientWidth) return;
    const dpr = window.devicePixelRatio || 1;
    const W = c.clientWidth, H = c.clientHeight;
    const cw = Math.round(W * dpr), ch = Math.round(H * dpr);
    if (c.width !== cw || c.height !== ch) { c.width = cw; c.height = ch; }
    const g = c.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const css = getComputedStyle(document.documentElement);
    g.fillStyle = css.getPropertyValue('--plot-bg').trim() || '#fff';
    g.fillRect(0, 0, W, H);
    if (!P.series.length && !(P.points && P.points.length) && !(P.curves && P.curves.length)) return;
    if (!P.view) P.view = P.autoV = autoView();
    const v = P.view;
    const sx = (x) => (x - v.x0) / (v.x1 - v.x0) * W;
    const sy = (y) => H - (y - v.y0) / (v.y1 - v.y0) * H;
    const stepX = niceStep(v.x1 - v.x0, Math.max(3, Math.round(W / 90)));
    const stepY = niceStep(v.y1 - v.y0, Math.max(3, Math.round(H / 70)));
    g.lineWidth = 1;
    g.strokeStyle = css.getPropertyValue('--plot-grid').trim();
    g.beginPath();
    const gx = gridValues(v.x0, v.x1, stepX), gy = gridValues(v.y0, v.y1, stepY);
    for (const x of gx) { const px = Math.round(sx(x)) + .5; g.moveTo(px, 0); g.lineTo(px, H); }
    for (const y of gy) { const py = Math.round(sy(y)) + .5; g.moveTo(0, py); g.lineTo(W, py); }
    g.stroke();
    const axisColor = css.getPropertyValue('--plot-axis').trim();
    const ax = Math.min(Math.max(sx(0), 0), W), ay = Math.min(Math.max(sy(0), 0), H);
    g.strokeStyle = axisColor;
    g.lineWidth = 1.4;
    g.beginPath(); g.moveTo(0, ay); g.lineTo(W, ay); g.moveTo(ax, 0); g.lineTo(ax, H); g.stroke();
    g.fillStyle = axisColor;
    g.font = '12px system-ui, sans-serif';
    g.textAlign = 'center'; g.textBaseline = 'top';
    for (const x of gx) {
      if (Math.abs(x) < stepX * 1e-9) continue;
      const label = fmt(x, stepX), px = sx(x), half = g.measureText(label).width / 2;
      if (px - half < 2 || px + half > W - 2) continue;
      const ty = Math.min(Math.max(ay + 4, 2), H - 16);
      g.fillText(label, px, ty);
    }
    g.textAlign = 'left'; g.textBaseline = 'middle';
    for (const y of gy) {
      if (Math.abs(y) < stepY * 1e-9) continue;
      const py = sy(y);
      if (py < 8 || py > H - 8) continue;
      const tx = Math.min(Math.max(ax + 4, 2), W - 40);
      g.fillText(fmt(y, stepY), tx, py);
    }
    c.dataset.view = [P.view.x0, P.view.x1, P.view.y0, P.view.y1].map((t) => +t.toPrecision(10)).join(','); // (what is shown, for the tests and screen readers' tools)
    if (P.area) drawArea(g, sx, sy);
    else drawCurveSolid(g, sx, sy, W);
    if (P.revAxis && P.areaUI && !P.areaUI.box.hidden && !P.areaUI.rev.box.hidden) { drawRevAxis(g, sx, sy, W, H); c.dataset.rev = P.revAxis.kind + ':' + P.revAxis.v; } else delete c.dataset.rev;
    g.lineWidth = 2.2;
    g.lineJoin = 'round';
    for (const s of P.series) {
      g.strokeStyle = s.color;
      g.beginPath();
      let pen = false, lastPy = 0;
      for (let i = 0; i < s.x.length; i++) {
        const y = s.y[i];
        if (y === null || !isFinite(y)) { pen = false; continue; }
        const px = sx(s.x[i]), py = sy(y);
        if (pen && Math.abs(py - lastPy) > H * 1.5) pen = false;
        const cy = Math.max(-H, Math.min(2 * H, py));
        if (pen) g.lineTo(px, cy); else g.moveTo(px, cy);
        pen = true;
        lastPy = py;
      }
      g.stroke();
    }
    drawCurves(g, sx, sy);
    lessonUpdate(g, sx, sy, css); // ((1.18.0, ③) the marks and the line of a lesson)
    if (P.slVals) c.dataset.sliders = Object.keys(P.slVals).map((l) => l + '=' + P.slVals[l]).join(','); else delete c.dataset.sliders; // (the values drawn, for the tests)
    if (P.slDraws) c.dataset.slDraws = String(P.slDraws);
    if (P.curves && P.curves.length) c.dataset.lines = P.curves.map((C) => C.kind + ':' + (C.kind === 'implicit' ? (C.segs || []).length / 4 : (C.xs || []).filter((x) => x !== null).length)).join(','); else delete c.dataset.lines; // (what is drawn, for the tests)
    // points (the rows of a matrix) and marks (crossing points, extrema, the point of a tangent)
    g.font = '12px system-ui, sans-serif'; g.textBaseline = 'bottom'; g.textAlign = 'left';
    for (const p of P.points || []) {
      g.fillStyle = COLORS[0];
      g.beginPath(); g.arc(sx(p.x), sy(p.y), 5, 0, Math.PI * 2); g.fill();
    }
    for (const m of P.marks || []) {
      if (!isFinite(m.x) || !isFinite(m.y)) continue;
      const px = sx(m.x), py = sy(m.y);
      g.fillStyle = '#e11d48'; g.strokeStyle = css.getPropertyValue('--plot-bg').trim() || '#fff'; g.lineWidth = 2;
      g.beginPath(); g.arc(px, py, 5.5, 0, Math.PI * 2); g.fill(); g.stroke();
      if (m.label) { g.fillStyle = axisColor; g.fillText(m.label, Math.min(px + 7, W - g.measureText(m.label).width - 2), Math.max(py - 5, 14)); }
    }
    if (P.mark) {
      g.fillStyle = P.mark.color;
      g.beginPath(); g.arc(sx(P.mark.x), sy(P.mark.y), 4.5, 0, Math.PI * 2); g.fill();
    }
    // ((2.0.0) the two points measured and the segment between them)
    if (P.meas && P.meas.pts.length) {
      const q = P.meas.pts.filter((m) => isFinite(m.nx) && isFinite(m.ny));
      g.strokeStyle = '#ea580c'; g.fillStyle = '#ea580c'; g.lineWidth = 2;
      if (q.length === 2) { g.setLineDash([6, 4]); g.beginPath(); g.moveTo(sx(q[0].nx), sy(q[0].ny)); g.lineTo(sx(q[1].nx), sy(q[1].ny)); g.stroke(); g.setLineDash([]); }
      for (const m of q) { g.beginPath(); g.arc(sx(m.nx), sy(m.ny), 5.5, 0, Math.PI * 2); g.fill(); g.font = 'bold 13px system-ui, sans-serif'; g.fillText(m.label, Math.min(sx(m.nx) + 7, W - 12), Math.max(sy(m.ny) - 6, 14)); }
    }
    if (P.area) drawAreaEdges(g, sx, W, H, css); else delete c.dataset.area;
  }
  // The two edges of the shaded area, each with a grip to drag (setupPlotGestures), and the value
  // of the area (and of the length, when it was asked for) in the corner of the graph.
  const GRIP_Y = 0.62, gripX = (px, W) => (px < -20 || px > W + 20 ? px : Math.max(11, Math.min(W - 11, px)));
  function drawAreaEdges(g, sx, W, H, css) {
    const A = P.area, bg = css.getPropertyValue('--plot-bg').trim() || '#fff';
    g.save();
    for (const x of [A.a, A.b]) {
      const px = Math.round(sx(x)) + .5;
      if (px < -20 || px > W + 20) continue;
      g.strokeStyle = A.f.color; g.globalAlpha = 0.75; g.lineWidth = 1.5; g.setLineDash([5, 4]);
      g.beginPath(); g.moveTo(px, 0); g.lineTo(px, H); g.stroke();
      g.setLineDash([]); g.globalAlpha = 1; g.fillStyle = bg; g.lineWidth = 2;
      const gx = gripX(px, W), b = gx > W - ctlRoom() - 11 ? P.wrap.querySelector('.plot-ctl') : null, gy = Math.max(H * GRIP_Y, b ? Math.min(H - 11, b.offsetTop + b.offsetHeight + 14) : 0); // ((2.6.0, SCREENS 08) whole at the edge of the graph, where half of it was cut off, and under the round buttons)
      g.beginPath(); g.arc(gx, gy, 9, 0, Math.PI * 2); g.fill(); g.stroke();
      g.fillStyle = A.f.color; g.font = '700 11px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('↔', gx, gy + 0.5);
    }
    // the value the switch shows (1.12.0); with only the solid open, its volume (B0)
    const lines = P.areaUI && !P.areaUI.areaOpen ? [revOpen() ? P.revVolText : ''].filter(Boolean) : [P.areaUI && P.areaUI.mode === 'len' ? A.lenText : A.text].filter(Boolean);
    P.canvas.dataset.area = lines.join(' / '); // what the graph shows, as text
    if (lines.length) {
      g.font = '600 13px system-ui, sans-serif'; g.textAlign = 'left'; g.textBaseline = 'middle';
      const w = Math.min(W - 70, Math.max(...lines.map((t) => g.measureText(t).width)) + 16), h = 20 * lines.length + 6;
      g.globalAlpha = 0.9; g.fillStyle = bg;
      g.beginPath(); g.rect(6, 6, w, h); g.fill();
      g.globalAlpha = 1; g.strokeStyle = A.f.color; g.lineWidth = 1; g.strokeRect(6.5, 6.5, w, h);
      g.fillStyle = css.getPropertyValue('--text').trim() || '#222';
      lines.forEach((t, i) => g.fillText(t, 14, 19 + 20 * i, w - 14));
    }
    g.restore();
  }
  // "Area = 4π ≈ 12.5664": a short text for the graph, from a result ("4π ≈ 12.56637061", "≈ 2.5",
  // "6"; approx: a number alone is not exact)
  function shortValue(name, result, approx) {
    const t = String(result).trim(), bare = t.replace(/^[=≈]\s*/, ''), v = Number(numberPart(bare)), ex = bare.split(' ≈ ')[0].split(' = ')[0].trim(); // "32/3 = 10 + 2/3 ≈ …": 32/3
    if (!isFinite(v)) return name + ' ' + clip(toDisplay(bare), 26);
    // (1.12.0: grouped like the results, with commas only when "Digit grouping" is on; until 1.11.0 the
    // graph showed 1,436.1 beside a result of 1436.1039293776)
    const num = toDisplay((+v.toPrecision(6)).toLocaleString('en-US', { maximumSignificantDigits: 6, useGrouping: false })).replace(/\d+/, (int) => (S.grouping && int.length > 3 ? int.replace(GROUP3, NF.group) : int));
    if (bare.indexOf(' ≈ ') > 0) return name + (ex.length <= 12 ? ' = ' + toDisplay(ex) : '') + ' ≈ ' + num;
    if (approx || t[0] === '≈') return name + ' ≈ ' + num;
    return name + ' = ' + (ex.length <= 14 ? toDisplay(ex) : num);
  }
  function zoom(f, cx, cy) {
    if (!P.view) return;
    const v = P.view;
    const mx = cx !== undefined ? cx : (v.x0 + v.x1) / 2, my = cy !== undefined ? cy : (v.y0 + v.y1) / 2;
    const nv = { x0: mx + (v.x0 - mx) * f, x1: mx + (v.x1 - mx) * f, y0: my + (v.y0 - my) * f, y1: my + (v.y1 - my) * f };
    if (!viewOk(nv)) { toast(tr('t.cannot-zoom-any-further.606b44', 'Cannot zoom any further', 'これ以上は拡大・縮小できません'), 1400); return; }
    P.view = nv;
    P.mark = null; P.tip.style.display = 'none';
    draw();
    refetchIfNeeded();
  }
  const refetchIfNeeded = debounce(() => {
    P.viewByUser = true; // (moved or zoomed: a slider that stops keeps this view)
    if (!P.view || !P.dataX) return;
    const v = P.view, d = P.dataX;
    const w = v.x1 - v.x0;
    // (1.15.0) an implicit line is worked out again for a view beyond its grid, or zoomed in on
    const imp = (P.curves || []).filter((C) => C.kind === 'implicit');
    if (imp.length) {
      const g0 = imp[0].win;
      if (!g0 || v.x0 < g0.x0 - w * 0.01 || v.x1 > g0.x1 + w * 0.01 || v.y0 < g0.y0 - (v.y1 - v.y0) * 0.01 || v.y1 > g0.y1 + (v.y1 - v.y0) * 0.01 || w < (g0.x1 - g0.x0) / 1.6) {
        const h = v.y1 - v.y0;
        computeImplicit(imp, { x0: v.x0 - w * 0.1, x1: v.x1 + w * 0.1, y0: v.y0 - h * 0.1, y1: v.y1 + h * 0.1 }).then(() => draw());
      }
    }
    if (!P.exprs.length) return;
    if (v.x0 < d[0] - w * 0.05 || v.x1 > d[1] + w * 0.05 || w < (d[1] - d[0]) / 6) {
      const pad = w * 0.5;
      compute(engineNum(v.x0 - pad), engineNum(v.x1 + pad), true);
    }
  }, 350);
  function setupPlotGestures(wrap) {
    const pts = new Map(); // cache-ok: pointers (the fingers on the graph)
    let start = null, moved = false;
    const toData = (cx, cy) => {
      const r = P.canvas.getBoundingClientRect(), v = P.view;
      return { x: v.x0 + (cx - r.left) / r.width * (v.x1 - v.x0), y: v.y1 - (cy - r.top) / r.height * (v.y1 - v.y0) };
    };
    // an edge of the shaded area under the finger (within 22 px of its line), or ''
    let edge = '';
    const edgeAt = (cx) => {
      if (!P.area || !P.areaUI || P.areaUI.box.hidden) return '';
      const r = P.canvas.getBoundingClientRect(), v = P.view;
      const px = (x) => r.left + gripX((x - v.x0) / (v.x1 - v.x0) * r.width, r.width);
      const da = Math.abs(cx - px(P.area.a)), db = Math.abs(cx - px(P.area.b));
      return Math.min(da, db) > 22 ? '' : (da <= db ? 'a' : 'b');
    };
    // 1.12.0 (B0), with "Make a solid" open: a tap on the line of the x axis or the y axis turns
    // around it; the line of y = k or x = k can be dragged (k follows). Only a tap (no move) on an
    // axis line, and a drag that starts on the line of k, are taken: anything else moves the graph
    // as before, and the edges ↔ of the range come first.
    let kdrag = null, axisTap = '', edgeBefore = null;
    const revHit = (cx, cy) => {
      if (!revOpen() || !P.view) return null;
      const R = P.areaUI.rev, r = P.canvas.getBoundingClientRect(), v = P.view;
      const px = (x) => r.left + (x - v.x0) / (v.x1 - v.x0) * r.width, py = (y) => r.top + (v.y1 - y) / (v.y1 - v.y0) * r.height;
      if ((R.axis === 'h' || R.axis === 'v') && P.revAxis) {
        const d = R.axis === 'h' ? Math.abs(cy - py(P.revAxis.v)) : Math.abs(cx - px(P.revAxis.v));
        if (d <= 18) return { k: true };
      }
      const dx = Math.abs(cy - py(0)), dy = Math.abs(cx - px(0)); // to the line of the x axis, of the y axis
      if (Math.min(dx, dy) > 14) return null;
      return { axis: dx <= dy ? 'x' : 'y' };
    };
    wrap.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button') || !P.view) return;
      try { wrap.setPointerCapture(e.pointerId); } catch (err) { /* the pointer is already gone */ }
      if (!pts.size) {
        edge = edgeAt(e.clientX);
        edgeBefore = edge && revOpen() ? revState() : null;
        // (an edge on an axis line, as a = 0 on the y axis: a drag moves the edge, a tap picks the axis)
        const h = revHit(e.clientX, e.clientY);
        kdrag = !edge && h && h.k ? { before: revState() } : null;
        axisTap = h && h.axis ? h.axis : '';
      } else { kdrag = null; axisTap = ''; }
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      start = { view: Object.assign({}, P.view), pts: new Map(Array.from(pts, ([k, p]) => [k, Object.assign({}, p)])) }; // cache-ok: pointers
      moved = false;
    });
    wrap.addEventListener('pointermove', (e) => {
      if (!pts.has(e.pointerId) || !start) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const r = P.canvas.getBoundingClientRect(), v0 = start.view;
      const ids = Array.from(pts.keys());
      if (kdrag && ids.length === 1 && P.revAxis) {
        // the line of k follows the finger, in steps of about 1/40 of the graph
        const p0 = start.pts.get(ids[0]), p1 = pts.get(ids[0]);
        if (p0 && Math.abs(p1.x - p0.x) + Math.abs(p1.y - p0.y) > 4) moved = true;
        if (!moved) return;
        const R = P.areaUI.rev, d = toData(e.clientX, e.clientY), span = R.axis === 'h' ? v0.y1 - v0.y0 : v0.x1 - v0.x0;
        const raw = span / 40, mag = Math.pow(10, Math.floor(Math.log10(raw))), step = [1, 2, 5, 10].map((m) => m * mag).find((x) => x >= raw);
        const val = Math.round((R.axis === 'h' ? d.y : d.x) / step) * step;
        R.k.value = toDisplay(fmtK(val, step));
        P.revAxis.v = val; P.revVolText = '';
        P.mark = null; P.tip.style.display = 'none';
        draw();
        return;
      }
      if (edge && ids.length === 1 && P.area) {
        // (on an axis line, a tap that shakes a little stays a tap)
        const q0 = start.pts.get(ids[0]), q1 = pts.get(ids[0]);
        if (axisTap && !moved && q0 && Math.abs(q1.x - q0.x) + Math.abs(q1.y - q0.y) <= 6) return;
        // the edge follows the finger; the other edge stays, and the two never cross
        const A = P.area, x = toData(e.clientX, e.clientY).x, min = (v0.x1 - v0.x0) / r.width * 4;
        moved = true;
        if (edge === 'a') A.a = Math.min(x, A.b - min); else A.b = Math.max(x, A.a + min);
        A.text = A.lenText = '';
        areaEdgeMoved(edge, false);
        P.mark = null; P.tip.style.display = 'none';
        draw();
        return;
      }
      if (ids.length === 1) {
        const p0 = start.pts.get(ids[0]), p1 = pts.get(ids[0]);
        if (!p0) return;
        const dx = (p1.x - p0.x) / r.width * (v0.x1 - v0.x0), dy = (p1.y - p0.y) / r.height * (v0.y1 - v0.y0);
        if (Math.abs(p1.x - p0.x) + Math.abs(p1.y - p0.y) > 6) moved = true;
        const nv = { x0: v0.x0 - dx, x1: v0.x1 - dx, y0: v0.y0 + dy, y1: v0.y1 + dy };
        if (viewOk(nv)) P.view = nv;
      } else if (ids.length >= 2) {
        const a0 = start.pts.get(ids[0]), b0 = start.pts.get(ids[1]), a1 = pts.get(ids[0]), b1 = pts.get(ids[1]);
        if (!a0 || !b0) return;
        moved = true;
        const d0 = Math.hypot(a0.x - b0.x, a0.y - b0.y), d1 = Math.hypot(a1.x - b1.x, a1.y - b1.y);
        if (d0 < 10 || d1 < 10) return;
        const f = d0 / d1;
        const cx = (a0.x + b0.x) / 2, cy = (a0.y + b0.y) / 2;
        const mx = v0.x0 + (cx - r.left) / r.width * (v0.x1 - v0.x0), my = v0.y1 - (cy - r.top) / r.height * (v0.y1 - v0.y0);
        const nv = { x0: mx + (v0.x0 - mx) * f, x1: mx + (v0.x1 - mx) * f, y0: my + (v0.y0 - my) * f, y1: my + (v0.y1 - my) * f };
        if (viewOk(nv)) P.view = nv;
      }
      P.mark = null; P.tip.style.display = 'none';
      draw();
    });
    const end = (e) => {
      if (!pts.has(e.pointerId)) return;
      pts.delete(e.pointerId);
      if (kdrag) {
        const before = kdrag.before;
        kdrag = null;
        if (moved && P.areaUI) { start = null; revUndoable(before); P.areaUI.rev.setAxis(P.areaUI.rev.axis, true); computeRevolution(); return; }
      }
      if (edge && moved) {
        const k = edge;
        if (!pts.size) edge = '';
        axisTap = '';
        if (P.area) { start = null; if (edgeBefore) revUndoable(edgeBefore); edgeBefore = null; areaEdgeMoved(k, true); return; }
      }
      if (edge && !pts.size) edge = '';
      if (axisTap) {
        const a = axisTap;
        axisTap = '';
        if (!moved && !pts.size && e.type === 'pointerup' && P.areaUI) {
          start = null;
          if (a !== P.areaUI.rev.axis) { revUndoable(); P.areaUI.rev.setAxis(a); }
          return;
        }
      }
      if (!moved && pts.size === 0 && P.view && e.type === 'pointerup') showPoint(toData(e.clientX, e.clientY));
      if (pts.size) start = { view: Object.assign({}, P.view), pts: new Map(Array.from(pts, ([k, p]) => [k, Object.assign({}, p)])) }; // cache-ok: pointers
      else { start = null; if (moved) refetchIfNeeded(); }
    };
    wrap.addEventListener('pointerup', end);
    wrap.addEventListener('pointercancel', end);
  }
  function showPoint(d) {
    let best = null;
    const measuring = !!P.meas;
    for (const s of P.series) {
      for (let i = 0; i < s.x.length; i++) {
        const y = s.y[i];
        if (y === null) continue;
        const dx = (s.x[i] - d.x) / (P.view.x1 - P.view.x0), dy = (y - d.y) / (P.view.y1 - P.view.y0);
        const dist = dx * dx + dy * dy;
        if (!best || dist < best.dist) best = { dist, x: s.x[i], y, color: s.color, expr: s.expr };
      }
    }
    const bc = P.curves && P.curves.length ? nearestCurvePoint(d) : null;
    if (bc && (!best || bc.dist < best.dist)) best = bc;
    if (measuring) { measTap(best && best.dist <= 0.02 ? best : null, d); return; }
    if (!best || best.dist > 0.02) { P.mark = null; P.tip.style.display = 'none'; draw(); return; }
    P.mark = best;
    const tv = best.t !== undefined ? (best.kind === 'polar' ? 'θ = ' : 't = ') + decSign(String(Number(best.t.toPrecision(6)))) + ', ' : '';
    P.tip.textContent = toDisplay(shownExpr(best.expr)) + tr('t.x.056d08', ':  ', '：') + tv + 'x = ' + decSign(String(Number(best.x.toPrecision(10)))) + ', y = ' + decSign(String(Number(best.y.toPrecision(10))));
    P.tip.style.display = 'block';
    draw();
  }

  function setItems(text) {
    P.itemsText = text;
    // ((2.2.1, WW-3) a line that defines or changes something is not drawn: P.refused, noted under the graph)
    const all = /** @type {any[] & { more?: number }} */ (plotItems(text, 6)), items = /** @type {any[] & { more?: number }} */ (all.filter((q) => !itemDefines(q)));
    items.more = all.more;
    P.refused = all.filter(itemDefines).map((q) => q.text);
    items.forEach((q, n) => { q.color = COLORS[n % COLORS.length]; });
    // (1.15.0) the letters with a slider, and their values put in their place (in this graph only); the formulas as
    // written stay for what is shown (P.slLabels: the formula with the values → as written)
    const letters = sliderLetters(items.flatMap((q) => [q.f, q.x, q.y, q.r, q.F].filter(Boolean)), false);
    const vals = letters.length ? sliderValues(SL_KEY2D, letters) : null;
    P.slLabels = new Map(); // cache-ok: elements on screen
    if (vals) {
      for (const q of items) {
        const raw = q.f;
        for (const k of ['f', 'x', 'y', 'r', 'F']) if (q[k]) q[k] = withSliders(q[k], vals);
        // ((2.2.1, GR-4) a x^2 and b x^2 with a = b are the same formula: a space more keeps each line its own name)
        if (q.kind === 'fx') { while (P.slLabels.has(q.f)) q.f += ' '; P.slLabels.set(q.f, raw); }
      }
    }
    P.slVals = vals;
    if (P.sl) P.sl.set(letters);
    P.items = items;
    const fx = items.filter((q) => q.kind === 'fx');
    P.exprs = fx.map((q) => q.f);
    P.exprs.more = items.more;
    P.exprColors = fx.map((q) => q.color);
    P.curves = items.filter((q) => q.kind !== 'fx');
  }
