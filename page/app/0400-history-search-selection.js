  // ------------------------------------------- history: search, selection (1.12.0)
  // The box to search in (at the top of the wide history, qc-wide.js; until 2.3.1 in the top bar, from the
  // history's menu) shows only the lines whose expression, result or note has the words; "Select" lets
  // lines be tapped to choose them, and a bar at the bottom gives their sum and average (with the unit
  // when they have the same kind of unit) and copies them.
  QC.grip(histEl, vibrate); // ((2.3.0, feature/hist-grip-230) the ridges at its right edge: where it stands, and a quick way through a long one (qc-num.js))
  const histFiltered = () => !!histQuery.trim();
  const hsInput = el('input', { type: 'search', class: 'hs-input', autocomplete: 'off', spellcheck: 'false', enterkeyhint: 'search', 'aria-label': tr('t.search-the-history.7d2510', 'Search the history', '履歴を検索') });
  const hsCount = el('span', { class: 'hs-count hs-count-sr', 'aria-live': 'polite' });
  // ((fix/input-hist-220, K-C, D-072) "Select" beside the number found: the lines found are selected, with their sum and average at once (the
  // rent of every month: search "rent", Select). Until then selecting closed the search and began with no line chosen
  // ((2.4.0, K-4) with no words, or before any: Select, with no line chosen yet)
  const hsSel = el('button', { class: 'btn hs-sel', type: 'button', text: tr('t.select.859822', 'Select', '選ぶ'), 'aria-label': tr('t.select-lines-sum-average.f08ccb', 'Select lines: sum, average, copy', '行を選んで合計・平均・コピー'),
    onclick: () => { if (histFiltered()) selectFound(); else openHistSelect(); } });
  // ((fix/ih-5-6, IH-5: QCalc実装2's review of fix/input-hist-220, 12-20) the lines found, without the lines of tools (their answers are text,
  // and the bar adds nothing up when one of them is selected: the rent of every month and a line of a tool with the note "rent" gave no
  // sum); the lines left out are said, with the words of "the sum as a formula" (K-A)
  const foundLines = () => Array.from(histEl.querySelectorAll('.h-item')).filter((it) => !it.hidden && it._h).map((it) => it._h);
  function selectFound() {
    const found = foundLines(), use = found.filter((h) => !h.tool), left = found.filter((h) => h.tool);
    if (use.length) openHistSelect(null, use);
    if (left.length) toast(trf('t.lines-of-tools-were-left-out.13c15f', 'Lines of tools were left out (their answers are text): {0}', '道具の行は除きました（答えが文字のため）：{0}', left.map((h) => '#' + h.n).join(', ')), 3200);
  }
  const hsClear = el('button', { class: 'hs-clear', type: 'button', hidden: true, 'aria-label': tr('t.clear-the-search.a260c6', 'Clear the search', '検索の言葉を消す'), text: '×', onclick: () => { closeHistSearch(); hsInput.focus(); } });
  // ((2.6.0, H3) after "Select" of the lines found, the search of before with one tap, as long as the same wide history is open: until then the box was touched and the words typed again
  const hsAgain = el('button', { class: 'btn hs-again', type: 'button', hidden: true, onclick: () => { hsInput.value = histQuery = hsAgain.value; drawAllOlder(); filterHistory(); } });
  const againFor = (q) => { hsAgain.hidden = !q; hsAgain.value = q; hsAgain.textContent = q ? trf('t.back-to-the-search.4a17f8', 'Back to the search “{0}”', '前の検索「{0}」に戻る', clip(q, 40)) : ''; };
  const hsBar = el('div', { class: 'hsearch', role: 'search', hidden: true }, el('div', { class: 'hs-box' }, el('span', { class: 'hs-ico', 'aria-hidden': 'true', html: '<svg viewBox="0 0 24 24" width="20" height="20"><path d="M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13zM15.300 15.300L20.500 20.500" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/></svg>' }), hsInput, hsClear), hsCount, hsSel, hsAgain); // ((2.4.0, K-4) above the wide history: 0405 puts it there)
  // ((2.4.0, K-4) no line has the words: said where the lines would be)
  const hsNone = el('div', { class: 'h-nohit', 'aria-hidden': 'true' });
  hsInput.addEventListener('input', () => { histQuery = hsInput.value; if (histFiltered()) drawAllOlder(); filterHistory(); });
  hsInput.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) hsInput.blur(); }); // (the keyboard of the phone goes, the lines found have its room)
  // the wide history with the caret in its box to search in
  function openHistSearch() {
    if (!proGate('history_tools')) return;
    QC.wide.open();
    closeHistSelect();
    setTimeout(() => hsInput.focus(), 50);
  }
  // the words taken away: every line again (true: there were some)
  function closeHistSearch(again) {
    againFor(again === true && histFiltered() ? histQuery.trim() : '');
    if (!hsInput.value && !histQuery) return false;
    hsInput.value = ''; histQuery = '';
    filterHistory();
    histEl.scrollTop = histEl.scrollHeight;
    return true;
  }
  // ((2.4.0, H-3) once before the next picture, after the lines are in: an = with the search open drew the history again with every line, under the words still in the box)
  const filterJob = QalcCore.async.latest('histFilter');
  function filterSoon() {
    const job = filterJob.next();
    Promise.resolve().then(() => { if (filterJob.current(job) && histFiltered()) filterHistory(); });
  }
  function filterHistory() {
    const words = toolNorm(histQuery).split(' ').filter(Boolean);
    let n = 0;
    for (const it of histEl.querySelectorAll('.h-item')) {
      const h = it._h;
      if (!h) continue;
      // ((2.2.0, QRF-76) a line of a tool by the input it shows (its expression is empty))
      // ((fix/input-hist-220, N-5) a number typed as the answers show it, with its groups (1,234,567): looked for without them too. (2.4.0, H-1) and as the line shows it: core/src/find.ts
      const texts = [h.tool ? String(h.tin || '') : toDisplay(h.expr), displayResult(h), displayResult(h, true), h.note || ''].map(toolNorm);
      const ok = !words.length || QalcCore.find.found(words, { n: h.n, expr: h.tool ? '' : String(h.expr) }, texts, ungroupText);
      it.hidden = !ok;
      if (ok) n++;
    }
    // ((K-C) the lines found can be selected: the number found is said on the button ("Select (2)"), and its own text is left to the
    // screen reader, so that the box to type in keeps its width on a narrow phone (German at 320 px: 64 px were left with both)
    // ((IH-5) the lines that "Select" takes: not the lines of tools)
    const m = words.length ? foundLines().filter((h) => !h.tool).length : 0, some = words.length > 0 && m > 0;
    hsSel.disabled = words.length ? !m : !history.length;
    hsClear.hidden = !hsInput.value; if (hsInput.value) againFor('');
    hsSel.textContent = tr('t.select.859822', 'Select', '選ぶ') + (some ? ' (' + m + ')' : '');
    const sec = histEl.querySelector('.h-pinned');
    if (sec) sec.hidden = !Array.from(sec.querySelectorAll('.h-item')).some((x) => !x.hidden);
    hsCount.textContent = words.length ? trf('t.found.292990', '{0} found', '{0} 件', n) : '';
    if (words.length && !n) { hsNone.textContent = trf('t.no-line-contains.bc4f40', 'No line contains “{0}”', '「{0}」を含む行はありません', clip(histQuery.trim(), 40)); histEl.append(hsNone); } else hsNone.remove();
    refreshSteps(); // (1.15.0: no next steps while searching)
    QC.wide.days(); // (2.4.0, K-4)
  }
  const selBar = el('div', { class: 'hselbar', hidden: true, role: 'region', 'aria-label': tr('t.selected-lines.dab2e3', 'Selected lines', '選んだ行') });
  const selInfo = el('div', { class: 'hs-info', 'aria-live': 'polite' });
  // (1.16.0, feature/hist-excel) "Copy as a table": the expression and the answer of each line in two columns (tab between),
  // to paste into a spreadsheet (Excel, Google Sheets); free (the owner's decision of 11-24: copying is free and saving a file
  // is Pro everywhere, as Copy the table of the tools and Copy as a table of the matrix form; exporting the history stays Pro)
  const tblBtn = el('button', { class: 'btn', type: 'button', text: tr('t.copy-as-a-table.90c99c', 'Copy as a table', '表でコピー'), onclick: () => copySelectedTable() });
  const selBtns = el('div', { class: 'hs-btns' },
    el('button', { class: 'btn', type: 'button', text: tr('t.copy.af74f7', 'Copy', 'コピー'), onclick: () => copySelected() }),
    tblBtn,
    // ((1.17.0, items 4 and 7 of the list for 1.17, the owner's choice of 11-29 00:30) ⋯: the lines selected to the statistics, to
    // a graph and to the calculation notes, and the text size of 1.16.2 (Z4): four buttons as before, which fit in German too)
    el('button', { class: 'btn hs-more', type: 'button', text: '⋯', 'aria-label': tr('t.more-statistics-graph.834c4a', 'More: statistics, graph, calculation notes, text size', 'その他：統計・グラフ・計算メモ・文字の大きさ'), onclick: () => selMore() }),
    el('button', { class: 'btn primary', type: 'button', text: tr('t.done.e9b450', 'Done', '終わる'), onclick: () => closeHistSelect() }));
  // ((2.5.0, H4) the sum into the field with one tap, beside the sum (until then only in ⋯). Shown where it makes the bar no higher (fitSelBar), for two lines or more that can be added up
  const sumBtn = /** @type {HTMLButtonElement} */ (el('button', { class: 'btn hs-put', type: 'button', disabled: true, hidden: true, text: tr('t.use-the-sum.5cb1ae', 'Use the sum', '合計を式に入れる'), onclick: () => putSum(history.filter((h) => histSel && histSel.has(h))) }));
  selBar.append(selInfo, sumBtn, selBtns);
  document.body.append(selBar);
  // (1.16.0, fix/hist-selbar) the history ends above the bar however high it is (its buttons beside the numbers or under them,
  // the text size): until then 150 px, and the last line stayed under a bar 220 px high
  if (window.ResizeObserver) new ResizeObserver(() => { if (!selBar.hidden) histEl.style.setProperty('--selbar-h', selBar.offsetHeight + 'px'); }).observe(selBar);
  // ((2.4.0) its buttons on one row as long as they fit there, whatever the letters of the phone (style.css .hs-btns))
  function fitSelBar() {
    if (selBar.hidden) return;
    selBtns.classList.remove('hs-two');
    selBtns.classList.toggle('hs-two', selBar.scrollWidth > selBar.clientWidth + 1);
    sumBtn.hidden = true;
    if (sumBtn.disabled) return;
    const high = selBar.offsetHeight; sumBtn.hidden = false;
    if (selBar.offsetHeight > high + 8 || selBar.scrollWidth > selBar.clientWidth + 1) sumBtn.hidden = true;
  }
  onScreen(9.6, fitSelBar);
  // first: a line to choose at once (1.16.0, feature/hist-excel: ⋯ "Select" of a line: its sum and average at once)
  let selLast = null;
  function openHistSelect(first, many) {
    if (!proGate('history_tools')) return;
    if (kept) releaseKept('clear');
    selLast = null;
    closeHistSearch(true);
    endHistEdit(true); // (1.15.0: selecting lines ends the editing of one; its expression stays in the field)
    drawAllOlder();
    histSel = new Set(); // cache-ok: state (the lines selected)
    document.body.classList.add('hselect');
    selBar.hidden = false; fitSelBar();
    for (const it of histEl.querySelectorAll('.h-item')) it.classList.remove('sel');
    refreshSteps();
    document.dispatchEvent(new Event('qc-width')); // ((2.2.1, UI-02) the lines are 32 px narrower beside their boxes: "× 10⁶⁰" was cut to "× 10⁶")
    // ((K-C) many: the lines found by the search, all selected at once
    if (many) {
      for (const it of histEl.querySelectorAll('.h-item')) if (many.indexOf(it._h) >= 0) { histSel.add(it._h); it.classList.add('sel'); it.setAttribute('aria-selected', 'true'); }
      selLast = many[many.length - 1];
    }
    const it0 = first ? Array.from(histEl.querySelectorAll('.h-item')).find((x) => x._h === first) : null;
    if (it0) toggleSelected(it0); else updateSelected();
  }
  function closeHistSelect() {
    if (!histSel) return false;
    histSel = null;
    selGen.next(); selJudged.done = null; // ((A10))
    document.body.classList.remove('hselect');
    selBar.hidden = true;
    for (const it of histEl.querySelectorAll('.h-item.sel')) { it.classList.remove('sel'); it.removeAttribute('aria-selected'); }
    refreshSteps();
    document.dispatchEvent(new Event('qc-width')); // ((2.2.1, UI-02) and as wide as before)
    if (QC.wide.on) hsSel.focus({ preventScroll: true }); else focusExpr();
    return true;
  }
  function toggleSelected(item) {
    const h = item._h;
    if (!h || !histSel) return;
    if (histSel.has(h)) histSel.delete(h); else histSel.add(h);
    item.classList.toggle('sel', histSel.has(h));
    item.setAttribute('aria-selected', String(histSel.has(h)));
    selLast = h;
    vibrate();
    updateSelected();
  }
  // all the lines from the one chosen last to this one, in the order they are shown ((fix/hist-table-220, HT-3) the lines pinned with ★ at
  // the top, then the others: until then in the order of the history, and a pinned line, shown at the top, was chosen too when it was
  // between them there: #2, then #4 held, added #3 pinned at the top: 9, not 6)
  function selectRange(item) {
    const h = item._h;
    if (!h || !histSel) return;
    const shown = history.filter((x) => x && x.star).concat(history.filter((x) => x && !x.star));
    const a = selLast ? shown.indexOf(selLast) : -1, b = shown.indexOf(h);
    if (a < 0 || b < 0) { toggleSelected(item); return; }
    for (let k = Math.min(a, b); k <= Math.max(a, b); k++) histSel.add(shown[k]);
    for (const it of histEl.querySelectorAll('.h-item')) { const on = histSel.has(it._h); it.classList.toggle('sel', on); it.setAttribute('aria-selected', String(on)); }
    selLast = h;
    updateSelected();
  }
  // (1.16.0, the review of 11-24 (4), H4) the kind of an answer for adding up: 'matrix', 'money' or 'other' ((fix/qrf-52-78, HV-6) shared by
  // the bar and "the sum as a formula")
  const selKindOf = (h) => { const t = lastForm(String(h.result || '')); return /^\s*\[/.test(t) ? 'matrix' : /[¥$€£₩₹]|(?:^|[\s\d])(?:JPY|USD|EUR|GBP|KRW|TWD|CNY|MXN|CHF|INR|CAD|AUD)\b/.test(t) ? 'money' : 'other'; };
  // ((2.6.0, SCREENS 12) lines that cannot be added up together, in parts that can: money, matrices, each dimension the engine told (m1 s-1), the data units, the angles, the numbers.
  // Only for what is shown under the reason: whether the lines are added up is the engine's word (selJudge), of each part too
  const ANGLE = /[°′″]|(?:^|[\s\d])(?:rad|gon|gra|arcmin|arcsec|turn)\b/;
  function selParts(list) {
    const by = new Map(); // cache-ok: work (one selection)
    for (const h of list) {
      const k = selKindOf(h), text = h.tool ? String(h.input) : lastForm(String(h.result || '')), w = QalcCore.box.unitWords(text); // reply-ok: the lines shown
      const key = k !== 'other' ? k : h.units && h.units.dim ? h.units.dim : ANGLE.test(text) ? 'angle' : w.some((x) => /(?:B|byte|bit)s?$/.test(x)) ? 'data' : w.length && w.every((x) => /^(?:min|h|[mnµ]?s)$/.test(x)) ? 's1' : w.join(' ');
      by.set(key, (by.get(key) || []).concat([h]));
    }
    return Array.from(by.values());
  }
  async function updateSelected() {
    const list = history.filter((h) => histSel && histSel.has(h));
    const seq = selGen.next();
    selInfo.textContent = '';
    const head = el('div', { class: 'hs-n', text: list.length ? trf('t.selected.e5084b', '{0} selected', '{0} 行を選択', list.length) : tr('t.tap-the-lines-to-add-up.885cb9', 'Tap the lines to add up', '合計する行をタップしてください') });
    selInfo.append(head);
    const canPut = (ok) => { sumBtn.disabled = !ok || list.length < 2; fitSelBar(); }; // (H4)
    if (list.length < 2) canPut(false);
    if (!list.length) return;
    const vals = list.map((h) => insertText(h));
    if (vals.some((v) => !v)) { canPut(false); selInfo.append(el('div', { class: 'form-hint warn', text: tr('t.a-result-that-cannot-be-used.2e2db5', 'A result that cannot be used in a calculation is selected (too long, or text)', '計算に使えない結果（長すぎる・文字）が選ばれています') })); return; }
    // ((2.2.0, ChatGPT's 2nd review, QRF-58) an approximate line with its uncertainty, as #n and "the sum as a formula" use it, and the answer
    // settled the same way (selUnc, 0120): a sum that lost every digit says so, and the average is not worked out. Until then (1.414) + (−1.4141)
    // showed −0.0001 although 1.414 is only right to ±0.0005
    // (1.16.0, the review of 11-24 (4), H4) money with numbers or units, matrices with anything but matrices: not added up (until
    // then "= (¥2050 + 1) (¥2050 + 2)" or "≈ €1.200 + 1.230,67": the check of the units saw only letters)
    const kinds = new Set(list.map(selKindOf)).size > 1 ? tr('t.the-units-or-kinds-money.452ef8', 'The units or kinds (money, matrices) do not match, so they cannot be added up', '単位や種類（お金・行列）がそろっていないので、合計できません') : '';
    // ((A10) the sum worked out and judged once for the bar and "the sum as a formula" (selJudge)
    // ((2.2.1 stage 4, §5) its reason and text as the formula has them: no sum shown for any reason)
    const row = (name, rr, cls, put) => { const v = el('span', { class: 'hs-v' }); showResult(v, typeof rr === 'string' ? rr : resultText(rr)); if (v.textContent.length > 20) v.classList.add('long'); return el(put ? 'button' : 'div', Object.assign({ class: 'hs-row ' + cls }, put), el('span', { class: 'hs-l', text: name }), v); };
    const total = (rr, l) => row(tr('t.sum.fc9ce1', 'Sum', '合計'), rr, 'sum hs-total', { type: 'button', title: tr('t.use-the-sum.5cb1ae', 'Use the sum', '合計を式に入れる'), onclick: () => putSum(l) });
    const mean = async (l, j) => j.unc.settle(await Bridge.send('calc', { expr: '(' + j.sum + ') / ' + l.length, opts: engineOpts.shown({ approx: 'approx', fraction: 'decimal' }), timeout: 3000 }), j.sum); // shown-only: the average on the bar
    const isMean = (a) => !a.lossFail && /^(?:value|form)$/.test(kindOf(a).kind), avgRow = (a) => row(tr('t.average.15f86c', 'Average', '平均'), a, 'avg');
    const j = kinds ? null : await selJudge(list);
    if (!selGen.current(seq)) return;
    // ((2.6.0, SCREENS 12) and the sum and the average of each part that can be added up, touched as the whole is
    if (!j || j.reason === 'units') {
      canPut(false); selInfo.append(el('div', { class: 'form-hint warn', text: kinds || j.text }));
      const parts = selParts(list); if (parts.length < 2 || parts.length > 6) return;
      for (const l of parts) {
        // (RED E5: a part of one line is that line's own answer, nothing to ask; and the judgement of a part does not take the place of that of all the lines, which the formula takes)
        if (l.length < 2) { selInfo.append(el('div', { class: 'hs-part' }, total(displayResult(l[0]), l))); fitSelBar(); continue; }
        const k = await selJudge(l, true), a = k.reason ? null : await mean(l, k);
        if (!selGen.current(seq)) return;
        if (!k.reason) { selInfo.append(el('div', { class: 'hs-part' }, total(k.r, l), a && isMean(a) ? avgRow(a) : '')); fitSelBar(); }
      }
      return;
    }
    if (j.reason) { canPut(false); selInfo.append(el('div', { class: 'form-hint warn', text: j.text })); return; }
    // the average as a decimal (9/2 = 4 + 1/2 = 4.5 is more than the bar needs)
    const avg = await mean(list, j);
    if (!selGen.current(seq)) return;
    // ((2.6.0, D-272) the sum itself is touched to put it in: there is always room for that. Where there is none its reason stands here, as before)
    selInfo.append(total(j.r, list));
    if (avg.lossFail) { canPut(true); selInfo.append(el('div', { class: 'form-hint warn', text: avg.messages[0].text })); return; }
    if (isMean(avg)) selInfo.append(avgRow(avg));
    canPut(true);
  }
  // ((2.2.0, fix/review7-stats-input, A10: ChatGPT's review of 12-21, the owner's decision) the judgement of a sum of lines, one for the bar
  // (updateSelected) and "the sum as a formula" (selMore): for the same lines in the same versions (number, expression, answer, value, unit)
  // with the same settings one request, waited for by both; it gives { r, sum, unc, why } (why: the reason the units cannot be added up, or
  // ''). Until then the formula did not look at the bar's answer: 30° and 5, 5 km and 3 kg, refused by the bar, went in as #1 + #2
  const selJudged = { key: '', done: null, state: '' };
  const selKey = (list) => JSON.stringify([engineOpts.shown(), list.map((h) => [h.n, h.expr, h.result, h.input, h.units || null, h.prec])]);
  function selJudge(list, part) {
    const key = selKey(list);
    if (selJudged.done && selJudged.key === key) return selJudged.done;
    const vals = list.map((h) => insertText(h)), unc = selUnc(list, vals), sum = vals.map((v) => '(' + v + ')').join(' + ');
    // (1.16.0, feature/hist-excel: lines shown as decimals add up to a decimal, as in a spreadsheet: 52.8, not 52 + 4/5)
    const dec = list.every((h) => !String(h.result || '').includes('/')); // reply-ok: the lines shown
    // ((2.2.1 stage 4, §5 of ChatGPT's plan: the judgement with its state and its reason) state: 'allowed' or 'refused' ('processing' in
    // selJudged.state while it is asked); reason: '' (added up), 'timeout' (it took too long), 'loss' (the sum lost its digits), 'error'
    // (the engine gave no sum), 'undone' (an answer it could not give), 'units' (units that cannot be added up). Only the units refuse
    // the formula (A10, the owner's decision of 12-21: a sum the engine did not give is put in as before, = works it out); the bar says
    // every reason. text: what is said. key: the lines' versions it was judged for
    const done = (async () => {
      const r = unc.settle(await Bridge.send('calc', { expr: sum, opts: engineOpts.shown(dec ? { fraction: 'decimal' } : {}), timeout: 3000 }), sum); // shown-only: the sum on the bar
      // (a line read from a file, or of before 2.0, does not know its unit: asked, or 27.8 m/s of a file beside 2²⁰⁰ was added up; only where an approximate line may have hidden that from the engine, and the units are not written alike: RED E5)
      const unitOf = (h) => lastForm(String(h.result || '')).replace(/^[−-]?[\d.\s\u202f]+(?:E[−-]?\d+)?\s*/, ''); // regex-ok: and reply-ok: the unit as it is written after the number of an answer
      const told = new Map(); // cache-ok: work (one judgement)
      if (came(r) && !r.mismatch && list.some((h) => h.approx) && new Set(list.map(unitOf)).size > 1) for (const h of list.filter((h) => !('prec' in h) && !h.units && !h.tool && unitOf(h)).slice(0, 40)) { const q = await lineDecimal(h), k = kindOf(q), dim = (q && q.units && q.units.dim) || ''; if (k.kind === 'value' && (dim || QalcCore.value.APPROX_DEC.test(k.last))) told.set(h, dim); }
      const k = kindOf(r), why = selUnitsWhy(list, r, told), undone = came(r) ? whyNone(r, '') : '';
      const reason = r.lossFail ? 'loss' : k.kind === 'absent' && k.why === 'late' ? 'timeout' : !came(r) ? 'error' : undone ? 'undone' : why ? 'units' : '';
      const text = reason === 'loss' ? r.messages[0].text : reason === 'error' || reason === 'timeout' ? (k.kind === 'absent' ? Bridge.noAnswer(k.why) : localMessage(r.error)) || tr('t.could-not-add-them-up.106be2', 'Could not add them up', '合計を計算できませんでした') : reason === 'undone' ? undone : why;
      const j = { r, sum, unc, why, key, reason, text, state: reason === 'units' ? 'refused' : 'allowed' };
      if (selJudged.key === key) selJudged.state = j.state; // await-ok: only while the judgement asked is that of these lines' versions (key)
      return j;
    })();
    if (!part) { selJudged.key = key; selJudged.done = done; selJudged.state = 'processing'; }
    return done;
  }
  // the reason the units of the lines cannot be added up, from the engine's answer of their sum, or ''
  function selUnitsWhy(list, r, told) {
    // a sum of different kinds of units stays a sum ("5 km + 3 kg"): said, not given as a total
    if (!came(r) || r.lossFail || whyNone(r, '')) return '';
    // ((2.6.0, SCREENS 12) the engine says itself that it added units that do not match (r.mismatch), which was not looked at; and with an approximate line among them (2²⁰⁰ with 15 digits) it does not say it, and writes
    // the + inside brackets, where the text below does not look: then the dimensions of the lines, where each was told when it was worked out (a number has none)
    const dims = new Set(list.map((h) => (told.has(h) ? told.get(h) : h.units && h.units.dim ? h.units.dim : QalcCore.value.APPROX_DEC.test(lastForm(String((h.tool ? h.input : h.result) || '')).replace(/[\s\u202f]/g, '')) ? '' : null))); // reply-ok: the lines shown
    dims.delete(null);
    if (r.mismatch || dims.size > 1) return tr('t.the-units-do-not-match-so.22c9c7', 'The units do not match, so they cannot be added up', '単位がそろっていないので、合計できません');
    const exact = String(r.result).split(' ≈ ')[0]; // reply-ok: the sum as it is written (5 km + 3 kg)
    // ((fix/input-hist-220, N-4, D-072) not when the engine says the sum is one quantity (r.units: 3 h and 20 min are "3 h + 20 min", 7 d + 3 h),
    // and not when no line selected has a unit (2 + i, 1 + sin(1), 3x + 1 are sums as they are written): until then all of these were
    // refused as units that do not match. A line knows its unit since 2.0.0 (h.prec is there, h.units when it has one); with an older line,
    // or one read from a file, it is as before
    // ((fix/ih-5-6, IH-6: QCalc実装2's review of fix/input-hist-220) an angle is a unit too, although the engine gives it no "units" (an angle has
    // no SI dimension): a line of an angle (30°, 0.52 rad, 50 gon) makes the check look, and ° ′ ″ are seen as units. Until then 30° and 5
    // gave "Sum = 30° + 5" (also before N-4: ° is not a letter)
    const known = list.every((h) => 'prec' in h), anyUnit = list.some((h) => !!h.units || ANGLE.test(String(h.result || ''))); // reply-ok: the lines shown
    if (!r.units && (!known || anyUnit) && /[A-Za-z¥$€£₩₹°′″]/.test(exact) && /\s[+−]\s/.test(exact.replace(/\([^()]*\)/g, ''))) {
      return tr('t.the-units-do-not-match-so.22c9c7', 'The units do not match, so they cannot be added up', '単位がそろっていないので、合計できません');
    }
    return '';
  }
  // (1.17.0, items 4 and 7) the value of an answer as a number for the statistics and a graph: { v (as the engine writes it), unit }
  // or null. A fraction as a decimal (as tableAnswer); money and a unit apart ("¥1,782": 1782 and ¥); not a matrix, a text, a
  // comparison, an answer shortened or of another base.
  // ((2.2.1, stage 1, K2) the value of a line as a decimal (a fraction of its answer worked out again): one request for answerNumber and
  // tableAnswer, with a request that changes nothing, and not a value that would define something (CN-1: the value of a line read from a
  // file may be any text). The engine's reply, or null
  // ((2.2.1 stage 4, K1) digits: at least this many significant digits, whatever the precision set (the value of a line, not as shown)
  async function lineDecimal(h, digits) {
    const src = insertText(h, h), o = Object.assign(lineOpts(h), { fraction: 'decimal', approx: 'approx' });
    if (digits) { o.precision = Math.max(Number(o.precision) || 0, digits); o.max_decimals = -1; o.mixed_units = false; } // num-ok: count (a number of digits; (2.2.1, M4-6) a value: every decimal place; (M7-6) 1 h + 15 min as one number, 1.25 h)
    return src && QalcCore.engine.isAutoSafe(src) ? Bridge.ask('calc', { expr: src, opts: o, timeout: 2000 }) : null;
  }
  // ((2.2.1 stage 4, K1: ChatGPT's first rule, I2) the digits of the value of a line given to the statistics and a graph: as many as
  // the value has when it is a decimal, else its exact form worked out with 20 significant digits or the precision set when it is more
  const VALUE_DIGITS = 20;
  async function answerNumber(h) {
    if (!h || typeof h.result !== 'string' || h.cmp || h.cut || Number(h.base) !== 10) return null; // num-ok: count
    const last = (s) => String(s).split(/ [=≈] /).pop().replace(/[\u202f\u2009]/g, '').replace(/−/g, '-').trim();
    // ((2.2.1 stage 4, K1: ChatGPT's first rule, I2) a line of the history with the exact form the engine gave: that value (insertText,
    // as #n takes it), not the answer shown, which the precision and the display round (1/7 was 0.142857142857 with 12 digits and 0.1429
    // with 4; a tool's 1649 shown 1600 was 1600). A decimal as it is (every digit, no engine); another exact form (1/7, √2, 12 kg)
    // worked out to VALUE_DIGITS. A line without one (from an older version or a file) as before: the answer shown, a fraction of it
    // worked out again. A line whose value is none (shortened, a text) gives none
    const own = h.n !== undefined && typeof h.input === 'string' && !!h.input;
    let t = own ? last(String(insertText(h) || '').replace(/^\((.*)\)$/, '$1')) : last(h.result);
    if (own && !t) return null;
    // ((2.2.0, fix/review7-stats-input, A11: ChatGPT's review of 12-21) a number with a positive exponent (1.50E+8) or written with × 10
    // (1.0 × 10⁵, 1.5 × 10^−3: sheetNumber, as "Copy as a table") is a number; 0x10, 0b101, 0o77 (another base, also read from a file) are
    // not the number 0 with the unit x10. Until then those were left out of the statistics and graphs, and 0x10 was 0
    if (/^-?0[xbo][\dA-Fa-f]/.test(t)) return null;
    const NUM = /^([¥$€£₩₹]?)\s*(-?\d+(?:\.\d+)?(?:E[+-]?\d+)?)\s*([A-Za-zµ°Ω′″'"][\w°µΩ²³/·⋅^′″'"]*)?$/;
    let m = NUM.exec(sheetNumber(t));
    if (!m && (own || (/\d\s*\/\s*\d/.test(t) && !/^\[/.test(t)))) {
      const r = await lineDecimal(h, own ? VALUE_DIGITS : 0);
      const k = kindOf(r);
      if (k.kind !== 'value') return null; // (no number, and no answer: the line is left out, and the number left out is said)
      m = NUM.exec(sheetNumber(k.last));
    }
    return m ? { v: m[2], unit: m[1] || m[3] || '' } : null;
  }

  // the same for a value of the calculation notes (a cell of a table: what is typed, or the expression of its formula)
  // ((2.2.1, the reviewer's CN-1 of 12-21) a cell that defines or changes something (k := 5, 2 + save(9, "k")) is not a number, and it is
  // not worked out: its column seen in the statistics or drawn defined k (asked with preview false). The same check as the graphs (QalcCore.engine.isAutoSafe)
  async function valueNumber(expr, more) {
    if (!QalcCore.engine.isAutoSafe(String(expr))) return null;
    const r = await Bridge.ask('calc', { expr: String(expr), opts: engineOpts.value(Object.assign({ approx: 'approx', fraction: 'decimal', grouping: false, base: 10 }, more)), timeout: 2000 });
    if (!came(r) || (more && r.notThat)) return null; // (sameUnit: not 1 J as a temperature, E = kT)
    return answerNumber({ result: String(r.result), base: 10 });
  }
  // ((2.3.2, M7-6) the values in the unit of the first one: true when every one could be written in it (vals changed), else false (as they were)
  async function sameUnit(vals) {
    const to = vals[0].unit, got = [];
    if (vals.some((q) => !q.unit || /[¥$€£₩₹]/.test(q.unit))) return false; // (a number without a unit, money: not converted)
    for (const q of vals) {
      if (q.unit === to) { got.push(q.v); continue; }
      const x = await valueNumber('(' + q.v + ' ' + q.unit + ') to ' + to, { mixed_units: false, precision: VALUE_DIGITS });
      if (!x || x.unit !== to) return false;
      got.push(x.v);
    }
    vals.forEach((q, i) => { q.v = got[i]; q.unit = to; });
    return true;
  }
  // the numbers of some items (the lines selected, the cells of a column): { vals: [{ x: item, v }], unit, note } (or { msg } when
  // there are none, or their units differ)
  async function numbersOf(items, get) {
    const vals = [], units = new Set();
    let skipped = 0;
    for (const it of items) { const x = await get(it); if (x) { vals.push({ x: it, v: x.v, unit: x.unit }); units.add(x.unit); } else skipped++; }
    if (!vals.length) return { msg: tr('t.none-of-the-answers-selected.9ae373', 'None of the answers selected is a number', '選んだ答えに数がありません') };
    // ((2.3.2, M7-6) 5 km, 300 m and 2 mi are one kind of quantity: all in the unit of the first (5, 0.3 and 3.218688 km), as the bar adds them
    // up; until then "the units do not match". Units that cannot be converted (5 km and 3 kg) as before
    if (units.size > 1 && await sameUnit(vals)) { units.clear(); units.add(vals[0].unit); }
    if (units.size > 1) return { msg: tr('t.the-units-of-the-answers-do.cb2b26', 'The units of the answers do not match', '答えの単位がそろっていません') };
    const unit = Array.from(units)[0] || '';
    const notes = [];
    if (skipped) notes.push(trf('t.answers-that-are-not-numbers.673317', '{0} answers that are not numbers were left out', '数ではない答え {0} 個は除きました', skipped));
    if (unit) notes.push(trf('t.without-the-unit.f99521', 'Without the unit ({0})', '単位（{0}）は外しました', unit));
    return { vals, unit, note: notes.join('. ') };
  }
  // the sum of the lines into the field, as a formula of them (the button of the bar and ⋯)
  async function putSum(list) {
    // ((A10) the same lines still selected (not after the lines were chosen again; their versions: selJudge)
    // (2.6.0: or a part of them, when the lines cannot be added up together)
    const part = history.filter((h) => histSel && histSel.has(h)).length !== list.length;
    const sameLines = () => { const now = history.filter((h) => histSel && histSel.has(h)); return list.every((h) => now.includes(h)) && (now.length === list.length || part); };
    // ((feature/hist-table-k, K-A, D-068 ②: the owner's choice of 12-20) the sum as a formula of the lines, as SUM of a spreadsheet: "#3 + #4 +
    // #5" in the field (in parentheses at the caret when the field has something). When one of the lines is edited, the line made from it is
    // one of the lines below that use it (#n), worked out again with them. A line of a tool (its answer a text) is left out, and said
    const noValue = (h) => h.tool && !insertText(h), use = list.filter((h) => !noValue(h) && h.n), left = list.filter(noValue); // ((2.6.0) a line of a tool whose number #n takes (2.5.0, T-3) is added up, as the bar does)
    // ((fix/qrf-52-78, HV-6: QCalc実装2's review of the history table, 12-20) nothing put in when the bar cannot add them up: a result that
    // cannot be used (too long, or text), or kinds that do not match (money and numbers, matrices). Until then 2050 JPY and 1 gave the line
    // "= ¥2050 + 1" with no word, which the bar refuses (H4)
    const refuse = use.some((h) => !insertText(h)) ? tr('t.a-result-that-cannot-be-used.2e2db5', 'A result that cannot be used in a calculation is selected (too long, or text)', '計算に使えない結果（長すぎる・文字）が選ばれています')
      : new Set(use.map(selKindOf)).size > 1 ? tr('t.the-units-or-kinds-money.452ef8', 'The units or kinds (money, matrices) do not match, so they cannot be added up', '単位や種類（お金・行列）がそろっていないので、合計できません') : '';
    if (refuse) { toast(refuse, 3200); return; } // (the lines stay selected, to be chosen again)
    // ((2.2.0, fix/review7-stats-input, A10) the bar's judgement of these lines waited for (one request, selJudge), its reason said when
    // the units cannot be added up; nothing put in when the lines were chosen again meanwhile
    // ((2.2.1 stage 4, §5) the same lines edited meanwhile (other versions): judged again for what they are now (until then nothing was
    // put in, with no word); refused when the judgement refuses (the units)
    if (!sameLines()) return;
    let j = use.length ? await selJudge(use) : null;
    for (let n = 0; n < 3 && j && sameLines() && j.key !== selKey(use); n++) j = await selJudge(use);
    if (!sameLines() || (j && j.key !== selKey(use))) return;
    if (j && j.state === 'refused') { toast(j.text, 3200); return; }
    closeHistSelect();
    if (left.length) toast(trf('t.lines-of-tools-were-left-out.13c15f', 'Lines of tools were left out (their answers are text): {0}', '道具の行は除きました（答えが文字のため）：{0}', left.map((h) => '#' + h.n).join(', ')), 3200);
    if (!use.length) return;
    const text = use.map((h) => '#' + h.n).join(' + ');
    const f = /** @type {HTMLTextAreaElement} */ (document.getElementById('expr')), v = f.value, a = f.selectionStart === null ? v.length : f.selectionStart, b = f.selectionEnd === null ? v.length : f.selectionEnd;
    const put = v.trim() ? '(' + text + ')' : text;
    f.value = v.trim() ? v.slice(0, a) + put + v.slice(b) : put; // await-ok: checked by sameLines() and the judgement's key after the wait (A10)
    f.dispatchEvent(new Event('input', { bubbles: true }));
    focusExpr();
    const at = v.trim() ? a + put.length : put.length;
    f.setSelectionRange(at, at);
    reviewMoment('select');
  }
  async function selMore() {
    const list = history.filter((h) => histSel && histSel.has(h));
    if (!list.length) { toast(tr('t.nothing-is-selected.44b455', 'Nothing is selected', '何も選ばれていません'), 1500); return; }
    const k = await sheet(trf('t.selected.e5084b', '{0} selected', '{0} 行を選択', list.length), [
      ['stats', tr('t.see-them-in-the-statistics.edac42', 'See them in the statistics (the answers as data)', '統計で見る（答えをデータに）')],
      ['graph', tr('t.draw-them-in-a-graph-the.a98432', 'Draw them in a graph (the number of each line and its answer)', 'グラフに描く（行の番号と答え）')],
      ['notes', tr('t.send-them-to-the-calculation.a367d1', 'Send them to the calculation notes', '計算メモに送る')],
      ['formula', tr('t.put-the-sum-into-the-field.881aa2', 'Put the sum into the field as a formula (#3 + #4 + …): it follows the lines when they are edited', '合計を式で入力欄に入れる（#3 + #4 + …。行を直すと計算し直せます）')],
      ['size', tr('t.text-size.3cc6e1', 'Text size', '文字の大きさ')]]);
    if (!k) return;
    if (k === 'size') { lineSizeSheet(list); return; }
    if (k === 'formula') { await putSum(list); return; }
    if (k === 'notes') {
      // each line as a line of the memo: its expression, or its answer when the expression uses other lines (ans, #12), which
      // the memo does not have
      const inner = (t) => { let d = 0; for (const c of t) { if (c === '(') d++; else if (c === ')' && --d < 0) return false; } return d === 0; };
      const bare = (t) => (/^\(.*\)$/.test(t) && inner(t.slice(1, -1)) ? t.slice(1, -1) : t); // ("(6 kg)", as it is inserted: 6 kg)
      // ((2.2.0, ChatGPT's 2nd review, QRF-73) a line that uses another (ans, #n, also #? of a line gone) gives its answer, found as the history finds them:
      // "#?+1" went to the notes as it was; the lines that cannot go are said
      // (#n, #?, ans … ans5 outside quotes: the syntax of lineRefs and ansUses (0120, 0150), checked here)
      const usesLine = (e) => QalcCore.lex.ansIn(String(e || '')).length > 0 || QalcCore.lex.refsIn(String(e || '')).length > 0; // ((R2) also ans²)
      const lines = list.slice(0, NOTE_MAX).map((h) => (usesLine(h.expr) || !h.expr ? toDisplay(bare(insertText(h) || '')) : toDisplay(h.expr))).filter((l) => l.trim());
      if (lines.length < list.length) toast(tr('t.the-part-that-did-not-fit.186a50', 'The part that did not fit was left out', '入りきらない分は除きました'), 2600);
      if (!lines.length) return;
      closeHistSelect();
      const p = openNotesTool();
      if (p.importLines) await p.importLines({ lines, csv: '', rows: null, title: tr('t.from-the-history.7efb7f', 'From the history', '履歴から'), name: '' });
      reviewMoment('select');
      return;
    }
    const got = await numbersOf(list, answerNumber);
    if (got.msg) { toast(got.msg, 2600); return; }
    if (k === 'graph' && got.vals.length < 2) { toast(tr('t.select-two-lines-or-more-to.7195ae', 'Select two lines or more to draw them', 'グラフを描くには、2 行以上を選んでください'), 2400); return; }
    closeHistSelect();
    await numbersTo(k, got, (x) => x.n);
    reviewMoment('select');
  }
  // the numbers to the statistics (one column) or to a graph (points: the number of the line or of the row, and the value)
  async function numbersTo(k, got, xOf) {
    if (k === 'stats') statsWith({ cols: 1, rows: got.vals.slice(0, STAT_MAX).map((q) => [q.v]), mode: 'data', chart: 'hist' });
    else await plotMatrixRows(got.vals.map((q) => [String(xOf(q.x)), q.v]));
    if (got.note) toast(got.note, 3200);
  }
  function copySelected() {
    const list = history.filter((h) => histSel && histSel.has(h));
    if (!list.length) { toast(tr('t.nothing-is-selected.44b455', 'Nothing is selected', '何も選ばれていません'), 1500); return; }
    copyText(list.map((h) => toDisplay(h.expr) + ' ' + copyDisplayResult(h)).join('\n'));
    reviewMoment('select'); // ((1.17.0, item 2) a moment that worked: the review)
  }
  // the answer of a line as a cell of a spreadsheet: the decimal value when there is one (1/5523 ≈ 0.000181… → 0.000181…, as
  // a spreadsheet would read 1/5523 as a date), without the groups of digits, with the decimal sign of the number format.
  // (1.16.0, the review of 11-24 (4)) H3: a fraction (1234 + 1/2, the answer of 1234.5 typed) worked out as a decimal by the
  // engine; H1: the minus sign "-" (Excel and Google Sheets read −5 with U+2212 as text) and 1.2E+20 for 1.2 × 10^20
  // ((2.2.1 stage 4, §4) the powers of ten and the signs as the core writes them, one way for the table copy, the CSV and the statistics;
  // QRF-72 kept: a power of ten only as 10^3 or 10³, "1.5 × 100 m" is a product)
  const sheetNumber = (t) => QalcCore.numbers.writtenPowers(t);
  async function tableAnswer(h) {
    const t = h.cut ? shownText(h) : String(h.result || '');
    let last = t.split(/ [=≈] /).pop().replace(/(\d)[\u202f\u2009](?=\d)/g, '$1');
    // ((fix/input-hist-220, N-6) the answer of an equation that is not one "name = value" (x = 2 or x = −2, 1 < x < 3) is the cell as it is
    // shown: until then its last part alone, "-2"
    const whole = !!h.cmp && !h.cut && !/^[\p{L}_][\p{L}\p{N}_]* = [^=<>≤≥≠]+$/u.test(t) && / [=≈] /.test(t);
    if (whole) last = t.replace(/(\d)[\u202f\u2009](?=\d)/g, '$1');
    if (!whole && !h.cut && /\d\s*\/\s*\d/.test(last) && !/^\s*\[/.test(last)) {
      const r = await lineDecimal(h);
      if (came(r)) last = lastForm(String(r.result)).replace(/(\d)[\u202f\u2009](?=\d)/g, '$1'); // reply-ok: a cell, its groups taken out
    }
    return sheetNumber(displayText(last).replace(/(\d)[\u202f\u2009](?=\d)/g, '$1').replace(/[\t\n]+/g, ' '));
  }
  // the expression as a cell: not read as a formula by the spreadsheet (a minus sign first as −, "=" or "+" first with ').
  // (1.16.0, H2) only digits with / - : (1/2, 3-4, 12:30): with the signs of the screen, ÷ and −, and ∶ for the colon, so that
  // the spreadsheet reads text, not the date 2 January or the time 12:30 (LibreOffice: 1/2 a date, 12:30 a time, 1 ÷ 2 text)
  const tableExpr = (h) => {
    let t = (h.tool ? String(h.tin || '') : toDisplay(String(h.expr || ''))).replace(/[\t\n]+/g, ' '); // ((QRF-76) a tool's line: its input)
    if (/^[\d\s.,:\/÷−-]+$/.test(t) && !/^[−-]?\d+(?:[.,]\d+)?$/.test(t.trim())) t = t.replace(/\s*\/\s*/g, ' ÷ ').replace(/(\S)\s*[−-]\s*/g, '$1 − ').replace(/\s*:\s*/g, '∶');
    // ((2.2.0, fix/review7-stats-input, A7: ChatGPT's review of 12-21, the owner's decision) a number alone in parentheses, (2), as ((2)):
    // pasted back (pastedExpr, ungroupPasted) (2) is −2 as in an accounting table, which stays so for a table from elsewhere. Until then
    // (2) and (3) copied as a table and made lines of the history again were −2 and −3
    if (!h.tool && /^\(\s*[¥$€£₩]?\s*\d[\d.,\s]*\)$/.test(t.trim())) t = '(' + t.trim() + ')';
    return /^-/.test(t) ? '−' + t.slice(1) : /^[=+@]/.test(t) ? "'" + t : t;
  };
  async function copySelectedTable() {
    const list = history.filter((h) => histSel && histSel.has(h));
    if (!list.length) { toast(tr('t.nothing-is-selected.44b455', 'Nothing is selected', '何も選ばれていません'), 1500); return; }
    // (1.16.0, feature/hist-ux, U2) the expressions and the answers, or the answers only (one column of numbers to paste); the
    // choice made last comes first
    const last = store.get('qalc.tablecopy', 'both');
    const ch = [['both', tr('t.expression-and-answer-2.5d528f', 'Expression and answer (2 columns)', '式と答え（2 列）')], ['ans', tr('t.answers-only-1-column.482216', 'Answers only (1 column)', '答えだけ（1 列）')]];
    const how = await sheet(trf('t.copy-lines-as-a-table.4cbf1b', 'Copy {0} lines as a table', '{0} 行を表でコピー', list.length), last === 'ans' ? ch.reverse() : ch);
    if (!how) return;
    store.persist('qalc.tablecopy', how);
    if (how === 'ans') {
      const col = [];
      for (const h of list) col.push(await tableAnswer(h));
      copyText(col.join('\n'));
      toast(trf('t.answers-copied-as-a-column.7f51d4', '{0} answers copied as a column: paste them into a spreadsheet', '{0} 個の答えを 1 列でコピーしました（表計算ソフトに貼り付けられます）', list.length), 2500);
      reviewMoment('select');
      return;
    }
    const rows = [];
    for (const h of list) rows.push(tableExpr(h) + '\t' + await tableAnswer(h));
    copyText(rows.join('\n'));
    toast(trf('t.lines-copied-as-a-table.f5fda6', '{0} lines copied as a table: paste them into a spreadsheet', '{0} 行を表としてコピーしました（表計算ソフトに貼り付けられます）', list.length), 2500);
    reviewMoment('select');
  }

