  // ---------------------------------------------------------------- boot
  // The setting "Light or dark" (S.appearance): the phone's setting, or always light or dark. The app
  // colors the system bars to match: it reads the setting at its start and is told when it changes.
  let appearanceTold = S.appearance;
  // ((1.19.0, the owner's request of 12-02 21:14) the themes: the look of the whole calculator (QCalc Pro; "Standard", the look of
  // before, stays free and follows "Light or dark"). A theme has its own colors, light or dark whatever "Light or dark" says
  // (the setting says so); its palette is in style.css (:root[data-skin]). [id, name, its base (the class "dark")]
  const SKINS = () => [['black', tr('t.black-gold.d539e8', 'Black & Gold', 'ブラック＆ゴールド'), 'dark'], ['silver', tr('t.silver.8697f4', 'Silver', 'シルバー'), 'light'],
    ['navy', tr('t.navy.0229e9', 'Navy', 'ネイビー'), 'dark'], ['rose', tr('t.rose-gold.7a4f96', 'Rose gold', 'ローズゴールド'), 'light'], ['retro', tr('t.retro.0bd923', 'Retro', 'レトロ'), 'dark'],
    ['carbon', tr('t.carbon.609756', 'Carbon', 'カーボン'), 'dark']];
  const activeSkin = () => (hasPro() && SKINS().some(([v]) => v === S.skin) ? S.skin : '');
  // a theme in small: a calculator with its display and a few keys, in its colors (style.css .skin-tile[data-skin])
  function skinFace(id) {
    return el('span', { class: 'skin-tile', 'data-skin': id, 'aria-hidden': 'true' },
      el('span', { class: 'st-lcd', text: '= 6.2029' }),
      // (classes of their own, sk-…: "n" is the name of a row of the Pro panel (.pro-feat .n), where the tiles are shown too)
      el('span', { class: 'st-keys' }, ...[['sk-n', '7'], ['sk-n', '8'], ['sk-n', '9'], ['sk-o', '÷'], ['sk-n', '1'], ['sk-n', '2'], ['sk-c', 'AC'], ['sk-e', '=']].map(([c, t]) => el('i', { class: c, text: t }))));
  }
  // ((1.22.0) Settings at one row (the line of the first screen on the natural display): in sight, marked a moment)
  function openSettingAt(key) {
    const p = openSettings();
    const inp = p && p.inputs && p.inputs[key], row = inp && inp.closest('.setting');
    if (!row) return;
    const d = row.closest('details');
    if (d) d.open = true;
    requestAnimationFrame(() => { row.scrollIntoView({ block: 'center' }); row.classList.add('setting-hl'); setTimeout(() => row.classList.remove('setting-hl'), 1800); });
  }
  // Settings at the setting "Theme" (the card of the themes, what is new, the Pro panel)
  function openThemes() {
    const p = openSettings();
    const row = p && p.body && p.body.querySelector('.setting-skin');
    if (row) requestAnimationFrame(() => row.scrollIntoView({ block: 'start' }));
  }
  // ((1.19.0, the owner's request of 12-02 21:33, 1) the card "You can choose a theme", once: when QCalc has become familiar (the
  // third start or later), just after an answer that worked (not while typing: after =; not after an error), not on a day the
  // review sheet was asked for, not with the card of what is new, and not when a theme is already used. A small calculator in
  // Black & Gold, "Take a look" (Settings at Theme) and "Close"; it goes with the next calculation, like the card of what is new
  let skinTip = null;
  function closeSkinTip() { if (skinTip) { skinTip.remove(); skinTip = null; } }
  function maybeSkinTip(hadErr) {
    if (hadErr || skinTip || backupTip || newsCard || activeSkin() || store.get('qalc.skintip', '')) return;
    // (not while typing: a new expression begun in the 0.4 s after = (the line kept let go, something else in the field))
    if (!kept && exprEl.value.trim()) return;
    const r = reviewRec(), today = clock.date().toDateString();
    if ((Number(r.opens) || 0) < 3) return;
    if ((r.asked || []).some((t) => new Date(t).toDateString() === today)) return;
    if ($('#sheet').classList.contains('open')) return;
    store.persist('qalc.skintip', QalcCore.clock.localDay(clock.date())); // (once, also when it is not closed)
    const card = el('div', { class: 'news-card skin-tip', role: 'region', 'aria-label': tr('t.you-can-choose-a-theme.19fcff', 'You can choose a theme', 'テーマを選べます') });
    card.append(el('div', { class: 'skin-tip-row' }, skinFace('black'),
      el('div', { class: 'skin-tip-t' }, el('div', { class: 'news-t' }, el('span', { text: tr('t.you-can-choose-a-theme.19fcff', 'You can choose a theme', 'テーマを選べます') })),
        el('div', { class: 'skin-tip-s', text: tr('t.six-luxury-looks-for-the.1bbc1a', 'Six luxury looks for the whole calculator, such as Black & Gold (QCalc Pro)', 'ブラック＆ゴールドなど、電卓全体の見た目を 6 種類の高級テーマから（QCalc Pro）') }))),
      el('div', { class: 'skin-tip-b' },
        el('button', { class: 'btn primary skin-tip-see', type: 'button', text: tr('t.take-a-look.721a0a', 'Take a look', '見てみる'), onclick: () => { closeSkinTip(); openThemes(); } }),
        el('button', { class: 'btn skin-tip-close', type: 'button', text: tr('t.close.bbfa77', 'Close', '閉じる'), onclick: () => closeSkinTip() })));
    skinTip = card;
    histEl.append(card);
    histEl.scrollTop = Math.max(0, card.offsetTop - histEl.offsetTop - 4);
    pinHistHere();
  }
  let barsTold = null, skinShown = '';
  // the colors of the system bars: those of the theme (the top and the bottom of its background), or '' for the standard look
  // (the app's own colors then, with "Light or dark"); the app keeps them for its next start
  function tellBars(skin) {
    const css = getComputedStyle(document.documentElement);
    const top = skin ? css.getPropertyValue('--sk-status').trim() : '', bottom = skin ? css.getPropertyValue('--sk-nav').trim() : '';
    const key = top + ',' + bottom;
    if (key === barsTold) return;
    barsTold = key;
    try { if (window.QalcNative && QalcNative.setBarColors) QalcNative.setBarColors(top, bottom); } catch (e) { }
  }
  // ((1.19.0) the small letters above the keys: with a theme, and only where the screen is high enough: not with large text
  // (the compact keys of 1.12.0), not on a phone turned sideways, and not below 720 dp high (320 × 640: the history keeps its room))
  function applyKeyHints() {
    const on = S.key_hints !== false && !!activeSkin() && !document.documentElement.classList.contains('big-keys') && window.innerHeight >= 720
      && !(window.matchMedia && window.matchMedia('(orientation: landscape) and (max-height: 599px)').matches);
    document.documentElement.classList.toggle('key-hints', on);
    syncKeyHints(on);
    if (on) fitKeyHints();
  }
  // the letters of a key (from its data-hint), and all of them in or out of the keys
  function addKeyHint(b) {
    if (b.querySelector(':scope > .khint')) return;
    b.append(el('span', { class: 'khint' + (b.dataset.hintLearn ? ' learn' : ''), 'aria-hidden': 'true', text: b.dataset.hint }));
  }
  function syncKeyHints(on) {
    for (const b of document.querySelectorAll('.key[data-hint]')) {
      if (on) addKeyHint(b);
      else { const h = b.querySelector(':scope > .khint'); if (h) h.remove(); }
    }
  }
  // (each small letter within the room of its key and the gap beside it, 4 px apart from the next: smaller (9 px) when it does not fit,
  // and not shown when it still does not (the narrow keys of the row of x , a=b → on a narrow phone in a language with a long word))
  function fitKeyHints() {
    for (const h of document.querySelectorAll('.khint')) {
      h.classList.remove('tight', 'off');
      const k = h.parentElement;
      if (!k || !k.getClientRects().length) continue;
      const row = k.parentElement, gap = row ? parseFloat(getComputedStyle(row).columnGap) || 0 : 0;
      const room = k.getBoundingClientRect().width + gap - 4;
      const r = document.createRange(); r.selectNodeContents(h);
      if (r.getBoundingClientRect().width <= room) continue;
      h.classList.add('tight');
      if (r.getBoundingClientRect().width > room) h.classList.add('off');
    }
  }
  window.addEventListener('resize', debounce(applyKeyHints, 120));
  function applyTheme() {
    let dark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches, tones = null;
    try { if (window.QalcNative) { const i = JSON.parse(QalcNative.appInfo()); dark = !!i.dark; tones = i.wall; } } catch (e) { }
    if (S.appearance === 'dark') dark = true;
    else if (S.appearance === 'light') dark = false;
    const skin = activeSkin();
    if (skin) dark = SKINS().find(([v]) => v === skin)[2] === 'dark';
    if (S.appearance !== appearanceTold) {
      appearanceTold = S.appearance;
      try { if (window.QalcNative && QalcNative.setAppearance) QalcNative.setAppearance(String(S.appearance)); } catch (e) { }
    }
    const root = document.documentElement;
    const was = root.classList.contains('dark');
    root.classList.toggle('dark', dark);
    // the color theme (QCalc Pro); blue is the default of style.css. ((1.19.0) not with a theme, which has its own colors)
    const own = S.theme, theme = !skin && hasPro() && THEMES.some(([v]) => v === own) && own !== 'blue' ? own : '';
    // ((2.6.0, L74) from the wallpaper: its colors come from the phone; where it has none (a backup of another phone), blue)
    const wall = theme === 'wall' ? QalcCore.wall.wallTheme(tones, dark) : null;
    for (const v of ['--accent', '--accent-text', '--accent-soft', '--key-op', '--key-op-text']) if (wall) root.style.setProperty(v, wall[v]); else root.style.removeProperty(v);
    if (theme && (theme !== 'wall' || wall)) root.dataset.theme = theme; else delete root.dataset.theme;
    if (skin) root.dataset.skin = skin; else delete root.dataset.skin;
    if (was !== dark || skin !== skinShown) { skinShown = skin; draw(); draw3d(); } // graphs that are already drawn take the new colors
    root.classList.toggle('pro-locked', !hasPro()); // "PRO" marks on the locked features
    tellBars(skin);
    applyKeyHints();
  }
  // Update the exchange rates in the background when the app starts or is shown again (1.12.1): when they are more than an
  // hour old, at most one try an hour (also after a failed try), and not while roaming abroad or in Data
  // Saver (Bridge.autoRatesAllowed; then no try is counted either). Until 1.12.0 only when they were 7 days
  // old, at most every 6 hours. "Update now" (the settings, the converter) asks nothing of this: the person
  // chose it. The message only when the rates were 7 days old or more, or had never been updated (an update
  // at each start says nothing); the catalogs and the expression in the field are calculated again after
  // every update.
  const RATES_AGE = 3600, RATES_RETRY = 3600, RATES_TELL = 7 * 86400;
  async function autoUpdateRates() {
    if (!S.auto_rates) return;
    const now = clock.now() / 1000;
    if (ratesTime && now - ratesTime < RATES_AGE) return;
    const lastTry = store.get('qalc.rates.try', 0);
    if (now - lastTry < RATES_RETRY) return;
    if (!Bridge.autoRatesAllowed()) return;
    store.persist('qalc.rates.try', now);
    const before = ratesTime;
    const r = await Bridge.updateRates();
    if (r && r.ok) {
      if (r.time) ratesTime = r.time; // await-ok: the time of the rates the engine has now
      invalidateCatalogs();
      if (!before || now - before >= RATES_TELL) toast(tr('t.exchange-rates-updated.75bccd', 'Exchange rates updated', '為替レートを最新に更新しました'), 1800);
      if (exprEl.value.trim()) exprChanged();
      Bridge.ratesCame();
    }
  }
  // Back in the app (1.12.1): the app can stay alive in the background for days and the engine starts only
  // once, so the rates are looked at again whenever the page is shown, with the same conditions (an hour, the
  // tries, autoRatesAllowed). Nothing else of the start is done again.
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && engineReady) autoUpdateRates();
    if (document.visibilityState === 'visible' && S.theme === 'wall') applyTheme(); // (another wallpaper since then)
  });
  // the texts of index.html are in English; in the other languages they are replaced at start
  function localizeStatic() {
    if (LANG === 'en') return;
    const setTr = (sel, attr, id, en, ja) => { const e = $(sel); if (e) e.setAttribute(attr, tr(id, en, ja)); };
    setTr('#btn-menu', 'aria-label', 't.menu.57f5f5', 'Menu', 'メニュー');
    setTr('#btn-hist', 'aria-label', 't.history.90ccd6', 'History', '履歴');
    setTr('#chip-angle', 'title', 't.angle-unit.df6eaf', 'Angle unit', '角度の単位');
    setTr('#chip-approx', 'title', 't.exact-or-approximate.121b69', 'Exact or approximate', '厳密計算・近似');
    setTr('#chip-base', 'title', 't.number-base-of-results.aa7eca', 'Number base of results', '結果の進数');
    setTr('#history', 'aria-label', 't.history.90ccd6', 'History', '計算の履歴');
    setTr('#expr', 'placeholder', 't.enter-an-expression.fdf7c7', 'Enter an expression', '式を入力');
    setTr('#pages', 'aria-label', 't.keys.e5651c', 'Keys', 'キーの種類');
    setTr('#drawer', 'aria-label', 't.menu.57f5f5', 'Menu', 'メニュー');
    setTr('#suggest', 'aria-label', 't.suggestions.861edb', 'Suggestions', '候補');
    setTr('#cform', 'aria-label', 't.form.804463', 'Form', '入力フォーム');
    setTr('#varpop', 'aria-label', 't.letters.6a37a6', 'Letters', '文字');
    setTr('#plotbtn', 'aria-label', 't.graph-of-this-expression.fdffa9', 'Graph of this expression', 'この式のグラフ');
    nextBoxEl.textContent = tr('t.next-box.c1152f', 'Next box ▶', '次の欄 ▶');
  }
  // "Language" in the menu and in the settings (LANG_TITLE): the page is loaded again in the new language
  // 1.12.0: "Same as device" first, with the language it gives now; ✓ on it while no language has
  // been chosen
  async function chooseLanguage() {
    const k = await sheet(LANG_TITLE + '\n' + langAutoNote(), [['auto', (LANG_AUTO ? '✓ ' : '') + langAutoLabel()]].concat(
      LANG_NAMES.map(([l, name]) => [l, (!LANG_AUTO && l === LANG ? '✓ ' : '') + name])));
    if (k) setLanguage(k);
  }
  // "Same as device / 端末の設定に合わせる (now 日本語)": in the language of the page and in English
  function langAutoLabel() {
    const name = (LANG_NAMES.find((x) => x[0] === deviceLang()) || LANG_NAMES[0])[1];
    const now = trf('t.now.e2a4ff', '(now {0})', '（今は {0}）', name);
    return (LANG === 'en' ? 'Same as device' : tr('t.same-as-device.13cf93', 'Same as device', '端末の設定に合わせる') + ' / Same as device') + (now[0] === '（' ? '' : ' ') + now;
  }
  function langAutoNote() { return tr('t.when-qcalc-does-not-have-the.99a33d', 'If QCalc does not support the language of your device, it is shown in English', '端末の言語に QCalc が対応していないときは、英語で表示します'); }
  function setLanguage(lang) {
    if (lang === 'auto') {
      // no language of one's own: qalc.lang and qalc.langsys go, and on Android 13 and later the
      // language set for QCalc in the system settings goes back to the system default
      let now = deviceLang();
      try { if (window.QalcNative && window.QalcNative.setLangAuto) { const l = window.QalcNative.setLangAuto(); if (LANGS.indexOf(l) >= 0) now = l; } } catch (e) { }
      store.del('qalc.lang');
      store.del('qalc.langsys');
      S.lang = 'auto';
      saveSettings();
      if (LANG_AUTO && now === LANG) return;
      window.qalcPause(); // the history and the expression being typed
      QC.give.notes();
      location.reload();
      return;
    }
    if (LANGS.indexOf(lang) < 0) return;
    store.persist('qalc.lang', lang); // the user's own choice (see LANG)
    // on Android 13 and later it becomes the language set for QCalc in the system settings too (1.11.0)
    try { if (window.QalcNative && window.QalcNative.setLang) window.QalcNative.setLang(lang); } catch (e) { }
    S.lang = lang;
    saveSettings();
    if (lang === LANG && !LANG_AUTO) return; // (from "Same as device" to the same language: loaded again, now kept)
    window.qalcPause(); // the history and the expression being typed
    QC.give.notes();
    location.reload();
  }
  // The app's language changed outside the page (in the system settings, for the device or for
  // QCalc; MainActivity.onConfigurationChanged, 1.11.0): the page is loaded again in it, keeping the
  // history and the expression being typed, as when the language is chosen in the app.
  // ((2.0.0, the review of 12-07 14:38, 2) the phone's dark theme changed (MainActivity.onConfigurationChanged; the page is no longer loaded
  // again for it)
  window.qalcTheme = () => applyTheme();
  mlSetup(); // ((2.1.0, feature/mathlive) the textbook input, when it is on
  // ((2.1.0, feature/math-display) the words a screen reader gets for a formula in the engine's form, in the page's language (for the tests)
  window.qalcMathWords = (text) => (window.QMath && QMath.speak ? QMath.speak(text, mathWords()) : null);
  // ((2.1.0, feature/mathlive) for the tests: the textbook input given LaTeX ({ latex }), as a key or the keyboard would make it, or the
  // field's text ({ text }), drawn in the math-field as an answer put in or ans would be (mlFromField) and read back from it: what the
  // field then holds, the math-field's LaTeX, and why it has no expression (bad)
  window.qalcTextbookSet = (o) => {
    if (!ML.el) return null;
    if (o.text !== undefined) { exprEl.value = o.text; ML.last = null; mlFromField(); if (ML.bad) return { field: '', bad: ML.bad, kept: '' }; o = { latex: ML.el.getValue('latex') }; }
    QC.textbook.set(ML.el, o.latex);
    mlChanged();
    return { field: exprEl.value, bad: ML.bad, kept: ML.el.getValue('latex') };
  };
  window.qalcLanguage = function (lang) {
    if (LANGS.indexOf(lang) < 0 || lang === LANG) return;
    window.qalcPause();
    QC.give.notes();
    location.reload();
  };
  // ((2.3.2, item 46) the graphs, the 3D view, the shapes, the statistics and the tools, more than half of the page, are read after the first screen is there (app-2.js). In the app
  // core/tools/split-start.mjs writes the line LATER; null: all of the page is in this script, as in app.js, which the tests read)
  /** @type {null | { ready: () => Promise<void>, there: Promise<void>, words: Promise<boolean>, done: boolean }} */
  const LATER = null;
  function laterScript(file, names) {
    let p = null, tell = () => { };
    const L = { done: false, ready: () => p || (p = read()), there: new Promise((ok) => { tell = () => ok(undefined); }), words: null }; // (ready: read now; there: when it has been read; words: the readers of words have been)
    const script = (f, run, left) => new Promise((ok) => {
      const s = /** @type {HTMLScriptElement} */ (document.querySelector('script[src="' + f + '"]') || document.createElement('script')); // (qalc-tex.js to qalc-offers.js: in index.html already, on their way)
      s.onload = () => { run(); ok(true); };
      s.onerror = () => { s.remove(); if (left > 1) setTimeout(() => ok(script(f, run, left - 1)), 300); else { try { console.error('start: ' + f + ' could not be read'); } catch (e) { } ok(false); } };
      if (!s.isConnected) { s.src = f; document.head.append(s); }
    });
    // (the readers of words, 15% de 200, 5 pulgadas a cm, beside it: without them the rest works, and a word is said to be unknown)
    const wordsRead = () => { useWords(); Bridge.fresh.defsChanged(); QC.offers.update(); };
    // (one after the other: each needs those before it; one may have come meanwhile. All there already: useWords was called before start())
    const FILES = /** @type {[string, () => unknown][]} */ ([['qalc-tex.js', () => QalcCore.evidence], ['qalc-voice.js', () => QalcCore.spoken], ['qalc-words.js', () => QalcCore.localwords], ['qalc-phrases.js', () => QalcCore.phrases], ['qalc-offers.js', () => QalcCore.offers]]);
    L.words = QalcCore.offers ? Promise.resolve(true) : FILES.reduce((p, [f, there]) => p.then((ok) => (!ok ? false : there() ? true : script(f, () => { }, 3))), Promise.resolve(true)).then((ok) => { if (ok) wordsRead(); return ok; });
    QC.give.words = () => L.words;
    const read = async () => { // await-ok(2): one at a time: p is kept until it has ended
      const there = await script(file, () => { const f = window.QCALC_LATER; window.QCALC_LATER = null; f(names()); }, 3);
      await L.words;
      if (!there) { p = null; return; } // (asked again by the next one who needs it; = and the first screen go on without it)
      L.done = there; QC.start.mark('all'); tell();
    };
    return L;
  }
  // ((2.3.2, item 47) until it is there the keys, the pages of keys, the chips, the menu, the history and its lines work: they need nothing of it (tests/ui/test-early232.js looks). A tap on anything else, in a panel or a
  // sheet, waits for it in the turn (QC.turn), and what is pressed after it comes after it. = waits by itself: commit)
  function holdTaps() {
    const EVENTS = ['pointerdown', 'pointerup', 'touchstart', 'mousedown'], FREE = '.key, #pages, #expr, .chips, #btn-menu, #btn-hist, #scrim, .h-expr, .h-res';
    const free = (t) => !t.closest || !!t.closest(FREE);
    const down = (e) => { if (!free(e.target)) e.stopImmediatePropagation(); };
    const click = (e) => {
      const t = e.target; if (free(t)) return;
      e.stopImmediatePropagation(); e.preventDefault();
      QC.turn.hold(LATER.ready());
      QC.turn.wait(() => { QC.give.lifted(); if (t.isConnected) t.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })); }, (t.closest('button') || t).textContent.trim().slice(0, 16), true);
    };
    for (const k of EVENTS) window.addEventListener(k, down, true);
    window.addEventListener('click', click, true);
    LATER.there.then(() => {
      for (const k of EVENTS) window.removeEventListener(k, down, true);
      window.removeEventListener('click', click, true);
      if (!QC.turn.busy() && !kept && engineReady && exprEl.value.trim()) exprChanged(); // (what was typed meanwhile is worked out once more, with all of the page)
    });
  }
  // ((2.3.2, item 46) KaTeX, 640 KB, is read after the first screen is there: until then a formula stands as text (QMath.render says no), and those that did are drawn then)
  function readKatex() {
    if (window.katex || !window.QMath || document.querySelector('script[src="katex/katex.min.js"]')) return;
    const s = document.createElement('script');
    s.src = 'katex/katex.min.js';
    let finger = null; // (what waits for the finger on the screen to be lifted, true while nothing does)
    const down = () => { finger = true; }, up = () => { const f = finger; finger = null; if (typeof f === 'function') setTimeout(f, 30); };
    window.addEventListener('pointerdown', down, true); for (const k of ['pointerup', 'pointercancel']) window.addEventListener(k, up, true);
    const again = () => {
      if (!QMath.missed()) return;
      if (finger) { finger = again; return; } // (a line drawn again under the finger would not feel it lifted)
      const end = histEl.scrollHeight - histEl.scrollTop - histEl.clientHeight; // (one who has scrolled up meanwhile stays there)
      if (history.length) { renderHistory(end < 24); if (end >= 24) histEl.scrollTop = histEl.scrollHeight - histEl.clientHeight - end; }
      if (kept) QC.give.kept(); else if (exprEl.value.trim() && !QC.turn.busy()) exprChanged();
      window.removeEventListener('pointerdown', down, true); for (const k of ['pointerup', 'pointercancel']) window.removeEventListener(k, up, true);
    };
    s.onload = again;
    s.onerror = () => { s.remove(); try { console.error('start: KaTeX could not be read'); } catch (e) { } };
    document.head.append(el('link', { rel: 'stylesheet', href: 'katex/katex.min.css' }), s);
  }
  // (what the first screen and an expression do without)
  // ((2.3.1, LG-1) the language of the phone was changed while QCalc was not running: what it keeps as typed has the words of the language it was last open in. They are read once with the words of
  // that one, and written as signs (QC.give.notes); in the app the same is done when the language is chosen, before the page is loaded again)
  /** @param {Promise<boolean>} words */
  async function wordsMoved(words) {
    const was = store.get('qalc.wordslang', ''), now = () => { if (was !== LANG) store.persist('qalc.wordslang', LANG); };
    if (!was || was === LANG || !Object.prototype.hasOwnProperty.call(WORDS_FILE, was)) { now(); return; }
    if (!await words) return; // (the readers could not be loaded: at the next start)
    const ok = await new Promise((done) => { const s = document.createElement('script'); s.onload = () => done(true); s.onerror = () => done(false); s.src = WORDS_FILE[was]; document.head.append(s); });
    if (ok) { QC.give.notes(was); now(); }
  }
  function afterStart() { readKatex(); (LATER ? LATER.ready() : Promise.resolve()).then(() => QC.now.back()).catch((e) => { try { console.error('back', e); } catch (e2) { } }); }
  async function boot() {
    // ((2.0.0, 0-A-1, the review of 12-06) each step of the start on its own: an error in one (the history drawn, the card of what is new)
    // is noted in the console and the others go on; the engine is always started (until then an error in drawing the history stopped
    // the start before startEngine, and "Starting the calculation engine…" stayed at every start)
    const step = (name, f) => { try { f(); } catch (e) { try { console.error('start: ' + name, e); } catch (e2) { } } };
    QC.start.building = true;
    step('now', () => QC.now.begin());
    step('texts', localizeStatic);
    step('theme', applyTheme);
    step('text size', applyTextSize);
    step('menu', buildDrawer);
    step('keys', buildKeypad);
    step('rpn', rpnPaint); // ((1.22.0, 7) the stack of RPN, when it is on)
    step('chips', updateChips);
    step('clip', () => window.qalcClip());
    QC.start.building = false; // (all is there but the history: measured from here on)
    step('history', () => renderHistory(true));
    step('bar', fitBar);
    step('draft', () => {
      const draft = store.kept('qalc.draft', '');
      if (draft && typeof draft === 'string' && !exprEl.value) {
        exprEl.value = draft;
        const at = store.kept('qalc.draftat', draft.length), n = Number.isSafeInteger(at) && at >= 0 && at < draft.length ? at : draft.length; // (IP-4: where it was: at the end, 8 typed on went to another place than was looked at)
        const to = store.kept('qalc.draftto', n); // ((2.5.0, ChatGPT's review of 12-30, R11) what was selected is selected: the last number, and 9 typed on it, came back as 9 before it)
        exprEl.setSelectionRange(n, Number.isSafeInteger(to) && to > n && to <= draft.length ? to : n);
          QC.steps.begin();
      }
    });
    step('field', () => { autosize(); focusExpr(); });
    step('edit', () => QC.now.edit());
    startEngine().catch((e) => { try { console.error('start: engine', e); } catch (e2) { } });
    step('mark', () => QC.start.mark('ui'));
    setTimeout(afterStart, 2000); // (however long the engine takes)
    step('news', showNews);
    step('quick', syncQuick);
    // the test page: ?open=tools (or calc, convert) as the app does for the widget
    try { const o = new URLSearchParams(location.search).get('open'); if (!window.QalcNative && /^(calc|tools|convert)$/.test(o || '')) setTimeout(() => window.qalcOpen(o), 0); } catch (e) { }
  }
  // ((2.3.2, item 47) = , M+ … pressed before the engine is there wait for it with the turn (QC.start.rest): until then = took the field as it was when the engine came, with all that had been typed after it: 2 + 3 = × 4 was 14)
  let engineTry = null;
  const startEngine = () => { const t = engineTry = tryEngine().finally(() => { if (engineTry === t) engineTry = null; }); return t; }; // await-ok: let go only by the try that set it
  QC.start.rest = () => engineTry && engineTry.catch(() => { }); // (not for app-2.js: an expression needs nothing of it, and what does asks for it by itself)
  async function tryEngine() { // await-ok(2): runs once, at the start of the page, before anything else writes the preview
    previewEl.textContent = tr('t.starting-the-calculation.66a302', 'Starting the calculation engine…', '計算エンジンを準備中…');
    const asked = QC.start.engine || Bridge.send('init');
    QC.start.engine = null; // (tapped to try again: asked anew)
    const r = await asked;
    wordsMoved(LATER ? LATER.words : Promise.resolve(true));
    if (LATER) await LATER.words; // (an expression needs nothing of app-2.js: core/tools/split-start.mjs FIRST, tests/ui/test-startsplit232.js)
    setTimeout(afterStart, 0);
    previewEl.textContent = '';
    engineError = r.ok ? '' : String(localMessage(r.error) || r.error || ''); QC.give.failed = !!engineError; // ((2.1.0) for the list "Technologies in use")
    if (!r.ok) {
      commitWaiting = false;
      msgEl.textContent = (localMessage(r.error) || tr('t.could-not-start-the.05fbc7', 'Could not start the calculation engine', '計算エンジンを起動できませんでした')) + tr('t.tap-here-to-try-again.aa8d8b', ' (tap here to try again)', '（ここをタップすると、もう一度試します）');
      msgEl.className = 'msg error';
      msgEl.onclick = () => { msgEl.onclick = null; msgEl.textContent = ''; msgEl.className = 'msg'; startEngine(); };
      return;
    }
    engineReady = true;
    // ((2.0.0, 0-A-1) what follows the engine's start goes on whatever one step throws: the engine ready, its version in the menu, and
    // "=" pressed while it was starting worked out)
    const step = (name, f) => { try { f(); } catch (e) { try { console.error('engine start: ' + name, e); } catch (e2) { } } };
    step('definitions', refreshDefined);
    step('ans', () => {
      // ((2.1.0, fix/ans-tool-lines, B-10 A02) the page gives the line that is ans (not a line of a tool after it, as until then)
      // ((D-226) or its answer is an amount in another money than the region's: the app gives $160 back without its money's name, and it is ¥25101.07 then)
      const at = ansNowIndex(), k = r.ans_defined === false || ansFromPage || (at >= 0 && ((c) => c && (c !== QC.give.mine() || (history[at].msgs || []).some((m) => m.type === 'near')))(QalcCore.answer.onlyMoney(lastForm(String(history[at].result))))) ? at : -1;
      if (k >= 0) {
        setAnsNos([history[k].n].concat(ansNos.slice(1)));
        const a = ansBack(history[k]); // ((2.1.0, fix/ans-restore) now, later or not at all: see ansBack)
        if (a) Bridge.send('set_ans', a);
        // ((2.1.0, fix/ans-after-restore, B-10 H04) its answer cannot be given (not now, nor later): the engine's ans of before taken away
        else if (ansFromPage && !ansLater) Bridge.send('set_ans', ANS_NONE);
      } else if (ansFromPage) Bridge.send('set_ans', ANS_NONE); // ((H04) no line that is ans: an empty history, only lines of tools
    });
    if (r.defs_error) step('defs toast', () => toast(tr('t.the-saved-user-definitions.1a6b96', 'The saved definitions could not be read, so their file was set aside', '保存されていたユーザー定義のファイルが読めなかったため、別の場所に移しました'), 5000));
    engineName = r.engine || '';
    ratesTime = r.rates_time || 0;
    step('rates', autoUpdateRates);
    const sub = $('#drawer-sub');
    if (sub) sub.textContent = tr('t.calculation-engine.0d3838', 'Calculation engine ', '計算エンジン ') + engineName;
    step('mark', () => QC.start.mark('engine'));
    if (commitWaiting) { commitWaiting = false; step('commit', () => { const p = commit(); if (p && p.catch) p.catch((e) => console.error('engine start: commit', e)); }); } // "=" pressed while the engine was starting
    else if (exprEl.value.trim() && !QC.turn.busy()) step('preview', exprChanged);
    if (CF.id) step('form', formChanged);
    // the lists of names for the suggestions, once the first calculations are out of the way
    setTimeout(() => { if (!sugData) loadSugData(); }, 2500);
  }
  function bootInTwo() {
    // (a place asked for by the widget, a shortcut or the tile waits; the screen Convert is made of the parts that are read later: they come first then)
    const open = window.qalcOpen;
    window.qalcOpen = (what) => { if (LATER.done || what === 'calc') open(what); else LATER.there.then(() => open(what)); }; // (calc: the first screen, nothing of it waits)
    holdTaps();
    if (store.get('qalc.keymode', '') === 'conv') LATER.ready().then(boot); else boot();
  }
  if (LATER) bootInTwo(); else
  boot();
  });
  // 1.12.0: only the file of the texts of the language in use is loaded (each is about 90 KB of
  // script that the phone had to read at every start). Without it (it could not be loaded) the
  // page is in English, as tr() gives the English text for a text it does not find.
  const I18N_FILE = { es: 'i18n-es.js', de: 'i18n-de.js', fr: 'i18n-fr.js', ko: 'i18n-ko.js', 'zh-TW': 'i18n-zh-TW.js', it: 'i18n-it.js', 'pt-BR': 'i18n-pt-BR.js', id: 'i18n-id.js' };
  const WORDS_FILE = { es: 'words-es.js', 'pt-BR': 'words-pt-BR.js', fr: 'words-fr.js', de: 'words-de.js', it: 'words-it.js', id: 'words-id.js', ko: 'words-ko.js', 'zh-TW': 'words-zh-TW.js', ja: 'words-ja.js' };
  // (2.3.1, D-195: and its words for calculating, 15% de 200, words-es.js)
  const has = (o) => Object.prototype.hasOwnProperty.call(o, LANG), files = [];
  if (has(I18N_FILE) && !(window.QCALC_I18N && window.QCALC_I18N[LANG])) files.push(I18N_FILE[LANG]);
  if (has(WORDS_FILE) && !(window.QCALC_WORDS && window.QCALC_WORDS[LANG])) files.push(WORDS_FILE[LANG]);
  // (the readers of the words are in a script that is read after the first screen, qalc-words.js: until then only that 2 Billion of a German page is asked)
  function useWords() { const w = (window.QCALC_WORDS || {})[LANG]; if (QalcCore.localwords) QalcCore.localwords.useWords(w); else QalcCore.spellings.longScale(!!w && w.long === true); }
  let left = files.length;
  const go = () => { if (--left > 0) return; useWords(); start(); };
  // ((2.3.2, item 46) index.html has begun to read those of the last start, while this script was still being read)
  for (const f of files) {
    const early = /** @type {HTMLScriptElement | null} */ (document.querySelector('script[data-early="' + f + '"]')), s = early || document.createElement('script');
    s.onload = go;
    s.onerror = go;
    if (!early) { s.src = f; document.head.append(s); }
  }
  { const need = [I18N_FILE, WORDS_FILE].filter(has).map((o) => o[LANG]).join(); try { if ((localStorage.getItem('qstart.files') || '') !== need) localStorage.setItem('qstart.files', need); } catch (e) { } } // storage-ok: a hint for index.html, no saved state
  if (!files.length) go();
})();
