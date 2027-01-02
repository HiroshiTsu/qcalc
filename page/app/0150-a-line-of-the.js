  // ------------------------------------------------- a line of the history edited in place (1.15.0)
  // The owner's design of 11-23 09:12: touching the expression of a line (or ⋯ "Edit expression") puts it into the field
  // with a band above it, "Editing a line of the history", with "As a new line" and ✕. "=" then puts the new expression
  // and its result in that place: ★ and the note stay, the time of the change is kept beside the time of the line, and
  // "Edited" with "Undo" shows for a few seconds. The lines below that went on from it (ans, ans2 … of the lines above, or
  // a variable it defines) can be worked out again too, after one question; Undo takes them back as well. A line is worked
  // out with the settings of now, as a new line would be (a line of another base gets the base of now: the band says so).
  // The engine keeps its ans and its variables as the history now has them (set_ans; the newest definition of a name is
  // worked out again when an older one was).
  let histEdit = null; // { h, keep: what the field held before }
  const editBand = el('div', { id: 'hist-edit', class: 'hedit', role: 'region', hidden: true, 'aria-label': tr('t.editing-a-line-of-the.065f65', 'Editing a line of the history', '履歴の行を直しています') });
  // ((2.4.0, D-236, K-1, the owner's choice A) one row: "#1", "Replace" (what = does, the button that stands out), "New line", "Cancel" in words (1.17.1: the owner did not find
  // the small ✕). Until 2.3.1 the button that stood out was "As a new line", and that = replaces the line was only in a small tip that made the band higher)
  editBand.append(el('span', { class: 'hedit-t', 'aria-hidden': 'true' }),
    tapButton({ class: 'btn hedit-put', type: 'button', text: tr('t.replace.a7cf7b', 'Replace', '置き換える') }, () => commit()),
    tapButton({ class: 'btn hedit-new', type: 'button', text: tr('t.new-line.7c2410', 'New line', '新しい行に') }, () => endHistEdit(true)),
    tapButton({ class: 'btn hedit-cancel', type: 'button', text: tr('t.cancel.77dfd2', 'Cancel', 'やめる'), 'aria-label': tr('t.stop-editing-nothing-changes.dabd48', 'Stop editing (nothing changes)', '編集をやめる（何も変わりません）') }, () => endHistEdit(false)),
    el('span', { class: 'hedit-n', hidden: true }));
  $('.entry').insertBefore(editBand, $('.entry').firstChild);
  // (1.16.2, M1, the owner's report of 11-24 18:50) An answer tapped into the empty field makes a new line with its value
  // (= adds a line), but where the answer looks like its expression (a matrix of x/… with x not defined) it could not be
  // told from touching the expression, which edits the line: the owner changed the numbers and got a new line #52. A pale
  // band in the place of the editing band says so, "Making a new line from the answer of #51", with "Edit this line" (that
  // line edited: its expression in the field, or what the field holds when it was changed since the tap) and ✕. It goes
  // with =, AC, the field emptied, ✕, and the line edited or gone; not for a tap while a formula is typed (a click on a cell).
  const fromEl = el('div', { id: 'hist-from', class: 'hedit hfrom', role: 'region', hidden: true, 'aria-label': tr('t.a-new-line-from-an-answer.4c949c', 'A new line from an answer', '答えから新しい行') });
  fromEl.append(el('span', { class: 'hedit-main' }, el('span', { class: 'hedit-t' }),
    tapButton({ class: 'btn hfrom-edit', type: 'button', text: tr('t.edit-this-line.95efd4', 'Edit this line', 'この行を直す') }, () => editFromBand())),
    tapButton({ class: 'icon-btn hedit-x', type: 'button', text: '✕', 'aria-label': tr('t.close-the-field-stays-as-it.bb672c', 'Close (the field stays as it is)', '閉じる（入力欄はそのまま）') }, () => hideFromBand()));
  $('.entry').insertBefore(fromEl, editBand.nextSibling);
  function showFromBand(h, after) {
    fromBand = { h, after };
    const t = trf('t.making-a-new-line-from-the.e8d662', 'Making a new line from the answer of #{0}', '#{0} の答えから新しい行を作っています', h.n);
    fromEl.querySelector('.hedit-t').textContent = t;
    fromEl.hidden = false;
    $('#status').textContent = t;
  }
  function hideFromBand() { if (!fromBand) return; fromBand = null; fromEl.hidden = true; }
  function editFromBand() {
    const B = fromBand;
    hideFromBand();
    if (!B || history.indexOf(B.h) < 0) return;
    const cur = exprEl.value, changed = !!cur.trim() && cur !== B.after;
    startHistEdit(B.h);
    if (changed) { exprEl.value = cur; exprEl.setSelectionRange(cur.length, cur.length); exprChanged(); }
  }
  // (1.16.0, the review of 11-24, R3) The angle unit a line was worked out with (h.angle, kept from 1.16.0): editing it, working it
  // out again (the lines below, other digits) and making its definitions again use it, not the setting of now (until then
  // sin(30) worked out in degrees gave −0.988… after the setting went back to radians, without a word). A line of an earlier
  // version has none: the setting of now, and the band says so when its expression has a function of angles.
  const angleIn = (e) => QalcCore.asks.angled(e) || QalcCore.asks.calls(e, 'arg').length > 0 || e.indexOf('°') >= 0;
  const ANGLE_NAME = () => ({ rad: tr('t.radians.75a9c8', 'radians', 'ラジアン'), deg: tr('t.degrees.a63788', 'degrees', '度'), gra: tr('t.gradians.252ace', 'gradians', 'グラード') });
  const lineOpts = (h) => engineOpts.shown(h && h.angle ? { angle: h.angle } : {});
  function angleNote(h) {
    const N = ANGLE_NAME();
    if (h.angle && h.angle !== S.angle) return trf('t.this-line-was-worked-out-in.678091', 'This line was worked out in {0}: it is worked out in {0} again', 'この行は{0}で計算しました。{0}のまま計算します', N[h.angle] || h.angle);
    if (!h.angle && angleIn(String(h.expr || ''))) return trf('t.the-angle-unit-of-this-line.c5faa5', 'The angle unit of this line was not kept: it is worked out in {0}, as set now', 'この行には角度の単位が記録されていないので、今の設定（{0}）で計算します', N[S.angle] || S.angle);
    return '';
  }
  function startHistEdit(h) {
    if (history.indexOf(h) < 0 || QC.turn.wait(() => startHistEdit(h), '✎ #' + h.n)) return;
    if (kept) releaseKept('clear'); // ((1.17.1) the field empty under the band, as it was kept back by ✕)
    if (histSel) closeHistSelect();
    hideFromBand(); // (1.16.2, M1)
    const left = histEdit && histEdit.h !== h && exprEl.value !== toDisplay(histEdit.h.expr) ? { h: histEdit.h, v: exprEl.value, s: exprEl.selectionStart, e: exprEl.selectionEnd, steps: QC.steps.take() } : null;
    if (!histEdit) histEdit = { h, keep: exprEl.value, steps: QC.steps.take() };
    else histEdit.h = h;
    liveCellOff(false); // (1.16.2, E2: another line touched: the caret in the field, as before)
    const n = editBand.querySelector('.hedit-n'), b = Number(h.base || 10), now = Number(S.base);
    n.textContent = [b !== now ? trf('t.this-line-was-in-it-is.e03478', 'This line was in {0}; it is worked out in {1}, as set now', 'この行は {0} でした。今の設定の {1} で計算します', BASE_NAME[b] || String(b), BASE_NAME[now] || String(now)) : '', angleNote(h)].filter(Boolean).join(' ');
    n.hidden = !n.textContent;
    editBand.querySelector('.hedit-t').textContent = '#' + h.n;
    editBand.setAttribute('aria-label', trf('t.editing.18f139', 'Editing #{0}', '#{0} を編集中', h.n));
    editBand.hidden = false;
    exprEl.value = toDisplay(h.expr);
    exprEl.setSelectionRange(exprEl.value.length, exprEl.value.length);
    QC.steps.begin(); // (↶: what is typed for this line; before it, what was being typed for another one, Q-11)
    if (left) { QC.back.leave(left); QC.steps.leave(() => { if (histEdit && history.indexOf(left.h) >= 0) backToDraft(left); }); }
    exprChanged();
    markEditing();
    refreshSteps();
    // (1.16.0: in sight once the band is up and the field has grown, fix/hist-edit-scroll)
    revealHistLine(h);
    $('#status').textContent = tr('t.editing-a-line-of-the.ebe6cd', 'Editing a line of the history: = puts the new result in its place', '履歴の行を編集しています。= を押すと、その行が新しい式と答えに置き換わります');
    focusExpr();
    // (1.16.0, R9) the first time: what touching an expression does, in a message that goes by itself
    if (store.get('qalc.hedittip', false) !== true) { store.persist('qalc.hedittip', true); toast(tr('t.or-replace-changes-this-line.eb3e68', '= or Replace changes this line', '= か「置き換える」で、この行を直します'), 4000); }
  }
  function backToDraft(d) { QC.back.drop(d.h); startHistEdit(d.h); exprEl.value = d.v; QC.steps.give(d.steps); exprChanged(); exprEl.setSelectionRange(d.s, d.e); }
  // ((2.6.0, H1, H2) the row with the way back (qc-back.js): to what was being typed for another line, and to the line out of date that the field uses
  QC.back.start({ el, tap: tapButton, after: fromEl, field: exprEl, box: histEl, lines: () => history, focus: focusExpr, edit: backToDraft,
    fresh: (d) => { endHistEdit(true); exprEl.value = d.v; exprChanged(); exprEl.setSelectionRange(d.s, d.e); focusExpr(); }, show: (h) => { revealHistLine(h); flashLines([h]); }, home: (end) => { histReveal = null; histEl.scrollTop = histEl.scrollHeight - histEl.clientHeight - end; },
    old: (t) => QalcCore.lex.refsIn(t).map((n) => history.find((x) => x && String(x.n) === n)).concat(QalcCore.lex.ansIn(t).map((d) => history[histEdit ? ansIdx(history.indexOf(histEdit.h), d) : ansNowAt(d)])).filter((h) => h && QalcCore.history.isStale(h)),
    say: { name: tr('t.the-way-back.bbeb87', 'The way back', '元の場所に戻る'), close: tr('t.close-the-field-stays-as-it.bb672c', 'Close (the field stays as it is)', '閉じる（入力欄はそのまま）'), back: tr('t.back.b52b36', 'Back', '戻る'), show: tr('t.show-the-line.fa7f91', 'Show the line', '元の行へ'), fresh: tr('t.new-line.7c2410', 'New line', '新しい行に'),
      draft: (n, v) => trf('t.draft-of.b68944', 'Draft of #{0}: {1}', '#{0} の下書き：{1}', n, clip(v, 60)), old: (h) => trf('t.may-be-out-of-date.15296f', '⚠ #{0} ({1}) may be out of date', '⚠ #{0}（{1}）は古いかもしれません', h.n, clip(displayResult(h).replace(/^[=≈] /, ''), 24)) } }); // reply-ok: the answer as it is shown
  function markEditing() { kmSync(); for (const it of histEl.querySelectorAll('.h-item')) it.classList.toggle('editing', !!histEdit && it._h === histEdit.h); syncLiveRow(); }
  onScreen(4, () => { if (histEdit) syncLiveRow(); });
  // (1.16.2, E, the owner's wish of 11-24 18:53: as a spreadsheet changes the cell while its formula is typed in the formula
  // bar) The line being edited shows in its place, as it is typed below: a box with the expression typed, and small and grey
  // "Before: …" (the line as it is, in one or two lines). ((2.4.0, K-1) its new answer, an error and "Editing #51" are not there: they are
  // under the field and in the band, and were on the screen twice) The history itself changes only with = and "Replace"; "Cancel", back and
  // "New line" show the line as it was. The line stays in sight when it grows (revealHistLine, only when it was in sight).
  // ((2.0.0, the review of 12-06) a line of the history kept by a tool of IT: { tool, icon, input, answer, state }; its expression is
  // empty for the engine (nothing refers to it, it is never worked out again), its answer text (not a value: #12 of it says so)
  // ((2.3.1, D-189) the gate of a line of a tool (its answer a text, not an expression of the engine): an answer with a value, the number that ans and #n
  // take that of the answer, and what was put in the same after it was saved and read; for sets and logic of the input field (again) the answer
  // once more, worked out from what was saved. A Stop: no line, and ans stays (itCommit asks before the engine is given it)
  function toolLinePassed(/** @type {any} */ o) {
    return QalcCore.gate.gate('history', o, () => {
      const key = 'qalc.it.' + o.tool, st = o.state ? store.saved.decode(key, store.saved.encode(key, o.state, store.form()), store.form()) : null, a = String(o.answer || '');
      const right = !!a.trim() && !/\b(?:NaN|undefined)\b|\[object /.test(a) && JSON.stringify(st) === JSON.stringify(o.state || null) && (o.value === undefined || a.split(' ')[0] === String(o.value)) && (!o.again || o.again(st).includes(a));
      return right ? null : { what: tr('t.not-kept-worked-out-again.a44b3a', 'Not kept: worked out again, the expression does not give the answer shown', '履歴に残しませんでした：式を計算し直すと、画面の答えと合いません') };
    });
  }
  // ((2.5.0, T-3, D-244 no. 11) o.num: { v, approx } the number of an answer kept with a button (valueFor of it.js), with its unit: #n takes it; ans stays the last answer of = (noans)
  // (QalcCore.history.isToolNum: such a value, as it is kept, written in a CSV file and read back)
  function addToolLine(o) {
    const passed = toolLinePassed(o);
    if (QalcCore.gate.isStop(passed)) { toast(passed.what, 5000); return; }
    // ((2.2.0, ChatGPT's 2nd review, QRF-69, QRF-70) room and a number for the line, said before (until then "Kept" while 300 ★ lines took it away)
    if (!histStore.room()) return;
    if (histEdit) endHistEdit(true);
    if (kept) releaseKept('clear');
    const t = TOOLS.find((x) => x[0] === o.tool);
    histStore.add(Object.assign({ tool: o.tool, icon: o.icon || (t ? t[2] : '◆'), tin: clip(String(o.input || ''), 2000), expr: '', result: clip(String(o.answer || ''), 4000), state: o.state ? store.saved.encode('qalc.it.' + o.tool, o.state, store.form()) : null, base: 10, angle: S.angle, msgs: [], t: clock.now() }, o.mini ? { mini: o.mini } : {}, o.value !== undefined ? { input: o.value } : o.num && QalcCore.history.isToolNum(o.num.v) ? Object.assign({ input: o.num.v, noans: true }, o.num.approx ? { approx: true } : {}, o.num.near ? { near: [o.num.v] } : {}) : {}));
    histStore.keep(history);
    historyChanged();
    if (o.value !== undefined) histStore.asAns(history[history.length - 1]);
    histEl.scrollTop = histEl.scrollHeight;
    histPinned = true;
    toast(tr('t.kept-in-the-history.482679', 'Kept in the history', '履歴に残しました'), 1800);
  }
  function syncLiveRow() {
    const H = histEdit && history.indexOf(histEdit.h) >= 0 ? histEdit.h : null;
    for (const it of histEl.querySelectorAll('.h-item.live')) {
      if (H && it._h === H) continue;
      it.classList.remove('live');
      const l = it.querySelector(':scope > .h-live'); if (l) l.remove();
      fitMatrices(it); // ((2.3.1, HW-1) its answer, hidden until now, made to fit the width of now)
    }
    if (!H) { liveCellOff(true); return; }
    const it = Array.from(histEl.querySelectorAll('.h-item')).find((x) => x._h === H);
    if (!it) return;
    const r0 = it.getBoundingClientRect(), b0 = histEl.getBoundingClientRect(), seen = r0.bottom > b0.top && r0.top < b0.bottom;
    // (E2) the expression is a box to type in, the same one while the line is edited (histEdit.cell), joined to the field
    const cell = histEdit.cell || (histEdit.cell = liveCell());
    cell.setAttribute('aria-label', trf('t.expression-of-editing.1cb224', 'Expression of #{0} (editing)', '#{0} の式（編集中）', H.n));
    let box = it.querySelector(':scope > .h-live');
    if (!box || box._h !== H) {
      if (box) box.remove();
      box = el('div', { class: 'h-live' });
      box._h = H;
      box.append(wrapScroll(cell), el('div', { class: 'h-live-old' })); // ((1.16.3, F1) wrapScroll)
      it.insertBefore(box, it.querySelector(':scope > .h-expr'));
      if (liveCellOn && document.activeElement !== cell) { try { cell.focus({ preventScroll: true }); } catch (e) { cell.focus(); } }
    }
    it.classList.add('live');
    const v = exprEl.value;
    if (!liveComposing) {
      // (the field's caret is taken only when the field moved it since: one just moved in the box, not told yet, was taken back; NG-662)
      const at = exprEl.selectionStart + ',' + exprEl.selectionEnd, moved = cell.value !== v || at !== cell._at; cell._at = at;
      if (cell.value !== v) cell.value = v;
      if (moved && liveCellOn && document.activeElement === cell && (cell.selectionStart !== exprEl.selectionStart || cell.selectionEnd !== exprEl.selectionEnd)) cell.setSelectionRange(exprEl.selectionStart, exprEl.selectionEnd);
    }
    fitText(cell, 17 * histScale() * (H.fs || 1), 1.35, 8); // (1.16.2, R2 and Z4)
    wrapWidth(cell); // (1.16.3, F1)
    // ((1.16.2, S4) at most 40 % of the history high (and 3 lines): then it scrolls in itself, its caret in sight)
    cell.style.height = 'auto';
    const cmax = Math.max(parseFloat(getComputedStyle(cell).fontSize) * 1.35 * 3 + 10, Math.round(histEl.clientHeight * 0.4));
    cell.style.height = Math.min(cell.scrollHeight + (cell.offsetHeight - cell.clientHeight), cmax) + 'px'; // (border-box: its borders too)
    cell.style.overflowY = cell.scrollHeight > cell.clientHeight + 1 ? 'auto' : 'hidden';
    if (cell.style.overflowY === 'auto') { // (NG-655: also with the focus in it: turned, or = that failed, its caret was above or below the box)
      const sp = cellSpot(cell, document.activeElement === cell ? QC.caretAt(cell) : exprEl.selectionEnd || 0);
      if (sp.y < cell.scrollTop || sp.y + sp.h > cell.scrollTop + cell.clientHeight) cell.scrollTop = Math.max(0, sp.y + sp.h - cell.clientHeight + 4);
    }
    box.querySelector('.h-live-old').textContent = clip(tr('t.before.1fec3f', 'Before: ', '元：') + seenExpr(H.expr) + ' ' + displayResult(H, true), 1000) /* (two lines of it are seen) */;
    if (liveCellOn) revealCaret();
    else if (seen) revealHistLine(H, 400);
  }
  // (1.16.2, E2, the owner's decision of 11-24 19:14: "both, as in Excel") The line being edited can be typed in, in its
  // place as in a cell, or in the field below as in the formula bar: what is typed in one shows at once in the other. The
  // field stays the one text (exprEl): the box of the line passes what is typed in it to the field (and the field's input
  // runs as when typed there), and is given the field's text and caret back after every change. The keys, ◀ ▶, ⌫, Undo,
  // the suggestions and the hints, the taps on answers (their value or #n at the caret, as clicking a cell while a formula
  // is typed) all work on the field, whose caret is the box's; ⌨ opens the phone keyboard on the box. Pasted into the box,
  // a text goes in as it is (no sheet of values). = puts the line in its place, ✕ and back stop, as from the field.
  function liveCell() {
    const c = el('textarea', { class: 'h-cell h-live-e', rows: 1, inputmode: exprEl.inputMode === 'text' ? 'text' : 'none', enterkeyhint: 'go', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false' });
    // (the line's own taps and long touch, which keep the focus in the field, are not for the box)
    for (const ev of ['pointerdown', 'pointerup', 'contextmenu', 'click']) c.addEventListener(ev, (e) => e.stopPropagation());
    // (1.16.2, K2, the review of 11-24 20:53) the box is right-aligned: a tap on the empty part left of the text put the
    // caret at the start of the line (1200*1.1 and 5 gave 51200*1.1). A tap where there is no text: the caret at the end
    c.addEventListener('click', (e) => {
      if (c.selectionStart !== c.selectionEnd || !c.value) return;
      const r = c.getBoundingClientRect(), s = cellSpot(c, c.selectionStart);
      if (e.clientX - r.left < s.x - 8) {
        const n = c.value.length;
        c.setSelectionRange(n, n); exprEl.setSelectionRange(n, n);
        updateSuggest(false); updateNextBox();
      }
    });
    c.addEventListener('focus', () => {
      liveCellOn = true;
      document.body.classList.add('cell-on');
      exprEl.setSelectionRange(c.selectionStart, c.selectionEnd);
      autosize(); updateToolbar(); updateSuggest(false);
    });
    c.addEventListener('compositionstart', () => { liveComposing = true; });
    c.addEventListener('compositionend', () => { liveComposing = false; fromCell(null); });
    c.addEventListener('input', (e) => fromCell(e));
    c.addEventListener('beforeinput', (e) => { if (e.inputType === 'insertLineBreak' || e.inputType === 'insertParagraph') { e.preventDefault(); commit(); } });
    c.addEventListener('keydown', (e) => {
      if (e.isComposing || e.keyCode === 229) return;
      if (e.key === 'Enter') { e.preventDefault(); commit(); }
      else if (e.key === 'Escape') { e.preventDefault(); endHistEdit(false); }
      else QC.steps.key(e);
    });
    c.addEventListener('paste', (e) => {
      e.preventDefault();
      const raw = String((e.clipboardData && e.clipboardData.getData('text')) || '');
      if (!raw.trim()) return;
      exprEl.setSelectionRange(c.selectionStart, c.selectionEnd);
      pasteText(raw); // ((2.2.0, QRF-67) values asked about as in the field)
    });
    return c;
  }
  // what was typed in the box of the line, into the field (its own input then runs: Japanese full-width signs, ans …)
  function fromCell(e) {
    const c = histEdit && histEdit.cell;
    if (!c) return;
    exprEl.value = c.value;
    exprEl.setSelectionRange(c.selectionStart, c.selectionEnd);
    exprEl.dispatchEvent(new InputEvent('input', { bubbles: true, isComposing: !!(e && e.isComposing), inputType: (e && e.inputType) || 'insertText' }));
  }
  // the caret moved in the box (a tap, a drag, the arrows of a keyboard): the field's caret with it
  // ((1.16.3, F1) the caret kept in sight sideways when it moves: ◀ ▶, a tap, a drag)
  const caretX = () => { const a = document.activeElement; if (a === exprEl || (histEdit && a === histEdit.cell)) revealX(a); };
  document.addEventListener('selectionchange', caretX);
  exprEl.addEventListener('selectionchange', caretX);
  document.addEventListener('selectionchange', () => {
    const c = histEdit && histEdit.cell;
    if (!c || document.activeElement !== c || liveComposing) return;
    if (exprEl.selectionStart !== c.selectionStart || exprEl.selectionEnd !== c.selectionEnd) { exprEl.setSelectionRange(c.selectionStart, c.selectionEnd); c._at = c.selectionStart + ',' + c.selectionEnd; updateSuggest(false); updateNextBox(); }
  });
  // after a key that only moves the caret (◀ ▶) or changes the field: the box's caret as the field's
  function liveCaret() {
    const c = histEdit && histEdit.cell;
    if (!liveCellOn || !c || !c.isConnected || liveComposing) return;
    if (c.value !== exprEl.value) c.value = exprEl.value;
    if (document.activeElement !== c) { try { c.focus({ preventScroll: true }); } catch (e) { c.focus(); } }
    c.setSelectionRange(exprEl.selectionStart, exprEl.selectionEnd);
    revealCaret();
    revealX(c); // (1.16.3, F1)
  }
  function liveCellOff(refocus) {
    if (!liveCellOn) return;
    liveCellOn = false; liveComposing = false;
    document.body.classList.remove('cell-on');
    autosize();
    if (refocus && (!document.activeElement || document.activeElement === document.body)) focusExpr();
  }
  // where the caret is in the box of the line stays in sight above the keys when the line grows (the line as tall as it
  // is: from a copy of the box's text up to the caret)
  // where a position of the box is drawn, from a copy of its text with a mark there: { x, y, h } in the box
  function cellSpot(c, pos) {
    const cs = getComputedStyle(c), m = document.createElement('div');
    for (const k of ['width', 'fontFamily', 'fontSize', 'fontWeight', 'lineHeight', 'letterSpacing', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'borderTopWidth', 'borderLeftWidth', 'borderRightWidth', 'borderTopStyle', 'borderLeftStyle', 'borderRightStyle', 'boxSizing', 'textAlign']) m.style[k] = cs[k];
    Object.assign(m.style, { position: 'absolute', visibility: 'hidden', whiteSpace: cs.whiteSpace === 'pre' ? 'pre' : 'pre-wrap', overflowWrap: cs.overflowWrap || 'anywhere', wordBreak: cs.wordBreak || 'normal', fontVariantNumeric: cs.fontVariantNumeric, fontKerning: cs.fontKerning, top: '0', left: '-9999px' }); // ((1.16.3, F1, C1) it breaks as the box does: "never" one line)
    // ((1.16.3, C1) the mark is the character after the position, so that a position where a line breaks is at the start of
    // the next line, where the box draws it (Home on a second line was taken for the end of the first))
    const n = /[\uD800-\uDBFF]/.test(c.value[pos] || '') ? 2 : 1, after = c.value.slice(pos, pos + n);
    const mk = document.createElement('span'); mk.textContent = after || '\u200b';
    m.append(document.createTextNode(c.value.slice(0, pos)), mk, document.createTextNode(c.value.slice(pos + after.length)));
    document.body.append(m);
    const s = { x: mk.offsetLeft, y: mk.offsetTop, h: mk.offsetHeight || parseFloat(cs.fontSize) * 1.3 };
    m.remove();
    return s;
  }
  // (2.3.0, NG-647, NG-655) the place of what is typed has another size (the phone turned, its keyboard, the low screen's steps): the field, or the line being
  // edited, worked out again for it, and its caret in sight both ways. (Shown again only with the next character, it was off the screen until then)
  function caretKept() {
    if (kept) return;
    if (liveCellOn && histEdit && histEdit.cell) { syncLiveRow(); revealX(histEdit.cell); return; }
    if (!exprEl.value) return;
    autosize();
    caretDown();
  }
  // (a field that scrolls in itself: the line of its caret)
  function caretDown() {
    if (exprEl.scrollHeight <= exprEl.clientHeight + 1) return;
    const s = cellSpot(exprEl, QC.caretAt(exprEl)), h = exprEl.clientHeight;
    if (s.y < exprEl.scrollTop || s.y + s.h > exprEl.scrollTop + h) exprEl.scrollTop = s.y + s.h - h;
  }
  onScreen(11, caretKept); // (after the steps of a low screen, 7: fitEntry)
  function revealCaret() {
    const run = () => {
      const c = histEdit && histEdit.cell;
      if (!liveCellOn || !c || !c.isConnected || !histEl.clientHeight) return;
      const sp = cellSpot(c, QC.caretAt(c)), y0 = sp.y - c.scrollTop, lh = sp.h; // ((S4) a box that scrolls in itself)
      const r = c.getBoundingClientRect(), b = histEl.getBoundingClientRect(), y = r.top + y0, pad = 8;
      let d = 0;
      if (y < b.top + pad) d = y - b.top - pad;
      else if (y + lh > b.bottom - pad) d = y + lh - b.bottom + pad;
      if (Math.abs(d) >= 1) histEl.scrollTop += d;
      histPinned = histEl.scrollHeight - histEl.scrollTop - histEl.clientHeight < 24;
    };
    run();
    requestAnimationFrame(run);
    setTimeout(run, 250);
  }
  const queueLive = () => { if (queueLive.on) return; queueLive.on = true; Promise.resolve().then(() => { queueLive.on = false; if (histEdit) syncLiveRow(); }); }; // await-ok: the mark of this queued run, let go when it runs
  queueLive.on = false;
  // asNew: "New line" (the expression stays in the field, = adds a line); otherwise ✕ or back: nothing changes, the
  // field gets back what it held
  function endHistEdit(asNew) {
    if (!histEdit) return false;
    const { keep, steps } = histEdit;
    histEdit = null; toast.leave();
    editBand.hidden = true;
    markEditing();
    refreshSteps();
    if (!asNew) { exprEl.value = keep || ''; QC.steps.give(steps); if (!QC.steps.show()) exprChanged(); } // (A08: the caret where it was)
    $('#status').textContent = asNew ? tr('t.adds-a-new-line.1b7cc0', '= adds a new line', '= で新しい行になります') : tr('t.editing-stopped-nothing.a325e6', 'Editing stopped, nothing changed', '編集をやめました（何も変わりません）');
    return true;
  }
  // the names an expression defines ("x = 5", "x := 5", "f(x) := x^2") and whether it uses a name or ans
  const defName = (e) => QalcCore.lex.defName(e); // ((2.2.1, T2b) moved as it was to the core (lex.defName): lex.usesText reads it too
  const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // ((2.2.1 stage 4, K7) ans, ans2 … of an expression as the core reads them (QalcCore.lex: not in a text)
  const ansUses = (e) => QalcCore.lex.ansIn(e);
  // ((2.2.1, T2b, the owner's decision of 12-22) what line i uses: the core's reading of its text and the engine's, asked when the line was
  // kept (askUses, 0070; when e is still its text): zqπ uses zq and ansα ans, which the core reads as one word each
  const keptUses = (e, i) => QalcCore.lex.lineUses(e, history[i] && history[i].expr === e ? history[i].uses : null);
  // ((2.2.1, T2b-4 and T2b-5 of QCalc実装2's review handoff/reviews/qcalc-impl2-221b.md) one question about the text e of line h, with the
  // line's settings (opts), as its calculation (until then the engine's defaults). The answer; false when the engine answered that it
  // cannot read the text; undefined when it gave none (no reply, stopped, started again): asked again later, 3 times at most for one text
  // (until then such a line had uses: false for good, and was read by the core alone)
  const usesTries = new WeakMap();
  async function askUsesOf(e, h) {
    if (!/\p{L}/u.test(e)) return { names: [], ans: [] }; // ((NG-423) no letter, #1 × 2: no name to ask of; until then one question a line after an edit) // regex-ok: whether there is a letter at all
    const t = usesTries.get(h), n = t && t.e === e ? t.n + 1 : 1; // (the questions about this text, counted before it is sent)
    usesTries.set(h, { e, n });
    let r = null;
    try { r = await Bridge.send('uses', { expr: QalcCore.lex.usesText(e), opts: optsFor(e, lineOpts(h)), timeout: 5000 }); } catch (x) { r = null; }
    if (r && r.ok && Array.isArray(r.names)) {
      const names = r.names.filter((n) => typeof n === 'string').slice(0, 200), own = names.filter((n) => definedVars.lines.known(n)); // (own: the user's, G-3)
      return Object.assign({ names, ans: (Array.isArray(r.ans) ? r.ans : []).filter((a) => [1, 2, 3, 4, 5].indexOf(a) >= 0) }, own.length ? { own } : {});
    }
    return kindOf(r).kind !== 'absent' || n >= 3 ? false : undefined;
  }
  // ((2.2.1, T2b-2 and T2b-3 of QCalc実装2's review 221b) a word of the core's reading in which the engine may read more: a name of names
  // inside it (zqπ, bqub), or ans inside it (ansπ). A line with such a word and no answer of the engine yet (a line of a history read
  // back, of before 2.2.1, or not answered yet) is asked when it matters: a line above it edited, or the line worked out. Until then it was
  // read by the core alone: bqub + 0 stayed 30 after bq was edited, with no question about the lines below
  const mayHide = (e, names) => QalcCore.lex.namesIn(e).some((w) => (w.indexOf('ans') >= 0 && !/^ans[1-9]?$/.test(w)) || Array.from(names).some((nm) => nm !== w && w.indexOf(nm) >= 0));
  async function fillUses(h) { const e = h.expr, got = await askUsesOf(e, h); if (got !== undefined && h.expr === e && h.uses === undefined) h.uses = got; }
  // what line h uses when its text is e (e: also a text it is edited into): what it keeps, else the engine asked now when a word may hide
  async function usesNow(h, e) {
    if (h && h.expr === e && h.uses !== undefined) return h.uses;
    if (!h || !mayHide(e, [])) return null;
    if (h.expr === e) { await fillUses(h); return h.uses || null; }
    return (await askUsesOf(e, h)) || null;
  }
  // the message for an ans (ans2 …) of a new expression that no answer is before, or ''
  function noAnsYet(t) {
    const d = QalcCore.lex.ansIn(t).find((n) => n <= 5 && !ansOf(null, history.length, n));
    return d ? trf('t.there-is-no-answer-for-yet.827f32', 'There is no answer for “{0}” yet', '「{0}」に使う前の答えが、まだありません', d > 1 ? 'ans' + d : 'ans') : '';
  }
  // ((2.2.1, fix/random-walk-221, RW-1) ans (ans2 …) in any request with no answer before it: said, and nothing is sent, as for #n of no line. The
  // engine has the word "undefined" for it: ans × 2 in an empty history was "= 2 × undefined", also after = and in what used that line
  {
    const send = Bridge.send;
    Bridge.send = (cmd, p) => {
      if (p && typeof p === 'object') for (const k of Object.keys(p)) if (k !== 'name') for (const t of [].concat(p[k])) {
        const error = typeof t === 'string' ? noAnsYet(t) : '';
        if (error) return Promise.resolve({ ok: false, code: 'ref', error, messages: [] });
      }
      return send(cmd, p);
    };
  }
  // ((2.3.2, item 46) the engine is told to start as soon as a request can be sent, and gets ready while the keys and the history are drawn; startEngine takes this answer
  // up. Until then it was asked after all of that was drawn, and "Starting the calculation engine…" stood there longer)
  QC.start.engine = Bridge.send('init');
  // ((2.1.0, fix/ans-tool-lines, B-10 A02) the error when ans (ans2 …) of line i is a line no longer in the history (deleted, cleared or
  // gone past 300 lines): it is not worked out again with the ans of now, as "#12" of a line deleted; or null
  function ansGone(expr, i, u) {
    for (const d of (u || keptUses(expr, i)).ans) { // ((T2b) also an ans the engine reads in a word: ansα
      const a = ansOf(history[i], i, d);
      if (!a || a.gone !== undefined) return trf('t.that-line-is-no-longer-in.4ab28b', '#{0}: that line is no longer in the history', '#{0}：その行は履歴にありません（消されました）', a ? a.gone : '?');
      const p = history[a.k];
      // ((QRF-53) a line whose answer cannot be put in (text, or too long): said, not left to the engine as "ans", its ans of now)
    if (!lineUsable(p)) return trf('t.the-answer-of-cannot-be-used.9e0bd0', 'The answer of #{0} cannot be used in a calculation (too long, or text)', '#{0} の答えは計算に使えません（長すぎる・文字）', p ? p.n : '?');
    }
    return null;
  }
  // the index of the line that is ans (d = 1), ans2 … of line j, or −1
  const ansIdx = (j, d) => { const a = ansOf(history[j], j, d); return a && a.k !== undefined ? a.k : -1; };
  // ((2.3.2, WR-13) the answer that ans, ans2 … or #12 is, as text: of the line given or edited, that line's own; null: there is none)
  QalcCore.symbols.useKept((n, line) => {
    const h = line || (histEdit && histEdit.h), i = h ? history.indexOf(h) : -1, d = n.length > 3 ? '12345'.indexOf(n[3]) + 1 : 1; // num-ok: index
    const k = n[0] === '#' ? history.findIndex((x) => !!x && '#' + x.n === n) : i >= 0 ? ansIdx(i, d) : ansNowAt(d), v = k >= 0 ? QalcCore.value.ofRow(history[k]) : null;
    return v && v.text;
  });
  // ((2.2.0, ChatGPT's 2nd review, QRF-53) the references (#n, ans … ans5) of an expression worked out as line h, or as a new line (h null):
  // the preview of a line being edited, its = , "Work it out with other digits" and the decimal of the programmer's view all read them as the
  // line's own (ansAt, its approximate decimals: unc), and an ans whose line is gone stops them ("#5: that line is no longer in the
  // history") before anything is sent. Until then the preview and the digits sent "ans" itself, the engine's ans of now (102, not 4)
  function editRefs(expr, h, prec) {
    const rx = resolveRefs(expr, { h }, prec);
    if (!h) return rx;
    const i = history.indexOf(h);
    // ((2.2.1, fix/details-line-221, DL-a) hidden: an ans the engine reads inside a word of the line (ansπ), or may read and was not asked about:
    // it is still in rx.expr, and would be the ans of now
    rx.hidden = keptUses(expr, i).hidden.length > 0 || (!(h.uses && h.expr === expr) && mayHide(expr, []));
    // ((2.3.1, LB-3) past: a name in it has another definition now than at the line (price := 200 below it, or QCalc was closed since)
    const used = i >= 0 ? namesOf(expr, i) : [], gone = rx.error ? '' : nameGone(i, used, h);
    if (gone) rx.error = goneMessage(gone);
    rx.past = i >= 0 && namesPast(i, used).length > 0;
    rx.own = async () => { // (DL-b)
      const a = rx.hidden ? await ownAns(expr, h, prec) : null;
      if (a === false || !rx.past) return a;
      const named = async (f) => { const was = new Map(); try { const no = await giveNames(history.indexOf(h), namesOf(expr, history.indexOf(h)), was, h); if (no) return { ok: false, error: no }; return await f(); } finally { await namesBack(was); } }; // cache-ok: work (one question)
      return a ? (f) => a(() => named(f)) : (f) => heldFor(() => named(f));
    };
    return rx;
  }
  // ((2.2.1, fix/undo-words-221, DL-b, the owner's decision of 12-22) the line h (its text e) worked out with the ans the engine reads inside a word
  // of it (ansπ), which no value can be put in for: null when there is none (the engine is asked when it is not known), false when it is not known or
  // that ans has no exact value, else run(f): f with the engine's ans that of the line, given back after it. Until then "Work it out with other
  // digits" and the preview of the line being edited took the ans of now: 5, ansπ, 100, then ansπ with 30 digits was 100π
  async function ownAns(e, h, prec) {
    const got = await usesNow(h, e), hidden = QalcCore.lex.lineUses(e, got).hidden, i = history.indexOf(h);
    if (!hidden.length) return got ? null : false;
    const p = i >= 0 && hidden.every((d) => d === 1) ? history[ansIdx(i, 1)] : null, t = p && !p.approx ? insertText(p, h) : null;
    if (!t) return false;
    return async (f) => {
      return heldFor(async () => { try { await Bridge.send('set_ans', { expr: t, precision: prec || curPrecision(), keep: false }); return await f(); } finally { const k = ansNowIndex(), a = k >= 0 ? ansBack(history[k]) : null; if (a) await Bridge.send('set_ans', a); } });
    };
  }
  // f, with what uses ans waiting for it ((NG-736)
  async function heldFor(f) {
    await Bridge.eqDone();
    let done = () => { };
    Bridge.holdAns(new Promise((r) => { done = () => r(null); }));
    try { return await f(); } finally { done(); }
  }
  // ((2.2.1, fix/mem-refs-221, MM-1, MM-2) what M+ and M− add, read when the key is pressed: { v: the expression (none: ''), ex: the same for the
  // engine, error }. The line just worked out and kept in the field is its answer (#n), not its expression worked out again: after 7 and
  // ans × 3 (21), M+ added 63, ans being 21 then. #n and ans are read as by = and the preview: until then "#1" went to the engine as it
  // stands, where # starts a comment, and M+ added 0 without a word
  function memValue() {
    const raw = exprEl.value.trim(), own = !raw ? history[history.length - 1] : kept && raw === kept.raw ? kept.h : null;
    if (own ? !insertText(own) && !raw : !raw) return { v: '', ex: '', error: '' };
    const v = own ? (own.n ? '#' + own.n : insertText(own) || '') : asRead(raw);
    return memPut(v, !own && histEditing() ? histEdit.h : null);
  }
  // (v with the answers of its lines put in; h: the line it is edited in)
  function memPut(v, h) { const rx = editRefs(v, h); return { v, ex: rx.expr, error: rx.error || '', refs: rx.approx, again: () => memPut(v, h) }; }
  // ((2.1.0, LOW-5) and cas: a line of Giac edited into one of the engine kept "Calculated with Giac" and Giac's old answer, which #n with
  // more digits then used; ign and units likewise: an edited line kept the operator the engine had ignored and the units of its old answer)
  // ((2.2.0, ChatGPT's 2nd review, QRF-57) and how a value kept from a tool was rounded (shownRound, shownHow, round, formula): a line of a tool edited
  // into an expression kept them, and #n of its new approximate answer had no ± ((1.414), not (1.414±5E-4)); putEntry forgets what was
  // worked out again from the old answer (bigCache, hpCache)
  // ((2.2.1, stage 4, K8) the list from the one table of the parts of a line (core/src/history.ts ROW_FIELDS: edit 'new')
  const ENTRY_KEYS = QalcCore.history.EDIT_KEYS;
  const snapEntry = (h) => { const s = {}; for (const k of ENTRY_KEYS) if (k in h) s[k] = h[k]; return s; };
  function putEntry(h, s) { forgetWorked(h); for (const k of ENTRY_KEYS) delete h[k]; Object.assign(h, s); rpnFill(h); } // ((2.0.0, 0-A-2) the RPN stack follows)
  // a line worked out again in place (the settings of now): its new fields, or { error }
  // ((2.2.1, NG-417, the owner's decision of 12-23) an answer the engine has as a decimal is not held back while Giac looks for its exact form (up to 8 s
  // since Giac e6a23b06, which searches where the one before gave up at once: 1 s became 9 s): after LATE_MS the decimal is recorded, and the exact form is
  // put beside it when it is found (follow). One search at a time (job): the next thing Giac is asked ends it (end)
  const LATE_MS = 1000;
  const late = Bridge.late = { job: null, end() {
    const j = late.job;
    if (!j) return;
    late.job = null; j.stop = true;
    Bridge.stopGiac();
  },
  // work(stop): the search (casTry, 'later'), given up when stop() says so. What it gives when it comes within LATE_MS; else null, and it goes on as job
  async soon(work, expr, opts, stopped) {
    const j = { stop: false, on: false, expr, opts, work: null, follows: false };
    j.work = work(() => j.stop || (!j.on && stopped()));
    j.work.catch(() => { /* (no exact form) */ });
    const c = await Promise.race([j.work, new Promise((done) => setTimeout(() => done(null), LATE_MS))]);
    if (c || stopped()) return c || j.work;
    j.on = true; late.job = j; // await-ok: one = at a time (committing), and end was called before it
    return null;
  },
  // The exact form that comes after the line h was recorded with its decimal: "exact ≈ decimal", the same decimal. Only when nothing has gone on from the
  // decimal: the line still has the answer that was asked about, is not being edited, and no line uses it (what was worked out from a value keeps it;
  // not when #n was its exact value already, only not shown: r.input 1/1260).
  // The engine's ans only when h is ans now, and not while an = is worked out (it would become the ans of that one). The field is not touched.
  // page: { busy: whether an = is worked out, again: the line kept in the field shown again }
  async follow(h, j, page) {
    if (!j) return;
    j.follows = true;
    const was = h.result, from = h.expr;
    let c = null;
    try { c = await j.work; if (c && c.r && !j.stop) await withNotes(c.r, j.expr, j.opts, true); } catch (e) { c = null; }
    while (page.busy() && !j.stop) await new Promise((r) => setTimeout(r, 100));
    if (j.stop) return;
    if (late.job === j) late.job = null; // await-ok: its own search
    if (!c || !c.r || !history.includes(h) || h.result !== was || h.expr !== from || h.cas || (histEdit && histEdit.h === h) || (usedBelow(h) && !(QalcCore.value.ofRow(h) || { exact: false }).exact)) return;
    const r = c.r, s = { expr: h.expr, base: h.base, angle: h.angle, prec: h.prec, result: r.result, approx: r.approx, cmp: r.comparison, msgs: (r.messages || []).filter((m) => m.type !== 'info').slice(0, 3), cas: r.cas };
    if (lastForm(r.result) !== lastForm(' ' + was).trim()) return; // (the decimal shown stays the same)
    if (h.edited) s.edited = h.edited;
    if (r.units && typeof r.units === 'object' && r.units.base) s.units = { base: String(r.units.base).slice(0, 400), dim: String(r.units.dim || ''), approx: !!r.units.approx };
    putEntry(h, s);
    saveHistory();
    if (isAnsNow(h)) Bridge.send('set_ans', r.setAns);
    redrawEntries(new Set([h]));
    page.again(h);
    if (h === history[history.length - 1]) refreshSteps();
  } };
  // whether another line goes on from h (its #n, its ans)
  const usedBelow = (h) => history.some((x, k) => x !== h && !x.tool && (lineRefs(String(x.expr || '')).includes(h.n) || QalcCore.lex.lineUses(String(x.expr || ''), x.uses).ans.some((d) => history[ansIdx(k, d)] === h)));
  // soon: see withGiac
  // ((2.3.1, LB-3) with the names as they were at the line. was: those given to the engine for it, for the one who works out several lines and gives them back after the last;
  // without it they are given back here
  async function recalcLine(i, expr, soon, was) {
    const target = history[i], dn = defName(expr), past = /** @type {any} */ (was || new Map()); // cache-ok: work (this line)
    try {
      // (what the engine has is asked first, and again after a line without an answer: stopped, or out of time, it has started again and has none of the names)
      if (!past.read) { past.read = true; await definedVars.lines.again(); }
      await ownNames(target, i);
      const gone = await giveNames(i, LN.namesOf(expr, await usesNow(target, expr), target.expr === expr ? target : null), past, target);
      if (gone) return { error: gone };
      if (dn && !past.has(dn)) past.set(dn, definedVars.lines.had(dn, isFunction(expr))); // await-ok: of this line alone
      return await recalcNamed(history.indexOf(target), expr, soon, target, past);
    } finally { if (!was) await namesBack(past); }
  }
  async function recalcNamed(i, expr, soon, target, past) {
    const prec = curPrecision(), own = history[i] ? history[i].n : histNo + 1;
    // (target: ((2.2.0, ChatGPT's 2nd review, QRF-56) the line itself: a line above deleted while the lines it uses are worked out again moves its place)
    if (lineRefs(expr).length || QalcCore.lex.ansIn(expr).length) await refineRefs(expr, own, prec, clock.now() + Math.min(timeLimit() * 1000, 15000), 0); // ((2.0.0, 0-B))
    const u = QalcCore.lex.lineUses(expr, await usesNow(target, expr)); // ((T2b-3) asked now when not known: a line edited into ansπ
    i = history.indexOf(target);
    if (i < 0) return { error: trf('t.that-line-is-no-longer-in.4ab28b', '#{0}: that line is no longer in the history', '#{0}：その行は履歴にありません（消されました）', own) };
    const rx = resolveRefs(expr, { h: target, uses: u }, prec), ex = rx.expr; // (its #n, its ans, its approximate decimals)
    if (rx.error) return { error: rx.error };
    // ((2.2.1, T2b) an ans the engine reads in a word of the line (ansα: ans × α), which its text cannot show: no value can be put in
    // the text for it, so the engine's ans is made that of the line's own first (ans only: set_ans); until then it took the ans of now
    // ((T2b-1 of QCalc実装2's review 221b) and given back after it, whatever way it ended: the engine's ans is the newest line's again (until
    // then the ans given was left: 5, ansπ, 100, line 1 edited to 6, and ans + 0 was 6, not 100)
    let moved = false;
    if (u.hidden.indexOf(1) >= 0) { const k = ansIdx(i, 1), a = k >= 0 ? ansBack(history[k]) : null; if (a) { await Bridge.send('set_ans', a); moved = true; } }
    const opts = optsFor(expr, lineOpts(target));
    let r;
    try {
      r = addNotes(await withGiac(ex, opts, timeLimit() * 1000, async () => fixIntegral(plainerForms(settleUnc(await Bridge.commit('calc', { expr: ex, opts, timeout: timeLimit() * 1000, input: true, max_chars: MAX_RESULT, tail_chars: TAIL_RESULT }), ex, expr, rx.approx), ex), ex, opts), moved ? undefined : soon), rx.notes); // ((2.1.0, LOW-5) and Giac
      const given = await definedVars.lines.by(r, expr, ex, target); // ((2.3.1, LB-1)
      if (!came(r)) past.read = false; // await-ok: of this work alone
      if (given && defAbove(given, history.length) <= i) past.delete(given); // (its own definition stays, when no line below has another one)
    } finally {
      if (moved) { const k = ansNowIndex(), a = k >= 0 ? ansBack(history[k]) : null; if (a) await Bridge.send('set_ans', a); }
    }
    if (came(r)) await withNotes(r, expr, opts, true);
    const k = kindOf(r);
    if (k.kind === 'absent' && k.why === 'late') return { error: tr('t.the-time-limit-was-reached.840c8e', 'The time limit was reached', '制限時間を過ぎました') };
    const und = whyNone(r, ex);
    if (und) return { error: und }; // (1.16.0, H8, F1, G)
    const s = { expr, result: r.result, approx: r.approx, cmp: r.comparison, base: Number(S.base), angle: target.angle || S.angle, msgs: (r.messages || []).filter((m) => m.type !== 'info').slice(0, 3), prec, read: QalcCore.history.READING }; // num-ok: count
    if (r.truncated) { s.cut = true; if (typeof r.tail === 'string' && r.tail) s.tail = r.tail; s.msgs.push({ type: 'warning', text: cutMessage(r) }); }
    let inp = typeof r.input === 'string' && r.input ? ansResolved(target, r.input) : null; // ((2.0.1, fix/ans-input))
    if (inp && QalcCore.value.widthLost(r.result, inp, opts.base)) inp = null; // ((NG-734) as setInput: 1.4 of 1.414±0.036
    if (inp && r.approx) inp = await spreadAsked(inp, ex, opts, target.expr === expr ? target : { expr, ansAt: target.ansAt, n: target.n });
    const sol = inp ? QalcCore.value.solutions(r.result, inp, opts.base, prec) : null; // ((2.3.0, NG-171) as setInput: the solutions, not the equation again
    if (sol) Object.assign(s, sol); else {
      if (inp && r.approx && !r.cas && !moved) inp = await sureZeros(inp, ex, opts, 2000, String(r.result)); // ((2.2.1, NG-97)
      if (inp) { if (inp.length > MAX_INPUT) s.big = true; else s.input = inp; }
    }
    if (r.parsed && (r.messages || []).some(isMisplaced)) s.ign = String(r.parsed).slice(0, 300); // ((2.0.0, 15)
    if (r.cas) s.cas = r.cas; // ((2.1.0, LOW-5) "Calculated with Giac" under it, as after =
    if (r.units && typeof r.units === 'object' && r.units.base) s.units = { base: String(r.units.base).slice(0, 400), dim: String(r.units.dim || ''), approx: !!r.units.approx }; // ((2.1.0) as after = (1.18.0, ④)
    return s;
  }
  // ((2.4.0) with few digits set (5), the answer of 5.123456±0.000001 is shown 5.1235, and #n × 3 of it was 15.37, with the width of what is shown: is there a ± of its own in what line h was made of
  // (typed, of a line or a name in it), and none in the text input of its answer? The two ends of the value have it then (spreadBack)
  const ownSpreadLost = Bridge.spreadLost = (h, input) => {
    if (!h.approx || input.includes('±')) return false; // (in base 2, 8 and 16 too: what is kept does not go by the base of the display)
    const e = String(h.expr), i = h.n ? history.findIndex((x) => x && x.n === h.n) : -1, at = i < 0 ? history.length : i, own = (x) => { const k = x && QalcCore.value.ofRow(x); return !!k && !!QalcCore.value.measured(k); };
    return QalcCore.asks.spreadShown(normalizeExpr(e)) || lineRefs(e).some((n) => own(history.find((x) => x && x.n === n))) || QalcCore.lex.ansIn(e).some((d) => own(history[ansIdx(at, d)]))
      || (definedVars.spread && QalcCore.lex.namesIn(e).some((n) => !definedVars.near.has(n) && /±|uncertainty/.test(String(definedVars.values.get(n))))); // regex-ok: a value of the engine
  };
  // (the same for a line worked out again, which has no value beside its answer: its two ends asked, of ex over its unit)
  async function spreadAsked(input, ex, opts, h) {
    if (!ownSpreadLost(Object.assign({ approx: true }, h), input)) return input;
    const u = QalcCore.arith.unitTail(input)[1], e = u ? '((' + ex + ')/(1 ' + u + '))' : '(' + ex + ')';
    const r = await lineAgain('[lowerEndpoint(' + e + '), upperEndpoint(' + e + ')]', Object.assign({}, opts, { approx: 'approx', fraction: 'decimal', precision: Math.max(20, curPrecision()), base: 10 }), 3000);
    const m = came(r) ? /^\[\s*(\S+)\s+(\S+)\s*\]$/.exec(String(r.result)) : null; // reply-ok: two numbers asked for
    return (m && QalcCore.value.spreadBack(input, 'interval(' + m[1] + ', ' + m[2] + ')')) || input;
  }
  // ((2.2.0, ChatGPT's 2nd review, QRF-69, QRF-70) whether count new lines can be put into the history (replacing: the history is replaced,
  // so its ★ lines do not stay; last: the last number given): not when their numbers would go past MAX_LINE_NO (no number is given twice,
  // and a number of 10 digits is not one #n can be: until then #1 was given again, and a #? became the new #1), nor when the lines kept
  // with ★ leave no room for them in the 300 (until then a new line was put in and taken away at once, while "Kept in the history" was
  // said). Said, and nothing is done: the caller stops before anything is worked out or kept
  function hasHistoryRoom(count, replacing, last) {
    if (count === undefined) count = 1;
    if (last === undefined) last = histNo;
    if (count + last > QalcCore.history.MAX_LINE_NO) {
      toast(trf('t.the-history-has-given-its.61b36e', 'The history has given its last number (#{0}): no new line can have one. Clearing the whole history starts again from #1', '履歴の番号が最後の番号（#{0}）まで進んだので、新しい行に番号を付けられません。履歴を全部消すと #1 から始まります', QalcCore.history.MAX_LINE_NO), 6000);
      return false;
    }
    const pins = replacing ? 0 : history.filter((h) => h.star).length;
    if (pins && count + pins > 300) { // (the 300 lines of trimHistory)
      toast(trf('t.there-is-no-room-the-history.8b730f', 'There is no room: the history keeps {0} lines, and {1} of them are pinned with ★. Unpin some lines (⋯ › ★ Unpin) and try again', '入る場所がありません（履歴は {0} 行までで、そのうち {1} 行が ★ で固定されています）。いくつかの行の固定を外してから（⋯ ›「★ 固定を外す」）、もう一度試してください', 300, pins), 6000);
      return false;
    }
    return true;
  }
  // ((2.3.1, LB-3 to LB-5, the reviewer's rule of 12-27 14:1x) a line worked out again has the names as they were at that line: price := 100, n := 3, price × n, price := 200, and n
  // edited to 4: the line is 400, not the 800 of the price of now. The engine has one definition of a name, so it is given those that the lines above have, and after it the ones of
  // before. Until then the names of now were taken, or, when QCalc had been closed since, none (a × n was "4 a", four ares), with no word
  // ((2.4.0, G-3) which definition a line goes on from is decided in the core: core/src/linenames.ts)
  const LN = QalcCore.linenames, defAbove = (nm, to) => LN.above(history, nm, to), usedNames = LN.used, isFunction = LN.isFunction;
  const namesOf = (e, i) => { const h = history[i] && history[i].expr === e ? history[i] : null; return LN.namesOf(String(e), h && h.uses, h); };
  const usedInDef = (k, nm) => LN.inDefinition(history, k, nm), namesPast = (i, used) => LN.past(history, i, used, definedVars.lines), nameGone = (i, used, h) => LN.gone(history, i, used, h, definedVars.lines);
  // ((2.4.0) a line of 2.3 or before does not say which of its names the user had defined. c := 3 and c × 2, QCalc closed: the engine told c alone for the line; where c is the speed of light it tells
  // that name too. So the names of the line are asked once more, each alone, when no line defines it and the engine has none: one with another name beside it now, which the line has not, was the user's
  const told = new Map(); // cache-ok: constant (the names of the engine's own, asked once)
  async function ownNames(h, i) {
    const u = h.uses;
    if (!u || u.own || h.own || !Array.isArray(u.names)) return;
    const own = [];
    for (const nm of u.names) {
      if (defAbove(nm, i) >= 0 || definedVars.lines.known(nm)) continue;
      if (!told.has(nm)) { const r = await Bridge.send('uses', { expr: nm, opts: engineOpts.value({}), timeout: 5000 }); if (!r || !r.ok || !Array.isArray(r.names)) return; told.set(nm, r.names); } // await-ok: the same for every asking
      if (told.get(nm).some((x) => u.names.indexOf(x) < 0)) own.push(nm);
    }
    if (h.uses === u) u.own = own; // await-ok: of the very text it was asked for
  }
  const staleNote = () => ({ type: 'warning', text: tr('t.a-line-above-was-edited-this.48c949', 'A line above was edited: this answer may be out of date', '上の行が直されたので、この答えは古いかもしれません'), stale: true }); // (also of a line of a history file that says so: 0550)
  const goneMessage = (nm) => trf('t.no-line-above-this-one-sets.328e93', 'No line above this one sets {0} any more', '{0} を決めた行が、この行より上の履歴にありません', nm);
  // the definition of line k given to the engine; was: name → what the engine had before, kept once. a := a + 1 goes on from the a above it, or, with none, is what the line gave
  // (until then it was worked out from the a of now, which is that line's own: 5, a := a + 1 and line 1 edited to 50 left a at 52)
  // ((2.4.0, R05, ChatGPT's review of 2.3.1) gives '' when the engine has it, else why not, and who asked works nothing out: price := #1, price × 3, price := 200, and #1 deleted: price × 3
  // edited was 600, the price of the line below, since nobody looked at whether price := #1 could be given. shown: for the new lines typed after it (engineAsHistory), a variable made
  // of answers and numbers alone is what its line shows, 100; one with a name in it is not: that name may be another one now
  async function giveLine(nm, k, was, shown) {
    const h = history[k], fn = isFunction(h.expr);
    if (!was.has(nm)) was.set(nm, definedVars.lines.had(nm, fn));
    let e = String(h.expr), at = /** @type {any} */ ({ h });
    if (!fn && usedNames(h).indexOf(nm) >= 0) {
      const up = defAbove(nm, k);
      if (up >= 0) { const no = definedVars.lines.has(nm, history[up]) ? '' : await giveLine(nm, up, was); if (no) return no; } else if (lineUsable(h)) { e = nm + ' := #' + h.n; at = { own: h.n + 1 }; }
    }
    let rx = resolveRefs(e, at);
    // ((QRF-53) a definition whose ans or #n is gone is not given to the engine again: it would read the engine's ans of now)
    if (rx.error && shown && !fn && !usedInDef(k, nm).length && !usedNames(h).length && lineUsable(h)) { const own = resolveRefs(nm + ' := #' + h.n, { own: h.n + 1 }); if (!own.error) rx = own; }
    if (rx.error) return rx.error;
    if (!history.includes(h)) return goneMessage(nm);
    await definedVars.lines.by(await Bridge.commit('calc', { expr: rx.expr, opts: lineOpts(h), timeout: timeLimit() * 1000 }), String(h.expr), rx.expr, h);
    return definedVars.lines.has(nm, h) ? '' : tr('t.could-not-calculate.87fa13', 'Could not calculate', '計算できませんでした');
  }
  // the names used at place i given to the engine as they are there: '', or why one of them cannot be (its definition is gone, or cannot be worked out)
  async function giveNames(i, used, was, h) {
    const gone = nameGone(i, used, h);
    if (gone) return goneMessage(gone);
    for (const [nm, k] of namesPast(i, used)) { const no = definedVars.lines.has(nm, history[k]) ? '' : await giveLine(nm, k, was); if (no) return no; }
    return '';
  }
  // the names of was as they were before (one the engine did not have, or cannot be given so: as its newest line has it)
  async function namesBack(was) {
    for (const [nm, w] of Array.from(was)) {
      was.delete(nm);
      const k = (await definedVars.lines.back(nm, w)) ? -1 : defAbove(nm, history.length);
      if (k >= 0 && !definedVars.lines.has(nm, history[k])) await giveLine(nm, k, new Map(), true);
    }
  }
  // the lines below line i that go on from it (or from a line that does): ans of a changed line above, or a name that a
  // changed line defines (until a line defines it again)
  // ((T2b-2, T2b-3) the lines below with a word in which the engine may read more and no answer of the engine yet (ask): asked first, then
  // read again with their answers (each line asked once for one edit)
  async function editDependents(i, names) {
    const tried = new Set(); // cache-ok: work (one edit)
    for (;;) {
      const ask = [], list = dependentsOf(i, new Set(names), ask, tried);
      if (!ask.length) return list;
      for (const h of ask) { tried.add(h); await fillUses(h); }
    }
  }
  function dependentsOf(i, names, ask, tried) {
    const changed = new Set([i]), list = [];
    // (1.16.0, feature/hist-excel: and "#12" of a changed line, by its number)
    const changedNo = new Set([history[i] && history[i].n]);
    // ((2.3.1, LB-5) a name above that goes on from a changed one has another value with it: f(x) := a x, a := 5, f(3), and a edited to 6: f(3) is 18. It stayed 15, with no
    // question. defs: name → the names its definition uses, as of the line looked at
    const defs = new Map(); // cache-ok: work (one edit)
    const alsoLive = () => { for (let more = true; more;) { more = false; for (const [nm, l] of defs) if (!names.has(nm) && l.some((x) => names.has(x))) { names.add(nm); more = true; } } };
    for (let j = 0; j < i; j++) { const dn = LN.gives(history[j]); if (dn) defs.set(dn, usedInDef(j, dn)); }
    if (names.size) alsoLive();
    for (let j = i + 1; j < history.length; j++) {
      // ((2.2.0, fix/review7-stats-input, A14: ChatGPT's review of 12-21) a name inside "" is a text, not the variable: len("budget") is not
      // worked out again when budget changes, nor the lines that go on from it. ((2.2.1 stage 4, K7) the names as the core reads them
      // (QalcCore.lex.namesIn), as the engine: inside '' a text too ('budget' is the text "budget"), a quote right after a value a unit
      // (5'3": what follows is not hidden), and 2budget uses budget (until then the name had to follow a character that is no digit)
      // ((2.2.1, T2b) and the engine's reading of the line when it was kept: zqπ uses zq, ansα ans (QalcCore.lex.lineUses)
      const e = history[j].expr, dn = LN.gives(history[j]), u = QalcCore.lex.lineUses(QalcCore.names.rightOf(String(e)), history[j].uses), used = usedNames(history[j]);
      if (history[j].uses === undefined && !history[j].tool && !tried.has(history[j]) && mayHide(e, names)) ask.push(history[j]);
      const dep = u.ans.some((n) => changed.has(ansIdx(j, n))) || Array.from(names).some((nm) => used.indexOf(nm) >= 0) || lineRefs(e).some((n) => changedNo.has(n)); // ((2.1.0, B-10 A02) ans as the engine had it
      if (dep) changedNo.add(history[j].n);
      if (dn) defs.set(dn, used.filter((x) => x !== dn).concat(used.indexOf(dn) >= 0 ? defs.get(dn) || [] : []));
      if (dep) { changed.add(j); list.push(j); if (dn) { names.add(dn); alsoLive(); } } else if (dn) names.delete(dn);
    }
    return list;
  }
  // the engine as the history now has it: ans the newest line, and each name its newest definition
  // ((2.1.0, fix/ans-tool-lines, B-10 A02) ansChanged: the line that is the engine's ans was changed (isAnsNow), or true: ans that line
  // again (until then the newest line, which may be a line of a tool)
  const isAnsNow = (x) => { const k = ansNowIndex(); return k >= 0 && history[k] === x; };
  // was: the names given to the engine for the lines worked out again (recalcLine): those that are not of names are given back
  async function engineAsHistory(ansChanged, names, held, was = new Map()) {
    if (ansChanged === true && !held) { const x = history[ansNowIndex()]; await Bridge.eqDone(); ansChanged = isAnsNow(x); } // ((NG-736) held: the caller holds every = itself
    const k = ansChanged ? ansNowIndex() : -1;
    if (k >= 0) { setAnsFromPage(true); setAnsNos([history[k].n].concat(ansNos.slice(1))); const a = ansBack(history[k]); if (a) await Bridge.send('set_ans', a); } // ((2.1.0, fix/ans-restore))
    if (names.size || was.size) await definedVars.lines.again(); // (the engine may have started again: Stop)
    for (const nm of names) {
      const k = defAbove(nm, history.length), had = was.get(nm) || (k >= 0 ? definedVars.lines.had(nm, isFunction(history[k].expr)) : null);
      if (k >= 0 && ((had && had.fn) || !definedVars.lines.has(nm, history[k]))) await giveLine(nm, k, was, true); // (a function is in no list of the engine: always)
      if (had && had.d && !had.fn && !had.temp) await definedVars.lines.saved(nm); // ((2.3.1, LB-1) a saved one stays saved, with the value of the line, as after =)
      was.delete(nm);
    }
    await namesBack(was);
    if (names.size) { invalidateCatalogs(); await refreshDefined(); }
  }
  function redrawEntries(set) {
    // ((NG-423) all put in, then fitted: one by one, the browser laid out the whole list again for each (300 lines: 0.9 s))
    const put = [];
    for (const it of Array.from(histEl.querySelectorAll('.h-item'))) {
      if (!set.has(it._h)) continue;
      const n = historyItem(it._h);
      it.replaceWith(n); put.push(n);
    }
    if (put.length > 8) fitMatrices(histEl); else put.forEach((n) => fitMatrices(n));
    markEditing();
  }
  // (1.16.0, fix/hist-edit-scroll) Keeps line h of the history in sight for a moment (1.5 s, or until a finger is put on the
  // history): all of it inside the history's box with a margin (its top when it is taller than the box), and above the toast
  // when the toast is over the history. Done at once, in the next two frames, after 250 ms, and whenever the history's size
  // changes meanwhile (the band, the field and the keys come and go; the ResizeObserver above).
  function revealHistLine(h, ms) {
    const run = () => {
      if (!histReveal || histReveal.h !== h) return;
      const it = Array.from(histEl.querySelectorAll('.h-item')).find((x) => x._h === h);
      if (!it || !histEl.clientHeight) return;
      let r = it.getBoundingClientRect();
      const b = histEl.getBoundingClientRect(), m = 8;
      let bottom = b.bottom;
      const t = $('#toast');
      if (t.classList.contains('show')) { const q = t.getBoundingClientRect(); if (q.top < b.bottom && q.bottom > b.top && q.top - b.top > r.height + 2 * m) bottom = q.top; }
      // (1.16.2, K1) a line being edited taller than the room (a narrow phone): from its box to type in down to "Before", or the box alone
      const live = it.classList.contains('live') && it.querySelector(':scope > .h-live'), room = bottom - b.top - 2 * m;
      if (live && r.height > room) {
        const c = live.querySelector('.h-cell');
        const top = c.getBoundingClientRect().top;
        let bot = r.bottom;
        if (bot - top > room) bot = c.getBoundingClientRect().bottom;
        if (bot - top > room) bot = top + room;
        r = { top, bottom: bot, height: bot - top };
      }
      let d = 0;
      if (r.height > bottom - b.top - 2 * m) d = r.top - b.top - m;
      else if (r.top < b.top + m) d = r.top - b.top - m;
      else if (r.bottom > bottom - m) d = r.bottom - bottom + m;
      if (Math.abs(d) >= 1) histEl.scrollTop += d;
      histPinned = histEl.scrollHeight - histEl.scrollTop - histEl.clientHeight < 24;
    };
    histReveal = { h, until: performance.now() + (ms || 1500), run };
    run();
    requestAnimationFrame(() => { run(); requestAnimationFrame(run); });
    setTimeout(run, 250);
  }
  // the lines worked out again after an edit: marked for 3 s (h-flash in style.css), also when they are drawn again meanwhile
  function flashLines(list) {
    if (!list.length) return;
    const until = clock.now() + 3000;
    for (const x of list) histFlash.set(x, until);
    for (const it of histEl.querySelectorAll('.h-item')) if (histFlash.has(it._h)) it.classList.add('h-flash');
    setTimeout(() => {
      const now = clock.now();
      for (const [x, u] of histFlash) if (u <= now) histFlash.delete(x);
      for (const it of histEl.querySelectorAll('.h-item.h-flash')) if (!histFlash.has(it._h)) it.classList.remove('h-flash');
    }, 3050);
  }
  // ((2.3.0, NG-323) a line of before this way of reading expressions, worked out again: with what it was made of as it is now, its answer must be the one it has. One that is
  // not (3²! was 9 and is 9! now) says so, with both: until then 9 became 362,880 because another line was edited, and nothing told why. Not where the value may
  // be another one for another reason: the time, a random number, a name defined since, money at the rate of the day
  const madeOf = (h) => {
    const e = String(h.expr || ''), a = h.tool || (h.read || 0) === QalcCore.history.READING || Number(h.base) !== 10 || h.cut ? null : QalcCore.asks.asked(e); // num-ok: count (a base)
    if (!a || NO_AGAIN.test(e) || !QalcCore.engine.isAutoSafe(e) || defName(e) || Array.from(a.names).some((n) => definedVars.has(n) || /^[A-Z]{3}$|\p{Sc}/u.test(n)) || a.calls.some((c) => definedVars.has(c.name))) return null;
    const rx = resolveRefs(e, { h });
    return rx.error ? null : { sent: rx.expr, expr: e, names: Array.from(a.names), was: String(h.result), opts: Object.assign(lineOpts(h), { approx: 'approx', fraction: 'decimal' }) };
  };
  // (a number and its unit: 9, 1.5 km; null: another answer, which is not compared)
  const oneNumber = (t) => /^([−-]?\d+(?:\.\d+)?(?:E[−+-]?\d+)?)((?:[^\d\s=≈±]|\s(?![+−]))*)$/u.exec(lastForm(String(t)).replace(/[\u202f\u2009]/g, '').trim()); // regex-ok: an answer shown, not an expression
  async function readingNote(made, s) {
    const a = made && s && s.expr === made.expr ? oneNumber(made.was) : null;
    if (!a || lastForm(String(s.result)) === lastForm(made.was)) return null;
    const r = settleUnc(await lineAgain(made.sent, made.opts, 8000), made.sent, made.expr), b = came(r) ? oneNumber(r.result) : null;
    if (!b) return null;
    // ((2.6.0, L26) a quantity of another kind: 2 × c was 20 with the c := 10 of the one who wrote the file (of before 2.4, which does not name it), and is 599,584,916 m/s: the line is not worked out again with another c
    if (made.names.length && a[2].trim() !== b[2].trim()) {
      const was = await lineAgain(lastForm(made.was), made.opts, 3000), dim = (/** @type {any} */ x) => (x.units && x.units.dim) || '';
      return came(was) && dim(was) !== dim(r) ? { type: 'error', notAgain: true, text: trf('t.the-value-had-in-this-line.244a06', 'the value {0} had in this line is not known (now it gives {1})', 'この行の {0} の元の値が分かりません（今計算すると {1}）', made.names.join(tr('t.x.d3bc9a', ', ', '、')), displayText(b[0])) } : null;
    }
    if (a[2].trim() !== b[2].trim() || QalcCore.value.decAgree(a[1], b[1])) return null;
    return { type: 'warning', text: trf('t.this-version-reads-this.a68d19', 'This version reads this expression another way: with the same values, {0} is {1} now', 'この式の読み方が変わりました。同じ値で計算しても、{0} は {1} になります', displayText(a[0]), displayText(b[0])) };
  }
  // "=" while a line is edited: that line gets the new expression and result (s: the fields of recalcLine)
  // (raw, typed: the field and its expression when = was pressed, from commit; fg: the generation of the field's lane then, 2.2.1 stage 2:
  // the field typed in after = is told by it, also when the same text is typed again)
  // ((2.2.1, fix/ans-race-221, NG-736) until the lines below are worked out again and the engine has the ans of now, an = and what uses ans wait (hold): 100 + 1
  // pressed meanwhile was right, and the ans of the line edited was given to the engine after it: ans × 1 was then 19 with no word
  async function heldHistEdit(h, s, raw, typed, fg) {
    let done = null;
    const hold = { on: () => { if (!done) Bridge.holdAns(new Promise((r) => { done = () => r(null); })); }, off: () => { if (done) done(); }, was: new Map() };
    try { await applyHistEdit(h, s, raw, typed, fg, hold); } finally { await namesBack(hold.was); hold.off(); }
  }
  async function applyHistEdit(h, s, raw, typed, fg, hold = { on() { }, off() { }, was: new Map() }) { // await-ok(11): part of = (committing): after its wait it checks the line edited and the field's lane
    // ((2.2.0, ChatGPT's 2nd review, QRF-63) the answer comes back after the field was typed in again, the line deleted or another one
    // edited: the history and what was typed stay, and the names it touched are as the history has them (until then the field was emptied,
    // and 99 typed meanwhile was lost)
    const left = () => raw !== undefined && (!histEdit || histEdit.h !== h || !history.includes(h) || !exprEl.gen.current(fg));
    if (left()) {
      await engineAsHistory(false, new Set([LN.gives(h), LN.gives({ expr: typed })].filter(Boolean)));
      return;
    }
    if (s.error) { previewEl.textContent = ''; msgEl.textContent = s.error; msgEl.className = 'msg error'; return; } // await-ok: the wait above ends this call (return)
    const i = history.indexOf(h);
    if (i < 0) return;
    const before = new Map([[h, snapEntry(h)]]); // cache-ok: work (one edit and its Undo)
    const names = new Set([LN.gives(h), LN.gives(s)].filter(Boolean));
    const touched = new Set(names); // cache-ok: work (one edit)
    // the lines below that went on from it
    // ((2.2.0, ChatGPT's 2nd review, QRF-60) the question about the lines below first, then the line and its answer kept: until then the new answer and the old
    // lines below were saved while the question was open (closed then: 4 and 3, with no note). Cancel: nothing changes, the line is still
    // edited with the new expression in the field; the history changed meanwhile: the same. The lines below get the note first, and lose it
    // as they are worked out again
    const below = history.slice(i);
    const deps = await editDependents(i, new Set(names)), own = await readingNote(madeOf(h), s);
    // ((2.2.1, T2b-6, the reviewer 12-22 09:14) the same check again after this wait (the engine asked about the lines below): the field
    // typed in, Cancel, or the lines moved (one above deleted): nothing changes, and the engine is as the history has it. Until then the
    // text typed was emptied, the question came after Cancel, and with a line above deleted the lines below kept old answers with no word
    const gone = left();
    if (gone || history.indexOf(h) !== i || below.some((x, k) => history[i + k] !== x)) {
      await engineAsHistory(isAnsNow(h), touched);
      if (!gone) toast(tr('t.nothing-changed-still.47ff6e', 'Nothing changed: still editing the line', '変更はありません（行の編集を続けています）'), 2500);
      return;
    }
    const depLines = deps.map((j) => history[j]);
    let done = 0, stopped = 0, a = null, loopToast = false;
    if (deps.length) {
      // ((fix/hist-table-220, HT-6) one line below: said as one line ("1 lines below" until then, in the languages with a plural)
      const one = deps.length === 1;
      a = await sheet(one ? trf('t.the-line-below-goes-on-from.686cf6', 'The line below goes on from this line (its ans, #{0} or its variable). Work it out again too?', '下の 1 行は、この行の答え（ans や #{0}）や変数を使っています。計算し直しますか？', h.n)
        : trf('t.lines-below-go-on-from-this.05ae9e', '{0} lines below go on from this line (its ans, #{1} or its variable). Work them out again too?', '下の {0} 行は、この行の答え（ans や #{1}）や変数を使っています。計算し直しますか？', deps.length, h.n),
        [['all', one ? tr('t.also-the-line-below.2d342a', 'Also the line below', '下の 1 行も計算し直す') : trf('t.also-the-lines-below.daf227', 'Also the {0} lines below', '下の {0} 行も計算し直す', deps.length)], ['one', tr('t.only-this-line.79b152', 'Only this line', 'この行だけ')]]);
      if (!a || history.indexOf(h) !== i || depLines.some((x, k) => history[deps[k]] !== x)) {
        keyTurn.drop(); // (what was pressed for the next expression is not for this line)
        await engineAsHistory(isAnsNow(h), touched);
        toast(tr('t.nothing-changed-still.47ff6e', 'Nothing changed: still editing the line', '変更はありません（行の編集を続けています）'), 2500);
        return;
      }
      for (const d of depLines) {
        before.set(d, snapEntry(d));
        d.msgs = (d.msgs || []).filter((m) => !m.stale).concat([staleNote()]);
      }
    }
    const made = new Map((a === 'all' ? depLines : []).map((x) => [x, madeOf(x)])); // cache-ok: work (one edit); before the line has its new answer
    if (own) s.msgs = [own].concat(s.msgs || []);
    hold.on();
    putEntry(h, Object.assign(s, { edited: clock.now() }));
    histEdit = null; editBand.hidden = true; toast.leave();
    exprEl.value = ''; QC.steps.begin(true); showPreview(null); autosize(); updateSuggest(false); saveDraft(); pruneTapMarks();
    updateMathView(); // ((1.16.4, the owner's choice of 11-25 12:20) the math notation above the field goes with the expression, as after
    // = on a new line: it stayed, showing the expression of the line just edited, over the empty field (since 1.15.0)
    saveHistoryNow(); // ((1.18.0) at once, as a new line)
    redrawEntries(new Set(before.keys()));
    revealHistLine(h);
    if (deps.length) {
      if (a === 'all') {
        // (1.16.0, the review of 11-24 (4), H5) a line that could not be worked out again: the lines that use it (its #, its ans,
        // its variable) are not worked out again with its old answer, as #REF! in a spreadsheet; they keep their answers, marked
        // ((2.2.0, ChatGPT's 2nd review, QRF-56 = HV-3) the lines that could not be worked out again, by the lines themselves: they were kept by their places, and
        // a line deleted meanwhile made ans of one of them read its old answer with no word (6/5 from 1/5)
        const failedRows = new Set(), failNo = new Map(), failNames = new Map();
        // ((fix/hist-table-220, HT-5) the lines themselves, not their places: a line deleted (or the history cleared) while they are worked out
        // again moved the places, and a line below was then left with its old answer and no word (the next line was worked out twice).
        // While they are worked out, the status says how far ("Working out again: 120 of 299")
        let k = 0;
        // ((feature/hist-table-k, K-B, D-068 ②) Stop while they are worked out again: the lines not reached keep their answers, with the note
        // that they may be out of date (as "Only this line"); Undo takes back all of it
        let stop = false;
        // ((fix/qrf-52-78, HV-4: QCalc実装2's review of the history table, 12-20) the toast with Stop is shown again when another one has
        // gone (a line deleted meanwhile shows its Undo for its whole time): until then that toast took Stop away for good. ((HV-5)) Stop
        // also stops the engine on the line it is working out, as the stop of = does (the engine is started again): until then that line
        // was waited for, up to the time limit; it keeps its answer with the note, as the lines not reached
        const stopNow = () => { stop = true; Bridge.stop(); };
        const workingText = tr('t.working-out-the-lines-below.af032d', 'Working out the lines below again…', '下の行を計算し直しています…');
        const working = () => toast(workingText, 600000, [tr('t.stop.9e2534', 'Stop', '中止'), stopNow]);
        if (depLines.length > 1) { working(); loopToast = true; }
        for (const d of depLines) {
          k++;
          const j = history.indexOf(d);
          if (!d || j < 0) continue;
          if (stop) {
            if (!before.has(d)) before.set(d, snapEntry(d));
            d.msgs = (d.msgs || []).filter((m) => !m.stale).concat([staleNote()]);
            stopped++;
            continue;
          }
          $('#status').textContent = trf('t.working-out-again-of.0f4317', 'Working out again: {0} of {1}', '計算し直しています：{0} / {1} 行', k, depLines.length);
          if (depLines.length > 1 && !$('#toast').classList.contains('show')) working(); // ((HV-4))
          if (!before.has(d)) before.set(d, snapEntry(d));
          const dn0 = LN.gives(d), u0 = QalcCore.lex.lineUses(QalcCore.names.rightOf(String(d.expr)), d.uses), used = usedNames(d); // ((A14, K7, T2b) as editDependents
          const viaA = u0.ans.map((k) => ansIdx(j, k)).find((x) => failedRows.has(history[x])), via = viaA === undefined ? -1 : viaA; // ((2.1.0, B-10 A02))
          const viaNo = lineRefs(d.expr).find((k) => failNo.has(k));
          const viaName = Array.from(failNames.keys()).find((nm) => used.indexOf(nm) >= 0);
          const from = viaNo !== undefined ? viaNo : via >= 0 ? history[via].n : viaName !== undefined ? failNames.get(viaName) : null;
          if (from !== null && from !== undefined) {
            // (the line that could not be worked out first is named, also through a line in between: #5 = ans of #4 = #3 × 2)
            const root = failNo.get(from) || from;
            d.msgs = (d.msgs || []).filter((m) => !m.stale && !m.notAgain).concat([{ type: 'error', text: trf('t.not-worked-out-again-could.933a0b', 'Not worked out again (#{0} could not be worked out again)', '計算し直せませんでした（#{0} が計算し直せないため）', root), notAgain: true }]);
            failedRows.add(d); failNo.set(d.n, root); if (dn0) failNames.set(dn0, d.n);
            continue;
          }
          const e0 = d.expr, n = await recalcLine(j, e0, undefined, hold.was);
          if (!history.includes(d)) continue;
          // ((2.2.1, OV-1) the line edited by the user while it was worked out again (a slow one: Giac): it stays as edited, and Undo of
          // this edit leaves it. Until then the answer of its old expression took its place: 100 + 1 went back to bq + 2
          if (d.expr !== e0) { before.delete(d); continue; }
          if (stop && n.error) { d.msgs = (d.msgs || []).filter((m) => !m.stale).concat([staleNote()]); stopped++; continue; } // ((HV-5) stopped on it)
          const other = stop || n.error ? null : await readingNote(made.get(d), n);
          if (!history.includes(d) || d.expr !== e0) { before.delete(d); continue; }
          if (other && other.notAgain) n.error = other.text;
          if (n.error) { d.msgs = [{ type: 'error', text: trf('t.not-worked-out-again.638fc4', 'Not worked out again: {0}', '計算し直せませんでした：{0}', n.error), notAgain: true }]; failedRows.add(d); failNo.set(d.n, d.n); if (dn0) failNames.set(dn0, d.n); continue; }
          if (other) n.msgs = [other].concat(n.msgs || []);
          putEntry(d, Object.assign(n, { edited: clock.now() }));
          for (const dn of [dn0, LN.gives(d)]) if (dn) touched.add(dn);
          done++;
        }
        $('#status').textContent = '';
        const own = $('#toast'); // ((HV-4) the toast with Stop goes with the loop; another one stays)
        if (own.classList.contains('show') && own.firstChild && own.firstChild.nodeValue === workingText) own.classList.remove('show');
        saveHistory();
        redrawEntries(new Set(before.keys()));
        flashLines(Array.from(before.keys()).filter((x) => x !== h && history.indexOf(x) >= 0));
        revealHistLine(h);
      }
    }
    await engineAsHistory(Array.from(before.keys()).some(isAnsNow), touched, true, hold.was);
    hold.off();
    // ((feature/hist-table-k, L-1, D-068 ②) a name the line defined before and no line defines now (y = 3 edited to 8): the engine still has it
    // (a definition stays in Lists › Your definitions), with its value from before; said, so that y + 1 below is not taken for a mistake
    let still = '';
    const was = LN.gives(/** @type {any} */ (before.get(h)));
    if (was && was !== LN.gives(h) && !history.some((x) => x && LN.gives(x) === was)) {
      const u = await Bridge.send('user_defs');
      if (u && u.ok && (u.variables || []).concat(u.functions || []).some((v) => v && v.name === was)) still = ' ' + trf('t.is-still-defined-with-its.d9b771', '{0} is still defined with its value from before (Lists › Your definitions).', '{0} は前の値のまま定義に残っています（一覧 › 自分の定義）。', was);
    }
    announce(h);
    refreshSteps(); // (the next steps under the newest answer again, when it was the line edited)
    revealHistLine(h); // (again with the toast up: the line not under it)
    const said = stopped ? (stopped === 1 ? tr('t.stopped-the-line-below-was.195c84', 'Stopped: the line below was not worked out again (its answer may be out of date)', '中止しました（下の 1 行は計算し直していないため、答えが古いかもしれません）')
      : trf('t.stopped-lines-below-were-not.62eda0', 'Stopped: {0} lines below were not worked out again (their answers may be out of date)', '中止しました（下の {0} 行は計算し直していないため、答えが古いかもしれません）', stopped))
      : done === 1 ? tr('t.edited-and-the-line-below.cdc403', 'Edited, and the line below worked out again', '直しました（下の 1 行も計算し直しました）') : done ? trf('t.edited-and-lines-below.0a5f50', 'Edited, and {0} lines below worked out again', '直しました（下の {0} 行も計算し直しました）', done) : tr('t.edited.978e8c', 'Edited', '直しました');
    // ((HV-4) after the lines below were worked out again with Stop up, a toast with a button shown meanwhile (the Undo of a line deleted)
    // stays for its time, 10 s at most, before the toast of the edit takes its place (it took it away until then); only that toast: one
    // shown before the edit, or after it, is not waited for
    const tEl = $('#toast'), other = loopToast && tEl.classList.contains('show') && tEl.classList.contains('with-action') ? tEl.textContent : null;
    for (let w = 0; other !== null && w < 40 && tEl.classList.contains('show') && tEl.textContent === other; w++) await new Promise((r) => setTimeout(r, 250));
    toast.undo(said + still, still ? 9000 : 7000,
      { before, undone: tr('t.back-as-it-was.ffdeb5', 'Back as it was', '元に戻しました'), put: async () => {
        for (const [x, snap] of before) if (history.indexOf(x) >= 0) putEntry(x, snap);
        saveHistory();
        redrawEntries(new Set(before.keys()));
        definedVars.lines.forget(touched); // ((2.3.1, HC-1) their values are those of the edit)
        await engineAsHistory(Array.from(before.keys()).some(isAnsNow), touched);
      } });
  }
  // a button that does not take the focus (and with it the caret) away from the expression field
  function tapButton(attrs, run) {
    const b = el('button', attrs);
    b.addEventListener('pointerdown', (e) => e.preventDefault());
    b.addEventListener('click', () => { vibrate(); run(); });
    return b;
  }

  // ========================================================= sheet/menu
  let sheetResolve = null;
  QC.sheet = sheet; QC.caretKept = caretKept;
  /** name: what a screen reader calls it, when the first line of title does not say it */
  function sheet(title, actions, long, name) {
    if (sheetResolve) closeSheet(null);
    if (kept) releaseKept('clear'); // ((1.17.1) the field is left: the line back in the history)
    return new Promise((resolve) => {
      const sh = $('#sheet');
      sh.textContent = '';
      if (title) sh.append(el('div', { class: 'stitle' + (long ? ' stitle-long' : ''), text: title, 'data-name': name || null }));
      for (const [key, label, cls] of actions) {
        // ((2.2.1, K10) its key on the button too: the tests find it in any language)
        sh.append(el('button', { class: cls || '', text: label, 'data-key': key, onclick: () => closeSheet(key) }));
      }
      sh.append(el('button', { text: tr('t.cancel.77dfd2', 'Cancel', 'キャンセル'), 'data-key': 'cancel', onclick: () => closeSheet(null) }));
      sheetResolve = resolve;
      $('#scrim').classList.add('show', 'over-panels');
      sh.classList.add('open');
      sh.inert = false;
    });
  }
  function closeSheet(key) {
    $('#sheet').classList.remove('open');
    $('#sheet').inert = true;
    $('#scrim').classList.remove('over-panels');
    if (!$('#drawer').classList.contains('open')) $('#scrim').classList.remove('show');
    const r = sheetResolve;
    sheetResolve = null;
    if (r) r(key);
  }
  function confirmSheet(title, okLabel) {
    return sheet(title, [['ok', okLabel, 'danger']]).then((k) => k === 'ok');
  }

  // The menu (1.12.0: eight items at most, so that each is easy to find). The shapes and every
  // later tool are in "Tools", the four lists in "Lists" (with tabs), updating the exchange rates is
  // in the settings, and exporting and clearing the history are in the history's own menu (the
  // clock at the top right; see MOVED for the note shown once to those who knew the old menu).
  const MENU = [
    ['examples', '💡', tr('t.examples-and-tips.8ac652', 'Examples and tips', '使い方と例')],
    ['tools', '🧰', tr('t.tools.4fa8cc', 'Tools', '道具')],
    ['plot', '📈', tr('t.graph.9a7405', 'Graph', 'グラフ')],
    ['lists', '📚', tr('t.lists-functions-units.2976b6', 'Lists: functions, units, constants', '一覧（関数・単位・定数）')],
    ['learn', '📖', tr('t.learn-the-math-of-each.acd350', 'Learn: the math of each calculation', '学ぶ（計算の数学）')], // (1.18.0, ⑥; the owner's choice of 11-30)
    null,
    ['pro', '⭐', 'QCalc Pro', { when: proOffered }],
    ['settings', '⚙', tr('t.settings.c7f73b', 'Settings', '設定')],
    ['language', '🌐', LANG_TITLE],
    ['about', 'ⓘ', tr('t.about-this-app.f7f9e1', 'About this app', 'このアプリについて')]
  ];
  // Shown once at the top of the menu to those who used an earlier version: where the moved items are now.
  const MOVED = () => [
    tr('t.shapes-and-tanks-tools.e445e5', 'Shapes and tanks → Tools', '図形・容器の液量 → 道具'),
    tr('t.functions-units-constants.d87389', 'Functions, units, constants and your own definitions → Lists', '関数・単位・定数・自分の定義 → 一覧'),
    tr('t.updating-the-exchange-rates.7e0736', 'Updating the exchange rates → Settings', '為替レートの更新 → 設定'),
    tr('t.exporting-and-clearing-the.5f2ce8', 'Exporting and clearing the history → 🕘 at the top right', '履歴の書き出し・消去 → 右上の 🕘')
  ];
  function buildDrawer() {
    const d = $('#drawer');
    d.append(el('div', { class: 'head' }, el('div', { class: 'name', text: 'QCalc' }),
      el('div', { class: 'sub', id: 'drawer-sub', text: tr('t.calculation-engine.75d462', 'Calculation engine libqalculate', '計算エンジン libqalculate') })));
    if (usedBefore && !store.get('qalc.moved112', false)) {
      const note = el('div', { class: 'moved-note', role: 'note' },
        el('div', { class: 'moved-t', text: tr('t.the-menu-is-shorter-now.628cbd', 'The menu is shorter now. Moved:', 'メニューを整理しました。移った項目：') }),
        el('ul', {}, ...MOVED().map((t) => el('li', { text: t }))),
        el('button', { class: 'btn moved-ok', text: tr('t.ok.9ce3bd (notice)', 'OK', 'わかった'), onclick: () => { note.remove(); store.persist('qalc.moved112', true); } }));
      d.append(note);
    }
    for (const m of MENU) {
      if (!m) { d.append(el('hr')); continue; }
      const o = m[3] || {};
      if (o.when && !o.when()) continue;
      const label = el('span', { text: m[2] });
      if (o.pro) label.dataset.pro = '';
      d.append(el('button', { 'data-menu': m[0], onclick: () => { closeDrawer(); menuAction(m[0]); } },
        el('span', { class: 'ico', text: m[1] }), label));
    }
  }
  function openDrawer() {
    if (kept) releaseKept('clear');
    $('#drawer').classList.add('open'); $('#drawer').inert = false; $('#scrim').classList.add('show');
    // the note on the moved items is shown once: seen when the menu is opened with it
    if ($('#drawer .moved-note')) store.persist('qalc.moved112', true);
  }
  function closeDrawer() {
    const d = $('#drawer');
    if (!d.classList.contains('open')) return;
    d.classList.remove('open');
    d.inert = true;
    if (!$('#sheet').classList.contains('open')) $('#scrim').classList.remove('show');
    if (!panelStack.length) focusExpr();
  }
  $('#btn-menu').addEventListener('click', openDrawer);
  // the history's own menu (1.12.0; until 1.11.0 exporting and clearing were in the main menu)
  async function historyActions() {
    // ((2.1.0, feature/data-guide, B-10 J6-04: ChatGPT's sixth review of 12-14) what a CSV file is for, by its two rows
    const k = await sheet(tr('t.history.90ccd6', 'History', '履歴') + '\n' + tr('t.a-csv-file-is-for-a.d74c2c', 'A CSV file is for a spreadsheet, and holds the history only. To carry everything over (the notes, the variables, the settings): Settings → Export data… (a JSON file).', 'CSV ファイルは表計算ソフトで使うためのもので、履歴だけです。計算メモ・変数・設定も引き継ぐには：設定 →「データを書き出す…」（JSON ファイル）。'), [
      ['h-search', tr('t.search-the-history.7d2510', 'Search the history', '履歴を検索')],
      ['h-select', tr('t.select-lines-sum-average.f08ccb', 'Select lines: sum, average, copy', '行を選んで合計・平均・コピー')],
      ['export', tr('t.export-the-history-csv-file.b16525', 'Export the history (CSV file)', '履歴を書き出す（CSV ファイル）') + (hasPro() ? '' : '  ⭐ Pro')],
      ['import', tr('t.read-a-history-file-csv-file.c77774', 'Import a history file (CSV file)', '履歴を読み込む（CSV ファイル）') + (hasPro() ? '' : '  ⭐ Pro')],
      ['clear', tr('t.clear-the-whole-history.88e639', 'Clear the whole history', '履歴をすべて消去')]], true); // ((J6-04) the title read whole: not cut after 4 lines
    if (k === 'h-search') openHistSearch();
    else if (k === 'h-select') openHistSelect();
    else if (k) menuAction(k);
  }
  $('#btn-hist').addEventListener('click', () => QC.wide.toggle()); QC.wide.menu = historyActions; histEl.reveal = revealHistLine; // ((2.4.0, K-4) the history over the whole screen (qc-wide.js); this menu is its ⋯)
  $('#scrim').addEventListener('click', () => { if ($('#sheet').classList.contains('open')) closeSheet(null); closeDrawer(); });

  async function menuAction(k) {
    QC.now.way('menu', k);
    if (k === 'functions' || k === 'units' || k === 'variables') openCatalog(k);
    else if (k === 'lists') openLists();
    else if (k === 'learn') openLearn();
    else if (k === 'tools') openTools();
    else if (k === 'plot') openPlot();
    else if (k === 'shapes') openShapes();
    else if (k === 'defs') openDefs();
    else if (k === 'rates') openRates();
    else if (k === 'settings') openSettings();
    else if (k === 'about') openAbout();
    else if (k === 'examples') openExamples();
    else if (k === 'language') chooseLanguage();
    else if (k === 'pro') openPro();
    else if (k === 'export') exportHistory();
    else if (k === 'import') importHistory();
    else if (k === 'history') historyActions();
    else if (k === 'clear') {
      if (!history.length) { emptyHistoryToast(); return; }
      if (!(await confirmSheet(tr('t.clear-the-whole-history.cbf7a2', 'Clear the whole history?', '計算履歴をすべて消去しますか？'), tr('t.clear.719ea3', 'Clear', '消去する')))) return;
      if (histEdit) endHistEdit(true); // (1.16.0, R7: as for a deleted line)
      clearAllHistory();
    }
  }
  // ((1.18.0, the owner's request of 11-30 07:08) "Clear the whole history" starts the numbers again: the next line is #1. A line
  // deleted on its own and the old lines past 300 still never give their numbers again. Undo brings the old lines back with their
  // numbers, and the lines worked out in the meantime get the numbers after them, with the "#2" in their expressions changed to match
  // (as for a history file read back, renumberRead). A "#12" from before kept outside the history (the input field, its Undo, the
  // boxes a form keeps) becomes "#?", so that it never points at a new line without a word ("#?: that line is no longer in the history").
  // ((1.18.0) the Undo of the last clear while it is offered (undoToast))
  let clearUndo = null;
  // "The history is empty" (clear again, export): while the Undo of a clear is offered, it stays offered for the rest of its time
  function emptyHistoryToast() {
    const left = clearUndo ? clearUndo.left() : 0;
    if (left > 300) toast(tr('t.the-history-is-empty-undo.f740a7', 'The history is empty (Undo brings back the lines just cleared)', '履歴はありません（「元に戻す」で消去した行を戻せます）'), left, clearUndo.button);
    else toast(tr('t.the-history-is-empty.367eb8', 'The history is empty', '履歴はありません'), 1400);
  }
  function clearAllHistory() {
    const old = history, oldNo = histNo;
    histStore.set([]);
    histNo = 0;
    store.persist('qalc.histno', 0);
    // ((2.1.0, B-10 A02) the lines the engine has as ans are gone (−n: line n, brought back by Undo; the numbers start again at 1)
    setAnsNos(ansNos.map((n) => (n > 0 ? -n : n)));
    remapRefsOutside(new Map());
    historyChanged();
    const lastNo = () => Math.max(oldNo, ...old.map((h) => (h && Number(h.n)) || 0)); // num-ok: line number
    // ((2.2.0, ChatGPT's 2nd review, QRF-70) the lines made since the clear get new numbers: not past MAX_LINE_NO (the Undo stays for 5 s more)
    const able = () => histStore.room(history.filter((h) => old.indexOf(h) < 0).length, true, lastNo());
    const undo = () => {
      clearUndo = null;
      const added = history.filter((h) => old.indexOf(h) < 0), map = new Map(); // cache-ok: work (one Undo)
      let no = lastNo();
      for (const h of added) if (h && h.n) map.set(h.n, ++no);
      const moves = added.filter((h) => h && h.n).map((h) => ({ from: h.n, t: Number(h.t) || 0, to: map.get(h.n) })); // ((2.0.0, 0-A-2) for the RPN stack)
      // ((2.1.0, B-10 A02) ans … ans5: the lines cleared are back (−n to n), those made since have their new numbers
      const backNo = (n) => (n < 0 ? -n : map.has(n) ? map.get(n) : 0);
      for (const h of added) {
        if (!h || !h.n) continue;
        h.n = map.get(h.n);
        if (lineRefs(h.expr).length) h.expr = replaceRefs(h.expr, (all, k) => (k === '?' ? all : map.has(Number(k)) ? '#' + map.get(Number(k)) : '#?')); // num-ok: index
        if (Array.isArray(h.ansAt)) h.ansAt = h.ansAt.map(backNo);
      }
      setAnsNos(ansNos.map(backNo));
      histNo = no;
      store.persist('qalc.histno', histNo);
      remapRefsOutside(map);
      histStore.keep(old.concat(added)); // with anything calculated in the meantime
      if (kept) keptNoEl.textContent = '#' + kept.h.n;
      historyChanged();
      rpnRenumber(moves); // ((2.0.0, 0-A-2) the values of the RPN stack are their lines again, with their new numbers)
      histEl.scrollTop = histEl.scrollHeight;
    };
    clearUndo = toast.undo(tr('t.history-cleared.5a2d82', 'History cleared', '履歴を消去しました'), 6000, { before: old, able, put: undo });
  }
  // "#12" outside the history (the field, its Undo, the drafts of the forms): to the new number of that line, or "#?"
  function remapRefsOutside(map) {
    const f = (t) => replaceRefs(String(t), (all, k) => (k === '?' ? all : map.has(Number(k)) ? '#' + map.get(Number(k)) : '#?')); // num-ok: index
    // ((2.2.0, ChatGPT's 2nd review, QRF-52) and the steps of Undo and Redo of the field (Ctrl+Z, Ctrl+Y), (a tap waiting to take its place has its text
    // remapped with the field, so it no longer matches): "#1+1" typed
    // before a clear came back with Ctrl+Z as #1 of the new history (9 for 2)
    QC.steps.each(f, histEdit && histEdit.steps);
    if (!kept && lineRefs(exprEl.value).length) { exprEl.value = f(exprEl.value); exprChanged(); }
    let changed = false;
    const walk = (o) => { for (const k of Object.keys(o || {})) { const v = o[k]; if (typeof v === 'string' && lineRefs(v).length) { o[k] = f(v); changed = true; } else if (v && typeof v === 'object') walk(v); } };
    walk(formDrafts);
    if (changed) saveDrafts();
  }
  // ((2.2.1, fix/undo-format-221, UF-1) the texts kept for taking back (Undo after AC, Ctrl+Z, Ctrl+Y), when the number format changes: read in
  // the format of now; the function given back writes them in the new one. Until then 2,5 × 2 came back as it was, and "." reads it as [2  10]
  // (UF-a) and what the field held before a line is edited in place (Cancel)
  exprEl.undoTexts = (read, write) => {
    const held = histEdit ? read(histEdit.keep) : null, was = new Map(), aside = histEdit && histEdit.steps; // cache-ok: work (one change of the format)
    QC.steps.each((t) => { was.set(t, read(t)); return t; }, aside);
    return () => { if (histEdit && held !== null) histEdit.keep = write(held); QC.steps.each((t) => (was.has(t) ? write(was.get(t)) : t), aside); };
  };

  // ============================================================ panels
  const panelStack = []; Bridge.setPlaces({ top: () => panelStack[panelStack.length - 1] || null, open: (p) => panelStack.includes(p) });
  // ((2.2.1, UI-13) only what is on top is read aloud and takes the keys of a keyboard: the calculator and the panels under it are inert
  // while a sheet, the menu or a panel is over them. Until then TalkBack read the keys and the history behind an open panel, and a sheet
  // had no name. The focus goes to what opened, and back to where it was; a box that took the focus itself keeps it
  const layer = { on: null, from: new WeakMap() }; // cache-ok: state (what is on top; where the focus was)
  // ((2.3.0, NG-635) the name of a sheet is the first line of its title; the lines after it, which are read on the way down, are not in it)
  function sheetName(sh) {
    const t = sh.querySelector('.stitle, .hedit-t, .pro-sheet-t') || sh.querySelector('button') || sh, words = (t.dataset.name || t.textContent || '').trim();
    sh.setAttribute('aria-label', words.split('\n')[0].trim().slice(0, 120));
  }
  function layers() {
    const sh = $('#sheet'), dr = $('#drawer'), pn = panelStack.length ? panelStack[panelStack.length - 1].node : null;
    const top = sh.classList.contains('open') ? sh : dr.classList.contains('open') ? dr : pn, had = document.activeElement;
    if (top === sh) sheetName(sh);
    if (top === layer.on) return;
    if (top && !layer.from.has(top) && had && had !== document.body) layer.from.set(top, had);
    const was = layer.on, back = was && layer.from.get(was);
    if (top !== sh && was !== sh) toast.leave(); // (a sheet is a question over the same screen)
    if (layer.on && layer.on !== pn && layer.on !== top) layer.from.delete(layer.on);
    layer.on = top;
    $('#app').inert = !!top;
    for (const p of Object.values(panels)) p.node.inert = p.node !== top;
    if (top && !top.contains(document.activeElement)) top.focus({ preventScroll: true });
    const lost = !document.activeElement || document.activeElement === document.body || document.activeElement === top || (was && was.contains(document.activeElement));
    // (a box that brings up the phone's keyboard is not given the focus again: closing a sheet would open the keyboard by itself)
    const keys = (x) => x.matches('input:not([type="checkbox"], [type="radio"], [type="range"]), textarea') && x.inputMode !== 'none';
    if (!top) { if (lost && !keys(exprEl)) focusExpr(); } else if (lost && back && back.isConnected && top.contains(back) && !keys(back)) back.focus({ preventScroll: true });
  }
  for (const x of [$('#sheet'), $('#drawer')]) { x.tabIndex = -1; new MutationObserver(layers).observe(x, { attributes: true, attributeFilter: ['class'] }); }
  const panels = {};
  function panel(id, title, build) {
    if (kept && id !== 'whole') releaseKept('clear'); // ((1.17.1) another screen; ⤢ of the kept line keeps it)
    let p = panels[id];
    if (!p) {
      const body = el('div', { class: 'panel-body' });
      const bar = el('div', { class: 'panel-bar' },
        el('button', { class: 'icon-btn', 'aria-label': tr('t.back.b52b36', 'Back', '戻る'), onclick: () => closePanel(), html: '<svg viewBox="0 0 24 24" width="24" height="24"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>' }),
        el('div', { class: 'ptitle', role: 'heading', 'aria-level': '1', text: title }));
      p = { node: el('section', { class: 'panel', 'data-panel': id, role: 'dialog', 'aria-label': title, tabindex: '-1' }, bar, body), body, bar };
      document.body.append(p.node);
      panels[id] = p;
      QC.give.sideways(body); // ((2.6.0) what goes sideways says so)
      build(p);
      pinAnswer(p); // ((1.17.1, C②) the main answer at the bottom while its card is out of sight)
      // "?" (1.12.0, H): the section of the user manual about this panel or tool, at the right end
      // ((1.18.0, ⑥) a tool: its card of "The math of this calculation" first, and "How to use" on it opens this section)
      if (HELP[id] !== undefined) {
        const tool = !!(p.card || SECTION_CARD[p.help ? p.help() : HELP[id]]);
        const label = tool ? tr('t.the-math-of-this-and-how-to.a8a97e', 'The math of this, and how to use it', 'この計算の数学と使い方') : tr('t.how-to-use-this-opens-the.9a44be', 'How to use this (opens the user manual)', '使い方（説明書を開く）');
        bar.append(el('button', { class: 'icon-btn help-btn', 'aria-label': label, title: label, text: '?', onclick: () => {
          const sec = p.help ? p.help() : HELP[id], card = (p.card && p.card()) || SECTION_CARD[sec];
          if (card && openCard(card, sec)) return;
          openManual(sec);
        } }));
      }
    }
    // a panel is on the stack once; opened again from another panel (the graph of a shape, from the
    // graph's own tools), it comes to the top instead of being counted twice for Back
    const at = panelStack.indexOf(p);
    if (at >= 0) panelStack.splice(at, 1);
    if (panelStack.length && document.body.lastElementChild !== p.node) {
      const y = p.body.scrollTop;
      document.body.append(p.node);
      p.body.scrollTop = y;
    }
    requestAnimationFrame(() => { p.node.classList.add('open'); if (layer.on === p.node && !p.node.contains(document.activeElement)) p.node.focus({ preventScroll: true }); fitTitle(p); if (p.pinLater) p.pinLater(); });
    panelStack.push(p); Bridge.opened(p); QC.now.made(p);
    layers();
    return p;
  }
  // ((1.17.1, the owner's request of 11-29 16:03 (C②)) In a tool with a card of results (the shapes, the tank, the conversions, the
  // statistics, the money tools…), while the main answer of the card is out of sight (scrolled away, the fields typed at the top
  // of a long screen), it is shown in one line at the bottom (just above the phone's keyboard when it is open): "Volume 1,234 L ↓".
  // A tap brings the card into sight. Not shown while the card is seen, before there is an answer (nothing typed: the gray
  // answers of the example sizes), or with an error: never twice on the screen. It is not read out at each change (no live
  // region: the card itself says the new answers, as before); its name says where it leads
  function pinAnswer(p) {
    const pin = el('button', { class: 'pin-ans', type: 'button', hidden: true });
    p.node.append(pin);
    let target = null, queued = false;
    const mainRow = () => {
      const ex = p.body.querySelector('.geo-ex-note:not([hidden])');
      if (ex && ex.offsetParent) return null; // (the gray example sizes: no answer of one's own yet)
      for (const o of p.body.querySelectorAll('.geo-out')) {
        if (o.hidden || o.classList.contains('bad') || !o.offsetParent) continue;
        const row = o.querySelector('.geo-row'), v = row && row.querySelector('.geo-val');
        if (row && v && v.textContent.trim() && row.offsetParent) return row;
      }
      return null;
    };
    const update = () => {
      queued = false;
      let row = p.node.classList.contains('open') ? mainRow() : null, dir = '';
      if (row) {
        const b = p.body.getBoundingClientRect(), r = row.getBoundingClientRect(), bottom = b.bottom;
        // ((2.2.2, NG-151) as the screen is without the line at the bottom, whether it is there or not: taken off the room, the line kept itself there, over the answer that the line had been put for, when a low screen was high again)
        const seen = Math.min(r.bottom, bottom) - Math.max(r.top, b.top);
        if (seen >= Math.min(r.height, 44) * 0.6) row = null; // (seen: no line at the bottom)
        else dir = r.top >= bottom ? '↓' : '↑';
      }
      if (row) {
        const nm = row.querySelector('.geo-name'), first = nm ? Array.from(nm.childNodes).filter((n) => n.nodeType === 3 || (n.tagName && n.tagName !== 'SMALL')).map((n) => n.textContent).join('').trim() : '';
        const val = pinValue(row);
        if (pin._t !== first + '\u0000' + val + dir) {
          pin._t = first + '\u0000' + val + dir;
          pin.textContent = '';
          pin.append(el('span', { class: 'pin-name', text: first }), el('span', { class: 'pin-val', text: val }), el('span', { class: 'pin-dir', 'aria-hidden': 'true', text: dir }));
          pin.setAttribute('aria-label', trf('t.go-to-the-result.cc94ca', '{0} {1}: go to the result', '{0} {1}：結果へ移動', first, val));
        }
        target = row;
      }
      const atEnd = p.body.scrollTop > 0 && p.body.scrollHeight - p.body.clientHeight - p.body.scrollTop < 4; // ((2.6.0, L60) what is scrolled to its end stays there when the line comes and makes its room (as high as it is): it lay over the last words until one scrolled again)
      const comes = pin.hidden === !!row; if (comes) { pin.hidden = !row; p.node.classList.toggle('has-pin', !!row); }
      // ((2.2.1, NG-616) a name of one long word ("Dividendenrendite" at 320 px, larger letters) takes the room that the value leaves: at 45 % of the bar its end was cut off
      if (row && pin._fit !== pin._t + pin.clientWidth) {
        pin._fit = pin._t + pin.clientWidth;
        const [n, v, d] = Array.from(pin.children); n.style.maxWidth = '';
        if (n.scrollWidth > n.clientWidth + 1) { const r = document.createRange(); r.selectNodeContents(v); const room = d.getBoundingClientRect().left - n.getBoundingClientRect().left - r.getBoundingClientRect().width - 22; if (room > n.clientWidth) n.style.maxWidth = Math.floor(room) + 'px'; }
      }
      if (row && (comes || pin._h !== pin.offsetHeight)) { pin._h = pin.offsetHeight; p.node.style.setProperty('--pin-h', pin._h + 'px'); if (atEnd) p.body.scrollTop = p.body.scrollHeight; }
    };
    // (the value as shown, in plain text: an exact value in math notation and its approximation → the approximation)
    const pinValue = (row) => {
      const v = row.querySelector('.geo-val');
      let t = v.querySelector('.katex') ? row.dataset.value || '' : '';
      // (without the words for screen readers: ((2.2.1, fix/random-walk-221, RW-15) "× 10⁻⁵⁹ times 10 to the power of −59" was shown)
      if (!t) { const c = v.cloneNode(true); c.querySelectorAll('.katex-mathml, .sr-only, annotation').forEach((x) => x.remove()); t = c.textContent; }
      t = t.replace(/\s+/g, ' ').trim();
      const i = t.lastIndexOf('≈');
      if (i > 0) t = t.slice(i);
      return t.replace(/^=\s*/, '');
    };
    const later = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    p.pinLater = later;
    p.body.addEventListener('scroll', later, { passive: true });
    if (typeof ResizeObserver === 'function') new ResizeObserver(later).observe(p.body); // ((2.2.1, fix/random-walk-221, RW-15) the phone turned, the keyboard opened: the answer may be out of sight now
    new MutationObserver(later).observe(p.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['hidden'] });
    window.addEventListener('resize', later);
    if (window.visualViewport) {
      const kb = () => { const d = Math.max(0, Math.round(window.innerHeight - visualViewport.height - visualViewport.offsetTop)); pin.style.bottom = d ? d + 'px' : ''; later(); };
      visualViewport.addEventListener('resize', kb);
      visualViewport.addEventListener('scroll', kb);
    }
    pin.addEventListener('click', () => {
      if (!target || !target.isConnected) return;
      target.scrollIntoView({ block: 'center', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      try { target.focus({ preventScroll: true }); } catch (e) { }
    });
  }
  // ((1.16.3, T1, the review of 11-25 07:40) a long title of a panel on two lines in a bar as high as it needs, smaller letters
  // (down to 13 px) when two lines are not enough, and only then "…": "Einheiten und Währungen umrechnen" at 320 px with large
  // text was cut at the top of a bar 52 px high)
  function fitTitle(p) {
    const t = p && p.bar && p.bar.querySelector('.ptitle');
    if (!t || !t.isConnected || !t.clientWidth) return;
    t.style.fontSize = '';
    let fs = parseFloat(getComputedStyle(t).fontSize) || 17;
    while (t.scrollHeight > t.clientHeight + 1 && fs > 13) { fs -= 1; t.style.fontSize = fs + 'px'; }
  }
  window.addEventListener('resize', () => { for (const p of panelStack) fitTitle(p); });
  // ((2.3.2, fix/gone-232) what comes back when the page's process was gone (qc-gone.js), and how a panel is opened again: the way it was opened, else that of its name
  const WAYS = { plot: 'menu', settings: 'menu', about: 'menu', examples: 'menu', learn: 'menu', tools: 'menu', pro: 'menu', defs: 'menu', rates: 'menu', notes: 'tool memo', convert: 'tool convert', shapes: 'tool flat', stats: 'tool stats', physics: 'tool physics', practice: 'tool practice', profile: 'tool profile', sections: 'tool sections' };
  Object.assign(QC.now.io, {
    read: (k) => store.get(k, null), write: (k, v) => store.persist(k, v), stack: () => panelStack,
    edit: () => (histEdit ? { n: histEdit.h.n, keep: histEdit.keep } : null),
    texts: () => { const h = history[history.length - 1] || {}; return [store.kept('qalc.draft', ''), h.expr, h.result]; },
    startEdit(e) {
      const h = history.find((x) => x.n === e.n), t = exprEl.value, at = exprEl.selectionStart; if (!h) return; // (at: where the caret was, as the start has put it)
      startHistEdit(h); if (!histEdit) return;
      histEdit.keep = String(e.keep || ''); exprEl.value = t; exprEl.setSelectionRange(at, at); exprChanged();
    },
    open(way, id) {
      const [kind, k] = way || (WAYS[id] ? (WAYS[id] + ' ' + id).split(' ') : ['', '']);
      QC.now.way(kind, k); // (before: the panel that is made takes it, for the next time)
      if (kind === 'menu') menuAction(k); else if (kind === 'tool' || kind === 'card') QC.now.io[kind](k); else return false;
      return true;
    },
    tell(asText, again, more) {
      if (!more && !exprEl.value) return;
      toast(asText ? tr('t.the-screen-had-stopped-what.f82118', 'The screen had stopped. What you were typing is back; formulas are shown as text this time.', '画面が止まったので、打っていた内容を戻しました。今回は数式を文字で出します') : tr('t.the-screen-had-stopped-what.6ee567', 'The screen had stopped. What you were typing is back.', '画面が止まったので、打っていた内容を戻しました'),
        again ? 15000 : 4000, again ? [tr('t.open-the-tool-again.4a1fda', 'Open the tool again', '道具を開き直す'), again] : undefined);
    }
  });
  function closePanel() {
    const top = panelStack[panelStack.length - 1];
    if (top && top.beforeClose && top.beforeClose()) return true; // ((1.16.3, W3) "View whole" being edited: the editing stops first)
    const p = panelStack.pop();
    if (!p) return false;
    const a = document.activeElement;
    if (a && a.blur) a.blur();
    p.node.classList.remove('open'); QC.now.touch(); QC.ui.leave();
    layers();
    if (p.onClose) p.onClose();
    if (!panelStack.length) setTimeout(focusExpr, 220);
    return true;
  }

  // (1.15.0) ⋯ "Work it out with other digits": the expression of the line worked out again with 30, 50, 100 or another
  // number of digits, shown in the sheet of the tools' results (into the field, keep it in the history, copy); the
  // precision of the settings and the line stay as they are
  async function recalcWithDigits(h) {
    let i = history.indexOf(h);
    if (i < 0) return;
    const k = await sheet(tr('t.work-it-out-with-other.1a4960', 'Work it out with other digits', '桁数を変えて計算し直す'), [30, 50, 100].map((n) => [String(n), trf('t.digits.bce715', '{0} digits', '{0} 桁', n)]).concat([['other', tr('t.other.10cf91', 'Other…', 'その他…')]]));
    if (!k) return;
    let n = Number(k);
    if (k === 'other') {
      const v = await promptSheet(tr('t.work-it-out-with-other.1a4960', 'Work it out with other digits', '桁数を変えて計算し直す'), String(Math.max(30, Number(S.precision))), trf('t.to.2e6026', '{0} to {1}', '{0}〜{1}', 2, hasPro() ? MAX_PRECISION : FREE_MAX_PRECISION), tr('t.calculate.8e5903', 'Calculate', '計算する'), true); // num-ok: count
      if (v === null) return;
      n = parseInt(String(v).replace(/[^\d]/g, ''), 10);
    }
    if (!Number.isFinite(n)) return;
    n = Math.max(2, Math.min(MAX_PRECISION, Math.round(n)));
    if (n > maxPrecision()) { proPrompt(tr('t.a-precision-above-1000.e130b7', 'A precision above 1000 digits is a QCalc Pro feature', '1000 桁を超える有効桁数は QCalc Pro の機能です'), 'precision'); return; }
    // the settings of now with the digits chosen (as a line edited in place); nothing is defined or kept: a line that
    // defines a value ("a := 2/3") gives its value, a line that defines a function or changes something else is not worked out
    let expr = h.expr;
    i = history.indexOf(h);
    if (i < 0) return;
    const rx0 = editRefs(expr, h, n);
    if (rx0.error) { toast(rx0.error, 3500); return; } // (1.16.0: "#12" of a line that is gone)
    const own = h.expr === expr && rx0.own ? await rx0.own() : null; // ((2.2.1, DL-b) an ans inside a word of it: that of the line)
    if (own === false) { toast(tr('t.could-not-calculate.87fa13', 'Could not calculate', '計算できませんでした'), 3500); return; }
    // ((2.0.0, 0-B) the approximate lines it uses worked out again with n digits first, when they can be; the answer the digits that are right)
    await refineRefs(expr, h.n, n, clock.now() + Math.min(timeLimit() * 1000, 15000), 0);
    const calc = async (e) => { // ((2.1.0, LOW-5) and Giac
      const rx = editRefs(e, h, n);
      if (rx.error || !history.includes(h)) return { ok: false, error: rx.error };
      const ex = rx.expr, opts = engineOpts.withFraction(ex, Object.assign(lineOpts(h), { precision: n }));
      const work = () => withGiac(ex, opts, timeLimit() * 1000, async () => settleUnc(await Bridge.send('calc', { expr: ex, opts, timeout: timeLimit() * 1000, max_chars: MAX_RESULT }), ex, e, rx.approx, n));
      return own ? own(work) : work();
    };
    let r = await calc(expr);
    const vd = QalcCore.names.defines(expr);
    if (r.ok && r.deferred && vd && vd.args === null && vd.body) { expr = vd.body.trim(); r = await calc(expr); }
    const got = kindOf(r);
    if (!came(r)) {
      const err = r.ok ? (r.messages || []).find((m) => m.type === 'error') : null;
      toast(got.kind === 'absent' && got.why === 'later' ? tr('t.this-line-changes-something.143cc5', 'This line changes something: it is not worked out again here', 'この行は値や定義を変える式なので、ここでは計算し直せません') : got.kind === 'absent' && got.why === 'late' ? tr('t.the-time-limit-was-reached.840c8e', 'The time limit was reached', '制限時間を過ぎました') : (localMessage(err ? err.text : r.error) || tr('t.could-not-calculate.87fa13', 'Could not calculate', '計算できませんでした')), 3500);
      return;
    }
    const plain = displayResult({ result: r.result, approx: r.approx, cmp: r.comparison });
    // (the long number breaks only after a group of digits, as the answers do: a zero-width space after each separator)
    const sep = new RegExp('([' + (NF.group === '.' ? '\\.' : NF.group) + '\u202f])(?=\\d)', 'g');
    await resultSheet({
      title: trf('t.digits.7dc856', '{0} digits:', '{0} 桁：', n), expr, shown: groupText(plain).replace(sep, '$1\u200b'), copy: plain.replace(/^[=≈]\s*/, ''), max: 600, plain,
      // ((2.2.1, fix/next-value-221, NK-1) the base of the text; its value asked when the expression says it all (no #n, no ans, which are the line's)
      value: own || rx0.hidden || rx0.expr !== h.expr ? { ask: '' } : { ask: expr, opts: Object.assign({ precision: n }, h.angle ? { angle: h.angle } : {}) }
    });
  }

  function openRates() {
    const p = panel('rates', tr('t.update-exchange-rates.628322', 'Update exchange rates', '為替レートの更新'), (p) => {
      const info = el('div', { class: 'card' });
      const btn = el('button', { class: 'btn primary', text: tr('t.update-now.c4cbac', 'Update now', '今すぐ更新') });
      const result = el('div', { class: 'form-hint' });
      p.body.append(info, btn, result,
        el('div', { class: 'card muted', style: 'margin-top:14px', html: tr('t.currency-conversion-for.9ca06c', 'Currency conversion (for example <span class="mono">100 USD to EUR</span>) uses rates from the same sources as the official Qalculate! (the European Central Bank, Coinbase and others). Updating needs an internet connection.', '通貨の換算（例：<span class="mono">100 USD to JPY</span>）には、公式の Qalculate! と同じ取得元（欧州中央銀行、Coinbase など）のレートを使います。更新にはインターネット接続が必要です。') }));
      const show = () => { info.innerHTML = ''; info.append(el('div', { text: tr('t.last-updated.1133d9', 'Last updated: ', '最終更新：') + fmtTime(ratesTime) })); };
      btn.addEventListener('click', async () => { // await-ok(1): the button is disabled until the rates come back
        btn.disabled = true;
        result.textContent = tr('t.downloading.c177e4', 'Downloading…', 'ダウンロード中…');
        let r; // ((2.2.1, fix/busy-let-go-221) the button on again, and the reason said, after an exception too
        try { r = await Bridge.updateRates(); } catch (e) { r = { ok: false }; } finally { btn.disabled = false; }
        if (r.time) ratesTime = r.time;
        show();
        if (r.ok) {
          const failed = r.failed && r.failed.length ? r.failed : null;
          result.textContent = trf('t.updated-from-of-sources.ca5267', 'Updated from {0} of {1} sources.', '{0} / {1} 件の取得元から更新しました。', r.updated, r.total)
            + (failed ? trf('t.not-available.2a82ca', ' (Not available: {0})', '（取得できなかったもの：{0}）', failed.join(tr('t.x.d3bc9a', ', ', '、'))) : '');
        } else result.textContent = localMessage(r.error) || tr('t.could-not-update.ebc8ef', 'Could not update', '更新できませんでした');
        if (r.ok) { invalidateCatalogs(); exprChanged(); Bridge.ratesCame(); }
      });
      p.show = show;
    });
    p.show();
    return p;
  }

  // a dialog with one line of text: the text, or null when cancelled
  // (kind: true for a number of digits; a text, the letters of a formula: the calculator's keys, data-fk of qc-keys.js)
  function promptSheet(title, value, placeholder, okText, kind, bk = '') {
    if (sheetResolve) closeSheet(null);
    return new Promise((resolve) => {
      const sh = $('#sheet');
      sh.textContent = '';
      const inp = el('input', { type: 'text', class: 'sheet-input', value: value || '', placeholder: placeholder || '', 'aria-label': title, maxlength: '120' });
      if (kind === true) inp.setAttribute('inputmode', 'numeric'); // (1.15.0: a number of digits)
      else if (typeof kind === 'string') inp.dataset.fk = kind;
      inp.dataset.bk = bk || (kind === true ? 'count' : 'words'); // (qc-kinds.js)
      const done = (v) => { sheetResolve = null; closeSheet(null); resolve(v); };
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); done(inp.value); } });
      sh.append(el('div', { class: 'stitle', text: title }), inp,
        el('button', { class: 'accent', 'data-fk-do': '', text: okText || tr('t.save.efc007', 'Save', '保存'), onclick: () => done(inp.value) }),
        el('button', { text: tr('t.cancel.77dfd2', 'Cancel', 'キャンセル'), onclick: () => done(null) }));
      sheetResolve = () => resolve(null);
      $('#scrim').classList.add('show', 'over-panels');
      sh.classList.add('open');
      sh.inert = false;
      setTimeout(() => { inp.focus(); inp.select(); }, 60);
    });
  }
