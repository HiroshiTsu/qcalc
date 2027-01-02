// (2.5.0, D-240, K-8) The calculator's keys hidden and shown: the one place that knows whether they are hidden (by), and what hides and shows them.
//   by: '' the keys are there; 'hand' hidden by ⌄ or a swipe down on the band of the tabs; 'scroll' by scrolling back the history (setting "Hide the keys when
//   scrolling back the history"), which brings them back at its end; those hidden by hand stay hidden there.
//   ((2.5.0) by hand: remembered for each of the three screens, Simple, Scientific and Conversion, until QCalc is closed. The same button and the same bar are above and in the place
//   of the keys of a box on a panel, and of the phone's keyboard: qc-keys.js)
// Until 2.4.0 this was foldKeys, autoFold, keysBackAtEnd and bindKeySwipes of page/app/0080-elements-1.js, with two marks (keysFolded, autoFolded). The page gives what it knows in io.
(() => {
  'use strict';
  const QC = window.QC = window.QC || {};
  // ((2.6.0, tidying 5) Why keys are hidden, and what brings them back besides their bar, a swipe up and a touch on what is typed into: all of it is here. An answer about the keys asks
  // this table, not the name of the reason.
  //   keys: of the calculator, or of a box on a panel (or a sheet)   kept: for this screen of the calculator, until QCalc is closed
  //   goes: they come back by themselves, at the end of the history and before the next calculation   boxes: another box reached without a touch (Enter, Tab) has them hidden too
  const WHY = Object.freeze({
    '': Object.freeze({ keys: '', kept: false, goes: false, boxes: false }),
    hand: Object.freeze({ keys: 'calculator', kept: true, goes: false, boxes: false }), // ⌄, a swipe down, back
    scroll: Object.freeze({ keys: 'calculator', kept: false, goes: true, boxes: false }), // the history scrolled back
    box: Object.freeze({ keys: 'panel', kept: false, goes: false, boxes: true }), // ⌄, a swipe down, back, in a box of a panel
    phone: Object.freeze({ keys: 'panel', kept: false, goes: false, boxes: true }) // the phone closed its keyboard there
  });
  let by = '', io = null, place = null;
  const kept = {}; // (the screens whose keys are hidden by hand)
  const KB = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 6h16a1.500 1.500 0 0 1 1.500 1.500v9A1.500 1.500 0 0 1 20 18H4a1.500 1.500 0 0 1-1.500-1.500v-9A1.500 1.500 0 0 1 4 6zM6.500 10h.01M10 10h.01M14 10h.01M17.500 10h.01M8 14.500h8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';
  const DOWN = '<svg class="kbf-v" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';
  const F = QC.fold = {
    WHY, get on() { return by !== ''; }, get by() { return by; }, get goes() { return WHY[by].goes; }, set io(x) { io = x; }, get io() { return io; },
    // (1.16.2, V, the owner's wish of 11-24 21:28: more lines of the history in sight) The keys fold away, and the history
    // takes their room: ⌄ at the end of the tabs, or a swipe down on the top of the keypad (the row of tabs and the top row of
    // keys only: a swipe on the keys stays what it was, and not from the left and right edges, where Android has its back
    // gesture). Folded, a thin bar with ⌃ stays under the field; ⌃, a swipe up on the bar (not from the bottom edge: the home
    // gesture), or a tap on the input field or on the box of a line being edited brings the keys back. It works while a line
    // is edited too. Not kept: the app opened again has its keys (a keypad that does not come back would look broken).
    set(on, why) {
      const kp = io && io.pad();
      if (!kp || F.on === !!on) return;
      const why0 = by, line = io.line(), hist = io.hist, bar = document.getElementById('kb-bar'), f = document.getElementById('kb-fold'), had = document.activeElement;
      by = on ? why || 'hand' : '';
      if (on) { io.hiding(); if (WHY[by].kept) kept[io.screen()] = true; } else delete kept[io.screen()];
      const back = !on && WHY[why0].kept && place && place.high === hist.scrollHeight && Math.abs(place.after - hist.scrollTop) < 1.5 ? place : null, was = { top: hist.scrollTop, after: 0, high: hist.scrollHeight, end: io.atEnd() };
      kp.classList.toggle('folded', F.on); kp.parentElement.classList.toggle('no-keys', F.on); // (with the keys beside the history: it takes their place, style.css)
      if (bar) bar.hidden = !F.on;
      if (f) f.setAttribute('aria-expanded', String(!F.on));
      // (the focus of a screen reader stays on the button that took the place of the one pressed)
      if (on && had === f && bar) bar.focus({ preventScroll: true });
      else if (!on && had === bar && f) f.focus({ preventScroll: true });
      // (the lines seen before the keys were hidden are seen when they are back, unless the history was scrolled meanwhile: near its end it had moved to fill the room of the keys)
      const put = () => { if (back) { hist.scrollTop = back.end ? hist.scrollHeight : back.top; if (on === F.on) io.pin(back.end); } else line(); if (on && place === was) { was.after = hist.scrollTop; was.high = hist.scrollHeight; } };
      place = on ? was : null;
      put(); requestAnimationFrame(put);
    },
    // another of the three screens (0086, kmSync): its keys as they were left there (hidden by scrolling on the one before, by hand here: they stay hidden at the end of the history, ChatGPT 12-30)
    screen() { const on = !!kept[io.screen()]; if (F.on !== on) { const s = io.screen(), k = kept[s]; F.set(on); if (k) kept[s] = true; else delete kept[s]; } else if (on) by = 'hand'; place = null; },
    // the history scrolled by a finger, the wheel or a fling. down: towards its end; end: how far it is from it
    scrolled(down, end, high) {
      // (back at the end by scrolling down to it: not when the history, higher with the keys away, holds everything at once)
      if (F.on) { if (WHY[by].goes && down && end < 2) F.atEnd(); return; }
      // ((1.18.2) only going back: the fling that brought the keys back at the end goes on a little after the history grew shorter by
      // their room, more than a screen from the end again, and folded them at once, back and forth while it went on)
      if (io.mayScroll() && !down && end >= high) F.set(true, 'scroll');
    },
    // the keys folded by scrolling back brought back at the end of the history, which stays there
    atEnd() { F.set(false); io.stick(); },
    // The keys of a box on a panel (qc-keys.js draws them): at, the box whose keys are hidden, and why ('box', 'phone'); busy: its focus is taken away and given back by the page itself
    box: {
      at: null, why: '', busy: false,
      hide(box, why) { F.box.at = box; F.box.why = why; },
      /** no keys hidden any more: the box that had them hidden, or null */
      free() { const b = F.box.at; F.box.at = null; F.box.why = ''; return b; },
      /** box has the focus now. Do its keys stay hidden? touched: it came by a touch; same: it is on the panel of the box whose keys are hidden */
      stays(box, touched, same) { if (!F.box.at || !(F.box.busy || !touched) || !same || !WHY[F.box.why].boxes) return false; F.box.at = box; return true; }
    },
    // the button at the right end of the band above the keys, the bar in their place, and the grip in the middle of both
    grip: () => { const g = document.createElement('span'); g.className = 'kb-grip'; g.setAttribute('aria-hidden', 'true'); return g; },
    button(run, id) {
      const W = io.words, b = io.el('button', { class: 'kb-fold', type: 'button', 'aria-expanded': 'true', 'aria-label': W.hide, html: KB + '<span class="kbf-w"></span>' + DOWN });
      b.querySelector('.kbf-w').textContent = W.short; if (id) b.id = id;
      io.press(b, () => { io.vibrate(); run(); });
      return b;
    },
    bar(run, id) {
      const W = io.words, b = io.el('button', { class: 'kb-bar', type: 'button', hidden: true, 'aria-label': W.show }), pill = io.el('span', { class: 'kb-show', html: KB + '<span></span>' });
      pill.lastChild.textContent = W.show; b.append(F.grip(), pill); if (id) b.id = id;
      io.press(b, () => { io.vibrate(); run(); });
      return b;
    },
    // up and down on the band (at) of a place with keys (kp): hidden: are they, go: hide or show them
    swipes(kp, at, hidden, go) {
      if (!kp || kp._swipes) return;
      kp._swipes = true;
      let sw = null, noClick = 0;
      const zone = (x) => !!(x && x.closest && x.closest(at));
      kp.addEventListener('pointerdown', (e) => {
        sw = null;
        if (!zone(e.target) || (e.pointerType === 'mouse' && e.button !== 0)) return;
        if (e.clientX < 24 || e.clientX > window.innerWidth - 24) return; // (the back gesture of Android)
        if (hidden() && e.clientY > window.innerHeight - 24) return; // (the home gesture)
        sw = { id: e.pointerId, x: e.clientX, y: e.clientY, target: e.target, on: false };
      }, true);
      kp.addEventListener('pointermove', (e) => {
        if (!sw || e.pointerId !== sw.id || sw.on) return;
        const dx = e.clientX - sw.x, dy = e.clientY - sw.y;
        if (Math.abs(dy) > 24 && Math.abs(dy) > 1.5 * Math.abs(dx) && (hidden() ? dy < 0 : dy > 0)) {
          sw.on = true;
          // (the key or tab under the finger is not pressed: its press and its repeat stop)
          const b = sw.target.closest && sw.target.closest('button');
          if (b) b.dispatchEvent(new PointerEvent('pointercancel', { pointerId: e.pointerId, bubbles: false }));
        }
      }, true);
      kp.addEventListener('pointerup', (e) => {
        if (!sw || e.pointerId !== sw.id) return;
        const s = sw;
        sw = null;
        if (!s.on) return;
        e.stopPropagation(); e.preventDefault();
        noClick = performance.now() + 600;
        if (Math.abs(e.clientY - s.y) > 40) { io.vibrate(); go(!hidden()); }
      }, true);
      kp.addEventListener('pointercancel', (e) => { if (e.isTrusted && sw && e.pointerId === sw.id) sw = null; }, true);
      kp.addEventListener('click', (e) => { if (performance.now() < noClick) { e.stopPropagation(); e.preventDefault(); } }, true);
    }
  };
  // a touch on what is typed into brings the keys back, whatever the screen
  document.addEventListener('pointerdown', (e) => { if (by && e.target.closest && e.target.closest('#expr, #mlfield, .h-cell, #convpane input, .cform input, .cform textarea')) F.set(false); });
})();
