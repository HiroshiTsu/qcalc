  // ---------------------------------------------------------- back/pause
  window.qalcBack = function () {
    if (!varPopEl.hidden) { closeVarPop(); return true; }
    if (QC.ui.back()) return true; // ((2.3.0, NG-851) a list that a part of the page has opened over it (onBack): the views of the 3D graph, which stayed open in the graph that was closed)
    if (EK.box && !wvCancel) { EK.box.blur(); return true; } // ((2.3.0) the keys of a box for a formula first, as the phone's keyboard)
    if ($('#sheet').classList.contains('open')) { closeSheet(null); return true; }
    if (wvCancel) { wvCancel(); return true; } // ((1.16.3, W3) the expression being edited in "View whole": only the editing stops)
    // ((2.4.0, K-4) a panel or the menu opened over the wide history is closed before it (below); back from it leaves the line being edited as it is)
    const over = $('#drawer').classList.contains('open') || panelStack.length > 0;
    if (!over && QC.wide.on) { if (!closeHistSelect()) QC.wide.close(); return true; }
    if (!over && endHistEdit(false)) return true; // (1.15.0: a line being edited: nothing changes. (2.4.0, Q-3) not with ☰ or a panel open over it: back closes that first, and what was typed stays)
    if (!over && closeHistSelect()) return true;
    if ($('#drawer').classList.contains('open')) { closeDrawer(); return true; }
    if (panelStack.length) { closePanel(); return true; }
    if (CF.id) { closeForm(); return true; }
    if (exprEl.inputMode === 'text') { toggleKeyboard(false); return true; }
    return false;
  };
  // ---- (1.18.0, the owner's request of 11-30 07:12) Reset everything (Settings → More settings, its last row): a sheet with what to
  // clear, all on at first: the history (its numbers start again at #1), the calculation notes, your variables and functions, the
  // settings (as at the first start, the language as the device's; with the digits of the tools, what the tools and the graph keep)
  // and the study records (the practice problems got wrong, your physics formulas, the level of Learn). Kept: the purchase of QCalc Pro
  // and the mark of those who used QCalc before Pro (both in Pro.java), the free trial of 3D, the marks of what was seen (what is new,
  // the tips). What is cleared is kept first (qalc.resetundo, with the definitions), the page starts again, and "Undo" shows for
  // about 10 s: it puts everything back and starts the page again.
  const RESET_PARTS = () => [
    ['history', tr('t.history-the-numbers-start.b4559b', 'History (the numbers start again at #1)', '履歴（番号も #1 から）')],
    ['notes', tr('t.calculation-notes.3f9344', 'Calculation notes', '計算メモ')],
    ['defs', tr('t.your-variables-and-functions.b7027d', 'Your variables and functions', '自分で決めた変数・関数')],
    ['settings', tr('t.settings-as-at-the-first.061fcc', 'Settings: as when first opened (in the language of the device), with what the tools and the graph keep', '設定：初めて開いたときの状態に（言語は端末に合わせる）。道具やグラフに残る入力も')],
    ['study', tr('t.study-records-the-practice.400a15', 'Study records: the practice problems, your own physics formulas', '勉強の記録：練習問題の記録・自分の物理の公式など')]
  ];
  const RESET_UNDO_MS = 10000;
  // ((2.2.1, stage 3, K8) the keys of a part: those registered with it (QalcCore.persist.PAGE_KEYS, part), and the keys here now that match a
  // pattern of it (qalc.digits.*, qalc.tool.*). Until then the lists were made by hand here and in backupPartOf, and a key added elsewhere
  // could be left out of both (qalc.rev, the solid of revolution's axis and k, was)
  function resetKeys(part) {
    const ls = [];
    try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.indexOf('qalc.') === 0) ls.push(k); } } catch (e) { }
    return store.saved.resetKeys(part, ls); // ((M4-5) 'defs': the sets named in the input field; the variables and functions are the engine's)
  }
  function resetSheet() {
    if (sheetResolve) closeSheet(null);
    if (kept) releaseKept('clear');
    const sh = $('#sheet'), boxes = {};
    sh.textContent = '';
    const rows = RESET_PARTS().map(([k, label]) => {
      const i = el('input', { type: 'checkbox', 'data-part': k });
      i.checked = true;
      boxes[k] = i;
      return el('label', { class: 'reset-row' }, i, el('span', { text: label }));
    });
    const go = el('button', { class: 'danger reset-go', text: tr('t.reset.44c57a', 'Reset', 'リセットする') });
    const upd = () => { go.disabled = !Object.values(boxes).some((b) => b.checked); };
    for (const b of Object.values(boxes)) b.addEventListener('change', upd);
    go.addEventListener('click', () => { const chosen = Object.keys(boxes).filter((k) => boxes[k].checked); closeSheet(null); if (chosen.length) resetAll(chosen); });
    sh.append(el('div', { class: 'stitle', text: tr('t.reset-everything-choose-what.518076', 'Reset everything: choose what to clear', 'すべてリセット：消すものを選びます') }), ...rows,
      el('div', { class: 'reset-note', text: tr('t.your-qcalc-pro-purchase-is.e52f8b', 'Your QCalc Pro purchase is not removed (nor is the free trial of 3D, nor what you have already seen). Undo is shown for a few seconds afterward.', 'QCalc Pro の購入は消えません（3D のお試しの記録や、見たお知らせの印も残ります）。リセットのあと少しの間「元に戻す」が出ます。') }),
      go, el('button', { text: tr('t.cancel.77dfd2', 'Cancel', 'キャンセル'), onclick: () => closeSheet(null) }));
    sheetResolve = () => { };
    $('#scrim').classList.add('show', 'over-panels');
    sh.classList.add('open');
    sh.inert = false;
  }
  // ((2.1.0, fix/backup-safety, B-10 H01) the copy for Undo (ru) written and read back, then the mark that the change begins: false, with
  // nothing changed and neither left, when one of them is not held (the storage full)
  function undoKept(ru) {
    return quietly(() => {
      store.persist(RESET_UNDO, ru);
      if (storeHeld(RESET_UNDO)) {
        store.persist(RESET_STEP, { at: ru.at, open: true });
        if (storeHeld(RESET_STEP)) return true;
      }
      store.del(RESET_STEP);
      store.del(RESET_UNDO);
      return false;
    });
  }
  // the change done: the 10 s of Undo begin now (the mark that cannot be written is taken away: not one left open, which would put
  // back at the next start what was done)
  function undoReady(ru) {
    store.persist(RESET_STEP, { at: ru.at, open: false, shown: clock.now(), failed: ru.failed || 0 });
    if (!storeHeld(RESET_STEP)) store.del(RESET_STEP);
  }
  const UNDO_FULL = () => tr('t.nothing-was-changed-there-is.5143a4', 'Nothing was changed: there is no room to keep a copy for Undo (QCalc’s storage is full). Delete some long lines from the history or the notes, then try again.',
    '何も変えていません：「元に戻す」のための控えを取る場所がありません（QCalc の保存場所がいっぱいです）。履歴や計算メモの長い行を消してから、もう一度試してください。');
  const ENGINE_WAIT = () => tr('t.nothing-was-changed-the.19a6de', 'Nothing was changed: the calculation engine is not ready. Try again in a moment', '何も変えていません：計算エンジンの準備ができていません。少し待ってから、もう一度試してください');
  // a key that could not be written while the data was changed: what was there is put back (the keys, then the variables and functions),
  // and said; the mark stays when not all could be put back (the next start tries again)
  async function undoAfterFailure(ru) {
    const keys = putBackKeys(ru), defs = ru.defs ? await putBackDefs(ru) : null;
    if (!keys.length && !defs) { store.del(RESET_STEP); store.del(RESET_UNDO); } else putBackLater(ru, keys, defs);
    messageSheet(keys.length || defs ? tr('t.the-data-could-not-be-saved.f2768d', 'The data could not be saved (QCalc’s storage is full). Part of your earlier data is not back yet. The rest will be restored the next time you open the app.', 'データを保存できませんでした（QCalc の保存場所がいっぱいです）。前のデータの一部は、まだ戻っていません。次にアプリを開いたときに、続きを戻します。')
      : tr('t.nothing-was-changed-the-data.59da10', 'Nothing was changed: the data could not be saved (QCalc’s storage is full). Your earlier data was restored.',
      '何も変えていません：データを保存できませんでした（QCalc の保存場所がいっぱいです）。前のデータに戻しました。'), true);
  }
  async function resetAll(chosen) { // await-ok(4): a reset the user confirmed; the store is held (storeFrozen) at its end, before the page starts again
    const keys = [];
    for (const part of chosen) keys.push(...resetKeys(part));
    const data = {};
    for (const k of keys) { const v = store.get(k, undefined); if (v !== undefined) data[k] = v; }
    if (chosen.indexOf('history') >= 0) { data['qalc.history'] = trimHistory(history); data['qalc.histno'] = histNo; }
    let defs = null;
    if (chosen.indexOf('defs') >= 0) {
      const d = await userDefs();
      // ((2.1.0, B-10 H01) the engine not ready: nothing done (until then the reset went on, and the variables stayed with no word))
      if (!d.ok) { messageSheet(ENGINE_WAIT()); return; }
      defs = { variables: d.variables.map((v) => ({ name: v.name, value: v.value, temporary: !!v.temporary })), functions: d.functions.map((f) => ({ name: f.name, sig: f.sig, expr: f.expr, temporary: !!f.temporary })) };
    }
    const ru = { at: clock.now(), keys, data, defs, parts: chosen };
    if (!undoKept(ru)) { messageSheet(UNDO_FULL(), true); return; }
    if (defs) {
      for (const v of defs.variables) await Bridge.send('delete_def', { kind: 'variable', name: v.name });
      for (const f of defs.functions) { await Bridge.send('delete_def', { kind: 'function', name: f.name }); tempFuncs.delete(f.name); }
      invalidateCatalogs();
    }
    const held = quietly(() => keys.reduce((ok, k) => { store.del(k); return storeHeld(k, true) && ok; }, true));
    if (!held) { await undoAfterFailure(ru); return; }
    undoReady(ru);
    if (chosen.indexOf('settings') >= 0) { try { if (window.QalcNative && window.QalcNative.setLangAuto) window.QalcNative.setLangAuto(); } catch (e) { } }
    // ((2.1.0, fix/ans-after-restore, B-10 H04) the history gone: the engine's ans of before with it, at the start (ANS_NONE)
    if (chosen.indexOf('history') >= 0) { histStore.set([]); histNo = 0; setAnsFromPage(true); }
    storeFrozen = true; // (a save waiting to be written, or the app paused, writes nothing old back)
    location.reload();
  }
  // (the user's variables and functions all deleted in the engine: before a reset, and before those of a data file or of Undo go in)
  async function deleteUserDefs(d) {
    for (const v of d.variables || []) await Bridge.send('delete_def', { kind: 'variable', name: v.name });
    for (const f of d.functions || []) { await Bridge.send('delete_def', { kind: 'function', name: f.name }); tempFuncs.delete(f.name); } // await-ok: after the engine's answer, in the order sent
    invalidateCatalogs();
  }
  // the variables and functions of before a reset or a data file made again (ru: the copy for Undo). What is not done: null when all is, else
  // { defs, put }, the definitions not back and the names of the data file not deleted yet
  // ((2.2.1, fix/undo-defs-221, RS-1) looked at whether they came back, as for a data file (defineEach), and those that did not made once more, up to
  // three times: until then the engine stopped or started again in the middle counted as done, the copy was deleted, and they were gone
  async function putBackDefs(ru) {
    let defs = { variables: ru.defs.variables || [], functions: (ru.defs.functions || []).map((f) => Object.assign({}, f, { sig: f.sig || f.name + '(x)' })) };
    let put = ru.kind === 'import' && ru.put !== null ? ru.put || 'all' : null, look = !!ru.tries;
    for (let i = 0; i < 100 && !engineReady; i++) await new Promise((r) => setTimeout(r, 100));
    if (!engineReady) return { defs, put };
    for (let k = 0; k < 3; k++) {
      if (k) await new Promise((r) => setTimeout(r, 400 * k));
      // ((1.21.0) after a data file was read in: its variables and functions go first, then those of before come back. (UD-a) looked at whether they
      // are gone, and kept in the copy until then: until then the engine not ready left them for good)
      if (put) { if (!(await namesGone(put))) continue; put = null; }
      // ((UD-b) at a later start: a name made meanwhile stays as it is)
      if (look) {
        const d = await userDefs();
        if (!d.ok) continue;
        look = false;
        defs = defsOf(defs, (kind, name) => !d[kind].some((x) => x.name === name));
      }
      const r = await defineEach(defs);
      if (r.sure) defs = defsOf(defs, (kind, name) => r.bad.has(kind[0] + ':' + name));
      if (r.sure && !defs.variables.length && !defs.functions.length) return null;
    }
    return { defs, put };
  }
  const defsOf = (defs, f) => ({ variables: defs.variables.filter((v) => f('variables', v.name)), functions: defs.functions.filter((v) => f('functions', v.name)) });
  // the variables and functions of these names ('all': a copy of before 2.2.1) deleted: whether the engine has none of them now
  async function namesGone(put) {
    const mine = (d) => (put === 'all' ? d : defsOf(d, (kind, name) => (put[kind] || []).indexOf(name) >= 0));
    let d = await userDefs();
    if (!d.ok) return false;
    await deleteUserDefs(mine(d));
    d = await userDefs();
    if (!d.ok) return false;
    const left = mine(d);
    return !left.variables.length && !left.functions.length;
  }
  // ((RS-1) not all put back (keys: those not held; defs: see putBackDefs): what is left stays in the copy, for the next start; three starts at most,
  // and (UD-b, UD-c) only what is left, so that what is made meanwhile is not taken back. After them it is said what is lost (fix/undo-words-221,
  // the owner's decision of 12-22), and the copy goes when that was read ("OK"): closed by something else, it is tried and said again at the next start
  function putBackLater(ru, keys, defs) {
    const tries = (Number(ru.tries) || 0) + 1; // num-ok: count
    const left = Object.assign(keysLeft(ru, keys), { tries: Math.min(tries, 3), defs: defs ? defs.defs : null, put: defs ? defs.put : null }, keys.length ? {} : { parts: ['defs'] });
    delete left.left;
    quietly(() => { store.persist(RESET_UNDO, left); store.persist(RESET_STEP, { at: ru.at, open: true }); });
    if (tries > 3) lostSheet(left).then((a) => { if (a === 'ok') { store.del(RESET_STEP); store.del(RESET_UNDO); } }); // await-ok: the copy this message is about (no other is made while its mark is open)
  }
  // what could not be put back: the variables and functions with their values (all of them with "Copy", the long ones shortened here), and the
  // names of the other parts
  function lostSheet(ru) {
    const D = ru.defs || { variables: [], functions: [] }, all = D.functions.map((f) => [f.sig || f.name, f.expr]).concat(D.variables.map((v) => [v.name, v.value])).map(([n, v]) => n + ' = ' + toDisplay(String(v)));
    const parts = RESET_PARTS().filter(([k]) => ru.keys.some((x) => backupPartOf(x) === k)).map(([k, label]) => (k === 'history' ? tr('t.history.90ccd6', 'History', '履歴') : k === 'settings' ? tr('t.settings.c7f73b', 'Settings', '設定') : label));
    const text = [tr('t.part-of-what-was-here-before.0329b7', 'Part of your earlier data could not be restored.', '前のデータの一部を戻せませんでした。')];
    if (all.length) text.push(trf('t.variables-and-functions-not.d64e92', 'Variables and functions not restored: {0}. Make them again in Lists › Your definitions.', '戻せなかった変数・関数：{0}。ユーザー定義で作り直してください。', all.map((t) => clip(t, 200)).join(JA ? '、' : ', ')));
    if (parts.length) text.push(trf('t.not-put-back.9ae18d', 'Not restored: {0}.', '戻せなかったもの：{0}。', parts.join(JA ? '、' : ', ')));
    const said = messageSheet(text.join('\n'), true);
    if (all.length) $('#sheet .stitle').after(el('button', { class: 'lost-copy', text: tr('t.copy.af74f7', 'Copy', 'コピー'), onclick: () => copyText(all.join('\n')) }));
    return said;
  }
  async function resetUndo(ru) { // await-ok(1): the undo of a reset the user asked for; the store is held at its end, before the page starts again
    // ((2.1.0, B-10 H01) the mark open again while Undo works: the app ended in the middle, its next start finishes it)
    store.persist(RESET_STEP, { at: ru.at, open: true });
    const keys = putBackKeys(ru), defs = ru.defs ? await putBackDefs(ru) : null;
    if ((ru.parts || []).indexOf('settings') >= 0) {
      const l = (ru.data || {})['qalc.lang'];
      try {
        if (l && window.QalcNative && window.QalcNative.setLang) window.QalcNative.setLang(l);
        // ((1.21.0) the language of the device again, when there was no language of one's own before the file was read in)
        else if (!l && ru.kind === 'import' && window.QalcNative && window.QalcNative.setLangAuto) window.QalcNative.setLangAuto();
      } catch (e) { }
    }
    // ((2.1.0, B-10 H04) the history of before back: the engine's ans its line, given by the page at the start)
    if ((ru.parts || []).indexOf('history') >= 0) setAnsFromPage(true);
    // (not all held: the copy and the mark stay, and the next start puts back what is left)
    if (!keys.length && !defs) { store.del(RESET_UNDO); store.del(RESET_STEP); } else putBackLater(ru, keys, defs);
    storeFrozen = true;
    location.reload();
  }
  // (at the start: a reset done a moment ago offers its Undo for what is left of the 10 s; an older one is forgotten. (1.21.0) The same
  // after a data file was read in (kind 'import'), with the number of the variables and functions that could not be made again)
  (() => {
    const ru = store.get(RESET_UNDO, null);
    // ((2.1.0, B-10 H01) a change not finished, its keys put back at the very start: the variables and functions too, then said)
    if (resetPutBack) {
      const back = resetPutBack;
      if ((back.parts || []).indexOf('history') >= 0) setAnsFromPage(true); // ((2.1.0, B-10 H04) before the engine starts: see step('ans')
      (async () => {
        // (the engine not started: the mark stays, and the next start makes them again)
        const defs = back.defs ? await putBackDefs(back) : null;
        if (defs || back.left.length) { putBackLater(back, back.left, defs); return; } // ((RS-1) not said to be back when it is not
        store.del(RESET_STEP); store.del(RESET_UNDO);
        messageSheet(tr('t.the-last-change-of-your-data.303573', 'The last change to your data (Reset everything or Read data…) did not finish: your earlier data was restored.',
          '前回のデータの変更（すべてリセット、またはデータの読み込み）が終わっていませんでした。前のデータに戻しました。'), true);
      })().catch((e) => { try { console.error('put back', e); } catch (e2) { } });
      return;
    }
    if (!ru || typeof ru !== 'object') { if (store.get(RESET_STEP, null) !== null) store.del(RESET_STEP); return; } // (no write at each start)
    // ((2.1.0) the 10 s from the moment the change was done (the mark), else from the copy)
    const st = store.get(RESET_STEP, null), was = st && typeof st === 'object' && st.at === ru.at && !st.open ? st : null;
    const left = RESET_UNDO_MS - (clock.now() - (Number(was ? was.shown : ru.at) || 0));
    if (!(left > 1500) || left > RESET_UNDO_MS + 1000) { store.del(RESET_UNDO); store.del(RESET_STEP); return; }
    toastHold = clock.now() + left;
    const failed = Math.max(0, Math.floor(Number(was ? was.failed : ru.failed) || 0));
    const done = ru.kind !== 'import' ? tr('t.reset-done.0e1714', 'Reset done', 'リセットしました')
      : failed ? trf('t.data-read-in-of-your.01875f', 'Data imported ({0} of your variables and functions could not be made)', 'データを読み込みました（自分で決めた変数・関数のうち {0} 個は作れませんでした）', failed)
        : tr('t.data-read-in.022eb0', 'Data imported', 'データを読み込みました');
    setTimeout(() => toast.undo(done, Math.max(1500, left - 300), { before: ru, put: resetUndo }), 300);
    setTimeout(() => { if (store.get(RESET_UNDO, null) && store.get(RESET_UNDO, null).at === ru.at) { store.del(RESET_UNDO); store.del(RESET_STEP); } }, left + 400);
  })();
  // ---- (1.21.0, the owner's answers of 12-03 21:40) All the data in one file, free (Settings → More settings → Data). "Export data…" writes
  // one JSON file (QCalc-backup-20261204.json; Android's save screen, which can put it in Google Drive: QCalc itself sends nothing) with the
  // five parts of "Reset everything": the history, the calculation notes, your variables and functions, the settings (with what the tools
  // and the graph keep) and the study records. "Read data…" reads such a file back: what is in it is shown, the parts chosen replace what is
  // here (nothing is added to: adding history lines is the CSV file, QCalc Pro), and Undo shows for about 10 s (qalc.resetundo, kind
  // 'import', as after Reset everything). Not in the file: the purchase of QCalc Pro and the mark of those who used QCalc before Pro (a file
  // can be changed by anyone; Google Play keeps the purchase), the free trial of 3D, the marks of what was seen, the language set in the
  // system (qalc.langsys) and what lasts only a moment (qalc.histimport). The file comes from outside: its form and version are checked,
  // only the keys that "Export data…" writes are taken, each value is checked for its kind (backupValue), and the variables and functions go
  // to the engine as typed ones do (defineAgain; the engine has no functions that reach files or commands: --disable-insecure).
  const BACKUP_FORMAT = 'qcalc-backup', BACKUP_VERSION = 1, BACKUP_MAX = 16 * 1024 * 1024, BACKUP_KEY_MAX = 4000000, BACKUP_DEFS_MAX = 1000, BACKUP_MEMOS_MAX = 1000;
  const BACKUP_PARTS = () => [
    ['history', tr('t.history.90ccd6', 'History', '履歴')],
    ['notes', tr('t.calculation-notes.3f9344', 'Calculation notes', '計算メモ')],
    ['defs', tr('t.your-variables-and-functions.b7027d', 'Your variables and functions', '自分で決めた変数・関数')],
    ['settings', tr('t.settings-with-what-the-tools.57f3c2', 'Settings, with what the tools and the graph keep', '設定（道具やグラフに残る入力も）')],
    ['study', tr('t.study-records-the-practice.400a15', 'Study records: the practice problems, your own physics formulas', '勉強の記録：練習問題の記録・自分の物理の公式など')]
  ];
  // the part a key of the file belongs to, or '' when it is not one that "Export data…" writes ((2.2.1, stage 3, K8) the registry's: the
  // language of the system (qalc.langsys) and what lasts a moment (qalc.histimport) are reset but not in the file)
  function backupPartOf(k) {
    if (typeof k !== 'string' || k.length > 80 || k.indexOf('qalc.') !== 0) return '';
    return store.saved.filePart(k);
  }
  const plainObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
  // ((2.2.1, stage 3, K4) a table kept with its number format ({ kept: 1, nf, t }, QalcCore.persist: the notes): what is inside
  const keptInner = (v) => (plainObj(v) && v.kept === 1 && typeof v.nf === 'string' ? v.t : v);
  // (the names and the expressions or values of the variables and functions of a file)
  const nameOk = (s) => typeof s === 'string' && s.length > 0 && s.length <= 100;
  const textOk = (s) => typeof s === 'string' && s.length > 0 && s.length <= MAX_INPUT;
  const defVarOk = (v) => plainObj(v) && nameOk(v.name) && textOk(v.value);
  const defFuncOk = (x) => plainObj(x) && nameOk(x.name) && textOk(x.expr) && (x.sig === undefined || nameOk(x.sig));
  // ((2.2.0, fix/symbol-settings-backup) a list of symbols of the file (pinned: 20 at most, recent: 12), taken only as the core keeps it:
  // ids of the ledger with a key, no repeats, in the same order (keysOf gives the same list back); else left out (the setting here stays)
  const symIdsOk = (v, max, pins) => Array.isArray(v) && v.length <= max && v.every((x) => typeof x === 'string' && x.length <= 40)
    && QalcCore.symbols.keysOf('mine', pins ? { pins: v, recent: [] } : { pins: [], recent: v }, 'en').map((key) => key.id).join('\n') === v.join('\n');
  // a value of the file as it may be kept, or undefined (left out): the kinds the app writes
  function backupValue(k, v) {
    if (v === null || v === undefined) return undefined;
    if (k === 'qalc.symfield') return typeof v === 'string' && QalcCore.symbols.KEY_FIELDS.some((f) => f === v) ? v : undefined;
    if (k === 'qalc.sympins') return symIdsOk(v, 20, true) ? v : undefined;
    if (k === 'qalc.symrecent') return symIdsOk(v, 12, false) ? v : undefined;
    if (k === 'qalc.symreplace') return typeof v === 'boolean' ? v : undefined;
    if (k === 'qalc.symlearned') return Array.isArray(v) && v.length <= 200 && v.every((x) => typeof x === 'string' && x.length <= 40 && !!QalcCore.symbols.symbolById(x)) ? v : undefined;
    if (k === 'qalc.prog') return plainObj(v) && [10, 16, 2, 8].indexOf(v.ib) >= 0 && [8, 16, 32, 64].indexOf(v.w) >= 0 && typeof v.signed === 'boolean' ? { ib: v.ib, w: v.w, signed: v.signed } : undefined;
    if (k === 'qalc.history') {
      // ((2.1.0, fix/backup-safety, B-10 H02) every line as the start keeps it (histLineCheck: an expression and an answer, or the input
      // and the answer of a tool), and no more than the 300 kept; else none, and the file is not read (backupCheck). Until then a line
      // without its answer was taken, then left out at the start: the history of the file and that of before both gone)
      if (!Array.isArray(v) || v.length > 300 || !v.every((h) => histLineCheck(h) > 0 && h.expr.length <= MAX_RESULT)) return undefined;
      // ((2.2.0, QRF-39) a number that is not one of a line was taken away by histLineCheck (the line gets a new one at the start); a
      // number on two lines of the file is kept on the first only
      QalcCore.history.uniqueNumbers(v);
      return v;
    }
    // ((2.2.0, QRF-39) the last number given, as a number of a line can be (9 digits, MAX_LINE_NO); until then up to 10^12
    // ((2.2.0, ChatGPT's 2nd review, QRF-61) a number or a text only, as the start reads it
    if (k === 'qalc.histno') { const n = typeof v === 'number' || typeof v === 'string' ? Number(v) : NaN; return Number.isSafeInteger(n) && n >= 0 && n <= QalcCore.history.MAX_LINE_NO ? n : undefined; } // num-ok: count
    // ((2.2.0, QRF-38) the names of the settings changed: a list of names of settings, as the start reads them; else left out
    if (k === 'qalc.touched') { const ok = QalcCore.settings.touchedNames(v, Object.keys(DEFAULTS)); return ok && ok.length === v.length ? ok : undefined; }
    if (k === 'qalc.memory') return typeof v === 'string' && v.length <= MAX_INPUT ? v : undefined;
    if (k === 'qalc.draft') { const e = plainObj(v) && v.kept === 1 && typeof v.nf === 'string' ? v.e : v; return typeof e === 'string' && e.length <= MAX_INPUT ? store.engineDraft(v) : undefined; } // ((2.2.1, RW-21) until then the engine's form alone
    // ((M4-5) the sets named in the input field: names and texts; the tools of IT and AR: of the kind they are kept in
    if (k === 'qalc.it.setvars') return plainObj(v) && Object.keys(v).length <= BACKUP_DEFS_MAX && Object.keys(v).every((n) => nameOk(n) && textOk(v[n])) ? v : undefined;
    if (/^qalc\.(it\.|ar$)/.test(k)) return store.saved.fits(k, keptInner(v)) ? v : undefined;
    if (k === 'qalc.lang') return LANGS.indexOf(v) >= 0 ? v : undefined;
    if (k === 'qalc.notes') {
      // ((2.1.0, B-10 H02) every memo whole (its lines texts), and no more than BACKUP_MEMOS_MAX; else none. (fix/notes-memo-limit) The
      // notes make 50 at most and open all that are saved: 51 or more, made before that limit, are read back too)
      // ((2.2.1, stage 3, K4) kept with its number format since 2.2.1: its memos checked inside)
      const n = keptInner(v);
      if (!plainObj(n) || !Array.isArray(n.memos) || n.memos.length > BACKUP_MEMOS_MAX) return undefined;
      if (!n.memos.every((m) => plainObj(m) && (m.lines === undefined || (Array.isArray(m.lines) && m.lines.every((l) => typeof l === 'string'))))) return undefined;
      return v;
    }
    if (k === 'qalc.settings') {
      // (the settings: names as the app writes them, with values of the kind of their default; nothing but numbers, words and yes/no)
      if (!plainObj(v)) return undefined;
      const o = {};
      for (const [n, x] of Object.entries(v)) {
        if (!/^[a-z][a-z0-9_]{0,40}$/.test(n)) continue;
        // ((2.1.0, fix/backup-digits, B-10 R6-13: ChatGPT's sixth review of 12-14) the shared digits (an object): its known parts only, each
        // read as the setting reads them (digits: a mode and a number in their range, else as at first); until then it was left out as not a
        // number, word or yes/no, and the digits came back as at first (recommended, 2, half up, trailing zeros, CSV with all the digits)
        if (n === 'digits') { if (plainObj(x)) o.digits = digits(x); continue; }
        const t = typeof x;
        if (!(t === 'boolean' || (t === 'number' && Number.isFinite(x)) || (t === 'string' && x.length <= 200))) continue;
        if (Object.prototype.hasOwnProperty.call(DEFAULTS, n) && typeof DEFAULTS[n] !== t) continue;
        o[n] = x;
      }
      return o;
    }
    return v;
  }
  // the file read and checked: { error } ('big', 'json', 'format', 'newer', 'empty'; (2.1.0) 'broken' with its part: a part that cannot be
  // brought back whole), or what can be read back: { keys: { part: { key: value } }, defs, has: { part: true }, counts: { part: '12
  // lines' }, created, app }
  function backupCheck(text) {
    if (typeof text !== 'string' || !text.trim()) return { error: 'empty' };
    if (text.length > BACKUP_MAX) return { error: 'big' };
    let f;
    try { f = JSON.parse(text.replace(/^﻿/, '')); } catch (e) { return { error: 'json' }; }
    if (!plainObj(f) || f.format !== BACKUP_FORMAT || !Number.isInteger(f.version) || f.version < 1) return { error: 'format' };
    if (f.version > BACKUP_VERSION) return { error: 'newer' };
    const keys = { history: {}, notes: {}, defs: {}, settings: {}, study: {} };
    for (const [k, v] of Object.entries(plainObj(f.keys) ? f.keys : {})) {
      const part = backupPartOf(k);
      if (!part) continue;
      const clean = backupValue(k, v);
      // ((2.1.0, B-10 H02) the history and the notes whole or not at all: the file is not read (until then what was left of them
      // replaced all that was here); a setting that cannot be read stays as it is here, as before)
      if (clean === undefined) { if (k === 'qalc.history' || k === 'qalc.notes') return { error: 'broken', part }; continue; }
      if (JSON.stringify(clean).length > BACKUP_KEY_MAX) return { error: 'broken', part };
      keys[part][k] = clean;
    }
    // (the history without its lines: not read either; an empty list of lines is a history to bring back)
    if (Object.keys(keys.history).length && !Array.isArray(keys.history['qalc.history'])) return { error: 'broken', part: 'history' };
    let defs = null;
    if (f.defs !== undefined && f.defs !== null) {
      // ((2.1.0, B-10 H02) all the variables and functions as they were written, or the file is not read: until then those that could not
      // be read were left out, and a list of variables without values was taken as none, which deleted one's own)
      const d = f.defs;
      if (!plainObj(d) || !Array.isArray(d.variables) || !Array.isArray(d.functions) || d.variables.length > BACKUP_DEFS_MAX || d.functions.length > BACKUP_DEFS_MAX
        || !d.variables.every(defVarOk) || !d.functions.every(defFuncOk)) return { error: 'broken', part: 'defs' };
      defs = {
        variables: d.variables.map((v) => ({ name: v.name, value: v.value, temporary: v.temporary === true })),
        functions: d.functions.map((x) => ({ name: x.name, sig: typeof x.sig === 'string' ? x.sig : x.name + '(x)', expr: x.expr, temporary: x.temporary === true }))
      };
    }
    const n = (o) => Object.keys(o).length;
    const has = { history: n(keys.history) > 0, notes: n(keys.notes) > 0, defs: !!defs, settings: n(keys.settings) > 0, study: n(keys.study) > 0 };
    if (!Object.values(has).some(Boolean)) return { error: 'empty' };
    const lines = (keys.history['qalc.history'] || []).length, memos = keys.notes['qalc.notes'] ? keptInner(keys.notes['qalc.notes']).memos.length : 0;
    const counts = {
      history: has.history ? trf('t.lines.d83212', 'lines: {0}', '{0} 行', lines) : '',
      notes: has.notes ? trf('t.memos.b8382f', 'memos: {0}', 'メモ {0} 件', memos) : '',
      defs: defs ? trf('t.variables-functions.c5248a', 'variables: {0}, functions: {1}', '変数 {0}・関数 {1}', defs.variables.length, defs.functions.length) : ''
    };
    const t = Date.parse(typeof f.created === 'string' ? f.created : '');
    const app = typeof f.app === 'string' && /^[0-9][0-9.]{0,15}$/.test(f.app) ? f.app : '';
    return { keys, defs, has, counts, created: Number.isFinite(t) ? t : 0, app };
  }
  // ((2.2.0, fix/codec-tools-rules, D-056 【１】 Codec) the data file as a form of the page (BACKUP_FILE, QalcCore.codec): written as JSON,
  // read by backupCheck (as "Read data…" reads it), and what it keeps compared key by key before it is written (saveChecked): each key of
  // the parts as "Read data…" takes it (backupValue), and the variables and functions as it takes them. Until then the file was read back
  // only to see that it was read (no error), not that each part came back the same
  const backupDefsOf = (d) => (d ? {
    variables: (d.variables || []).map((v) => ({ name: v.name, value: v.value, temporary: v.temporary === true })),
    functions: (d.functions || []).map((x) => ({ name: x.name, sig: typeof x.sig === 'string' ? x.sig : x.name + '(x)', expr: x.expr, temporary: x.temporary === true }))
  } : null);
  const BACKUP_FILE = CODECS.add({
    kind: 'backup', version: BACKUP_VERSION,
    encode: (d) => JSON.stringify(d),
    decode: (text) => {
      const c = backupCheck(text);
      if (c.error) return { ok: false, why: c.error + (c.part ? ' (' + c.part + ')' : '') };
      return { ok: true, value: { keys: Object.assign({}, ...Object.keys(c.keys).map((p) => c.keys[p])), defs: c.defs } };
    },
    keys: (d) => {
      const out = [];
      for (const k of Object.keys(d.keys || {}).sort()) {
        if (!backupPartOf(k)) continue;
        const v = backupValue(k, d.keys[k]);
        if (v !== undefined) out.push(k + ' ' + JSON.stringify(v));
      }
      out.push('defs ' + JSON.stringify(backupDefsOf(d.defs)));
      return out;
    }
  });
  // ((2.1.0, B-10 H03) the size of a text in UTF-8, as the phone writes and reads the file (no copy made); MB (2^20 bytes) with one decimal,
  // rounded up (16.02 is 16.1, not 16.0 next to "16 MB at most"); a whole number with the separator of the language
  function utf8Size(t) {
    let n = 0;
    for (let i = 0; i < t.length; i++) {
      const c = t.charCodeAt(i);
      if (c < 0x80) n += 1;
      else if (c < 0x800) n += 2;
      else if (c >= 0xd800 && c <= 0xdbff && i + 1 < t.length && (t.charCodeAt(i + 1) & 0xfc00) === 0xdc00) { n += 4; i++; } else n += 3;
    }
    return n;
  }
  const megabytes = (b) => (Math.ceil(b / 1048576 * 10) / 10).toFixed(1).replace('.', NF.dec);
  const groupedInt = (n) => String(Math.round(n)).replace(GROUP3, NF.group);
  // what of the data (backupData) "Read data…" would not take back: [{ text, drop }], drop taking it out of the data
  function backupOver(data) {
    const out = [], label = (p) => (BACKUP_PARTS().find((x) => x[0] === p) || [p, p])[1];
    for (const k of Object.keys(data.keys)) {
      const part = backupPartOf(k), v = data.keys[k];
      if (!part) continue;
      const n = JSON.stringify(v).length;
      // (taken out, the whole part: a history without its lines would not be read either)
      const drop = () => { for (const x of Object.keys(data.keys)) if (backupPartOf(x) === part) delete data.keys[x]; };
      if (n > BACKUP_KEY_MAX) out.push({ text: trf('t.characters-at-most.f4c888', '{0}: {1} characters ({2} at most)', '{0}：{1} 文字（{2} 文字まで）', label(part), groupedInt(n), groupedInt(BACKUP_KEY_MAX)), drop });
      else if (k === 'qalc.notes' && keptInner(v) && Array.isArray(keptInner(v).memos) && keptInner(v).memos.length > BACKUP_MEMOS_MAX) {
        out.push({ text: trf('t.memos-at-most.515b43', '{0}: {1} memos ({2} at most)', '{0}：メモ {1} 個（{2} 個まで）', label(part), keptInner(v).memos.length, BACKUP_MEMOS_MAX), drop });
      }
    }
    const d = data.defs;
    if (!d) return out;
    if (d.variables.length > BACKUP_DEFS_MAX || d.functions.length > BACKUP_DEFS_MAX) {
      out.push({ text: trf('t.variables-and-functions-of.d75f11', '{0}: {1} variables and {2} functions ({3} of each at most)', '{0}：変数 {1} 個・関数 {2} 個（それぞれ {3} 個まで）', label('defs'), d.variables.length, d.functions.length, BACKUP_DEFS_MAX), drop: () => { delete data.defs; } });
      return out;
    }
    const len = (t) => groupedInt(String(t || '').length);
    for (const v of d.variables) {
      if (defVarOk(v)) continue;
      const text = !nameOk(v.name) ? trf('t.variable-a-name-of.5127ea', 'Variable {0}: a name of {1} characters ({2} at most)', '変数 {0}：名前が {1} 文字（{2} 文字まで）', clip(v.name, 30), len(v.name), 100)
        : trf('t.variable-a-value-of.ee0a10', 'Variable {0}: a value of {1} characters ({2} at most)', '変数 {0}：値が {1} 文字（{2} 文字まで）', v.name, len(v.value), groupedInt(MAX_INPUT));
      out.push({ text, drop: () => { data.defs.variables = data.defs.variables.filter((x) => x !== v); } });
    }
    for (const f of d.functions) {
      if (defFuncOk(f)) continue;
      const name = !nameOk(f.name) ? f.name : f.sig;
      const text = !nameOk(f.name) || (f.sig !== undefined && !nameOk(f.sig)) ? trf('t.function-a-name-of.f3b189', 'Function {0}: a name of {1} characters ({2} at most)', '関数 {0}：名前が {1} 文字（{2} 文字まで）', clip(name, 30), len(name), 100)
        : trf('t.function-an-expression-of.41a12a', 'Function {0}: an expression of {1} characters ({2} at most)', '関数 {0}：式が {1} 文字（{2} 文字まで）', f.name, len(f.expr), groupedInt(MAX_INPUT));
      out.push({ text, drop: () => { data.defs.functions = data.defs.functions.filter((x) => x !== f); } });
    }
    return out;
  }
  // what is here now, as a file would hold it ("Export data…")
  async function backupData() {
    for (let i = 0; i < 100 && !engineReady; i++) await new Promise((r) => setTimeout(r, 100));
    const d = await userDefs();
    if (!d.ok) return null;
    const keys = {};
    for (const [part] of BACKUP_PARTS()) {
      for (const k of resetKeys(part)) {
        if (backupPartOf(k) !== part) continue;
        const v = store.get(k, undefined);
        if (v !== undefined && v !== null) keys[k] = v;
      }
    }
    // ((2.1.0, B-10 H02) the lines the next start keeps (histLineCheck), as Read data… takes them)
    keys['qalc.history'] = trimHistory(history).filter((h) => histLineCheck(Object.assign({}, h)) > 0);
    keys['qalc.histno'] = histNo;
    // ((M4-5) written with no set too: a file without the key (2.2.0) leaves the sets that are here, one of none clears them)
    if (!keys['qalc.it.setvars']) keys['qalc.it.setvars'] = {};
    let app = '';
    try { if (window.QalcNative) app = String(JSON.parse(QalcNative.appInfo()).version || ''); } catch (e) { }
    return {
      format: BACKUP_FORMAT, version: BACKUP_VERSION, app, created: clock.date().toISOString(), parts: BACKUP_PARTS().map((p) => p[0]), keys,
      defs: { variables: d.variables.map((v) => ({ name: v.name, value: v.value, temporary: !!v.temporary })), functions: d.functions.map((f) => ({ name: f.name, sig: f.sig, expr: f.expr, temporary: !!f.temporary })) }
    };
  }
  async function backupExport() { // await-ok(2): the backup file the user asked for, written once
    if (backupTip) closeBackupTip();
    let data = null;
    try { data = await backupData(); } catch (e) { data = null; }
    if (!data) { messageSheet(tr('t.the-data-could-not-be-put.0e53e2', 'The data could not be put together: the calculation engine is not ready. Try again in a moment', 'データをまとめられませんでした（計算エンジンの準備ができていません）。少し待ってから、もう一度試してください')); return; }
    // ((2.1.0, fix/backup-safety, B-10 H03) only a file that "Read data…" takes back: what it would not take is named first, with "Export
    // without them"; a file too large for the phone to read (16 MB in UTF-8, as NotesImport.readBackup counts) is not written, with the
    // largest part; and the text is read back as "Read data…" reads it. Until then a history of more than 4,000,000 characters, or 16 MB
    // counted in characters (a character of Japanese is 3 bytes), made a file that could not be read back)
    const over = backupOver(data);
    if (over.length) {
      const list = tr('t.these-cannot-go-in-a-data.33d17d', 'These cannot go in a data file ("Read data…" would not bring them back):', 'これはデータのファイルに入れられません（「データを読み込む…」で戻せません）：') + '\n' + over.map((o) => '・' + o.text).join('\n');
      if ((await sheet(list, [['rest', tr('t.export-without-them.94c43d', 'Export without them', 'これを除いて書き出す'), 'accent']], true)) !== 'rest') return;
      for (const o of over) o.drop();
    }
    const text = JSON.stringify(data), bytes = utf8Size(text);
    if (bytes > BACKUP_MAX) {
      const size = {};
      for (const [k, v] of Object.entries(data.keys)) { const part = backupPartOf(k); if (part) size[part] = (size[part] || 0) + utf8Size(JSON.stringify(v)); }
      if (data.defs) size.defs = utf8Size(JSON.stringify(data.defs));
      const big = Object.keys(size).sort((a, b) => size[b] - size[a])[0], label = (BACKUP_PARTS().find((x) => x[0] === big) || [big, big])[1];
      messageSheet(trf('t.the-data-is-too-large-for.132354', 'The data is too large for one file: {0} MB (16 MB at most). The largest part: {1}, {2} MB', 'データが大きすぎて、1 つのファイルにできません：{0} MB（16 MB まで）。いちばん大きいもの：{1}、{2} MB',
        megabytes(bytes), label, megabytes(size[big])), true);
      return;
    }
    // ((2.2.0, D-056 Codec) read back and compared part by part (BACKUP_FILE): the text written is the one checked
    const back = QalcCore.codec.saveChecked(BACKUP_FILE, data);
    if (!back.ok || back.text !== text) { messageSheet(tr('t.not-written-qcalc-could-not.d16a59', 'Not written: QCalc could not read back the file it was about to write', '書き出しませんでした：書き出すファイルを QCalc が読み戻せませんでした'), true); return; }
    const now = clock.date(), name = 'QCalc-backup-' + now.getFullYear() + String(now.getMonth() + 1).padStart(2, '0') + String(now.getDate()).padStart(2, '0') + '.json';
    saveText('backup', name, 'application/json', text);
  }
  // the file written: when (shown under "Export data…"; the card that suggests it no longer comes)
  function backupSaved() {
    const now = clock.now();
    store.persist('qalc.backup.last', now);
    store.del('qalc.backup.saving');
    // (the row in the settings, when they are open: the time now)
    for (const row of document.querySelectorAll('.backup-out-row .lbl')) {
      let last = row.querySelector('.backup-last');
      if (!last) { last = el('div', { class: 's backup-last' }); row.append(last); }
      last.textContent = trf('t.last-exported.6f4bdb', 'Last exported: {0}', '最後に書き出した日時：{0}', fmtTime(now / 1000));
    }
    toast(tr('t.data-exported.878474', 'Data exported', 'データを書き出しました'), 2500);
  }
  // "Read data…": Android's file picker (the phone reads the file: the event "backupfile"), or the browser's
  let backupPicker = null;
  function backupImportPick() {
    if (backupTip) closeBackupTip();
    if (window.QalcNative && QalcNative.openBackupFile) { QalcNative.openBackupFile(); return; }
    if (!backupPicker) {
      backupPicker = el('input', { type: 'file', accept: '.json,application/json', hidden: '', 'aria-hidden': 'true' });
      backupPicker.addEventListener('change', async () => {
        const f = backupPicker.files && backupPicker.files[0];
        backupPicker.value = '';
        if (!f) return;
        if (f.size > BACKUP_MAX) { backupArrived({ event: 'backupfile', error: 'too-big' }); return; }
        let text;
        try { text = await f.text(); } catch (e) { backupArrived({ event: 'backupfile', error: 'read' }); return; }
        backupArrived({ event: 'backupfile', name: f.name, text });
      });
      document.body.append(backupPicker);
    }
    backupPicker.click();
  }
  function backupFailText(e, part) {
    // ((2.1.0, B-10 H02) a part that cannot be brought back whole: named, and nothing changed)
    if (e === 'broken') {
      const label = (BACKUP_PARTS().find((x) => x[0] === part) || [part, part])[1];
      return trf('t.not-read-in-this-file-cannot.2ea775', 'Not read: "{0}" in this file cannot be restored as it is (something is missing or damaged, or it is more than QCalc keeps). Nothing was changed.',
        'このファイルの「{0}」は、そのままでは戻せないため読み込みませんでした（欠けている・壊れている、または QCalc が持てる量を超えています）。何も変えていません。', label);
    }
    if (e === 'big' || e === 'too-big') return tr('t.the-file-is-too-large-16-mb.534176', 'The file is too large (16 MB at most)', 'ファイルが大きすぎます（16 MB まで）');
    if (e === 'newer') return tr('t.this-file-was-made-by-a.2178b2', 'This file was made by a newer version of QCalc. Update QCalc in Google Play, then read it again', 'このファイルは新しい版の QCalc で作られています。Google Play で QCalc を更新してから、もう一度読み込んでください');
    if (e === 'format' || e === 'json') return tr('t.this-is-not-a-data-file-of.a3a3f6', 'This is not a data file of QCalc (one made with "Export data…")', 'QCalc のデータのファイル（「データを書き出す…」で作ったもの）ではありません');
    if (e === 'empty') return tr('t.there-is-nothing-in-this.0d3a9d', 'There is nothing to restore in this file', 'このファイルには、戻せるものがありません');
    return tr('t.the-file-could-not-be-read.f40929', 'The file could not be read', 'ファイルを読み込めませんでした');
  }
  // the event "backupfile" (from the phone, or from the browser's file picker in the same form)
  function backupArrived(ev) {
    if (!ev || ev.cancelled) return;
    if (ev.error) { messageSheet(backupFailText(ev.error)); return; }
    const got = backupCheck(typeof ev.text === 'string' ? ev.text : '');
    if (got.error) { messageSheet(backupFailText(got.error, got.part), got.error === 'broken'); return; }
    backupSheet(got);
  }
  // what is in the file, the parts to bring back (all on at first), and Replace
  function backupSheet(got) {
    if (sheetResolve) closeSheet(null);
    if (kept) releaseKept('clear');
    const sh = $('#sheet'), boxes = {};
    sh.textContent = '';
    const rows = BACKUP_PARTS().filter(([k]) => got.has[k]).map(([k, label]) => {
      const i = el('input', { type: 'checkbox', 'data-part': k });
      i.checked = true;
      boxes[k] = i;
      return el('label', { class: 'reset-row' }, i, el('span', { text: got.counts[k] ? trf('t.x.4aec5d', '{0} ({1})', '{0}（{1}）', label, got.counts[k]) : label }));
    });
    const go = el('button', { class: 'danger reset-go backup-go', text: tr('t.replace.a7cf7b', 'Replace', '置き換える') });
    const upd = () => { go.disabled = !Object.values(boxes).some((b) => b.checked); };
    for (const b of Object.values(boxes)) b.addEventListener('change', upd);
    go.addEventListener('click', () => { const chosen = Object.keys(boxes).filter((k) => boxes[k].checked); closeSheet(null); if (chosen.length) backupApply(got, chosen); });
    const made = got.created ? (got.app ? trf('t.made-on-with-qcalc.cece2b', 'Made on {0} with QCalc {1}', '{0} に QCalc {1} で作ったファイルです', fmtTime(got.created / 1000), got.app) : trf('t.made-on.476009', 'Made on {0}', '{0} に作ったファイルです', fmtTime(got.created / 1000))) : '';
    sh.append(el('div', { class: 'stitle', text: tr('t.read-data-choose-what-to.caf2db', 'Import data: choose what to restore', 'データを読み込む：戻すものを選びます') }),
      ...(made ? [el('div', { class: 'reset-note backup-made', text: made })] : []), ...rows, // (UL-08: "null" was written for a file without its date)
      el('div', { class: 'reset-note', text: tr('t.what-you-choose-replaces.a440e0', 'What you choose replaces what is here now (your QCalc Pro purchase stays). Undo is shown for a few seconds afterward.', '選んだものは、今のデータと置き換わります（QCalc Pro の購入はそのまま）。読み込んだあと少しの間「元に戻す」が出ます。') }),
      go, el('button', { text: tr('t.cancel.77dfd2', 'Cancel', 'キャンセル'), onclick: () => closeSheet(null) }));
    sheetResolve = () => { };
    $('#scrim').classList.add('show', 'over-panels');
    sh.classList.add('open');
    sh.inert = false;
  }
  // the parts chosen replaced by those of the file; what was here is kept first for Undo (as Reset everything keeps it), and the page starts again
  // ((2.2.0, ChatGPT's review of 12-20, QRF-40) the variables and functions of a data file defined again: how many did not come back. A
  // definition that failed, and one made before the engine started again (a time limit: the new engine has only the file of definitions,
  // not the temporary ones made before), so the engine's list is read after them. Until then only the answers were counted, and a save()
  // stopped by the time limit counted as brought back
  const defineAll = async (defs) => (await defineEach(defs)).bad.size;
  // (bad: those that did not; sure: the engine's list was read. (fix/undo-defs-221, UD-b) Undo asks which)
  async function defineEach(defs) {
    const bad = new Set();
    for (const v of defs.variables) definedVars.add(v.name); // (known before the first one is read: b = 2 m, with an m that comes after it, is of that m, NG-844)
    for (const v of defs.variables) if (await defineAgain('variable', v.name, v.name, v.value, v.temporary, true)) bad.add('v:' + v.name);
    for (const f of defs.functions) if (await defineAgain('function', f.name, f.sig, f.expr, f.temporary, true)) bad.add('f:' + f.name);
    invalidateCatalogs();
    const now = await userDefs();
    if (now.ok) {
      for (const v of defs.variables) if (!now.variables.some((x) => x.name === v.name)) bad.add('v:' + v.name);
      for (const f of defs.functions) if (!now.functions.some((x) => x.name === f.name)) bad.add('f:' + f.name);
    }
    return { bad, sure: !!now.ok };
  }
  async function backupApply(got, chosen) { // await-ok(5): a backup the user confirmed; the store is held at its end, before the page starts again
    for (let i = 0; i < 100 && !engineReady; i++) await new Promise((r) => setTimeout(r, 100));
    const all = [];
    for (const part of chosen) all.push(...(part === 'defs' ? [] : resetKeys(part).filter((k) => backupPartOf(k) === part)), ...Object.keys(got.keys[part] || {}));
    const keys = Array.from(new Set(all)), data = {};
    for (const k of keys) { const v = store.get(k, undefined); if (v !== undefined) data[k] = v; }
    if (chosen.indexOf('history') >= 0) { data['qalc.history'] = trimHistory(history); data['qalc.histno'] = histNo; }
    let defs = null, now = null;
    if (chosen.indexOf('defs') >= 0) {
      now = await userDefs();
      // ((2.1.0, B-10 H01) the engine not ready: nothing done (until then the variables of before were not kept for Undo, and stayed)
      if (!now.ok) { messageSheet(ENGINE_WAIT()); return; }
      defs = { variables: now.variables.map((v) => ({ name: v.name, value: v.value, temporary: !!v.temporary })), functions: now.functions.map((f) => ({ name: f.name, sig: f.sig, expr: f.expr, temporary: !!f.temporary })) };
    }
    const ru = { at: clock.now(), kind: 'import', keys, data, defs, parts: chosen, failed: 0,
      put: defs && got.defs ? { variables: got.defs.variables.map((v) => v.name), functions: got.defs.functions.map((f) => f.name) } : null }; // ((2.2.1, UD-a) the names of the file: see putBackDefs)
    // ((2.1.0, fix/backup-safety, B-10 H01) nothing replaced unless the copy for Undo is held, and what could not be written put back)
    if (!undoKept(ru)) { messageSheet(UNDO_FULL(), true); return; }
    // ((2.2.1, NF-1) the settings of the file not taken: what was typed in its number format is written in that of now
    const fmt = chosen.indexOf('settings') < 0 ? (got.keys.settings['qalc.settings'] || {}).numfmt : '';
    if (defs && got.defs) {
      await deleteUserDefs(now);
      ru.failed += await defineAll(got.defs);
      invalidateCatalogs();
    }
    const held = quietly(() => keys.reduce((ok, k) => {
      const fk = got.keys[backupPartOf(k)] || {}, has = Object.prototype.hasOwnProperty.call(fk, k);
      if (has) store.persist(k, fmt ? store.typedIn(k, fk[k], fmt) : fk[k], true); else store.del(k);
      return storeHeld(k, !has) && ok;
    }, true));
    if (!held) { await undoAfterFailure(ru); return; }
    // (the 10 s of Undo from now: making many variables and functions again takes a while)
    undoReady(ru);
    if (chosen.indexOf('settings') >= 0) {
      // the language of the file: its own choice (also the language set for QCalc in the system, Android 13 and later), or that of the device
      const l = got.keys.settings['qalc.lang'];
      try {
        if (LANGS.indexOf(l) >= 0) { if (window.QalcNative && window.QalcNative.setLang) window.QalcNative.setLang(l); }
        else { store.del('qalc.langsys'); if (window.QalcNative && window.QalcNative.setLangAuto) window.QalcNative.setLangAuto(); }
      } catch (e) { }
    }
    // ((2.1.0, B-10 A02) the history of the file: the engine's ans its line, given by the page at the start. (fix/backup-safety: the 10 s of
    // Undo from now are undoReady above, after the parts were written))
    if (chosen.indexOf('history') >= 0) setAnsFromPage(true);
    storeFrozen = true;
    location.reload();
  }
  // ---- (1.21.0, the owner's answer of 12-03 21:40, 3) a card that suggests "Export data…", once: to those whose history has passed 100
  // lines and who have never exported, after an answer that worked (as the card of the themes: not while typing, not on a day the review
  // sheet was asked for, not with another card, and not when the card of what is new came in this run of the app)
  let backupTip = null;
  function closeBackupTip() { if (backupTip) { backupTip.remove(); backupTip = null; } }
  function maybeBackupTip(hadErr) {
    if (hadErr || backupTip || skinTip || newsCard || newsShown || history.length <= 100) return false;
    if (store.get('qalc.backuptip', '') || store.get('qalc.backup.last', 0)) return false;
    if (!kept && exprEl.value.trim()) return false;
    const r = reviewRec(), today = clock.date().toDateString();
    if ((r.asked || []).some((t) => new Date(t).toDateString() === today)) return false;
    if ($('#sheet').classList.contains('open')) return false;
    store.persist('qalc.backuptip', QalcCore.clock.localDay(clock.date())); // (once, also when it is not closed)
    const card = el('div', { class: 'news-card backup-tip', role: 'region', 'aria-label': tr('t.keep-a-copy-of-your-data.c22307', 'Keep a copy of your data', 'データをバックアップできます') });
    card.append(el('div', { class: 'news-t' }, el('span', { text: '💾 ' + tr('t.keep-a-copy-of-your-data.c22307', 'Keep a copy of your data', 'データをバックアップできます') })),
      el('div', { class: 'backup-tip-s', text: tr('t.your-history-has-passed-100.53f93f', 'Your history has more than 100 lines. Before you reinstall QCalc or change phones, you can save the history, the notes, your variables and the settings in one file (free).',
        '履歴が 100 行を超えました。入れ直しや機種変更の前に、履歴・計算メモ・変数・設定を 1 つのファイルに保存できます（無料）。') }),
      el('div', { class: 'skin-tip-b' },
        el('button', { class: 'btn primary backup-tip-go', type: 'button', text: tr('t.export.f3e4fa', 'Export', '書き出す'), onclick: () => { closeBackupTip(); backupExport(); } }),
        el('button', { class: 'btn backup-tip-close', type: 'button', text: tr('t.close.bbfa77', 'Close', '閉じる'), onclick: () => closeBackupTip() })));
    backupTip = card;
    histEl.append(card);
    histEl.scrollTop = Math.max(0, card.offsetTop - histEl.offsetTop - 4);
    pinHistHere();
    return true;
  }
  window.qalcPause = function () {
    store.persist('qalc.history', trimHistory(history));
    draftNow(); QC.now.leave();
  };

