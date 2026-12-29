  // ------------------------------------------- the wide history (2.4.0, K-4, D-236)
  // 🕘 opens the history over the whole screen: the keys and the field make room for it, the box to search in, "Select" and ⋯ (what
  // the menu of 🕘 had until 2.3.1) stand above it, and "Back to the calculator" under it (beside ⋯ where the screen is low). The lines
  // are those of the history as they are drawn already (nothing is drawn again), with the day of their calculation between them. A tap on
  // a line does what it does in the calculator, and the calculator comes back with it: what was typed and its caret are as they were.
  // What puts something into the field or a box of a form closes it first (exprChanged, insertResult, openForm).
  const wide = { timer: 0, dates: null }; // (timer: the next midnight)
  const WIDE_KEYS = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3.500 6h17a1.500 1.500 0 0 1 1.500 1.500v9a1.500 1.500 0 0 1-1.500 1.500h-17A1.500 1.500 0 0 1 2 16.500v-9A1.500 1.500 0 0 1 3.500 6zM6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14.500h8" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';
  const wideBackText = tr('t.back-to-the-calculator.e381e8', 'Back to the calculator', '電卓に戻る');
  const wideBackBtn = (cls) => el('button', { class: 'btn primary ' + cls, type: 'button', 'aria-label': wideBackText, onclick: () => closeHistWide() }, el('span', { class: 'wh-ico', 'aria-hidden': 'true', html: WIDE_KEYS }), el('span', { class: 'wh-t', text: wideBackText }));
  const wideFoot = el('div', { class: 'wh-foot', hidden: true }, wideBackBtn('wh-back'));
  hsBar.append(el('button', { class: 'btn wh-more', id: 'hist-more', type: 'button', text: '⋯', 'aria-haspopup': 'dialog', 'aria-label': tr('t.history-menu.957d3d', 'History menu', '履歴のメニュー'), onclick: () => historyActions() }), wideBackBtn('wh-low'));
  histEl.before(hsBar);
  $('#status').before(wideFoot);
  $('#btn-hist').setAttribute('aria-expanded', 'false');
  // (the box of the line being edited touched: its keys)
  histEl.addEventListener('focusin', (e) => { if (histWide && e.target.closest('.h-live')) closeHistWide(); });
  function openHistWide() {
    if (histWide) return;
    closeHistSelect();
    if (kept) releaseKept('clear');
    if (exprEl.inputMode === 'text') toggleKeyboard(false);
    if (!varPopEl.hidden) closeVarPop();
    const end = histPinned;
    histWide = true;
    if (end) markDays(true); // (the headings before the change of size, so that the lines are laid out once: 300 lines, on a phone)
    document.body.classList.add('hwide');
    $('#btn-hist').setAttribute('aria-expanded', 'true');
    hsBar.hidden = wideFoot.hidden = false;
    wideLook();
    histEl.tabIndex = -1; // (a screen reader starts at the history, not at a field that is not there; the arrow keys scroll it)
    histEl.focus({ preventScroll: true });
    if (end) histEl.scrollTop = histEl.scrollHeight;
  }
  // back to the calculator. line: the line whose answer or expression was taken (it stays in sight; else the end of the history)
  function closeHistWide(line) {
    if (!histWide) return false;
    closeHistSelect();
    histWide = false;
    wideWatch.disconnect();
    clearTimeout(wide.timer);
    closeHistSearch();
    markDays(true);
    document.body.classList.remove('hwide');
    $('#btn-hist').setAttribute('aria-expanded', 'false');
    hsBar.hidden = wideFoot.hidden = true;
    histEl.removeAttribute('tabindex');
    window.dispatchEvent(new Event('resize')); // (the field and the keys have a size again: fitted, as the phone may have been turned, or the size of the text changed, meanwhile)
    if (autoFolded && keysFolded) foldKeys(false);
    if (line || histEdit) revealHistLine(line || histEdit.h);
    else { histEl.scrollTop = histEl.scrollHeight; histPinned = true; }
    if (!panelStack.length) focusExpr(); // (a panel over it that put something into the field keeps its focus)
    return true;
  }
  // what can be looked for, in the box, or only "Search" where it would be cut (320 px, a long language)
  function wideHint() {
    if (!histWide || !hsInput.offsetWidth) return;
    const long = tr('t.expression-answer-or-note.4daa68', 'Expression, answer or note', '式・答え・メモを検索'), s = getComputedStyle(hsInput), c = document.createElement('canvas').getContext('2d');
    if (c) c.font = s.fontWeight + ' 15px ' + s.fontFamily;
    hsInput.placeholder = c && c.measureText(long).width > hsInput.offsetWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight) - 4 ? tr('t.search.f54fbc', 'Search…', '検索…') : long; // num-ok: draw
  }
  onScreen(9.5, wideHint);
  // ---- the days: a heading before the first line of each day, only while the wide history is open. The days are those of the phone's clock
  // and time zone now: worked out again at midnight and when the app comes back. A line without a time (of an old version, or of a file) has
  // no heading; the pinned lines are in their own place, without days
  const dayNo = (t) => { const d = new Date(t); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }; // num-ok: count (days)
  function dayText(t, today) {
    const back = today - dayNo(t);
    if (back === 0) return tr('t.today.24345a', 'Today', '今日');
    if (back === 1) return tr('t.yesterday.da2483', 'Yesterday', '昨日');
    const d = new Date(t), other = d.getFullYear() !== new Date(clock.now()).getFullYear();
    try {
      // (in the language of the app, as "Today"; the order of the day and the month of the phone's region where it has that language: en-GB)
      const F = wide.dates || (wide.dates = [false, true].map((y) => new Intl.DateTimeFormat((navigator.language || '').split('-')[0] === LANG ? navigator.language : LANG, /** @type {any} */ (Object.assign({ weekday: 'short', month: 'long', day: 'numeric', timeZone: 'UTC' }, y ? { year: 'numeric' } : {})))));
      return F[Number(other)].format(new Date(dayNo(t) * 864e5)); // num-ok: index (the day as it is here: a format made before the time zone changed keeps the one of then)
    } catch (e) { return fmtTime(t / 1000).replace(/\s*\d+[:.]\d+$/, ''); }
  }
  // still: whoever asks puts the history in its place
  function markDays(still) {
    const want = new Map(), today = dayNo(clock.now()); // cache-ok: work (one drawing)
    if (histWide) {
      let last = NaN;
      for (const it of histEl.querySelectorAll(':scope > .h-item')) {
        const t = it._h && !it.hidden ? Number(it._h.t) : 0; // num-ok: count (ms)
        if (!(t > 0) || Number.isNaN(dayNo(t)) || dayNo(t) === last) continue;
        last = dayNo(t);
        want.set(it, dayText(t, today));
      }
    }
    const had = Array.from(histEl.querySelectorAll(':scope > .h-day'));
    if (!want.size && !had.length) return;
    // (the line at the top of the screen stays where it is when a heading comes above it)
    const end = histPinned, top = end ? 0 : histEl.getBoundingClientRect().top;
    const at = end ? null : Array.from(histEl.querySelectorAll('.h-item')).find((x) => x.getBoundingClientRect().bottom > top), y = at ? at.getBoundingClientRect().top : 0;
    let moved = want.size !== had.length;
    for (const x of had) {
      const it = x.nextElementSibling;
      if (it && want.has(it)) { if (x.textContent !== want.get(it)) x.textContent = want.get(it); want.delete(it); } else { x.remove(); moved = true; }
    }
    for (const [it, text] of want) histEl.insertBefore(el('div', { class: 'h-day', role: 'heading', 'aria-level': '2', text }), it);
    if (still || !moved) return;
    if (end) histEl.scrollTop = histEl.scrollHeight;
    else if (at) histEl.scrollTop += at.getBoundingClientRect().top - y;
  }
  // what stands above the lines, for the lines there are now. Also after the history was drawn again (a line deleted, pinned, undone,
  // the older lines): the words of the search go on for the new lines
  function wideLook() {
    wideWatch.disconnect();
    if (!histWide) return;
    if (!history.length) closeHistSearch();
    hsInput.disabled = !history.length;
    hsSel.disabled = !history.length;
    wideHint();
    if (histFiltered()) { drawAllOlder(); filterHistory(); } else markDays();
    wideWatch.observe(histEl, { childList: true });
    clearTimeout(wide.timer);
    const now = clock.now(), d = new Date(now);
    wide.timer = setTimeout(wideLook, Math.max(1000, new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1).getTime() - now + 500));
  }
  // (not for the headings and "No line contains …", which are put there by this part itself)
  const wideWatch = new MutationObserver((ms) => { if (ms.some((m) => [...m.addedNodes, ...m.removedNodes].some((x) => x.nodeType === 1 && !x.matches('.h-day, .h-nohit, .h-steps')))) wideLook(); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') wideLook(); });
