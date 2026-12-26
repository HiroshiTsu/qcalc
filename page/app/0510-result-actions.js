  // ------------------------------------------------------- result actions
  // A tap on a result of a tool offers the same three things in every tool (1.12.0): put its
  // expression into the input field, keep it in the history (staying in the tool), copy it.
  // (copy: the text copied, when not the result as shown)
  // result: as the tool shows it (the number format); copy: what is copied, as shown too (the result without
  // the "= " or "≈ " in front when not given, like a result copied from the history). 1.12.0 (BG12): until the fix, some tools gave their text as shown and others in the
  // engine's form, and "Keep it in the history" put the shown text into the history, where it was taken for
  // the engine's: with a decimal comma 1.458 (yen) came back as 1,458 and 84.685,71 as 84,685;71.
  // a value without an expression (a row of a tool): only to copy (1.18.1, found by the search for buttons that do nothing: the rows
  // without an expression did nothing when tapped, unlike the others)
  // (text: ((2.1.0, feature/split-exact, J5-01) the text to copy as it is, when the row gives one: a sentence, not a number)
  // (o: ((2.1.0) more, by name: o.full ((feature/rounded-values, B-10 I-04: ChatGPT's fourth review, D-036): the value of a row before it
  // was rounded for the screen (shownBefore), said under it (worked out in JavaScript, about 15 significant digits: the expression in the
  // field gives the digits of the precision setting), with "Copy as shown" and "Copy the value before rounding" in place of "Copy the
  // result")
  // ((2.2.0, fix/before-note-220, the owner's decision of 12-20) js: the value was worked out with JavaScript's numbers (o.js, from
  // shownBefore): only then the line about JavaScript; a value a tool worked out in decimals (D-060【３】) has every digit it keeps
  const beforeNote = (full, expr, js) => (full ? '\n' + trf('t.before-rounding.caea86', 'Before rounding: {0}', '丸める前：{0}', full) + (js ? '\n' + tr('t.worked-out-in-javascript.3805d5', 'Worked out in JavaScript (about 15 significant digits).', 'JavaScript で計算した値です（有効 15 桁ほど）。') : '')
    + (expr ? '\n' + tr('t.for-the-digits-of-the.168169', 'For the digits of the precision setting, put the expression into the input field.', '設定の有効桁数で求めるには、式を入力欄に入れてください。') : '') : '');
  const copyActs = (full, first) => (full ? [['copy', tr('t.copy-as-shown.a8eb6a', 'Copy as shown', '表示のとおりコピー'), first], ['full', tr('t.copy-the-value-before.8dbf79', 'Copy the value before rounding', '丸める前の値をコピー')]] : [['copy', tr('t.copy-the-result.bbc040', 'Copy the result', '結果をコピー'), first]]);
  async function valueSheet(title, value, text, o) {
    const full = (o && o.full) || null;
    const k = await sheet(title + '  ' + clip(String(value || ''), 60) + beforeNote(full, false, o && o.js), copyActs(full, 'accent'), !!full);
    if (k === 'copy') { copyText(text != null ? text : ungroupText(value)); reviewMoment('tool'); }
    else if (k === 'full') { copyText(ungroupText(full)); reviewMoment('tool'); }
  }
  // ((2.2.1, refactor/result-value-221, D-126) by name, and each call says two things (core/tools/ratchet.mjs, results: 0):
  //   shown or engine   the text of the answer: in the number format, as on the screen (shown), or as the engine writes it (engine). One read as
  //                     the other kept 0.048 m as 48 m (PF-1) and 0.125 as two values (KS-1) with ","
  //   value             what the next calculation gets (#n): { ask: expr } the engine is asked, whatever the settings show; { input, value } the
  //                     value before rounding; { input, formula: true }; { asShown: '<why>' } the number shown is the value (rounded as its purpose: a price). The text shown was
  //                     taken for it unsaid (NK-1, CV-4)
  // more: copy (the text to copy), max (characters shown), plain (shown, without the breaks of a long number), note, both (the text of a row of two values), full, js (the value before rounding)
  /** @param {any} o */
  async function resultSheet({ title, expr, shown, engine, value, copy, max, plain, note, both, full = null, js }) {
    shown = String((engine === undefined ? shown : displayText(engine)) || '');
    if (copy === undefined) copy = shown.replace(/^[=≈]\s*/, '');
    const k = await sheet(title + (max ? '\n' : '  ') + clip(shown, max || 60) + beforeNote(full, true, js), [['use', tr('t.put-the-expression-into-the.405eb2', 'Put the expression into the input field', '式を入力欄に入れる'), 'accent'],
      ['keep', tr('t.keep-it-in-the-history.a41ced', 'Keep it in the history', '履歴に残す')]].concat(copyActs(full), both ? [['both', tr('t.copy-both-values.4a83d1', 'Copy both values', '両方の値をコピー')]] : []), !!full);
    if (k === 'use') useExample(expr);
    else if (k === 'keep') { if (engine === undefined) await keepResult({ expr, shown: plain || shown, value, note }); else await keepResult({ expr, engine, value, note }); reviewMoment('tool'); }
    else if (k === 'copy') { copyText(ungroupText(copy || shown)); reviewMoment('tool'); } // (1.16.0, R8: without the groups of digits)
    else if (k === 'full') { copyText(ungroupText(full)); reviewMoment('tool'); }
    else if (k === 'both') { copyText(ungroupText(both)); reviewMoment('tool'); }
  }
  // a text as shown (the number format) → the engine's form, as the history keeps its results: the digit
  // groups as thin spaces (shown again in the number format), the decimal sign ".", ";" between arguments ","
  function shownToEngine(t) {
    t = String(t || '');
    const g = NF.group === '.' ? '\\.' : NF.group === ',' ? ',' : '[\\u202f\\u00a0]';
    t = t.replace(new RegExp('(\\d)' + g + '(?=\\d{3}(?!\\d))', 'g'), '$1\u202f');
    if (commaMode) t = t.replace(/(\d),(?=\d)/g, '$1.').replace(/;/g, ',');
    return t;
  }
  // a result of a tool as a line of the history, as the tool showed it ("= 8π ≈ 25.13274123"); note: its short note ((2.0.0) what was
  // measured, and on which file)
  // exact: ((2.1.0, fix/unit-history, B-10 R5-12, D-038) { input, value } of a row whose value is shown rounded (a unit price 33.3 for
  // 100/3): the line keeps input, the value before rounding, for #n (it used 33.3: #n × 3 was 99.9); the line says ≈ when what it
  // shows is not that value. A row rounded as its purpose (a price with tax: floor(…)) gives none and keeps its result
  // ((2.2.1, refactor/result-value-221) shown or engine, and value: as resultSheet
  if (window.QalcDev && !window.QalcNative) window.QalcKeep = keepResult; // (the test server only: tests/ui/test-keptgate231.js, HG03)
  /** @param {any} o */
  async function keepResult({ expr, shown, engine, value, note, isans }) { // await-ok(1): nothing of the page is read before the value is there
    if (QC.ui.twice('keep ' + [expr, shown, engine].join('\n'))) return;
    const text = engine === undefined ? shownToEngine(shown) : engine, exact = await askExact(value, text, expr);
    // ((2.3.1, D-189) a line whose expression is another number than its answer is not kept: said so, and nothing changes
    const passed = QalcCore.gate.gate('history', exact, (x) => (x.agrees === false ? { what: tr('t.not-kept-worked-out-again.a44b3a', 'Not kept: worked out again, the expression does not give the answer shown', '履歴に残しませんでした：式を計算し直すと、画面の答えと合いません') } : null));
    if (QalcCore.gate.isStop(passed)) { toast(passed.what, 5000); return; }
    return keepResultLine({ expr: exact.expr, text, exact, note, isans });
  }
  // the line itself, at once: what the gate has let through (expr with its text in the engine's form, exact: what askExact found or was given)
  /** @param {any} o */
  function keepResultLine({ expr, text, exact, note, isans }) {
    // ((2.2.0, ChatGPT's 2nd review, QRF-69, QRF-70) the same
    if (!histStore.room()) return;
    if (kept) releaseKept('clear');
    let t = String(text || '').trim(), approx = false, input = '';
    if (t.indexOf('= ') === 0) t = t.slice(2);
    else if (t.indexOf('≈ ') === 0) { t = t.slice(2); approx = true; }
    if (!expr || !t) return;
    const num = (x) => Number(String(x).replace(/[\s\u202f\u2009]/g, '').replace(/−/g, '-'));
    let shownRound = false, shownHow = '';
    if (exact && exact.asked) {
      input = exact.input;
      if (input && (exact.rounded || !exact.exact)) approx = true;
      // (shown rounded, its value an exact decimal: not one give or take half a unit)
      if (approx && exact.exact && exact.dec) shownRound = true;
    } else if (exact && exact.input) {
      input = exact.input;
      // ((2.1.0, fix/price-shown-value, B-10 R6-06) the ≈ of a value shown rounded for the screen (shownRound): its input is the value, not
      // a decimal give or take half a unit (refApprox), as the ≈ of a calculation that is approximate is
      if (typeof exact.value === 'string') {
        // ((fix/pilot-price-split-reading, QRF-01) a value worked out exactly (a decimal text of the core: the price, the split): the number
        // shown and the value compared as decimals, every digit (they were compared as JavaScript numbers within 1e-12: a value of more
        // than 16 digits rounded for the screen was said "=")
        // ((QRF-01, 12-15) a long number shown as "m × 10^e" is read as the decimal it is, and a number shown that is not read as a decimal
        // is not taken for the value: only a number proved the same is "=" (a value rounded to "1.4 × 10^24" was said "=")
        // ((R2, 2.2.0) moved as it was to the core: QalcCore.result.isShownRounded, core/src/result.ts)
        if (QalcCore.result.isShownRounded(t, exact.value)) { approx = true; shownRound = true; }
        // ((2.2.0, fix/result-rounding, QRF-30) how the number shown was rounded from the value, when it is not to the nearest (the digits
        // chosen may round down or up): kept with the line and written in the history file, so that the value is taken again when read)
        if (shownRound) { const how = QalcCore.result.roundingOf(exact.value, t); if (how === 'down' || how === 'up') shownHow = how; }
      } else {
        // (the tools not moved to the core yet, whose value is a JavaScript number (the unit price): as before, within 1e-12, until R3)
        const sv = num(t.replace(/\s*円$/, '')), ev = Number(exact.value); // ((B-10 R6-06) "1 600円": the number before the yen
        if (isFinite(sv) && isFinite(ev) && !(Math.abs(sv - ev) <= 1e-12 * Math.max(1, Math.abs(ev)))) { approx = true; shownRound = true; }
        // ((QRF-30) as above, from the value's own digits (the text it was given as: exact.input))
        if (shownRound) { const how = QalcCore.result.roundingOf(String(exact.input || exact.value), t); if (how === 'down' || how === 'up') shownHow = how; }
      }
    } else if (unitWord() && t.endsWith(unitWord()) && QalcCore.result.shownDec(t.slice(0, -unitWord().length)) !== null) {
      // ((2.1.0, fix/unit-history) a sum of yen kept as "1 458円": #n gave the engine "1458円", refused (the yen is not a unit of it))
      // ((R2, 2.2.0, fix/r2-safestore, R2-01) every digit: the decimal shown (QalcCore.result.shownDec); it was made a JavaScript Number,
      // and a sum of 20 digits was kept as 12345678901234567000)
      input = QalcCore.result.shownDec(t.slice(0, -unitWord().length));
    }
    histStore.add(Object.assign({ expr, result: t, approx, base: exact && exact.base || 10, angle: S.angle, msgs: [], t: clock.now(), noans: true }, isans ? { isans } : {}, input ? { input } : {}, shownRound ? { shownRound } : {}, shownHow ? { shownHow } : {}, exact && exact.formula ? { formula: true } : {}, exact && exact.round ? { round: { m: exact.round.m, step: exact.round.step, cur: exact.round.cur } } : {}, note ? { note: String(note).slice(0, 120) } : {})); // (noans: not the engine's ans, B-10 A02)
    histStore.keep(history);
    historyChanged();
    histEl.scrollTop = histEl.scrollHeight;
    histPinned = true;
    toast(tr('t.kept-in-the-history.482679', 'Kept in the history', '履歴に残しました'), 1600);
    return history[history.length - 1];
  }

