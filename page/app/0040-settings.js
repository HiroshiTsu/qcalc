  // ----------------------------------------------------------- settings
  const DEFAULTS = {
    angle: 'rad', approx: 'auto', fraction: 'auto', precision: 15, max_decimals: -1, time_limit: 20, math_view: true,
    base: 10, notation: 'auto', units: 'optimal', mixed_units: true, complex: 'rect',
    grouping: true, structuring: 'simplify', preview: true, keep_eq: true, fold_scroll: true, key_back: true, show_units: true, haptics: true, auto_ans: true, auto_rates: true,
    text_size: 'normal', lang: 'en', theme: 'blue', skin: 'standard', appearance: 'system', numfmt: 'auto', memkeys: false, prog_keys: false, rpn: false, next_steps: true, arg_hints: true,
    wrap: 'edge', wrap_chars: 80, // (1.16.3, F1)
    // ((1.20.0) the natural display: fractions, roots and powers typed in boxes; (1.22.0) on by default (the setting after "Reset
    // everything…"); a phone with settings from before keeps them (natural122 below))
    natural: true,
    textbook: false, // ((2.1.0, feature/mathlive) the textbook input (MathLive), off at first
    share_mark: true, // ((1.22.0, 4) the small "QCalc" in the corner of the pictures that are shared or saved)
    // ((2.1.0, feature/ar-filament, D-026) the AR screen: the camera's picture drawn with Filament (off: OpenGL ES 2.0 as up to 2.0.1),
    // and the frames per second in its corner (for the check of the release, D-017)
    ar_filament: true, ar_fps: false,
    // ((2.1.0, feature/filament-viewer, D-026, D-027) the realistic view of a model of the 3D view: Vulkan when the phone has it (off: OpenGL
    // ES), and its frames per second in its corner and under the 3D view after it is closed (for the check of the release, D-017)
    real_vulkan: true, real_fps: false,
    it_sym: JA ? 'exam' : 'math' // ((2.0.0) the signs of logic and sets in the tools of IT: X・Y, X＋Y, X̄ (the IT exams of Japan) or ∧ ∨ ¬ ᶜ
  };
  // size of the text in the history, the input field and the preview (setting "Text size")
  // (1.16.2, Z2) two sizes: the history (text_size_h, --hfs) and the input field with the result (text_size, --fs, also the
  // forms and the tools as before); "small" added, and "custom" for a size set with two fingers (text_custom_h, text_custom)
  const TEXT_SCALE = { small: 0.88, normal: 1, large: 1.18, xlarge: 1.38 };
  // The phone's font size (1.12.0; Settings → Display → Font size, up to 200 %). The WebView itself
  // keeps 100 % (MainActivity: setTextZoom), so that the keys keep their size; the page makes the
  // history, the input field and the result larger by the phone's size up to 1.5 times (with "Text
  // size" on top, up to 1.8 times), and the panels up to 1.15 times, so that nothing gets wider than
  // the screen.
  const SYS_FONT = (() => {
    let f = 1;
    try {
      if (window.QalcNative) f = Number(JSON.parse(QalcNative.appInfo()).fontScale) || 1;
      else f = Number(localStorage.getItem('qalc.dev.fontscale')) || 1; // (a desktop browser: for testing)
    } catch (e) { f = 1; }
    return Math.max(1, Math.min(2, f));
  })();
  // the size chosen (a factor of the normal size): 80 % at least, and with the phone's text size not over 1.8 times
  const TEXT_MIN = 0.8, textMax = () => 1.8 / Math.min(1.5, SYS_FONT);
  const clampText = (f) => Math.max(TEXT_MIN, Math.min(textMax(), f));
  function textFactor(size, custom) { return size === 'custom' ? clampText(Number(custom) || 1) : (own(TEXT_SCALE, size) || 1); }
  function textScale() { return Math.min(1.8, textFactor(S.text_size, S.text_custom) * Math.min(1.5, SYS_FONT)); }
  function histScale() { return Math.min(1.8, textFactor(S.text_size_h, S.text_custom_h) * Math.min(1.5, SYS_FONT)); }
  // (1.16.3, F1, the owner's wishes of 11-25 05:36 and 05:54) Wrapping (setting "Wrap"): at the right edge (the default; the
  // math notation too, at its outermost + − × ÷ = and commas, not inside a fraction, a root or brackets), after a number of
  // characters (as many digits wide: at least the width of the screen, a longer line scrolls sideways, and keeps its number
  // of characters when the text is made larger), or never (everything scrolls sideways, as S2 and S3). In the history (the
  // expressions and the answers), the input field, the result under it, the box of a line being edited and "View whole". A
  // matrix is not broken: it gets smaller, then scrolls sideways, as before. html[data-wrap] and --wrapch for style.css
  const WRAP_MIN = 20, WRAP_MAX = 500, WRAP_DEF = 80;
  const wrapMode = () => (S.wrap === 'chars' || S.wrap === 'none' ? S.wrap : 'edge');
  const wrapChars = () => { const n = Math.round(Number(S.wrap_chars)); return Number.isFinite(n) && n > 0 ? Math.max(WRAP_MIN, Math.min(WRAP_MAX, n)) : WRAP_DEF; };
  function applyWrap() {
    const root = document.documentElement;
    root.dataset.wrap = wrapMode();
    root.style.setProperty('--wrapch', String(wrapChars()));
  }
  // ((1.17.0, found in 1.16.5) the lines of answers made to fit again when the size of the text or the wrapping changes (Settings,
  // two fingers): an answer that fitted on one line at 100 % stuck out past the right edge at 180 % (266 px) until the app was
  // opened again. A moment after the last change, and with two fingers when they lift (refitLines))
  let fitScales = '', refitT = 0;
  // ((2.3.2, item 46) while the first screen is put together nothing is measured: each measure made the browser lay the page out once more (7 times). Once at the end: boot, 0580)
  function applyTextSize() {
    document.documentElement.dataset.textSize = own(TEXT_SCALE, S.text_size) ? S.text_size : 'normal';
    document.documentElement.style.setProperty('--fs', String(textScale()));
    document.documentElement.style.setProperty('--hfs', String(histScale()));
    applyWrap(); // (1.16.3, F1)
    if (typeof placeNumbers === 'function') placeNumbers();
    document.documentElement.style.setProperty('--pfs', String(Math.min(1.15, SYS_FONT)));
    if (!QC.start.on) autosize();
    if (typeof applyCompactKeys === 'function') applyCompactKeys();
    const sc = [histScale(), textScale(), wrapMode(), wrapChars()].join('/');
    if (sc !== fitScales) {
      const first = !fitScales;
      fitScales = sc;
      if (!first) { clearTimeout(refitT); refitT = setTimeout(refitLines, 250); }
    }
  }
  function refitLines() {
    if (pinch) { refitT = setTimeout(refitLines, 250); return; } // (two fingers still on the screen)
    fitMatrices(histEl);
    if (previewEl.textContent) fitMatrices(previewEl);
  }
  // (1.16.2, Z3) a size of the history ('h') or of the input field ('e') as a factor, from the slider of the settings or two
  // fingers: one of the four sizes when it is one of them, otherwise "custom" (to 1 %)
  function setTextFactor(w, f) {
    const key = w === 'h' ? 'text_size_h' : 'text_size', ck = w === 'h' ? 'text_custom_h' : 'text_custom';
    f = clampText(Math.round(f * 100) / 100);
    const preset = Object.keys(TEXT_SCALE).find((k) => Math.abs(TEXT_SCALE[k] - f) < 0.001);
    S[key] = preset || 'custom';
    if (!preset) S[ck] = f;
    return f;
  }
  // ((2.2.1, G2 of handoff/growth-1221, D-088: the owner's choice of 12-21) degrees from the start for those who install QCalc now, as on
  // the calculators of school (in radians sin(30) was ≈ −0.988 at the first try); settings saved before stay as they were. Decided once,
  // at the first start (qalc.angle221), as the natural display below. In the tests a new page stays in radians (the other tests work in
  // radians) unless it is opened with ?newuser=1, which stands for the app's first start (tests/ui/test-growth221.js). Given to the
  // settings as they are made, before what is saved (which wins)
  const angle221 = (() => {
    let deg = store.get('qalc.angle221', null);
    if (deg === null) {
      const fresh = store.get('qalc.settings', null) === null && store.get('qalc.history', null) === null;
      deg = fresh && (!!window.QalcNative || (!!window.QalcDev && /[?&]newuser=1(?:&|$)/.test(location.search)));
      store.persist('qalc.angle221', deg);
    }
    return deg === true ? { angle: 'deg' } : {};
  })();
  // ((2.2.1, M4-2, the owner's decision of 12-22) it is the default of this phone, so "Reset all settings" (0520) goes back to it too: until
  // then a phone that had started in degrees was in radians after a reset
  Object.assign(DEFAULTS, angle221);
  let S = Object.assign({}, DEFAULTS, store.get('qalc.settings', {}));
  // ((2.3.1, D-196) the choice of Simple, Scientific and Conversion on the first screen: for those who install QCalc now, until something is worked out (historyChanged).
  // Decided once, at the first start (qalc.first231)
  if (store.get('qalc.first231', null) === null) store.persist('qalc.first231', store.get('qalc.settings', null) === null && store.get('qalc.history', null) === null);
  // ((2.3.2, feature/first-232) the help of the first ten calculations (0086, isNew): the errands of the first screen, Tools after an answer, "Leave box"
  if (store.get('qalc.first232', null) === null) store.persist('qalc.first232', store.get('qalc.first231', false) === true);
  // ((1.22.0, the owner's choice of 12-05, 1) the natural display on from the start for those who install QCalc now; settings saved
  // before stay as they were (off, unless it was turned on), as on a phone with a history and no settings saved. Decided once, at the
  // first start of 1.22 or later (qalc.natural122: true for a new user), so that a new user's history does not turn it off later)
  {
    const saved = store.get('qalc.settings', null);
    let nat = store.get('qalc.natural122', null);
    if (nat === null) { nat = saved === null && store.get('qalc.history', null) === null; store.persist('qalc.natural122', nat); }
    S.natural = saved ? own(saved, 'natural') === true : !!nat;
  }
  S.lang = LANG_AUTO ? 'auto' : LANG; // the language in use (qalc.lang, or 'auto'), whatever qalc.settings says
  // (1.16.2, Z2) the size of the history apart: until then one size for both, which the history keeps
  if (!own(S, 'text_size_h')) S.text_size_h = S.text_size;
  if (!own(S, 'text_custom')) S.text_custom = 1;
  if (!own(S, 'text_custom_h')) S.text_custom_h = S.text_custom;
  // (1.15.0) the new defaults, 15 significant digits and digit groups, once, also on a phone whose saved settings still
  // have the old ones (up to 1.14 every setting was saved whenever one changed, so a value as it was cannot be told
  // from one chosen): each on its own, 10 digits → 15 and no groups → groups (the owner's choice B of 11-23). What the
  // user sets afterwards stays (qalc.defaults115). The card of what is new says that the precision can be set back
  if (!store.get('qalc.defaults115', false)) {
    const saved = store.get('qalc.settings', null);
    if (saved && (Number(saved.precision) === 10 || saved.grouping === false)) { // num-ok: count
      if (Number(saved.precision) === 10) S.precision = DEFAULTS.precision; // num-ok: count
      if (saved.grouping === false) S.grouping = DEFAULTS.grouping;
      store.persist('qalc.settings', S);
    }
    store.persist('qalc.defaults115', true);
  }
  // (1.15.0) the settings the user has changed (qalc.touched): a later change of a default can leave those alone
  // ((2.2.0, QRF-38) read as a list of names of settings (QalcCore.settings.touchedNames); anything else cleared, the other settings kept:
  // {} there (a backup or a storage broken) stopped every start at new Set({}), before the start's own catches)
  const touched = new Set(((t) => { const ok = QalcCore.settings.touchedNames(t, Object.keys(DEFAULTS)); if (ok === null || ok.length !== t.length) { if (ok && ok.length) store.persist('qalc.touched', ok); else store.del('qalc.touched'); } return ok || []; })(store.get('qalc.touched', []))); // cache-ok: state (the settings the user changed)
  let lastSaved = Object.assign({}, S);

