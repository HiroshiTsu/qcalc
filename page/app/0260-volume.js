  // ---------------------------------------------------- volume (3D graph)
  // The volume between a surface and the plane z = 0, or between two surfaces, and the area of the
  // surfaces, over the drawn rectangle of x and y or over a disk x² + y² ≤ R² (a sphere: the upper
  // and the lower half). The engine is asked for the exact value (polar coordinates for a disk);
  // the numeric value checks it, or is the answer when there is no exact one. The parts below
  // count as positive.
  // The values are those of the surfaces that are drawn: when the box is opened, when another
  // surface or region is chosen and when the graph is drawn again, the volume and then the surface
  // area are calculated at once (volumeAuto). The example (a sphere) at the bottom of the box is
  // the only thing that draws another graph.
  const VOL_N = 97;
  // (1.12.0, D6: every solid of "Shapes", drawn there and shown in 3D with the same values; until then the sphere
  // only, drawn with formulas)
  const SHAPES3D = () => GEO.filter((g) => g.d === 3).map((g) => [g.k, g.name, g.p.map((q) => q[0]), g.def.slice(), g.p.map((q) => q[1])]);
  // a solid of the examples: into "Shapes" (its sizes typed there) and, draw: in 3D at once
  function shapeTo3d(k, v, draw) {
    const p = openShapes(3);
    if (!p.setShape) return;
    const sh = GEO.find((g) => g.k === k);
    p.setShape(k, sh.p.map(([n]) => v[n] || ''));
    if (draw) p.view3d();
  }
  function buildVolume3d() {
    const s1 = el('select', { 'aria-label': tr('t.surface.cda05c', 'Surface', '曲面') }), s2 = el('select', { 'aria-label': tr('t.and.cffa50', 'and', 'と') });
    const out = el('div', { class: 'area-out', 'aria-live': 'polite' });
    const ins = el('button', { class: 'btn', text: tr('t.put-the-double-integral-into.055f14', 'Put the double integral into the input field', '重積分の式を入力欄に入れる'), hidden: true });
    // (no "Volume" and "Surface area" buttons since 1.8.1: both values are always calculated, and
    // the buttons only replaced the two values with one of them)
    const rangeText = el('span', { class: 'form-hint' });
    const R = el('input', { 'data-bk': 'cval', inputmode: 'text', autocapitalize: 'off', 'data-fk': '', placeholder: 'R', 'aria-label': tr('t.radius-r.5ee959', 'Radius R', '半径 R') });
    const bRect = tapButton({ text: tr('t.rectangle.c15869', 'Rectangle', '長方形') }, () => setRegion('rect')), bDisk = tapButton({ text: tr('t.disk.ef9952', 'Disk', '円') }, () => setRegion('disk'));
    // 1.11.0: the part enclosed by the surfaces (computeEnclosed), found by itself; encText says what it is.
    // Its button comes after the rectangle and the disk, so those two stay where they were
    const bEnc = tapButton({ text: tr('t.enclosed.affbe5', 'Enclosed', '囲まれた部分'), 'aria-label': tr('t.the-part-enclosed-by-the.8b2549', 'The part enclosed by the surfaces', '曲面で囲まれた部分') }, () => setRegion('enc'));
    const encText = el('span', { class: 'form-hint enc-text', 'aria-live': 'polite' });
    const diskRow = el('span', { class: 'disk-row' }, el('span', { text: 'x² + y² ≤ R²,  R =' }), R);
    // 1.11.0: a region typed as formulas (computeCustom): its kind, its fields, examples. The kind and
    // the values are remembered (qalc.vol.custom)
    const bCus = tapButton({ text: tr('t.custom.081ae3', 'Custom', '指定'), 'aria-label': tr('t.a-region-given-by-formulas.bac187', 'A region given by formulas', '式で指定する範囲') }, () => setRegion('custom'));
    const cusSaved = store.kept('qalc.vol.custom', null) || {};
    const C = { kind: CUS_KINDS.some((k) => k[0] === cusSaved.kind) ? cusSaved.kind : 'xs', vals: CUS_DEF(), unit: cusSaved.unit === 'rad' ? 'rad' : 'deg', inputs: {} };
    for (const [k] of CUS_KINDS) if (cusSaved.vals && cusSaved.vals[k] && typeof cusSaved.vals[k] === 'object') C.vals[k] = Object.assign(C.vals[k], cusSaved.vals[k]);
    const kindSel = el('select', { 'aria-label': tr('t.kind-of-region.b5e0a4', 'Kind of region', '範囲の種類') });
    for (const [k, label] of CUS_KINDS) kindSel.append(el('option', { value: k, text: label }));
    const cusFields = el('div', { class: 'cus-fields' });
    const cusErr = el('div', { class: 'form-hint warn cus-err', role: 'alert' });
    const cusText = el('div', { class: 'form-hint cus-text', 'aria-live': 'polite' });
    const saveC = () => store.persist('qalc.vol.custom', { kind: C.kind, vals: C.vals, unit: C.unit });
    const bDeg = tapButton({ text: tr('t.degrees.a63788', 'degrees', '度') }, () => setUnit('deg')), bRad = tapButton({ text: tr('t.radians.75a9c8', 'radians', 'ラジアン') }, () => setUnit('rad'));
    // ((1.18.1, found by the search for buttons that do nothing) with aria-pressed, as the other choices: the one chosen is said)
    const setUnit = (u) => { C.unit = u; bDeg.classList.toggle('on', u === 'deg'); bRad.classList.toggle('on', u === 'rad'); bDeg.setAttribute('aria-pressed', String(u === 'deg')); bRad.setAttribute('aria-pressed', String(u === 'rad')); saveC(); if (Q3.volUI && Q3.volUI.region === 'custom') volumeAuto(); };
    // ((2.2.1, stage 3, K4) another number format: the formulas and values of the regions typed, written in it (as they are kept)
    store.onFormat('qalc.vol.custom', () => ({ vals: C.vals }), (v) => { if (v && v.vals) { C.vals = v.vals; saveC(); buildFields(); } });
    const buildFields = () => {
      cusFields.textContent = ''; C.inputs = {};
      const v = C.vals[C.kind];
      // (a rectangle starts as the drawn range)
      if (C.kind === 'rect') ['a', 'b', 'c', 'd'].forEach((k, i) => { if (!v[k]) v[k] = toDisplay(Q3.range[i] || ['-5', '5', '-5', '5'][i]); });
      const kname = CUS_KINDS.find((k) => k[0] === C.kind)[1];
      for (const row of CUS_ROWS[C.kind]) {
        const r = el('div', { class: 'cus-row' });
        for (const part of row) {
          if (typeof part === 'string') { r.append(el('span', { text: part })); continue; }
          const [key, ph] = part, area = key === 'ineq', curve = /^[gh]\d$/.test(key);
          const inp = el(area ? 'textarea' : 'input', { inputmode: 'text', autocapitalize: 'off', 'data-fk': area || curve ? 'x y' : '', 'data-fk-next': '', spellcheck: 'false', placeholder: ph, 'aria-label': kname + ' ' + ph, class: area ? 'cus-ineq' : 'cus-in cus-' + key });
          /* kinds */ inp.dataset.bk = area ? 'ceq' : curve ? 'cfx' : 'cval';
          if (area) { inp.rows = 2; inp.dataset.bkMore = AND_WORD(); }
          inp.value = v[key] || '';
          inp.addEventListener('input', () => { C.vals[C.kind][key] = inp.value; inp.removeAttribute('aria-invalid'); saveC(); });
          inp.addEventListener('change', () => volumeAuto());
          if (!area) inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); inp.blur(); } });
          C.inputs[key] = inp;
          r.append(inp);
        }
        cusFields.append(r);
      }
      if (C.kind === 'sector') cusFields.append(el('div', { class: 'cus-row' }, el('span', { text: tr('t.in.8ad909', 'θ in', 'θ の単位') }), el('span', { class: 'seg mini' }, bDeg, bRad)));
    };
    kindSel.addEventListener('change', () => { C.kind = kindSel.value; saveC(); buildFields(); C.clearErr(); volumeAuto(); });
    C.clearErr = () => { cusErr.textContent = ''; for (const k in C.inputs) C.inputs[k].removeAttribute('aria-invalid'); };
    C.showErr = (field, text) => {
      const inp = C.inputs[field];
      cusErr.textContent = (inp ? inp.getAttribute('placeholder') + tr('t.x.ceca32', ': ', '：') : '') + text;
      if (inp) inp.setAttribute('aria-invalid', 'true');
      cusText.textContent = '';
    };
    C.text = cusText;
    // one tap: a graph, the region and its kind
    const CUS_EX = [
      [tr('t.xy-over-x-y-x.c64ab6', 'xy over x² ≤ y ≤ x', 'xy・x² ≤ y ≤ x'), 'x y', ['-0.25', '1.25', '-0.25', '1.25'], 'xs', { a: '0', b: '1', g1: 'x^2', g2: 'x' }],
      [tr('t.half-an-ellipse.46712a', 'Half an ellipse', '楕円の半分'), '1', ['-2.5', '2.5', '-1.5', '1.5'], 'ineq', { ineq: 'x^2/4 + y^2 ≤ 1 ' + AND_WORD() + ' y ≥ 0' }],
      [tr('t.quarter-of-a-disk.894c0f', 'Quarter of a disk', '扇形（4 分の 1 の円）'), '1', ['-2.5', '2.5', '-2.5', '2.5'], 'sector', { cx: '0', cy: '0', R: '2', t1: '0', t2: '90' }],
      [tr('t.sin-x-integral-and-volume.e33265', 'sin x: integral and volume', 'sin x の積分と体積'), 'sin(x)', ['0', '2π', '0', '1'], 'rect', { a: '0', b: '2π', c: '0', d: '1' }]
    ];
    const cusEx = el('div', { class: 'rev-ex cus-ex' }, el('span', { class: 'area-lbl', text: tr('t.examples.2b8a0d', 'Examples: ', '例：') }),
      ...CUS_EX.map(([label, exprs, range, kind, vals]) => tapButton({ class: 'area-chip', text: label }, () => {
        C.kind = kind; kindSel.value = kind; C.vals[kind] = Object.assign({}, vals);
        if (kind === 'sector') setUnit('deg');
        saveC(); buildFields(); C.clearErr();
        Q3.ta.value = toDisplay(exprs);
        Q3.inputs.forEach((e, i) => { e.value = toDisplay(String(range[i])); });
        Q3.equalOnce = false;
        if (Q3.cards) Q3.cards.clear();
        setRegion('custom', true);
        Q3.volUI.regionSet = true;
        Q3.keep = true;
        Q3.go.click();
      })));
    const cusBox = el('div', { class: 'cus-box' }, el('div', { class: 'plot-range' }, kindSel), cusFields, cusErr, cusText, cusEx);
    // the values: the volume (parts below count as positive) or the integral (they count as negative)
    const bVol = tapButton({ text: tr('t.volume.3b18e8', 'Volume', '体積'), 'aria-label': tr('t.volume-parts-below-count-as.e96819', 'Volume: parts below count as positive', '体積：下の部分もプラス') }, () => setSigned(false));
    const bInt = tapButton({ text: tr('t.integral.e3b59c', 'Integral', '積分の値'), 'aria-label': tr('t.integral-parts-below-count.2303c4', 'Integral: parts below count as negative', '積分の値：下の部分はマイナス') }, () => setSigned(true));
    const signHint = el('span', { class: 'form-hint' });
    const signRow = el('div', { class: 'plot-range sign-row' }, el('span', { text: tr('t.value.8dce17', 'Value', '値') }), el('span', { class: 'seg mini' }, bVol, bInt), signHint);
    const setSigned = (s, quiet) => {
      Q3.volUI.signed = s; bVol.classList.toggle('on', !s); bInt.classList.toggle('on', s);
      bVol.setAttribute('aria-pressed', String(!s)); bInt.setAttribute('aria-pressed', String(s));
      signHint.textContent = s ? tr('t.parts-below-count-as.da335b', 'parts below count as negative', '下の部分はマイナス') : tr('t.parts-below-count-as.22a4e4', 'parts below count as positive', '下の部分もプラス');
      store.persist('qalc.vol.signed', s);
      if (!quiet) volumeAuto();
    };
    // quiet: only set (the caller calculates afterwards)
    const setRegion = (k, quiet) => {
      Q3.volUI.region = k;
      bEnc.classList.toggle('on', k === 'enc'); bRect.classList.toggle('on', k === 'rect'); bDisk.classList.toggle('on', k === 'disk'); bCus.classList.toggle('on', k === 'custom');
      for (const [b, kk] of [[bEnc, 'enc'], [bRect, 'rect'], [bDisk, 'disk'], [bCus, 'custom']]) b.setAttribute('aria-pressed', String(k === kk)); // a switch: read out as one (1.12.0)
      rangeText.hidden = k !== 'rect'; diskRow.hidden = k !== 'disk'; encText.hidden = k !== 'enc'; hint.hidden = k === 'enc'; hintEnc.hidden = k !== 'enc';
      cusBox.hidden = k !== 'custom'; signRow.hidden = k === 'enc';
      if (k === 'custom') { kindSel.value = C.kind; buildFields(); C.clearErr(); cusText.textContent = ''; }
      if (k === 'enc') encText.textContent = '';
      out.textContent = ''; ins.hidden = true;
      if (!quiet) volumeAuto();
    };
    // the color of the solid that is measured, as it is shown in the graph (1.8.4; draw3d sets it). 1.12.0
    // (BG21, the author's decision): a square of the color and a short name; the long sentence about a pale
    // gelatin in a skin of a deeper shade is gone
    const legend = el('div', { class: 'vol-legend', hidden: true }, el('i'), el('span', { text: tr('t.the-solid-measured.fa4c4c', 'The solid measured', '測っている立体') }));
    const hint = el('div', { class: 'form-hint', text: tr('t.the-values-are-those-of-the.2cfe9a', 'The values are those of the graph that is drawn. Parts below the plane (or the other surface) count as positive. The surface area is that of the two surfaces (or the surface and its floor on z = 0), without side walls.', 'いま描いているグラフの値です。平面（またはもう一方の曲面）より下の部分もプラスとして数えます。表面積は 2 つの曲面（または曲面と z = 0 の底面）の面積の和で、側面は含みません。') });
    const hintEnc = el('div', { class: 'form-hint', hidden: true, text: tr('t.the-values-are-those-of-the.0d3aba', 'The values are those of the graph that is drawn: the solid between the two surfaces (or between the surface and z = 0) over the part found, and its whole surface, the upper and the lower surface over that part.', 'いま描いているグラフの値です。見つけた部分での 2 つの曲面（または曲面と z = 0）の間の立体の体積と、その表面全体（その部分の上と下の曲面）の面積です。') });
    // 1.12.0 (BG21): the tools for z = f(x, y) in one part, hidden while the graph is a solid made elsewhere
    // (⟳ 3D, "View in 3D", "Solid from a profile"), whose values are shown instead (solidBox, showSolidValues)
    const tools = el('div', { class: 'vol-tools' },
      el('div', { class: 'plot-range' }, s1, el('span', { text: tr('t.and.cffa50', 'and', 'と') }), s2, el('span', { text: tr('t.x.da39a3', '', 'の間') })),
      el('div', { class: 'plot-range' }, el('span', { text: tr('t.region.0f2171', 'Region', '範囲') }), el('span', { class: 'seg mini' }, bRect, bDisk, bEnc, bCus), rangeText, diskRow, encText),
      cusBox, signRow,
      legend, out, ins,
      hint, hintEnc,
      buildShapes(SHAPES3D(), (k, v) => shapeTo3d(k, v, true), { text: tr('t.change-the-numbers.653656', 'Change the numbers', '数を変える'), fn: (k, v) => shapeTo3d(k, v, false) }));
    const solidBox = el('div', { class: 'solid-vals', hidden: true, 'aria-live': 'polite' });
    const box = el('div', { class: 'area-box' }, solidBox, tools);
    box.hidden = true;
    const toggle = el('button', { class: 'btn area-toggle vol-toggle', text: tr('t.volume-and-surface.566302', 'Volume and surface ▾', '体積・表面積 ▾') });
    // opened: the volume and the surface area of the drawn surface are shown at once
    toggle.setAttribute('aria-expanded', 'false');
    toggle.addEventListener('click', () => { box.hidden = !box.hidden; toggle.classList.toggle('on', !box.hidden); toggle.setAttribute('aria-expanded', String(!box.hidden)); if (!box.hidden) volumeSurfacesChanged(); else { Q3.volUI.gen.next(); Q3.volShade = null; Q3.liqBuf = null; requestDraw3d(); } });
    s1.addEventListener('change', () => { if (s2.value === s1.value) s2.value = 'plane'; volumeAuto(); });
    s2.addEventListener('change', () => volumeAuto());
    R.addEventListener('change', () => volumeAuto());
    R.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); R.blur(); } });
    ins.addEventListener('click', () => { if (Q3.volExpr) useExample(Q3.volExpr); });
    Q3.volUI = { s1, s2, out, ins, box, rangeText, encText, R, toggle, setRegion, legend, gen: QalcCore.async.latest('volume'), timer: 0, cus: C, signed: false, setSigned, tools, solidBox };
    // ((2.3.1, T-09) the volume and the surface are of the formulas drawn and of the region as they were worked out
    Q3.fits = QC.fn.answersFor([() => [Q3.ta], () => box.querySelectorAll('.disk-row input, .cus-row input, .cus-row textarea')], () => [out, ins]);
    box.addEventListener('input', Q3.fits.see);
    setRegion('rect', true);
    setSigned(store.get('qalc.vol.signed', false) === true, true);
    setUnit(C.unit);
    return el('div', { class: 'area-wrap' }, toggle, box);
  }
  // the volume and then the surface area of the surfaces that are chosen (the drawn ones), a moment
  // after the last change; a newer change or calculation stops the older one from writing its result
  function volumeAuto() {
    const U = Q3.volUI;
    if (!U || U.box.hidden || solidNow()) return;
    U.gen.next();
    clearTimeout(U.timer);
    U.timer = setTimeout(async () => {
      if (U.box.hidden) return;
      await volumeAndSurface(U.gen.now());
    }, 80);
  }
  // 1.12.0 (BG21): the surface area is not looked for when the volume could not be measured for a reason
  // that holds for it too (the region: no real values in part of a disk), so the reason is said once
  async function volumeAndSurface(seq) {
    { const j = Q3.fresh(); if (j) await j; } // ((2.2.1, WW-5) a 3D graph made with other settings is drawn again first
    const U = Q3.volUI;
    Q3.fits.made(1);
    const v = await computeVolume(seq);
    if (U.gen.current(seq) && !U.box.hidden && !(v && v.reason)) await computeSurface(true, seq, v);
  }
  // a sphere of radius r: the upper and the lower half over the disk of radius r, round (the same
  // scale on all axes), with its volume and surface area
  async function drawSphere(r) { // await-ok(2): the sphere the button asks for, put into the box and drawn
    clearVolume();
    const n = numberOr(await askNumber(r), NaN, Bridge.noAnswer);
    if (typeof n === 'string') { toast(n, 2400); return; } // (NG-303)
    if (!(n > 0)) { toast(tr('t.the-size-must-be-a-positive.c5d493', 'The size must be a positive number', '大きさは正の数にしてください'), 2000); return; }
    const r2 = (await symText(`(${r})^2`)) || `(${r})^2`;
    const top = `√(${r2} − x^2 − y^2)`;
    const w = n * 1.1;
    Q3.ta.value = toDisplay(top + '\n−' + top);
    Q3.inputs.forEach((e, i) => { e.value = toDisplay(String(r6(i % 2 ? w : -w))); });
    if (Q3.resEl && Number(Q3.resEl.value) < 61) Q3.resEl.value = '61';
    Q3.equalOnce = true; // round for this drawing, and kept with its formulas (1.16.2, B1)
    keepEqual3d(Q3.ta.value);
    if (Q3.cards) Q3.cards.clear(); // (the sphere is not the sample that was marked, 1.8.2)
    Q3.keep = true;
    Q3.pending = async () => {
      const U = Q3.volUI;
      U.box.hidden = false; U.toggle.classList.add('on');
      volumeSurfacesChanged(true);
      U.s1.value = '0'; U.s2.value = '1';
      U.setRegion('disk', true); U.R.value = toDisplay(r);
      clearTimeout(U.timer);
      await volumeAndSurface(U.gen.next());
    };
    Q3.go.click();
  }
  // a calculation that is running is given up and its place emptied (another graph is on its way)
  function clearVolume() {
    const U = Q3.volUI;
    if (!U) return;
    U.gen.next();
    clearTimeout(U.timer);
    U.out.textContent = ''; U.ins.hidden = true;
    Q3.volShade = null;
  }
  // the solid that is measured, for draw3d (1.8.4): the chosen surfaces of this graph and the
  // region, with the radius of a disk as a number (the engine is asked when it is an expression)
  async function setVolumeShade(S) {
    const D = Q3.data, live = () => Q3.data === D; // ((2.2.1, stage 2) the shade of the surfaces drawn now (other ones meanwhile: none)
    if (!S || !D) { Q3.volShade = null; requestDraw3d(); return; }
    let R = 0;
    if (S.disk) { R = Number(S.R); if (!isFinite(R)) R = numberOr(await askNumber(S.R), NaN, () => NaN); }
    if (!live()) return;
    Q3.volShade = S.disk && !(R > 0) ? null : { D, fi: D.series.indexOf(S.f), gi: S.g ? D.series.indexOf(S.g) : -1, disk: S.disk, R };
    // 1.11.0: the enclosed part: d (above 0 inside, with the sign found) at the points of the drawn grid
    if (Q3.volShade && S.enc) {
      const f = S.f.z, g = S.g ? S.g.z : null, sg = S.enc.sign, d = new Float64Array(f.length);
      for (let k = 0; k < f.length; k++) { const a = f[k], b = g ? g[k] : 0; d[k] = a === null || b === null ? NaN : sg * (a - b); }
      Q3.volShade.enc = d;
    }
    requestDraw3d();
  }
  // ---- a solid made elsewhere (1.12.0, BG21)
  // The 3D view of a solid of revolution (⟳ 3D and "View in 3D" of "Make a solid", "Solid from a profile")
  // or of a solid with cross sections is drawn with formulas that have no real value outside the solid
  // (√(min(0, …))), and the tools for z = f(x, y) cannot measure it over a rectangle or a disk: on the
  // author's phone, "Could not calculate the volume" and "… the surface area" on the rectangle, and on the
  // disk a message about missing real values twice, which sent one to the rectangle. Q3.solid (set by
  // openPlot3dWith) holds the values found where the solid was made: "Volume and surface" shows them, and
  // the tools come back only when other formulas are drawn. (exprs: the formulas as first read; fresh until then)
  function solidNow() {
    const so = Q3.solid;
    // (D6: a solid of "Shapes" has no formulas: its values stay while it is shown)
    if (so && so.model) { if (!Q3.model) Q3.solid = null; return Q3.solid; }
    if (so && !so.fresh && (!Q3.exprs || so.exprs !== Q3.exprs.join('\n'))) Q3.solid = null;
    return Q3.solid;
  }
  function showSolidValues() {
    const U = Q3.volUI, so = solidNow();
    if (!U) return;
    U.tools.hidden = !!so; U.solidBox.hidden = !so;
    if (!so) return;
    clearVolume(); Q3.liqBuf = null; requestDraw3d(); // (the ordinary shading: not the measured solid)
    U.solidBox.textContent = '';
    U.solidBox.append(el('div', { class: 'solid-title', text: so.title }));
    for (const v of so.values()) {
      const val = el('span', { class: 'geo-val' });
      if (v.result) showResult(val, valueShown(v.result)); else val.textContent = v.text || '…';
      const node = tapButton({ class: 'geo-row' }, () => { if (v.expr) resultSheet({ title: v.name, expr: v.expr, shown: v.result ? valueShown(v.result) : v.text, value: { ask: v.expr, near: true } }); else if (v.text) valueSheet(v.name, v.text); });
      node.append(el('span', { class: 'geo-name' }, v.name, v.small ? el('small', { text: v.small }) : ''), val);
      U.solidBox.append(node);
    }
    U.solidBox.append(el('div', { class: 'form-hint', text: so.hint }));
  }
  // a value of that solid found later (the surface areas come after the volume): shown while it is the solid
  function solidRefresh(src) {
    const U = Q3.volUI;
    if (U && !U.box.hidden && Q3.solid && Q3.solid.src === src) showSolidValues();
  }
  // "Volume and surface" closed (a solid made elsewhere opens with it closed: its state is not the graph's before)
  function closeVolumeBox() {
    const U = Q3.volUI;
    if (!U) return;
    U.box.hidden = true; U.toggle.classList.remove('on'); U.toggle.setAttribute('aria-expanded', 'false');
    clearVolume(); Q3.liqBuf = null;
  }
  // the lists of surfaces follow the graph; quiet: without calculating (the caller does)
  function volumeSurfacesChanged(quiet) {
    const U = Q3.volUI;
    if (!U) return;
    // (1.12.0, BG21: the values of a solid made elsewhere; the tools again for other formulas)
    if (solidNow() || U.tools.hidden) showSolidValues();
    if (Q3.solid) return;
    const k1 = U.s1.value, k2 = U.s2.value, D = Q3.data;
    U.s1.textContent = ''; U.s2.textContent = '';
    const series = D ? D.series : [];
    series.forEach((s, i) => { U.s1.append(el('option', { value: String(i), text: clip(toDisplay(s.label || s.expr), 30) })); U.s2.append(el('option', { value: String(i), text: clip(toDisplay(s.label || s.expr), 30) })); });
    U.s2.prepend(el('option', { value: 'plane', text: tr('t.the-plane-z-0.956dbd', 'the plane z = 0', '平面 z = 0') }));
    const same = U.count === series.length;
    U.count = series.length;
    const ok = (k) => k !== '' && !!series[Number(k)];
    U.s1.value = same && ok(k1) ? k1 : '0';
    U.s2.value = same && (k2 === 'plane' || ok(k2)) ? k2 : (series.length > 1 ? '1' : 'plane');
    if (U.s2.value === U.s1.value) U.s2.value = 'plane';
    const [x0, x1, y0, y1] = Q3.range;
    U.rangeText.textContent = 'x ' + toDisplay(x0 || '-5') + ' 〜 ' + toDisplay(x1 || '5') + tr('t.x.d3bc9a', ', ', '、') + 'y ' + toDisplay(y0 || '-5') + ' 〜 ' + toDisplay(y1 || '5');
    if (!U.R.value) U.R.value = toDisplay(r6(Math.min(Math.abs(Number(x0) || 5), Math.abs(Number(x1) || 5), Math.abs(Number(y0) || 5), Math.abs(Number(y1) || 5))));
    U.out.textContent = ''; U.ins.hidden = true;
    // (1.11.0: for a new graph, "Enclosed" when the chosen surfaces cross or end inside the drawn
    // range, else the rectangle as before; a sample or the sphere of the shapes sets its own region after this)
    if (U.dataSeen !== D) {
      U.dataSeen = D;
      if (U.regionSet) U.regionSet = false; // (a sample: its own region, as before)
      else { const S = volumeSetup(true); U.setRegion(S && encFits(S) ? 'enc' : 'rect', true); }
    }
    if (!quiet) volumeAuto();
  }
  // the chosen surfaces and region, or null (with a message; none when silent)
  function volumeSetup(silent) {
    const U = Q3.volUI, D = Q3.data;
    if (!D || !D.series.length) { if (!silent) U.out.textContent = tr('t.draw-a-graph-first.00e30e', 'Draw a graph first', '先にグラフを描いてください'); return null; }
    const f = D.series[Number(U.s1.value)], g = U.s2.value === 'plane' ? null : D.series[Number(U.s2.value)];
    if (!f) return null;
    const disk = U.region === 'disk', R = normalizeExpr.typed(U.R.value);
    if (disk && !R) { if (!silent) U.out.textContent = tr('t.enter-the-radius-r.08ccf8', 'Enter the radius R', '半径 R を入れてください'); return null; }
    const [x0, x1, y0, y1] = Q3.range.map((v, i) => v || ['-5', '5', '-5', '5'][i]);
    return { U, f, g, disk, R, x0, x1, y0, y1, es: g ? [f.expr, g.expr] : [f.expr] };
  }
  // 1.9.3: the part of the region where the surfaces have real values. The sample "Doughnut" has
  // real values only on a ring: until 1.9.2 the points without them were counted all the same
  // (abs(f − g) and √(1 + f_x² + f_y²) can be real there), and its volume was 76.85, not 4π². The
  // grid of the graph tells whether a surface lacks real values somewhere in the region. Then the
  // surfaces are read along 16 rays from the origin: when every ray has the same parts with real
  // values, they are rings (or a disk) around the origin, and those rings are measured in polar
  // coordinates, between radii found exactly along the x axis. Else a rectangle counts only the
  // points where the surfaces are real (about 4 digits), and a disk is not measured.
  // Returns null (the region as it is), { rings, note }, { mask: true } or { error }.
  const realRegionCache = Bridge.fresh.derivedCache('realRegion', { defs: true });
  async function realRegion(S) {
    const key = JSON.stringify([S.es, S.disk, S.disk ? S.R : [S.x0, S.x1, S.y0, S.y1], iOpts()]);
    if (realRegionCache.has(key)) return realRegionCache.get(key);
    const told = { unsure: false }, res = await findRealRegion(S, told);
    if (res === undefined) return null; // (the engine did not answer: not kept)
    if (told.unsure) return res; // ((2.2.1, GR-1) nor what the samples alone said, without its answer about the edge)
    realRegionCache.set(key, res);
    if (realRegionCache.size > 50) realRegionCache.delete(realRegionCache.keys().next().value);
    return res;
  }
  async function findRealRegion(S, told) {
    const D = Q3.data, es = S.es, zs = [S.f.z].concat(S.g ? [S.g.z] : []);
    const X0 = D.xs[0], X1 = D.xs[D.nx - 1], Y0 = D.ys[0], Y1 = D.ys[D.ny - 1];
    const inner = Math.min(-X0, X1, -Y0, Y1); // the largest disk around the origin in the grid (≤ 0: the origin is outside)
    let R = NaN;
    if (S.disk) { R = Number(S.R); if (!isFinite(R)) R = numberOr(await askNumber(S.R), NaN, () => { told.unsure = true; return NaN; }); if (!(R > 0)) return null; } // ((NG-302) no answer: not kept as "no region")
    if (!S.disk || R <= inner) {
      let gap = false;
      for (let j = 0; j < D.ny && !gap; j++) for (let i = 0; i < D.nx; i++) {
        if (S.disk && D.xs[i] * D.xs[i] + D.ys[j] * D.ys[j] > R * R) continue;
        const k = j * D.nx + i;
        if (zs.some((z) => !(z[k] === z[k]))) { gap = true; break; }
      }
      if (!gap) return null;
    }
    const rmax = S.disk ? R : Math.sqrt(Math.max(X0 * X0, X1 * X1) + Math.max(Y0 * Y0, Y1 * Y1)), rmaxText = S.disk ? S.R : engineNum(rmax);
    const one = es.length === 1;
    const ringsText = (rings) => rings.map((p) => (p.lo === 0 ? 'r ≤ ' + p.b : p.a + ' ≤ r ≤ ' + p.b)).join(tr('t.and.4f4133', ' and ', '、'));
    const fit = (rings) => ({ rings, note: (one ? trf('t.only-where-the-surface-has.ca3605', 'Only where the surface has real values: {0} (r = √(x² + y²))', '曲面に実数の値がある {0} の部分だけで計算しました（r = √(x² + y²)）', ringsText(rings))
      : trf('t.only-where-both-surfaces.61c484', 'Only where both surfaces have real values: {0} (r = √(x² + y²))', '2 つの曲面に実数の値がある {0} の部分だけで計算しました（r = √(x² + y²)）', ringsText(rings))) });
    // (1.12.0, BG21: the volume and the surface area both, said once, and the way out offered by computeVolume:
    // the enclosed part, or a smaller disk; until then it sent one to the rectangle, which may not measure them either)
    const notRound = () => (S.disk ? { error: tr('t.the-surfaces-have-no-real.00998a', 'The surfaces have no real values in part of this disk, so the volume and the surface area cannot be measured over it.', '曲面に実数の値がない部分がこの円の中にあるので、この円では体積と表面積を測れません。'), offer: true } : { mask: true });
    // 16 rays: r from 0 to the edge of the disk or to the farthest corner of the rectangle
    const K = 16, exprs = [];
    for (let k = 0; k < K; k++) {
      const [c, s] = k % 4 === 0 ? [['1', '0'], ['0', '1'], ['−1', '0'], ['0', '−1']][k / 4] : [engineNum(Math.cos(2 * Math.PI * k / K)), engineNum(Math.sin(2 * Math.PI * k / K))];
      for (const e of es) exprs.push(subXY(e, `x × (${c})`, `x × (${s})`));
    }
    const pts = [];
    for (let i = 0; i < exprs.length; i += 12) {
      const s = await realSamples(exprs.slice(i, i + 12), '0', rmaxText, 300);
      if (!s) return undefined;
      pts.push(...s);
    }
    const rays = [];
    for (let k = 0; k < K; k++) {
      let parts = [{ lo: 0, hi: rmax, a: '0', b: rmaxText }];
      for (let m = 0; m < es.length; m++) parts = intersectParts(parts, await realIntervals(exprs[k * es.length + m], pts[k * es.length + m], 0, rmax, '0', rmaxText, false));
      rays.push(parts);
    }
    const tol = 2.5 * rmax / 300;
    const round = rays.every((p) => p.length === rays[0].length && p.every((q, i) => Math.abs(q.lo - rays[0][i].lo) <= tol && Math.abs(q.hi - rays[0][i].hi) <= tol));
    if (!round) return notRound();
    // the radii, exactly, along the x axis (y = 0, r = x)
    const e0 = es.map((e) => subXY(e, 'x', '0'));
    const s0 = await realSamples(e0, '0', rmaxText, 400);
    if (!s0) return undefined;
    let rings = [{ lo: 0, hi: rmax, a: '0', b: rmaxText }];
    for (let m = 0; m < es.length; m++) { const q = await realIntervals(e0[m], s0[m], 0, rmax, '0', rmaxText, true); if (q.unsure) told.unsure = true; rings = intersectParts(rings, q); }
    if (!rings.length) return { error: tr('t.the-surfaces-have-no-real.5d1b15', 'The surfaces have no real values in this region', 'この範囲では曲面に実数の値がありません') };
    if (rings.length === 1 && rings[0].lo === 0 && rings[0].hi === rmax) return null; // real on every ray (the gaps of the grid are poles)
    if (rings.length !== rays[0].length) return notRound();
    if (S.disk) return fit(rings);
    // a rectangle: the rings must lie in it
    const last = rings[rings.length - 1];
    return last.hi < rmax && last.hi <= inner * (1 + 1e-12) ? fit(rings) : notRound();
  }
  // true when f − g (or f) takes both signs at the points of the drawn grid (1.9.3)
  function signChanges(S) {
    const f = S.f.z, g = S.g ? S.g.z : null;
    let pos = false, neg = false;
    for (let k = 0; k < f.length && !(pos && neg); k++) {
      const v = f[k] - (g ? g[k] : 0);
      if (v > 0) pos = true; else if (v < 0) neg = true;
    }
    return pos && neg;
  }
  const polar = (e) => subXY(e, '\\r cos(\\θ)', '\\r sin(\\θ)');
  // ∬ F over the region: the exact double integral (as text), its value if the engine finds it, the numeric value
  // ∬ F over the region as an expression for the engine (polar coordinates for a disk or rings)
  function regionExpr(S, exprF) {
    const turn = fullTurn();
    const ring = (r0, r1) => `integrate(integrate((${polar(exprF)}) × \\r, ${r0}, ${r1}, \\r), 0, ${turn}, \\θ)` + (turn === '2π' ? '' : ` × 2π/${turn}`);
    if (S.real && S.real.rings) return S.real.rings.map((p) => ring(p.a, p.b)).join(' + ');
    return S.disk ? ring(0, S.R) : `integrate(integrate(${exprF}, ${S.x0}, ${S.x1}, x), ${S.y0}, ${S.y1}, y)`;
  }
  // its numeric value: { num, missing } (Simpson's rule on 97 × 97 points for a rectangle: about
  // 8 correct digits for a smooth surface)
  async function regionNumeric(S, F) {
    if (S.real && S.real.rings) {
      let t = 0, digits = 10;
      for (const p of S.real.rings) { const r = await tsAnnulus(F, p.a, p.b); t += r.v; digits = Math.min(digits, r.digits); }
      return { num: t, missing: 0, digits };
    }
    if (S.disk) { const r = await tsDisk(F, S.R); return { num: r.v, missing: 0, digits: r.digits }; }
    const r = await simpsonRect(F, S.x0, S.x1, S.y0, S.y1, S.real && S.real.mask ? S.es : null);
    return { num: r.v, missing: r.missing, digits: r.digits };
  }
  // the digits shown: a rectangle with points left out where the surfaces have no real value gives about 4
  const regionDigits = (S, n) => Math.min(S.disk || (S.real && S.real.rings) ? 10 : 8, (n && n.digits) || 10);
  // the exact value is tried for a few seconds only (some double integrals keep the engine busy).
  // 1.8.2: 3 s for the volume and 2 s for each surface (8 s until 1.8.1). Every exact value of the
  // samples is found in 0.11 s or less on a PC, and a search that finds none uses all the time, so
  // the numeric value now becomes final much sooner and no exact value of the samples is lost.
  const VOLUME_EXACT_MS = 3000, SURFACE_EXACT_MS = 2000;
  const regionExact = (S, ix, ms) => exactIntegral(ix, Math.min(ms || VOLUME_EXACT_MS, timeLimit() * 1000));
  // early(value, missing): called with the numeric value as soon as it is known, before the exact
  // value is looked for
  async function regionIntegral(S, F, signedF, early) {
    const ix = regionExpr(S, signedF || F);
    const n = await regionNumeric(S, F);
    if (early) early(bestValue(null, n.num, regionDigits(S, n)), n.missing);
    // (with points left out, the exact integral over the whole rectangle would count them: not asked for)
    const ex = S.real && S.real.mask ? null : await regionExact(S, signedF ? `abs(${ix})` : ix);
    return { expr: ix, val: bestValue(ex, n.num, regionDigits(S, n)), missing: n.missing };
  }
  // a value shown before the exact one has been looked for: "about 39.939589 (checking…)"
  const aboutValue = (name, val) => name + tr('t.about.5cfba2', ' about ', ' 約 ') + valueShown(val.text.replace(/^≈ /, '')) + tr('t.checking-for-an-exact-value.ac8d27', ' (checking for an exact value…)', '（厳密な値を確かめています…）');
  // seq: the number of this calculation (a button press takes a new one); a result is written only
  // while no newer calculation has started
  async function computeVolume(seq) {
    if (Q3.volUI && Q3.volUI.region === 'enc') return computeEnclosed(seq);
    if (Q3.volUI && Q3.volUI.region === 'custom') return computeCustom(seq);
    const S = volumeSetup();
    if (!S) { setVolumeShade(null); return; }
    const { U, f, g } = S;
    if (seq === undefined) { clearTimeout(U.timer); seq = U.gen.next(); }
    await setVolumeShade(S);
    if (!U.gen.current(seq)) return;
    U.out.textContent = tr('t.calculating.c57377', 'Calculating…', '計算中…');
    U.ins.hidden = true;
    S.real = await realRegion(S);
    if (!U.gen.current(seq)) return;
    if (S.real && S.real.error) {
      U.out.textContent = S.real.error;
      if (S.real.offer) await encOffer(S, seq, tr('t.choose-a-smaller-radius-r.a8af28', 'Choose a smaller radius R.', '半径 R を小さくしてください。'));
      return { reason: true }; // (the region: the surface area is not looked for, BG21)
    }
    const d = g ? `(${f.expr}) − (${g.expr})` : f.expr;
    // 1.11.0: or the integral, where the parts below count as negative
    const signed = U.signed;
    const r = await regionIntegral(S, signed ? d : `abs(${d})`, signed ? null : d, (v) => { if (v && U.gen.current(seq)) U.out.textContent = aboutValue(signed ? tr('t.integral.e3b59c', 'Integral', '積分の値') : tr('t.volume.3b18e8', 'Volume', '体積'), v); });
    if (!U.gen.current(seq)) return;
    if (!r.val) { U.out.textContent = signed ? tr('t.could-not-calculate-the.2f2d40', 'Could not calculate the integral', '積分の値を計算できませんでした') : tr('t.could-not-calculate-the.7a8d22', 'Could not calculate the volume', '体積を計算できませんでした'); return { fail: true, signed }; }
    U.out.textContent = '';
    showResult(U.out, (signed ? tr('t.integral.c12d5b', 'Integral ', '積分の値 ') : tr('t.volume.fa15ea', 'Volume ', '体積 ')) + valueShown(shownValue(r.val), 'graph', 'vol'));
    if (S.real && S.real.note) U.out.append(el('div', { class: 'form-hint', text: S.real.note }));
    if (r.missing) U.out.append(el('div', { class: 'form-hint', text: trf('t.points-without-a-real-value.c61fa8', '{0} points without a real value were left out (the value is approximate)', '実数の値がない {0} 点を除いています（おおよその値です）', r.missing) }));
    Q3.volExpr = r.expr;
    U.ins.hidden = false;
    return { ok: true };
  }
  // 1.12.0 (BG21): where the surfaces have no real values in part of the region, the enclosed part, which
  // counts only the points where they are real, is offered with one button when it is found there (not
  // the rectangle or the disk, which cannot measure such surfaces); else the other way out (other)
  async function encOffer(S, seq, other, box) {
    const U = S.U, E = await encRegion(S);
    if (!U.gen.current(seq)) return;
    box = box || U.out;
    if (E && !E.error && E.parts && E.parts.length) {
      box.append(el('div', { class: 'form-hint vol-offer' }, el('span', { text: tr('t.enclosed-measures-only-where.59d718', '"Enclosed" measures only where the surfaces have real values. ', '「囲まれた部分」なら、実数の値がある部分だけで測れます。') }),
        tapButton({ class: 'btn vol-out-btn', text: tr('t.measure-the-enclosed-part.75f243', 'Measure the enclosed part', '囲まれた部分で測る') }, () => U.setRegion('enc'))));
    } else if (other) box.append(el('div', { class: 'form-hint', text: other }));
  }
  // the area of the surfaces: ∬ √(1 + f_x² + f_y²), for each surface (the floor z = 0: the area of the region)
  // append: below the volume that is shown (else in its place)
  async function computeSurface(append, seq, prior) {
    if (Q3.volUI && (Q3.volUI.region === 'enc' || Q3.volUI.region === 'custom')) return; // (computeEnclosed and computeCustom give both)
    const S = volumeSetup();
    if (!S) return;
    const { U, f, g } = S;
    if (seq === undefined) { clearTimeout(U.timer); seq = U.gen.next(); }
    const out = append ? el('div', { class: 'area-out' }) : U.out;
    if (append) U.out.append(out); else { U.out.textContent = ''; U.ins.hidden = true; }
    out.textContent = tr('t.calculating-the-surface-area.a88a2a', 'Calculating the surface area…', '表面積を計算中…');
    // (1.12.0, BG21: when the volume could not be calculated either, one line says both)
    const fail = (text) => {
      if (!U.gen.current(seq)) return;
      if (!text && append && prior && prior.fail && !prior.signed) { U.out.textContent = tr('t.could-not-calculate-the.586fb1', 'Could not calculate the volume or the surface area', '体積と表面積を計算できませんでした'); return; }
      out.textContent = text || tr('t.could-not-calculate-the.478eea', 'Could not calculate the surface area', '表面積を計算できませんでした');
    };
    const parts = [], names = [], items = [];
    let missing = 0;
    S.real = await realRegion(S);
    if (!U.gen.current(seq)) return;
    if (S.real && S.real.error) { fail(S.real.error); return; }
    // the floor z = 0 under one surface: the region, or (1.9.3) its part where the surface has real values
    const rings = S.real && S.real.rings, mask = S.real && S.real.mask;
    // a surface usually stands upright where its real values end (√(1 − x²) at x = ±1), and the points
    // of a grid cannot follow that: √(1 − x²) on [−2, 2]² gave 19 for 4π + 8 ≈ 20.57. Not measured.
    // (1.12.0, BG21: the enclosed part offered with one button when it is found; else a rectangle inside them)
    if (mask) {
      fail(tr('t.the-surface-area-cannot-be.d23d6b', 'The surface area cannot be measured over this rectangle: the surfaces end inside it, where their real values end.',
        '表面積はこの長方形では測れません。曲面が長方形の中で終わっています（実数の値がなくなる所）。'));
      await encOffer(S, seq, tr('t.choose-a-rectangle-inside.5e9ddb', 'Choose a rectangle inside the surfaces.', '曲面の内側の長方形を選んでください。'), out);
      return;
    }
    const under = rings ? rings.map((p) => `π × ((${p.b})^2 − (${p.a})^2)`).join(' + ') : S.disk ? `π × (${S.R})^2` : `abs(((${S.x1}) − (${S.x0})) × ((${S.y1}) − (${S.y0})))`;
    let floor = g ? null : await exactIntegral(under, 3000);
    if (!U.gen.current(seq)) return;
    // ((2.3.0, NG-274) with a decimal in it, π × 1.5², it has no exact value and was left out without a word: 8.39 and not 15.46 for e^(−x² − y²)
    // over the disk of radius 1.5)
    if (!g && !floor) {
      const v = numberOr(await askNumber(under), NaN, () => NaN);
      if (!U.gen.current(seq)) return;
      floor = bestValue(null, v);
      if (!floor) { fail(); return; }
    }
    // the numeric value of each surface first: their sum is shown while the exact values are looked for
    for (const s1 of g ? [f, g] : [f]) {
      const A = await surfaceText(s1.expr);
      if (!U.gen.current(seq)) return;
      if (!A) { fail(); return; }
      const n = await regionNumeric(S, A);
      if (!U.gen.current(seq)) return;
      items.push({ A, n, name: clip(s1.expr, 24) });
    }
    if (items.every((it) => isFinite(it.n.num))) {
      const sum = items.reduce((t, it) => t + it.n.num, floor ? floor.v : 0);
      out.textContent = aboutValue(tr('t.surface-area.412007', 'Surface area', '表面積'), { text: fmtV(+sum.toPrecision(Math.min(...items.map((it) => regionDigits(S, it.n))))) });
    }
    for (const it of items) {
      const val = bestValue(await regionExact(S, regionExpr(S, it.A), SURFACE_EXACT_MS), it.n.num, regionDigits(S, it.n));
      if (!U.gen.current(seq)) return;
      if (!val) { fail(); return; }
      parts.push(val); names.push(it.name);
      missing += it.n.missing;
    }
    if (floor) { parts.push(floor); names.push(tr('t.floor-z-0.577550', 'floor z = 0', '底面 z = 0')); }
    const total = await sumValues(parts);
    if (!U.gen.current(seq)) return;
    out.textContent = '';
    showResult(out, tr('t.surface-area.a0bf36', 'Surface area ', '表面積 ') + valueShown(shownValue(total), 'graph', 'area'));
    out.append(el('div', { class: 'form-hint', text: parts.map((p, i) => names[i] + tr('t.x.ceca32', ': ', '：') + valueShown(shownValue(p), 'graph', 'area').replace(/^= /, '')).join(tr('t.x.0d0c4d', ' / ', ' ／ ')) }));
    if (S.real && S.real.note && !append) out.append(el('div', { class: 'form-hint', text: S.real.note }));
    if (missing) out.append(el('div', { class: 'form-hint', text: trf('t.points-without-a-real-value.c61fa8', '{0} points without a real value were left out (the value is approximate)', '実数の値がない {0} 点を除いています（おおよその値です）', missing) }));
  }

  // ---- the part enclosed by two surfaces (1.11.0)
  // "Enclosed" measures the solid between two surfaces where one is above the other, bounded by where
  // they meet (or by where they end, as the two halves of a sphere), or the part of a surface above
  // the plane z = 0: z = x² + y² and z = 4 give the disk x² + y² ≤ 4 without choosing it. The surfaces
  // are read on a grid of ENC_N × ENC_N points over the drawn range (d = f − g, and the integrands of
  // the surface area), the points where d > 0 and the surfaces are real are joined into parts
  // (neighbours across and down), and each part is looked at in turn:
  // - a disk or a ring around a centre (x² + y² ≤ 4, (x − 1)² + y² ≤ 1): the distances of its edge
  //   from its centre of mass take one or two values; the centre and the squares of the radii are made
  //   simple numbers, and the engine checks that d is 0 on those circles. Then the integrals are
  //   taken in polar coordinates around the centre, exactly when the engine finds them (else by the
  //   rule of tsAnnulus);
  // - a rectangle (it fills the rectangle around it): each side is a line where the surfaces meet
  //   (made a simple number and checked) or an edge of the drawn range; iterated integrals;
  // - anything else: each cell of the grid is cut into two triangles, which are cut along d = 0, and
  //   the integrand is taken as linear on each piece; the same on every other point tells the digits
  //   that can be trusted.
  // A part that reaches the edge of the drawn range is cut there: that is said, and its value inside
  // is given. Several parts are given one by one and their sum.
  const ENC_N = 161;
  // d = f − g (or f above z = 0), with the sign that makes the parts closed (two surfaces: the one
  // that is above inside where they meet, z = 4 above z = x² + y²; with the plane: the surface above it)
  const encD = (S, sign) => (S.g ? (sign > 0 ? `(${S.f.expr}) − (${S.g.expr})` : `(${S.g.expr}) − (${S.f.expr})`) : S.f.expr);
  // the grid: { xs, ys, z: [d, …integrands] } or null
  async function encGrid(S, exprs) {
    const r = await Bridge.send('plot3d', { exprs, xmin: S.x0, xmax: S.x1, ymin: S.y0, ymax: S.y1, nx: ENC_N, ny: ENC_N, opts: sampleOpts(), timeout: Math.max(20000, timeLimit() * 1000) });
    if (!r.ok || !Array.isArray(r.series) || r.series.length !== exprs.length || r.series.some((s) => s.complete === false)) return null;
    return { xs: r.x, ys: r.y, z: r.series.map((s) => s.z.map((v) => (typeof v === 'number' && isFinite(v) ? v : NaN))) };
  }
  // the parts where d (a list of values on the grid nx × ny) is above 0: [{ ks, i0, i1, j0, j1, cut }]
  function encParts(d, nx, ny) {
    let dmax = 0;
    for (const v of d) if (v === v && Math.abs(v) > dmax) dmax = Math.abs(v);
    const tol = dmax * 1e-12, lab = new Int32Array(nx * ny).fill(-1), parts = [];
    const inn = (k) => d[k] > tol;
    for (let k0 = 0; k0 < nx * ny; k0++) {
      if (lab[k0] >= 0 || !inn(k0)) continue;
      const p = { ks: [], i0: nx, i1: -1, j0: ny, j1: -1, cut: false }, stack = [k0];
      lab[k0] = parts.length;
      while (stack.length) {
        const k = stack.pop(), i = k % nx, j = (k / nx) | 0;
        p.ks.push(k);
        if (i < p.i0) p.i0 = i; if (i > p.i1) p.i1 = i; if (j < p.j0) p.j0 = j; if (j > p.j1) p.j1 = j;
        if (i === 0 || j === 0 || i === nx - 1 || j === ny - 1) p.cut = true;
        for (const q of [i > 0 ? k - 1 : -1, i < nx - 1 ? k + 1 : -1, j > 0 ? k - nx : -1, j < ny - 1 ? k + nx : -1]) {
          if (q >= 0 && lab[q] < 0 && inn(q)) { lab[q] = parts.length; stack.push(q); }
        }
      }
      parts.push(p);
    }
    return { parts, lab, dmax };
  }
  // the points on the edge of a part (between a point inside and one outside: where d is 0 by the
  // straight line between them, or halfway when the outside one has no real value): [[x, y], …]
  function encEdge(p, lab, id, d, xs, ys) {
    const nx = xs.length, ny = ys.length, out = [];
    for (const k of p.ks) {
      const i = k % nx, j = (k / nx) | 0;
      for (const [qi, qj] of [[i - 1, j], [i + 1, j], [i, j - 1], [i, j + 1]]) {
        if (qi < 0 || qj < 0 || qi >= nx || qj >= ny) continue;
        const q = qj * nx + qi;
        if (lab[q] === id) continue;
        const t = d[q] === d[q] ? d[k] / (d[k] - d[q]) : 0.5;
        out.push([xs[i] + t * (xs[qi] - xs[i]), ys[j] + t * (ys[qj] - ys[j])]);
      }
    }
    return out;
  }
  // the simple numbers near v (within tol), the nearest first: p/q and (withPi) pπ/q, q ≤ 12: [{ v, text }]
  function nearSimples(v, tol, withPi) {
    const out = [], seen = new Set();
    const sign = (p) => (p < 0 ? '−' : '');
    const take = (w, text) => { if (Math.abs(w - v) <= tol && !seen.has(text)) { seen.add(text); out.push({ v: w, text }); } };
    for (let q = 1; q <= 12; q++) {
      const p = Math.round(v * q), g = (a, b) => (b ? g(b, a % b) : a), c = g(Math.abs(p), q) || 1;
      take(p / q, p === 0 ? '0' : sign(p) + Math.abs(p / c) + (q / c === 1 ? '' : '/' + q / c));
      const r = Math.round(v * q / Math.PI), e = g(Math.abs(r), q) || 1;
      if (withPi && r) take(r * Math.PI / q, sign(r) + (Math.abs(r / e) === 1 ? '' : Math.abs(r / e)) + 'π' + (q / e === 1 ? '' : '/' + q / e));
    }
    return out.sort((a, b) => Math.abs(a.v - v) - Math.abs(b.v - v)).slice(0, 4);
  }
  const nearSimple = (v, tol, withPi) => nearSimples(v, tol, withPi !== false)[0] || null;
  // (x − a)² written for the text of a region: x², (x − 1)², (y + 1/2)²
  const shiftSq = (v, a) => (a.v === 0 ? v + '²' : '(' + v + (a.v > 0 ? ' − ' + a.text : ' + ' + a.text.replace(/^−/, '')) + ')²');
  // the values of expressions at points, by the engine with many digits: [numbers] or null
  const encValues = (list) => sumVector('[' + list.join(', ') + ']', 40);
  // a disk or a ring: { a, b (simple numbers), radii: [{ v, sq (the square as text), text }] } or null
  async function encRound(p, lab, id, d, G, dExpr, scale) {
    if (p.cut || p.ks.length < 12) return null;
    const { xs, ys } = G, nx = xs.length, h = Math.max(xs[1] - xs[0], ys[1] - ys[0]);
    let mx = 0, my = 0;
    for (const k of p.ks) { mx += xs[k % nx]; my += ys[(k / nx) | 0]; }
    mx /= p.ks.length; my /= p.ks.length;
    const a = nearSimple(mx, 0.6 * h, false), b = nearSimple(my, 0.6 * h, false);
    if (!a || !b) return null;
    const ds = encEdge(p, lab, id, d, xs, ys).map(([x, y]) => Math.hypot(x - a.v, y - b.v)).sort((u, v) => u - v);
    if (ds.length < 8) return null;
    // one or two groups of distances, each narrow
    const groups = [[ds[0]]];
    for (let m = 1; m < ds.length; m++) { if (ds[m] - ds[m - 1] > 3 * h) groups.push([]); groups[groups.length - 1].push(ds[m]); }
    if (groups.length > 2 || groups.some((g) => g[g.length - 1] - g[0] > 1.5 * h || g.length < 4)) return null;
    // the centre must be outside a ring and inside a disk
    const kc = Math.round((b.v - ys[0]) / (ys[1] - ys[0])) * nx + Math.round((a.v - xs[0]) / (xs[1] - xs[0]));
    if ((lab[kc] === id) !== (groups.length === 1)) return null;
    // each radius: the nearest square that is a simple fraction for which d is 0 on the circle (at 8
    // angles that are not special)
    const radii = [];
    for (const g of groups) {
      const r = g.reduce((t, v) => t + v, 0) / g.length;
      let found = null;
      for (const sq of nearSimples(r * r, 2 * r * h, false)) {
        if (!(sq.v > 0)) continue;
        const root = Math.sqrt(sq.v), whole = nearSimples(root, 1e-12, false)[0];
        const rr = { v: root, sq: sq.text, text: whole ? whole.text : '√(' + sq.text + ')' }, pts = [];
        for (let m = 0; m < 8; m++) {
          const q = `(${m}/8 + 1/37) × ${fullTurn()}`;
          pts.push(`abs(${subXY(dExpr, `(${a.text}) + (${rr.text}) × cos(${q})`, `(${b.text}) + (${rr.text}) × sin(${q})`)})`);
        }
        const v = await encValues(pts);
        if (v && v.length === pts.length && v.every((x) => Math.abs(x) <= 1e-12 * Math.max(1, scale))) { found = rr; break; }
      }
      if (!found) return null;
      radii.push(found);
    }
    return { a, b, radii };
  }
  // a rectangle: { sides: [x0, x1, y0, y1] as { v, text, cut } } or null. A side where the part is
  // cut by the drawn range is that edge (cut: true)
  async function encRect(p, lab, id, d, G, S, dExpr, scale) {
    const { xs, ys } = G, nx = xs.length, ny = ys.length;
    if (p.ks.length !== (p.i1 - p.i0 + 1) * (p.j1 - p.j0 + 1)) return null;
    const h = Math.max(xs[1] - xs[0], ys[1] - ys[0]);
    // where the line between the last point inside and the next one meets d = 0, on every row (or column)
    const side = async (inner, outer, at, edgeText, edgeV, vertical) => {
      if (outer < 0 || outer >= (vertical ? nx : ny)) return { v: edgeV, text: edgeText, cut: true };
      let lo = Infinity, hi = -Infinity;
      for (let m = vertical ? p.j0 : p.i0; m <= (vertical ? p.j1 : p.i1); m++) {
        const ki = vertical ? m * nx + inner : inner * nx + m, ko = vertical ? m * nx + outer : outer * nx + m;
        if (!(d[ko] === d[ko])) return null;
        const t = d[ki] / (d[ki] - d[ko]), c = at(inner) + t * (at(outer) - at(inner));
        lo = Math.min(lo, c); hi = Math.max(hi, c);
      }
      if (hi - lo > 0.05 * h) return null; // not a straight line across
      // the nearest simple number on which d is 0 at three points along the side
      const span = vertical ? [ys[p.j0], ys[p.j1]] : [xs[p.i0], xs[p.i1]];
      for (const s of nearSimples((lo + hi) / 2, 0.1 * h, true)) {
        const list = [];
        for (const f of [0.17, 0.5, 0.83]) {
          const u = engineNum(span[0] + (span[1] - span[0]) * f);
          list.push(`abs(${vertical ? subXY(dExpr, `(${s.text})`, u) : subXY(dExpr, u, `(${s.text})`)})`);
        }
        const v = await encValues(list);
        if (v && v.every((x) => Math.abs(x) <= 1e-12 * Math.max(1, scale))) return { v: s.v, text: s.text, cut: false };
      }
      return null;
    };
    const X = (i) => xs[i], Y = (j) => ys[j];
    const sides = [await side(p.i0, p.i0 - 1, X, S.x0, xs[0], true), await side(p.i1, p.i1 + 1, X, S.x1, xs[nx - 1], true),
      await side(p.j0, p.j0 - 1, Y, S.y0, ys[0], false), await side(p.j1, p.j1 + 1, Y, S.y1, ys[ny - 1], false)];
    return sides.every(Boolean) ? { sides } : null;
  }
  // ∬ of the values F (on the grid) over the part (label id), with d cut along d = 0 inside each cell:
  // step 1 every point, 2 every other one
  function encSum(G, lab, id, d, F, step) {
    const { xs, ys } = G, nx = xs.length, ny = ys.length;
    let sum = 0;
    const inn = (k) => lab[k] === id;
    // a triangle (corners k: values of d and of F, places x and y), the part where d > 0 of it
    const tri = (A, B, C) => {
      const P = [A, B, C], poly = [];
      for (let m = 0; m < 3; m++) {
        const p = P[m], q = P[(m + 1) % 3];
        if (p.in) poly.push(p);
        if (p.in !== q.in) {
          const t = q.d === q.d && p.d === p.d ? p.d / (p.d - q.d) : 0.5;
          poly.push({ x: p.x + t * (q.x - p.x), y: p.y + t * (q.y - p.y), f: p.in ? (q.f === q.f ? p.f + t * (q.f - p.f) : p.f) : (p.f === p.f ? p.f + t * (q.f - p.f) : q.f) });
        }
      }
      for (let m = 1; m + 1 < poly.length; m++) {
        const a = poly[0], b = poly[m], c = poly[m + 1];
        sum += Math.abs((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x)) / 2 * (a.f + b.f + c.f) / 3;
      }
    };
    const pt = (i, j) => { const k = j * nx + i; return { x: xs[i], y: ys[j], d: d[k], f: F ? F[k] : 1, in: inn(k) }; };
    for (let j = 0; j + step < ny; j += step) for (let i = 0; i + step < nx; i += step) {
      const a = pt(i, j), b = pt(i + step, j), c = pt(i + step, j + step), e = pt(i, j + step);
      if (!a.in && !b.in && !c.in && !e.in) continue;
      tri(a, b, c); tri(a, c, e);
    }
    return sum;
  }
  // the number of the parts of ENC_N, joined again on every other point (for encSum with step 2):
  // the labels of the points that are on the coarser grid are those of the finer one
  function encNumeric(G, lab, id, d, F) {
    const v = encSum(G, lab, id, d, F, 1), v2 = encSum(G, lab, id, d, F, 2);
    if (!isFinite(v)) return { v: NaN, digits: 0 };
    // (the error of the finer one: about a third of the difference, for a rule good to the square of the step)
    return trusted(v, Math.abs(v - v2) / 3 / Math.max(Math.abs(v), 1e-300));
  }
  // the text of a part's region
  function encText(shape) {
    if (shape.round) {
      const { a, b, radii } = shape.round, lhs = shiftSq('x', a) + ' + ' + shiftSq('y', b);
      if (radii.length === 1) return trf('t.a-disk-of-radius.3662dc', '{0} ≤ {1} (a disk of radius {2})', '{0} ≤ {1}（半径 {2} の円）', lhs, radii[0].sq, radii[0].text);
      return trf('t.a-ring-of-radii-and.6b3681', '{0} ≤ {1} ≤ {2} (a ring of radii {3} and {4})', '{0} ≤ {1} ≤ {2}（半径 {3} と {4} の環）', radii[0].sq, lhs, radii[1].sq, radii[0].text, radii[1].text);
    }
    if (shape.rect) {
      const [x0, x1, y0, y1] = shape.rect.sides.map((s) => String(s.text).replace(/-/g, '−'));
      return x0 + ' ≤ x ≤ ' + x1 + tr('t.x.d3bc9a', ', ', '、') + y0 + ' ≤ y ≤ ' + y1;
    }
    return tr('t.the-part-enclosed-by-where.d941c4', 'the part enclosed by where the surfaces meet', '交線で囲まれた部分');
  }
  // ∬ F over a part: the exact expression (a disk or ring in polar coordinates around its centre, a
  // rectangle as an iterated integral), or '' for any other shape
  function encExpr(shape, F) {
    if (shape.round) {
      const { a, b, radii } = shape.round, turn = fullTurn();
      const Fs = polar(subXY(F, `(${a.text}) + x`, `(${b.text}) + y`));
      const [r0, r1] = radii.length === 1 ? ['0', radii[0].text] : [radii[0].text, radii[1].text];
      return `integrate(integrate((${Fs}) × \\r, ${r0}, ${r1}, \\r), 0, ${turn}, \\θ)` + (turn === '2π' ? '' : ` × 2π/${turn}`);
    }
    if (shape.rect) {
      const [x0, x1, y0, y1] = shape.rect.sides;
      return `integrate(integrate(${F}, ${x0.text}, ${x1.text}, x), ${y0.text}, ${y1.text}, y)`;
    }
    return '';
  }
  // ∬ F over a part: { val, expr } (val as bestValue gives it). Fgrid: the values of F on the grid
  // (for a shape that is neither round nor a rectangle), ms: the time for the exact value
  async function encIntegral(shape, F, Fgrid, G, lab, id, d, ms) {
    let n;
    if (shape.round) {
      const { a, b, radii } = shape.round;
      const Fs = subXY(F, `(${a.text}) + x`, `(${b.text}) + y`);
      n = await tsAnnulus(Fs, radii.length === 1 ? '0' : radii[0].text, radii[radii.length - 1].text);
    } else if (shape.rect) {
      const [x0, x1, y0, y1] = shape.rect.sides;
      // (1.12.0, BG21: the 2D tanh-sinh rule of "Custom", which copes with a surface that stands upright at a
      // side where its real values end; Simpson's rule gave about 12 for 4π for √(1 − x²) over −1 ≤ x ≤ 1,
      // −2 ≤ y ≤ 2, now that the enclosed part is offered where the surfaces have no real values in part of a region)
      n = await tsGrid(pieceGrid({ t: 'rect', x0: x0.text, x1: x1.text, y0: y0.text, y1: y1.text }, F));
      if (!n) n = await simpsonRect(F, x0.text, x1.text, y0.text, y1.text, null);
    } else n = encNumeric(G, lab, id, d, Fgrid);
    const expr = encExpr(shape, F);
    if (!n || !isFinite(n.v)) return { val: null, expr };
    if (!expr) return { val: bestValue(null, n.v, Math.min(8, n.digits || 4)), expr: '' };
    const ex = await exactIntegral(expr, Math.min(ms, timeLimit() * 1000));
    return { val: bestValue(ex, n.v, Math.min(10, n.digits || 8)), expr };
  }
  // the parts of the enclosed region with their shapes: { sign, G, lab, d, parts: [{ id, shape, cut }],
  // dExpr, scale } or { error }. Kept for the same surfaces, range and settings
  const encCache = Bridge.fresh.derivedCache('enclosed', { defs: true });
  async function encRegion(S) {
    const key = JSON.stringify([S.es, S.x0, S.x1, S.y0, S.y1, iOpts()]);
    if (encCache.has(key)) return encCache.get(key);
    const dPlus = encD(S, 1);
    const G = await encGrid(S, [dPlus]);
    if (!G) return { error: tr('t.could-not-read-the-surfaces.33c870', 'Could not read the surfaces in the drawn range', '描いている範囲の曲面の値を読めませんでした'), again: true };
    const nx = G.xs.length, ny = G.ys.length;
    // the sign: two surfaces cross both ways round; the one whose parts are closed (not cut by the
    // drawn range) is taken, else the first above the second. With the plane: above it
    let sign = 1, d = G.z[0], E = encParts(d, nx, ny);
    if (S.g) {
      const dm = d.map((v) => -v), Em = encParts(dm, nx, ny);
      const closed = (X) => X.parts.length > 0 && X.parts.every((p) => !p.cut);
      if ((!closed(E) && closed(Em)) || (!E.parts.length && Em.parts.length)) { sign = -1; d = dm; E = Em; }
    }
    if (!E.parts.length) return { error: S.g ? tr('t.the-surfaces-do-not-enclose.3a444f', 'The surfaces do not enclose anything in the drawn range', '描いている範囲では、曲面で囲まれた部分がありません')
      : tr('t.the-surface-is-not-above-z-0.218d53', 'The surface is not above z = 0 anywhere in the drawn range', '描いている範囲では、曲面が z = 0 より上にある部分がありません') };
    const dExpr = encD(S, sign), parts = [];
    // (the largest first; parts of a few points only are left out when there are larger ones: they are
    // what the grid catches of a touch, not a solid)
    const order = E.parts.map((p, id) => ({ p, id })).sort((u, v) => v.p.ks.length - u.p.ks.length);
    const big = order[0].p.ks.length;
    for (const { p, id } of order) {
      if (p.ks.length < Math.max(4, big * 1e-3) && parts.length) continue;
      if (parts.length >= 12) break;
      const round = await encRound(p, E.lab, id, d, G, dExpr, E.dmax);
      const rect = round ? null : await encRect(p, E.lab, id, d, G, S, dExpr, E.dmax);
      parts.push({ id, shape: { round, rect }, cut: p.cut, n: p.ks.length });
    }
    const res = { sign, G, lab: E.lab, d, parts, dExpr, scale: E.dmax, cut: parts.some((q) => q.cut) };
    encCache.set(key, res);
    if (encCache.size > 20) encCache.delete(encCache.keys().next().value);
    return res;
  }
  // "Enclosed": the volume and the surface area, part by part
  async function computeEnclosed(seq) {
    if (!proGate('enclosed')) return;
    { const j = Q3.fresh(); if (j) await j; } // ((2.2.1, WW-5) a 3D graph made with other settings is drawn again first
    const S = volumeSetup();
    if (!S) { setVolumeShade(null); return; }
    const { U } = S;
    if (seq === undefined) { clearTimeout(U.timer); seq = U.gen.next(); }
    U.out.textContent = tr('t.finding-the-part-enclosed-by.08384f', 'Finding the part enclosed by the surfaces…', '曲面で囲まれた部分を探しています…');
    U.ins.hidden = true;
    const E = await encRegion(S);
    if (!U.gen.current(seq)) return;
    if (E.error) { if (E.again) encCache.clear(); U.out.textContent = E.error; U.encText.textContent = ''; setVolumeShade(null); return; }
    await setVolumeShade(Object.assign({}, S, { enc: E }));
    if (!U.gen.current(seq)) return;
    const many = E.parts.length > 1, names = E.parts.map((q, m) => (many ? trf('t.part.e99f74', 'Part {0}', '部分 {0}', m + 1) + tr('t.x.ceca32', ': ', '：') : '') + encText(q.shape));
    U.encText.textContent = names.join(tr('t.x.0d0c4d', ' / ', ' ／ '));
    U.out.textContent = '';
    if (E.cut) U.out.append(el('div', { class: 'form-hint warn', text: tr('t.the-part-is-cut-at-the-edge.910b60', 'The part is cut at the edge of the drawn range: widen the range of the graph. The values below are those inside the range.', '範囲の端で切れています。描く範囲を広げてください。下の値は範囲の中の値です。') }));
    const vol = el('div', { class: 'area-out' }), surf = el('div', { class: 'area-out' });
    U.out.append(vol, surf);
    // the volume: ∬ d over each part
    vol.textContent = tr('t.calculating.c57377', 'Calculating…', '計算中…');
    const vals = [], exprs = [];
    for (const q of E.parts) {
      const r = await encIntegral(q.shape, E.dExpr, E.d, E.G, E.lab, q.id, E.d, VOLUME_EXACT_MS);
      if (!U.gen.current(seq)) return;
      if (!r.val) { vol.textContent = tr('t.could-not-calculate-the.7a8d22', 'Could not calculate the volume', '体積を計算できませんでした'); return; }
      vals.push(r.val); exprs.push(r.expr || r.val.exact || numberPart(r.val.text));
    }
    const total = await sumValues(vals);
    if (!U.gen.current(seq)) return;
    vol.textContent = '';
    showResult(vol, tr('t.volume.fa15ea', 'Volume ', '体積 ') + valueShown(shownValue(total), 'graph', 'vol'));
    if (many) vol.append(el('div', { class: 'form-hint', text: vals.map((v, m) => trf('t.part.e99f74', 'Part {0}', '部分 {0}', m + 1) + tr('t.x.ceca32', ': ', '：') + valueShown(shownValue(v), 'graph', 'vol').replace(/^= /, '')).join(tr('t.x.0d0c4d', ' / ', ' ／ ')) }));
    Q3.volExpr = exprs.join(' + ');
    U.ins.hidden = false;
    // the surface area: the upper and the lower surface over each part (the floor z = 0: the area of the part)
    surf.textContent = tr('t.calculating-the-surface-area.a88a2a', 'Calculating the surface area…', '表面積を計算中…');
    const A = [];
    for (const s1 of S.g ? [S.f, S.g] : [S.f]) {
      const a = await surfaceText(s1.expr);
      if (!U.gen.current(seq)) return;
      if (!a) { surf.textContent = tr('t.could-not-calculate-the.478eea', 'Could not calculate the surface area', '表面積を計算できませんでした'); return; }
      A.push({ a, name: clip(s1.expr, 24) });
    }
    if (!S.g) A.push({ a: '1', name: tr('t.floor-z-0.577550', 'floor z = 0', '底面 z = 0') });
    // (the values of the integrands on the grid, for parts that are neither round nor rectangles)
    let AG = null;
    if (E.parts.some((q) => !q.shape.round && !q.shape.rect)) {
      const G2 = await encGrid(S, A.map((x) => x.a));
      if (!U.gen.current(seq)) return;
      AG = G2 ? G2.z : null;
    }
    const sums = [];
    for (let m = 0; m < A.length; m++) {
      const pv = [];
      for (const q of E.parts) {
        const general = !q.shape.round && !q.shape.rect;
        if (general && !AG) { surf.textContent = tr('t.could-not-calculate-the.478eea', 'Could not calculate the surface area', '表面積を計算できませんでした'); return; }
        const r = await encIntegral(q.shape, A[m].a, general ? AG[m] : null, E.G, E.lab, q.id, E.d, SURFACE_EXACT_MS);
        if (!U.gen.current(seq)) return;
        if (!r.val) { surf.textContent = tr('t.could-not-calculate-the.478eea', 'Could not calculate the surface area', '表面積を計算できませんでした'); return; }
        pv.push(r.val);
      }
      sums.push(await sumValues(pv));
      if (!U.gen.current(seq)) return;
    }
    const all = await sumValues(sums);
    if (!U.gen.current(seq)) return;
    surf.textContent = '';
    showResult(surf, tr('t.surface-area.a0bf36', 'Surface area ', '表面積 ') + valueShown(shownValue(all), 'graph', 'area'));
    surf.append(el('div', { class: 'form-hint', text: sums.map((p, m) => A[m].name + tr('t.x.ceca32', ': ', '：') + valueShown(shownValue(p), 'graph', 'area').replace(/^= /, '')).join(tr('t.x.0d0c4d', ' / ', ' ／ ')) }));
  }
