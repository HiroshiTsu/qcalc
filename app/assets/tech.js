'use strict';
/* QCalc 2.1.0 (feature/tech-status, the owner's request of 12-13 03:02) — "Technologies in use" (Settings): for each technology QCalc is
 * built with, its name and version and its state on this phone: in use, available, or not available and why. With "Copy the
 * information" for a bug report and for the check on the owner's phone (D-017). Read by app.js when the list opens (openTech).
 * Only what the page and the app can read without a permission (Android's Advanced Protection needs one, so it is not shown).
 * The technologies of the later parts of 2.1.0 add their rows on their own branches (Giac: feature/cas-giac; MathLive, MathJax 4, Filament). */
// ((2.1.0, feature/ar-filament) the row of AR measuring: Filament or OpenGL ES 2.0, the setting, what drew the AR screen the last time
// ((2.1.0, feature/filament-viewer) the row of the realistic 3D view: Filament, gltfio and Vulkan or OpenGL ES
(function () {
  let A = null; // the parts of app.js (techApi)
  const T = (id, en, ja) => A.tr(id, en, ja), TF = (id, en, ja, ...a) => A.trf(id, en, ja, ...a); // ((2.2.0, D-060【１】) the sentence's ID first
  const el = (...a) => A.el(...a);
  const USE = 'use', OK = 'ok', NO = 'no';
  const stateText = (s) => (s === USE ? T('t.in-use.20716e', 'In use', '使用中') : s === OK ? T('t.available.7c62a1', 'Available', '使用可能') : T('t.not-available.d1a17a', 'Not available', '使えない'));

  // the versions of the libraries, from the list of licenses (licenses.js, made by make-licenses.py from what is built in)
  function versions(L) {
    const v = {};
    for (const c of (L && L.components) || []) v[c.name] = c.version || '';
    return v;
  }
  // what draws WebGL on this phone, from the renderer's name: ANGLE (Chromium's layer) over Vulkan or OpenGL ES, or the driver itself
  function glBackend(renderer) {
    const r = String(renderer || '');
    const angle = /^ANGLE\b/i.test(r);
    const api = /Vulkan/i.test(r) ? 'Vulkan' : /OpenGL ES/i.test(r) ? 'OpenGL ES' : /OpenGL/i.test(r) ? 'OpenGL' : /Direct3D|D3D1\d/i.test(r) ? 'Direct3D' : /Metal/i.test(r) ? 'Metal' : '';
    const cpu = /SwiftShader|llvmpipe|software/i.test(r);
    return { angle, api, cpu };
  }
  // WebGPU: whether the WebView has it and a GPU adapter is given (QCalc does not use it yet)
  async function webgpu() {
    if (!navigator.gpu) return { state: NO, why: T('t.this-webview-has-no-webgpu.dd749b', 'This WebView does not support WebGPU', 'この WebView は WebGPU に対応していません') };
    try {
      const ad = await Promise.race([navigator.gpu.requestAdapter(), new Promise((r) => setTimeout(() => r('late'), 3000))]);
      if (ad === 'late') return { state: NO, why: T('t.no-answer-from-the-gpu.6b6159', 'No answer from the GPU within 3 seconds', 'GPU から 3 秒以内に応答がありません') };
      if (!ad) return { state: NO, why: T('t.webgpu-is-there-but-no-gpu.594e5e', 'WebGPU is supported, but no GPU adapter was found', 'WebGPU には対応していますが、GPU のアダプタを取得できません') };
      const info = ad.info || {};
      const what = [info.vendor, info.architecture, info.description].filter(Boolean).join(' ');
      return { state: OK, why: T('t.not-used-by-qcalc-yet.e880ba', 'Not used by QCalc yet', 'QCalc ではまだ使っていません'), detail: what };
    } catch (e) {
      return { state: NO, why: T('t.the-gpu-adapter-could-not-be.6a9b86', 'Could not get a GPU adapter', 'GPU のアダプタを取得できませんでした') };
    }
  }

  // the rows: { id, name, version, state, why, detail }
  async function rows() {
    const L = await A.licenses().catch(() => null);
    const V = versions(L);
    const out = [];
    // the calculation engine
    const E = A.engine();
    const libs = ['GMP ' + (V['GNU MP (GMP)'] || ''), 'MPFR ' + (V['GNU MPFR'] || ''), 'FLINT ' + (V['FLINT (with Arb)'] || ''), 'libxml2 ' + (V['libxml2'] || '')].map((s) => s.trim());
    out.push({ id: 'engine', name: T('t.calculation-engine.9331ef', 'Calculation engine', '計算エンジン'), version: (E.name || 'libqalculate ' + (V['libqalculate'] || '')) + ' · ' + libs.join(' · '),
      state: E.ready ? USE : NO, why: E.ready ? T('t.every-calculation-with-up-to.bef6e9', 'Every calculation, with up to 200,000 digits', 'すべての計算（最大 20 万桁）') : (E.error || T('t.the-engine-has-not-started.349c12', 'The engine has not started', 'エンジンが起動していません')) });
    // ((2.1.0, feature/cas-giac) the symbolic calculations: Giac, a program of its own beside the engine (D-018 to D-020)
    const Gi = A.giac ? A.giac() : { present: false, used: false };
    // (its version as in the licenses, with its Japanese words: "(GeoGebra mirror, commit e6a23b06)")
    const gc = ((L && L.components) || []).find((c) => c.name === 'Giac') || {};
    const gv = gc.version ? T(null, 'Giac ' + gc.version, 'Giac' + (gc.version_ja || ' ' + gc.version)) : 'Giac';
    out.push({ id: 'giac', name: T('t.symbolic-calculations.ca75c6', 'Symbolic calculations', '記号計算'), version: gv, state: !Gi.present ? NO : Gi.used ? USE : OK,
      why: !Gi.present ? T('t.not-in-this-version-of-the.91c943', 'Not in this version of the app', 'このアプリの版には入っていません') : Gi.used ? T('t.answers-of-this-session-were.07f132', 'Answers of this session were worked out with it', 'このセッションの答えをこれで計算しました')
        : T('t.used-when-the-engine-cannot.4ccaf8', 'Used when the engine cannot work out an integral, a limit, a sum or an equation, and for eigenvalues, Laplace transforms and partial fractions', '計算エンジンが積分・極限・和・方程式を求められない時と、固有値・ラプラス変換・部分分数に使います') });
    // the display of formulas
    out.push({ id: 'katex', name: T('t.formula-display.94bc88', 'Formula display', '数式の表示'), version: 'KaTeX ' + (V['KaTeX'] || ''),
      state: A.mathView() ? USE : OK, why: A.mathView() ? T('t.formulas-in-the-history-and.327c4a', 'Formulas in the history and above the field', '履歴と入力欄の上の数式') : TF('t.turned-off-in-settings.2c9201', 'Turned off in Settings ("{0}")', '設定（「{0}」）でオフになっています', T('t.math-notation-for.633e78', 'Math notation for expressions and results', '式と結果を数式の形で表示')) });
    // ((2.1.0, feature/mathlive) the textbook input: MathLive's math-field, with the setting
    const L2 = A.mathLive ? A.mathLive() : null;
    if (L2) out.push({ id: 'mathlive', name: T('t.textbook-input.38b348', 'Textbook input', '教科書入力'), version: 'MathLive ' + (V['MathLive'] || ''),
      state: L2.error ? NO : L2.on && L2.ready ? USE : OK,
      why: L2.error ? L2.error : L2.on ? T('t.fractions-powers-and-roots.13899b', 'Fractions, powers and roots are typed as in a textbook, above the field', '入力欄の上で、分数・べき乗・根号を教科書の形で入力します')
        : TF('t.turned-off-in-settings.2c9201', 'Turned off in Settings ("{0}")', '設定（「{0}」）でオフになっています', T('t.textbook-input-mathlive.e9593f', 'Textbook input (MathLive): fractions, powers and roots typed as in a textbook', '教科書入力（MathLive）：分数・べき乗・根号を教科書の形で入力')) });
    // ((2.1.0, feature/math-display) the formulas too wide for their line, drawn again in lines by MathJax 4 (loaded the first time one is drawn)
    const M = A.mathJax ? A.mathJax() : null;
    if (M) out.push({ id: 'mathjax', name: T('t.long-formulas.8f807d', 'Long formulas', '長い数式の表示'), version: 'MathJax ' + (V['MathJax'] || ''),
      state: M.error || !A.mathView() ? NO : M.used ? USE : OK,
      why: M.error ? M.error : !A.mathView() ? TF('t.turned-off-in-settings.2c9201', 'Turned off in Settings ("{0}")', '設定（「{0}」）でオフになっています', T('t.math-notation-for.633e78', 'Math notation for expressions and results', '式と結果を数式の形で表示'))
        : M.used ? TF('t.formulas-of-this-session.93a005', '{0} formulas of this session were too wide and drawn in lines with it', 'このセッションで幅に入らなかった {0} 個の数式を、これで行に分けて描きました', M.used)
          : M.edge ? T('t.draws-in-lines-an-answer-in.08c562', 'Draws in lines an answer in math notation that is too wide for its line; loaded the first time', '数式の答えが幅に入らない時に、行に分けて描きます（初めての時に読み込みます）')
            : TF('t.used-only-with-the-setting.4447b0', 'Used only with the setting "{0}": {1}', '設定「{0}」が「{1}」の時だけ使います', T('t.wrap.c3447e', 'Wrap', '折り返し'), T('t.at-the-right-edge.933d0e', 'At the right edge', '右端で折り返す')) });
    // the 3D drawing: WebGL 2 (what draws it: ANGLE over Vulkan or OpenGL ES), or Canvas 2D instead
    const G = A.gl3d();
    if (G.state === 1) {
      const b = glBackend(G.renderer);
      const by = [b.angle ? 'ANGLE' : '', b.api, b.cpu ? T('t.on-the-processor.8819c8', 'on the CPU', 'CPU で描画') : ''].filter(Boolean).join(' · ');
      out.push({ id: 'webgl2', name: T('t.3d-drawing.be8b47', '3D drawing', '3D の描画'), version: 'WebGL 2' + (by ? ' · ' + by : ''), state: G.used === 'gl' ? USE : OK,
        why: G.used === 'gl' ? T('t.the-last-3d-view-was-drawn.7b3086', 'The last 3D view was drawn with it', '最後の 3D 表示はこれで描きました') : !G.wanted ? TF('t.turned-off-with-the-test.620230', 'Turned off with the test switch "{0}"', '試験用の切り替え「{0}」でオフになっています', T('t.3d-with-webgl-2.2824e6', '3D with WebGL 2', '3D を WebGL 2 で描く')) : T('t.used-when-a-3d-view-is.057b5a', 'Used when a 3D view is opened', '3D を表示するときに使います'),
        detail: G.renderer || '' });
    } else {
      out.push({ id: 'webgl2', name: T('t.3d-drawing.be8b47', '3D drawing', '3D の描画'), version: 'WebGL 2', state: NO,
        why: G.error ? TF('t.webgl-2-could-not-be-started.451ea8', 'WebGL 2 could not be started: {0}', 'WebGL 2 を始められませんでした：{0}', G.error) : T('t.this-webview-gives-no-webgl.925734', 'WebGL 2 is not available in this WebView', 'この WebView では WebGL 2 が使えません') });
    }
    out.push({ id: 'canvas2d', name: T('t.3d-drawing-without-the-gpu.eb9817', '3D drawing without the GPU', 'GPU を使わない 3D の描画'), version: 'Canvas 2D', state: G.used === 'canvas' ? USE : OK,
      why: G.used === 'canvas' ? T('t.the-last-3d-view-was-drawn.7b3086', 'The last 3D view was drawn with it', '最後の 3D 表示はこれで描きました') : T('t.used-when-webgl-2-cannot-be.a20b23', 'Used when WebGL 2 is not available', 'WebGL 2 が使えないときに使います') });
    // ((2.1.0, feature/filament-viewer, D-026, D-027) the realistic view of a model of the 3D view: Filament and gltfio, with Vulkan when
    // the setting asks for it and the phone has Vulkan 1.1 or later (else OpenGL ES); what drew it the last time in this session
    const RV = A.real ? A.real() : null, TIr = A.techInfo() || {};
    if (RV) {
      const vk = /^(\d+)\.(\d+)/.exec(String(TIr.vulkan || '')), vk11 = !!vk && (Number(vk[1]) > 1 || (Number(vk[1]) === 1 && Number(vk[2]) >= 1));
      const api = RV.vulkan && vk11 ? 'Vulkan' : 'OpenGL ES', fil = 'Filament ' + (V['Filament'] || '');
      const name = T('t.realistic-3d-view.e14b3f', 'Realistic 3D view', '3D のリアル表示');
      if (TIr.realview !== true) out.push({ id: 'real', name, version: fil + ' · gltfio', state: NO, why: T('t.not-in-this-version-of-the.91c943', 'Not in this version of the app', 'このアプリの版には入っていません') });
      else {
        const L = RV.last, why = [];
        why.push(L ? TF('t.the-last-realistic-view-was.68011a', 'The last realistic view was drawn with {0}', '最後のリアル表示は {0} で描きました', fil + ' · ' + (L.backend === 'vulkan' ? 'Vulkan' : 'OpenGL ES'))
          : T('t.used-when-realistic-view-is.c652a0', 'Used when "Realistic view" is tapped under a model of the 3D view', '3D の表示のモデルの下の「リアル表示」で使います'));
        if (!RV.vulkan) why.push(TF('t.vulkan-turned-off-in.80955a', 'Vulkan turned off in Settings ("{0}")', '設定（「{0}」）で Vulkan がオフになっています', T('t.realistic-view-draw-with.4fdc37', 'Realistic view: draw with Vulkan', 'リアル表示：Vulkan で描く')));
        else if (!vk11) why.push(T('t.this-phone-has-no-vulkan-1-1.2c91b9', 'This phone does not support Vulkan 1.1 or later: drawn with OpenGL ES', 'この端末は Vulkan 1.1 以上に対応していないので、OpenGL ES で描きます'));
        if (L && L.vulkanWhy === 'failed') why.push(T('t.vulkan-could-not-be-started.2ac1ba', 'Vulkan could not be started, so it was drawn with OpenGL ES', 'Vulkan を始められなかったので、OpenGL ES で描きました'));
        out.push({ id: 'real', name, version: fil + ' · gltfio · ' + api, state: L ? USE : OK, why: why.join(T('t.x.94c67d', '. ', '。')) });
      }
    }
    // WebGPU
    const W = await webgpu();
    out.push({ id: 'webgpu', name: 'WebGPU', version: '', state: W.state, why: W.why, detail: W.detail || '' });
    // AR measuring: ARCore (Google Play Services for AR), the AR screen drawn with OpenGL ES 2.0
    // ((2.1.0, feature/ar-filament, D-026, D-027) or with Filament over OpenGL ES (the setting, when this build has it): what draws it
    // next, and what drew it the last time in this session
    const ar = A.arState(), TI = A.techInfo() || {};
    const AD = A.arDraw ? A.arDraw() : { filament: false, drawn: '' };
    const filName = 'Filament ' + (V['Filament'] || '') + ' · OpenGL ES';
    const fil = TI.filament === true && AD.filament;
    const arv = 'ARCore' + (TI.arcore ? ' · Google Play Services for AR ' + TI.arcore : '') + ' · ' + (fil ? filName : 'OpenGL ES 2.0');
    const AR_WHY = {
      ready: [OK, T('t.used-while-measuring-with.321757', 'Used while measuring with the camera', 'カメラで測っている間だけ使います')],
      notinstalled: [OK, T('t.google-play-services-for-ar.317690', 'Google Play Services for AR is installed when AR measuring is first used', '初めて AR 計測を使うときに Google Play Services for AR を入れます')],
      old: [OK, T('t.google-play-services-for-ar.fbce0e', 'Google Play Services for AR needs an update before measuring', '測る前に Google Play Services for AR の更新が必要です')],
      unsupported: [NO, T('t.arcore-does-not-support-this.bcd3b4', 'ARCore does not support this phone', 'この端末は ARCore に対応していません')],
      checking: [NO, T('t.still-being-checked-open-the.365761', 'Still being checked: open the list again', 'まだ確かめています。もう一度開いてください')],
      absent: [NO, T('t.not-in-this-version-of-the.91c943', 'Not in this version of the app', 'このアプリの版には入っていません')],
      error: [NO, T('t.could-not-be-checked.15db10', 'Could not be checked', '確かめられませんでした')]
    };
    const a = AR_WHY[ar] || AR_WHY.error;
    const arWhy = [a[1]];
    if (TI.filament === true && !AD.filament) arWhy.push(TF('t.filament-turned-off-in.c20237', 'Filament turned off in Settings ("{0}")', '設定（「{0}」）で Filament がオフになっています', T('t.ar-measuring-draw-the-camera.89c680', 'AR measuring: draw the camera picture with Filament', 'AR 計測：カメラの映像を Filament で描く')));
    if (AD.drawn) arWhy.push(TF('t.the-last-ar-screen-was-drawn.b671f7', 'The last AR screen was drawn with {0}', '最後の AR の画面は {0} で描きました', AD.drawn === 'filament' ? filName : 'OpenGL ES 2.0'));
    out.push({ id: 'ar', name: T('t.ar-measuring-camera.fe2c6d', 'AR measuring (camera)', 'AR 計測（カメラ）'), version: arv, state: a[0], why: arWhy.join(T('t.x.94c67d', '. ', '。')) });
    // STEP and IGES files: occt-import-js (Open CASCADE), WebAssembly
    const occt = 'occt-import-js ' + (V['occt-import-js'] || '') + ' · Open CASCADE ' + String(V['Open CASCADE Technology'] || '').split(' ')[0];
    out.push({ id: 'occt', name: T('t.step-and-iges-files.edf642', 'STEP and IGES files', 'STEP・IGES ファイル'), version: occt.trim(),
      state: typeof WebAssembly !== 'object' ? NO : A.occtLoaded() ? USE : OK,
      why: typeof WebAssembly !== 'object' ? T('t.this-webview-has-no.09fa66', 'This WebView does not support WebAssembly', 'この WebView は WebAssembly に対応していません') : A.occtLoaded() ? T('t.loaded-for-a-file-opened-in.8abccc', 'Loaded for a file opened in the CAD tool', 'CAD の道具で開いたファイルのために読み込みました') : T('t.loaded-when-a-step-or-iges.068e15', 'Loaded when a STEP or IGES file is opened', 'STEP・IGES ファイルを開いたときに読み込みます') });
    return out;
  }
  // the phone: Android, the model, the WebView, the graphics
  function deviceLines() {
    const I = A.appInfo() || {}, TI = A.techInfo() || {};
    const lines = [];
    lines.push('QCalc ' + (I.version || '') + (TI.android || I.android ? ' · Android ' + (TI.android || I.android) + (TI.sdk ? ' (API ' + TI.sdk + ')' : '') : '') + (TI.device || I.device ? ' · ' + (TI.device || I.device) : '') + (TI.abi ? ' · ' + TI.abi : ''));
    const ua = /Chrome\/([\d.]+)/.exec(navigator.userAgent || '');
    lines.push('WebView ' + (TI.webview || (ua ? ua[1] : '')) + (TI.webviewPackage ? ' (' + TI.webviewPackage + ')' : ''));
    const g = [];
    if (TI.gles) g.push('OpenGL ES ' + TI.gles);
    if (TI.vulkan) g.push('Vulkan ' + TI.vulkan + (TI.vulkanLevel >= 0 ? ' (' + TF('t.level.78f814', 'level {0}', 'レベル {0}', TI.vulkanLevel) + ')' : ''));
    else if (TI.gles) g.push(T('t.no-vulkan.9c9c0d', 'no Vulkan', 'Vulkan なし'));
    if (g.length) lines.push(g.join(' · '));
    return lines.filter((s) => s.trim());
  }
  function asText(list, dev) {
    const lines = [TF('t.qcalc-technologies-in-use.7d5945', 'QCalc — technologies in use ({0})', 'QCalc — 使っている技術（{0}）', A.now())].concat(dev);
    for (const r of list) lines.push('- ' + r.name + ': ' + stateText(r.state) + ' — ' + [r.version, r.why, r.detail].filter(Boolean).join(' — '));
    return lines.join('\n');
  }

  function open(api) {
    A = api;
    const p = A.panel('tech', T('t.technologies-in-use.c5bef2', 'Technologies in use', '使っている技術'), () => { });
    fill(p); // (each time it is opened: the states change, as after a 3D view was drawn)
    return p;
  }
  function fill(p) {
    {
      p.body.textContent = '';
      const seq = (p.techSeq = (p.techSeq || 0) + 1);
      const list = el('div', { class: 'tech-list' });
      const dev = el('div', { class: 'card tech-dev' });
      let text = '';
      const copy = el('button', { class: 'btn tech-copy', text: T('t.copy-the-information.b6fe1c', 'Copy the information', '情報をコピー'), disabled: 'disabled', onclick: () => { if (text) A.copyText(text); } });
      p.body.append(el('div', { class: 'card', text: T('t.what-qcalc-is-built-with-and.0f1fcd', 'What QCalc is built with, and what this phone lets it use. "Copy the information" puts the list on the clipboard, for a bug report.', 'QCalc が使っている技術と、この端末で使えるかどうかです。「情報をコピー」で、この一覧を不具合の報告などに貼り付けられます。') }),
        dev, list, el('div', { class: 'tech-actions' }, copy));
      let D = [];
      // ((2.3.0, NG-656) read and made in QC.listing: an error on the way, NG-903, left "Checking…" for good)
      QC.listing(list, { wait: T('t.checking.820d60', 'Checking…', '確かめています…'), failed: T('t.could-not-check-the.54b07c', 'Could not check the technologies', '技術を確かめられませんでした'), again: T('t.try-again.042c86', 'Try again', 'もう一度読み込む') }, () => {
        D = deviceLines();
        dev.replaceChildren(...D.map((s) => el('div', { text: s })));
        return rows();
      }, (R) => {
        const made = [];
        for (const r of R) {
          made.push(el('div', { class: 'card tech-row', 'data-id': r.id, 'data-state': r.state },
            el('div', { class: 'tech-head' }, el('span', { class: 'tech-name', text: r.name }), el('span', { class: 'tech-state ' + r.state, text: stateText(r.state) })),
            r.version ? el('div', { class: 'tech-ver', text: r.version }) : null,
            r.why ? el('div', { class: 'muted tech-why', text: r.why }) : null,
            r.detail ? el('div', { class: 'muted tech-detail', text: r.detail }) : null));
        }
        text = asText(R, D);
        copy.removeAttribute('disabled');
        p.body.dataset.tech = JSON.stringify(R.map((r) => ({ id: r.id, state: r.state, version: r.version }))); // (for the tests)
        return made;
      }, () => seq === p.techSeq); // (opened again meanwhile)
    }
  }
  window.QTECH = { open, glBackend };
})();
