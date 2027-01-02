  // ------------------------------------------------------------ helpers
  // ((R5, 2.2.0) the time, read only through a clock (QalcCore.clock, core/src/clock.ts): a test gives the page a clock of its own
  const clock = QalcCore.clock.system();
  const $ = (sel, root) => (root || document).querySelector(sel);
  function el(tag, attrs, ...children) {
    const e = document.createElement(tag);
    if (attrs) {
      for (const k of Object.keys(attrs)) {
        const v = attrs[k];
        if (v === undefined || v === null || v === false) continue;
        if (k === 'class') e.className = v;
        else if (k === 'text') e.textContent = v;
        else if (k === 'html') e.innerHTML = v;
        else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
        else e.setAttribute(k, v === true ? '' : v);
      }
    }
    for (const c of children) if (c !== null && c !== undefined) e.append(c);
    return e;
  }
  // Saved page state. In the app it is written to files at once (QalcNative.saveState), because
  // WebView writes localStorage to disk only after a delay; localStorage is kept as well (older
  // versions used only localStorage, and a desktop browser has nothing else).
  const nativeState = window.QalcNative && window.QalcNative.loadState ? window.QalcNative : null;
  const stateName = (k) => k.toLowerCase().replace(/[^a-z0-9._-]/g, '_');
  // ((1.18.0, Reset everything) true once the stored state was reset or brought back and the page starts again: nothing more is written)
  let storeFrozen = false;
  // ((2.0.1, fix/state-generation, P1 of the review of 12-12) the generation of a saved value. The two copies of a key (the file of
  // StateStore and localStorage) are written one after the other, and the file is written later on another thread: when only its
  // write failed (the storage full), the next start read the older file before the newer localStorage, and what was saved since
  // seemed lost. Now each copy carries the generation of its value, a number that grows by one with each save of that key (not a
  // time: the clock can go back): "\u0001g<generation>\u0001" then the JSON. A deletion is such a mark with nothing after it, so
  // that a copy that could not be deleted does not come back. The newer valid copy is read; a text without the mark (saved before
  // 2.0.1) is generation 0. Both copies failed (localStorage at once, the file as the event "statefail" from StateStore): the user is
  // told that it was not saved (store.onUnsaved).
  const GEN_MARK = '\u0001g', STATE_MAX = 4 * 1024 * 1024;
  const genText = (g, json) => GEN_MARK + g + '\u0001' + (json || '');
  // a saved text read: null (none), { g, del } (deleted), { g, at } (the JSON from at), or { g: -1 } when it cannot be read
  function genRead(t) {
    if (t === null || t === undefined) return null;
    if (typeof t !== 'string') return { g: -1, bad: true };
    if (t.charCodeAt(0) !== 1) return { g: 0, at: 0 };
    const e = t.indexOf('\u0001', 2);
    const g = e > 2 && e < 20 && t.charCodeAt(1) === 103 ? Number(t.slice(2, e)) : NaN;
    if (!Number.isSafeInteger(g) || g < 0) return { g: -1, bad: true };
    return e === t.length - 1 ? { g, del: true } : { g, at: e + 1 };
  }
  // the newest generation seen for each key (both copies; also of a copy that could not be read), so that a save is always newer
  const genSeen = new Map(), genPending = new Map(), genNames = new Map(); // cache-ok: store (the generations of its keys)
  const seeGen = (k, g) => { if (!genSeen.has(k) || g > genSeen.get(k)) genSeen.set(k, Math.max(0, g)); };
  function copies(k) {
    let n = null, l = null;
    if (nativeState) { try { n = nativeState.loadState(stateName(k)); } catch (e) { n = undefined; } }
    try { l = localStorage.getItem(k); } catch (e) { l = undefined; }
    return [n, l];
  }
  // the generations of a key not read yet (before its first save or deletion): only the marks, no JSON
  function learnGen(k) {
    if (genSeen.has(k)) return;
    for (const t of copies(k)) { const r = genRead(t); if (r) seeGen(k, r.g); }
    seeGen(k, 0);
  }
  let unsavedAt = 0, unsavedQuiet = 0;
  function unsaved() {
    const now = clock.now();
    if (unsavedQuiet || now - unsavedAt < 30000) return;
    unsavedAt = now;
    try { if (store.onUnsaved) store.onUnsaved(); } catch (e) { }
  }
  // both copies written with the generation g: line is the value or the deletion with its mark
  function genWrite(k, g, line) {
    let fileQueued = false, localOk = false;
    if (nativeState) { try { nativeState.saveState(stateName(k), line); fileQueued = true; } catch (e) { } }
    try { localStorage.setItem(k, line); localOk = true; } catch (e) { } // storage-ok: the store itself
    genNames.set(stateName(k), k);
    // (the file is written later: its failure comes as the event "statefail"; until then only localStorage is known)
    if (localOk) genPending.delete(k);
    else if (fileQueued) genPending.set(k, g);
    else unsaved();
  }
  const store = {
    get(k, d) {
      const [n, l] = copies(k), a = genRead(n), b = genRead(l);
      seeGen(k, Math.max(a ? a.g : 0, b ? b.g : 0));
      // the newer first; the same generation: a value before a deletion (a value too long for the file is only in localStorage, with a
      // deletion of the same generation in the file), the file before localStorage (as before 2.0.1)
      const c = [[a, n], [b, l]].filter((x) => x[0] && !x[0].bad).sort((x, y) => (y[0].g - x[0].g) || ((x[0].del ? 1 : 0) - (y[0].del ? 1 : 0)));
      for (const [r, t] of c) {
        if (r.del) return d;
        try { return JSON.parse(r.at ? t.slice(r.at) : t); } catch (e) { /* a broken copy must not hide the other one */ }
      }
      return d;
    },
    // whether localStorage has a value of k (not a deletion): for the language of the page (history or settings of an earlier version)
    hasLocal(k) {
      try { const r = genRead(localStorage.getItem(k)); return !!r && !r.del && !r.bad; } catch (e) { return false; }
    },
    set(k, v) {
      if (storeFrozen) return;
      const text = JSON.stringify(v);
      if (text === undefined) { store.del(k); return; }
      learnGen(k);
      const g = (genSeen.get(k) || 0) + 1;
      seeGen(k, g);
      const line = genText(g, text);
      // StateStore.MAX_CHARS is measured in UTF-16 units. A larger value is kept in localStorage only, and the file gets a deletion of
      // the same generation (the value is read before it) once localStorage has the value; else the last committed copies stay
      if (nativeState && line.length > STATE_MAX) {
        try { localStorage.setItem(k, line); } catch (e) { unsaved(); return; } // storage-ok: the store itself
        try { nativeState.saveState(stateName(k), genText(g)); } catch (e) { }
        genPending.delete(k);
        return;
      }
      genWrite(k, g, line);
    },
    // removed (1.12.0); (2.0.1) a deletion of a new generation in both copies, so that a copy not deleted does not come back
    del(k) {
      if (storeFrozen) return;
      learnGen(k);
      const g = (genSeen.get(k) || 0) + 1;
      seeGen(k, g);
      genWrite(k, g, genText(g));
    },
    // the file of a key could not be written (the event "statefail" of StateStore, with its name and generation): when localStorage
    // could not take that generation either, it was not saved at all
    fileFailed(name, g) {
      const k = genNames.get(name);
      if (k !== undefined && genPending.get(k) === g) { genPending.delete(k); unsaved(); }
    },
    onUnsaved: null,
    // ((2.2.1, stage 3 of handoff/plan/refactor-prevention-221.md, K4) the keys the page saves and their kinds (QalcCore.persist.PAGE_KEYS):
    // persist is the only place that writes a key (the guard rawStores of core/tools/ratchet.mjs); a key not registered or a value that
    // does not fit its kind is noted (misfits: none, tests/refactor/k4-fresh-persist.cjs). asKept: the value is what was kept (a data
    // file read again, a reset taken back), put back as it is
    // An expression typed (expr) and a table of typed texts (table) are kept in the engine's form with the number format they were typed in,
    // and read in the format of now (WW-2: the box and the range of a graph and the value of the converter kept with "," were read with
    // "." as they were shown: x^2 + 1,5 was drawn as x^2 + 1 and 5). form: that format and its two ways (toInternal, toDisplay), given by
    // 0050; until then (the settings read at the start) nothing of those kinds is written or read
    saved: QalcCore.persist.registry(QalcCore.persist.PAGE_KEYS),
    misfits: [],
    /** @type {null | ((k?: string) => { nf: string, toEngine: (t: string) => string, toShown: (t: string) => string })} */
    form: null,
    /** @type {(k: string, v: any, fmt: any) => any} */
    typedIn: (k, v) => v,
    /** @type {(v: any) => any} */
    engineDraft: (v) => v,
    persist(k, v, asKept) {
      const e = store.saved.entry(k);
      if (!e || (!asKept && !store.saved.fits(k, v))) { store.misfits.push(k); try { console.warn('persist: ' + k + (e ? ' is not a ' + e.kind : ' is not registered')); } catch (err) { } }
      store.set(k, asKept || !e || !store.form ? v : store.saved.encode(k, v, store.form(k)));
    },
    // a key as the page uses it (what was kept before 2.2.1 as it was)
    kept(k, d) {
      const v = store.get(k, undefined);
      return v === undefined ? d : store.form ? store.saved.decode(k, v, store.form()) : v;
    },
    // ((2.2.1, stage 3, K4; the owner 12-21 18:30) the values on screen that hold typed texts (the notes, the drafts of the forms, the box
    // and the range of the graphs, the converter, the solid's k), written again when the number format changes (settingsChanged): through
    // the fields of their key as it is kept, so that what is on screen and what is kept are read alike. get() gives the value as shown,
    // set(v) shows it; formBefore() takes each in the engine's form before the format changes, formAfter(them) shows them in the new one
    formHooks: [],
    onFormat(k, get, set) { store.formHooks.push({ k, get, set }); },
    formBefore() {
      const f = store.form;
      return store.formHooks.map((h) => { try { return f ? store.saved.encode(h.k, h.get(), f(h.k)) : undefined; } catch (e) { return undefined; } });
    },
    formAfter(them) {
      const f = store.form ? store.form() : null;
      store.formHooks.forEach((h, i) => { if (f && them[i] !== undefined) try { h.set(store.saved.decode(h.k, them[i], f)); } catch (e) { } });
    }
  };
  // ((1.18.0) what Reset everything and Read data… change, kept a few seconds for Undo: see resetAll)
  const RESET_UNDO = 'qalc.resetundo';
  // ((2.1.0, fix/backup-safety, B-10 H01 of ChatGPT's review of 12-13) the mark of a change of the data not finished: { at: that of the
  // copy for Undo, open: true } from the moment Reset everything, Read data… or their Undo begin to change the keys and the variables
  // until it is done ({ at, open: false, shown, failed }: when the 10 s of Undo began). Until then a copy for Undo that could not be
  // written (the storage full) was not looked at: the history was cleared or replaced all the same, without Undo; and the app ended
  // in the middle left half of the old data and half of the new
  const RESET_STEP = 'qalc.resetstep';
  // (writes whose failure the page tells in its own words, a reset or a data file: not the toast of unsaved() as well)
  function quietly(f) { unsavedQuiet++; try { return f(); } finally { unsavedQuiet--; } }
  // whether localStorage holds what the page wrote last for k, read back at once: its newest generation, or with gone, no value. (The
  // file of the phone is written later on another thread, StateStore: before data is replaced or cleared, what brings it back must
  // be held now)
  function storeHeld(k, gone) {
    try {
      const r = genRead(localStorage.getItem(k));
      if (gone) return !r || !!r.del;
      return !!r && !r.bad && !r.del && r.g === (genSeen.get(k) || 0);
    } catch (e) { return false; }
  }
  // the keys a reset or a data file changed, as they were (ru: the copy for Undo); the deletions first (room for the rest). The keys that are not held:
  // none when all are back
  // ((2.2.1, fix/undo-defs-221, UD-c) once more when some are not, with those that are back taken out of the copy first (room for the rest)
  function putBackKeys(ru) {
    const data = ru.data || {}, had = (k) => Object.prototype.hasOwnProperty.call(data, k);
    const put = (keys) => keys.filter((k) => !had(k)).concat(keys.filter(had)).filter((k) => {
      if (had(k)) store.persist(k, data[k], true); else store.del(k);
      return !storeHeld(k, !had(k));
    });
    return quietly(() => {
      const keys = Array.isArray(ru.keys) ? ru.keys.filter((k) => typeof k === 'string') : [], left = put(keys);
      if (!left.length || left.length === keys.length) return left;
      store.persist(RESET_UNDO, keysLeft(ru, left));
      return put(left);
    });
  }
  // (the copy for Undo with the keys that are not back only)
  const keysLeft = (ru, left) => Object.assign({}, ru, { keys: left, data: Object.fromEntries(Object.entries(ru.data || {}).filter((e) => left.indexOf(e[0]) >= 0)) });
  // the app ended while such a change was made (the mark still open): what was there before is put back before anything is read (the
  // history, the settings, the language); the variables and functions once the engine has started (resetPutBack, see resetUndo)
  let resetPutBack = null;
  {
    const st = store.get(RESET_STEP, null);
    if (st && typeof st === 'object' && st.open) {
      const ru = store.get(RESET_UNDO, null);
      if (ru && typeof ru === 'object' && ru.at === st.at) {
        let left = putBackKeys(ru);
        // ((fix/undo-words-221) the last time: the copy itself is taken out of the storage first (it holds the same data twice), and put back when
        // something is still not held: until then the notes were given up although there was room for them without the copy)
        if (left.length && Number(ru.tries) >= 3) { // num-ok: count
          const rest = keysLeft(ru, left);
          quietly(() => store.del(RESET_UNDO));
          left = putBackKeys(rest);
          quietly(() => store.persist(RESET_UNDO, keysLeft(rest, left)));
        }
        resetPutBack = Object.assign({}, ru, { left }); // (left: RS-1, putBackLater)
      }
      else store.del(RESET_STEP);
    }
  }
  // The language of the user interface: English, Japanese, Spanish (1.9.0), German, French, Korean
  // or Traditional Chinese (1.10.0). From 1.11.0 the app chooses it in one place, Lang.java, which
  // the page asks once when it starts (QalcNative.startLang); MainActivity uses the same choice for
  // its own texts. In this order: the language set for QCalc in the system settings (Android 13 and
  // later), the language the user chose with "Language" (in the menu or the settings, qalc.lang),
  // the first language in the device's list that the app has (pickLang: Simplified Chinese and the
  // languages the app does not have are passed over), English. Until 1.10.1 only the first language
  // of the device was looked at, and Japanese started the app in English (oldDeviceLang); on the
  // first start of 1.11.0 a user who already has history or settings and no qalc.lang keeps that
  // language as qalc.lang (once: qalc.langinit). In a browser (no QalcNative) the page makes the
  // same choice from navigator.languages, without the system settings. The language that test
  // builds of 1.3.0 saved with the other settings (qalc.settings) is not used. It is read once when
  // the page starts; choosing another language reloads the page.
  // ((1.22.0, the owner's choice of 12-05, 5) Portuguese of Brazil, Indonesian and Italian: the screen, the card of what is new and the
  // store; the manual in English for them (manualLang); a decimal comma in their regions, as in German and French)
  const LANG_NAMES = [['en', 'English'], ['ja', '日本語'], ['es', 'Español'], ['de', 'Deutsch'], ['fr', 'Français'], ['it', 'Italiano'], ['pt-BR', 'Português (Brasil)'], ['id', 'Bahasa Indonesia'], ['ko', '한국어'], ['zh-TW', '繁體中文']];
  const LANGS = LANG_NAMES.map((l) => l[0]);
  // the app's language for one language of the device ("es-PE", "de", "zh-Hant-TW" …), or '' when
  // the app does not have it: Chinese in Traditional characters (Hant) or of Taiwan, Hong Kong or
  // Macau is zh-TW, Chinese in Simplified characters (Hans, or of China or Singapore) is passed over
  // (Lang.match in Lang.java, 1.11.0)
  function langOf(tag) {
    const p = String(tag || '').replace(/_/g, '-').split('-');
    const l = p[0].toLowerCase(), rest = p.slice(1);
    if (l === 'zh') {
      const script = (rest.find((s) => /^[a-z]{4}$/i.test(s)) || '').toLowerCase();
      if (script) return script === 'hant' ? 'zh-TW' : '';
      const region = (rest.find((s) => /^[a-z]{2}$/i.test(s)) || '').toUpperCase();
      return ['TW', 'HK', 'MO'].indexOf(region) >= 0 ? 'zh-TW' : '';
    }
    // ((1.22.0) any Portuguese is pt-BR; Indonesian is "id" (old systems write "in"))
    if (l === 'pt') return 'pt-BR';
    if (l === 'id' || l === 'in') return 'id';
    return ['en', 'ja', 'es', 'de', 'fr', 'ko', 'it'].indexOf(l) >= 0 ? l : '';
  }
  // the first language of the device's list (navigator.languages) that the app has, else English (Lang.first)
  function pickLang(tags) {
    for (const tag of tags || []) { const l = langOf(tag); if (l) return l; }
    return 'en';
  }
  // the language that versions up to 1.10.1 started in without a choice: only the first language
  // of the device, and Japanese gave English (Lang.legacy)
  function oldDeviceLang(tag) {
    const l = langOf(tag);
    // ((1.22.0, found by the full suite of 12-06) Portuguese, Indonesian and Italian came in 1.22: up to 1.10.1 they gave English)
    return l && ['ja', 'pt-BR', 'id', 'it'].indexOf(l) < 0 ? l : 'en';
  }
  const LANG = (() => {
    // history or settings of an earlier version (Java also looks at its own files)
    // ((2.0.1) a deletion (a mark with no value) is no history: store.hasLocal)
    const had = store.hasLocal('qalc.history') || store.hasLocal('qalc.settings');
    if (window.QalcNative && window.QalcNative.startLang) {
      try { const l = window.QalcNative.startLang(had); if (LANGS.indexOf(l) >= 0) return l; } catch (e) { }
    }
    let chosen = store.get('qalc.lang', '');
    if (!store.get('qalc.langinit', 0)) {
      store.persist('qalc.langinit', 1);
      if (LANGS.indexOf(chosen) < 0 && had) { chosen = oldDeviceLang(navigator.language); store.persist('qalc.lang', chosen); }
    }
    if (LANGS.indexOf(chosen) >= 0) return chosen;
    const list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
    return pickLang(list);
  })();
  const JA = LANG === 'ja';
  // "Same as device" (1.12.0): no language of the user's own is saved (qalc.lang), so the language
  // follows the device's list (also when it changes). Until 1.11.0 a language chosen once (or kept
  // for an earlier user at the first start of 1.11.0) could not be undone in the app.
  const LANG_AUTO = LANGS.indexOf(store.get('qalc.lang', '')) < 0;
  // the language "Same as device" gives now: the first of the device's list that the app has, else English
  function deviceLang() {
    try { if (window.QalcNative && window.QalcNative.deviceLang) { const l = window.QalcNative.deviceLang(); if (LANGS.indexOf(l) >= 0) return l; } } catch (e) { }
    return pickLang(navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language]);
  }
  // The rest of the page starts in start(), at the end of this file: at once in English and
  // Japanese, and after the file of the texts of the language has been loaded in the others (1.12.0;
  // until 1.11.0 index.html loaded all five files at every start).
  // ((2.3.2, item 46) in brackets, as a function called at once: the browser compiles it while app.js is being read (beside the page). As a declaration all of it, 3.5 MB, was
  // looked through, thrown away and read a second time when it was called: 190 ms of the start, on a page 4 times slowed)
  const start = (function start() {
  // ((2.2.0, refactor/parts-qc, D-056 【３】) the decimals of the tools from the script qc-num.js (QC.num, before app.js in index.html),
  // under the names they had here; first in the function, so that they are there wherever they are used
  const { decAlign, decAdd, decMul, decNeg, decCmp, decDivText, decText } = QC.num;
  const { decIs, decWhole } = QalcCore.numbers; // (what a tool asks of a box, on the decimal typed: 0440)
  const { clip, numberPart, engineNum } = QC.text; // ((2.2.1) the same script: the beginning of a long text, for titles and announcements, which 21 parts use)
  const { onSize, onScreen } = QC.ui; // ((2.3.0, NG-846) drawn again for another size of its box, and worked out again on another screen)
  const { debounce, own, quotNum, niceNumber, viridis, insertText, shownValue } = QC.fn; // ((2.3.0, feature/ui-230) the same script: small helpers of functions and tables, which most parts use
  // The texts of a language other than English and Japanese (i18n-es.js, i18n-de.js …; each one
  // gives a function, called only for the language in use): { texts, messages, keys, categories,
  // date }, described in i18n-es.js.
  const I18N = (() => {
    const f = LANG !== 'en' && !JA && window.QCALC_I18N && window.QCALC_I18N[LANG];
    try { return (typeof f === 'function' && f()) || {}; } catch (e) { return {}; }
  })();
  const TEXTS = I18N.texts || {};
  // the text in the language of the user interface: the Japanese text given, else the text in the
  // file of the language, else the English text (expressions and code-like texts are the same in
  // every language)
  // ((2.2.0, D-060【１】) the translations looked up by the sentence's ID ('t.words.3f2a9c', core/tools/i18n-ids.mjs), not by its English:
  // the English of a call can be changed without its translations falling off. An ID null (an English built at run time) has none
  // ((2.3.0, NG-620) a word of two meanings (Share: to send, or a part of the whole; Degrees: of an angle, or of a vertex) has where it is used after its ID,
  // 't.share.09ca55 (part)': that text first, then the one of the ID)
  // ((2.3.2, TD-1) the texts of these languages are written with the decimal comma. On a phone that writes 2.5 (Spanish in Mexico and Peru, German and Italian in Switzerland) "Agua de mar 1,025 g/cm³"
  // was read as 1025: a number of the text that the English has with the other signs gets them (QC.inFormat, qc-one.js). (7,4), {2,5}, 2.3.1 and an address are the same in the English, and stay
  const tr = (id, en, ja) => QC.said.keep(JA ? ja : Object.prototype.hasOwnProperty.call(TEXTS, id) ? QC.inFormat(LANG, TEXTS[id], en) : id && id.endsWith(')') ? tr(id.slice(0, id.indexOf(' (')), en, ja) : en, [id, en, ja]);
  QC.PCT = QC.percentSign(LANG); // (5 % or 5%: qc-one.js)
  // a text made of parts: {0}, {1} … in the English and the Japanese text (and in the translations)
  // stand for the parts, in this order
  const trf = (id, en, ja, ...parts) => QC.said.keep(QC.one(LANG, id, tr(id, en, ja), parts), [id, en, ja, ...parts]); // ("1 row", not "1 rows": qc-one.js)
  // "Language" for the menu and the settings: in the language of the page, and in English beside it,
  // so that it is found whatever the language
  const LANG_TITLE = LANG === 'en' ? 'Language' : tr('t.language.89b86a', 'Language', '言語') + ' / Language';
  document.documentElement.lang = LANG;
  function vibrate() { if (S.haptics && navigator.vibrate) { try { navigator.vibrate(8); } catch (e) { } } }

  let toastTimer;
  // ((2.6.0) where a message is: over the bar of the screen in front (half of a phone on its side: the keys are beside it), from the button at its left on; one that would be more than two lines
  // takes the whole width of the bar, in smaller letters, so that it ends over the first line under it at most)
  function placeToast() {
    const t = $('#toast'), open = document.querySelectorAll('.panel.open > .panel-bar'), b = (open[open.length - 1] || $('.bar')).getBoundingClientRect();
    if (t.classList.contains('wait')) { const f = foot(); t.style.bottom = innerHeight - f[0] + 8 + 'px'; t.style.right = Math.max(8, innerWidth - Math.min(f[1], b.right || f[1]) + 8) + 'px'; return; }
    t.style.bottom = '';
    if (!b.width) return;
    t.style.right = Math.max(8, innerWidth - b.right + 8) + 'px';
    t.classList.remove('long'); t.style.left = b.left + 56 + 'px';
    if (t.offsetHeight > b.height + 12) { t.classList.add('long'); t.style.left = b.left + 8 + 'px'; }
  }
  // ((2.6.0, KH03) "Calculating… Stop" at the foot of the screen lay over the keys 0 to 3, or over "Show the keys", as long as the work took: it is above what stands there, and goes with it)
  function foot() { // [the top of what stands at the foot, the left of keys beside the screen]
    let y = innerHeight - 6, x = innerWidth;
    for (const e of document.querySelectorAll(document.querySelector('.panel.open, #sheet.open') ? '.fieldpad, .kb-bar.fp-bar, .panel.open .pin-ans' : '#keypad')) { const r = e.getBoundingClientRect(); if (!r.height) continue; if (r.left > innerWidth / 3) x = Math.min(x, r.left); else if (r.top < y) y = Math.max(r.top, 120); }
    return [y, x];
  }
  toast.foot = () => { const t = $('#toast'); t.classList.add('wait'); const go = () => { if (!t.classList.contains('wait') || !t.classList.contains('show')) return; placeToast(); setTimeout(go, 200); }; go(); };
  addEventListener('resize', () => { if ($('#toast').classList.contains('show')) placeToast(); });
  // A short message. With `action` ([label, function]) it also has a button, for example "Undo".
  let toastAt = 0;
  let toastHold = 0; // ((1.18.0) until then a message without a button does not replace the one shown: the Undo of a reset)
  function toast(msg, ms, action) {
    if (!action && clock.now() < toastHold) { heldNote(msg, ms); return; }
    const t = $('#toast');
    t.textContent = msg;
    t.classList.toggle('with-action', !!action); t.classList.remove('wait');
    if (action) t.append(el('button', { text: action[0], onclick: () => { hideToast(); action[1](); } }));
    placeToast();
    t.classList.add('show'); toastAt = clock.now();
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, ms || 2200);
  }
  // ((2.6.0) another screen (layers, 0150): a message of the screen before goes with it. Not one said by the same tap ("Kept in the history", and the tool closed), nor one with a button: its
  // Undo is wanted on the next screen too
  toast.leave = () => { const t = $('#toast'); if (t.classList.contains('show') && !t.classList.contains('with-action') && clock.now() - toastAt > 400) hideToast(); };
  // ((2.2.1, R14) a change said with its "Undo": the one form of it (core/src/undo.ts). c: { before, put, now }: put back once, in its time, only when what
  // the change was about is as the change left it (now; without it, put keeps by itself what was done meanwhile). undone: said when it is back;
  // changed: said when it was changed since. The offer is given back, for a second message with the same Undo
  /** @param {string} msg @param {number} ms @param {{ before?: any, put: (before: any) => any, now?: () => any, able?: () => boolean, undone?: string, changed?: string, label?: string }} c */
  toast.undo = (msg, ms, c) => {
    const o = QalcCore.undo.offer(clock, { before: c.before, put: c.put, now: c.now, able: c.able, ms: ms + 1000 }); // (the button is there until the message is gone)
    const run = async () => {
      const r = await QC.names.hold(o.take()); // (T-24: = waits for it)
      if (r.kind === 'changed') toast(c.changed || tr('t.could-not-undo-something.ee89d4', 'Could not undo: something else was changed since', 'ほかの変更があったため、元に戻せませんでした'), 4000);
      else if (r.kind === 'failed') toast(r.why, 4000);
      else if (r.kind === 'back' && c.undone) toast(c.undone, 2500);
    };
    const button = [c.label || tr('t.undo.39fc72', 'Undo', '元に戻す'), run];
    toast(msg, ms, button);
    return { left: () => o.until() - 1000 - clock.now(), button };
  };
  // ((1.18.0, found by the table of states × operations of 11-30) while the Undo of a reset is shown, another message goes under the
  // field for its time: until then it went nowhere, and "=" on the empty field said nothing for 10 s)
  let heldTimer = null;
  function heldNote(msg, ms) {
    msgEl.textContent = msg; msgEl.className = 'msg';
    clearTimeout(heldTimer);
    heldTimer = setTimeout(() => { if (msgEl.textContent === msg) { msgEl.textContent = ''; msgEl.className = 'msg'; } }, ms || 2200);
  }
  function hideToast() {
    clearTimeout(toastTimer);
    $('#toast').classList.remove('show'); // "with-action" stays for the fade-out; only a shown toast can be tapped
    // ((2.3.0, NG-633) and its words go after the fade: until then a screen reader found the message, and its Undo that no longer did
    // anything, at the end of every screen until the next one)
    toastTimer = setTimeout(() => { $('#toast').textContent = ''; }, 400);
  }
  // ((2.0.1) a value that neither copy could take (store): said, at most once in 30 s)
  store.onUnsaved = () => toast(tr('t.could-not-save-the-phone-s.47c18f', 'Could not save: the phone’s storage may be full', '保存できませんでした。端末の空き容量が足りないかもしれません'), 5000);
  function copyText(text) {
    if (window.QalcNative && QalcNative.copy) QalcNative.copy(text);
    else if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => toast(tr('t.copied.8e3df4', 'Copied', 'コピーしました')));
  }
  function openUrl(url) {
    if (window.QalcNative && QalcNative.openUrl) QalcNative.openUrl(url);
    else window.open(url, '_blank');
  }
  // The user manual (1.12.0, H). Two forms are made from one source by tools/manual/build.py: the one
  // inside the app (manual/<language>.js: text and simple SVG pictures; read only when the manual is
  // opened, so the start is not slower, and readable offline), and the full one with photos on the site
  // (docs/manual/<language>/, with its PDF), which only the links at the top of the manual open, in the
  // browser (openUrl; the WebView, which has QalcNative, never loads an outside page). Both are in the
  // language of the app (English for a language without a manual). The ids of the sections are the same
  // in every language and must not change: the "?" of the panels and the tools point to them (MANUAL_IDS
  // lists them all; the tests MN check that each is in the ten manuals, in the app and on the site).
  const MANUAL_URL = 'https://hiroshitsu.github.io/qcalc/manual/';
  const MANUAL_LANGS = ['en', 'ja', 'es', 'de', 'fr', 'ko', 'zh-TW', 'it', 'pt-BR', 'id']; // ((2.0.0, group 6) ten languages
  const manualLang = () => (MANUAL_LANGS.indexOf(LANG) >= 0 ? LANG : 'en');
  function manualUrl(id) { return MANUAL_URL + manualLang() + '/' + (id ? '#' + id : ''); }
  const manualPdf = () => MANUAL_URL + manualLang() + '/QCalc-manual-' + manualLang() + '.pdf';
  function loadManual(lang) {
    const l = lang || manualLang();
    return new Promise((resolve, reject) => {
      if (window.QCALC_MANUAL && window.QCALC_MANUAL[l]) { resolve(window.QCALC_MANUAL[l]); return; }
      const s = document.createElement('script');
      s.src = 'manual/' + l + '.js';
      s.onload = () => (window.QCALC_MANUAL && window.QCALC_MANUAL[l] ? resolve(window.QCALC_MANUAL[l]) : reject(new Error('manual')));
      s.onerror = () => { s.remove(); reject(new Error('manual')); };
      document.head.append(s);
    }).catch((e) => (l !== 'en' ? loadManual('en') : Promise.reject(e))); // (a language without its file: English)
  }
  // the web version (with photos) or its PDF, in the browser
  function openManualWeb(url) {
    if (navigator.onLine === false) { toast(tr('t.the-detailed-version-opens.f1e6c5', 'The detailed version opens when you are connected to the internet.', '詳しい版はインターネットにつながると開けます。'), 4000); return; }
    openUrl(url);
  }
  // opens the manual in the app at the section id ('' or none: the top); Back returns to where it was
  async function openManual(id) {
    const p = panel('manual', tr('t.user-manual.91222f', 'User manual', '取扱説明書'), (p) => {
      p.body.classList.add('manual-body');
      p.body.append(el('div', { class: 'muted', text: '…' }));
      p.ready = loadManual().then((m) => renderManual(p, m), () => {
        p.body.textContent = ''; // await-ok: the manual's own panel, written when its file has come
        p.body.append(el('div', { class: 'form-hint', text: tr('t.the-manual-could-not-be.e81d82', 'The manual could not be opened.', '説明書を開けませんでした。') }));
      });
    });
    await p.ready;
    manualGo(p, id);
    return p;
  }
  /** What is typed in a search box and what it is looked for in, made comparable (every search box but that of the currencies and units, plainText in 0470): width, case, accents (prestamo finds Préstamo),
   * katakana as hiragana (タンク and たんく; their ゛ and ゜ stay, and the stroke of ≠), one space between words @param {any} t */
  const toolNorm = (t) => String(t || '').normalize('NFKD').replace(/(?![\u3099\u309A\u0338])\p{M}/gu, '').normalize('NFC').toLowerCase().replace(/ß/g, 'ss').replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60)).replace(/\s+/g, ' ').trim();
  function renderManual(p, m) {
    p.body.textContent = '';
    const search = el('input', { type: 'search', class: 'manual-search', placeholder: tr('t.search-the-manual.302336', 'Search the manual', '説明書を検索'), 'aria-label': tr('t.search-the-manual.302336', 'Search the manual', '説明書を検索') });
    const none = el('div', { class: 'form-hint', hidden: true, text: tr('t.nothing-found-try-another.86b0c2', 'Nothing found. Try another word.', '見つかりません。ほかの言葉で探してください。') });
    const doc = el('div', { class: 'manual-doc', lang: m.lang || manualLang(), html: m.html });
    for (const t of doc.querySelectorAll('table')) { let h = ''; for (const x of doc.querySelectorAll('h2, h3')) if (x.compareDocumentPosition(t) & 4) h = x.textContent; if (!t.hasAttribute('aria-label')) t.setAttribute('aria-label', h || m.title); } // ((2.3.0, NG-852) a table by the heading over it; num-ok: a flag of the DOM)
    p.body.append(el('div', { class: 'manual-top' },
      tapButton({ class: 'linkish', text: tr('t.detailed-version-with-photos.09afcd', 'Detailed version with photos (web)', '写真つきの詳しい版（Web）') }, () => openManualWeb(manualUrl(''))),
      tapButton({ class: 'linkish', text: 'PDF' }, () => openManualWeb(manualPdf()))), search, none, doc);
    // a search shows the sections whose text has every word
    const texts = new Map(); // cache-ok: work (the text of a section does not change while the manual is open)
    search.addEventListener('input', () => {
      const words = toolNorm(search.value).split(' ').filter(Boolean);
      let any = false;
      for (const s of doc.querySelectorAll('section[data-sec]')) {
        if (words.length && !texts.has(s)) texts.set(s, toolNorm(s.textContent));
        const hit = !words.length || words.every((w) => texts.get(s).indexOf(w) >= 0);
        s.hidden = !hit;
        any = any || hit;
      }
      const toc = doc.querySelector('.m-toc');
      if (toc) toc.hidden = words.length > 0;
      none.hidden = any;
    });
    // links: a section of the manual, or an outside page in the browser
    doc.addEventListener('click', (e) => {
      const a = e.target.closest('a[href]');
      if (!a) return;
      e.preventDefault();
      const h = a.getAttribute('href');
      if (h.charAt(0) === '#') manualGo(p, h.slice(1));
      else if (/^https?:/.test(h)) openManualWeb(h);
    });
    p.search = search;
  }
  function manualGo(p, id) {
    if (p.search && p.search.value) { p.search.value = ''; p.search.dispatchEvent(new Event('input')); }
    const t = id && p.body.querySelector('[data-sec="' + id + '"]');
    if (t) t.scrollIntoView({ block: 'start' });
    else p.body.scrollTop = 0;
  }
  // the section of the manual for each panel and tool (a panel can give its own with p.help, as the
  // graph does for its tools); PRO_HELP: for each feature of QCalc Pro; FORM_HELP: for each form
  const HELP = {
    examples: 'examples', 'cat-functions': 'lists', 'cat-units': 'lists', 'cat-variables': 'lists', defs: 'variables',
    rates: 'currencies', plot: 'graph-2d', shapes: 'shapes', profile: 'profile', sections: 'measured', notes: 'notes',
    stats: 'stats', convert: 'convert', tools: 'find-tools', settings: 'settings', about: 'about', licenses: 'about', physics: 'physics', practice: 'practice',
    pro: 'pro', price: 'price', percent: 'percent', unitprice: 'unit-price', split: 'split', loan: 'loan',
    savings: 'savings', date: 'dates', time: 'times',
    pnl: 'pnl', avgcost: 'avg-cost', margin: 'margin', possize: 'position-size', yield: 'yield', carry: 'carry', fxstock: 'fx-stock',
    vtable: 'value-table', // ((1.22.0, 3) the table of values)
    ar: 'ar', // ((2.0.0, item 33) AR measuring)
    // ((2.0.0, group 6) the "?" of the tools of 2.0: CAD, the index of IT math and every tool of IT (their panels are 'it-' + the tool)
    cad: 'cad', itindex: 'it-index', 'it-ruler': 'ruler', 'it-sets': 'sets', 'it-logic': 'logic', 'it-simplify': 'simplify', 'it-automata': 'automata',
    'it-regex': 'regex', 'it-machines': 'machines', 'it-pcm': 'pcm', 'it-graph': 'graph-theory', 'it-pert': 'pert', 'it-pda': 'pda', 'it-turing': 'turing',
    'it-numrep': 'numrep', 'it-circuit': 'circuit', 'it-coding': 'coding', 'it-syntax': 'syntax', 'it-algo': 'algo', 'it-prob': 'prob-more',
    'it-linalg': 'linalg', 'it-sysperf': 'sysperf', 'it-mgmt': 'mgmt', 'it-ntheory': 'ntheory', 'it-ml': 'ml', 'it-prac': 'prac', 'it-testd': 'testd',
    'it-emb': 'emb', 'it-gfx': 'gfx'
  };
  const PRO_HELP = {
    precision: 'results', '3d': 'graph-3d', themes: 'settings', skins: 'themes', export: 'history', tables: 'loan', tank_heads: 'tank-heads',
    profile: 'profile', stl: 'stl', share_pro: 'share', notes: 'notes', enclosed: 'area-length', tanks: 'tanks',
    revolution: 'solid', regions: 'volume-3d', sections: 'measured', history_tools: 'history', memkeys: 'memory-keys',
    cross_sections: 'cross-sections', rev_lines: 'solid', everyday: 'price', convert: 'convert', quick: 'widget', stats: 'stats', stats_fit: 'stats', trading: 'margin', notes_table: 'notes-table', physics_own: 'physics', practice_print: 'practice',
    rpn: 'rpn', prog: 'programmer', // ((1.22.0, 6 and 7))
    cad: 'cad', // ((2.0.0, group 4) the CAD tool's section of the manual)
    ar_work: 'ar-area', prac_many: 'prac' // ((2.0.0, the owner's choice of 12-07 23:58) floors and boxes with AR, many lines at once
  };
  const FORM_HELP = { int: 'calculus', diff: 'calculus', lim: 'calculus', sum: 'calculus', prod: 'calculus', dsolve: 'calculus', subst: 'calculus', solve: 'equations', mat: 'matrices' };
  // every id the app links to (for the test of the links; '' is the top of the manual)
  const MANUAL_IDS = Array.from(new Set(['', 'forms', 'pro-features', 'new-1-12', 'graph-3d', 'volume-3d', 'area-length', 'solid', 'tanks', 'stl', 'shapes-3d', 'digits', // cache-ok: constant
    // ((1.18.0) the cards of Learn → Using QCalc, and the sections of the study features)
    'new-1-18', 'new-1-19', 'study', 'learn', 'steps', 'learn-moving', 'unit-check', 'results', 'hist-refs', 'select-sum', 'edit-line', 'pins-notes', 'notes-table', 'graph-2d', 'invest', 'export', 'key-pages',
    'new-1-22', 'value-table', 'latex', 'share', // ((1.22.0) the card of what is new, the table of values, Copy as LaTeX)
    'new-2-0', 'it', 'graph-measure', 'cad-3d', // ((2.0.0, group 6) the card of what is new, IT, measuring on graphs, "?" of a CAD model in 3D
    'new-2-1', 'textbook', 'new-2-3', 'key-modes', 'field-keys'] // ((2.1.0, D-030) the card of 2.1 and the textbook input
    .concat(Object.values(HELP), Object.values(PRO_HELP), Object.values(FORM_HELP))));
  window.QalcManual = { url: manualUrl, ids: MANUAL_IDS, langs: MANUAL_LANGS };

