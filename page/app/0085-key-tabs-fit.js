  // ((1.16.3, F1) the field and the box of a line being edited are each in a box that scrolls sideways (.wscroll): with "after
  // N characters" the field is as wide as its text up to N characters (at least the width of the screen), and the caret is
  // kept in sight sideways; with "never" the field scrolls in itself)
  function wrapScroll(ta) {
    if (ta.parentNode && ta.parentNode.classList && ta.parentNode.classList.contains('wscroll')) return ta.parentNode;
    const w = el('div', { class: 'wscroll' });
    if (ta.parentNode) ta.parentNode.insertBefore(w, ta);
    w.append(ta);
    return w;
  }
  function wrapWidth(ta) {
    const sc = ta.parentNode;
    if (wrapMode() !== 'chars' || !sc || !sc.classList || !sc.classList.contains('wscroll') || (kept && ta === exprEl)) { if (ta.style.width) ta.style.width = ''; return; }
    const cs = getComputedStyle(ta), m = document.createElement('span');
    Object.assign(m.style, { position: 'absolute', visibility: 'hidden', whiteSpace: 'pre', left: '-9999px', top: '0', fontFamily: cs.fontFamily, fontSize: cs.fontSize, fontWeight: cs.fontWeight, letterSpacing: cs.letterSpacing, fontVariantNumeric: cs.fontVariantNumeric });
    m.textContent = ta.value || ' ';
    document.body.append(m);
    const natural = m.getBoundingClientRect().width;
    m.textContent = '0'.repeat(20);
    const ch = m.getBoundingClientRect().width / 20;
    m.remove();
    const pad = ['paddingLeft', 'paddingRight', 'borderLeftWidth', 'borderRightWidth'].reduce((a, k) => a + (parseFloat(cs[k]) || 0), 0) + 2;
    const w = Math.max(sc.clientWidth, Math.min(natural + pad, wrapChars() * ch + pad));
    ta.style.width = Math.ceil(w) + 'px';
  }
  function revealX(ta) {
    if (!ta || !ta.isConnected) return;
    const mode = wrapMode();
    if (mode === 'edge') return;
    const sc = mode === 'chars' ? ta.parentNode : ta;
    if (!sc || !sc.clientWidth) return;
    if (sc.scrollWidth > sc.clientWidth + 1) {
      const x = cellSpot(ta, QC.caretAt(ta)).x, pad = 36, view = sc.clientWidth; // ((C1) clear of the soft edges, 24 px)
      let left = sc.scrollLeft;
      if (x < left + pad) left = Math.max(0, x - pad);
      else if (x > left + view - pad) left = x - view + pad;
      if (Math.abs(left - sc.scrollLeft) >= 1) sc.scrollLeft = left;
    }
    edgeFade(sc);
  }

  // ------- the tabs of the pages of keys when their names do not fit
  // ((2.2.0, fix/tabs-crowded, QCalc実装2) the page of symbols ≦∈α (D-054 S2) made five tabs, six with Bits: at 360 px with Bits,
  // "Functions" and "Calculus" were cut ("Functi…"), at 320 px the five too. When a name of a tab would be cut, the tabs of words show
  // the signs of their pages, as 123 and ≦∈α do: f(x), ∫, ▦ (the names for screen readers, aria-label, stay the full names; Japanese,
  // Korean and Chinese names fit and stay). Measured again when the tabs are made again (the language, Bits turned on) or their room
  // changes (a phone turned, the ⌨ of large text, a window made wider). DOM only: no name of another part (parts.mjs cross).
  const TAB_SIGNS = Object.freeze({ 'tab-fn': 'f(x)', 'tab-calc': '∫', 'tab-mat': '▦' });
  function fitKeyTabs() {
    const tabs = document.getElementById('pages');
    if (!tabs) return;
    // (the names measured with their words: the signs off for the moment, in the same frame, so that nothing is drawn in between)
    tabs.classList.remove('tabs-signs', 'tabs-tight');
    const row = tabs.parentElement, cutNow = () => Array.from(tabs.querySelectorAll('.ptab:not([hidden]) .ptab-t')).some((s) => s.scrollWidth > s.clientWidth + 1) ||
      tabs.scrollWidth > tabs.clientWidth + 1; // ((2.2.1, fix/random-walk-221, RW-11) with ⌨ beside them (large letters) the tabs keep their width: ≦∈α was under ⌨ at 320 px
    // ((2.5.0, K-8) first the picture of the keys beside ⌄ gives its room)
    if (row) row.classList.remove('fold-narrow');
    if (!cutNow()) return;
    if (row) row.classList.add('fold-narrow');
    if (!cutNow()) return;
    for (const id of Object.keys(TAB_SIGNS)) {
      const b = document.getElementById(id);
      if (!b || b.querySelector('.ptab-s')) continue;
      const s = document.createElement('span');
      s.className = 'ptab-s'; s.textContent = TAB_SIGNS[id]; s.setAttribute('aria-hidden', 'true');
      b.append(s);
    }
    tabs.classList.add('tabs-signs');
    // (six tabs at 320 px: even the signs, each tab 45 px, overflow by about 30 px and Bits went under ⌄; then the tabs share the room,
    // 42 px each, 45 to touch with their ::before)
    if (tabs.scrollWidth > tabs.clientWidth + 1) tabs.classList.add('tabs-tight');
  }
  (() => {
    const tabs = document.getElementById('pages');
    if (!tabs) return;
    let queued = 0;
    const again = () => { if (!queued) queued = requestAnimationFrame(() => { queued = 0; fitKeyTabs(); }); };
    new MutationObserver(again).observe(tabs, { childList: true });
    if (typeof ResizeObserver === 'function') new ResizeObserver(again).observe(tabs);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(again, () => {});
    again();
  })();
  // ------- a very low screen (a split screen, a small phone): the keys in the room there is
  // ((2.3.0, NG-847, D-170) under 560 px, with the keys below the field, the last row (0 and =) went under the edge of the screen: 41 px of it at 430. What stays, in this order: a line of
  // the field, the figures and =, a line of the history. So the row of x , ans is folded (the ⌨ at the end of the tabs opens it, as with large letters), and the rows of the keys get
  // lower, from 48 px down to 36 (4 px between them). Worked out from the screen as it is with nothing set, each time)
  const LOW_SCREEN = 560, LOW_KEEP = { field: 80, line: 48, key: 36 };
  const lowScreen = () => document.documentElement.classList.contains('low-screen');
  function fitLowKeys() {
    const root = document.documentElement, app = document.getElementById('app'), kp = document.getElementById('keypad'), grid = document.getElementById('grid'), hist = document.getElementById('history');
    if (!app || !kp || !grid || !hist) return;
    const h = window.innerHeight, was = lowScreen();
    if (h >= LOW_SCREEN && !was) return;
    kp.classList.remove('low-keys');
    // (what the keys are under or beside: the history, or, while it is away, the form of a limit or an integral in its place: they counted as beside it, and the form had 119 px of 470, NG-170)
    const by = [hist, document.getElementById('cform'), app.querySelector('.entry')].find((e) => !!e && !!(/** @type {HTMLElement} */ (e)).offsetParent) || hist;
    const on = h < LOW_SCREEN && !!grid.offsetParent && !document.body.classList.contains('kbd') && kp.getBoundingClientRect().left < by.getBoundingClientRect().right - 1; // (else the keys are beside the field, away, or the phone's)
    root.classList.toggle('low-screen', on);
    if (on !== was) applyCompactKeys();
    if (!on) return;
    // (what is above the keys and as high as it is, the bar, the pane of Conversion, the stack of RPN, and the least of the field and of the history)
    let above = LOW_KEEP.line;
    for (const e of /** @type {NodeListOf<HTMLElement>} */ (app.querySelectorAll(':scope > *'))) if (e !== hist && e !== kp && e.offsetParent) above += e.classList.contains('entry') ? LOW_KEEP.field : e.id === 'convpane' ? e.scrollHeight + e.offsetHeight - e.clientHeight : e.offsetHeight; // ((2.3.1, LE-4) the pane of Conversion gives way since LE-1: as high as what is in it, or the keys took its room and its answer was cut in half, 411 × 430 with a calculator of Pro)
    const rows = getComputedStyle(grid).gridTemplateRows.split(' '), tall = parseFloat(rows[0]) || 48, over = kp.offsetHeight + above - h; // num-ok: draw
    if (over > 0) { kp.style.setProperty('--low-key', Math.max(LOW_KEEP.key, Math.floor(tall - over / rows.length)) + 'px'); kp.classList.add('low-keys'); }
    root.style.setProperty('--keys-h', kp.offsetHeight + 'px');
  }
  (() => {
    const grid = document.getElementById('grid'), kp = document.getElementById('keypad'), form = document.getElementById('cform');
    if (grid && kp && typeof ResizeObserver === 'function') { const o = new ResizeObserver(fitLowKeys); o.observe(grid); o.observe(kp); if (form) o.observe(form); } // (another page of keys, Simple, Conversion, the keys back from the bar; the form of a limit opened or closed: the keys stayed as low as beside it, NG-170)
  })();
  onScreen(6.5, fitLowKeys);
