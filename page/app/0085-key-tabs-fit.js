
  // ------- the tabs of the pages of keys when their names do not fit
  // ((2.2.0, fix/tabs-crowded, QCalc実装2) the page of symbols ≦∈α (D-054 S2) made five tabs, six with Bits: at 360 px with Bits,
  // "Functions" and "Calculus" were cut ("Functi…"), at 320 px the five too. When a name of a tab would be cut, the tabs of words show
  // the signs of their pages, as 123 and ≦∈α do: f(x), ∫, ▦ (the names for screen readers, aria-label, stay the full names; Japanese,
  // Korean and Chinese names fit and stay). Measured again when the tabs are made again (the language, Bits turned on) or their room
  // changes (a phone turned, the ⌨ of large text, a window made wider). DOM only: no name of another part (parts.mjs cross).
  // ((2.6.0) pad: the tabs over the keys of a tool and a graph too (qc-keys.js): "Funktio…" at 360 px, "Fun…" and "Ana…" at 320)
  const TAB_SIGNS = Object.freeze({ fn: 'f(x)', calc: '∫', mat: '▦' });
  function fitKeyTabs(pad) {
    const tabs = pad || document.getElementById('pages');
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
      const b = tabs.querySelector('#tab-' + id + ', [data-page="' + id + '"]');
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
  QC.give.tabs = fitKeyTabs;
  // ------- ⤢ after =, at the end of the expression
  // ((2.6.0) also when the row it is in gets lower afterwards (↶, the number and the notation go): it stayed 30 px lower, over the digits of the answer)
  (() => {
    const b = document.getElementById('wholebtn'), row = b && b.parentElement, field = document.getElementById('expr');
    if (!b || !row || !field) return;
    QC.give.whole = (kept) => { // (the expression is one line then)
      if (kept || b.closest('.entry.kept')) b.style.top = Math.round(field.getBoundingClientRect().top - row.getBoundingClientRect().top + (field.offsetHeight - b.offsetHeight) / 2) + 'px'; // num-ok: draw
    };
    QC.ui.onSize(row, () => QC.give.whole());
  })();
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
  // ------- the answer after =, when its letters at 80 % are still too wide
  // ((2.6.0) in one line with smaller letters, down to 17 px, before its end is cut with "…": with the phone's large letters ≈ 447,815,029.56 was "≈ 447,815 …", and x = 6,216,666 and y = 6,1… .
  // Not one with a power of ten, which keeps its power in sight by itself. True when it is whole so)
  QC.give.smaller = (line, over) => {
    const box = line.parentElement, was = line.style.fontSize, nw = line.classList.contains('nw'), large = box ? parseFloat(getComputedStyle(box).fontSize) : 0; // num-ok: draw
    if (!large || line.querySelector('.r-exp') || box.querySelectorAll('.r-line').length > 1) return false;
    line.classList.add('nw');
    const least = Math.min(1, 17 / large);
    for (let k = parseFloat(was) || 1; k > least && over();) { k = Math.max(least, Math.min(k * 0.97, k * (line.clientWidth - 1) / line.scrollWidth)); line.style.fontSize = k.toFixed(3) + 'em'; } // num-ok: draw
    if (!over()) { box.classList.add('kept-fit'); return true; }
    line.style.fontSize = was; line.classList.toggle('nw', nw);
    return false;
  };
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
