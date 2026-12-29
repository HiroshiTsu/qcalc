  // ------------------------------------------------------------ history
  // Long results: a result is shown and kept in full, in the preview as in the history (the engine
  // sends up to MAX_RESULT bytes of UTF-8: a complex number with 200000-digit parts, or 200000
  // digits with digit grouping). A longer result (100000! has 456,574 digits) is shown as its
  // beginning, "…" and its last TAIL_RESULT bytes. The newest results are kept in full until the
  // history adds up to HISTORY_BUDGET characters; older long results keep only their first
  // SHORT_RESULT characters and "…", so that the saved history stays small. A result can be
  // inserted into an expression up to MAX_INPUT characters.
  const MAX_RESULT = Bridge.MAX_RESULT, TAIL_RESULT = 20000, HISTORY_BUDGET = 1000000, SHORT_RESULT = 2000, MAX_INPUT = 20000;
  function fitHistory() {
    let used = 0;
    const changed = new Set();
    for (let i = history.length - 1; i >= 0; i--) {
      const h = history[i];
      if (!h || typeof h !== 'object') continue;
      if (used >= HISTORY_BUDGET) {
        if (typeof h.result === 'string' && h.result.length > SHORT_RESULT + 1) { h.result = h.result.slice(0, SHORT_RESULT) + '…'; h.cut = true; delete h.tail; changed.add(h); }
        if (typeof h.input === 'string' && h.input.length > SHORT_RESULT) { delete h.input; h.big = true; changed.add(h); }
      }
      used += String(h.result || '').length + String(h.tail || '').length + String(h.input || '').length + String(h.expr || '').length;
    }
    return changed; // the older long results shortened (what is shown of them is out of date)
  }
  let history = store.get('qalc.history', []);
  // ((R2, 2.2.0, refactor-design.md version 7 §5.2 row 4: HistoryStore) the one writer of the list of lines: every change of the list (a
  // line added, taken out, put back, the list replaced, the 300 kept) goes through these, and the ratchet counts the writes elsewhere (0).
  // The lines themselves are still changed in place where they are edited (★, the memo, the size): R3 moves those here too
  const histStore = Object.freeze({
    /** the list in place of the one there, as it is given */
    set(list) { history = list; },
    /** the list in place of the one there, with the 300 newest kept (and those with ★): trimHistory */
    keep(list) { history = trimHistory(list); },
    /** lines at the end (the list not trimmed: keep(history) after, where it was so) */
    add(...rows) { history.push(...rows); },
    /** the line at i taken out */
    removeAt(i) { history.splice(i, 1); },
    /** a line put at i (at the end when the list is shorter) */
    insertAt(i, row) { history.splice(Math.min(i, history.length), 0, row); },
    /** ((NG-735) the line h, whose answer the engine keeps now, is ans */
    asAns(h) { h.ansAt = ansNos.slice(); setAnsNos([h.n].concat(ansNos)); },
    /** ((2.2.0, QRF-69, QRF-70) whether count new lines have room and numbers (hasHistoryRoom, 0150: said when not) */
    room(count, replacing, last) { return hasHistoryRoom(count, replacing, last); }
  });
  if (!Array.isArray(history)) histStore.set([]);
  // ((2.0.0, 0-A-1, the review of 12-06) the lines checked at the start, so that a line broken while it was saved never stops the start:
  // a line that is not an object, or whose expression or answer is not a text (nor a number, made a text), is left out; the other
  // parts that should be texts and are not are taken away). histLineCheck(h): 0 (left out), 1 (kept as it is) or 2 (kept, set right)
  // ((R1, 2.2.0) moved as it was to the core: core/src/history.ts checkRow, with the type of a line, HistoryRow)
  // ((2.2.0, ChatGPT's 2nd review, QRF-61) and the parts of a line that would stop its drawing: a note that is not { type, text }, a text size that is not a
  // number, an ans … ans5 that is not a list of numbers of lines (made 0: "that line is no longer in the history", in its place). Until then
  // a line restored with msgs [null] stopped the drawing of the history
  function histLineCheck(h) {
    const status = QalcCore.history.checkRow(h);
    if (!status) return 0;
    let fixed = false;
    if ('msgs' in h) {
      const a = Array.isArray(h.msgs) ? h.msgs.filter((m) => m && typeof m.type === 'string' && typeof m.text === 'string') : [];
      if (!Array.isArray(h.msgs) || a.length !== h.msgs.length) { h.msgs = a; fixed = true; }
    }
    if ('fs' in h && (!Number.isFinite(h.fs) || h.fs <= 0)) { delete h.fs; fixed = true; }
    if ('ansAt' in h && (!Array.isArray(h.ansAt) || h.ansAt.length > 5 || !h.ansAt.every(validAnsNo))) {
      const a = Array.isArray(h.ansAt) ? h.ansAt : [];
      h.ansAt = Array.from({ length: 5 }, (_, i) => validAnsNo(a[i]) ? a[i] : 0);
      fixed = true;
    }
    return fixed ? 2 : status;
  }
  function validAnsNo(n) { return Number.isSafeInteger(n) && Math.abs(n) <= QalcCore.history.MAX_LINE_NO; }
  {
    const n0 = history.length;
    let fixed = false;
    histStore.set(history.filter((h) => { const c = histLineCheck(h); if (c === 2) fixed = true; return c > 0; }));
    // ((2.2.0, QRF-39) a number on two lines: the later ones get new numbers (numberLines below)
    if (QalcCore.history.uniqueNumbers(history)) fixed = true;
    if (fixed || history.length !== n0) { try { console.warn('history: ' + (n0 - history.length) + ' broken line(s) left out'); } catch (e) { } store.persist('qalc.history', history); }
  }
  fitHistory();
  // (1.16.0, feature/hist-excel, the owner's request of 11-24 05:50) Every line has a number of its own, h.n, shown beside it
  // and written "#12" in an expression for its answer (expandHistRefs). A number is never given twice: when old lines go
  // (deleted, or past 300 lines), the others keep theirs (qalc.histno: the last number given). Lines of earlier versions
  // get theirs in order at the first start.
  // ((2.2.0, QRF-39) the numbers of the lines are whole numbers up to MAX_LINE_NO (checkRow); a last number given above it is not one
  // (a broken storage or file: the lines' own numbers count); at MAX_LINE_NO stop allocating until a clear. Until then 2^53 was given
  // again to every new line, and #2^53 had no line)
  // ((2.2.0, ChatGPT's 2nd review, QRF-61) only a number or a text is read as the last number given: {"toString": 0} stopped the start (TypeError)
  const histNoOf = (v) => { const x = typeof v === 'number' || typeof v === 'string' ? Number(v) : NaN; return Number.isSafeInteger(x) && x > 0 && x <= QalcCore.history.MAX_LINE_NO ? x : 0; }; // num-ok: count
  let histNo = Math.max(histNoOf(store.get('qalc.histno', 0)), ...history.map((h) => (h && h.n) || 0));
  // ((2.2.0, ChatGPT's 2nd review, QRF-70) no number past MAX_LINE_NO: a line without one waits (hasHistoryRoom says why), a number is never given again
  function numberLines() {
    let changed = false;
    for (const h of history) if (h && typeof h === 'object' && !h.n && histNo < QalcCore.history.MAX_LINE_NO) { h.n = QalcCore.history.nextNumber(histNo, history); if (h.n > histNo) histNo = h.n; changed = true; }
    if (changed) store.persist('qalc.histno', histNo);
    return changed;
  }
  if (numberLines()) store.persist('qalc.history', history);
  // ((2.1.0, fix/ans-tool-lines, B-10 A02) ans, ans2 … ans5 are the lines whose answers the engine kept as its ans when = was pressed.
  // ansNos: their numbers (h.n), ans first, as the engine has them now (kept with the history; a number 0 or below: a line no longer
  // in the history, −n for line n cleared, which Undo of the clear brings back); h.ansAt: the same when = made line h. A line of a tool
  // of IT (its answer is text) and a result of a tool or of the steps kept in the history (keepResult, keepSteps: h.noans) are kept
  // without the engine and are none of them. Until then ans2 of a line was the line two above it whatever it was: 7, 20, a line of a
  // tool, then ans2 + 1 was 8 after = (the engine's ans2: 7) and (20) + 1 when it was worked out again, and the lines that went on from
  // 7 were not found when 7 was edited.
  // ((2.3.0, NG-904) isans: the line of = of the screen "Convert", kept as a result of a tool and given to the engine as its ans: keepAsAns)
  const ansSkip = (h) => !!(h && ((h.tool !== undefined && typeof h.input !== 'string') || (h.noans && !h.isans))); // ((NG-735) ¬0 ∨ 0 typed and = pressed is 1, and ans
  let ansNos = (() => {
    const a = store.get('qalc.ansnos', null);
    if (Array.isArray(a) && a.length <= 5 && a.every((n) => Number.isInteger(n) && n <= histNo)) return history.length ? a.slice() : [];
    // (a history of a version before 2.1.0, or a saved list that cannot be used: the newest lines the engine kept)
    const b = [];
    for (let k = history.length - 1; k >= 0 && b.length < 5; k--) if (!ansSkip(history[k]) && history[k].n) b.push(history[k].n);
    return b;
  })();
  function setAnsNos(a) {
    ansNos = a.filter((n) => Number.isInteger(n)).slice(0, 5);
    store.persist('qalc.ansnos', ansNos);
  }
  // the line that is ans (d = 1), ans2 … of line h, which is at index i of the history (history.length: a line not in it yet):
  // { k } its index, { gone: n } a line no longer in the history (n: its number, or '?'), or null (none: no line above it)
  function ansOf(h, i, d) {
    const top = Math.min(i, history.length);
    if (h && Array.isArray(h.ansAt)) {
      const no = h.ansAt[d - 1];
      if (no === undefined || no === null) return null;
      if (no > 0) for (let k = top - 1; k >= 0; k--) if (history[k] && history[k].n === no) return { k };
      return { gone: no > 0 ? no : '?' };
    }
    // (a line made before 2.1.0, or read from a file: the d-th line above it that the engine kept)
    let k = top, c = 0;
    while (c < d) { k--; if (k < 0) return null; if (!ansSkip(history[k])) c++; }
    return { k };
  }
  // ((2.1.0, fix/tool-lines-csv) the engine's ans set to the history's line that is ans now (ansNowIndex; fresh: the history new, its
  // newest lines the engine's ans, ans2 …), or taken away when there is none or its answer cannot be given (ANS_NONE, as at the start: H04)
  async function ansFollowHistory(fresh) {
    await Bridge.eqDone(); // ((NG-736)
    if (fresh) {
      const b = [];
      for (let k = history.length - 1; k >= 0 && b.length < 5; k--) if (!ansSkip(history[k]) && history[k].n) b.push(history[k].n);
      setAnsNos(b);
    }
    await ansOfNow();
  }
  // (the line that is ans now, given to the engine)
  async function ansOfNow() {
    setAnsFromPage(true);
    const k = ansNowIndex();
    const a = k >= 0 ? ansBack(history[k]) : null;
    if (a) await Bridge.send('set_ans', a);
    else if (k < 0 || !ansLater) await Bridge.send('set_ans', ANS_NONE);
  }
  // ((2.3.0, NG-904, the reviewer of 12-24) = of the screen "Convert": the line that keep makes (isans) is ans, as after = of the calculator (7, then 2 km to mi, then ans × 4
  // was 28). The engine keeps the line's value (its ans goes to ans2 …), and then has it as at a new start: with the digits of the line (ansBack). What uses ans meanwhile waits
  async function keepAsAns(expr, keep) { // await-ok(5): the calculations of = wait (holdAns): ans is nobody else's until done
    await Bridge.eqDone();
    let done = () => { };
    const first = QalcCore.lex.ansIn(expr).length ? await keep() : null; // (ans + 1 km to m: worked out with the ans before)
    Bridge.holdAns(new Promise((r) => { done = () => r(null); }));
    try {
      const h = first || await keep(), t = h ? insertText(h) : '';
      if (!h) return;
      const r = t ? await Bridge.newAns(t) : null;
      if (!Bridge.wasKept(r)) { delete h.isans; saveHistory(); return; }
      unkeptAns.add(r.id); // (its event "ans": the page gives the line's value itself)
      setAnsNos([h.n].concat(ansNos));
      await ansOfNow();
    } finally { done(); }
  }
  function ansAgain(r) {
    if (!Bridge.wasKept(r)) return; // (the engine kept no new ans)
    unkeptAns.add(r.id);
    if (unkeptAns.size > 20) unkeptAns.delete(unkeptAns.values().next().value);
    // ((2.1.0, fix/cas-wrong, B-10 H08) the engine takes back what it kept (unstore: ans … ans5 as before this =, one = that records
    // no line keeps nothing). An engine that cannot (started again since, or one before 2.1.0's unstore): as before, ans set from the
    // newest line (as after an edit of the newest line: the app's kept ans is not this one, and until the event "ans" of the set_ans the
    // page gives it at the next start)
    if (history.length) setAnsFromPage(true);
    // (the value held back that this answer made the page give up: held back again at once, so that a request that uses ans, sent
    // before the reply of unstore, gets it before; it is the newest line's ans either way)
    if (ansLaterGiven && ansLaterGiven.id === r.id && !ansLater) ansLater = ansLaterGiven.a;
    Bridge.send('unstore', {}).then((u) => {
      if (u && u.ok && u.unstored) return;
      // ((2.1.0, B-10 A02) the line that is ans (not a line of a tool after it); the engine moved ans to ans2 … before set_ans)
      const k = ansNowIndex();
      if (k < 0) return;
      setAnsNos([history[k].n].concat(ansNos.slice(0, 4)));
      const a = ansBack(history[k]);
      if (a) Bridge.send('set_ans', a);
    }).catch(() => { /* (the next = works out as before) */ });
  }
  // the index of the line that is the engine's ans now (as ansNos has it), or of the newest line it kept when that one is gone; −1
  function ansNowIndex() {
    const no = ansNos[0];
    if (no > 0) for (let k = history.length - 1; k >= 0; k--) if (history[k] && history[k].n === no) return k;
    for (let k = history.length - 1; k >= 0; k--) if (!ansSkip(history[k])) return k;
    return -1;
  }
  // the index of the line that is ans (d = 1), ans2 … of a new line, or −1
  function ansNowAt(d) {
    const no = d > 1 ? ansNos[d - 1] : 0, k = d === 1 ? ansNowIndex() : no > 0 ? history.findIndex((x) => x && x.n === no) : -1;
    if (k >= 0) return k;
    const a = ansOf(null, history.length, d);
    return a && a.k !== undefined ? a.k : -1;
  }
  // the page was used before this start (a history or settings were saved): the notes on what moved
  // in 1.12.0 are for those users only; a new user is marked as having seen them
  const usedBefore = history.length > 0 || store.get('qalc.settings', null) !== null;
  if (!usedBefore && !store.get('qalc.moved112', false)) store.persist('qalc.moved112', true);
  // (1.12.0) and the widget on the home screen shows the newest line (syncWidget)
  // ((1.18.0, found by the table of states × operations of 11-30) a line made or changed by "=" is stored at once (saveHistoryNow):
  // the number shown in the field (#n) is in the stored history from the moment it shows; other changes 0.3 s after the last one)
  // ((2.2.1, T2b, the owner's decision of 12-22) the names, ans and #n a line uses as the engine reads it (zqπ is zq × π and ansα ans × α
  // to it, one word to QalcCore.lex, which has not the engine's names): asked once when a line is kept, made or changed (not at each key),
  // kept with it (uses: false when the engine gave none) and read with the core's reading by the lines worked out again after an edit
  // (QalcCore.lex.lineUses). The lines of before this start, unchanged: the core's reading alone (they are not all asked at once). Asked
  // 1 s after the last save (askUsesSoon), not between the lines worked out again after an edit, and saved once when all are answered
  // (a save per answer, through the debounce, put off the save of the history until the last answer: test-histtablek220 TK03)
  const keptBefore = new WeakMap(history.filter((h) => h && typeof h === 'object').map((h) => [h, h.expr + '\u0000' + h.result]));
  const asking = { uses: false, got: false }; // (one asking at a time; got: an answer kept, to save)
  const toAsk = (skip) => history.find((h) => h && h.uses === undefined && !h.tool && typeof h.expr === 'string' && h.expr && typeof h.result === 'string' && keptBefore.get(h) !== h.expr + '\u0000' + h.result && !skip.has(h));
  async function askUses() {
    if (asking.uses) return;
    asking.uses = true;
    const skip = new Set(); // cache-ok: work (one asking: the lines with no answer, asked again at the next)
    try {
      for (let h = toAsk(skip); h; h = toAsk(skip)) {
        const expr = h.expr, got = await askUsesOf(expr, h);
        const stale = history.indexOf(h) < 0 || h.expr !== expr || h.uses !== undefined; // (changed meanwhile: asked again for what it is now)
        if (stale) continue;
        if (got === undefined) { skip.add(h); continue; }
        h.uses = got;
        asking.got = true;
      }
      if (asking.got) { asking.got = false; saveHistoryNow(); }
    } finally { asking.uses = false; }
  }
  const askUsesSoon = debounce(() => { askUses(); }, 1000);
  function saveHistoryNow() { keptStillNewest(); numberLines(); store.persist('qalc.history', trimHistory(history)); syncWidget(); askUsesSoon(); knowSure(history[history.length - 1]); }
  const saveHistory = debounce(saveHistoryNow, 300);
  // the history cut to 300 lines: the oldest lines go, but not those pinned with a star (1.12.0)
  function trimHistory(list) {
    const extra = list.length - 300;
    if (extra <= 0) return list;
    let drop = extra;
    return list.filter((h) => { if (drop > 0 && !(h && h.star)) { drop--; return false; } return true; }).slice(-300);
  }
  // the history's search words, the lines chosen to add up (a Set while choosing), the history over the whole screen (0405), the card of what is new
  let histQuery = '', histSel = null, histWide = false, newsCard = null; const selGen = QalcCore.async.latest('selection');
  // the memory of M+ M− MR MC, in the engine's form ('' when empty)
  let memory = store.get('qalc.memory', '');
  if (typeof memory !== 'string') memory = '';
  Bridge.byRate = (d) => memory.includes(d) || history.some((h) => (h.near || []).includes(d)); // (the digits of an amount by a rate, of a line or of the memory: tapped or recalled)

