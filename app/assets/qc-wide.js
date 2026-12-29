// (2.4.0, K-4, D-236) The wide history: 🕘 opens the history over the whole screen. The keys and the field make room for it (style.css, body.hwide); the box to search in, "Select" and ⋯ (what the
// menu of 🕘 had until 2.3.1) stand above it, and "Back to the calculator" under it, beside ⋯ where the screen is low. The lines are those of the history as they are drawn already (none is drawn
// again), with the day of their calculation between them. A tap on a line does what it does in the calculator, which comes back with it: what was typed and its caret are as they were.
// What puts something into the field or a box of a form closes it first (exprChanged, insertResult, openForm). The page gives its parts once (start, page/app/0405).
(() => {
  'use strict';
  const QC = window.QC = window.QC || {};
  const KEYS = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M3.500 6h17a1.500 1.500 0 0 1 1.500 1.500v9a1.500 1.500 0 0 1-1.500 1.500h-17A1.500 1.500 0 0 1 2 16.500v-9A1.500 1.500 0 0 1 3.500 6zM6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14.500h8" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';
  let io = null, foot = null, midnight = 0, dates = null;
  const btn = () => document.getElementById('btn-hist'), atEnd = () => io.box.scrollHeight - io.box.scrollTop - io.box.clientHeight < 24, toEnd = () => { io.box.scrollTop = io.box.scrollHeight; };
  // ---- the days: a heading before the first line of each day, only while it is open. The days are those of the phone's clock and time zone now: worked out again at midnight and when the app
  // comes back. A line without a time (of an old version, or of a file) has no heading; the pinned lines are in their own place, without days
  const dayNo = (t) => { const d = new Date(t); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }; // num-ok: count (days)
  const dayText = (t) => {
    const now = io.now(), back = dayNo(now) - dayNo(t);
    if (back === 0 || back === 1) return back ? io.say.yesterday : io.say.today;
    const lang = document.documentElement.lang || 'en', other = new Date(t).getFullYear() !== new Date(now).getFullYear();
    // (in the language of the app, as "Today"; the order of the day and the month of the phone's region where it has that language: en-GB)
    dates = dates || [false, true].map((y) => new Intl.DateTimeFormat((navigator.language || '').split('-')[0] === lang ? navigator.language : lang, /** @type {any} */ (Object.assign({ weekday: 'short', month: 'long', day: 'numeric', timeZone: 'UTC' }, y ? { year: 'numeric' } : {}))));
    return dates[other ? 1 : 0].format(new Date(dayNo(t) * 864e5)); // (the day as it is here: a format made before the time zone changed keeps the one of then)
  };
  // still: whoever asks puts the history in its place
  function days(still) {
    if (!io) return;
    const box = io.box, want = new Map(); // cache-ok: work (one drawing)
    let last = NaN;
    if (wide.on) for (const it of box.querySelectorAll(':scope > .h-item')) {
      const t = it._h && !it.hidden ? Number(it._h.t) : 0; // num-ok: count (ms)
      if (!(t > 0) || Number.isNaN(dayNo(t)) || dayNo(t) === last) continue;
      last = dayNo(t);
      want.set(it, dayText(t));
    }
    const had = Array.from(box.querySelectorAll(':scope > .h-day'));
    if (!want.size && !had.length) return;
    // (the line at the top of the screen stays where it is when a heading comes above it)
    const end = !still && atEnd(), top = still || end ? 0 : box.getBoundingClientRect().top;
    const at = still || end ? null : Array.from(box.querySelectorAll('.h-item')).find((x) => x.getBoundingClientRect().bottom > top), y = at ? at.getBoundingClientRect().top : 0;
    let moved = want.size !== had.length;
    for (const x of had) {
      const it = x.nextElementSibling;
      if (it && want.has(it)) { if (x.textContent !== want.get(it)) x.textContent = want.get(it); want.delete(it); } else { x.remove(); moved = true; }
    }
    for (const [it, text] of want) box.insertBefore(io.el('div', { class: 'h-day', role: 'heading', 'aria-level': '2', text }), it);
    if (still || !moved) return;
    if (end) toEnd(); else if (at) box.scrollTop += at.getBoundingClientRect().top - y;
  }
  // the row above the lines. With the large letters of the phone (200 %) "Select" left no room for what is typed on a narrow one (0 px in German at 320 px): the box has a row of its own then, as
  // soon as four digits beside × and the number found would not be seen. And what can be looked for, in the box, or only "Search" where it would be cut
  const long = (text, size) => { const s = io.el('span', { class: 'hs-try', text }); s.style.fontSize = size + 'px'; io.bar.append(s); const w = s.getBoundingClientRect().width; s.remove(); return w; }; // (as it is drawn, with the letters of the phone)
  function hint() {
    if (!wide.on || !io.input.offsetWidth) return;
    io.bar.classList.remove('hs-two');
    io.bar.classList.toggle('hs-two', io.input.offsetWidth - 81 < long(io.input.value ? '0000' : '0000 (00)', 16)); // num-ok: draw (81: its picture, × and its edges)
    const s = getComputedStyle(io.input);
    io.input.placeholder = long(io.say.hint, 15) > io.input.offsetWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight) - 4 ? io.say.search : io.say.hint; // num-ok: draw
  }
  // what stands above the lines, for the lines there are now. Also after the history was drawn again (a line deleted, pinned, undone, the older lines): the words of the search go on for the new lines
  function look() {
    watch.disconnect();
    if (!wide.on) return;
    io.unkeep(); // (a calculation that went on when it was opened and is done now: its line is shown here, not kept in the field that is not seen)
    const none = !io.lines().length;
    if (none) io.clear();
    io.input.disabled = io.select.disabled = none;
    hint();
    if (io.filtered()) { io.all(); io.filter(); } else days();
    watch.observe(io.box, { childList: true });
    clearTimeout(midnight);
    const now = io.now(), d = new Date(now);
    midnight = setTimeout(look, Math.max(1000, new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1).getTime() - now + 500));
  }
  // (not for the headings, the next steps and "No line contains …", which come and go by themselves)
  const watch = new MutationObserver((ms) => { if (ms.some((m) => [...m.addedNodes, ...m.removedNodes].some((x) => x instanceof Element && !x.matches('.h-day, .h-nohit, .h-steps')))) look(); });
  const wide = QC.wide = {
    on: false, days, menu: () => { },
    open() {
      if (wide.on || !io) return;
      io.unselect(); io.unkeep(); io.box.keys.away();
      const end = atEnd();
      wide.on = true;
      if (end) days(true); // (the headings before the change of size, so that the lines are laid out once: 300 lines, on a phone)
      document.body.classList.add('hwide');
      btn().setAttribute('aria-expanded', 'true');
      io.bar.hidden = foot.hidden = false;
      look();
      io.box.tabIndex = -1; // (a screen reader starts at the history, not at a field that is not there; the arrow keys scroll it)
      io.box.focus({ preventScroll: true });
      if (end) toEnd();
    },
    // back to the calculator. line: the line whose answer or expression was taken (it stays in sight; else the end of the history). false: it was not open
    close(line) {
      if (!wide.on) return false;
      io.unselect();
      wide.on = false;
      watch.disconnect();
      clearTimeout(midnight);
      io.clear();
      days(true);
      document.body.classList.remove('hwide');
      btn().setAttribute('aria-expanded', 'false');
      io.bar.hidden = foot.hidden = true;
      io.box.removeAttribute('tabindex');
      window.dispatchEvent(new Event('resize')); // (the field and the keys have a size again: fitted, as the phone may have been turned, or the size of the text changed, meanwhile)
      io.box.keys.back();
      const it = io.box.querySelector('.h-item.editing'), h = line || (it && it._h);
      if (h) io.box.reveal(h); else toEnd();
      if (!document.querySelector('.panel.open')) io.focus(); // (a panel over it that put something into the field keeps its focus)
      return true;
    },
    toggle() { if (!wide.close()) wide.open(); },
    start(parts) {
      io = parts;
      const { el, say } = io;
      const back = (cls) => el('button', { class: 'btn primary ' + cls, type: 'button', 'aria-label': say.back, onclick: () => wide.close() }, el('span', { class: 'wh-ico', 'aria-hidden': 'true', html: KEYS }), el('span', { class: 'wh-t', text: say.back }));
      foot = el('div', { class: 'wh-foot', hidden: true }, back('wh-back'));
      io.bar.append(el('button', { class: 'btn wh-more', id: 'hist-more', type: 'button', text: '⋯', 'aria-haspopup': 'dialog', 'aria-label': say.menu, onclick: () => wide.menu() }), back('wh-low'));
      io.box.before(io.bar);
      document.getElementById('status').before(foot);
      btn().setAttribute('aria-expanded', 'false');
      // (the box of the line being edited touched: its keys)
      io.box.addEventListener('focusin', (e) => { if (wide.on && e.target.closest('.h-live')) wide.close(); });
      // (a keyboard: what is typed is a calculation. The calculator is back with its caret before the letter goes in; not in the box to search in, nor while lines are chosen or something is over it)
      document.addEventListener('keydown', (e) => {
        if (!wide.on || e.key.length !== 1 || e.key === ' ' || e.ctrlKey || e.metaKey || e.altKey || e.isComposing || e.target.closest('input, textarea, select, [contenteditable]')) return;
        if (!document.querySelector('body.hselect, #sheet.open, #drawer.open, .panel.open')) wide.close();
      });
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') look(); });
      QC.ui.onScreen(9.5, hint);
    }
  };
})();
