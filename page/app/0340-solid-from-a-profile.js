  // ------------------------------------------------ solid from a profile (1.12.0, D2; QCalc Pro)
  // A table of positions along the axis and diameters (or radii), as measured on a turned part, a pot
  // or a vase; an inner profile (the inside of a container) under "More". Between the points: straight
  // (stacked frustums; the volume exactly by the engine) or a smooth monotone cubic (worked out here).
  // Two points at the same position make a step. The results: the outer volume, the inner capacity,
  // the material and its weight, the surface; the shrinkage of pottery; a quick-reference table of
  // the height and the amount; the profile drawn, and the solid in 3D (the 3D graph: Pro).
  const PF_UNITS = ['mm', 'cm', 'm', 'in'];
  const PF_CM3 = { mm: 1e-3, cm: 1, m: 1e6, in: 16.387064 }; // cm³ in one unit³
  const PF_CM3T = { mm: '0.001', cm: '1', m: '1000000', in: '16.387064' }; // ((2.2.0, D-060【３】) the same, exactly, for the expressions
  const PF_EX = () => [
    [tr('t.stepped-shaft-iron.975d5b', 'Stepped shaft (iron)', '段付きの軸（鉄）'), { unit: 'mm', dia: true, rows: [[0, 20], [30, 20], [30, 12], [70, 12]], inner: [], dens: 'iron' }],
    [tr('t.cup.04b950', 'Cup', 'コップ'), { unit: 'cm', dia: true, rows: [[0, 6], [10, 8]], inner: [[0.5, 5.4], [10, 7.6]], dens: '' }],
    [tr('t.vase.a934d7', 'Vase', '花瓶'), { unit: 'cm', dia: true, rows: [[0, 8], [6, 14], [14, 10], [20, 6], [24, 7]], inner: [], dens: '' }]
  ].concat(PRO.billing === 'debug' && (window.QalcNative || devFlag('pf200')) ? [[tr('t.200-rows-test.cddae5', '200 rows (test)', '200 行（試験用）'), { unit: 'mm', dia: true, rows: PF_ROWS200(), inner: [], dens: '' }]] : []);
  // (feature/3d-view, test builds: a long profile, 200 rows of a turned part with waves and grooves, to time the 3D)
  const PF_ROWS200 = () => Array.from({ length: 200 }, (_, i) => [i, Math.round((44 + 14 * Math.sin(i / 17) + 5 * Math.sin(i / 4.3) - (i % 40 < 3 ? 6 : 0)) * 10) / 10]);
  // ((2.3.1, WA-7) the order of the positions, and whether two are one (a step), of the decimals typed (zd): 9007199254740992 and …993 are the same as doubles, and
  // the part between them was left out of the volume without a word. pfFrom: where the doubles z are measured from: the first position when, of positions far
  // out, less than 12 digits of a part would be left; else 0, as ever
  const pfRises = (a, b) => QC.num.decCmp(b.zd, a.zd) > 0;
  const pfDec = (t) => { const s = statPlain(String(t || '').trim()); return s ? QalcCore.numbers.parseDec(s) : null; };
  function pfFrom(...lists) {
    const L = lists.map((rows) => rows.map((q) => pfDec(q[0])).filter((d) => !!d)), size = (d) => Math.abs(Number(QC.num.decText(d))); // num-ok: approx
    const lost = L.some((zs) => zs.some((d, i) => { const h = i ? QC.num.decAdd(d, QC.num.decNeg(zs[i - 1])) : null; return !!h && h.m !== 0n && size(h) < 1e-4 * size(d); }));
    return lost && L[0][0] || QalcCore.numbers.decOf(0);
  }
  // the points of a profile: [{ z, r, zs, rs (as typed, for the exact expression) }] or { error, row }
  function pfPoints(rows, dia, from = QalcCore.numbers.decOf(0)) {
    const pts = [];
    for (let i = 0; i < rows.length; i++) {
      const a = String(rows[i][0] || '').trim(), b = String(rows[i][1] || '').trim();
      if (!a && !b) continue;
      if (!a || !b) return { error: trf('t.row-enter-both-the-position.01e961', 'Row {0}: enter both the position and the size (or clear the row)', '{0} 行目：位置と大きさの両方を入れてください（使わない行は空にします）', i + 1), row: i, col: a ? 1 : 0 };
      const zd = pfDec(a), d = statVal(b);
      if (!zd || !isFinite(statVal(a))) return { error: trf('t.row-enter-the-position-as-a.d5a1a2', 'Row {0}: enter the position as a number', '{0} 行目：位置には数を入れてください', i + 1), row: i, col: 0 };
      if (!isFinite(d)) return { error: trf('t.row-enter-the-size-as-a.b02821', 'Row {0}: enter the size as a number', '{0} 行目：大きさには数を入れてください', i + 1), row: i, col: 1 };
      if (d < 0) return { error: trf('t.row-a-diameter-or-radius.8c03e7', 'Row {0}: a diameter or radius cannot be negative', '{0} 行目：直径・半径に負の数は使えません', i + 1), row: i, col: 1 };
      if (pts.length && QC.num.decCmp(zd, pts[pts.length - 1].zd) < 0) return { error: trf('t.row-the-positions-must-not.d69eb4', 'Row {0}: the positions must not go down from row to row (the same position twice makes a step)', '{0} 行目：位置は行ごとに同じか大きくしてください（同じ位置を 2 回入れると段になります）', i + 1), row: i, col: 0 };
      // ((2.2.0, D-060【３】) zs, rs: the position and the size as typed (statPlain: every digit), not 12 significant digits (exprNum)
      const zt = statPlain(a).replace(/^-/, '−'), dt = statPlain(b).replace(/^-/, '−');
      pts.push({ z: Number(QC.num.decText(QC.num.decAdd(zd, QC.num.decNeg(from)))), zd, r: dia ? d / 2 : d, zs: zt, rs: dia ? '(' + dt + ' / 2)' : dt }); // num-ok: approx (z: for the drawing, and the values after ≈)
    }
    if (pts.length < 2 || !pfRises(pts[0], pts[pts.length - 1])) return { error: tr('t.enter-at-least-two-points-at.f0c1fe', 'Enter at least two points at different positions', '位置の違う点を 2 つ以上入れてください') };
    return pts;
  }
  // the radius along the profile: straight, or monotone cubic (Fritsch–Carlson) in each part between steps
  function pfShape(pts, smooth) {
    const segs = [];
    for (let i = 1; i < pts.length; i++) if (pts[i].z > pts[i - 1].z) segs.push({ a: pts[i - 1], b: pts[i], i: i - 1 });
    const slope = new Map(); // cache-ok: work (one shape)
    if (smooth) {
      // the runs without a step
      let run = [pts[0]];
      const runs = [];
      for (let i = 1; i < pts.length; i++) { if (pts[i].z === pts[i - 1].z) { runs.push(run); run = [pts[i]]; } else run.push(pts[i]); }
      runs.push(run);
      for (const q of runs) {
        const n = q.length;
        if (n < 2) continue;
        const d = [], m = new Array(n).fill(0);
        for (let i = 0; i < n - 1; i++) d.push((q[i + 1].r - q[i].r) / (q[i + 1].z - q[i].z));
        m[0] = d[0]; m[n - 1] = d[n - 2];
        for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
        for (let i = 0; i < n - 1; i++) {
          if (d[i] === 0) { m[i] = 0; m[i + 1] = 0; continue; }
          const al = m[i] / d[i], be = m[i + 1] / d[i], t = al * al + be * be;
          if (t > 9) { const k = 3 / Math.sqrt(t); m[i] = k * al * d[i]; m[i + 1] = k * be * d[i]; }
        }
        q.forEach((p, i) => slope.set(p, m[i]));
      }
    }
    // r(z) and r'(z) in a segment
    const at = (s, z) => {
      const h = s.b.z - s.a.z, t = (z - s.a.z) / h;
      if (!smooth) return [s.a.r + (s.b.r - s.a.r) * t, (s.b.r - s.a.r) / h];
      const m0 = slope.get(s.a), m1 = slope.get(s.b), t2 = t * t, t3 = t2 * t;
      const r = (2 * t3 - 3 * t2 + 1) * s.a.r + (t3 - 2 * t2 + t) * h * m0 + (-2 * t3 + 3 * t2) * s.b.r + (t3 - t2) * h * m1;
      const dr = ((6 * t2 - 6 * t) * s.a.r + (3 * t2 - 4 * t + 1) * h * m0 + (-6 * t2 + 6 * t) * s.b.r + (3 * t2 - 2 * t) * h * m1) / h;
      return [Math.max(0, r), dr];
    };
    // the volume from the bottom up to the height y (above the first point)
    const volumeTo = (y) => {
      let v = 0;
      const top = pts[0].z + y;
      for (const s of segs) {
        if (s.a.z >= top) break;
        const hi = Math.min(s.b.z, top);
        if (!smooth) {
          const r0 = s.a.r, r1 = at(s, hi)[0], h = hi - s.a.z;
          v += Math.PI * h * (r0 * r0 + r0 * r1 + r1 * r1) / 3;
        } else v += glPiece((z) => { const r = at(s, z)[0]; return Math.PI * r * r; }, s.a.z, hi, 24);
      }
      return v;
    };
    const height = pts[pts.length - 1].z - pts[0].z;
    let side = 0;
    for (const s of segs) side += smooth ? glPiece((z) => { const [r, dr] = at(s, z); return 2 * Math.PI * r * Math.sqrt(1 + dr * dr); }, s.a.z, s.b.z, 32)
      : Math.PI * (s.a.r + s.b.r) * Math.hypot(s.b.z - s.a.z, s.b.r - s.a.r);
    let steps = 0;
    for (let i = 1; i < pts.length; i++) if (pts[i].z === pts[i - 1].z) steps += Math.PI * Math.abs(pts[i].r * pts[i].r - pts[i - 1].r * pts[i - 1].r);
    const ends = Math.PI * (pts[0].r * pts[0].r + pts[pts.length - 1].r * pts[pts.length - 1].r);
    return { segs, at, volumeTo, height, volume: volumeTo(height), surface: side + steps + ends, rmax: Math.max(...pts.map((p) => p.r)) };
  }
  // the exact volume of a straight profile for the engine: π × Σ h (r₀² + r₀ r₁ + r₁²) / 3
  const pfExact = (pts) => 'π × (' + pts.slice(1).map((p, i) => [pts[i], p]).filter(([a, b]) => pfRises(a, b))
    .map(([a, b]) => `(${b.zs} − ${a.zs}) × (${a.rs}^2 + ${a.rs} × ${b.rs} + ${b.rs}^2) / 3`).join(' + ') + ')';
  // ((2.2.0, D-060【３】) the exact surface of a straight profile for the engine: π × (Σ (r₀ + r₁) √(h² + (r₁ − r₀)²) + Σ |r₁² − r₀²| at
  // the steps + r² of the two ends), as pfShape works it out
  const pfSurfaceExact = (pts) => {
    const side = pts.slice(1).map((p, i) => [pts[i], p]).filter(([a, b]) => pfRises(a, b)).map(([a, b]) => `(${a.rs} + ${b.rs}) × √((${b.zs} − ${a.zs})^2 + (${b.rs} − ${a.rs})^2)`);
    const steps = pts.slice(1).map((p, i) => [pts[i], p]).filter(([a, b]) => !pfRises(a, b)).map(([a, b]) => `abs(${b.rs}^2 − ${a.rs}^2)`);
    return 'π × (' + side.concat(steps, [`${pts[0].rs}^2`, `${pts[pts.length - 1].rs}^2`]).join(' + ') + ')';
  };
  // ((2.2.0, D-060【３】) the density of pfDensity as an exact text in g/cm³ for the expressions ("7.85", "1.23 / 1000"), or ''
  function pfDensityText(key, typed) {
    const d = key === 'own' ? String(typed || '') : (DENSITIES.find((x) => x[0] === key) || [])[2];
    const m = d ? /^\s*([^\s a-zA-Z]+)\s*(.*)$/.exec(d.replace(/\^3|³/g, '3')) : null;
    if (!m) return '';
    const t = key === 'own' ? statPlain(m[1]) : m[1], u = m[2].replace(/\s+/g, '').toLowerCase();
    return !t ? '' : u === 'kg/m3' ? t + ' / 1000' : t;
  }
  // a density typed or chosen, in g/cm³ (t/m³ and kg/L are the same; kg/m³ is a thousandth)
  function pfDensity(key, typed) {
    const d = key === 'own' ? String(typed || '') : (DENSITIES.find((x) => x[0] === key) || [])[2];
    if (!d) return NaN;
    const m = /^\s*([^\s a-zA-Z]+)\s*(.*)$/.exec(d.replace(/\^3|³/g, '3'));
    if (!m) return NaN;
    // (BG17: a material's density is kept with a decimal point, "7.85"; only a typed one is in the person's form)
    const v = key === 'own' ? statVal(m[1]) : Number(m[1]), u = m[2].replace(/\s+/g, '').toLowerCase();
    if (!isFinite(v) || v <= 0) return NaN;
    if (u === 'g/cm3' || u === 't/m3' || u === 'kg/l' || u === 'g/ml') return v;
    if (u === '') return v > 30 ? NaN : v; // ((2.3.1, T-21) 7850 alone is kg/m³, and was 7850 g/cm³: a weight 1000 times too large, on the AR and CAD screens without a word. Nothing is above 22.6; with its unit it is taken as written)
    if (u === 'kg/m3') return v / 1000;
    return NaN;
  }
  function openProfileTool() {
    const p = panel('profile', tr('t.solid-from-a-profile.6abbc0', 'Solid from a profile', '輪郭から回転体'), (p) => {
      const saved = store.kept('qalc.profile', null) || {};
      const ex = PF_EX()[0][1];
      const D = { unit: PF_UNITS.indexOf(saved.unit) >= 0 ? saved.unit : ex.unit, dia: saved.dia !== false, smooth: !!saved.smooth, shrink: saved.shrink || '',
        rows: Array.isArray(saved.rows) && saved.rows.length ? saved.rows : ex.rows.map((r) => r.map(decSign)), inner: Array.isArray(saved.inner) ? saved.inner : [], dens: saved.dens !== undefined ? saved.dens : ex.dens, dv: saved.dv || '', gen: QalcCore.async.latest('profile'), q: '' };
      const save = () => store.persist('qalc.profile', { unit: D.unit, dia: D.dia, smooth: D.smooth, shrink: D.shrink, rows: D.rows, inner: D.inner, dens: D.dens, dv: D.dv });
      const chips = el('div', { class: 'rev-ex tool-chips' }, el('span', { class: 'area-lbl', text: tr('t.examples.2b8a0d', 'Examples: ', '例：') }),
        ...PF_EX().map(([label, e]) => tapButton({ class: 'area-chip', text: label }, () => {
          Object.assign(D, { unit: e.unit, dia: e.dia, rows: e.rows.map((r) => r.map(decSign)), inner: e.inner.map((r) => r.map(decSign)), dens: e.dens }); // (BG17: 0,5 with a decimal comma)
          if (e.inner.length) more.open = true;
          sync(); save(); build(); run();
        })));
      const bD = tapButton({ text: tr('t.diameter.8314fd', 'Diameter', '直径') }, () => { D.dia = true; sync(); save(); build(); run(); }), bR = tapButton({ text: tr('t.radius.e5aaea', 'Radius', '半径') }, () => { D.dia = false; sync(); save(); build(); run(); });
      const unitSel = el('select', { 'aria-label': tr('t.unit-of-the-lengths.5cf9f2', 'Unit of the lengths', '長さの単位') });
      for (const u of PF_UNITS) unitSel.append(el('option', { value: u, text: u }));
      unitSel.addEventListener('change', () => { D.unit = unitSel.value; save(); build(); run(); });
      const table = el('div', { class: 'sec-table sec-2 pf-table', role: 'table', 'aria-label': tr('t.data.e5e429', 'Data', 'データ') }), tools = el('div', { class: 'sec-tools' });
      const itable = el('div', { class: 'sec-table sec-2 pf-table', role: 'table', 'aria-label': tr('t.data.e5e429', 'Data', 'データ') }), itools = el('div', { class: 'sec-tools' });
      const bLine = tapButton({ text: tr('t.straight-frustums.b5a804', 'Straight (frustums)', '直線（円錐台）') }, () => { D.smooth = false; sync(); save(); run(); }), bCurve = tapButton({ text: tr('t.smooth-monotone-cubic.0653a4', 'Smooth (monotone cubic)', 'なめらか（単調な 3 次）') }, () => { D.smooth = true; sync(); save(); run(); });
      const shrinkIn = el('input', { 'data-bk': 'cval', inputmode: 'text', autocapitalize: 'off', 'data-fk': '', spellcheck: 'false', value: D.shrink, placeholder: decSign(tr('t.e-g-12-5.607849', 'e.g. 12.5', '例：12.5')), 'aria-label': tr('t.shrinkage.90bd12', 'Shrinkage (%)', '収縮率（%）') });
      shrinkIn.addEventListener('input', () => { D.shrink = shrinkIn.value; shrinkIn.removeAttribute('aria-invalid'); save(); run(); });
      const more = el('details', { class: 'sec-more pf-more' }, el('summary', { text: tr('t.more.41296f', 'More ▾', '詳しく ▾') }),
        el('div', { class: 'section-title', role: 'heading', 'aria-level': '2', text: tr('t.inner-profile-the-inside-of.cba322', 'Inner profile (the inside of a container)', '内側の輪郭（容器の内側）') }), itable, itools,
        el('div', { class: 'geo-size pf-between' }, el('span', { class: 'geo-lbl', text: tr('t.between-the-points.bdb372', 'Between the points', '点の間') }), el('span', { class: 'seg mini', role: 'group', 'aria-label': tr('t.between-the-points.bdb372', 'Between the points', '点の間') }, bLine, bCurve)),
        el('label', { class: 'geo-size' }, el('span', { class: 'geo-lbl', text: tr('t.shrinkage-of-pottery.9a3f61', 'Shrinkage of pottery (%)', '陶芸の収縮率（%）') }), shrinkIn));
      if (D.inner.length) more.open = true;
      const dens = el('select', { 'aria-label': tr('t.material-density.9890dd', 'Material (density)', '材料（密度）') });
      dens.append(el('option', { value: '', text: tr('t.weight-choose-a-material.78b1cd', 'Weight: choose a material', '重さ：材料を選ぶ') }));
      for (const [k, s] of DENSITIES) dens.append(el('option', { value: k, text: decSign(s) })); // (BG13: 1.000 g/cm³ with a decimal comma)
      dens.append(el('option', { value: 'own', text: tr('t.another-density.99ee86', 'Another density…', 'ほかの密度…') }));
      QC.ui.wholeChoice(dens); // (UL-02)
      const densIn = el('input', { 'data-bk': 'cunit', 'data-bk-more': 'g/cm³ kg/m³', inputmode: 'text', autocapitalize: 'off', 'data-fk': '', spellcheck: 'false', value: D.dv, placeholder: decSign(tr('t.e-g-0-9-g-cm.3c06a5', 'e.g. 0.9 g/cm³', '例：0.9 g/cm³')), 'aria-label': tr('t.density.f9160c', 'Density', '密度') });
      dens.addEventListener('change', () => { D.dens = dens.value; sync(); save(); run(); });
      densIn.addEventListener('input', () => { D.dv = densIn.value; save(); run(); });
      const pic = el('div', { class: 'pf-pic' });
      const msg = el('div', { class: 'geo-msg', role: 'alert' });
      const outs = el('div', { class: 'geo-out tool-out', 'aria-live': 'polite' });
      // (BG21: "Volume and surface" in the 3D view shows the values of the tool, as they are here)
      // (1.13.0, fix/profile-3d-step: the profile turned about its axis, as "Save as STL" makes it (profileModel), with the
      // steps, the ends and the inside; until then surfaces z = ±√(r(x)² − y²), which left a ragged gap at a step)
      const view = tapButton({ class: 'btn', text: tr('t.view-in-3d.53967f', 'View in 3D', '3D で見る') }, () => {
        if (!D.three) return;
        if (!may3d()) { proPrompt(tr('t.3d-graphs-are-a-qcalc-pro.ee2039', '3D graphs are a QCalc Pro feature', '3D グラフは QCalc Pro の機能です'), '3d'); return; }
        const vals = (D.vals || []).slice(), T = D.three;
        const model = profileModel(T.o, T.i, T.smooth);
        if (!model) { toast(tr('t.these-sizes-cannot-be-drawn.d5f630', 'These sizes cannot be drawn in 3D', 'この大きさでは 3D で描けません'), 2600); return; }
        // (feature/3d-view: the look of the material chosen for the weight, with WebGL 2)
        model.mat = matLook(D.dens, D.dens === 'own' ? pfDensity('own', D.dv) : null);
        // above the graph: the outer volume, and the capacity of a container or the surface area
        const line = (name) => { const v = vals.find((x) => x.name === name); return v ? v.name + ' ' + v.text : ''; };
        openSolid3d({ model, title: tr('t.solid-from-a-profile.6abbc0', 'Solid from a profile', '輪郭から回転体'),
          lines: () => [vals[0] ? vals[0].name + ' ' + vals[0].text : '', T.i ? line(tr('t.inner-capacity.032dfb', 'Inner capacity', '内側の容量')) : line(tr('t.surface-area.412007', 'Surface area', '表面積'))],
          rows: () => vals,
          valuesTitle: tr('t.values-from-solid-from-a.333f44', 'Values from "Solid from a profile"', '「輪郭から回転体」の値'),
          hint: tr('t.the-values-found-in-solid.d817ac', 'The values found in "Solid from a profile". Other formulas drawn here are measured as an ordinary 3D graph.', '「輪郭から回転体」で出した値です。ここで別の式を描くと、ふつうの 3D グラフとして測れます。'),
          back: tr('t.back-to-the-profile.2bf4c7', '← Back to the profile', '← 輪郭に戻る') });
      });
      // (D3: the solid as an STL file, one unit of the profile in millimetres)
      const stlBtn = tapButton({ class: 'btn stl-btn', text: tr('t.save-as-stl.a6099c', 'Save as STL', 'STL で保存') }, () => { if (D.stl) openStlSheet(D.stl, 'profile', { mm: 1, cm: 10, m: 1000, in: 25.4 }[D.unit]); });
      const quickBox = el('div', { class: 'quick-box' });
      const quick = el('details', { class: 'sec-more quick-pf' }, el('summary', { text: tr('t.height-and-amount-quick.6b0881', 'Height and amount: quick-reference table ▾', '高さと量の早見表 ▾') }), quickBox);
      quick.addEventListener('toggle', () => { if (quick.open) run(); });
      const caution = cautionLine(tr('t.the-solid-is-round-about-its.d33404', 'The solid is round about its axis, between the points as chosen; weights with typical densities.', '前提：軸のまわりに丸い形で、点の間は選んだつなぎ方。重さは代表的な密度です。'));
      // ((fix/screens-words-260, 11) as the boxes are: with "Radius" chosen it still said the diameter)
      const hint = el('div', { class: 'form-hint' }), hintText = () => (D.dia ? tr('t.enter-the-positions-along.5a4881', 'Enter the positions along the axis from the bottom (or one end) and the diameters there; two rows at the same position make a step. Paste a table from a spreadsheet into the first box. Tap a result for the three actions.', '軸に沿った位置を下（または片方の端）から、その位置の直径といっしょに入れます。同じ位置を 2 行入れると段になります。表計算ソフトの表は最初の欄に貼り付けられます。結果をタップすると 3 つの操作ができます。')
        : tr('t.enter-the-positions-along.2087e2', 'Enter the positions along the axis from the bottom (or one end) and the radii there; two rows at the same position make a step. Paste a table from a spreadsheet into the first box. Tap a result for the three actions.', '軸に沿った位置を下（または片方の端）から、その位置の半径といっしょに入れます。同じ位置を 2 行入れると段になります。表計算ソフトの表は最初の欄に貼り付けられます。結果をタップすると 3 つの操作ができます。'));
      const sync = () => {
        for (const [b, on] of [[bD, D.dia], [bR, !D.dia], [bLine, !D.smooth], [bCurve, D.smooth]]) { b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); }
        unitSel.value = D.unit; dens.value = D.dens; densIn.hidden = D.dens !== 'own'; hint.textContent = hintText();
      };
      // the cells of a table (as in Statistics; a paste fills the table from there)
      // ((2.3.0, NG-636) the boxes and buttons of the inner profile say so: they had the names of those of the outer one)
      const innerName = (box) => (box === itable ? tr('t.inner-profile.202bb5', 'Inner profile: ', '内側の輪郭：') : '');
      const cell = (list, r, c, box) => {
        const inp = el('input', { 'data-bk': 'cell', inputmode: 'text', autocapitalize: 'off', 'data-fk': '', 'data-fk-next': '', spellcheck: 'false', value: (list()[r] || [])[c] || '', placeholder: c ? (D.dia ? 'D' : 'r') : 'z',
          'aria-label': innerName(box) + (c ? trf('t.size-row.122369', 'Size, row {0}', '{0} 行目の大きさ', r + 1) : trf('t.position-row.4dc331', 'Position, row {0}', '{0} 行目の位置', r + 1)) });
        inp.addEventListener('input', () => { const L = list(); while (L[r].length <= c) L[r].push(''); L[r][c] = inp.value; inp.removeAttribute('aria-invalid'); save(); run(); });
        inp.addEventListener('paste', async (e) => { // await-ok(1): the table the user pasted, after the sheet
          const t = (e.clipboardData || window.clipboardData).getData('text');
          if (!tableIn.fits(t)) return;
          e.preventDefault();
          const lines = tableIn.rowsOf(t);
          if (lines.length > 1 && !/\d/.test(lines[0])) lines.shift();
          const T = await tableIn.lines(lines, false);
          if (!T || !inp.isConnected) return;
          const cells = T.rows;
          if (T.said) toast(T.said, 3500);
          const L = list();
          if (r === 0 && c === 0 && (cells.length > 1 || cells[0].length > 1)) L.length = 0;
          cells.slice(0, 500).forEach((vals, i) => { while (L.length <= r + i) L.push(['', '']); vals.slice(0, 2 - c).forEach((v, j) => { L[r + i][c + j] = v; }); });
          save(); build(); run();
        });
        inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); inp.blur(); } });
        return inp;
      };
      const fillTable = (box, bar, list, inner) => {
        box.textContent = ''; bar.textContent = '';
        const L = list();
        if (inner && !L.length) L.push(['', ''], ['', '']);
        box.append(el('div', { class: 'sec-h', role: 'columnheader', text: tr('t.position-z.f024ff', 'Position z', '位置 z') + ' (' + D.unit + ')' }), el('div', { class: 'sec-h', role: 'columnheader', text: (D.dia ? tr('t.diameter-d.600c0b', 'Diameter D', '直径 D') : tr('t.radius-r.6f7518', 'Radius r', '半径 r')) + ' (' + D.unit + ')' }));
        L.forEach((row, r) => box.append(cell(list, r, 0, box), cell(list, r, 1, box)));
        const btn = (text, label, f) => tapButton({ class: 'btn sec-btn', text, 'aria-label': innerName(box) + label }, () => { f(); save(); build(); run(); });
        bar.append(btn(tr('t.row.8fc568', '+ Row', '+ 行'), tr('t.add-a-row.e00e3f', 'Add a row', '行を追加'), () => L.push(['', ''])), btn(tr('t.row.9bac89', '− Row', '− 行'), tr('t.delete-the-last-row.eb328c', 'Delete the last row', '最後の行を削除'), () => { if (L.length > (inner ? 0 : 2)) L.pop(); }),
          btn(tr('t.clear.719ea3', 'Clear', 'すべて消す'), tr('t.clear-the-table.de65dd', 'Clear the table', '表をすべて消す'), () => { L.length = 0; if (!inner) L.push(['', ''], ['', '']); }));
      };
      const build = () => { fillTable(table, tools, () => D.rows, false); fillTable(itable, itools, () => D.inner, true); };
      // ((2.2.1, stage 3, K4) another number format: the rows, the shrinkage and the density typed, written in it (as they are kept)
      store.onFormat('qalc.profile', () => ({ shrink: D.shrink, rows: D.rows, inner: D.inner, dv: D.dv }), (v) => { D.shrink = v.shrink; shrinkIn.value = D.shrink; D.rows = v.rows; D.inner = v.inner; D.dv = v.dv; densIn.value = D.dv; save(); build(); run(); });
      const row = (name, small, shown, expr) => {
        const node = tapButton({ class: 'geo-row' }, () => { if (expr) resultSheet({ title: name, expr, shown, value: { ask: expr, near: true } }); else if (shown) valueSheet(name, shown); }); // ((1.18.1) without an expression: its value to copy)
        node.append(el('span', { class: 'geo-name' }, name, small ? el('small', { text: small }) : ''), el('span', { class: 'geo-val' }, ...shown.split(/ (?=≈ )/).flatMap((t, i) => (i ? [' ', el('span', { class: 'val-part', text: t })] : [t])))); // (D-275: the value after the exact one goes to the next line whole, not its unit alone)
        outs.append(node);
        D.vals.push({ name, small, text: shown, expr }); // (BG21: for the 3D view)
        if (window.QalcDev && window.QalcDev.rows) window.QalcDev.rows.push({ tool: 'profile', name, value: shown, expr }); // ((2.2.0) the test server only: tests/ui/test-exprrows220.js
        return node;
      };
      const mark = (box, r, c) => { const ins = box.querySelectorAll('input'); if (ins[r * 2 + c]) ins[r * 2 + c].setAttribute('aria-invalid', 'true'); };
      // ((fix/screens-words-260, 28) what is wrong in a box of "More ▾", with the way to it: "More" may be closed, and the message spoke of a table that was not there)
      const sayAt = (text, box) => {
        msg.textContent = text;
        if (box) msg.append(el('div', { class: 'geo-msg-acts' }, tapButton({ class: 'btn', text: tr('t.go-to-that-field.7dd8ce', 'Go to that field', 'その欄を開く') }, () => { more.open = true; box.scrollIntoView({ block: 'center' }); box.focus({ preventScroll: true }); })));
      };
      // the cm³ of a volume in the unit, shown as cm³ (mL) or L
      // (1.12.0, D7: the numbers after ≈ with the digits set for their kind; else the digits of the screen, 6 significant when recommended)
      const pv = (x) => fmtDigits('profile', x, null, 'len'), pk = (x, kind) => fmtDigits('profile', x, null, kind);
      const inCm3 = (v) => { const c = v * PF_CM3[D.unit]; return c >= 1000 ? '≈ ' + pk(c / 1000, 'vol') + ' L' : D.unit === 'cm' ? '' : '≈ ' + pk(c, 'vol') + ' cm³'; };
      // an amount in mL as mL or L
      const mlText = (ml) => (ml >= 1000 ? '≈ ' + pk(ml / 1000, 'vol') + ' L' : '≈ ' + pk(ml, 'vol') + ' mL');
      const drawPic = (o, i, so, si) => {
        const top = Math.max(o[o.length - 1].z, i ? i[i.length - 1].z : -Infinity), bot = Math.min(o[0].z, i ? i[0].z : Infinity), rmax = Math.max(so.rmax, si ? si.rmax : 0) || 1;
        const s = Math.min(120 / ((top - bot) || 1), 80 / rmax), X = (r) => +(100 + r * s).toFixed(1), Y = (z) => +(138 - (z - bot) * s).toFixed(1);
        const line = (pts, sh) => { const out = []; for (const sg of sh.segs) { const n = D.smooth ? 10 : 1; for (let k = 0; k <= n; k++) { const z = sg.a.z + (sg.b.z - sg.a.z) * k / n; out.push([z, sh.at(sg, Math.min(z, sg.b.z))[0]]); } } return out; };
        const poly = (pts, sh) => { const l = line(pts, sh); return l.map(([z, r]) => X(r) + ',' + Y(z)).concat(l.slice().reverse().map(([z, r]) => X(-r) + ',' + Y(z))).join(' '); };
        let t = `<polygon class="g" points="${poly(o, so)}"/>`;
        if (i) t += `<polygon class="g hole" points="${poly(i, si)}"/>`;
        t += `<path class="e" d="M100 6V146"/>`;
        pic.innerHTML = `<svg viewBox="0 0 200 150" role="img" aria-label="${tr('t.the-profile-turned-about-its.304500', 'The profile rotated about its axis', '軸のまわりに回した輪郭')}">${t}</svg>`;
      };
      const run = async () => {
        const seq = D.gen.next();
        msg.textContent = ''; outs.textContent = ''; quickBox.textContent = ''; view.hidden = true; D.three = null; stlBtn.hidden = true; D.stl = null; D.vals = [];
        const from = pfFrom(D.rows, D.inner), o = pfPoints(D.rows, D.dia, from);
        if (o.error) { if (o.row !== undefined) mark(table, o.row, o.col); msg.textContent = o.error; pic.textContent = ''; return; }
        const hasInner = D.inner.some((r) => String(r[0] || '').trim() || String(r[1] || '').trim());
        const i = hasInner ? pfPoints(D.inner, D.dia, from) : null;
        if (i && i.error) { if (i.row !== undefined) mark(itable, i.row, i.col); sayAt(tr('t.inner-profile.202bb5', 'Inner profile: ', '内側の輪郭：') + i.error, itable.querySelector('[aria-invalid]') || itable.querySelector('input')); return; }
        const so = pfShape(o, D.smooth), si = i ? pfShape(i, D.smooth) : null;
        drawPic(o, i, so, si);
        const u = D.unit, u3 = ' ' + u + '³';
        // the exact outer volume (straight pieces) from the engine
        // ((2.2.0, D-060【３】) the expressions: straight, the exact formulas of the points as typed (the outer volume, the capacity, the
        // material, the weight, the surface, the height); smooth (worked out here in floating point), the values with 12 significant digits
        // (approxExpr), as exprNum wrote every row until then
        const pfEx = !D.smooth, oV = '(' + pfExact(o) + ')', iV = i ? '(' + pfExact(i) + ')' : '';
        let outerText = '≈ ' + pk(so.volume, 'vol') + u3, outerExpr = approxExpr(so.volume) + ' ' + u + '^3';
        if (!D.smooth) {
          const r = await Bridge.send('calc', { expr: pfExact(o), opts: engineOpts.value(), timeout: 4000 });
          if (!D.gen.current(seq)) return;
          const k = kindOf(r);
          if (k.kind === 'value') { const ex = k.first; if (k.exact) outerText = '= ' + ex + u3 + (/π|√/.test(ex) ? ' ≈ ' + pk(so.volume, 'vol') + u3 : ''); outerExpr = '(' + pfExact(o) + ') ' + u + '^3'; }
        }
        row(tr('t.outer-volume.47c938', 'Outer volume', '外側の体積'), inCm3(so.volume), outerText, outerExpr).classList.add('tool-main');
        let cap = 0;
        if (si) {
          cap = si.volume;
          const ml = cap * PF_CM3[u];
          row(tr('t.inner-capacity.032dfb', 'Inner capacity', '内側の容量'), mlText(ml), '≈ ' + pk(cap, 'vol') + u3, (pfEx ? iV : approxExpr(cap)) + ' ' + u + '^3');
          const f = statVal(D.shrink);
          if (String(D.shrink).trim() && !(f >= 0 && f < 100)) { shrinkIn.setAttribute('aria-invalid', 'true'); sayAt(decSign(tr('t.shrinkage-type-a-percentage.2a9105', 'Shrinkage: type a percentage from 0 to below 100 (for example 12.5)', '収縮率：0 以上 100 未満の % を入れてください（例：12.5）')), shrinkIn); }
          else if (f > 0) { const k = Math.pow(1 - f / 100, 3); row(trf('t.after-shrinking.c81aab', 'After shrinking {0}%', '収縮 {0}% のあとの容量', statNum(f)), trf('t.1.cfaa22', '× (1 − {0})³ = × {1}', '× (1 − {0})³ = × {1}', statNum(f / 100), statNum(k)), mlText(ml * k), (pfEx ? iV + ' × (1 − ' + statPlain(D.shrink) + '%)^3' : approxExpr(cap * k)) + ' ' + u + '^3'); }
        } else {
          const f = statVal(D.shrink);
          if (String(D.shrink).trim() && !(f >= 0 && f < 100)) { shrinkIn.setAttribute('aria-invalid', 'true'); sayAt(decSign(tr('t.shrinkage-type-a-percentage.2a9105', 'Shrinkage: type a percentage from 0 to below 100 (for example 12.5)', '収縮率：0 以上 100 未満の % を入れてください（例：12.5）')), shrinkIn); }
          else if (f > 0) { const k = Math.pow(1 - f / 100, 3); row(trf('t.after-shrinking.c81aab', 'After shrinking {0}%', '収縮 {0}% のあとの体積', statNum(f)), trf('t.1.cfaa22', '× (1 − {0})³ = × {1}', '× (1 − {0})³ = × {1}', statNum(f / 100), statNum(k)), '≈ ' + pk(so.volume * k, 'vol') + u3, (pfEx ? oV + ' × (1 − ' + statPlain(D.shrink) + '%)^3' : approxExpr(so.volume * k)) + ' ' + u + '^3'); }
        }
        const mat = so.volume - cap;
        if (si && mat < 0) sayAt(tr('t.the-inner-profile-is-larger.38334e', 'The inner profile is larger than the outer one somewhere: check the sizes', '内側の輪郭が外側より大きいところがあります。大きさを確かめてください'), itable.querySelector('input'));
        const matE = pfEx ? (si ? '(' + oV + ' − ' + iV + ')' : oV) : approxExpr(mat);
        const sound = !(si && mat < 0); // ((L36) no material and no weight below 0 beside the message)
        if (si && sound) row(tr('t.material.d81697', 'Material', '材料の体積'), tr('t.outer-inner.6d1435', 'outer − inner', '外側 − 内側'), '≈ ' + pk(mat, 'vol') + u3, matE + ' ' + u + '^3');
        const rho = pfDensity(D.dens, D.dv);
        if (!sound) densIn.removeAttribute('aria-invalid');
        else if (D.dens && !isFinite(rho)) { densIn.setAttribute('aria-invalid', 'true'); row(tr('t.weight.69c0b8', 'Weight', '重さ'), '', decSign(tr('t.check-the-density-for.7a2d8d', 'check the density (for example 0.9 g/cm³)', '密度を確かめてください（例：0.9 g/cm³）')), ''); }
        else if (isFinite(rho)) { densIn.removeAttribute('aria-invalid'); const g = mat * PF_CM3[u] * rho; row(tr('t.weight.69c0b8', 'Weight', '重さ'), trf('t.g-cm.157d13', '{0} g/cm³', '{0} g/cm³', statNum(rho)) + (D.dens !== 'own' && D.dens !== 'water' ? tr('t.typical.ef0c1b', ' (typical)', '（目安）') : ''), g >= 1000 ? '≈ ' + pk(g / 1000, 'mass') + ' kg' : '≈ ' + pk(g, 'mass') + ' g', (pfEx && pfDensityText(D.dens, D.dv) ? matE + ' × ' + PF_CM3T[u] + ' × ' + pfDensityText(D.dens, D.dv) : approxExpr(g)) + ' g'); }
        row(tr('t.surface-area.412007', 'Surface area', '表面積'), tr('t.outside-the-side-the-steps.7a2e41', 'outside: the side, the steps and the two ends', '外側：側面・段・両端の面'), '≈ ' + pk(so.surface, 'area') + ' ' + u + '²', (pfEx ? '(' + pfSurfaceExact(o) + ')' : approxExpr(so.surface)) + ' ' + u + '^2');
        const oPts = /** @type {Array<{ zs: string }>} */ (o); // (the points: o.error returned above)
        row(tr('t.height.3f608b', 'Height', '高さ'), '', pv(so.height) + ' ' + u, '(' + oPts[oPts.length - 1].zs + ' − ' + oPts[0].zs + ') ' + u);
        // 3D (QCalc Pro): the points of the profile, turned about the axis by profileModel
        D.three = { o, i: si ? i : null, smooth: D.smooth };
        view.hidden = false;
        if (sound) { D.stl = { kind: 'profile', o, i, smooth: D.smooth, volume: so.volume - cap }; stlShow(stlBtn); }
        // the quick-reference table: the height and the amount inside (or of the whole solid)
        if (quick.open) {
          const sh = si || so, total = sh.volume, top = sh.height, inMl = (v) => v * PF_CM3[u];
          const nice = (span) => { const raw = span / 10, q = Math.pow(10, Math.floor(Math.log10(raw))); for (const m of [1, 2, 2.5, 5]) if (m * q >= raw * 0.999) return m * q; return 10 * q; };
          const step = nice(top), rows = [], raw = [];
          for (let k = 0; k * step < top * (1 - 1e-9); k++) { const v = sh.volumeTo(k * step); rows.push([statNum(k * step, 6), pk(inMl(v), 'vol'), pk(v / total * 100, 'pct')]); raw.push([k * step, inMl(v), v / total * 100]); }
          rows.push([statNum(top, 6), pk(inMl(total), 'vol'), pk(100, 'pct')]); raw.push([top, inMl(total), 100]);
          showTable(quickBox, { title: si ? tr('t.the-amount-inside-for-each.393064', 'The amount inside for each height', '高さごとの内側の量') : tr('t.the-volume-up-to-each-height.c126a4', 'The volume up to each height', '高さごとの体積'), head: [tr('t.height.3f608b', 'Height', '高さ') + ' (' + u + ')', (si ? tr('t.amount.43dc85 (volume)', 'Amount', '量') + ' (mL)' : tr('t.volume.3b18e8', 'Volume', '体積') + ' (cm³)'), '%'], rows, raw, name: 'profile' });
        }
      };
      p.body.append(chips, el('div', { class: 'geo-size tool-choice' }, el('span', { class: 'geo-lbl', text: tr('t.sizes-as.83e302', 'Sizes as', '大きさ') }), el('span', { class: 'seg mini', role: 'group', 'aria-label': tr('t.sizes-as.83e302', 'Sizes as', '大きさ') }, bD, bR)),
        el('label', { class: 'geo-size' }, el('span', { class: 'geo-lbl', text: tr('t.unit.f6b935', 'Unit', '単位') }), unitSel), table, tools, more,
        el('div', { class: 'geo-weight' }, dens, densIn), pic, msg, outs, el('div', { class: 'tool-tbl-btns' }, view, stlBtn), quick, caution, hint);
      digRuns.add(() => run());
      digitsButton(p, 'profile');
      sync(); build(); run();
    });
    return p;
  }

  // The sheet "Save as STL": the size of one unit in millimetres, standard or fine, what will be saved, and
  // the button. name: for the file; unit: the first millimetres of one unit
  async function openStlSheet(spec, name, mmPerUnit) {
    if (!proGate('stl')) return;
    if (sheetResolve) closeSheet(null);
    const saved = store.kept('qalc.stl', null) || {};
    const st = { q: saved.q === 'fine' ? 'fine' : 'std', mm: mmPerUnit ? String(mmPerUnit) : (saved.mm || '10'), gen: QalcCore.async.latest('stl'), mesh: null };
    const sh = $('#sheet');
    sh.textContent = '';
    const mmIn = el('input', { 'data-bk': 'pos', inputmode: 'decimal', value: st.mm, 'aria-label': tr('t.millimetres-for-one-unit.3c74d5', 'Millimeters for one unit', '1 単位あたりの mm') });
    const bS = tapButton({ text: tr('t.standard.2dfa66', 'Standard', '標準') }, () => setQ('std')), bF = tapButton({ text: tr('t.fine.226d7e', 'Fine', '細かい') }, () => setQ('fine'));
    const info = el('div', { class: 'stl-info', role: 'status' }), err = el('div', { class: 'form-hint warn' });
    const save = el('button', { class: 'accent', text: tr('t.save-the-stl-file.11726e', 'Save the STL file', 'STL ファイルを保存') });
    sh.append(el('div', { class: 'stitle', text: tr('t.save-as-stl-for-3d-printers.8f9ab2', 'Save as STL (for 3D printers)', 'STL で保存（3D プリンター用）') }),
      el('label', { class: 'geo-size stl-mm' }, el('span', { class: 'geo-lbl', text: tr('t.1-unit.09d8fd', '1 unit =', '1 単位 =') }), mmIn, el('span', { text: 'mm' })),
      el('div', { class: 'geo-size' }, el('span', { class: 'geo-lbl', text: tr('t.triangles.9af595', 'Triangles', '三角形') }), el('span', { class: 'seg mini', role: 'group', 'aria-label': tr('t.triangles.9af595', 'Triangles', '三角形') }, bS, bF)),
      info, err, save, el('div', { class: 'pro-sheet-note', text: tr('t.a-closed-mesh-in-millimetres.3ce2aa', 'A closed mesh in millimeters (ASCII STL). Check the size and the walls in your slicer before printing.', '閉じた立体の面（ASCII 形式の STL、単位 mm）。印刷の前に、スライサーで大きさと壁の厚さを確かめてください。') }),
      tapButton({ class: 'linkish pro-how', text: tr('t.how-to-use.dc0faa', 'How to use ›', '使い方 ›') }, () => { closeSheet(null); openManual('stl'); }), // (1.12.0, H)
      el('button', { text: tr('t.close.bbfa77', 'Close', '閉じる'), onclick: () => closeSheet(null) }));
    const mm = () => { const v = statVal(mmIn.value); return v > 0 && isFinite(v) ? v : NaN; };
    const show = () => {
      const c = st.mesh && st.mesh.check;
      sh.dataset.mesh = c ? JSON.stringify(Object.assign({ ok: st.mesh.ok }, c)) : '';
      if (!c) return;
      const k = mm(), s = c.size.map((q) => statNum(+(q * k).toPrecision(4))).join(' × ');
      info.textContent = isFinite(k) ? trf('t.triangles-mm-cm.be5777', '{0} triangles · {1} mm · {2} cm³', '三角形 {0} 個・{1} mm・{2} cm³', statNum(c.tris), s, statNum(+(c.volume * k * k * k / 1000).toPrecision(5))) : '';
      save.disabled = !st.mesh.ok || !isFinite(k);
      err.textContent = !st.mesh.ok ? tr('t.the-solid-could-not-be-made.35ac65', 'The solid could not be made into a closed mesh, so it is not saved.', '閉じた立体の面にできなかったため、保存できません。') : !isFinite(k) ? tr('t.enter-the-millimetres-for.5ef488', 'Enter the millimeters for one unit (a positive number, for example 10)', '1 単位が何 mm かを、正の数で入れてください（例：10）') : '';
      if (!isFinite(k)) mmIn.setAttribute('aria-invalid', 'true'); else mmIn.removeAttribute('aria-invalid');
    };
    const build = async () => {
      const seq = st.gen.next();
      st.mesh = null; info.textContent = tr('t.calculating.c57377', 'Calculating…', '計算中…'); err.textContent = ''; save.disabled = true; sh.dataset.mesh = '';
      const r = await stlBuild(spec, st.q);
      if (!st.gen.current(seq)) return;
      if (r.error) { info.textContent = ''; err.textContent = r.error; sh.dataset.mesh = JSON.stringify({ error: r.error }); return; }
      st.mesh = r; show();
    };
    function setQ(q) { st.q = q; bS.classList.toggle('on', q === 'std'); bF.classList.toggle('on', q === 'fine'); bS.setAttribute('aria-pressed', String(q === 'std')); bF.setAttribute('aria-pressed', String(q === 'fine')); store.persist('qalc.stl', { q: st.q, mm: mmIn.value }); build(); }
    mmIn.addEventListener('input', () => { store.persist('qalc.stl', { q: st.q, mm: mmIn.value }); show(); });
    save.addEventListener('click', () => {
      if (!st.mesh || !st.mesh.ok || !isFinite(mm())) return;
      const d = clock.date(), z = (q) => String(q).padStart(2, '0');
      const file = 'QCalc-' + name + '-' + d.getFullYear() + z(d.getMonth() + 1) + z(d.getDate()) + '.stl';
      const text = stlText(st.mesh.mesh, 'QCalc_' + name, mm());
      closeSheet(null);
      saveText('stl', file, 'model/stl', text);
    });
    const k = new Promise((resolve) => { sheetResolve = resolve; $('#scrim').classList.add('show', 'over-panels'); sh.classList.add('open'); sh.inert = false; });
    setQ(st.q);
    await k;
  }
