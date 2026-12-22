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
    const cut = Array.from(tabs.querySelectorAll('.ptab:not([hidden]) .ptab-t')).some((s) => s.scrollWidth > s.clientWidth + 1) ||
      tabs.scrollWidth > tabs.clientWidth + 1; // ((2.2.1, fix/random-walk-221, RW-11) with ⌨ beside them (large letters) the tabs keep their width: ≦∈α was under ⌨ at 320 px
    if (!cut) return;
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
