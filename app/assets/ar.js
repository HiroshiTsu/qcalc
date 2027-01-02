'use strict';
/* QCalc 2.0.0 (item 33) — AR measuring: the distance between 2 points, a height, the area of a floor, and a box (its width, depth and
 * height, then its volume and weight), measured with the camera by ARCore on the phone (the AR screen: app/src-ar/…/ArMeasureActivity).
 * Read by app.js when the tool opens (loadAR). The camera is asked for only when measuring starts; QCalc saves and sends no picture.
 * The values come back in metres and are shown here, rounded as they are on the AR screen (a length to the centimetre or the inch, an
 * area, a volume and a weight to 3 digits), always as approximate (≈). */
(function () {
  let A = null; // the parts of app.js (arApi)
  const T = (id, en, ja) => A.tr(id, en, ja), TC = (ctx, id, en, ja) => A.tr(id + ' (' + ctx + ')', en, ja), TF = (id, en, ja, ...a) => A.trf(id, en, ja, ...a); // ((2.2.0, D-060【１】) the sentence's ID first
  const el = (...a) => A.el(...a);
  const MODES = ['dist', 'height', 'area', 'box'];
  const S = { p: null, ui: null, state: '', forced: null, polls: 0, timer: 0 };
  let D = null; // kept: { mode, units, mat: { k, own }, last: the last values measured }
  const fin = (x) => typeof x === 'number' && isFinite(x) && x >= 0 && x < 1e6;
  const ARCORE_URL = 'https://play.google.com/store/apps/details?id=com.google.ar.core';
  const GOOGLE_PRIVACY_URL = 'https://policies.google.com/privacy';

  function defaultUnits() {
    const l = (navigator.languages && navigator.languages[0]) || navigator.language || '';
    return /-(US|LR|MM)$/i.test(l) ? 'imperial' : 'metric';
  }
  function validLast(v) {
    if (!v || typeof v !== 'object' || MODES.indexOf(v.mode) < 0) return null;
    const need = { dist: ['len', 'hor', 'ver'], height: ['h'], area: ['area', 'per', 'n'], box: ['w', 'd', 'h'] }[v.mode];
    for (const k of need) if (!fin(v[k])) return null;
    const o = { mode: v.mode };
    for (const k of need) o[k] = v[k];
    return o;
  }
  function data() {
    if (!D) {
      const s = A.store.kept('qalc.ar', null) || {};
      D = { mode: MODES.indexOf(s.mode) >= 0 ? s.mode : 'dist', units: s.units === 'imperial' || s.units === 'metric' ? s.units : defaultUnits(),
        mat: s.mat && typeof s.mat.k === 'string' ? { k: s.mat.k, own: String(s.mat.own || '').slice(0, 40) } : { k: 'wood', own: '' }, last: validLast(s.last) };
    }
    return D;
  }
  const save = () => A.store.persist('qalc.ar', D);
  const imp = () => data().units === 'imperial';
  const dec = () => A.dec();
  const withDec = (s) => (dec() === ',' ? String(s).replace('.', ',') : String(s));

  // ---- the values as shown (the same as ArGeom.java on the AR screen)
  function roundLen(m, im) {
    if (!im) return Math.round(m * 100) / 100;
    const i = m / 0.0254;
    return (i < 12 ? Math.round(i * 2) / 2 : Math.round(i)) * 0.0254;
  }
  // a length: its text, and its expression for the engine
  function len(m) {
    const im = imp();
    if (!im) {
      const cm = Math.round(m * 100);
      if (cm < 100) return { text: cm + ' cm', expr: cm + ' cm' };
      return { text: withDec((cm / 100).toFixed(2)) + ' m', expr: (cm / 100).toFixed(2) + ' m' };
    }
    const i = m / 0.0254;
    if (i < 12) { const h = Math.round(i * 2) / 2; return { text: withDec(String(h)) + ' in', expr: h + ' in' }; }
    const t = Math.round(i), ft = Math.floor(t / 12), r = t % 12;
    return r ? { text: ft + ' ft ' + r + ' in', expr: ft + ' ft + ' + r + ' in' } : { text: ft + ' ft', expr: ft + ' ft' };
  }
  // x with 3 significant digits, as ArGeom.sig3 (1230, 89.0, 1.50, 0.0123)
  function sig3(x) {
    if (!(x > 0)) return '0';
    const r = Number(x.toPrecision(3)), e = Math.floor(Math.log10(r));
    return e >= 2 ? String(Math.round(r)) : r.toFixed(2 - e);
  }
  // a length in the units of the engine's expressions for a volume: the rounded lengths (cm or in)
  function lenUnit(m) {
    const im = imp(), r = roundLen(m, im);
    return im ? Number((r / 0.0254).toFixed(1)) + ' in' : Math.round(r * 100) + ' cm';
  }
  function values(v) {
    const im = imp(), out = [];
    const row = (what, text, expr, copy) => out.push({ what, text: '≈ ' + text, expr, copy: copy || text });
    if (v.mode === 'dist') {
      const a = len(v.len), b = len(v.hor), c = len(v.ver);
      row(T('t.distance.423208', 'Distance', '距離'), a.text, a.expr);
      row(T('t.horizontal-distance.c53f7b', 'Horizontal distance', '水平の距離'), b.text, b.expr);
      row(T('t.difference-in-height.dea31c', 'Difference in height', '高さの差'), c.text, c.expr);
    } else if (v.mode === 'height') {
      const a = len(v.h);
      row(T('t.height.3f608b', 'Height', '高さ'), a.text, a.expr);
    } else if (v.mode === 'area') {
      const ar = im ? v.area * 10.7639104167 : v.area, s = sig3(ar), u = im ? 'ft' : 'm';
      row(T('t.floor-area.c1f07a', 'Floor area', '床の面積'), withDec(s) + ' ' + u + '²', s + ' ' + u + '^2');
      const p = len(v.per);
      row(T('t.length-around.239700', 'Perimeter', '周の長さ'), p.text, p.expr);
      out.push({ what: T('t.corners.f1fb13', 'Corners', '角の数'), text: String(v.n), expr: '', copy: String(v.n) });
    } else {
      const w = len(v.w), d = len(v.d), h = len(v.h);
      row(T('t.width.a58ddf', 'Width', '幅'), w.text, w.expr);
      row(T('t.depth.df0e29', 'Depth', '奥行き'), d.text, d.expr);
      row(T('t.height.3f608b', 'Height', '高さ'), h.text, h.expr);
      const m3 = roundLen(v.w, im) * roundLen(v.d, im) * roundLen(v.h, im), dims = lenUnit(v.w) + ' × ' + lenUnit(v.d) + ' × ' + lenUnit(v.h);
      if (im) row(T('t.volume.3b18e8', 'Volume', '体積'), withDec(sig3(m3 * 35.3146667215)) + ' ft³', dims + ' to ft^3');
      else if (m3 * 1000 >= 1000) row(T('t.volume.3b18e8', 'Volume', '体積'), withDec(sig3(m3)) + ' m³', dims + ' to m^3');
      else row(T('t.volume.3b18e8', 'Volume', '体積'), withDec(sig3(m3 * 1000)) + ' L', dims + ' to L');
      const mat = data().mat, rho = mat.k === 'own' ? A.density('own', mat.own) : A.density(mat.k);
      if (rho > 0) {
        const kg = m3 * 1e6 * rho / 1000, rs = String(Number(rho.toPrecision(6)));
        if (im) row(T('t.weight.69c0b8', 'Weight', '重さ'), withDec(sig3(kg / 0.45359237)) + ' lb', dims + ' × ' + rs + ' g/cm^3 to lb');
        else if (kg >= 1) row(T('t.weight.69c0b8', 'Weight', '重さ'), withDec(sig3(kg)) + ' kg', dims + ' × ' + rs + ' g/cm^3 to kg');
        else row(T('t.weight.69c0b8', 'Weight', '重さ'), withDec(sig3(kg * 1000)) + ' g', dims + ' × ' + rs + ' g/cm^3 to g');
      } else out.push({ what: T('t.weight.69c0b8', 'Weight', '重さ'), text: T('t.type-the-density-g-cm.f7b54a', 'Type the density (g/cm³)', '密度（g/cm³）を入れてください'), expr: '', copy: '' });
    }
    return out;
  }

  // ---- whether AR can be used here (asked when the tool opens; "checking" asked again for a few seconds)
  function nativeState() {
    if (S.forced) return S.forced;
    if (!window.QalcNative) return 'web';
    if (!QalcNative.arState) return 'absent';
    try { return String(QalcNative.arState() || 'error'); } catch (e) { return 'error'; }
  }
  function check() {
    clearTimeout(S.timer);
    S.state = nativeState();
    if (S.state === 'checking' && S.polls++ < 20) S.timer = setTimeout(check, 400);
    drawState();
  }
  function drawState() {
    if (!S.ui) return;
    const st = S.state, box = S.ui.state, start = S.ui.start;
    box.textContent = '';
    const msg = {
      notinstalled: T('t.google-play-services-for-ar.0328e1', 'Google Play Services for AR (free, from Google) is installed from Google Play when you start.', '開始すると、Google Play Services for AR（Google の無料のアプリ）が Google Play からインストールされます。'),
      old: T('t.google-play-services-for-ar.6f3fab', 'Google Play Services for AR is updated from Google Play when you start.', '開始すると、Google Play Services for AR が Google Play で更新されます。'),
      checking: T('t.checking-whether-this-phone.095244', 'Checking whether this phone supports AR…', 'この端末が AR に対応しているか確かめています…'),
      unsupported: T('t.this-phone-does-not-support.9061be', 'This phone does not support ARCore, so it cannot measure with AR. Small things can be measured with the ruler on the screen.', 'この端末は ARCore に対応していないため、AR で測ることはできません。小さなものは画面の定規で測れます。'),
      absent: T('t.this-version-of-qcalc-is.a08233', 'This version of QCalc is built without ARCore (Google’s AR library), so it cannot measure with AR.', 'この版の QCalc は ARCore（Google の AR のライブラリー）なしで作られているため、AR で測ることはできません。'),
      web: T('t.ar-measuring-works-in-the.3c5bbb', 'AR measuring works in the QCalc app on Android phones that support ARCore.', 'AR 計測は、ARCore に対応した Android 端末の QCalc アプリで使えます。'),
      error: T('t.could-not-check-ar-on-this.ddc24f', 'Could not check AR on this phone. You can still try to start.', 'この端末の AR を確かめられませんでした。開始は試せます。')
    }[st];
    if (msg) box.append(el('div', { class: 'ar-state-t', text: msg }));
    if (st === 'unsupported' || st === 'web' || st === 'absent') box.append(A.tapButton({ class: 'chip ar-ruler', text: '📏 ' + T('t.ruler-on-the-screen.05b6b3', 'Ruler on the screen', '画面の定規') }, () => A.openRuler()));
    box.hidden = !box.childNodes.length;
    box.dataset.state = st;
    const can = st === 'ready' || st === 'notinstalled' || st === 'old' || st === 'error';
    start.disabled = !can;
    start.setAttribute('aria-disabled', String(!can));
  }

  // ---- the texts of the AR screen, in the app's language
  function screenTexts() {
    return {
      title_dist: T('t.distance.423208', 'Distance', '2 点の距離'), title_height: T('t.height.3f608b', 'Height', '高さ'), title_area: T('t.floor-area.c1f07a', 'Floor area', '床の面積'), title_box: T('t.box.239ca5', 'Box', '箱'),
      find: T('t.move-the-phone-slowly-to.b6f430', 'Move the phone slowly to find the floor and surfaces', '端末をゆっくり動かして、床や面を見つけてください'),
      light: T('t.too-dark-add-more-light.4baff0', 'Too dark: add more light', '暗すぎます。明るくしてください'),
      fast: T('t.moving-too-fast-move-the.b3d305', 'Moving too fast: move the phone slowly', '動きが速すぎます。ゆっくり動かしてください'),
      features: T('t.aim-at-a-part-with-more.c19d1a', 'Aim at a part with more pattern (plain, shiny or dark surfaces are hard to find)', '模様のある所に向けてください（無地・光る面・暗い面は見つけにくい）'),
      nosurf: T('t.no-surface-found-here-aim-at.112aa9', 'No surface found here: aim at the floor or a part with pattern', 'ここに面が見つかりません。床か模様のある所に向けてください'),
      same: T('t.that-point-is-too-close-to.fd4081', 'That point is too close to the last one', '前の点に近すぎます'),
      aimtop: T('t.aim-at-the-top-the-line-goes.8e6532', 'Aim at the top: the line goes up from the point below', '上の端に向けてください。線は下の点から上に伸びます'),
      d1: T('t.aim-at-the-first-point-and.46a48a', 'Aim at the first point and tap +', '1 点目に向けて＋をタップ'), d2: T('t.aim-at-the-second-point-and.7452d5', 'Aim at the second point and tap +', '2 点目に向けて＋をタップ'),
      h1: T('t.aim-at-the-bottom-where-it.cd9920', 'Aim at the bottom, where it stands on the floor, and tap +', '下の端（床に立っている所）に向けて＋をタップ'),
      h2: T('t.raise-the-phone-to-aim-at.421aad', 'Raise the phone to aim at the top and tap +', '端末を上に向けて、上の端で＋をタップ'),
      a1: T('t.aim-at-a-corner-of-the-floor.fc0afd', 'Aim at a corner of the floor and tap +', '床の角に向けて＋をタップ'), a2: T('t.aim-at-the-next-corner-and.4cb561', 'Aim at the next corner and tap +', '次の角に向けて＋をタップ'),
      a3: T('t.next-corner-and-or-when-all.a7df5b', 'Next corner and +, or ✓ when all the corners are in', '次の角で＋、角を全部入れたら ✓'),
      b1: T('t.aim-at-a-bottom-corner-of.027523', 'Aim at a bottom corner of the box and tap +', '箱の下の角に向けて＋をタップ'),
      b2: T('t.aim-at-the-next-bottom.a0d687', 'Aim at the next bottom corner (the width) and tap +', '隣の下の角（幅）に向けて＋をタップ'),
      b3: T('t.aim-at-the-far-side-of-the.ed22a2', 'Aim at the far side of the bottom (the depth) and tap +', '底の奥の辺（奥行き）に向けて＋をタップ'),
      b4: T('t.raise-the-phone-to-aim-at.71cf96', 'Raise the phone to aim at the top of the box and tap +', '端末を上に向けて、箱の上の端で＋をタップ'),
      ready: T('t.tap-to-use-the-values-or-to.383a1e', 'Tap ✓ to use the values, or ↶ to undo', '✓ で値を使います。↶ で戻します'),
      cross: T('t.the-sides-cross-set-the.c90ea1', 'The sides cross: set the corners in order around the floor (↶ undoes)', '辺が交わっています。角は床をひと回りする順に入れてください（↶ で戻します）'),
      need3: T('t.three-corners-or-more-are.28cdec', 'Three corners or more are needed', '角が 3 つ以上必要です'), notyet: T('t.not-finished-yet.55290f', 'Not finished yet', 'まだ終わっていません'),
      add: T('t.add-a-point.830e42', 'Add a point', '点を追加'), undo: T('t.undo.39fc72', 'Undo', '元に戻す'), done: T('t.use-the-values.34dd33', 'Use the values', '値を使う'), close: T('t.close.bbfa77', 'Close', '閉じる'),
      w: T('t.w.e2415c', 'W', '幅'), d: T('t.d.50c9e8', 'D', '奥'), h: T('t.h.7cf184', 'H', '高'), around: T('t.around.ed6dfd', 'perimeter {0}', '周 {0}'), approx: T('t.approximate-values.75367e', 'Approximate values', '目安の値'),
      // ((2.1.0, feature/tech-status) the small label in the corner of the AR screen, when it is tapped
      tech_more: T('t.measured-with-arcore-drawn.47a745', 'Measured with ARCore, drawn with OpenGL ES 2.0. The full list: Settings › Technologies in use', 'ARCore で測り、OpenGL ES 2.0 で描いています。一覧は「設定」›「使っている技術」にあります'),
      // ((2.1.0, feature/ar-filament, D-026) the same, when the camera's picture is drawn with Filament
      tech_more_fil: T('t.measured-with-arcore-drawn.38050d', 'Measured with ARCore, drawn with Filament (OpenGL ES). The full list: Settings › Technologies in use', 'ARCore で測り、Filament（OpenGL ES）で描いています。一覧は「設定」›「使っている技術」にあります')
    };
  }
  function start() {
    const d = data();
    if (d.mode === 'area' || d.mode === 'box') { if (!A.proGate('ar_work')) return; } // ((QCalc Pro: the owner's choice of 12-07 23:58)
    if (S.ui.start.disabled) return;
    // ((2.1.0, feature/ar-filament, D-026) draw: 'filament' or 'gles' (the setting), fps: the frames per second in the corner
    const setup = JSON.stringify({ mode: d.mode, units: d.units, dec: dec(), t: screenTexts(), draw: A.arDraw ? A.arDraw() : 'filament', fps: A.arFps ? A.arFps() : false });
    if (window.QalcNative && QalcNative.arStart) {
      try { QalcNative.arStart(setup); } catch (e) { result({ error: 'failed' }); }
      return;
    }
    A.toast(T('t.ar-measuring-works-in-the.3c5bbb', 'AR measuring works in the QCalc app on Android phones that support ARCore.', 'AR 計測は、ARCore に対応した Android 端末の QCalc アプリで使えます。'), 3000);
  }

  // ---- what the AR screen gave back
  function result(ev) {
    if (ev && ev.drawn && A && A.arDrawn) A.arDrawn(ev.drawn); // ((2.1.0, feature/ar-filament) what drew the AR screen, for "Technologies in use"
    if (!ev || ev.cancelled) return;
    const d = data();
    if (ev.error) {
      const m = {
        camera: T('t.the-camera-was-not-allowed.158bfc', 'Access to the camera was not allowed, so AR cannot measure. Start again to be asked again.', 'カメラの使用が許可されなかったため、AR で測れません。もう一度開始すると、また確認されます。'),
        'camera-never': T('t.the-camera-is-not-allowed.bac5b7', 'QCalc is not allowed to use the camera. To measure with AR, allow the camera in the app’s settings (Permissions → Camera).', 'QCalc にカメラの使用が許可されていません。AR で測るには、アプリの設定（権限 → カメラ）で許可してください。'),
        'camera-busy': T('t.the-camera-is-used-by.341c38', 'Another app is using the camera. Close it and start again.', 'カメラをほかのアプリが使っています。そのアプリを閉じてから、もう一度開始してください。'),
        declined: T('t.google-play-services-for-ar.b546d9', 'Google Play Services for AR was not installed, so AR cannot measure.', 'Google Play Services for AR がインストールされなかったため、AR で測れません。'),
        unsupported: T('t.this-phone-does-not-support.399314', 'This phone does not support ARCore, so it cannot measure with AR.', 'この端末は ARCore に対応していないため、AR で測ることはできません。'),
        old: T('t.google-play-services-for-ar.d01dee', 'Google Play Services for AR is too old: update it in Google Play and start again.', 'Google Play Services for AR の版が古いため、AR で測れません。Google Play で更新してから、もう一度開始してください。'),
        notinstalled: T('t.google-play-services-for-ar.f98c1a', 'Google Play Services for AR is not installed: install it from Google Play and start again.', 'Google Play Services for AR がインストールされていません。Google Play からインストールして、もう一度開始してください。'),
        sdk: T('t.this-version-of-qcalc-is-too.74f950', 'This version of QCalc is too old for the installed Google Play Services for AR: update QCalc.', 'QCalc の版が古いため、この端末の Google Play Services for AR を使えません。QCalc を更新してください。'),
        absent: T('t.this-version-of-qcalc-is.a08233', 'This version of QCalc is built without ARCore (Google’s AR library), so it cannot measure with AR.', 'この版の QCalc は ARCore（Google の AR のライブラリー）なしで作られているため、AR で測ることはできません。')
      }[ev.error] || T('t.ar-could-not-be-started-on.7d5b8a', 'AR could not be started on this phone.', 'この端末で AR を開始できませんでした。');
      if (S.ui) {
        S.ui.msg.textContent = '';
        S.ui.msg.append(el('span', { text: m }));
        if (ev.error === 'camera-never' && window.QalcNative && QalcNative.arSettings) S.ui.msg.append(' ', A.tapButton({ class: 'chip ar-settings', text: T('t.app-settings.d69225', 'App settings', 'アプリの設定') }, () => { try { QalcNative.arSettings(); } catch (e) { } }));
        S.ui.msg.hidden = false;
      } else A.toast(m, 4000);
      return;
    }
    const v = validLast(ev);
    if (!v) { if (S.ui) { S.ui.msg.textContent = T('t.the-values-could-not-be-read.33c86a', 'The values could not be read.', '値を読み取れませんでした。'); S.ui.msg.hidden = false; } return; }
    d.last = v; S.now = true; // (measured since the tool was opened)
    d.mode = v.mode;
    save();
    if (S.ui) { S.ui.msg.hidden = true; drawMode(); drawResult(); requestAnimationFrame(() => { if (S.ui.res.scrollIntoView) S.ui.res.scrollIntoView({ block: 'nearest' }); }); }
    // ((2.0.1) the values of the AR screen read: a moment that worked, for the review of the app)
    if (A && A.measured) A.measured();
  }

  // ---- the panel
  const PICS = {
    dist: '<circle cx="12" cy="30" r="4"/><circle cx="52" cy="12" r="4"/><path d="M12 30L52 12" stroke-dasharray="4 3"/>',
    height: '<path d="M8 36h48"/><rect x="24" y="8" width="16" height="28" rx="3"/><path d="M50 36V8M46 12l4-4 4 4M46 32l4 4 4-4"/>',
    area: '<path d="M8 30l14-20h30l4 14-18 12z"/><circle cx="8" cy="30" r="2.5"/><circle cx="22" cy="10" r="2.5"/><circle cx="52" cy="10" r="2.5"/><circle cx="56" cy="24" r="2.5"/><circle cx="38" cy="36" r="2.5"/>',
    box: '<path d="M10 16l14-8h28l-14 8z"/><path d="M10 16v20h28V16M38 36l14-8V8"/>'
  };
  function steps(m) {
    return {
      dist: [T('t.aim-the-ring-at-the-first.7ca8da', 'Aim the ring at the first point and tap +.', '輪を 1 点目に合わせて＋をタップします。'), T('t.aim-at-the-second-point-and.6a4214', 'Aim at the second point and tap +.', '2 点目に合わせて＋をタップします。'), T('t.tap-the-distance-the.a7e13f', 'Tap ✓: the distance, the horizontal distance and the difference in height come here.', '✓ をタップすると、距離・水平の距離・高さの差がここに出ます。')],
      height: [T('t.aim-at-the-bottom-where-it.46cfeb', 'Aim at the bottom, where it stands on the floor, and tap +.', '下の端（床に立っている所）に合わせて＋をタップします。'), T('t.raise-the-phone-a-line-goes.4934f8', 'Raise the phone: a line goes up from that point. Aim at the top and tap +.', '端末を上に向けると、その点から線が上に伸びます。上の端に合わせて＋をタップします。'), T('t.tap-to-use-the-height.3dc070', 'Tap ✓ to use the height.', '✓ で高さを使います。')],
      area: [T('t.tap-at-each-corner-of-the.2867c7', 'Tap + at each corner of the floor, in order around it.', '床の角ごとに、ひと回りする順に＋をタップします。'), T('t.tap-when-all-the-corners-are.e65849', 'Tap ✓ when all the corners are in (3 or more). The area is the floor seen from above.', '角を全部入れたら（3 つ以上）✓ をタップします。面積は上から見た床の面積です。')],
      box: [T('t.tap-at-a-bottom-corner-then.f3e130', 'Tap + at a bottom corner, then at the next bottom corner (the width).', '下の角で＋、隣の下の角で＋をタップします（幅）。'), T('t.tap-on-the-far-side-of-the.f191dc', 'Tap + on the far side of the bottom (the depth).', '底の奥の辺で＋をタップします（奥行き）。'), T('t.raise-the-phone-and-tap-at.c4c3cb', 'Raise the phone and tap + at the top (the height). The volume and the weight are worked out here.', '端末を上に向けて、上の端で＋をタップします（高さ）。体積と重さはここで計算します。')]
    }[m];
  }
  const modeLabel = (m) => ({ dist: T('t.distance.423208', 'Distance', '2 点の距離'), height: T('t.height.3f608b', 'Height', '高さ'), area: T('t.floor-area.c1f07a', 'Floor area', '床の面積'), box: T('t.box-volume-weight.42a831', 'Box: volume, weight', '箱：体積・重さ') })[m];
  function drawMode() {
    const d = data(), ui = S.ui;
    for (const c of ui.modes.querySelectorAll('.ar-mode')) { const on = c.dataset.m === d.mode; c.classList.toggle('on', on); c.setAttribute('aria-checked', String(on)); }
    for (const c of ui.units.querySelectorAll('.ar-unit')) { const on = c.dataset.u === d.units; c.classList.toggle('on', on); c.setAttribute('aria-checked', String(on)); }
    ui.how.textContent = '';
    const ol = el('ol', { class: 'ar-steps' });
    for (const s of steps(d.mode)) ol.append(el('li', { text: s }));
    ui.how.append(el('span', { class: 'ar-pic', 'aria-hidden': 'true', html: '<svg viewBox="0 0 64 44" width="64" height="44" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">' + PICS[d.mode] + '</svg>' }), ol);
  }
  function drawResult() {
    const d = data(), res = S.ui.res;
    res.textContent = '';
    res.hidden = !d.last;
    if (!d.last) return;
    const v = d.last, rows = values(v), name = modeLabel(v.mode);
    res.append(el('div', { class: 'ar-rtitle', text: S.now && v.mode === d.mode ? TF('t.measured-with-ar.32a722', 'Measured with AR: {0}', 'AR で測った値：{0}', name)
      : TF('t.measured-earlier-with-ar.a144c1', 'Measured earlier with AR: {0}', '前に AR で測った値：{0}', name) })); // ((2.6.0, SCREENS 02) the distance of before stood under "Box" as if it were its answer)
    for (const r of rows) {
      const b = A.tapButton({ class: 'geo-row ar-row' }, () => {
        if (r.expr) A.resultSheet({ title: r.what, expr: r.expr, shown: r.text, copy: r.copy, value: { asShown: 'measured: the digits shown are the ones the camera gives' }, note: 'AR: ' + r.what });
        else if (r.copy) { A.copyText(r.copy); A.toast(T('t.copied.8e3df4', 'Copied', 'コピーしました'), 1200); }
      });
      b.append(el('span', { class: 'geo-name', text: r.what }), el('span', { class: 'geo-val', text: r.text }));
      res.append(b);
    }
    if (v.mode === 'box') {
      const mat = d.mat;
      const sel = el('select', { class: 'ar-mat', 'aria-label': T('t.material-density.9890dd', 'Material (density)', '材料（密度）') });
      for (const [k, label] of A.densities()) sel.append(el('option', { value: k, text: label }));
      sel.append(el('option', { value: 'own', text: T('t.another-density.99ee86', 'Another density…', 'ほかの密度…') }));
      sel.value = mat.k;
      if (sel.value !== mat.k) { mat.k = 'wood'; sel.value = 'wood'; }
      QC.ui.wholeChoice(sel); // (UL-02)
      const own = el('input', { class: 'ar-own', 'data-bk': 'pos', inputmode: 'decimal', placeholder: 'g/cm³', 'aria-label': T('t.density-g-cm.50fe8d', 'Density (g/cm³)', '密度（g/cm³）'), value: mat.own, hidden: mat.k !== 'own' });
      sel.addEventListener('change', () => { mat.k = sel.value; save(); drawResult(); });
      own.addEventListener('change', () => { mat.own = own.value.slice(0, 40); save(); drawResult(); });
      res.append(el('div', { class: 'ar-matrow' }, el('span', { class: 'geo-lbl', text: TC('matter', 't.material.d81697', 'Material', '材料') }), sel, own),
        el('div', { class: 'form-hint', text: T('t.the-weight-is-that-of-a.e52082', 'The weight is that of a solid block of the material, from its typical density: a box with air or other things in it weighs less.', '重さは、中身がすべてその材料で詰まっているものとして、密度の目安から計算した値です。中に空気やほかの物が入った箱は軽くなります。') }));
    }
    const all = rows.filter((r) => r.copy).map((r) => r.what + ': ' + r.copy).join('\n');
    res.append(el('div', { class: 'tool-acts ar-acts' },
      A.tapButton({ class: 'btn ar-copy', text: T('t.copy-all.9da9f0', 'Copy all', 'すべてコピー') }, () => { A.copyText(all); A.toast(T('t.copied.8e3df4', 'Copied', 'コピーしました'), 1200); }),
      A.tapButton({ class: 'btn ar-again', text: T('t.measure-again.d5a526', 'Measure again', 'もう一度測る') }, () => start())));
  }
  function build(p) {
    p.body.textContent = '';
    const d = data();
    const modes = el('div', { class: 'ar-modes', role: 'radiogroup', 'aria-label': T('t.what-to-measure.dd27c3', 'What to measure', '測るもの') });
    // ((2.0.0, the owner's choice of 12-07 23:58) the floor and the box are QCalc Pro: their chips say so to who has no Pro (the sheet of Pro
    // comes with Start measuring)
    const proM = (m) => ((m === 'area' || m === 'box') && A.proMark ? A.proMark('ar_work') : '');
    for (const m of MODES) modes.append(A.tapButton({ class: 'chip ar-mode', role: 'radio', 'aria-checked': 'false', 'data-m': m, text: modeLabel(m) + proM(m) }, () => { d.mode = m; save(); drawMode(); drawResult(); }));
    const units = el('div', { class: 'ar-units', role: 'radiogroup', 'aria-label': TC('CAD', 't.units.127482', 'Units', '単位') }, el('span', { class: 'geo-lbl', text: TC('CAD', 't.units.127482', 'Units', '単位') }));
    for (const [u, label] of [['metric', T('t.metric-m-cm.f4f4b7', 'Metric (m, cm)', 'メートル法（m・cm）')], ['imperial', T('t.imperial-ft-in.d926ee', 'Imperial (ft, in)', 'ヤード・ポンド法（ft・in）')]])
      units.append(A.tapButton({ class: 'chip ar-unit', role: 'radio', 'aria-checked': 'false', 'data-u': u, text: label }, () => { d.units = u; save(); drawMode(); drawResult(); }));
    const how = el('div', { class: 'ar-how' });
    const st = el('div', { class: 'ar-state', role: 'status', hidden: true });
    const startB = A.tapButton({ class: 'btn primary ar-start', text: '📷 ' + T('t.start-measuring.02375f', 'Start measuring', '測り始める') }, () => start());
    const msg = el('div', { class: 'ar-msg', role: 'alert', hidden: true });
    const res = el('div', { class: 'ar-res', 'aria-live': 'polite', hidden: true });
    // (Google's rules for apps with ARCore: a notice that it runs on Google Play Services for AR, under Google's privacy policy)
    const notice = el('div', { class: 'ar-notice', role: 'note' },
      el('p', { text: '📷 ' + T('t.the-camera-is-used-only.7c6a4d', 'The camera is used only while you measure, after you allow it. QCalc does not save or send the pictures.', 'カメラは、許可したあと、測っている間だけ使います。QCalc は画像を保存も送信もしません。') }),
      el('p', { text: T('t.this-feature-runs-on-google.244270', 'This feature runs on Google Play Services for AR (ARCore), which is provided by Google and governed by the Google Privacy Policy.', 'この機能は Google Play Services for AR（ARCore）で動きます。Google が提供し、Google のプライバシーポリシーが適用されます。') }),
      el('p', { class: 'ar-links' },
        el('a', { href: '#', class: 'ar-l-arcore', text: T('t.google-play-services-for-ar.cc1223', 'Google Play Services for AR', 'Google Play Services for AR'), onclick: (e) => { e.preventDefault(); A.openUrl(ARCORE_URL); } }),
        ' · ',
        el('a', { href: '#', class: 'ar-l-privacy', text: T('t.google-privacy-policy.e67dd1', 'Google Privacy Policy', 'Google プライバシーポリシー'), onclick: (e) => { e.preventDefault(); A.openUrl(GOOGLE_PRIVACY_URL); } })));
    p.body.append(el('div', { class: 'form-hint ar-intro', text: T('t.measure-with-the-camera-aim.290f06', 'Measure with the camera: aim the ring in the middle of the screen at a point and tap +.', 'カメラで測ります。画面の真ん中の輪を点に合わせて＋をタップします。') }),
      modes, how, units, st, startB, msg, res,
      A.cautionLine(T('t.ar-values-are-approximate.c33f50', 'AR values are approximate (≈): errors of a few cm are common, and larger on plain, shiny or dark surfaces, in poor light and far away. Check important sizes with a tape measure.', 'AR の値は目安（≈）です。数 cm の誤差はよくあり、無地・光る面・暗い面、暗い所、遠い所ではもっと大きくなります。大事な寸法は巻き尺で確かめてください。')),
      notice,
      el('div', { class: 'form-hint ar-tips', text: T('t.tips-move-the-phone-slowly.329ebb', 'Tips: move the phone slowly at first so that it finds the floor; good light and surfaces with some pattern help; stay about 0.5 to 3 m away.', 'コツ：最初は端末をゆっくり動かして床を認識させます。明るい場所で、模様のある面に向けると見つかりやすくなります。0.5〜3 m くらい離れて測ります。') }));
    S.ui = { modes, units, how, state: st, start: startB, msg, res };
    drawMode();
    drawResult();
  }

  window.QAR = {
    open(api) {
      A = api;
      const p = A.panel('ar', T('t.ar-measuring-camera.fe2c6d', 'AR measuring (camera)', 'AR 計測（カメラ）'), (pp) => {
        build(pp);
        // ((2.2.1, M4-5) another number format: the density typed is read again from what is kept
        A.store.onFormat('qalc.ar', () => null, () => { D = null; build(pp); });
      });
      S.p = p; S.now = false; drawResult();
      S.polls = 0;
      check();
      return p;
    },
    result: (ev) => result(ev),
    // (whether the tool is open: its panel shown; the values of the AR screen may come to a page loaded again, where it is not)
    isOpen: () => !!(A && S.p && S.p.node && S.p.node.classList.contains('open') && S.ui),
    // (the test page: the state of a phone, as if asked)
    force: (st) => { S.forced = st || null; check(); },
    _: { values, len, sig3, roundLen, state: S, data: () => data() }
  };
})();
