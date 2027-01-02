  // ---------------------------------------------------------- elements
  const exprEl = $('#expr');
  wrapScroll(exprEl); // (1.16.3, F1: in a box that scrolls sideways)
  // (1.12.0, 要判断 27 (b) as the author decided: on a screen lower than 600 px the field is drawn lower, and
  // a tap on the padding of its section, above or below it, goes to the field, so that 48 dp stay to touch)
  $('.entry').addEventListener('pointerdown', (e) => { if (e.target === e.currentTarget || (e.target.classList && e.target.classList.contains('parsed-row'))) { e.preventDefault(); exprEl.focus(); } });
  const parsedEl = $('#parsed');
  const previewEl = $('#preview');
  const msgEl = $('#msg');
  const unitEl = $('#unitline'); // (1.18.0, ④)
  const histEl = $('#history');
  // Keep the newest result in view when the history area gets smaller (a long preview, a taller
  // input box, the phone keyboard), unless the history has been scrolled up to read older results.
  let histPinned = true;
  // ((1.17.1, the owner's requests of 11-29 14:28 and 14:43) the line just worked out, kept in the field { h, raw }: its expression
  // stays (gray) with its number, its answer big under it where the preview was; the line is in the history (saved, numbered) but
  // not drawn there until the field is left (keepLine, releaseKept)
  let kept = null;
  // (1.16.0, fix/hist-tap: the last value put in by a tap on an answer { f, before, at, after, end, h }, and the lines whose
  // answers are in the expression { h, text, color }: insertResult, tapMarks)
  let tapRef = null, tapMarks = [];
  let liveRes = null; // (the result under the field)
  let liveCellOn = false, liveComposing = false; // (1.16.2, E2: the caret in the line being edited, not in the field)
  let fromBand = null; // (1.16.2, M1: the band of a new line made from an answer, { h, after: the field just after the tap })
  // (1.16.0, fix/hist-edit-scroll: the line of the history kept in sight for a moment { h, until, run }, revealHistLine; the
  // lines just worked out again, marked for a moment: line → time it ends, flashLines)
  let histReveal = null;
  const histFlash = new Map(); // cache-ok: state (lines flashing on screen)
  // ((1.16.5, the owner's report of 11-28 18:07: the newest line half hidden after =, the last line hidden when the result
  // under the field made it taller) The end stays in sight when the lines change their height after the history was taken
  // there: the boxes of long answers follow the height of the history (fitResultBox, after the ResizeObserver of the history
  // had already gone to the end), ⤢ makes a line a little higher (placeNumbers, a frame later), the next steps, math, a matrix
  // made smaller, the size of the text: each child of the history is watched (keepHistEnd). And only the person's own
  // scrolling (a finger, the mouse, the wheel, the keys, and the fling after them) stops the following of the end: a scroll
  // by the page (the browser keeping a line in place while those above change size, the app) no longer does; the app's own
  // scrolls to a line say so themselves (pinHistHere)
  let histTouching = false, histUserTill = 0;
  // ((1.18.2) the fling: the time until which the history moving by itself is the fling of the finger that lifted (each scroll of it
  // makes it longer), set only when the finger had moved the history (histDragged): the app's own scroll just after a tap is not one)
  let histFlingTill = 0, histDragged = false, histTouchY = null, histTouchLow = 0;
  // ((1.18.2) the keys just brought back at the end of the history (QC.fold.atEnd): the history grows shorter by their room, and the scroll
  // of the finger or of its fling, still going on in the browser, kept its place (the end of the history as it was, 337 px from the
  // new end on 360 × 740), over the app's move to the end. The history stays at its end until that scroll is over: histStickTill,
  // longer with each scroll of it; given up when the finger goes back (down by 16 px from where it was, histStickY), a new touch, or the wheel going back)
  let histStickTill = 0, histStickY = null, histStickT = 0, histFingerY = null, histScrollAt = 0;
  // (to the end once that scroll is over, no finger on the history and no scroll for 100 ms: not against the browser's scroll)
  function stickEnd() {
    clearTimeout(histStickT);
    if (!(performance.now() < histStickTill)) return;
    if (!histTouching && performance.now() - histScrollAt >= 100 && histToEnd() > 0.5) histEl.scrollTop = histEl.scrollHeight;
    histStickT = setTimeout(stickEnd, 60);
  }
  const histToEnd = () => histEl.scrollHeight - histEl.scrollTop - histEl.clientHeight;
  const histUser = () => histTouching || performance.now() < histUserTill;
  function pinHistHere() { histPinned = histToEnd() < 24; }
  // ((1.17.1, item 12 of the list for 1.17, found in 1.16.5) TalkBack scrolls the history with its own gestures, and none of them
  // reaches the page as a touch: a scroll back from the end while neither the lines nor the history changed their height is the
  // person's too (the page's own scrolls come with a change of height, or say where they go themselves: pinHistHere). Until then the
  // history went back to its end when a line changed its height after such a scroll.
  let histLastH = 0, histLastCH = 0, histLastTop = 0;
  histEl.addEventListener('scroll', () => {
    const prevTop = histLastTop;
    const real = histUser(); let user = real;
    if (!user && histEl.scrollHeight === histLastH && histEl.clientHeight === histLastCH && histEl.scrollTop < histLastTop - 1) user = true;
    histLastH = histEl.scrollHeight; histLastCH = histEl.clientHeight; histLastTop = histEl.scrollTop;
    if (performance.now() < histStickTill) { histScrollAt = performance.now(); histStickTill = Math.max(histStickTill, histScrollAt + 400); histPinned = true; stickEnd(); return; }
    if (histToEnd() < 24) { histPinned = true; if (!real && !histReveal && !histEl.gripped && histToEnd() > 0.5 && histToEnd() < 4) histEl.scrollTop = histEl.scrollHeight; } // (2.4.0: a line measured, for a moment 2 px lower, moved the end 2 px out of sight; nobody had scrolled)
    else if (user) histPinned = false;
    if (user && !histTouching) histUserTill = Math.max(histUserTill, performance.now() + 400); // (a fling goes on after the finger)
    // ((1.18.2, RM08, the owner's request of 12-01 09:34) the fling after a finger that moved the history: the history goes on by
    // itself after the finger lifts, and the keys fold or come back by it as by the finger. Until then only a scroll with the finger
    // on the history counted: a quick fling back to the end, the finger lifted at once, left the keys folded at the end)
    const fling = !histTouching && performance.now() < histFlingTill;
    if (fling) histFlingTill = performance.now() + 400;
    if (user && (histTouching || histWheel || fling)) QC.fold.scrolled(histEl.scrollTop > prevTop + 0.5, histToEnd(), histEl.clientHeight);
  }, { passive: true });
  // ((next version, the owner's choice of 12-04 15:10, plan A) the thin shadow at the top of the history while it is scrolled down
  // (style.css .history.scrolled::before): a passive listener that only compares and sets the class when it changes; markHistScrolled
  // also after the history is drawn again (a scroll that the page's own changes make comes as a scroll event too)
  let histScrolled = false;
  function markHistScrolled() {
    const s = histEl.scrollTop > 0.5;
    if (s !== histScrolled) { histScrolled = s; histEl.classList.toggle('scrolled', s); }
  }
  histEl.addEventListener('scroll', markHistScrolled, { passive: true });
  // ((1.17.1, the owner's request of 11-29 16:03 (C④), setting "Hide the keys when scrolling back the history", on at first) The
  // history scrolled back with a finger (or the wheel) more than a screen above the newest answer: the keys fold away, as with ⌄
  // of 1.16.2, and the history takes their room. They come back at the end of the history (scrolled back to it), with a tap on
  // the field, ⌃, or an answer of the history put into the field. Not for the app's own scrolls (a line found by the search, the
  // line being edited brought into sight), not while a line is edited, lines are chosen or searched, not with the phone's
  // keyboard, and not in landscape or with two columns (the keys take no room from the history there). Folded by hand (⌄), the
  // keys stay folded at the end of the history, as before.
  let histWheel = false, histWheelT = 0; histEl.keys = { away: () => { if (exprEl.inputMode === 'text') toggleKeyboard(false); }, back: () => { if (QC.fold.goes) QC.fold.set(false); } }; // ((2.4.0, K-4) for the wide history, qc-wide.js)
  histEl.addEventListener('wheel', () => { histWheel = true; clearTimeout(histWheelT); histWheelT = setTimeout(() => { histWheel = false; }, 500); }, { passive: true });
  const TWO_COLS = '(min-width: 600px) and (min-height: 300px), (orientation: landscape) and (min-width: 480px) and (max-height: 599px)';
  // (QC.fold, qc-fold.js: the keys hidden and shown; here what it asks of the page)
  QC.fold.io = {
    pad: () => $('#keypad'), hist: histEl, vibrate, el, press: bindPress, screen: () => KM.now, atEnd: () => histPinned, pin: (on) => { histPinned = on; },
    words: { hide: tr('t.hide-the-keys.a78927', 'Hide the keys', 'キーを隠す'), short: tr('t.hide.34d8b6', 'Hide', '隠す'), show: tr('t.show-the-keys.3cfd5a', 'Show the keys', 'キーを出す') },
    hiding: () => { closeVarPop(); if (exprEl.inputMode === 'text') toggleKeyboard(false); }, // (the phone's keyboard too)
    mayScroll: () => !(S.fold_scroll === false || histEl.gripped || histEdit || histSel || QC.wide.on || histFiltered() || pinchBusy() || exprEl.inputMode === 'text' || window.innerWidth > window.innerHeight || window.matchMedia(TWO_COLS).matches),
    line: () => { const pinned = histPinned; return () => { if (histEdit && history.indexOf(histEdit.h) >= 0) revealHistLine(histEdit.h); else if (pinned) histEl.scrollTop = histEl.scrollHeight; }; },
    stick: () => { histPinned = true; histStickY = histTouching ? histFingerY : null; histStickTill = performance.now() + 600; stickEnd(); } // (histStickTill: it stays at the end)
  };
  histEl.addEventListener('touchstart', (e) => { histTouching = true; histDragged = false; histFlingTill = 0; histStickTill = 0; histTouchY = histTouchLow = histFingerY = e.touches && e.touches.length ? e.touches[0].clientY : null; }, { passive: true });
  // ((1.18.2) the finger moved on the history, more than a tap moves (16 px: beyond it the browser takes no tap): what goes on after it
  // lifts is its fling. The moves, not the scrolls: a quick flick can lift the finger before the first scroll of it comes.
  // And the keys folded by scrolling back, with the history at its end: the finger pushing on towards the end (up by 16 px from the
  // lowest place it reached) brings them back, as reaching the end would. A history scrolled back a little more than a screen came to
  // its end when the keys folded (it grows by their room), and the keys could not be brought back by scrolling to the end)
  histEl.addEventListener('touchmove', (e) => {
    if (histTouchY === null || !e.touches || e.touches.length !== 1) return;
    const y = e.touches[0].clientY;
    histFingerY = y;
    if (Math.abs(y - histTouchY) > 16) histDragged = true;
    histTouchLow = Math.max(histTouchLow, y);
    if (histStickTill && histStickY !== null && y - histStickY > 16) histStickTill = 0;
    if (QC.fold.goes && histTouchLow - y > 16 && histToEnd() < 2) QC.fold.atEnd();
  }, { passive: true });
  // ((1.17.1, item 12) what grew while a finger was on the history (keepHistEnd waits for it) is followed when it lifts, if the end
  // was still followed: a touch that did not scroll)
  const histTouchEnd = (e) => { if (!e.touches || !e.touches.length) { histTouching = false; histUserTill = performance.now() + 400; histFlingTill = histDragged ? performance.now() + 400 : 0; histDragged = false; keepHistEnd(); } };
  histEl.addEventListener('touchend', histTouchEnd, { passive: true });
  histEl.addEventListener('touchcancel', histTouchEnd, { passive: true });
  histEl.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse') { histTouching = true; window.addEventListener('pointerup', () => { histTouching = false; histUserTill = performance.now() + 400; }, { once: true }); } }, { passive: true });
  histEl.addEventListener('wheel', (e) => { histUserTill = performance.now() + 400; if (e.deltaY < 0) histStickTill = 0; }, { passive: true });
  histEl.addEventListener('keydown', () => { histUserTill = performance.now() + 600; }, { passive: true });
  function keepHistEnd() {
    if (histTouching || !histEl.clientHeight) return;
    if (histReveal && performance.now() < histReveal.until) { histReveal.run(); return; }
    if (histPinned && histToEnd() > 0.5) histEl.scrollTop = histEl.scrollHeight;
  }
  if (window.ResizeObserver && window.MutationObserver) {
    const ro = new ResizeObserver(() => keepHistEnd());
    const watch = (n) => { if (n.nodeType === 1) ro.observe(n); };
    new MutationObserver((ms) => { for (const m of ms) m.addedNodes.forEach(watch); }).observe(histEl, { childList: true });
    histEl.childNodes.forEach(watch);
    // ((2.4.0) and when only its box grows shorter, the field under it higher by a line or by 2 px: the end of the last line was then under the field. Not against a fling: stickEnd)
    new ResizeObserver(() => { if (!(performance.now() < histStickTill)) keepHistEnd(); }).observe(histEl);
  }
  // (1.16.2, Z and Z2, the owner's wishes of 11-24 21:32 and 21:34) Two fingers spread or pinched on the history make the text
  // of the history larger or smaller; on the input field and the result, the text of those (the keys keep their size; the
  // box of a line being edited goes with the history). While the fingers move, "History text 120%" shows; the size is kept
  // when they lift, and the setting "Text size" shows it as "Custom (120%)" (Normal there goes back). From 80 % up to what
  // the phone's text size leaves under 1.8 times, continuously (Z3). Touch events, so that the second finger stops the
  // scrolling; one finger scrolls, taps and holds as before, and nothing of a pinch is a tap or a long touch (pinchBusy).
  // The page itself does not zoom (the viewport). Not on the keypad (its swipes) nor on the panels (their own fingers).
  let pinch = null, pinchDone = -1e9, pinchTipTimer = null;
  const pinchBusy = () => !!pinch || performance.now() - pinchDone < 400;
  const pinchTip = el('div', { class: 'pinch-tip', 'aria-hidden': 'true', hidden: true });
  document.body.append(pinchTip);
  function pinchApply(which, f) {
    const mid = histEl.scrollHeight ? (histEl.scrollTop + histEl.clientHeight / 2) / histEl.scrollHeight : 1, pinned = histPinned;
    setTextFactor(which, f);
    applyTextSize();
    // (the history stays where it was: at its end, or around its middle)
    if (pinned) histEl.scrollTop = histEl.scrollHeight;
    else histEl.scrollTop = mid * histEl.scrollHeight - histEl.clientHeight / 2;
    if (histEdit && history.indexOf(histEdit.h) >= 0) syncLiveRow();
  }
  // ((1.17.1, item 14 of the list for 1.17, found in 1.16.5) answers of 200,000 digits in the history: each step of the fingers laid
  // all their digits out again (0.3 s a step on a phone). While the fingers move, the long answers keep the size they had (the others
  // follow at once, as before); they take the new size once, when the fingers lift. Answers shorter than LONG_PINCH are not touched.
  const LONG_PINCH = 20000;
  function freezeLong() {
    const out = [];
    for (const r of histEl.querySelectorAll(':scope > .h-item .h-res')) {
      if (r.textContent.length < LONG_PINCH) continue;
      r.style.fontSize = getComputedStyle(r).fontSize;
      out.push(r);
    }
    return out;
  }
  function thawLong(list) { for (const r of list || []) if (r.isConnected) r.style.fontSize = ''; }
  function bindPinch(zone, which) {
    const dist = (l) => Math.hypot(l[0].clientX - l[1].clientX, l[0].clientY - l[1].clientY);
    zone.addEventListener('touchstart', (e) => {
      if (pinch || e.touches.length !== 2 || !Array.from(e.touches).every((x) => zone.contains(x.target))) return;
      const f0 = which === 'h' ? textFactor(S.text_size_h, S.text_custom_h) : textFactor(S.text_size, S.text_custom);
      pinch = { which, d0: dist(e.touches) || 1, f0, f: f0, two: true, frozen: which === 'h' ? freezeLong() : [] };
      if (e.cancelable) e.preventDefault();
    }, { passive: false });
    zone.addEventListener('touchmove', (e) => {
      if (!pinch || pinch.which !== which) return;
      if (e.cancelable) e.preventDefault();
      if (!pinch.two || e.touches.length < 2) return;
      const f = clampText(Math.round(pinch.f0 * dist(e.touches) / pinch.d0 * 100) / 100); // (Z3: continuous, to 1 %)
      clearTimeout(pinchTipTimer);
      pinchTip.textContent = which === 'h' ? trf('t.history-text.704d60', 'History text {0}%', '履歴の文字 {0}%', Math.round(f * 100)) : trf('t.input-text.6f0a34', 'Input text {0}%', '入力欄の文字 {0}%', Math.round(f * 100));
      pinchTip.hidden = false;
      if (f !== pinch.f) { pinch.f = f; pinchApply(which, f); }
    }, { passive: false });
    const end = (e) => {
      if (!pinch || pinch.which !== which) return;
      if (pinch.two && e.touches.length < 2) { pinch.two = false; thawLong(pinch.frozen); pinch.frozen = []; saveSettings(); pinchTipTimer = setTimeout(() => { pinchTip.hidden = true; }, 900); }
      if (e.touches.length === 0) { pinch = null; pinchDone = performance.now(); }
    };
    zone.addEventListener('touchend', end);
    zone.addEventListener('touchcancel', end);
  }
  bindPinch(histEl, 'h');
  bindPinch($('.entry'), 'e');
  // ((1.16.5) the lines are made to fit again only when the history is wider or narrower (the phone turned, a window): when it
  // is only higher or lower (the field, the keys, the phone's keyboard), nothing of their width changes; ⤢ is placed again)
  let histFitW = -1;
  if (window.ResizeObserver) new ResizeObserver(() => {
    if (histEl.clientWidth !== histFitW) { histFitW = histEl.clientWidth; fitMatrices(histEl); } else placeNumbers();
    // (1.16.0, fix/hist-edit-scroll: a line being kept in sight is kept there, not the end of the history)
    if (histReveal && performance.now() < histReveal.until) histReveal.run();
    else { histReveal = null; if (histPinned) histEl.scrollTop = histEl.scrollHeight; }
  }).observe(histEl);
  // (a finger or a wheel on the history: it is the person's to scroll from then on)
  for (const ev of ['pointerdown', 'wheel', 'touchstart']) histEl.addEventListener(ev, () => { histReveal = null; }, { passive: true });

  // ============================================================ keypad
  // a fraction: numerator and denominator as boxes to fill in (a selection becomes the numerator)
  const FRACTION = '(□)/(□)';
  const PAGES = {
    get sym() { return symPage(); }, get easy() { return KM_KEYS(); }, // ((2.2.0, D-054 S2) made when shown: symPage below; (2.3.0) Simple: 0086
    num: [
      ['(', { ins: '(' }], [')', { ins: ')' }], ['%', { ins: '%' }], ['⌫', { act: 'del', cls: 'ctl', repeat: true }], ['AC', { act: 'clear', cls: 'ctl' }],
      ['7'], ['8'], ['9'], ['÷', { ins: '÷', op: true, cls: 'op has-more', long: () => insert(FRACTION, 0, false), hint: 'a/b', title: tr('t.divide-touch-and-hold-for-a.ce3604', 'Divide (touch and hold for a fraction □/□)', '割る（長押しで分数 □/□）') }], ['xʸ', { ins: '^', op: true, cls: 'op' }],
      ['4'], ['5'], ['6'], ['×', { ins: '×', op: true, cls: 'op' }], ['√', { ins: '√()', back: 1, cls: 'op' }],
      ['1'], ['2'], ['3'], ['−', { ins: '−', cls: 'op' }], ['π', { ins: 'π', cls: 'op' }],
      ['0'], ['.'], ['E', { ins: 'E', label: '×10ⁿ', small: true }], ['+', { ins: '+', op: true, cls: 'op' }], ['=', { act: 'eq', cls: 'eq' }]
    ],
    fn: [
      ['sin', { ins: 'sin()', back: 1 }], ['cos', { ins: 'cos()', back: 1 }], ['tan', { ins: 'tan()', back: 1 }], ['⌫', { act: 'del', cls: 'ctl', repeat: true }], ['AC', { act: 'clear', cls: 'ctl' }],
      ['asin', { ins: 'asin()', back: 1 }], ['acos', { ins: 'acos()', back: 1 }], ['atan', { ins: 'atan()', back: 1 }], ['ln', { ins: 'ln()', back: 1 }], ['log', { ins: 'log10()', back: 1, label: 'log₁₀' }],
      ['x²', { ins: '^2', op: true }], ['x⁻¹', { ins: '^(−1)', op: true }], ['∛', { ins: 'cbrt()', back: 1 }], ['eˣ', { ins: 'exp()', back: 1 }], ['n!', { ins: '!', op: true }],
      ['|x|', { ins: 'abs()', back: 1 }], ['e', { ins: 'e' }], ['i', { ins: 'i' }], ['°', { ins: '°' }],
      ['a/b', { ins: FRACTION, html: '<span class="fk"><i>□</i><i>□</i></span>', cls: 'fn' }],
      ['solve', { form: 'solve', ins: 'solve()', back: 1 }], ['∫', { form: 'int', ins: 'integrate(□)' }], ['d/dx', { form: 'diff', ins: 'diff(□)' }], ['Σ', { form: 'sum', ins: 'sum(□, □, □)' }], ['=', { act: 'eq', cls: 'eq' }]
    ],
    // analysis: derivatives, integrals, limits, sums and products, differential equations.
    // These keys open a form (form, see "calculus forms") with the boxes laid out as the mathematics
    // is written; in a box of a form they type the template (ins) instead, with □ for each box.
    calc: [
      ['d/dx', { form: 'diff', ins: 'diff(□)' }], ['d²/dx²', { form: 'diff', init: { n: '2' }, ins: 'diff(□, x, 2)', cls: 'fn sm' }], ['∂/∂y', { form: 'diff', init: { v: 'y' }, ins: 'diff(□, y)' }], ['⌫', { act: 'del', cls: 'ctl', repeat: true }], ['AC', { act: 'clear', cls: 'ctl' }],
      ['∫', { form: 'int', ins: 'integrate(□)' }], ['∫ₐᵇ', { form: 'int', init: { focus: 'a', order: ['a', 'b', 'f', 'v'] }, ins: 'integrate(□, □, □)', html: '∫<sub>a</sub><sup>b</sup>' }], ['lim', { form: 'lim', ins: 'limit(□, □)' }], ['Σ', { form: 'sum', ins: 'sum(□, □, □)' }], ['Π', { form: 'prod', ins: 'product(□, □, □)' }],
      ['dsolve', { form: 'dsolve', ins: 'dsolve(diff(y, x) = □)', cls: 'fn sm' }], ['taylor', { form: 'taylor', ins: 'taylor(□, x, 0, 5)', cls: 'fn sm' }], ['solve', { form: 'solve', ins: 'solve()', back: 1 }], ['∞', { ins: '∞' }], ['y', { ins: 'y' }],
      ['(', { ins: '(' }], [')', { ins: ')' }], ['xʸ', { ins: '^', op: true, cls: 'op' }], ['√', { ins: '√()', back: 1, cls: 'op' }], ['π', { ins: 'π', cls: 'op' }],
      ['sin', { ins: 'sin()', back: 1 }], ['ln', { ins: 'ln()', back: 1 }], ['e', { ins: 'e' }], [tr('t.more.ccd7d1', 'more…', 'ほか…'), { act: 'more', cls: 'fn sm' }], ['=', { act: 'eq', cls: 'eq' }]
    ],
    // matrices and vectors: [1, 2; 3, 4] is typed without leaving the page (digits, brackets, ";"
    // between rows; the "," between elements is in the row of keys above)
    // "▦" opens the matrix form (a grid of cells); det, Aᵀ and A⁻¹ open it too when the input field
    // is empty, with that calculation chosen (formEmpty), and otherwise type the function
    mat: [
      ['▦', { form: 'mat', cls: 'fn mxk', label: tr('t.matrix.3e5fc4', '▦ Matrix', '▦ 行列') }], ['[', { ins: '[' }], [']', { ins: ']' }], ['⌫', { act: 'del', cls: 'ctl', repeat: true }], ['AC', { act: 'clear', cls: 'ctl' }],
      ['7'], ['8'], ['9'], ['det', { ins: 'det()', back: 1, form: 'mat', formEmpty: true, init: { op: 'det' } }], ['Aᵀ', { ins: 'transpose()', back: 1, html: 'A<sup>T</sup>', form: 'mat', formEmpty: true, init: { op: 'tr' } }],
      ['4'], ['5'], ['6'], ['A⁻¹', { ins: '^(−1)', op: true, form: 'mat', formEmpty: true, init: { op: 'inv' } }], ['×', { ins: '×', op: true, cls: 'op' }],
      ['1'], ['2'], ['3'], ['−', { ins: '−', cls: 'op' }], ['+', { ins: '+', op: true, cls: 'op' }],
      ['0'], ['.'], [';', { ins: '; ' }], [tr('t.more.ccd7d1', 'more…', 'ほか…'), { act: 'more', cls: 'fn sm' }], ['=', { act: 'eq', cls: 'eq' }]
    ],
    // ((1.22.0, 6, the owner's request of 12-05) the programmer's page: six keys in a row. The bit operations are the engine's
    // (&, |, xor, ~, << and >>, as typed); the digits and A–F are typed in the base chosen in the band above the keys (0x…, 0b…, 0o…
    // put in front of a number: the expression says itself what it is, in the history too); the band shows the answer in 2, 8, 10
    // and 16 with the bits, in the width and sign chosen (PROG). ÷ and mod are on the page 123)
    prog: [
      ['AND', { ins: ' & ', op: true, cls: 'fn sm', title: tr('t.bitwise-and.18d350', 'Bitwise AND (&)', 'ビットごとの AND（&）') }], ['OR', { ins: ' | ', op: true, cls: 'fn sm', title: tr('t.bitwise-or.82b528', 'Bitwise OR (|)', 'ビットごとの OR（|）') }],
      ['XOR', { ins: ' xor ', op: true, cls: 'fn sm', title: tr('t.bitwise-exclusive-or-xor.5fde48', 'Bitwise exclusive OR (xor)', 'ビットごとの排他的論理和（xor）') }], ['NOT', { ins: '~', cls: 'fn sm', title: tr('t.bitwise-not-every-bit-turned.a9607a', 'Bitwise NOT: every bit inverted (~)', 'ビットの反転 NOT（~）') }],
      ['⌫', { act: 'del', cls: 'ctl', repeat: true }], ['AC', { act: 'clear', cls: 'ctl' }],
      ['<<', { ins: ' << ', op: true, cls: 'fn', title: tr('t.shift-left.114670', 'Shift left (<<)', '左シフト（<<）') }], ['>>', { ins: ' >> ', op: true, cls: 'fn', title: tr('t.shift-right.7e5213', 'Shift right (>>)', '右シフト（>>）') }],
      ['(', { ins: '(' }], [')', { ins: ')' }], ['A', { hex: 1 }], ['B', { hex: 1 }],
      ['7', { dig: 1 }], ['8', { dig: 1 }], ['9', { dig: 1 }], ['×', { ins: '×', op: true, cls: 'op' }], ['C', { hex: 1 }], ['D', { hex: 1 }],
      ['4', { dig: 1 }], ['5', { dig: 1 }], ['6', { dig: 1 }], ['−', { ins: '−', cls: 'op' }], ['E', { hex: 1 }], ['F', { hex: 1 }],
      ['1', { dig: 1 }], ['2', { dig: 1 }], ['3', { dig: 1 }], ['0', { dig: 1 }], ['+', { ins: '+', op: true, cls: 'op' }], ['=', { act: 'eq', cls: 'eq' }]
    ]
  };
  // the pages of the keypad: [id, label of the tab, name for screen readers, category of the function list for "more…"]
  const PAGE_TABS = [
    ['num', '123', tr('t.digit-and-arithmetic-keys.9b437d', 'Digit and arithmetic keys', '数字と四則演算のキー'), ''], ['fn', tr('t.functions.2b961d', 'Functions', '関数'), tr('t.function-keys.00a7f2', 'Function keys', '関数のキー'), ''],
    ['calc', tr('t.calculus.c0b95d', 'Calculus', '解析'), tr('t.calculus-keys-derivatives.001317', 'Calculus keys (derivatives, integrals, limits)', '解析（微分・積分・極限）のキー'), 'Calculus'],
    ['mat', tr('t.matrix.58947e', 'Matrix', '行列'), tr('t.matrix-and-vector-keys.c1d5a1', 'Matrix and vector keys', '行列・ベクトルのキー'), 'Matrices & Vectors'],
    ['sym', '≦∈α', tr('t.symbol-keys-by-field.78b089', 'Symbol keys by field: relations, sets, logic, calculus, Greek letters and more', '分野ごとの記号のキー：関係・集合・論理・解析・ギリシャ文字など'), ''],
    ['prog', tr('t.bits.a36a25', 'Bits', 'ビット'), tr('t.programmer-keys-bits.e4bfa0', 'Programmer keys: bits, hexadecimal, AND, OR, shifts', 'プログラマー向けのキー：ビット・16 進・AND・OR・シフト'), '']
  ];
  // letters for variables: touch and hold the x key to choose one (also offered in a form's variable box).
  // libqalculate knows x, y, z and n as variables; other single letters are names of units or constants
  // (t is the tonne, c the speed of light, θ the Heaviside function), so they are typed with a
  // backslash, which makes them plain unknowns: \t. Results show them without it.
  const VAR_LETTERS = ['y', 'z', 'n', 't', 'a', 'b', 'c', 'k', 'θ'];
  const PLAIN_VARS = ['x', 'y', 'z', 'n'];
  const varText = (l) => (PLAIN_VARS.indexOf(l) >= 0 || l[0] === '\\' ? l : '\\' + l);
  const TOOLBAR = [
    ['x', { ins: 'x', long: () => openVarPop(), cls: 'has-more', hint: 'y f(x)', title: tr('t.x-touch-and-hold-for-f-x-y-z.3c7b2c', 'x (touch and hold for f(x) =, y, z, t and other letters)', 'x（長押しで f(x) = と、y・z・t などの文字）') }], [',', { ins: ', ' }], ['a=b', { ins: ' = ', title: tr('t.equals-sign-for-equations.205cd5', 'Equals sign (for equations)', '等号（方程式の = を入力）') }], ['→', { ins: ' to ', op: true, title: tr('t.convert-units-or-number.57ed85', 'Convert units or number bases (to)', '単位・進数の変換') }],
    ['ans', { ins: 'ans' }], ['⌨', { act: 'kbd', id: 'k-kbd' }], ['◀', { act: 'left', repeat: true }], ['▶', { act: 'right', repeat: true }]
  ];
  // ((1.20.0) the row above the keys with the natural display on (the screen of canvas G; the owner's answer of 12-03 11:10: eight keys
  // as the usual row, 40 to 45 px wide at 320 to 393 px, an exception to the 48 dp; the review of 12-03 16:04: "," and "→" stay, for
  // conversions and functions of two arguments, and √ and xʸ are on the page 123, boxes there too): the usual row with the fraction
  // □/□ in the place of a=b, every other key where it was (a=b: this key touched and held). The fraction's
  // name and small letters are those of a/b)
  const TOOLBAR_NAT = TOOLBAR.map((d) => (d[0] === 'a=b' ? ['a/b', { ins: FRACTION, html: '<span class="fk"><i>□</i><i>□</i></span>', long: () => insert(' = ', 0, false), cls: 'has-more', hint: 'a=b', title: tr('t.fraction-touch-and-hold-for.19fc67', 'Fraction (touch and hold for = of an equation)', '分数（長押しで方程式の =）') }] : d)); // ((2.3.1, D-227) its a=b, touched and held)
  let naturalRow = false; // (the row built by buildKeypad is that of the natural display)
  // ((1.18.0, ⑥) the keys whose touch and hold opens the card of "The math of this calculation"; ÷ and x keep theirs)
  const KEY_CARD = {'a/b': 'frac', '%': 'percent', 'xʸ': 'pow', 'x²': 'pow', 'x⁻¹': 'pow', '√': 'sqrt', '∛': 'cbrt', 'π': 'pi', '|x|': 'abs', 'solve': 'eqlin', 'a=b': 'eqlin', '→': 'units', 'sin': 'sin', 'cos': 'cos', 'tan': 'tan', 'asin': 'asin', 'acos': 'asin', 'atan': 'asin', '°': 'rad', 'log': 'log', 'ln': 'ln', 'e': 'ln', 'eˣ': 'exp', 'n!': 'fact', 'i': 'complex', 'Σ': 'seq', 'd/dx': 'diff', 'd²/dx²': 'diff', '∫': 'int', '∫ₐᵇ': 'int', 'E': 'sci', 'lim': 'limit', '∞': 'limit', 'taylor': 'taylor', 'Π': 'prod', 'dsolve': 'dsolve', '▦': 'matrix', 'Aᵀ': 'matrix', 'det': 'det', 'A⁻¹': 'inverse', '∂/∂y': 'partial'};
  let page = 'num';
  // names of the keys for screen readers
  const KEY_NAMES = JA ? {
    '⌫': '1文字削除', 'AC': 'すべて消去', '◀': 'カーソルを左へ', '▶': 'カーソルを右へ', '⌨': 'キーボードで入力',
    'xʸ': 'べき乗', '√': '平方根', '∛': '立方根', 'E': '×10のべき乗', '÷': '割る', '×': '掛ける', '−': '引く',
    '+': '足す', '=': '計算する', 'π': '円周率パイ', 'x²': '2乗', 'x⁻¹': '逆数', 'n!': '階乗', '|x|': '絶対値',
    'eˣ': 'eのべき乗', '∫': '積分', 'd/dx': '微分', 'Σ': '総和', ',': 'カンマ',
    '°': '度', '%': 'パーセント', '(': '左かっこ', ')': '右かっこ', '.': '小数点',
    'd²/dx²': '2階微分', '∂/∂y': 'yで偏微分', '∫ₐᵇ': '定積分', 'lim': '極限', 'Π': '総乗', 'dsolve': '微分方程式を解く',
    'solve': '方程式を解く', 'taylor': 'テイラー展開', '∞': '無限大', 'ほか…': 'ほかの関数を一覧から選ぶ',
    '[': '左角かっこ（行列の始まり）', ']': '右角かっこ（行列の終わり）', ';': 'セミコロン（行列の行の区切り）',
    'det': '行列式', 'Aᵀ': '転置行列', 'A⁻¹': '逆行列', '▦': '行列を入力する画面を開く', 'a/b': '分数（分子と分母の欄）'
  } : I18N.keys || {
    '⌫': 'Backspace', 'AC': 'Clear all', '◀': 'Cursor left', '▶': 'Cursor right', '⌨': 'Type with the keyboard',
    'xʸ': 'Power', '√': 'Square root', '∛': 'Cube root', 'E': 'Times ten to the power', '÷': 'Divide', '×': 'Multiply', '−': 'Minus',
    '+': 'Plus', '=': 'Calculate', 'π': 'Pi', 'x²': 'Square', 'x⁻¹': 'Reciprocal', 'n!': 'Factorial', '|x|': 'Absolute value',
    'eˣ': 'e to the power', '∫': 'Integral', 'd/dx': 'Derivative', 'Σ': 'Sum', ',': 'Comma',
    '°': 'Degrees', '%': 'Percent', '(': 'Left parenthesis', ')': 'Right parenthesis', '.': 'Decimal point',
    'd²/dx²': 'Second derivative', '∂/∂y': 'Partial derivative with respect to y', '∫ₐᵇ': 'Definite integral', 'lim': 'Limit',
    'Π': 'Product', 'dsolve': 'Solve a differential equation', 'solve': 'Solve an equation', 'taylor': 'Taylor series',
    '∞': 'Infinity', 'more…': 'Choose another function from the list',
    '[': 'Left bracket (start of a matrix)', ']': 'Right bracket (end of a matrix)', ';': 'Semicolon (end of a matrix row)',
    'det': 'Determinant', 'Aᵀ': 'Transpose', 'A⁻¹': 'Inverse matrix', '▦': 'Open the matrix form', 'a/b': 'Fraction (boxes for the numerator and the denominator)'
  };

  /* ((2.3.1, D-196) back to 123 after a key that opens a bracket: the digits come next) */ const backToDigits = () => !dualKeys && S.key_back !== false && !window.matchMedia('(orientation: landscape) and (max-height: 599px)').matches;
  function makeKey(def, inToolbar) {
    let [label, o] = [def[0], def[1] || {}];
    // a decimal comma (setting "Number format", 1.12.0): the "." key types ",", and "," between
    // arguments becomes ";"
    const comma = commaMode;
    if (comma && label === '.') { label = ','; o = Object.assign({}, o, { ins: ',', title: tr('t.decimal-comma.2daba9', 'Decimal comma', '小数点（,）') }); }
    else if (comma && label === ',' && inToolbar) { label = ';'; o = Object.assign({}, o, { ins: '; ', title: tr('t.separator-of-the-arguments.b72bb9', 'Separator of the arguments (;)', '引数の区切り（;）') }); }
    let cls = 'key';
    if (o.cls) cls += ' ' + o.cls;
    else if (!inToolbar && !/^[0-9.,]$/.test(label)) cls += ' fn';
    // ((1.22.0, 7) RPN: = is ENTER)
    if (o.act === 'eq' && rpnKeys && !KM.field()) o = Object.assign({}, o, { label: 'ENTER', small: false, title: tr('t.enter-the-number-onto-the.355368', 'ENTER: the number onto the stack (empty field: X again)', 'ENTER：数をスタックに入れる（空欄なら X をもう一度入れる）') });
    if (o.act === 'eq' && rpnKeys && !KM.field()) cls += ' rpn-enter';
    // ((2.5.1, D-249) the blue = held is the = of an equation, on every page of the keys and in every display; held longer than another key (0.65 s), so that one who presses slowly calculates. Not in Simple (plain), where nothing is solved, nor ENTER)
    if (o.act === 'eq' && !o.plain && !(rpnKeys && !KM.field())) { cls += ' has-more'; o = Object.assign({}, o, { long: () => insert(' = ', 0, false), hint: 'a=b', wait: 650, title: tr('t.calculate-touch-and-hold-for.8a564d', 'Calculate (touch and hold for = of an equation)', '計算する（長押しで方程式の =）') }); }
    const b = el('button', { class: cls, id: o.id, title: o.title, 'aria-label': o.title || KEY_NAMES[label] || label });
    if (o.pop) { b.setAttribute('aria-haspopup', 'true'); b.setAttribute('aria-label', o.title + tr('t.x.ceca32', ': ', '：') + label.replace(/\s*▾$/, '')); } // ((2.3.0, NG-637) that it opens a list, and the field in sight)
    if (o.small) b.append(el('small', { text: o.label }));
    else if (o.html) b.innerHTML = '<span>' + o.html + '</span>'; // a fixed label with <sub>/<sup>, from the tables above
    else b.textContent = o.label || label;
    // ((1.22.0, 6) a digit or a letter A–F of the programmer's page: not in the base chosen, the key is off)
    if ((o.dig || o.hex) && !progDigitOk(label)) { b.classList.add('off'); b.setAttribute('aria-disabled', 'true'); }
    const run = () => {
      if (o.act === 'clear' && QC.stop.key()) { vibrate(); return; } // ((2.6.0) what is being worked out is stopped)
      if ((o.act !== 'clear' || keyTurn.asked() || keyTurn.shut()) && keyTurn.at(run, o.act === 'eq' ? '=' : label)) return; // (AC at once when nothing waits)
      if (o.dig || o.hex) { if (progDigitOk(label)) { vibrate(); progType(label); } return; }
      vibrate();
      if (rpnKeys && !boxed() && !KM.field() && !histEditing() && rpnKey(label, o)) return; // ((1.22.0, 7) an operation of RPN; (2.0.0, 0-C) while a line of the history is edited, the keys type as on any calculator, and ENTER ends the editing)
      // in a form's box the template is typed instead; formEmpty: only when the input field is empty
      // ((1.17.1) after =, a key of a form is a new calculation, as a function typed: the line kept goes back to the history and the
      // form opens empty (not filled in with the expression kept, which a tap on it, then the key, still does))
      if (o.form && !boxed() && (!o.formEmpty || !exprEl.value.trim() || kept)) { if (kept) releaseKept('clear'); openForm(o.form, o.init); }
      else if (o.run) o.run(b, o); // ((2.2.0, D-054 S2) a key of the page of symbols (o: as made for the number format, QRF-48)
      else if (o.act) action(o.act);
      else {
        const nat = naturalKey(label); // ((1.20.0) the natural display: a power, a root … as a box to fill in)
        if (nat) insert(nat, 0, o.op);
        else insert(o.ins !== undefined ? o.ins : label, o.back || 0, o.op); if (o.back === 1 && (page === 'fn' || page === 'calc') && backToDigits() && (mlOn() || /\($/.test(tgt().value.slice(0, tgt().selectionStart || 0)))) setPage('num'); // ((2.3.1, D-196) sin( and the like: the digits come next (Settings, key_back))
      }
    };
    bindPress(b, run, o.repeat, o.long || (KEY_CARD[label] ? () => openCard(KEY_CARD[label]) : null), o.wait);
    // ((1.19.0) the small letters above the key with a theme (html.key-hints): what touching and holding it does, from the same
    // action as bindPress above: its own (o.long, with o.hint: ÷ a/b, x y z t), or else the card of Learn (KEY_CARD). Kept on the
    // key (data-hint); the letters themselves are put in only while a theme shows them (syncKeyHints), so that the keys of the
    // standard look are what they were (their text, their children))
    const hint = o.long ? o.hint : KEY_CARD[label] ? tr('t.learn.b04837', 'Learn', '学ぶ') : null;
    if (hint) { b.dataset.hint = hint; if (!o.long) b.dataset.hintLearn = '1'; }
    if (hint && document.documentElement.classList.contains('key-hints')) addKeyHint(b);
    return b;
  }

  // press handling: keep the caret in the expression field, support key repeat, or another action
  // when the key is touched and held (onLong)
  function bindPress(b, run, repeat, onLong, wait) {
    let timer = null, rep = null, fired = false, viaPointer = false, over = null;
    const stop = () => { clearTimeout(timer); clearInterval(rep); timer = rep = null; b.classList.remove('pressed'); };
    b.addEventListener('pointerdown', (e) => {
      e.preventDefault(); viaPointer = true; clearTimeout(over);
      b.classList.add('pressed');
      fired = false;
      if (repeat) {
        timer = setTimeout(() => { fired = true; run(); rep = setInterval(run, 70); }, 420);
      } else if (onLong) {
        timer = setTimeout(() => { fired = true; b.classList.remove('pressed'); vibrate(); onLong(b); }, wait || 420);
      }
    });
    b.addEventListener('pointerup', (e) => {
      e.preventDefault();
      const was = fired;
      stop();
      QC.press.lifted(b); over = setTimeout(() => { viaPointer = false; }, 700); if (!was) run(); // (NG-650: its click only here)
    });
    b.addEventListener('pointerleave', stop);
    b.addEventListener('pointercancel', () => { viaPointer = false; stop(); });
    b.addEventListener('contextmenu', (e) => e.preventDefault());
    // screen readers (TalkBack), switch access and hardware keyboards send a plain click
    b.addEventListener('click', () => { if (viaPointer) { viaPointer = false; return; } run(); });
  }

  // The letters of the x key (touch and hold): a row of keys above it; one tap types the letter.
  const varPopEl = $('#varpop');
  function openVarPop() {
    const xKey = $('#toolbar .key');
    if (!xKey) return;
    varPopEl.textContent = ''; varPopEl.classList.remove('sym-fields'); // ((2.2.0, S2) the pop-up of the fields was there before
    const row = (list) => varPopEl.append(el('div', { class: 'vp-row' }, ...list.map(([text, name, put, back]) => { const b = el('button', { class: 'key', text, 'aria-label': name }); bindPress(b, () => { vibrate(); closeVarPop(); insert(put(), back, false); }); return b; })));
    // ((2.5.1, D-248) a function defined and used without the phone's keyboard: the first letter that is free, and the user's functions of one letter, with the caret between their brackets)
    const FN = ['f', 'g', 'h', 'p', 'q', 'F', 'G'], sy = QalcCore.symbols, mine = FN.filter((n) => sy.ownFunction(n)), next = FN.find((n) => !sy.ownFunction(n) && !sy.own(n)) || 'f';
    row([[next + '(x) =', trf('t.define-the-function.2fb288', 'Define the function {0}', '関数 {0} を決める', next), () => next + '(x) = ', 0], ...mine.slice(0, 3).map((n) => [n + '( )', trf('t.put-in-the-function.262338', 'Put in the function {0}', '関数 {0} を入れる', n), () => n + '()', 1])]);
    if (!EK.box) varPopEl.firstChild.append(symFindKey(false)); // (the keys of a field of a tool: not over its panel)
    row(VAR_LETTERS.map((l) => [l, l, () => varText(l), 0]));
    varPopEl.hidden = false;
    placeVarPop(xKey);
  }
  function placeVarPop(key) {
    if (!key || !key.isConnected || !key.offsetParent) { closeVarPop(); return; } // (its key is drawn no more: another screen)
    const r = key.getBoundingClientRect(), wide = varPopEl.classList.contains('sym-fields');
    varPopEl._key = key; varPopEl.style.left = (wide ? 6 : Math.max(6, Math.min(r.left, window.innerWidth - varPopEl.offsetWidth - 6))) + 'px';
    varPopEl.style.top = Math.max(6, r.top - varPopEl.offsetHeight - 6) + 'px';
  }
  function closeVarPop() { varPopEl.hidden = true; }
  // ((2.2.0, D-054 S2) the page of symbols: the keys of a field of the ledger (core/src/symbols.ts keysOf), "My symbols" (pinned, then
  // recent) first. ◀ ▶ the field before and after, its name the list of the fields (in the pop-up of the x key); a symbol touched and
  // held is pinned or unpinned. Its state is in the storage (qalc.symfield, qalc.symrecent, qalc.sympins), not in a let of start()
  function symPage() {
    const sy = QalcCore.symbols, F = sy.KEY_FIELDS, lang = document.documentElement.lang, mine = { pins: store.get('qalc.sympins', []), recent: store.get('qalc.symrecent', []) };
    const saved = store.get('qalc.symfield', ''), cur = F.indexOf(saved) > 0 || (saved === 'mine' && sy.keysOf('mine', mine, lang).length) ? saved : sy.keysOf('mine', mine, lang).length ? 'mine' : 'relation';
    // (drawn again: the click that follows the touch would land on the new key under the finger, ▶ twice; swallowed for 400 ms)
    const redraw = () => { const g = EK.box ? EK.nodes.grid : $('#grid'), stop = (e) => { e.stopPropagation(); e.preventDefault(); }; g.addEventListener('click', stop, true); setTimeout(() => g.removeEventListener('click', stop, true), 400); if (EK.box) EK.redraw(); else renderPage(); };
    const go = (f) => { store.persist('qalc.symfield', f); redraw(); }, step = (d) => go(F[(F.indexOf(cur) + d + F.length) % F.length]);
    const use = (k, o) => { if (k.form && !boxed()) { if (kept) releaseKept('clear'); openForm(k.form); } else insert(o && o.ins !== undefined ? o.ins : toDisplay(k.ins), k.back, false); store.persist('qalc.symrecent', sy.used(store.get('qalc.symrecent', []), k.id)); }; // ((QRF-48) as typed in the number format: the key . as "," (makeKey), comb(; ) with ";")
    const pin = (k) => {
      const was = store.get('qalc.sympins', []), now = sy.pinned(was, k.id), on = now.includes(k.id), off = on && sy.pinDropped(was, k.id), gone = off ? sy.keyOf(sy.symbolById(off), lang).label : ''; // ((R-4) the 21st: the oldest comes off, said)
      store.persist('qalc.sympins', now);
      toast(on ? (gone ? trf('t.pinned-to-my-symbols-came.462740', 'Pinned to My symbols: {0}. {1} was removed (20 at most)', '「よく使う記号」に留めました：{0}。20 個までなので {1} を外しました', k.label + ' ' + k.title, gone) : trf('t.pinned-to-my-symbols.1f81ca', 'Pinned to My symbols: {0}', '「よく使う記号」に留めました：{0}', k.label + ' ' + k.title)) : trf('t.unpinned.2bc106', 'Unpinned: {0}', '留めるのをやめました：{0}', k.label + ' ' + k.title), 4000);
      if (cur === 'mine') redraw();
    };
    const keys = sy.keysOf(cur, mine, lang);
    /** @type {Array<[string, Object]>} */
    const page = [['◀', { run: () => step(-1), cls: 'fn sym-nav', title: tr('t.the-field-before.7c971b', 'Previous field', '前の分野') }],
      [sy.fieldName(cur, lang) + ' ▾', { run: (b) => symFields(b, cur, go), cls: 'fn sym-field', pop: true, title: tr('t.choose-a-field-of-symbols.56b3f0', 'Choose a field of symbols', '記号の分野を選ぶ') }],
      ['▶', { run: () => step(1), cls: 'fn sym-nav', title: tr('t.the-field-after.52892b', 'Next field', '次の分野') }], ['⌫', { act: 'del', cls: 'ctl', repeat: true }]];
    return [...page, ...keys.map((k) => [k.label, { run: (b, o) => use(k, o), long: () => pin(k), title: k.title + tr('t.touch-and-hold-to-pin.f2c379', ' (touch and hold to pin)', '（長押しで留める）'), cls: 'fn sym-key' }]),
        // (the page as high as the others, 5 rows: the keys of a short field do not move the field up and down)
      // ((2.2.1, the owner's choice A) the last cell, where = is on the other pages: = works it out (blue, "Calculate"; the = of the relations types it). A field of 20 keys has no free cell
      ...Array.from({ length: Math.max(0, 20 - keys.length) }, (x, i) => (i === 19 - keys.length ? ['=', { act: 'eq', cls: 'eq', title: tr('t.calculate.8e5903', 'Calculate', '計算する') }] : ['', { run: () => {}, cls: 'sym-blank' }]))];
  }
  // ((2.5.1, D-250, the owner on 12-30: "I sometimes struggle to find the right character") every symbol in one list by its field, each with its name, and a box to find it by a part of its name; a tap puts it
  // into the expression. From the fields of the page ≦∈α and from x touched and held
  const symFindKey = (/** @type {boolean} */ words) => { const t = tr('t.find-a-symbol.c2996a', 'Find a symbol', '記号を探す'), b = el('button', { class: 'key', text: words ? '🔍 ' + t : '🔍', 'aria-label': t }); bindPress(b, () => { vibrate(); varPopEl.classList.remove('sym-fields'); closeVarPop(); openSymFind(); }); return b; };
  function openSymFind() {
    panel('symfind', tr('t.find-a-symbol.c2996a', 'Find a symbol', '記号を探す'), (p) => {
      const sy = QalcCore.symbols, lang = document.documentElement.lang, name = tr('t.name-of-a-symbol-such-as.cc9cc8', 'Name of a symbol, such as root', '記号の名前（ルート・角度・以上…）'), out = el('div', { class: 'symfind' }), none = el('div', { class: 'form-hint', role: 'status' });
      const box = /** @type {HTMLInputElement} */ (el('input', { class: 'search', type: 'search', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'search', placeholder: name, 'aria-label': name }));
      const put = (/** @type {any} */ k) => { closePanel(); store.persist('qalc.symrecent', sy.used(store.get('qalc.symrecent', []), k.id)); if (k.form) { openForm(k.form); return; } insert(toDisplay(k.ins), k.back, false); focusExpr(); };
      const grid = (/** @type {any} */ keys) => el('div', { class: 'symfind-grid' }, ...keys.map((/** @type {any} */ k) => el('button', { class: 'symfind-key', type: 'button', 'aria-label': k.label + ' ' + k.title, onclick: () => { vibrate(); put(k); } }, el('b', { text: k.label }), el('small', { text: sy.textIn(sy.symbolById(k.id).name, lang) }))));
      const show = () => {
        const q = box.value.trim(), keys = q ? sy.searchedKeys(q, lang, 60) : []; out.textContent = ''; none.textContent = q && !keys.length ? tr('t.nothing-found-try-another.86b0c2', 'Nothing found. Try another word.', '見つかりません。ほかの言葉で探してください。') : '';
        if (q) { out.append(grid(keys)); return; }
        for (const f of sy.KEY_FIELDS) { const l = sy.keysOf(f, { pins: store.get('qalc.sympins', []), recent: store.get('qalc.symrecent', []) }, lang); if (l.length) out.append(el('div', { class: 'section-title', role: 'heading', 'aria-level': '2', text: sy.fieldName(f, lang) }), grid(l)); }
      };
      box.addEventListener('input', show); p.body.append(box, none, out); p.anew = () => { box.value = ''; show(); p.body.scrollTop = 0; };
    }).anew(); // (opened again: every sign, not the word of last time)
  }
  QC.signFind = openSymFind; // (for the card of what is new)
  // the fields of the page of symbols to choose from, in the pop-up of the x key (a grid of their names)
  function symFields(key, cur, go) {
    const sy = QalcCore.symbols, lang = document.documentElement.lang;
    varPopEl.textContent = '';
    varPopEl.classList.add('sym-fields');
    if (!EK.box) varPopEl.append(symFindKey(true));
    for (const f of sy.KEY_FIELDS) {
      const b = el('button', { class: 'key' + (f === cur ? ' on' : ''), text: sy.fieldName(f, lang), 'aria-pressed': String(f === cur) });
      bindPress(b, () => { vibrate(); varPopEl.classList.remove('sym-fields'); closeVarPop(); go(f); });
      varPopEl.append(b);
    }
    varPopEl.hidden = false;
    placeVarPop(key);
  }
  // a touch anywhere else closes the letters
  onScreen(2, () => { if (!kept) autosize(); }); onScreen(6, fitRpn); onScreen(8, () => { if (!varPopEl.hidden) requestAnimationFrame(() => requestAnimationFrame(() => { if (!varPopEl.hidden) placeVarPop(varPopEl._key); })); }); // (the last: its key is where the parts above leave it)
  document.addEventListener('pointerdown', (e) => { if (!varPopEl.hidden && !varPopEl.contains(e.target)) closeVarPop(); }, true);

  let rpnKeys = false; // ((1.22.0, 7) the keys made with ENTER in the place of =)
  function buildKeypad() {
    rpnKeys = !!S.rpn && rpnAllowed();
    buildMemRow();
    const tb = $('#toolbar'), nat = !!S.natural;
    tb.textContent = '';
    for (const d of (nat ? TOOLBAR_NAT : TOOLBAR)) tb.append(makeKey(d, true));
    // ((2.5.1, D-250) above the phone's keyboard, the signs that it has on another page: ^ ( ) = √ π ÷ ×, the same keys as on the page 123 (style.css: body.kbd))
    const signs = $('#kbdsigns') || tb.parentElement.appendChild(el('div', { id: 'kbdsigns', class: 'kbdsigns', role: 'group', 'aria-label': tr('t.symbols.22ad66', 'Symbols', '記号') })); // (the last of the keypad: the keys of the pages, hidden meanwhile, stay the first of their names)
    signs.textContent = '';
    for (const l of ['xʸ', '(', ')', 'a=b', '√', 'π', '÷', '×']) { const d = l === 'a=b' ? TOOLBAR.find((x) => x[0] === l) : PAGES.num.find((x) => x[0] === l); signs.append(makeKey([l, Object.assign({ cls: 'fn' }, d[1], l === 'xʸ' ? { label: '^' } : l === 'a=b' ? { label: '=' } : {})], true)); }
    tb.classList.toggle('natural', nat);
    naturalRow = nat;
    const tabs = $('#pages');
    tabs.textContent = '';
    for (const [id, label, name] of PAGE_TABS) {
      if (id === 'prog' && !S.prog_keys) continue; // ((1.22.0, 6) the programmer's page only when chosen in the settings)
      // (1.16.3, UX01) the name in a span of its own, which cuts a long one with "…": the tab itself keeps no overflow, so that
      // its touch area (::before, 48 dp high) is not cut
      const b = el('button', { class: 'ptab', id: 'tab-' + id, role: 'tab', 'aria-label': name }, el('span', { class: 'ptab-t', text: label }));
      bindPress(b, () => { vibrate(); setPage(id); });
      tabs.append(b);
    }
    // 1.12.0 (F, 要判断 39 (b), the author's decision): the ⌨ at the end of the tabs, which shows the top row of
    // keys when large text hides it (outside the tab list, for screen readers)
    if (!$('#tb-toggle')) {
      const row = el('div', { class: 'pages-row' });
      tabs.parentNode.insertBefore(row, tabs);
      row.append(tabs);
      const t = el('button', { class: 'tb-toggle', id: 'tb-toggle', text: '⌨', 'aria-controls': 'toolbar', 'aria-expanded': 'false', 'aria-label': tr('t.show-the-row-of-x-ans-the.0e0e76', 'Show the row of x, ans, the arrows and the keyboard', 'x・ans・矢印・キーボードの段を表示'), hidden: true });
      bindPress(t, () => { vibrate(); store.persist('qalc.tbopen', !$('#keypad').classList.contains('tb-open')); applyCompactKeys(); histEl.scrollTop = histEl.scrollHeight; });
      row.append(t);
      // (1.16.2, V) ⌄ at the end of the tabs folds the keys away (QC.fold); ⌃ on the thin bar brings them back
      const f = QC.fold.button(() => QC.fold.set(true), 'kb-fold');
      f.setAttribute('aria-controls', 'keypad'); row.append(QC.fold.grip(), f);
      // ((2.6.0, D-276, NG-1404) the = that works it out, with the phone's keyboard too: the = of the row of signs is the one of an equation, and only Enter calculated)
      const go = el('button', { class: 'kb-eq', id: 'kb-eq', type: 'button', 'aria-label': tr('t.calculate.8e5903', 'Calculate', '計算する') }, el('b', { text: '=' }), el('span', { text: tr('t.calculate.8e5903', 'Calculate', '計算する') })); bindPress(go, () => { vibrate(); action('eq'); }); row.prepend(go);
      $('#keypad').insertBefore(QC.fold.bar(() => QC.fold.set(false), 'kb-bar'), $('#keypad').firstChild);
      QC.fold.swipes($('#keypad'), '#toolbar, .pages-row, #kb-bar', () => QC.fold.on, (hide) => QC.fold.set(hide));
    }
    applyCompactKeys();
    kmBuild(); // ((2.3.0) the band of Simple, Functions and Convert, and the pages drawn (applyDualKeys))
  }
  // ((1.17.1, the owner's request of 11-29 16:03 (C③)) A large screen (a tablet, a foldable opened, a wide window of a Chromebook):
  // 840 dp wide or more, the keys beside the history, and room for two pages of keys with every key 48 dp or more: "123" and the
  // page of functions chosen (Functions, Calculus, Matrix) side by side; the tabs change the functions side only. Otherwise as
  // before. The field and the history stay as they are when the width changes (a split screen, folding): only the keys are drawn again
  let page2 = 'fn', dualKeys = false;
  const DUAL_PAD = 79; // (the padding of the keypad 16, its border 1, the gap between the pages 14, the gaps between the keys 8 × 6)
  function applyDualKeys(again) {
    const W = window.matchMedia('(min-width: 839px)').matches ? window.innerWidth : 0; // (item 46: the width in figures only where it counts, from 840 up: read on a phone, it had the page laid out at the start)
    const twoCol = window.matchMedia('(min-width: 600px) and (min-height: 300px)').matches, low = window.matchMedia('(orientation: landscape) and (max-height: 599px)').matches;
    const keysW = Math.round(Math.min(W * 0.64, Math.max(W * 0.5, 10 * 52 + DUAL_PAD)));
    const on = !KM.alt() && W >= 840 && twoCol && !low && (keysW - DUAL_PAD) / 10 >= 48;
    if (on) document.documentElement.style.setProperty('--keys-w', keysW + 'px');
    if (on === dualKeys) { if (again === true) { renderPage(); updateToolbar(); } return; }
    dualKeys = on;
    document.documentElement.classList.toggle('dual-keys', on);
    let g2 = $('#grid2');
    if (on && !g2) { g2 = el('div', { class: 'grid grid2', id: 'grid2', role: 'group' }); $('#grid').after(g2); }
    if (g2) g2.hidden = !on;
    if (on && PAGES[page] && page !== 'num') page2 = page; // (the page of functions in sight stays in sight)
    renderPage();
    updateToolbar();
    if (histPinned) requestAnimationFrame(() => { histEl.scrollTop = histEl.scrollHeight; });
  }
  window.addEventListener('resize', debounce(applyDualKeys, 150));
  // 1.12.0 (F, 要判断 39 (b), the author's decision): with large text (the phone's text at 130 % or more, or
  // "Extra large") on a phone, the top row of keys (x , a=b → ans ⌨ ◀ ▶) is hidden and shown from the ⌨ at the
  // end of the tabs, so that the history keeps room for a result or two (320 × 640 at 200 %: one result
  // before). A phone: the shorter side of the screen under 600 px (the screen, not the window, so that the
  // phone keyboard opening does not hide the row). Whether the row is shown is remembered (qalc.tbopen).
  function compactKeys() { return textScale() >= 1.3 && Math.min(screen.width || 9999, screen.height || 9999) < 600; }
  function applyCompactKeys() {
    const kp = $('#keypad'), t = $('#tb-toggle');
    if (!kp || !t) return;
    const big = compactKeys(), on = big || lowScreen(), open = on && store.get('qalc.tbopen', false) === true;
    kp.classList.toggle('kb-compact', on);
    kp.classList.toggle('tb-open', open);
    document.documentElement.classList.toggle('big-keys', big);
    try { applyKeyHints(); } catch (e) { } // ((1.19.0) no small letters with the compact keys; at the start the themes come later: applyTheme)
    t.hidden = !on;
    t.setAttribute('aria-expanded', String(open));
    t.classList.toggle('on', open);
  }
  function setPage(id) { kmLeave(true);
    if (dualKeys) { // ((1.17.1, C③) the functions side only; "123" is always in sight)
      if (id === 'num' || page2 === id || !PAGES[id] || (id === 'prog' && (!S.prog_keys || !proGate('prog')))) return;
      page2 = id;
      renderPage();
      updateToolbar();
      return;
    }
    if (page === id || !PAGES[id] || (id === 'prog' && (!S.prog_keys || !proGate('prog')))) return;
    page = id;
    renderPage();
    updateToolbar();
  }
  function renderPage() { QC.offers.update();
    const fill = (g, pg) => {
      g.setAttribute('aria-label', (PAGE_TABS.find((t) => t[0] === (pg === 'easy' ? 'num' : pg)) || [])[2] || ''); // ((2.3.0, NG-637) the keys of Simple and Conversion are figures too)
      g.textContent = '';
      g.classList.toggle('prog-grid', pg === 'prog'); g.classList.toggle('easy-grid', pg === 'easy');
      for (const d of PAGES[pg]) g.append(makeKey(d, false));
    };
    fill($('#grid'), KM.alt() ? 'easy' : dualKeys ? 'num' : page);
    const g2 = $('#grid2');
    if (g2) { if (dualKeys) fill(g2, page2); else { g2.textContent = ''; g2.classList.remove('prog-grid'); } }
    progBand();
    if (document.documentElement.classList.contains('key-hints')) { try { fitKeyHints(); } catch (e) { } } // ((1.19.0) the keys of the page made again)
  }
  function updateToolbar() {
    const cur = dualKeys ? page2 : page;
    for (const [id] of PAGE_TABS) {
      const b = $('#tab-' + id);
      if (b) { b.classList.toggle('on', id === cur); b.setAttribute('aria-selected', String(id === cur)); b.hidden = dualKeys && id === 'num'; }
    }
    const k = $('#k-kbd');
    if (k) k.classList.toggle('on', exprEl.inputMode === 'text');
  }

  // ---- (1.22.0, 6, the owner's request of 12-05) the programmer's page: the band above its keys. The base the digits are typed in
  // (ib: 10, 16, 2, 8), the width of the numbers (w: 8, 16, 32, 64 bits) and signed or unsigned, kept on the phone (qalc.prog). The
  // answer (of the preview, or the line kept after =) is a whole number of the engine; the band shows it in w bits: the lowest w
  // bits, in two's complement when signed, in 16, 10, 8 and 2 (the bits in groups of 4), and says so when it does not fit in w bits.
  // The engine works with the whole number as it is (no wrapping between the steps); the width is that of the answer shown.
  const PROG = Object.assign({ ib: 10, w: 32, signed: true }, store.get('qalc.prog', {}));
  if ([10, 16, 2, 8].indexOf(PROG.ib) < 0) PROG.ib = 10;
  if ([8, 16, 32, 64].indexOf(PROG.w) < 0) PROG.w = 32;
  const PROG_PREFIX = { 16: '0x', 2: '0b', 8: '0o' };
  let progLast = null; const progGen = QalcCore.async.latest('programmer');
  const progOn = () => S.prog_keys && !KM.alt() && (dualKeys ? page2 : page) === 'prog';
  function progDigitOk(ch) {
    const d = parseInt(ch, 16);
    return !(d >= PROG.ib);
  }
  // a digit or A–F: the prefix of the base first when it starts a number (0xF3, 0b1010, 0o17); in a number of that base, the digit
  function progType(ch) {
    const f = tgt();
    const pre = PROG_PREFIX[PROG.ib] || '';
    const before = kept && f === exprEl ? '' : f.value.slice(0, f.selectionStart === null || f.selectionStart === undefined ? f.value.length : f.selectionStart);
    const inNum = PROG.ib === 16 ? /0x[0-9A-Fa-f]*$/.test(before) : PROG.ib === 2 ? /0b[01]*$/.test(before) : PROG.ib === 8 ? /0o[0-7]*$/.test(before) : true;
    insert(pre && !inNum ? pre + ch : ch, 0, false);
  }
  // the whole number of a result of the engine written in base 10 ("243", "−13"), else null (an approximation, a fraction, a unit …)
  function progInt(result, approx) {
    if (approx || result === null || result === undefined) return null;
    const t = String(result).replace(/[\s\u202f\u2009]/g, '').replace(/^−/, '-');
    return /^-?\d{1,90}$/.test(t) ? BigInt(t) : null;
  }
  function progParts(v) {
    const w = BigInt(PROG.w), m = 1n << w, half = m >> 1n, u = ((v % m) + m) % m;
    const grp = (x, n) => x.replace(new RegExp('\\B(?=(?:.{' + n + '})+$)', 'g'), ' ');
    const sv = PROG.signed && u >= half ? u - m : u;
    return {
      fits: PROG.signed ? v >= -half && v < half : v >= 0n && v < m,
      16: grp(u.toString(16).toUpperCase().padStart(PROG.w / 4, '0'), 4), 10: groupedNum(sv.toString()).replace('-', '−'),
      8: u.toString(8), 2: grp(u.toString(2).padStart(PROG.w, '0'), 4).replace(/^((?:[01]{4} ){7}[01]{4}) (?=(?:[01]{4} ){7}[01]{4}$)/, '$1\n'), // (64 bits: two lines of 32)
      copy: { 16: '0x' + u.toString(16).toUpperCase(), 10: sv.toString(), 8: '0o' + u.toString(8), 2: '0b' + u.toString(2) } // ((2.0.0, 0-C) "-13" as a program reads it)
    };
  }
  let progEl = null;
  function progBand() {
    const on = !!progOn();
    if (!on && !progEl) return;
    if (!progEl) {
      progEl = el('div', { class: 'progbar', id: 'progbar', role: 'group', 'aria-label': tr('t.the-answer-in-bits.3546cd', 'The answer in bits', 'ビットで見た答え') });
      $('#grid').before(progEl);
    }
    progEl.hidden = !on;
    if (on) progPaint();
  }
  function progSave() { store.persist('qalc.prog', { ib: PROG.ib, w: PROG.w, signed: PROG.signed }); }
  // ---- (1.22.0, 7, the owner's request of 12-05) RPN, a setting (off at first; QCalc Pro as proposed). ENTER puts the number typed
  // onto a stack (an expression typed is worked out first); + − × ÷ xʸ take the last two values (Y, X), a function the last one (X);
  // with a number in the field it goes onto the stack first, as on a calculator with RPN. The stack is kept by the page and each step
  // is worked out by the engine as an expression ("#4 + 3": a value that came from the history is its line, so that it stays exact),
  // and is a line of the history like any other (usable as #n). The engine has an RPN stack of its own, which the bridge does not reach
  // (that needs the native engine built again). x↔y swaps X and Y, Drop takes X away (with a number typed: the number), ↶ takes the
  // last change of the stack back (the lines of the history stay). The stack is kept on the phone (qalc.rpn).
  // ((2.0.0, 0-A-2, the review of 12-06) a value of the stack is { v, n, t, a, x }: v its answer as shown (at most SHORT_RESULT characters),
  // n and t the number and the time of its line of the history (both must match: "Clear the whole history", a reset or a data file read in
  // start the numbers again at #1, and a value never takes the line that has its number now), a an approximation, x its exact form (the
  // engine's text, at most SHORT_RESULT characters). A value whose line is gone is used as x (3/7 stays 3/7); an approximate value with no
  // exact form as its decimal give or take half a unit of its last digit, so that the answer is ≈ and has no more digits than it had.
  const RPN = { stack: [], undo: [] }; exprEl.gen = QalcCore.async.latest('field'); QalcCore.async.countValue(exprEl, exprEl.gen); // ((2.2.0, A9; CW-3; 2.2.1, stage 2: its lane) the field edited (typed, a key, pasted, an IME, undone, replaced: every change of its text), counted for =, ENTER and IT
  try { const o = store.get('qalc.rpn', null); if (o && Array.isArray(o.stack)) RPN.stack = o.stack.filter((x) => x && typeof x === 'object' && typeof x.v === 'string').map(rpnClean).slice(-50); } catch (e) { }
  // a value of the stack as it may be kept (from the phone: only the fields and kinds the app writes, v and x not too long)
  function rpnClean(x) {
    const it = { v: String(x.v).slice(0, SHORT_RESULT + 1) };
    if (Number.isInteger(x.n) && x.n > 0) it.n = x.n;
    if (Number.isFinite(x.t)) it.t = x.t;
    if (x.a) it.a = true;
    if (typeof x.x === 'string' && x.x && x.x.length <= SHORT_RESULT) it.x = x.x;
    if (Array.isArray(x.w) && x.w.length) it.w = x.w.filter((d) => typeof d === 'string' && d.length <= SHORT_RESULT).slice(0, 50);
    if (Number.isInteger(x.p) && x.p > 0) it.p = x.p;
    return it;
  }
  // the value of a line of the history for the stack
  function rpnItem(h) {
    const r = String(h.result || ''), k = QalcCore.value.ofRow(h), x = k && !h.big ? QalcCore.value.toItem(k) : null;
    const it = { v: r.length > SHORT_RESULT ? r.slice(0, SHORT_RESULT) + '…' : r, n: h.n, t: Number(h.t) || 0 };
    if (h.approx) it.a = true;
    if (x && x.x.length <= SHORT_RESULT) Object.assign(it, x); // (its exact form, or its approximate decimals)
    if (h.prec) it.p = Number(h.prec); // ((2.0.0, 0-B) the digits its line was worked out with)
    return it;
  }
  // the line of the history a value came from, while it is there (its number and its time), or null
  const rpnLine = (it) => (it && it.n ? history.find((h) => h && h.n === it.n && (Number(h.t) || 0) === (Number(it.t) || 0)) || null : null);
  // a line of the history changed in place (edited, its exact form arrived): the values of the stack that are it follow it
  function rpnFill(h) {
    if (!h || !h.n || !RPN.stack.length) return;
    let changed = false;
    for (const it of RPN.stack) if (it.n === h.n && (Number(it.t) || 0) === (Number(h.t) || 0)) { delete it.a; delete it.x; delete it.p; delete it.w; Object.assign(it, rpnItem(h)); changed = true; }
    if (changed) { rpnSave(); rpnPaint(); }
  }
  // ((2.0.0, 0-A-2) Undo of "Clear the whole history": the lines worked out since get new numbers, and the values that are them too
  function rpnRenumber(moves) {
    if (!moves.length) return;
    const fix = (it) => { const m = it && moves.find((x) => x.from === it.n && x.t === (Number(it.t) || 0)); if (m) it.n = m.to; return it; };
    RPN.stack.forEach(fix);
    RPN.undo = RPN.undo.map((s) => { try { return JSON.stringify(JSON.parse(s).map(fix)); } catch (e) { return s; } });
    rpnSave(); rpnPaint();
  }
  const rpnAllowed = () => PRO_GATES.rpn !== 'pro' || hasPro();
  const keyTurn = QC.turn = QC.inTurn((t) => toast(t, 1000)); // ((2.3.0, NG-659) one step at a time; the keys pressed meanwhile wait and come after it, in their order)
  function rpnSave() { store.persist('qalc.rpn', { stack: RPN.stack.slice(-50) }); }
  function rpnSnap() { RPN.undo.push(JSON.stringify(RPN.stack)); if (RPN.undo.length > 30) RPN.undo.shift(); }
  const RPN_BIN = { '+': '+', '−': '−', '×': '×', '÷': '/', 'xʸ': '^' };
  const RPN_POST = { 'x²': '(□)^2', 'x⁻¹': '(□)^(−1)', 'n!': '(□)!', '√': 'sqrt(□)', '%': '(□)/100' };
  // the key of an operation: true when RPN did it
  function rpnKey(label, o) {
    if (o.act || o.form || o.dig || o.hex) return false;
    if (RPN_BIN[label]) { rpnOp((y, x) => (label === 'xʸ' && /^[−-]/.test(y) ? '(' + y + ')' : y) + ' ' + RPN_BIN[label] + ' ' + x, 2); return true; } // (−2 ENTER 2 xʸ is (−2)², 4: −2 ^ 2 is −4, NG-351)
    if (RPN_POST[label]) { rpnOp((x) => RPN_POST[label].replace('□', x), 1); return true; }
    if (typeof o.ins === 'string' && o.back === 1 && /^[a-z][a-z0-9]*\(\)$/.test(o.ins)) { const f = o.ins.slice(0, -2); rpnOp((x) => f + '(' + x + ')', 1); return true; }
    return false;
  }
  // the operand of a value of the stack: its line #n while that line is there (exact); else its exact form, or a number as typed; an
  // approximate value with no exact form: its decimal, also put into unc (the engine gets it give or take half a unit of its last digit);
  // null when it cannot be used (a long value whose line is gone)
  function rpnArg(it, unc) {
    const h = rpnLine(it);
    if (h) return '#' + h.n;
    let x = it.x, approx = !!it.a;
    if (!x) {
      const v = String(it.v || ''), p = v.split(/ [=≈] /);
      if (!v || /…$/.test(v)) return null;
      if (p.length > 1) { x = p[0]; approx = false; } else x = v; // ("3/7 ≈ 0.43": its exact form first)
      if (!/^−?\d+(?:\.\d+)?$/.test(x)) x = wrapValue(x);
    }
    const k = QalcCore.value.ofItem(x, approx, it.w, Number(it.p) || 0); // num-ok: count
    for (const d of k.near) unc.push({ d, p: k.digits }); // ((2.0.0, 0-B) p: the digits it was worked out with)
    return /^−/.test(k.text) && k.near.length === 1 && approxDecimal(k.text, true) ? '(' + k.text + ')' : k.text;
  }
  // an expression worked out as a line of the history; its value for the stack, or null (the error is said under the field). unc: the
  // approximate decimals in it (rpnArg: { d, p })
  let commitUnc = null;
  async function rpnWork(expr, unc) {
    const last = history[history.length - 1];
    commitUnc = unc && unc.length ? unc.slice() : null;
    try { await commit(expr); } finally { commitUnc = null; } // await-ok: the decimals of this step, let go when its = has ended
    const h = history[history.length - 1];
    if (!h || h === last || !h.result || (h.msgs || []).some((m) => m && m.type === 'error')) return null;
    return rpnItem(h);
  }
  // the number or expression in the field onto the stack (a plain number as it is, without a line of the history)
  // ((2.0.0, 0-C, the review of 12-06) a line of the history being edited: the field is that line, not a value for the stack)
  const histEditing = () => !!histEdit && history.indexOf(histEdit.h) >= 0;
  async function rpnTake() {
    const raw = exprEl.value.trim();
    if (!raw || histEditing()) return true;
    if (kept) releaseKept('clear');
    // ((1.22.0, found while checking the review of 12-06) with the decimal comma "1.5" was taken as 1.5 here, where "=" refuses it)
    const fp = formatProblem(raw);
    if (fp) { msgEl.textContent = fp; msgEl.className = 'msg error'; return false; }
    const t = toInternal(raw).replace(/^-/, '−');
    if (/^−?(?:\d+(?:\.\d*)?|\.\d+)$/.test(t)) { RPN.stack.push({ v: t.replace(/\.$/, '') }); setExpr(''); QC.steps.begin(); return true; }
    const edits = exprEl.gen.now(), it = await rpnWork(raw);
    if (!it) return false;
    RPN.stack.push(it); // await-ok: the answer of this ENTER is recorded whatever was typed since; only emptying the field looks at the field's lane
    if (histEditing()) return true; if (!exprEl.gen.current(edits) && exprEl.value.length > raw.length && exprEl.value.startsWith(raw)) setExpr(exprEl.value.slice(raw.length)); // (typed on with a keyboard: that stays, NG-659)
    else if (exprEl.gen.current(edits)) { setExpr(''); QC.steps.begin(); } // ((2.2.0, fix/review7-stats-input, A9) only when not edited meanwhile (it was lost)
    return true;
  }
  async function rpnOp(make, n) { // await-ok(2): one RPN step at a time (keyTurn); the field is emptied only when its lane did not move
    if (keyTurn.wait(() => rpnOp(make, n), '…')) return;
    keyTurn.start();
    try {
      rpnSnap();
      if (!(await rpnTake())) { RPN.undo.pop(); return; }
      if (RPN.stack.length < n) {
        RPN.undo.pop();
        toast(n === 2 ? tr('t.two-values-are-needed-on-the.cb7368', 'Two values are needed on the stack: type a number and ENTER', 'スタックに値が 2 つ必要です。数を入力して ENTER を押してください') : tr('t.a-value-is-needed-on-the.5f489d', 'A value is needed on the stack: type a number and ENTER', 'スタックに値が必要です。数を入力して ENTER を押してください'), 2400);
        return;
      }
      const args = RPN.stack.splice(RPN.stack.length - n, n);
      const unc = [], ops = args.map((a) => rpnArg(a, unc));
      if (ops.some((o) => o === null)) {
        RPN.stack.push(...args); RPN.undo.pop();
        toast(tr('t.a-value-of-the-stack-is-too.f03782', 'A value on the stack is too long to use now that its line is gone from the history (Drop removes it)', '履歴から消えた行の値が長すぎるため、スタックから計算に使えません（ドロップで取り除けます）'), 4000);
        return;
      }
      let it = null;
      try { it = await rpnWork(toDisplay(make(...ops)), unc); } catch (e) { it = null; try { console.error('rpn: step', e); } catch (e2) { } } // (as typed: with the decimal comma, 1,5 + 1; (2.0.0, 0-A-1) an error gives the values back)
      if (!it) { RPN.stack.push(...args); RPN.undo.pop(); return; } // (as it was: the error says itself under the field)
      RPN.stack.push(it);
      rpnSave();
    } finally { rpnSave(); rpnPaint(); keyTurn.end(); }
  }
  async function rpnEnter() { // await-ok(1): one RPN step at a time (keyTurn); the field is emptied only when its lane did not move
    if (keyTurn.wait(rpnEnter, 'ENTER')) return;
    keyTurn.start();
    try {
      rpnSnap();
      if (exprEl.value.trim()) { if (!(await rpnTake())) RPN.undo.pop(); }
      else if (RPN.stack.length) RPN.stack.push(Object.assign({}, RPN.stack[RPN.stack.length - 1])); // (an empty field: X again, as on a calculator with RPN)
      else { RPN.undo.pop(); toast(tr('t.type-a-number-then-enter.1907e1', 'Type a number, then ENTER', '数を入れてから ENTER'), 1600); }
      rpnSave();
    } finally { rpnSave(); rpnPaint(); keyTurn.end(); }
  }
  async function rpnSwap() { // await-ok(1): one RPN step at a time (keyTurn); the field is emptied only when its lane did not move
    if (keyTurn.wait(rpnSwap, 'x↔y')) return;
    keyTurn.start();
    try {
      rpnSnap();
      if (!(await rpnTake()) || RPN.stack.length < 2) { RPN.undo.pop(); return; }
      const n = RPN.stack.length;
      [RPN.stack[n - 2], RPN.stack[n - 1]] = [RPN.stack[n - 1], RPN.stack[n - 2]];
      rpnSave();
    } finally { rpnSave(); rpnPaint(); keyTurn.end(); }
  }
  function rpnDrop() {
    if (keyTurn.wait(rpnDrop, 'Drop')) return;
    if (exprEl.value.trim() && !histEditing()) { if (kept) releaseKept('clear'); setExpr(''); rpnPaint(); return; }
    if (!RPN.stack.length) return;
    rpnSnap(); RPN.stack.pop(); rpnSave(); rpnPaint();
  }
  function rpnUndo() {
    if (keyTurn.wait(rpnUndo, '↶')) return;
    const s = RPN.undo.pop();
    if (s === undefined) { toast(tr('t.nothing-to-take-back.5faf9e', 'Nothing to undo', '取り消すものはありません'), 1400); return; }
    try { RPN.stack = JSON.parse(s).filter((x) => x && typeof x.v === 'string').map(rpnClean).map((it) => { const h = rpnLine(it); return h ? rpnItem(h) : it; }); } catch (e) { } // ((QRF-65) a value whose line is there: as the line has it now (its value, exact form and ≈ when the line goes))
    rpnSave(); rpnPaint();
  }
  // a value as the stack shows it, as its line of the history does ((1.22.0, the review of 12-06): until then the decimal without ≈ and
  // without the groups of digits): exact, a number or a fraction as it is (7, 5/2 for "5/2 = 2.5"); an approximation, ≈ and its decimal
  // with the digits of the setting (1/3: ≈ 0.333 333 333 333 333); an exact form that is not a number, as it is when it is short (√2 for
  // "√2 ≈ 1.414…"), else ≈ and the decimal; the decimal sign and the groups of digits as set. A number typed is shown as typed (grouped)
  function rpnShown(it) {
    const h = rpnLine(it); // ((2.0.0, 0-A-2) its line while it is there; else the value it had)
    const v = clip(h ? h.result : it.v, SHORT_RESULT);
    const approx = h ? !!h.approx : !!it.a;
    const p = v.split(/ [=≈] /), first = p[0].trim(), last = p[p.length - 1].trim();
    const num = /^[−-]?[\d.]+(?:\/\d+)?$/.test(first.replace(/\s/g, ''));
    let t;
    if (h && h.cmp) t = v;
    else if (p.length > 1) t = num || (first.length <= 16 && / ≈ /.test(v)) ? first : '≈ ' + last;
    else t = approx ? '≈ ' + v : v;
    return groupText(displayText(t));
  }
  let rpnEl = null;
  function rpnPaint() {
    const on = rpnKeys;
    if (!on && !rpnEl) return;
    if (!rpnEl) {
      rpnEl = el('div', { class: 'rpnstack', id: 'rpnstack', role: 'group', 'aria-label': tr('t.rpn-stack.5ab536', 'RPN stack', 'RPN のスタック') });
      const entry = exprEl.closest('.entry');
      entry.insertBefore(rpnEl, entry.firstChild); // (at the top of the section of the field)
    }
    rpnEl.hidden = !on;
    if (!on) return;
    rpnEl.textContent = '';
    const btn = (text, label, f) => { const b = el('button', { class: 'chip rpn-b', type: 'button', text, 'aria-label': label }); bindPress(b, () => { vibrate(); f(); }); return b; };
    rpnEl.append(el('div', { class: 'rpn-btns' },
      btn('x↔y', tr('t.swap-x-and-y.34dba5', 'Swap X and Y', 'X と Y を入れ替え'), rpnSwap), btn(tr('t.drop.0a088b', 'Drop', 'ドロップ'), tr('t.drop-take-x-away.70eb46', 'Drop: remove X', 'ドロップ：X を取り除く'), rpnDrop),
      btn('↶', tr('t.take-back-the-last-change-of.7ebfb5', 'Undo the last change to the stack', 'スタックの最後の変更を取り消す'), rpnUndo)));
    const st = RPN.stack, n = st.length, show = Math.max(2, Math.min(4, n));
    const rows = el('div', { class: 'rpn-rows' });
    if (n > 4) rows.append(el('div', { class: 'rpn-more', text: trf('t.more.17f78d', '{0} more', 'ほかに {0} 個', n - 4) }));
    for (let i = show - 1; i >= 0; i--) {
      const it = st[n - 1 - i];
      const name = ['X', 'Y', 'Z', 'T'][i];
      rows.append(el('div', { class: 'rpn-row' + (it ? '' : ' empty') }, el('span', { class: 'rpn-l', text: name }),
        it && rpnLine(it) ? el('span', { class: 'rpn-n', text: '#' + it.n }) : null, el('span', { class: 'rpn-v', text: it ? rpnShown(it) : '' })));
    }
    rpnEl.append(rows);
    // ((1.22.0, the review of 12-06) a long value (≈ and 15 digits in groups, beside a long "Drop" in some languages: Descartar at 360 px)
    // smaller until it fits, rather than cut with "…")
    fitRpn();
  }
  function fitRpn() { if (rpnEl) for (const v of rpnEl.querySelectorAll('.rpn-v')) for (const f of [1, 0.9, 0.8, 0.72]) { v.style.fontSize = f === 1 ? '' : f + 'em'; if (v.scrollWidth <= v.clientWidth + 1) break; } }

  // the tool "Programmer keys": the setting turned on when it is off, the panels closed, the page in sight
  function openProgKeys() {
    if (!S.prog_keys) { S.prog_keys = true; settingsChanged(); toast(tr('t.the-bits-page-is-on-settings.2844b6', 'The Bits page is on (Settings › More settings)', 'ビットのページを表示しました（設定 › 詳しい設定）'), 3000); }
    while (panelStack.length) closePanel();
    QC.fold.set(false);
    setPage('prog');
  }
  // the answer to show: the result of the preview (r), or the line kept after =; written in another base than 10, it is asked again
  async function progRefresh(r) {
    progLast = r || null;
    if (!progOn()) return;
    progPaint();
  }
  async function progPaint() {
    if (!progEl) return;
    let r = progLast;
    if ((!r || !r.ok) && kept && kept.h) r = { ok: true, result: kept.h.result, approx: kept.h.approx, base: kept.h.base };
    let v = came(r) && Number(r.base === undefined ? S.base : r.base) === 10 ? progInt(r.result, r.approx) : null; // num-ok: count
    if (v === null && r && r.ok && Number(r.base === undefined ? S.base : r.base) !== 10 && exprEl.value.trim()) { // num-ok: count
      const seq = progGen.next(), fg = exprEl.gen.now();
      const rx = memValue(); // ((MM-3) the line kept in the field is its answer: with ans in it, the band had another number (63 for ans × 3 = 21))
      if (!rx.error) {
        const q = await Bridge.send('calc', { expr: rx.ex, opts: Object.assign(lineOpts(histEdit && histEdit.h), { base: 10 }), timeout: 1500 });
        if (!progGen.current(seq) || !exprEl.gen.current(fg)) return;
        v = came(q) ? progInt(q.result, q.approx) : null;
      }
    }
    const P = v === null ? null : progParts(v);
    const chip = (text, label, act) => { const b = el('button', { class: 'chip prog-chip', type: 'button', text, 'aria-label': label }); bindPress(b, () => { vibrate(); act(); }); return b; };
    const ibName = BASE_NAME[String(PROG.ib)];
    progEl.textContent = '';
    progEl.append(el('div', { class: 'prog-chips' },
      chip(trf('t.in.a32f6f', 'In: {0}', '入力：{0}', BASE_LABEL[String(PROG.ib)]), trf('t.the-digits-are-typed-in-tap.216814', 'The digits are typed in {0} (tap for another base)', '数字は {0}で入力（タップで別の進数）', ibName),
        () => { PROG.ib = { 10: 16, 16: 2, 2: 8, 8: 10 }[PROG.ib]; progSave(); renderPage(); toast(trf('t.digits-typed-in.9ba40a', 'Digits typed in {0}', '数字を {0}で入力', BASE_NAME[String(PROG.ib)]), 1200); }),
      chip(trf('t.bit.eed72c', '{0} bit', '{0} ビット', PROG.w), trf('t.bits-wide-tap-for-another.85ea04', '{0} bits wide (tap for another width)', '{0} ビット（タップで別の幅）', PROG.w),
        () => { PROG.w = { 8: 16, 16: 32, 32: 64, 64: 8 }[PROG.w]; progSave(); progPaint(); }),
      chip(PROG.signed ? tr('t.signed.07235a', 'signed', '符号あり') : tr('t.unsigned.9861ca', 'unsigned', '符号なし'), PROG.signed ? tr('t.signed-two-s-complement-tap.19233f', 'Signed: two\'s complement (tap for unsigned)', '符号あり：2 の補数（タップで符号なし）') : tr('t.unsigned-tap-for-signed.e02a04', 'Unsigned (tap for signed)', '符号なし（タップで符号あり）'),
        () => { PROG.signed = !PROG.signed; progSave(); progPaint(); })));
    const vals = el('div', { class: 'prog-vals' });
    for (const b of [16, 10, 8, 2]) {
      const x = el('button', { class: 'pv' + (b === 2 ? ' pv-bin' : '') + (b === PROG.ib ? ' on' : ''), type: 'button', 'aria-label': BASE_NAME[String(b)] + ' ' + (P ? P[b] : tr('t.no-whole-number.21b0cf', 'not a whole number', '整数ではありません')) + (P ? ', ' + tr('t.tap-to-copy.51822b', 'tap to copy', 'タップでコピー') : '') },
        el('b', { text: BASE_LABEL[String(b)] }), el('span', { class: 'pv-n', text: P ? P[b] : '—' }));
      if (P) x.addEventListener('click', () => { copyText(P.copy[b]); toast(trf('t.copied.918ed5', 'Copied: {0}', 'コピーしました：{0}', P.copy[b]), 1500); });
      vals.append(x);
    }
    progEl.append(vals);
    const note = !exprEl.value.trim() && !kept ? '' : P === null ? tr('t.the-band-shows-whole-numbers.9e838c', 'The band shows whole numbers', '帯には整数だけを表示します')
      : !P.fits ? trf('t.not-within-bits-the-lowest.adc169', 'Does not fit in {0} bits: the lowest {0} bits are shown', '{0} ビットに入りません：下の {0} ビットを表示', PROG.w) : '';
    if (note) progEl.append(el('div', { class: 'prog-note', text: note }));
  }

  // ================================================== expression editing
  // ---- (2.4.0, K-1) ↶ and ↷: what was typed, one key at a time (qc-steps.js)
  const stepArrow = (d) => '<svg viewBox="0 2.5 24 24" width="20" height="20" aria-hidden="true"' + (d > 0 ? ' style="transform:scaleX(-1)"' : '') + '><path d="M9 7L4 12l5 5M4 12h10a5 5 0 0 1 0 10h-3" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';
  const undoEl = $('#undo'), redoEl = el('button', { id: 'redo', class: 'undo step', type: 'button', hidden: true, 'aria-label': tr('t.redo.471b94', 'Redo', 'やり直す'), html: stepArrow(1) });
  const undoWord = tr('t.undo.39fc72', 'Undo', '元に戻す'); undoEl.classList.add('step'); undoEl.setAttribute('aria-label', undoWord); undoEl.innerHTML = stepArrow(-1); undoEl.append(el('span', { text: undoWord }));
  // (1.16.2, W) ⤢ "View whole" beside the small buttons above the field, while it holds something
  const wholeBtn = el('button', { id: 'wholebtn', class: 'undo', type: 'button', text: '⤢', hidden: true, 'aria-label': tr('t.view-whole.2005f8', 'View in full', '全体を見る') });
  wholeBtn.addEventListener('click', () => openWhole(kept ? kept.h : null));
  undoEl.after(redoEl); undoEl.parentNode.append(wholeBtn);
  for (const b of [undoEl, redoEl]) {
    b.addEventListener('pointerdown', (e) => e.preventDefault()); // keep the caret in the field
    b.addEventListener('click', () => { if (b === undoEl && QC.ends.held()) return; if (QC.steps.step(b === undoEl)) vibrate(); });
  }
  // ((2.6.0, D-276) the row over the field, qc-offers.js: what it asks of the page, and what its buttons do that is more than a text put in)
  const offersWords = () => { const say = (face, more) => ({ face, say: more || face, note: '' }), two = KEY_NAMES['x²']; return {
    row: tr('t.buttons-for-what-is-being.9d7a83', 'Buttons for what is being typed', '打っている式に合わせたボタン'), back: tr('t.back-to-the-digits.712b87', 'Back to the digits', '数のキーに戻る'), other: tr('t.other-units.65a0e8', 'Other units', 'ほかの単位'),
    units: say(tr('t.unit.390b13', 'Unit…', '単位…'), tr('t.choose-a-unit.57dcff', 'Choose a unit', '単位を選ぶ')), solve: say(tr('t.solve.67b772', 'Solve', '解く')), graph: say(tr('t.graph.9a7405', 'Graph', 'グラフ')), factor: say(tr('t.factorize.e2f2cd', 'Factorize', '因数分解')), more: say(tr('t.one-more-equation.28db77', 'One more equation', 'もう 1 つの式')),
    eq: { face: '=', say: tr('t.equals-sign-of-an-equation.4c47c3', 'Equals sign of an equation', '方程式の等号'), note: tr('t.equation.eba01c', 'equation', '方程式') }, p2: { say: two, note: two }, p3: { say: tr('t.third-power.40059e', 'Third power', '3 乗'), note: tr('t.third-power.40059e', 'Third power', '3 乗') }, 'p-1': { say: KEY_NAMES['x⁻¹'], note: KEY_NAMES['x⁻¹'] }, 'p1/2': { say: KEY_NAMES['√'], note: '' }, sq: { say: two, note: '' },
    ncr: { say: tr('t.combinations.8f7f21', 'Combinations', '組合せ'), note: tr('t.combinations.8f7f21', 'Combinations', '組合せ') }, npr: { say: tr('t.permutations.62828b', 'Permutations', '順列'), note: tr('t.permutations.62828b', 'Permutations', '順列') }, mod: { say: tr('t.remainder.c20a10', 'Remainder', '余り'), note: tr('t.remainder.c20a10', 'Remainder', '余り') }, round: { say: tr('t.round-to-a-whole-number.0c4c40', 'Round to a whole number', '四捨五入'), note: JA ? '四捨五入' : '' },
    groups: { length: tr('t.length.3bade3', 'Length', '長さ'), mass: tr('t.weight.69c0b8', 'Weight', '重さ'), time: tr('t.time.6c82e6', 'Time', '時間'), area: tr('t.area.2745de', 'Area', '面積'), volume: tr('t.volume.3b18e8', 'Volume', '体積'), speed: tr('t.speed.2d2cb0', 'Speed', '速さ'), data: tr('t.data.e5e429', 'Data', 'データ'), electric: tr('t.electricity.925cf7', 'Electricity', '電気') } }; };
  const POWER = { p2: ['2', '2'], p3: ['3', '3'], 'p-1': ['−1', '-1'], 'p1/2': ['1/2', '\\frac12'] };
  QC.offers.io = { el, vibrate, press: bindPress, entry: exprEl.closest('.entry'), words: offersWords, comma: () => decSign('0.0').charAt(1) === ',', pad: () => $('#keypad'), insert: (t, back, op) => insert(t, back, op), digits: () => { if (backToDigits()) setPage('num'); },
    recent: () => store.get('qalc.units.typed', []), keepRecent: (l) => store.persist('qalc.units.typed', l), sign: (u) => u.replace('_', ' '), unitName: (u) => QC.num.unitWord(u, document.documentElement.lang),
    // the text on both sides of the caret; null: no row now
    typed: () => {
      if (S.offers === false || KM.now !== 'func' || kept || boxed() || rpnKeys || QC.fold.on || exprEl.inputMode === 'text') return null; let v = exprEl.value, a = exprEl.selectionStart, b = exprEl.selectionEnd;
      if (mlOn()) { const end = ML.el.position === ML.el.lastOffset, p = /\^\(?□\)?$/.exec(v); if (!end && p) { v = v.slice(0, p.index) + '^('; a = b = v.length; } else a = b = end ? v.length : 0; }
      return { before: v.slice(0, a), after: v.slice(b), functions: page === 'fn' && !dualKeys, wide: dualKeys, lang: document.documentElement.lang };
    },
    act: (id) => {
      const v = exprEl.value.trim(), now = (t) => { exprEl.value = t; exprEl.setSelectionRange(t.length, t.length); targetChanged(); action('eq'); };
      if (POWER[id]) {
        if (mlOn()) { ML.el.executeCommand(['insert', POWER[id][1]]); ML.el.executeCommand('moveAfterParent'); mlChanged(); return; } const a = exprEl.value.slice(0, exprEl.selectionStart), rest = exprEl.value.slice(exprEl.selectionEnd), box = a.endsWith('('), t = box ? POWER[id][0] + ')' : /^\d$/.test(POWER[id][0]) ? POWER[id][0] : '(' + POWER[id][0] + ')';
        insert(t, 0); if (box && rest.startsWith(')')) { const p = exprEl.selectionStart; exprEl.value = exprEl.value.slice(0, p) + exprEl.value.slice(p + 1); exprEl.setSelectionRange(p, p); targetChanged(); }
      } else if (id === 'solve') now(/[=<>≤≥]/.test(v) ? v : v + ' = 0');
      else if (id === 'factor') now(v + ' to factors'); else if (id === 'graph') $('#plotbtn').click();
      else if (id === 'more') { exprEl.value = ''; targetChanged(); openForm('solve', { eqs: [v, ''] }); const box = document.querySelectorAll('.cf-eqs .cf-box')[2]; if (box instanceof HTMLElement) box.focus(); }
      else if (id === 'other units') openCatalog('units'); } };
  QC.steps.io = {
    undo: undoEl, redo: redoEl, field: exprEl, cell: () => (liveCellOn && histEdit && histEdit.cell) || null, kept: () => !!kept, wait: (f, name) => keyTurn.wait(f, name),
    caret: () => { if (ML.ime) ML.ime.finish(); },
    // (the textbook input: what is drawn, when the field holds what was read from it)
    tex: () => (mlOn() && ML.last === exprEl.value ? { tex: ML.el.getValue('latex'), at: ML.el.selection, bad: ML.bad, typed: ML.typed === ML.last, drawn: ML.drawn === ML.last } : null),
    put(x) {
      insert.done = null; ML.key = null; ML.text = null; exprEl.gen.next(); // ((A9))
      exprEl.value = x.v; exprEl.setSelectionRange(x.s, x.e);
      if (ML.el) mlFromField();
      if (x.tex !== null && mlOn()) {
        ML.sync = true; try { QC.textbook.set(ML.el, x.tex); if (x.at) ML.el.selection = x.at; } finally { ML.sync = false; }
        Object.assign(ML, { seen: ML.el.getValue('latex'), bad: x.bad, last: x.v, typed: x.typed ? x.v : null, drawn: x.drawn ? x.v : null });
        mlWords();
      }
      exprChanged();
      focusExpr();
      $('#status').textContent = x.v.length <= 200 && x.v.trim() ? x.v : undoWord;
    }
  };
  QC.ends = QC.textEnds({ field: exprEl, undo: undoEl, before: $('#nextbox'), el, sheet: (title, acts) => QC.sheet(title, acts), buzz: vibrate, focus: focusExpr, idle: () => !!kept || !!editTarget || !!(liveCellOn && histEdit && histEdit.cell), comma: () => decSign('0.0').charAt(1) === ',', ml: () => (mlOn() ? ML.el : null), insert: (t) => insert(t),
    ended: () => !$('#lastnum').hidden, suggest: () => updateSuggest(true), moved: () => { if (!mlOn()) QC.caretKept(); focusExpr(); updateSuggest(false); updateNextBox(); updateMathView(); },
    words: { first: tr('t.to-the-start-of-the-number.624573', 'To the start of the number', '数の先頭へ'), last: tr('t.to-the-end-of-the-number.5aa456', 'To the end of the number', '数の末尾へ'), empty: tr('t.empty.48b2f0', '(empty)', '（空）'), back: tr('t.go-back-to.90dc5f', 'Go back to', '戻る所を選ぶ'), groups: tr('t.thousands.4898e1', 'thousands', '千の区切り'), decimal: tr('t.decimal-number.49d254', 'decimal number', '小数') } });
  // Replaces the whole expression (a history entry, an example). What was typed can be brought back (↶).
  // text: in the engine's form (an example, a line of the history, a tool's expression)
  function setExpr(text) {
    kmLeave(); text = toDisplay(text);
    exprEl.value = text; exprEl.gen.next(); exprEl.setSelectionRange(text.length, text.length); // ((A9))
    exprChanged();
  }

  // The keys type into the input field, or into the box of a calculus form that has the focus
  // (editTarget, see "calculus forms"), or into a box for a formula on a panel (EK.box: qc-keys.js).
  let editTarget = null;
  const nfOpts = (o) => Object.assign({ nf: NF }, o); // the options of the notation, in the number format chosen
  // (qc-keys.js; the page run without its screen by the tests of tests/refactor has no such keys)
  const EK = QC.exprKeys ? QC.exprKeys({ el, tr, store, vibrate, bindPress, makeKey, pages: PAGES, tabs: PAGE_TABS, names: KEY_NAMES,
    draw: (node, t, rich) => { const ok = !!window.QMath && QMath.render(node, normalizeExpr(t), nfOpts({ richOnly: rich })); if (ok) commaMath(node); return ok; } }) : { box: null };
  const tgt = () => EK.box || KM.field() || editTarget || exprEl, boxed = () => !!(EK.box || editTarget);
  // ((2.3.0, NG-376) a step on the field that waited, with another box in front by then (Conversion, a form, a panel): the field as it was meant; that box as it was after it
  keyTurn.type = (k) => (mlOn() ? mlText(k) : insert(k, 0, /^[-+*/^!%]/.test(k))); keyTurn.field = { is: () => tgt() === exprEl, go: (f) => { const box = editTarget, was = KM.now; editTarget = null; KM.now = 'func'; EK.aside = true; try { f(); } finally { EK.aside = false; if (!editTarget) editTarget = box; KM.now = was; kmSync(); } } };
  function targetChanged() { if (EK.box) EK.box.dispatchEvent(new InputEvent('input', { bubbles: true })); else if (KM.field()) KM.pane.typed(); else if (editTarget) { CF.reveal = true; CF.typing = true; CF.navSel = null; formChanged(); } else exprChanged(); }
  // a box of a form that was reached with "Next box" or the arrows and is still selected as a whole
  const boxSelected = (f) => f !== exprEl && CF.navSel === f && f.selectionStart === 0 && f.selectionEnd === f.value.length && f.value !== '';
  // what the last key did to its field: ⌫ right after it takes that back, all of it and nothing else (NG-155 to NG-158: also the ans that + began with, and the part a key was put around)
  insert.done = null; const stepOver = (f, c) => { const s = f.selectionStart, n = QalcCore.typed.closesThere(f.value, s, f.selectionEnd, c) ? 1 : QalcCore.typed.slotThere(f.value, s, f.selectionEnd, c); if (n) { const box = f.value[s + n] === '□'; f.setSelectionRange(s + n, s + n + (box ? 1 : 0)); insert.done = null; } return n > 0; }; // (a bracket that the key of √ or sin has put there is not put twice: the caret goes past it; D-195)
  function insert(text, back, isOp) { if (keyTurn.at(() => insert(text, back, isOp), text)) return;
    const f = tgt(); if (f === exprEl && QC.stop.fresh() && !keptGoesOn(text, isOp) && (mlOn() ? ML.el.position === ML.el.lastOffset : f.selectionStart === f.value.length)) action('clear'); // ((2.6.0) AC stopped a calculation: a number begins a new one)
    // (2.4.0: ×10ⁿ after a value that is no number typed, the answer after =, ans, π, a bracket: × 10^, as × goes on from it. It was an E alone, or a name, ansE3)
    if (text === 'E' && f === exprEl && Number(engineOpts.shown().base || 10) === 10 && (kept || (f.value.trim() ? (mlOn() && !editTarget ? QC.textbook.afterValue(ML.el, (tex) => toDisplay(Bridge.readTeX(tex, true)), QalcCore.typed.afterValue) : QalcCore.typed.afterValue(f.value.slice(0, f.selectionStart))) : history.length))) { // num-ok: count
      const m = mlOn() && !editTarget ? ML.el : null, z = kept ? { v: '', s: 0, e: 0, tex: '', at: 0 } : { v: f.value, s: f.selectionStart, e: f.selectionEnd, tex: m ? m.getValue('latex') : '', at: m ? m.position : 0 }; insert('×', 0, true); insert('10', 0); insert(naturalKey('xʸ') || '^', 0, true); if (m) { if (ML.key) Object.assign(ML.key, { tex: z.tex, at: z.at }); } else if (insert.done) Object.assign(insert.done, { was: z.v, s: z.s, e: z.e }); return; } // (one key: ⌫ takes all of it back)
    if (f === exprEl) QC.offers.after(f, text, isOp);
    { const at = kept && f === exprEl ? '' : mlOn() && f === exprEl && !editTarget ? (ML.el.position === ML.el.lastOffset ? f.value : '') : f.selectionStart === f.selectionEnd ? f.value.slice(0, f.selectionStart) : '', c = QalcCore.typed.chosenFrom(at, text); if (c) { text = c; back = 0; } } // (10 ₙCᵣ 3)
    if (mlOn() && f === exprEl && !editTarget) { mlInsert(text, back, isOp); return; } // ((2.1.0, feature/mathlive) the textbook input
    if (f === exprEl) { exprEl.gen.next(); } // ((A9))
    // (as in a cell of a spreadsheet, what is typed takes the place of what the box held)
    if (boxSelected(f)) { if (!EK.box && KM.field() && (isOp || text === '%')) f.setSelectionRange(f.value.length, f.value.length); else f.value = ''; } // (Convert: an operator goes on from the value)
    // ((1.17.1) after =: a number or a function starts a new calculation, an operator goes on from the answer)
    let goesOn = false;
    if (kept && f === exprEl) { goesOn = keptGoesOn(text, isOp); releaseKept('type'); f.value = ''; f.setSelectionRange(0, 0); }
    const v = f.value;
    let s = f.selectionStart, e = f.selectionEnd;
    if (s === undefined || s === null) { s = e = v.length; }
    if ((isOp || goesOn) && S.auto_ans && v.trim() === '' && history.length && f === exprEl) {
      text = keptGoesOn.from(text);
    }
    const sel = v.slice(s, e); if (stepOver(f, text)) { targetChanged(); return; }
    if (sel && sel !== '□' && text === '(') { text = '()'; back = 1; } // (2.4.0: the part selected in brackets, as √ takes it; it was gone)
    if (sel && sel !== '□' && !back && text.indexOf('□') >= 0) {
      // a template with boxes: the selection fills the first one ((□)/(□) + "3x" -> (3x)/(□))
      text = text.replace('□', sel);
    } else if (sel && back && sel !== '□') {
      // wrap the selection: sin() + "2" -> sin(2), integrate(, 0, 1) + "x^2" -> integrate(x^2, 0, 1)
      // (a selected □, a box still to be filled in, is replaced instead)
      text = text.slice(0, text.length - back) + sel + text.slice(text.length - back);
      back = 0;
    }
    // ((2.5.0) a fraction after a number, or after brackets: that is its upper part, the caret in the lower one)
    const top = text === FRACTION && s === e ? QalcCore.typed.fractionTop(v.slice(0, s), commaMode) : null, s0 = s;
    if (top) { s = top.from; text = top.text + '/(□)'; }
    else text = QalcCore.typed.keyBeside(v.slice(0, s), text); // (n, then sin: n sin(…), not the word nsin; NG-157)
    f.value = v.slice(0, s) + text + v.slice(e);
    const pos = s + text.length - (back || 0);
    const box = text.indexOf('□');
    if (box >= 0) f.setSelectionRange(s + box, s + box + 1); // the first □ of a template, to be typed over
    else f.setSelectionRange(pos, pos);
    insert.done = { f, now: f.value, at: f.selectionStart, to: f.selectionEnd, was: v, s: s0, e };
    targetChanged();
  }
  // ((1.20.0) the natural display (setting "Natural display"): in the input field (not in the box of a form), xʸ, √, ∛, eˣ and |x|
  // make a box □ to fill in, as ÷ held makes a fraction (□)/(□): the field stays one line of text, and the notation above it shows
  // the boxes, the caret and the box it is in (updateMathView). xʸ after a number, a name or ")" makes its exponent; with nothing
  // before it, a box for the base too; with a part of the expression selected, that part in brackets is the base)
  const naturalNow = () => !!S.natural && !boxed() && !mlOn();
  const OPERAND_END = /[\p{L}\p{N}_)\]²³¹⁰⁴⁵⁶⁷⁸⁹!%°′□π∞"]$/u;
  function naturalKey(label) {
    if (!naturalNow()) return null;
    switch (label) {
      case 'xʸ': {
        const f = exprEl, v = f.value, s = f.selectionStart, e = f.selectionEnd;
        // (after = and in an empty field with "continues from ans", insert puts ans before it)
        if (kept || (!v.trim() && S.auto_ans && history.length)) return '^(□)';
        if (s !== e && v.slice(s, e) !== '□') return '(□)^(□)';
        return OPERAND_END.test(v.slice(0, s).replace(/\s+$/, '')) ? '^(□)' : '□^(□)';
      }
      case '√': return '√(□)';
      case '∛': return 'cbrt(□)';
      case 'eˣ': return 'exp(□)';
      case '|x|': return 'abs(□)';
    }
    return null;
  }
  // ((1.20.0) ◀ ▶ in the natural display: from one place of the notation to the next (QMath.stops), a □ selected as a whole; the
  // brackets and "/" drawn as a fraction are stepped over at once ("(1)/(|2)" after "(1|)/(2)"). false: the arrows as before)
  function naturalMove(dir) {
    if (!naturalNow() || !window.QMath || !QMath.stops) return false;
    const f = exprEl, v = f.value, s = f.selectionStart, e = f.selectionEnd;
    if (s !== e && v.slice(s, e) !== '□') return false;
    const st = QMath.stops(v);
    if (!st) return false;
    const to = dir > 0 ? st.find(([a]) => a > s) : st.filter(([a]) => a < s).pop();
    if (!to) return false;
    f.setSelectionRange(to[0], to[1]);
    return true;
  }
  // ---- ((2.1.0, feature/mathlive, B-4 PoC-1, D-014) the textbook input (setting "Textbook input", off at first): MathLive's math-field
  // (app/assets/mathlive, unchanged) above the field, where fractions, powers and roots are typed as in a textbook, with QCalc's keys (not
  // MathLive's keyboard; the phone's keyboard does not open: its field has inputmode none). The field (#expr) holds what the engine works
  // out, made from the math-field's LaTeX by Bridge.readTeX (core/src/texread.ts), shown smaller under it: what is drawn is what is worked out, as
  // the PoC's round trip of 785 expressions checked. A screen reader reads the field and QCalc's words for the formula (mathWords), not
  // MathLive's English. Loaded (mathlive.min.js) the first time the setting is on.
  // plain: the expression is one that the math-field cannot hold (NG-640): it is typed in the field, as without the textbook input, until it can
  const ML = { el: null, error: '', sync: false, bad: '', last: null, plain: false, ime: null, key: null, seen: '', typed: null, drawn: null, text: null };
  const mlOn = () => !!S.textbook && !!ML.el && !ML.error && !ML.plain;
  // ((2.2.1, LD-1) a script that could not be read is asked for again, 10 s later at the soonest, 3 times at most; until then never until the app was closed)
  const mlLoad = QalcCore.async.once(() => {
      ML.error = '';
      const one = (src) => new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = src; sc.onload = res; sc.onerror = () => rej(new Error(src + ' could not be read')); document.head.append(sc); });
      return (window.MathfieldElement ? Promise.resolve() : one('mathlive/mathlive.min.js'))
        .then(() => window.customElements.whenDefined('math-field')).then(() => QC.give.words()).then((ok) => { if (!ok) throw new Error('qalc-tex.js could not be read'); }) // (what is typed in it is read by texread.ts)
        .catch((e) => { ML.error = String((e && e.message) || e); throw e; });
  }, { tries: 3, wait: 10000, now: clock.now });
  // the math-field made or taken away, with the setting
  function mlSetup() {
    if (!S.textbook) {
      if (ML.el) { ML.el.remove(); ML.el = null; ML.plain = false; entryEl.classList.remove('textbook'); exprEl.removeAttribute('aria-describedby'); autosize(); updateMathView(); }
      return;
    }
    if (ML.el) return;
    mlLoad().then(() => { // await-ok: MathLive's field, made once when its script has come
      if (!S.textbook || ML.el) return;
      const M = window.MathfieldElement;
      M.fontsDirectory = null; // (the KaTeX fonts of katex.min.css: the same letters as the math view)
      M.soundsDirectory = null; // (no sounds of its own: the keys vibrate as before)
      const mf = new M();
      mf.id = 'mlfield';
      mf.setAttribute('aria-hidden', 'true'); // (a screen reader reads the field and the words below instead: MathLive speaks English only)
      entryEl.querySelector('.parsed-row').after(mf); // (in the page first: MathLive's options need a math-field that is mounted)
      mf.mathVirtualKeyboardPolicy = 'manual';
      mf.menuItems = [];
      { let d = null; mf.addEventListener('pointerdown', (e) => { d = e.isPrimary ? { x: e.clientX, y: e.clientY } : null; }, true); mf.addEventListener('pointerup', (e) => { const was = d; d = null; if (was && !kept && Math.hypot(e.clientX - was.x, e.clientY - was.y) < 10) { QC.offers.tapMath(mf, e.clientX, e.clientY); updateNextBox(); } }); } mf.addEventListener('input', () => { if (!ML.typed || ML.typed !== exprEl.value || mf.getValue('latex') !== ML.seen) mlChanged(); }); // (what was typed as a text stays as typed: MathLive says a word composed again, later; NG-663)
      mlKeyboard(mf);
      // (a tap on the field under it puts the caret in the math-field)
      exprEl.addEventListener('focus', mlTakeFocus);
      ML.el = mf;
      entryEl.classList.add('textbook');
      if (!ML.words) { ML.words = el('span', { id: 'mlwords', class: 'sr-only' }); entryEl.append(ML.words); }
      exprEl.setAttribute('aria-describedby', 'mlwords');
      ML.last = null;
      mlFromField();
      mlTakeFocus(); // (NG-643: the focus stayed on the field under it when the app was opened)
      autosize(); updateMathView();
    }).catch((e) => { if (!ML.error) ML.error = String((e && e.message) || e); try { console.warn('textbook input: ' + ML.error); } catch (x) { } });
  }
  function mlTakeFocus() { if (mlOn() && !editTarget) setTimeout(() => { if (mlOn() && document.activeElement === exprEl) QC.textbook.focus(ML.el); }, 0); }
  // the notation of a text typed; null: it has none
  const mlDrawn = (t) => QMath.toTeX(normalizeExpr(t), nfOpts({ unk: true }));
  // the field's expression drawn in the math-field (an answer of the history put in, ans, AC, the undo, another setting): its notation
  // (mathview.js), the decimal comma as MathLive writes it ({,}). ((2.2.2, NG-640) Only when it is read back from there as the same expression: until
  // then "2+#1", which has no notation, was in the field alone, and the next key, typed into the empty math-field, took its place: ans+7 for 2+#1+7)
  function mlFromField() {
    if (!ML.el) return;
    const t = exprEl.value, phone = exprEl.inputMode === 'text'; // (the phone's keyboard, ⌨, types into the field: the math-field does not open it)
    if (t === ML.last && phone === ML.phone) return;
    ML.phone = phone; ML.last = t;
    // (typed in the field: not taken away under a word being composed, nor from a caret in the middle)
    if (ML.plain && (ML.composing || (t.trim() && document.activeElement === exprEl && exprEl.selectionEnd < t.length))) return;
    let tex = '', ok = !phone; if (ok && t.trim()) {
      const r = window.QMath && t.length < 3000 && !QC.textbook.open(t) ? mlDrawn(t) : null; // (unk: \t drawn \mathit{t}, which texread.ts reads back as \t)
      tex = r ? r.tex.replace(/\{\\char"2C\}/g, '{,}').replace(/\\square/g, '\\placeholder{}') : ''; // (a box □ to fill in: MathLive's)
      if (!t.includes('□')) tex = tex.replace(/\s*\\placeholder\{\}$/, ''); // (2+: nothing is there yet)
      ok = !!r && !/\\text\{[^}]*[\d“]/.test(tex); // (a time, a text in quotes: MathLive's caret is inside its \text, where the next key would go)
    }
    ML.sync = true;
    try {
      QC.textbook.set(ML.el, ok ? tex : ''); // (more than 128 levels deep: MathLive throws, and the expression stays in the field; it was left out of the math-field, and the next key took its place)
      if (ok && tex) ok = QalcCore.typed.sameText(normalizeExpr(t), Bridge.readTeX(ML.el.getValue('latex'), true));
    } catch (e) { ok = false; }
    ML.sync = false;
    if (ML.plain && ok) ML.typed = t; ML.bad = ''; mlPlain(!ok);
    if (ok && tex) for (const c of t.includes('□') ? ['moveToMathfieldStart', 'moveToNextPlaceholder'] : ['moveToMathfieldEnd']) ML.el.executeCommand(c); ML.seen = ML.el.getValue('latex'); ML.drawn = ok && !t.includes('□') ? t : null; // (and in sight)
    mlWords();
  }
  function mlPlain(on) {
    if (ML.plain === on) return; const had = document.activeElement === ML.el || document.activeElement === exprEl;
    ML.plain = ML.el.hidden = on; entryEl.classList.toggle('textbook', !on);
    if (had) { if (on) exprEl.focus({ preventScroll: true }); else { QC.textbook.focus(ML.el); mlTakeFocus(); } }
  }
  // the math-field changed (a key, a physical keyboard): the field gets the expression that is read from it, a box still empty as □ (NG-641: the field was
  // empty until every box was filled in, and 12+√□ was gone when the app was closed)
  function mlChanged() {
    if (ML.sync || ML.ime || !ML.el || ML.plain) return;
    const latex = ML.el.getValue('latex'); if (latex !== ML.seen) exprEl.gen.next(); ML.seen = latex; // ((A9); MathLive says some changes a second time, later: not an edit, NG-660)
    let expr = '', bad = ''; if (latex.trim()) { try { expr = Bridge.readTeX(latex, true); } catch (e) { bad = String((e && e.message) || e) || 'bad'; } }
    ML.bad = bad;
    const v = bad ? '' : toDisplay(expr).replaceAll(QalcCore.texread.ASKED, '.'); // (1.234 with a decimal comma stays so, to be asked about as in the field: NG-528)
    ML.last = v; ML.sync = true; try { exprEl.value = v; exprEl.setSelectionRange(v.length, v.length); exprChanged(true); } finally { ML.sync = false; }
    mlWords();
  }
  const mlText = (text, how) => keyTurn.wait(() => mlText(text, how), text) || (how === 'insertFromPaste' && kept && releaseKept('clear'), QC.textbook.put(ML.el, exprEl, text, how, (tex) => toDisplay(Bridge.readTeX(tex, true))), ML.typed = exprEl.value); // (pasted after =: a new calculation, as in the field; NG-378: 4+4 went behind 12+3, 12+34+4 = 50)
  const mlKeyboard = (mf) => QC.textbook.keyboard(mf, exprEl, ML, { text: mlText, eq: () => action('eq'), del: () => action('del'), clear: () => action('clear'), redraw: () => { ML.last = null; mlFromField(); },
    step: (back) => { QC.steps.step(back); }, pasted: (t) => { const P = pastedValues(t); if (P) pasteChoice(P); return !!P; } });
  // the words a screen reader gets for the formula of the math-field (the field itself is read as text)
  function mlWords() {
    if (!ML.words) return;
    const t = exprEl.value.trim();
    ML.words.textContent = t && window.QMath && QMath.speak ? QMath.speak(normalizeExpr(t), mathWords()) || '' : ML.bad && ML.el && ML.el.getValue('latex').trim() ? tr('t.an-empty-box-is-still-to-be.e20602', 'There is still an empty box to fill in', 'まだ空の箱があります') : '';
  }
  // a key in the textbook input (insert's text): true when the math-field took it
  function mlInsert(text, back, isOp) {
    if (text === '(' && !kept && !ML.el.selectionIsCollapsed && !/placeholder/.test(ML.el.getValue(ML.el.selection, 'latex'))) { text = '()'; back = 1; }
    if (ML.ime) ML.ime.finish(); if (!ML.bad && exprEl.value !== ML.last) mlFromField(); if (!kept) { QC.offers.afterMath(ML.el, text, isOp); if (QC.textbook.nextSlot(ML.el, text)) return; } let goesOn = false; // (the field changed just now: a line put in its place)
    if (kept) { goesOn = keptGoesOn(text, isOp); releaseKept('type'); exprEl.value = ''; mlFromField(); }
    const was = { tex: ML.el.getValue('latex'), at: ML.el.position };
    const on = QC.textbook.goesOn(ML, exprEl.value, text, back), from = (isOp || goesOn) && S.auto_ans && !was.tex.trim() && history.length ? 'ans ' : '', over = text === FRACTION && ML.el.selectionIsCollapsed && /[\d)!}]\s*$/.test(ML.el.getValue(0, ML.el.position, 'latex')), tex = on ? null : over ? '\\frac{#@}{#?}' : QC.textbook.tex(text, back, mlDrawn, commaMode);
    if (from && tex !== null) ML.el.executeCommand(['insert', '\\mathrm{ans}']);
    const put = () => { ML.key = Object.assign(was, { now: ML.el.getValue('latex'), then: ML.el.position }); }; // (NG-155: ⌫ right after the key takes back what it put in, at once)
    if (tex === null) { const v = exprEl.value; mlText(on ? String(text) : from + (from ? String(text).trimStart() : QalcCore.typed.keyBeside(v, String(text).trimStart()))); if (on) ML.text = exprEl.value; put(); if (ML.plain && !from) insert.done = { f: exprEl, now: exprEl.value, at: exprEl.selectionStart, to: exprEl.selectionEnd, was: v, s: v.length, e: v.length }; return; /* (ans and the key mod: ans mod, not ansmod; and ⌫ takes the key back in one press on one line too: DK02) */ } // (#1, :=: not drawn; the whole expression goes on in the field, NG-640)
    QC.textbook.math(ML.el);
    if (tex) ML.el.executeCommand(['insert', tex, { selectionMode: 'placeholder' }]);
    put();
    if (document.activeElement !== ML.el && !keyTurn.aside) QC.textbook.focus(ML.el);
    mlChanged();
  }
  // ⌫ ◀ ▶ AC in the textbook input
  function mlAction(a) {
    if (ML.ime) ML.ime.finish(); const mf = ML.el, just = ML.key && ML.key.now === mf.getValue('latex') && ML.key.then === mf.position; if (a === 'del' && !just && QC.textbook.back(ML, exprEl, exprChanged)) { ML.key = null; if (document.activeElement !== mf && !keyTurn.aside) QC.textbook.focus(mf); return; } if (a === 'del') { const k = ML.key; if (k && k.now === mf.getValue('latex') && k.then === mf.position) { QC.textbook.set(mf, k.tex); mf.position = k.at; } else mf.executeCommand('deleteBackward'); ML.key = null; }
    else if (a === 'left') mf.executeCommand('moveToPreviousChar');
    else if (a === 'right') mf.executeCommand('moveToNextChar');
    else if (a === 'clear') QC.textbook.set(mf, '');
    if (document.activeElement !== mf && !keyTurn.aside) QC.textbook.focus(mf);
    mlChanged();
  }
  function action(a) {
    if (a === 'eq' && !EK.box && KM.field()) { KM.pane.keep(); return; } if (a === 'eq' && rpnKeys && !boxed() && !histEdit) { rpnEnter(); return; } // ((1.22.0, 7) RPN: ENTER)
    const f = tgt(); if (f === exprEl && (a === 'del' || a === 'clear')) exprEl.gen.next(); // ((A9) ⌫ and AC edit it)
    // ((1.17.1) the owner's choices of 11-29 14:43: = again does nothing; ⌫ takes the last character away and the expression can be
    // changed (= then makes a new line), as ◀ ▶; AC empties the field; the line goes back to the history)
    if (kept && f === exprEl && !editTarget) {
      if (a === 'eq') { commit(); return; } // ((1.18.0, 11-30 07:28) commit says that it is in the history as #n, or works it out again when a setting changed)
      if (a === 'del' || a === 'left' || a === 'right') releaseKept('edit');
      else if (a === 'clear') releaseKept('clear');
    }
    // ((2.1.0, feature/mathlive) the textbook input: ⌫ ◀ ▶ AC in the math-field; = with a box still empty says so)
    if (mlOn() && f === exprEl && !editTarget) {
      if (a === 'del' || a === 'left' || a === 'right' || a === 'clear') { mlAction(a); return; }
      const box = exprEl.value.includes('□');
      if (a === 'eq' && (box || (ML.bad && ML.el.getValue('latex').trim() && !exprEl.value.trim()))) {
        msgEl.className = 'msg error'; msgEl.textContent = box ? tr('t.fill-in-the-empty-boxes.1c422e', 'Fill in the empty boxes first', '空の箱を先に埋めてください') : ML.bad.startsWith('not read: ') ? trf('t.cannot-be-read-here-check.d4bce9', '“{0}” cannot be read here: check how it is written', '「{0}」の部分を読み取れません。書き方を確認してください', toDisplay(ML.bad.slice(10))) : tr('t.this-expression-cannot-be.33b0e3', 'This expression cannot be shown in the textbook input', 'この式は教科書入力では表せません');
        if (box) { ML.el.executeCommand('moveToMathfieldStart'); ML.el.executeCommand('moveToNextPlaceholder'); QC.textbook.focus(ML.el); }
        return;
      }
    }
    const v = f.value;
    const s = f.selectionStart, e = f.selectionEnd;
    switch (a) {
      case 'del': {
        const k = insert.done; insert.done = null;
        if (k && k.f === f && k.now === v && k.at === s && k.to === e) { f.value = k.was; f.setSelectionRange(k.s, k.e); targetChanged(); break; }
        // ((1.20.0) the natural display: ⌫ after a "(" of a box, a "/", a "^" or the name of √ does not break the fraction or the
        // power: a structure whose boxes are empty goes as a whole, else the caret goes to the place before (as ◀))
        if (S.natural && f === exprEl && !editTarget && window.QMath && QMath.backspace && (s === e || v.slice(s, e) === '□')) {
          const b = QMath.backspace(v, s === e ? s : s);
          if (b && b.del) { f.value = v.slice(0, b.del[0]) + v.slice(b.del[1]); f.setSelectionRange(b.del[0], b.del[0]); targetChanged(); break; }
          if (b && b.move) { naturalMove(-1); updateNextBox(); updateMathView(); break; }
        }
        // what one key put in goes as a whole while nothing is typed in it: sin(|), integrate(|, 0, 1), (|)/(□), ans, " = " (QalcCore.typed.erased: NG-155, NG-156, NG-158)
        const all = s === e || v.slice(s, e) === '□' ? QalcCore.typed.erased(v, s) : null;
        if (all) { f.value = v.slice(0, all[0]) + v.slice(all[1]); f.setSelectionRange(all[0], all[0]); }
        else if (s !== e) { f.value = v.slice(0, s) + v.slice(e); f.setSelectionRange(s, s); }
        else if (s > 0) {
          let n = 1; // (a whole surrogate pair)
          if (/[\uDC00-\uDFFF]/.test(v[s - 1] || '')) n = 2;
          f.value = v.slice(0, s - n) + v.slice(e);
          f.setSelectionRange(s - n, s - n);
        }
        targetChanged();
        break;
      }
      case 'clear':
        // (1.16.0, the review of 11-24, R2: AC while a line of the history is edited stops the editing, as ✕ does: the history
        // stays as it was, the field is empty; until then the editing went on, and the next new calculation took that line's place)
        if (f === exprEl && histEdit) { endHistEdit(false); f.value = ''; targetChanged(); QC.steps.before(v); break; } // (what was typed for that line: ↶)
        if (EK.box) { EK.clearLine(); targetChanged(); break; } // (its line)
        f.value = ''; // (AC is next to ⌫: a long expression cleared by mistake can be brought back, ↶)
        targetChanged();
        break;
      case 'eq': if (editTarget) formCalculate(); else commit(); break;
      case 'more': {
        // "more…": the function list, showing the functions of this page's field
        const tab = PAGE_TABS.find((t) => t[0] === page);
        openCatalog('functions', tab && tab[3]);
        break;
      }
      case 'kbd': toggleKeyboard(); break;
      case 'left': {
        // in a form: from the start of a box (or from a box selected as a whole) to the box before
        if (f === editTarget && (boxSelected(f) || (s === 0 && e === 0)) && formMove(f, 'prev')) break;
        CF.navSel = null;
        if (naturalMove(-1)) { updateSuggest(false); updateNextBox(); updateMathView(); break; }
        // a selection collapses to its start; otherwise one character back (a surrogate pair counts as one)
        let p = s;
        if (s === e && p > 0) p -= /[\uDC00-\uDFFF]/.test(v[p - 1]) && p > 1 ? 2 : 1;
        f.setSelectionRange(p, p);
        if (f === exprEl) { updateSuggest(false); updateNextBox(); }
        break;
      }
      case 'right': {
        if (f === editTarget && (boxSelected(f) || (s === v.length && e === v.length)) && formMove(f, 'next')) break;
        CF.navSel = null;
        if (naturalMove(1)) { updateSuggest(false); updateNextBox(); updateMathView(); break; }
        // ((2.5.0) nothing but brackets and a sign up to the next box to fill in: that box, (12)/(□))
        const box = /^[)\]\s/^×÷·,;(]*□/.exec(v.slice(e));
        if (box) { f.setSelectionRange(e + box[0].length - 1, e + box[0].length); if (f === exprEl) { updateSuggest(false); updateNextBox(); } break; }
        let p = e;
        if (s === e && p < v.length) p += /[\uD800-\uDBFF]/.test(v[p]) && p + 1 < v.length ? 2 : 1;
        f.setSelectionRange(p, p);
        if (f === exprEl) { updateSuggest(false); updateNextBox(); }
        break;
      }
    }
    if (f === exprEl) { liveCaret(); revealX(exprEl); } // (1.16.2, E2; (1.16.3, C1) the caret in sight sideways after ◀ ▶)
  }
  let kbdMinH = 0, kbdW = 0;
  function toggleKeyboard(force) {
    const text = force !== undefined ? force : exprEl.inputMode !== 'text';
    exprEl.inputMode = text ? 'text' : 'none'; QC.offers.update();
    for (const b of formBoxes()) b.inputMode = exprEl.inputMode; // the boxes of an open calculus form too
    if (histEdit && histEdit.cell) histEdit.cell.inputMode = exprEl.inputMode; // (1.16.2, E2: and the box of the line)
    document.body.classList.toggle('kbd', text);
    kbdMinH = window.innerHeight; kbdW = window.innerWidth;
    const f = !editTarget && liveCellOn && histEdit && histEdit.cell && histEdit.cell.isConnected ? histEdit.cell : tgt();
    f.blur();
    setTimeout(text ? () => f.focus() : focusExpr, 30);
    if (ML.el) mlFromField(); // (NG-644: with ⌨ the textbook input had no keyboard at all)
    updateToolbar();
  }
  // When the phone keyboard is closed (for example with the back gesture) the page grows
  // again; bring the on-screen keypad back instead of leaving an empty area.
  window.addEventListener('resize', () => { // (the carets kept in sight: caretKept)
    if (exprEl.inputMode !== 'text') return;
    if (window.innerWidth !== kbdW) { kbdW = window.innerWidth; kbdMinH = window.innerHeight; return; }
    kbdMinH = Math.min(kbdMinH, window.innerHeight);
    if (window.innerHeight > kbdMinH * 1.3) toggleKeyboard(false);
    else if (liveCellOn && histEdit) revealCaret(); // (1.16.2, E2: the caret in the line stays in sight)
    else histEl.scrollTop = histEl.scrollHeight;
  });
  exprEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); if (rpnKeys && !histEdit) rpnEnter(); else commit(); }
  });
  // A hardware keyboard (1.12.0; Chromebooks, tablets): Enter calculates (above), Esc closes what is
  // open or clears the field (with "Undo"), Ctrl+Z and Ctrl+Y (or Ctrl+Shift+Z) undo and redo the
  // changes of the field, Ctrl+C with nothing selected copies the result (of the preview, else the
  // newest one in the history)
  document.addEventListener('keydown', (e) => {
    if (e.isComposing || e.keyCode === 229) return;
    const inField = e.target === exprEl || e.target === document.body || !e.target.closest || !e.target.closest('input, textarea, select, [contenteditable]');
    if (e.key === 'Escape') {
      e.preventDefault();
      if (QC.stop.key() || (window.qalcBack && window.qalcBack())) return;
      if (exprEl.value) action('clear');
      return;
    }
    if (!(e.ctrlKey || e.metaKey) || e.altKey || !inField || QC.steps.key(e)) return;
    if (e.key.toLowerCase() === 'c' && exprEl.selectionStart === exprEl.selectionEnd) {
      const pv = QC.seen.value().trim(), last = history.length ? displayResult(history[history.length - 1]) : '';
      const t = /^[=≈]/.test(pv) ? pv : last;
      if (!t) return;
      e.preventDefault();
      // (1.16.0, R8: without the groups of digits; (1.17.1, found by the full suite f1171b, UX07) and without "= " when the space is a
      // no-break one, as in the answer kept in the field after = ("= 42"): Ctrl+C copied "= 42" there, "42" before)
      copyText(ungroupText(t.replace(/^=[\s  ]+/, '')));
    }
  });
  // some keyboards send a line break as text instead of an Enter key press
  exprEl.addEventListener('beforeinput', (e) => {
    // ((1.17.1) the keyboard of the phone after =, as the keys: Enter does nothing, a character starts a new calculation or goes on
    // from the answer, a deletion changes the expression)
    if (kept) {
      const t = e.inputType || '';
      if (t === 'insertLineBreak' || t === 'insertParagraph') { e.preventDefault(); return; }
      if (t.indexOf('insert') === 0 && t !== 'insertFromPaste' && t !== 'insertCompositionText' && typeof e.data === 'string' && e.data) {
        e.preventDefault();
        const on = keptGoesOn(e.data, false);
        releaseKept('type');
        exprEl.value = on && S.auto_ans && history.length ? keptGoesOn.from(e.data) : e.data;
        exprEl.setSelectionRange(exprEl.value.length, exprEl.value.length);
        normalizeField();
        exprChanged(true);
        return;
      }
      if (t.indexOf('delete') === 0) releaseKept('edit');
    }
    if (e.inputType === 'insertText' && e.data === '(' && !kept && exprEl.selectionStart !== exprEl.selectionEnd) { e.preventDefault(); insert('(', 0); } else if (e.inputType === 'insertText' && stepOver(exprEl, e.data || '')) { e.preventDefault(); exprChanged(true); } else if (e.inputType === 'insertLineBreak' || e.inputType === 'insertParagraph') { e.preventDefault(); commit(); }
  });
  // (1.17.1) a word being composed (a Japanese keyboard) takes the place of a kept expression
  exprEl.addEventListener('compositionstart', () => { if (kept) { releaseKept('type'); exprEl.select(); } });
  // (1.16.0, the owner's note of 11-24, P1) a column or a table copied from a spreadsheet (values on lines, or with tabs)
  // became one line, "1200 850 -300", its spaces read as groups of digits (= 1,200,550, without a word): two or more values
  // pasted are asked about (add them up, lines of the notes, data of the statistics, a matrix). One line pastes as before.
  exprEl.addEventListener('paste', (e) => {
    if (kept) { releaseKept('type'); exprEl.select(); } // ((1.17.1) what is pasted after = is a new calculation)
    const text = e.clipboardData ? e.clipboardData.getData('text') : '', P = pastedValues(text);
    if (!P && (QC.ends.unsure(text) || QalcCore.answer.pastedAnswer(text, decSign('0.0').charAt(1)))) { e.preventDefault(); pasteText(text); return; } else if (!P) { if (/[\r\n\t]/.test(text)) { e.preventDefault(); pasteText(text); } return; } // (A05: one cell copied in a spreadsheet ends with a line break: in at the caret, which stays after it)
    e.preventDefault();
    pasteChoice(P);
  });
  exprEl.addEventListener('input', (e) => { exprEl.gen.next(); // ((2.2.0, A9) typed, pasted, an IME, undone by the keyboard
    if (kept && exprEl.value.trim() !== kept.raw) releaseKept('type'); // ((1.17.1) the field changed by other means)
    if (!e.isComposing) normalizeField();
    if (/[\r\n]/.test(exprEl.value)) {
      const hadEnd = /[\r\n]\s*$/.test(exprEl.value), put = /^insertFrom/.test(e.inputType || ''), at = exprEl.selectionStart, a = exprEl.value.slice(0, at), line = (t) => t.replace(/\s*[\r\n]+\s*/g, ' ');
      const left = line(put ? a.replace(/[\r\n]\s*$/, '') : a).trimStart(); exprEl.value = (left + line(exprEl.value.slice(at))).trim(); exprEl.setSelectionRange(left.length, left.length);
      if (hadEnd && !put) { commit(); return; } // (IP-2: a cell copied in a spreadsheet ends with a line break: pasted into 5 × it was worked out at once, before the rest was typed)
    }
    // ((2.2.0, D-054 ⑥ S2) typed with the keyboard: <= >= != -> become ≤ ≥ ≠ → (not 5!=120; Settings › Input: qalc.symreplace)
    if (e.inputType === 'insertText' && store.get('qalc.symreplace', true) !== false && exprEl.selectionStart === exprEl.selectionEnd) {
      const at = exprEl.selectionStart, rep = QalcCore.symbols.typedReplace(exprEl.value.slice(0, at));
      if (rep !== null) { exprEl.value = rep + exprEl.value.slice(at); exprEl.setSelectionRange(rep.length, rep.length); }
    }
    // same as the on-screen operator keys: "*" typed into an empty field continues from ans
    if (S.auto_ans && history.length && (!e.inputType || e.inputType.indexOf('insert') === 0) &&
        /^[*/^×÷·\uFF0A\uFF0F\uFF3E]$/.test(exprEl.value)) {
      exprEl.value = 'ans' + exprEl.value;
      exprEl.setSelectionRange(exprEl.value.length, exprEl.value.length);
    }
    exprChanged(true);
  });
  exprEl.addEventListener('focus', () => { liveCellOff(false); updateToolbar(); }); // (1.16.2, E2: the caret in the field again)
  // ((1.17.1) a tap on a kept expression changes it, with the caret where it was tapped; a finger moved sideways only scrolls it
  // (no click then))
  exprEl.addEventListener('click', () => { if (kept) releaseKept('edit'); }); $('#app').addEventListener('click', () => { if (document.activeElement === document.body && exprEl.inputMode === 'none' && getSelection().isCollapsed) focusExpr(); }); // (NG-646: a tap beside the keys, on the notation, took the hardware keyboard away)
  // the caret was put somewhere else by touching the field
  exprEl.addEventListener('click', (e) => { if (!kept && !mlOn()) QC.offers.tapLine(exprEl, e.clientX); updateSuggest(false); updateNextBox(); }); // ((2.6.0, D-276) the number that was tapped, all of it; not behind the end of the line, where one goes on typing)

  // (1.16.2, R2, the review of 11-24 21:43) a long expression gets smaller, down to 70 % of its size, before it takes more
  // lines (a matrix took three lines at 26 px and pushed the preview away); a shorter one gets its size back. box: the field
  // or the box of a line being edited; lh: its line height; pad: its padding top and bottom
  function fitText(box, base, lh, pad, least) {
    let fs = base;
    const min = Math.max(least || 0, base * 0.7), one = () => box.scrollHeight <= Math.ceil(fs * lh + pad + 1);
    const long = box.value.length > 2000; unkern(box, box.value); // (2.6.0: a long one is not tried in each size)
    if (long && wrapMode() === 'edge') fs = min; box.style.fontSize = fs + 'px'; if (!box.value || box === exprEl && !box.value.trim()) return fs;
    if (wrapMode() !== 'edge') return fs; // ((1.16.3, F1) after N characters: N characters at the size chosen; never: one line)
    // (measured without the least height of the box: a box of 48 px holds one line of 26 px)
    const mh = box.style.minHeight;
    box.style.minHeight = '0px';
    box.style.height = 'auto';
    while (!one() && fs > min + 0.05) { fs = Math.max(min, fs * 0.93); box.style.fontSize = fs.toFixed(2) + 'px'; }
    box.style.minHeight = mh;
    return fs;
  }
  function autosize() {
    // ((2.6.0, the type of SCREENS 02) what is under the field is of the expression before until the new answer is there: its unit line and the values of the programmer's page do nothing meanwhile, and "View in
    // full" waits for the answer (openWhole): 1 + 15 typed and ⤢ tapped at once was shown there with the 2 of 1 + 1
    for (const x of document.querySelectorAll('#unitline, .prog-vals')) /** @type {HTMLElement} */ (x).inert = !!liveRes && liveRes.of !== exprEl.value;
    const wb = document.getElementById('wholebtn'); // (1.16.2, W: ⤢ while the field holds something, also after =)
    if (wb) wb.hidden = !exprEl.value.trim(); if (window.qalcClip) window.qalcClip.show(); // ((2.3.0) "Paste" only over an empty field)
    if (kept) { keptFit(); return; } // ((1.17.1, the owner's request of 11-29 15:48) one gray line after =)
    // ((1.20.0) in the natural display the field is the expression's reading, smaller: the notation above it is the display)
    // ((2.0.0, the review of 12-07 14:46, 11) not smaller than 13 px when it is shown; a longer one wraps and scrolls)
    const natF = !!exprEl.closest('.entry.natural');
    fitText(exprEl, natF ? Math.max(13, 17 * textScale()) : 26 * textScale(), 1.25, 4, natF ? 13 : 0);
    wrapWidth(exprEl); // (1.16.3, F1: as wide as N characters)
    exprEl.style.height = 'auto';
    // ((1.16.2, S1, the review of 11-24 22:22) the highest it can be is also what style.css allows (3.9em: smaller with R2's
    // smaller text) and what the screen leaves: when the expression does not fit, the field scrolls with a finger, with a thin
    // bar; it was hidden (scrollHeight 95, clientHeight 71) and the start of the expression could not be brought back)
    exprEl.style.maxHeight = ''; const h = exprEl.scrollHeight, cs = getComputedStyle(exprEl), low = parseFloat(cs.maxHeight) || Infinity, two = Math.ceil(2.5 * parseFloat(cs.fontSize)) + 4, css = low > 1 && low < two ? two : low; if (css !== low) exprEl.style.maxHeight = css + 'px'; // num-ok: draw (2.4.0: two whole lines with the text of the phone at 200 %, whose em is that of 100 %: 1.3 lines were seen)
    const max = Math.min(css, Math.round((liveCellOn ? 44 : 110) * textScale())); // (1.16.2, E2: one line while typing in the line)
    exprEl.style.height = Math.min(h, max) + 'px';
    exprEl.style.overflowY = h > max + 1 || exprEl.scrollHeight > exprEl.clientHeight + 1 ? 'auto' : 'hidden';
    revealX(exprEl); // (1.16.3, F1)
  }
  // ((1.16.3, F1) the field and the box of a line being edited are each in a box that scrolls sideways (.wscroll): with "after N characters" the field is as wide as its text up to N characters (at least the width of the screen), and the caret is kept in sight sideways; with "never" the field scrolls in itself)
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
    Object.assign(m.style, { position: 'absolute', visibility: 'hidden', whiteSpace: 'pre', left: '-9999px', top: '0', fontFamily: cs.fontFamily, fontSize: cs.fontSize, fontWeight: cs.fontWeight, letterSpacing: cs.letterSpacing, fontVariantNumeric: cs.fontVariantNumeric, fontKerning: cs.fontKerning });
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
    QC.give.fade(sc);
  }
