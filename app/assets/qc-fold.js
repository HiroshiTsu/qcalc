// (2.5.0, D-240, K-8) The calculator's keys hidden and shown: the one place that knows whether they are hidden (by), and what hides and shows them.
//   by: '' the keys are there; 'hand' hidden by ⌄ or a swipe down on the band of the tabs; 'scroll' by scrolling back the history (setting "Hide the keys when
//   scrolling back the history"), which brings them back at its end; those hidden by hand stay hidden there.
// Until 2.4.0 this was foldKeys, autoFold, keysBackAtEnd and bindKeySwipes of page/app/0080-elements-1.js, with two marks (keysFolded, autoFolded). The page gives what it knows in io.
(() => {
  'use strict';
  const QC = window.QC = window.QC || {};
  let by = '', io = null;
  const F = QC.fold = {
    get on() { return by !== ''; }, get by() { return by; }, set io(x) { io = x; }, get io() { return io; },
    // (1.16.2, V, the owner's wish of 11-24 21:28: more lines of the history in sight) The keys fold away, and the history
    // takes their room: ⌄ at the end of the tabs, or a swipe down on the top of the keypad (the row of tabs and the top row of
    // keys only: a swipe on the keys stays what it was, and not from the left and right edges, where Android has its back
    // gesture). Folded, a thin bar with ⌃ stays under the field; ⌃, a swipe up on the bar (not from the bottom edge: the home
    // gesture), or a tap on the input field or on the box of a line being edited brings the keys back. It works while a line
    // is edited too. Not kept: the app opened again has its keys (a keypad that does not come back would look broken).
    set(on, why) {
      const kp = io && io.pad();
      if (!kp || F.on === !!on) return;
      const line = io.line(), bar = document.getElementById('kb-bar'), f = document.getElementById('kb-fold'), had = document.activeElement;
      by = on ? why || 'hand' : '';
      if (on) io.hiding();
      kp.classList.toggle('folded', F.on);
      if (bar) bar.hidden = !F.on;
      if (f) f.setAttribute('aria-expanded', String(!F.on));
      // (the focus of a screen reader stays on the button that took the place of the one pressed)
      if (on && had === f && bar) bar.focus({ preventScroll: true });
      else if (!on && had === bar && f) f.focus({ preventScroll: true });
      line(); requestAnimationFrame(line);
    },
    // the history scrolled by a finger, the wheel or a fling. down: towards its end; end: how far it is from it
    scrolled(down, end, high) {
      // (back at the end by scrolling down to it: not when the history, higher with the keys away, holds everything at once)
      if (F.on) { if (by === 'scroll' && down && end < 2) F.atEnd(); return; }
      // ((1.18.2) only going back: the fling that brought the keys back at the end goes on a little after the history grew shorter by
      // their room, more than a screen from the end again, and folded them at once, back and forth while it went on)
      if (io.mayScroll() && !down && end >= high) F.set(true, 'scroll');
    },
    // the keys folded by scrolling back brought back at the end of the history, which stays there
    atEnd() { F.set(false); io.stick(); },
    swipes(kp) {
      if (!kp || kp._swipes) return;
      kp._swipes = true;
      let sw = null, noClick = 0;
      const zone = (x) => !!(x && x.closest && (x.closest('#toolbar') || x.closest('.pages-row') || x.closest('#kb-bar')));
      kp.addEventListener('pointerdown', (e) => {
        sw = null;
        if (!zone(e.target) || (e.pointerType === 'mouse' && e.button !== 0)) return;
        if (e.clientX < 24 || e.clientX > window.innerWidth - 24) return; // (the back gesture of Android)
        if (F.on && e.clientY > window.innerHeight - 32) return; // (the home gesture)
        sw = { id: e.pointerId, x: e.clientX, y: e.clientY, target: e.target, on: false };
      }, true);
      kp.addEventListener('pointermove', (e) => {
        if (!sw || e.pointerId !== sw.id || sw.on) return;
        const dx = e.clientX - sw.x, dy = e.clientY - sw.y;
        if (Math.abs(dy) > 24 && Math.abs(dy) > 1.5 * Math.abs(dx) && (F.on ? dy < 0 : dy > 0)) {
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
        if (Math.abs(e.clientY - s.y) > 40) { io.vibrate(); F.set(!F.on); }
      }, true);
      kp.addEventListener('pointercancel', (e) => { if (e.isTrusted && sw && e.pointerId === sw.id) sw = null; }, true);
      kp.addEventListener('click', (e) => { if (performance.now() < noClick) { e.stopPropagation(); e.preventDefault(); } }, true);
    }
  };
})();
