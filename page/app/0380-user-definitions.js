  // ----------------------------------------------------- user definitions
  // (1.16.0, feature/variables, the owner's request of 11-23 11:16: like the Environment of RStudio) "My own" in Lists
  // lists the user's variables with their values first, then the functions, then the names in the calculation notes;
  // the button "Variables" above the input field (shown when there is at least one definition) opens it too. A tap on
  // a variable or a function puts its name into the input field; ⋯ changes its value (or expression), renames or
  // deletes it, with Undo after each. What k := 2, x = 5 and f(x) := … make is temporary (save(): gone when the app is
  // closed, marked "temporary"), and stays temporary when it is changed, renamed or brought back: save() again, run as
  // "=" runs it but not kept as ans (preview false, store false); what the fields below save is kept (define_var,
  // define_func). Functions made with := are not in the engine's user_defs: the app keeps their expressions from the
  // definition (tempFuncs) and checks in the engine's list of functions that they are still there. The names of the
  // calculation notes ("rent = 85000 JPY") are no variables of the calculator (a name stands for its expression in its
  // memo only, nothing is defined in the engine): they are listed under their memo, and a tap opens the memo there.
  // ((2.2.0, SAN-01, D-060【２】) the time limit of a definition: the engine answers 3 s after it ("The definition took too long and
  // was stopped", not saved) and starts again; a definition the page lets through (MAX_INPUT) takes milliseconds, a pathological one
  // (20,000 x, xxx…x) took 7.9 s on a computer and 42 s under qemu, with nothing else answered meanwhile
  const DEF_TIMEOUT = 10000;
  async function userDefs() {
    const r = await Bridge.send('user_defs');
    if (!r.ok) return r;
    const variables = r.variables || [], functions = (r.functions || []).map((f) => Object.assign({ sig: f.name + '(' + ['x', 'y', 'z'].filter((v) => hasVar(f.expr, v)).join(', ') + ')' }, f, { temporary: false }));
    if (tempFuncs.size) {
      let cat = null;
      try { cat = await loadCatalog('functions'); } catch (e) { }
      for (const [name, t] of tempFuncs.entries()) {
        if (cat && !cat.some((it) => it.name === name && it.local)) { tempFuncs.delete(name); continue; } // await-ok: after the engine's answer, in the order sent
        if (!functions.some((f) => f.name === name)) functions.push({ name, sig: t.sig, expr: t.expr, temporary: true });
      }
    }
    return { ok: true, variables, functions };
  }
  // the names in the calculation notes, memo by memo: [{ id, title, names: [{ name, expr, line }] }]
  function noteNames() {
    const saved = store.kept('qalc.notes', null) || {};
    const out = [];
    for (const m of Array.isArray(saved.memos) ? saved.memos : []) {
      const names = [];
      (m.lines || []).forEach((l, i) => { const a = QalcCore.names.noteLine(String(l)); if (a && names.length < 30) names.push({ name: a.name, expr: a.body.trim(), line: i }); });
      if (names.length) out.push({ id: m.id, title: m.title || '', names });
    }
    return out;
  }
  // a variable or function defined (again): '' when it worked, else the message. temp: with save(), as := does (shadow:
  // a built-in name may be hidden, as x = 5 hides the unknown x: only to bring back what was deleted)
  // ((2.2.0, ChatGPT's review of 12-20, QRF-40) only an answer of success is a success. A saved definition not written to the file
  // (saved false: gone when QCalc starts again), and a save() stopped by the time limit or answered by an engine that then starts again
  // (ok with timeout or restart: the new engine has only the file, not the temporary definitions) are failures, with their message.
  // Until then they gave '' as a success: a rename then deleted the old name, and a data file counted them as brought back)
  // ((2.2.1, NG-626) the one place where a definition is saved. The engine writes a function saved over a temporary one (g(t) := …, then g saved in the screen) into the temporary one,
  // which is neither listed nor in the file: "Saved" was said, g was gone when the app was closed, and the page, which took it for saved, read g(2) as 2 grams. So the saved ones are
  // asked for, and when it is not one of them the temporary one is taken away and it is saved again (variables change their kind themselves)
  async function saveDefinition(cmd, params) {
    const r = await Bridge.send(cmd, params);
    if (cmd !== 'define_func' || !r.ok || (r.messages || []).some((m) => m.type === 'error')) return r;
    const d = await Bridge.send('user_defs');
    if (!d.ok || (d.functions || []).some((f) => f.name === params.name)) return r;
    const gone = await Bridge.send('delete_def', { kind: 'function', name: params.name });
    return gone.ok ? Bridge.send(cmd, params) : gone;
  }
  // ((2.2.1, NG-354) a function saved without x, y or z has no argument for the engine: with 100 + 10% (or n^2) f(3) was f × 3, 330, without a word. Said, and not saved
  const noArgument = (e) => (['x', 'y', 'z'].some((v) => QalcCore.asks.uses(e, v)) ? '' : tr('t.enter-a-function-of-x.162854', 'Enter a function of x', 'x の式を入れてください'));
  // the expression of f(t) := … as a saved function has it, of x, y and z in the order of its arguments; as it is when it has another x, y or z in it already
  function savedForm(d) {
    const to = 'xyz', args = QalcCore.names.argsOf(QalcCore.names.inBrackets(d.sig)).map((a) => a.replace(/^\\|["']/g, ''));
    if (!args.length || args.length > 3 || args.every((a, i) => a === to[i]) || Array.from(to).some((v) => !args.includes(v) && QalcCore.asks.uses(d.expr, v))) return d.expr;
    return QalcCore.vars.putAll(d.expr, Object.fromEntries(args.map((a, i) => [a, to[i]])));
  }
  async function defineAgain(kind, name, sig, value, temp, shadow) {
    if (!temp) {
      const send = () => saveDefinition(kind === 'function' ? 'define_func' : 'define_var', kind === 'function' ? { name, expr: value, timeout: DEF_TIMEOUT } : { name, value, timeout: DEF_TIMEOUT });
      let r = await send();
      // ((2.3.0, NG-373) x, n or phi, saved, comes back from a data file or by Undo: the engine takes the name of one of its own only when the user has it already, as x := 4 makes it)
      if (!r.ok && shadow && kind === 'variable' && !(await defineAgain(kind, name, sig, value, true, true))) r = await send();
      if (!r.ok) return localMessage(r.error) || tr('t.could-not-save-it.8bcc87', 'Could not save it', '保存できませんでした');
      const err = (r.messages || []).find((m) => m.type === 'error');
      if (err) return localMessage(err.text);
      return r.saved === false ? tr('t.set-but-it-could-not-be.d1fee5', 'Set, but it could not be saved to a file', '設定しましたが、ファイルに保存できませんでした') : '';
    }
    // ((2.2.0, QRF-41) a temporary definition (save()) longer than the limit of a saved one: refused before it is sent, as define_var and
    // define_func refuse it)
    if (Array.from(String(value)).length > QalcCore.engine.MAX_DEF_INPUT) return localMessage('The definition is too long (at most 20,000 characters)');
    if (/["'\\]/.test(sig) || /"/.test(value)) return tr('t.the-name-cannot-have-quotes.cefde7', 'The name cannot have quotes', '名前に引用符は使えません');
    const r = await Bridge.commit('calc', { expr: kind === 'function' ? sig + ' := (' + value + ')' : 'save((' + value + '), "' + sig + '")', opts: engineOpts.shown(), timeout: 3000 }); // shown-only: the value kept is exact, whatever is shown
    const late = kindOf(r);
    if (!r.ok) return localMessage(r.error) || tr('t.could-not-save-it.8bcc87', 'Could not save it', '保存できませんでした');
    if (late.kind === 'absent' && late.why === 'late') return localMessage('The definition took too long and was stopped');
    if (r.restart) return tr('t.could-not-save-it.8bcc87', 'Could not save it', '保存できませんでした');
    const msgs = r.messages || [];
    if (!shadow && noted(msgs, 'taken') && QalcCore.vars.engineName(name) === name) {
      await Bridge.send('delete_def', { kind, name });
      return trf('t.is-already-a-name-in-qcalc-a.c8a8a2', '"{0}" is already a name in QCalc (a unit, a constant or a function): choose another', '「{0}」は QCalc の中ですでに使われている名前です（単位・定数・関数）。別の名前にしてください', name);
    }
    const err = msgs.find((m) => m.type === 'error');
    if (err) return localMessage(err.text);
    if (kind === 'function') tempFuncs.set(name, { sig, expr: value }); // await-ok: after the engine's answer to this definition, in the order sent
    return '';
  }
  // ((2.2.0, QRF-40) a rename: the new name defined first, and the old one deleted only when that worked; the delete's answer checked too.
  // { made: the new name is there, error: '' or what to tell }: made false when nothing was changed (the old name not asked to be deleted),
  // made with an error when the old name could not be deleted (it stays, listed beside the new one) or was deleted but not written to the
  // file (it comes back when QCalc starts again). Until then the old name was deleted after any answer of the define without an error)
  async function renameDef(kind, d, to, sig, shadow) {
    const fn = kind === 'function';
    const e = await defineAgain(kind, to, sig, fn ? d.expr : d.value, d.temporary, shadow);
    if (e) return { made: false, error: e };
    const r = await Bridge.send('delete_def', { kind, name: d.name });
    if (!r.ok) return { made: true, error: localMessage(r.error) || tr('t.could-not-save-it.8bcc87', 'Could not save it', '保存できませんでした') };
    if (fn) tempFuncs.delete(d.name); // await-ok: after the engine's answer to this renaming, in the order sent
    return { made: true, error: r.saved === false ? deletedNotSaved(d.name) : '' };
  }
  // ((2.3.0, NG-370) a saved variable given another value with := stays saved, with that value: until then it had it only until QCalc was closed, and the old one came back
  // then, though the list showed the new one with no word "temporary")
  async function keepSaved(name) {
    const r = await userDefs(), d = r.ok && r.variables.find((x) => x.name === name);
    const e = d && !d.temporary ? await defineAgain('variable', name, name, d.value, false) : '';
    if (e) toast(e, 4000);
  }
  // ((2.6.0) names that could not be given back to an engine that started again: said, and out of the lists of the page
  Bridge.ownFunctions = () => tempFuncs.entries();
  Bridge.namesGone = (names) => {
    toast(trf('t.no-longer-defined-work-out.5e9278', 'No longer defined: {0}. Work out the line that made it again', '{0} の定義が消えました。定義した行をもう一度計算してください', names.slice(0, 5).join(', ')), 6000);
    Bridge.fresh.defsChanged(); setTimeout(refreshDefined, 0);
  };
  // ((2.3.1, LB-3) which line of the history gave the engine the definition that it has of a name: { h, expr, fn, now }. now: the definition as the engine has it, read with the next
  // list of the names: another one since (typed, changed in Lists, gone with the engine), and it is no more the one of that line
  const lineDefs = definedVars.lines = {
    of: new Map(), // cache-ok: state (the definitions the engine has)
    now: (nm, fn) => { const d = (fn && tempFuncs.get(nm)) || definedVars.made.get((fn ? 'function:' : 'variable:') + nm); return d && (fn && tempFuncs.has(nm) ? d : fn ? d.expr : d.value); },
    // (by: what y = a·a gave y, with what each name in it was then: y/a has one error of a (ER-20). A name in it given a value again ends that)
    keep(nm, h, expr, fn) {
      for (const [, x] of lineDefs.of) if (x.by && x.by.uses.some(([u]) => u === nm)) x.by = null;
      const by = h && !fn ? QalcCore.source.madeBy(String(expr)) : null;
      if (h) lineDefs.of.set(nm, { h, expr: String(expr), fn, now: null, by: by && { body: by.body, uses: by.uses.map((u) => [u, lineDefs.now(u, false)]) } }); else lineDefs.of.delete(nm);
    },
    made(nm) { const x = lineDefs.of.get(nm); return x && x.by && !x.fn && x.now && x.now === lineDefs.now(nm, false) && x.by.uses.every(([u, v]) => v && lineDefs.now(u, false) === v) ? x.by.body : ''; },
    read() { lineDefs.known.ready = true; for (const [nm, x] of lineDefs.of) if (x.now === null) x.now = lineDefs.now(nm, x.fn); },
    // ((2.4.0, G-3) is it a name of the user in the engine now (ready: its names were read once); and the line its definition is of, when that is known)
    known: Object.assign((nm) => definedVars.has(nm) || definedVars.funcs.has(nm) || tempFuncs.has(nm), { ready: false }),
    line(nm) { const x = lineDefs.of.get(nm); return x && x.now !== null && x.now !== undefined && x.now === lineDefs.now(nm, x.fn) ? x : null; },
    has(nm, h) { const x = lineDefs.of.get(nm); return !!x && x.h === h && x.expr === String(h.expr) && x.now !== null && x.now !== undefined && x.now === lineDefs.now(nm, x.fn); },
    // ((2.3.1, HC-1) the text of price := price × price says nothing of its value: after the Undo of an edit above it, it is to be given again, though its text is the same (price stayed
    // that of the edit, in new lines and in lines worked out again, under a history that looked as before)
    forget(names) { for (const nm of names) lineDefs.of.delete(nm); },
    // (a line of the history, edited, worked out again with the one above it, or its definition given to the engine again: the names are read before anything
    // is worked out with them. Until then f(x) := a x edited to a x + 100 left f(3) at 6, in new lines too, and 5 m stayed 5 m after k := 2 was edited to m := 3; LB-1)
    async by(r, expr, sent, h) {
      const d = QalcCore.answer.came(r) ? definitionKept(r, expr, sent, h) : null;
      if (!d) return ''; // (the name it gave a value to; '': none, it was solved or compared)
      Bridge.fresh.defsChanged(); await refreshDefined();
      return d.name;
    },
    saved: (nm) => keepSaved(nm), again: () => refreshDefined(),
    // what the engine has of a name, and given back: false when it had none, or when it cannot be given so (a text or a date, in quotes)
    had(nm, fn) { const d = (fn && tempFuncs.get(nm)) || definedVars.made.get((fn ? 'function:' : 'variable:') + nm) || null; return { fn, d, now: lineDefs.now(nm, fn), near: nearNames.of[nm], temp: fn ? tempFuncs.has(nm) : !!d && !!d.temporary, line: lineDefs.of.get(nm) }; },
    async back(nm, w) {
      if (!w.d) return false;
      if (lineDefs.now(nm, w.fn) === w.now) return true;
      const failed = await defineAgain(w.fn ? 'function' : 'variable', nm, w.d.sig || (w.fn ? nm + '(x)' : nm), w.fn ? w.d.expr : w.d.value, w.temp, true);
      if (w.fn) { if (w.temp) tempFuncs.set(nm, w.d); else tempFuncs.delete(nm); } // await-ok: after the engine's answer to this definition, in the order sent
      else if (w.near !== undefined) { nearNames.of[nm] = w.near; store.persist('qalc.near', nearNames.of); } // await-ok: after the engine's answer to this definition, in the order sent
      Bridge.fresh.defsChanged(); await refreshDefined();
      if (failed || (!w.fn && lineDefs.now(nm, false) !== w.now)) return false;
      if (w.line) lineDefs.of.set(nm, w.line); // await-ok: after the engine's answer to this definition, in the order sent
      return true;
    }
  };
  QalcCore.source.useMade((nm) => lineDefs.made(nm));
  // what these names are now, for an Undo: a name given another value since is not put back over it (R14)
  async function defsNow(kind, ...names) {
    const r = await userDefs();
    return r.ok ? names.map((n) => { const d = r[kind === 'function' ? 'functions' : 'variables'].find((x) => x.name === n); return d ? [d.sig || '', d.expr || d.value] : null; }) : r.error;
  }
  // the Undo of k := 2 and f(x) := …: what the name was before is put back (was), or the name goes
  /** @param {string} kind @param {string} name @param {string} shown @param {any} was */
  const definitionBack = (kind, name, shown, was) => ({ label: tr('t.undo.39fc72', 'Undo', '取り消す'), before: was, now: () => defsNow(kind, name), put: async () => {
    const fn = kind === 'function', old = was && (fn ? was.expr : was.value);
    if (was) {
      const e = await defineAgain(kind, name, was.sig || (fn ? name + '(x)' : name), old, !!was.temporary, true);
      if (e) return e;
    } else {
      const d = await Bridge.send('delete_def', { kind, name });
      if (!d.ok) return localMessage(d.error);
    }
    if (fn && !(was && was.temporary)) tempFuncs.delete(name); // await-ok: after the engine's answer, in the order sent
    invalidateCatalogs();
    await refreshDefined();
    toast(was ? trf('t.is-back-to.9a809e', '{0} is back to {1}', '{0} を元の {1} に戻しました', shown, clip(toDisplay(old), 24)) : trf('t.the-definition-of-was-taken.6f83a1', 'The definition of {0} was undone', '{0} の定義を取り消しました', shown), 2500);
    if (CF.id) formChanged(); else exprChanged();
    return '';
  } });
  const deletedNotSaved = (name) => trf('t.was-deleted-but-this-could.6064ba', '{0} was deleted, but this could not be saved to a file: {0} comes back when QCalc starts again', '{0} を削除しましたが、ファイルに保存できませんでした。QCalc を起動し直すと {0} が戻ります', name);
  function openDefs() {
    const p = panel('defs', tr('t.your-variables-and-functions.b7027d', 'Your variables and functions', '自分の変数と関数'), (p) => {
      const list = el('div', { class: 'dv-list' });
      const vName = el('input', { 'data-bk': 'ident', placeholder: tr('t.e-g-r.68ee7c', 'e.g. r', '例：r'), autocapitalize: 'off' });
      const vVal = el('input', { 'data-bk': 'cunit', 'data-bk-more': 'cm m mm kg g s km/h m/s² e', placeholder: tr('t.e-g-5-cm-2-pi.9fca8a', 'e.g. 5 cm, 2*pi', '例：5 cm、2*pi'), autocapitalize: 'off', 'data-fk': '' });
      const fName = el('input', { 'data-bk': 'ident', placeholder: tr('t.e-g-hyp.69195d', 'e.g. hyp', '例：hyp'), autocapitalize: 'off' });
      const fExpr = el('input', { 'data-bk': 'cfx', placeholder: tr('t.e-g-pi-x-2-arguments-x-y-z.cca422', 'e.g. pi*x^2 (arguments x, y, z)', '例：pi*x^2（引数は x, y, z）'), autocapitalize: 'off', 'data-fk': 'x y z' });
      const addVar = el('button', { class: 'btn primary', text: tr('t.save-variable.ae0baa', 'Save variable', '変数を保存'), 'data-fk-do': tr('t.save.efc007', 'Save', '保存') });
      const addFn = el('button', { class: 'btn primary', text: tr('t.save-function.698270', 'Save function', '関数を保存'), 'data-fk-do': tr('t.save.efc007', 'Save', '保存') });
      p.body.append(listTabs('defs'), list,
        el('div', { class: 'section-title', role: 'heading', 'aria-level': '2', text: tr('t.add-or-change-a-variable.161561', 'Add or change a variable', '変数を追加・変更') }),
        el('div', { class: 'form-row' }, el('label', { text: tr('t.name.709a23', 'Name', '名前') }), vName),
        el('div', { class: 'form-row' }, el('label', { text: tr('t.value-an-expression-is-fine.5b7394', 'Value (an expression is fine)', '値（式も可）') }), vVal), addVar,
        el('div', { class: 'section-title', role: 'heading', 'aria-level': '2', text: tr('t.add-or-change-a-function.1c3ef1', 'Add or change a function', '関数を追加・変更') }),
        el('div', { class: 'form-row' }, el('label', { text: tr('t.name.709a23', 'Name', '名前') }), fName),
        el('div', { class: 'form-row' }, el('label', { text: tr('t.expression.97b695', 'Expression', '式') }), fExpr,
          el('div', { class: 'form-hint', text: tr('t.write-the-arguments-as-x-y.ffaef3', 'Write the arguments as x, y and z. Example: save sqrt(x^2 + y^2) as "hyp", and hyp(3, 4) = 5.', '引数は x, y, z で書きます。例：「hyp」に sqrt(x^2 + y^2) を保存すると hyp(3, 4) = 5。') })), addFn,
        el('div', { class: 'form-hint', text: tr('t.a-tap-on-a-name-puts-it-into.76c7c7', 'A tap on a name puts it into the input field; ⋯ changes, renames or deletes it. What k := 2 or f(x) := … makes is temporary: it is gone when the app is closed. What is saved here stays.', '名前をタップすると入力欄に入ります。⋯ で値の変更・名前の変更・削除ができます。k := 2 や f(x) := … で決めたものは一時的で、アプリを閉じると消えます。ここで保存したものは残ります。') }));
      const defsGen = QalcCore.async.latest('definitions');
      const changed = async () => { invalidateCatalogs(); await refreshDefined(); refresh(); if (CF.id) formChanged(); else exprChanged(); };
      // ⋯ of a variable or a function
      const actions = async (kind, d) => {
        const fn = kind === 'function', shown = fn ? d.sig : d.name;
        const acts = [['val', fn ? tr('t.change-the-expression.c012a7', 'Change the expression', '式を変える') : tr('t.change-the-value.714dd0', 'Change the value', '値を変える')], ['ren', tr('t.rename.d3f4cb', 'Rename', '名前を変える')]];
        if (fn && hasVar(d.expr, 'x') && !hasVar(d.expr, 'z')) acts.push(['graph', tr('t.graph.9a7405', 'Graph', 'グラフ')]);
        if (d.temporary) acts.push(['keep', tr('t.save.efc007', 'Save', '保存')]); // ((2.3.0, NG-366) kept from now on, as one saved with the fields below)
        acts.push(['del', tr('t.delete.f6fdbe', 'Delete', '削除'), 'danger']);
        const k = await sheet(shown + ' = ' + clip(toDisplay(fn ? d.expr : d.value), 60) + (d.temporary ? '  ' + tr('t.temporary.145fc2', '(temporary)', '（一時的）') : ''), acts);
        if (k === 'graph') { graphOf(d.name + (hasVar(d.expr, 'y') ? '(x, y)' : '(x)')); return; }
        if (k === 'keep') {
          const v = fn ? savedForm(d) : d.value, e = (fn && noArgument(v)) || await defineAgain(kind, d.name, d.sig || d.name, v, false);
          if (fn && !e) tempFuncs.delete(d.name); // await-ok: after the engine's answer to this definition, in the order sent
          toast(e || tr('t.saved.c0ae8f', 'Saved', '保存しました'), e ? 4000 : undefined);
          await changed();
          return;
        }
        if (k === 'val') {
          const old = fn ? d.expr : d.value;
          const nv = await promptSheet(fn ? trf('t.expression-of.c1ddd2', 'Expression of {0}', '{0} の式', shown) : trf('t.value-of.16f0c7', 'Value of {0}', '{0} の値', d.name), toDisplay(old), fn ? tr('t.e-g-x-2-1.dc1c14', 'e.g. x^2 + 1', '例：x^2 + 1') : tr('t.e-g-5-cm-2.b9db08', 'e.g. 5 cm, 2 π', '例：5 cm、2 π'), tr('t.change.64fbd9 (edit)', 'Change', '変える'), fn ? 'x y z' : '', fn ? 'cfx' : 'cval');
          if (nv === null || !nv.trim() || normalizeExpr.typed(nv) === old) return;
          const e = (fn && !d.temporary && noArgument(normalizeExpr.typed(nv))) || await defineAgain(kind, d.name, d.sig || d.name, normalizeExpr.typed(nv), d.temporary);
          if (e) { toast(e, 4000); await changed(); return; }
          await changed();
          toast.undo(trf('t.is-now.2b95ad', '{0} is now {1}', '{0} を {1} にしました', shown, clip(nv.trim(), 24)), 6000, { before: old, now: () => defsNow(kind, d.name), undone: trf('t.is-back-to.9a809e', '{0} is back to {1}', '{0} を元の {1} に戻しました', shown, clip(toDisplay(old), 24)),
            put: async () => (await defineAgain(kind, d.name, d.sig || d.name, old, d.temporary, true)) || changed() });
        } else if (k === 'ren') {
          const nn = await promptSheet(trf('t.new-name-of.d60eef', 'New name of {0}', '{0} の新しい名前', shown), d.name, tr('t.e-g-rate.bcc4c3', 'e.g. rate', '例：rate'), tr('t.rename.d3f4cb', 'Rename', '変える'), undefined, 'ident');
          const to = nn === null ? '' : nn.trim();
          if (!to || to === d.name) return;
          if (!QalcCore.names.isName(to)) { toast(tr('t.a-name-is-letters-digits-and.450531', 'A name is letters, digits and _, and does not start with a digit', '名前に使えるのは文字・数字・_ です（数字で始めることはできません）'), 4000); return; }
          if (QalcCore.names.isWord(to)) { toast(localMessage('"' + to + '" is a built-in name and cannot be used'), 4000); return; }
          const all = await userDefs();
          if (all.ok && (fn ? all.functions : all.variables).some((x) => x.name === to)
            && !(await confirmSheet(trf('t.exists-already-replace-it.3d224d', '"{0}" exists already. Replace it?', '「{0}」はすでにあります。置き換えますか？', to), tr('t.replace.a7cf7b', 'Replace', '置き換える')))) return;
          const sig = fn ? to + d.sig.slice(d.sig.indexOf('(')) : to;
          const rn = await renameDef(kind, d, to, sig);
          if (!rn.made) { toast(rn.error, 4500); await changed(); return; }
          await changed();
          if (rn.error) { toast(rn.error, 6000); return; }
          toast.undo(trf('t.is-now-called.de43ef', '{0} is now called {1}', '{0} の名前を {1} にしました', shown, fn ? sig : to), 6000, { before: d, now: () => defsNow(kind, d.name, to), put: async () => {
            const back = await renameDef(kind, Object.assign({}, d, { name: to, sig }), d.name, d.sig || d.name, true);
            if (back.made) await changed();
            return back.error;
          } });
        } else if (k === 'del') {
          const d0 = await Bridge.send('delete_def', { kind, name: d.name });
          if (!d0.ok) { toast(localMessage(d0.error)); return; }
          if (fn) tempFuncs.delete(d.name); // await-ok: after the engine's answer to this deletion, in the order sent
          await changed();
          // ((2.2.0, QRF-40) deleted, but not written to the file: said, as it comes back when QCalc starts again)
          toast.undo(d0.saved === false ? deletedNotSaved(shown) : trf('t.was-deleted.9145e0', '{0} was deleted', '{0} を削除しました', shown), 7000, { before: d, now: () => defsNow(kind, d.name), undone: trf('t.is-back.cc3dd7', '{0} is back', '{0} を元に戻しました', shown),
            put: async () => (await defineAgain(kind, d.name, d.sig || d.name, fn ? d.expr : d.value, d.temporary, true)) || changed() });
        }
      };
      const row = (kind, d, valueText) => {
        const fn = kind === 'function';
        const val = el('span', { class: 'dv-val', text: valueText });
        const main = tapButton({ class: 'dv-main', 'aria-label': trf('t.insert.0888b0', 'Insert {0}', '{0} を入力欄に入れる', fn ? d.name + '()' : d.name) + ' ' + valueText },
          () => useItem(fn ? d.name + '()' : d.name, fn ? 1 : 0));
        main.append(el('span', { class: 'dv-name mono', text: fn ? d.sig : d.name }), val,
          d.temporary ? el('span', { class: 'dv-tag', text: tr('t.temporary.dcdc8b', 'temporary', '一時的') }) : '');
        const more = tapButton({ class: 'icon-btn dv-more', text: '⋯', 'aria-label': trf('t.change-rename-or-delete.dc9a2c', 'Change, rename or delete {0}', '{0} の変更・名前・削除', fn ? d.sig : d.name) }, () => actions(kind, d));
        const r = el('div', { class: 'dv-row', role: 'listitem' }, main, more);
        r.dataset.kind = kind; r.dataset.name = d.name;
        return { node: r, val };
      };
      const refresh = async () => {
        const my = defsGen.next();
        const r = await userDefs();
        if (!defsGen.current(my)) return;
        list.textContent = '';
        if (!r.ok) { list.append(el('div', { class: 'card muted', text: localMessage(r.error) })); return; }
        if (!r.variables.length && !r.functions.length) {
          list.append(el('div', { class: 'card muted dv-empty', text: tr('t.no-variables-or-functions.97a3a8', 'No variables or functions yet. Calculate k := 2 (or f(x) := x^2 + 1) and they are listed here; or save one with the fields below.', 'まだ変数・関数はありません。k := 2（関数は f(x) := x^2 + 1）のように計算すると、ここに表示されます。下の欄で保存することもできます。') }));
        }
        if (r.variables.length) {
          const box = el('div', { role: 'list', 'aria-label': tr('t.variables.ac018d', 'Variables', '変数') });
          list.append(el('div', { class: 'section-title', role: 'heading', 'aria-level': '2', text: trf('t.variables.50b4e6', 'Variables ({0})', '変数（{0}）', r.variables.length) }), box);
          const vals = [];
          for (const v of r.variables) {
            const x = row('variable', v, '= ' + displayText(v.value));
            box.append(x.node);
            vals.push([v, x.val]);
          }
          // the value worked out (2 π ≈ 6.28…, a value that has other names in it), one at a time
          for (const [v, node] of vals) {
            const c = await Bridge.send('calc', { expr: v.name, opts: engineOpts.shown(), timeout: 1500 }); // shown-only: only shown
            if (!defsGen.current(my)) return;
            const k = kindOf(c);
            if (k.kind !== 'value' && k.kind !== 'form') continue; // (its value is only shown beside the definition)
            const flat = (t) => String(t).replace(/[\s\u202f\u2009()]/g, '');
            if (flat(c.result) !== flat(toDisplay(v.value)) && flat(c.result) !== flat(v.value)) node.textContent = '= ' + displayText(v.value) + '  ' + (c.approx ? '≈ ' : '= ') + displayText(clip(c.result, 40));
          }
        }
        if (r.functions.length) {
          const box = el('div', { role: 'list', 'aria-label': tr('t.functions.2b961d', 'Functions', '関数') });
          list.append(el('div', { class: 'section-title', role: 'heading', 'aria-level': '2', text: trf('t.functions.a309aa', 'Functions ({0})', '関数（{0}）', r.functions.length) }), box);
          for (const f of r.functions) box.append(row('function', f, '= ' + displayText(f.expr)).node);
        }
        const nn = noteNames();
        if (nn.length) {
          list.append(el('div', { class: 'section-title', role: 'heading', 'aria-level': '2', text: tr('t.names-in-the-calculation.fb83c4', 'Names in the calculation notes', '計算メモの中の名前') }),
            el('div', { class: 'form-hint dv-note-hint', text: tr('t.these-work-only-in-their.70327d', 'These work only in their memo, not in the calculator. A tap opens the memo there.', 'そのメモの中だけで使える名前で、電卓の変数ではありません。タップするとメモのその行を開きます。') }));
          for (const m of nn) {
            const box = el('div', { role: 'list', 'aria-label': m.title });
            list.append(el('div', { class: 'dv-memo', text: '📝 ' + m.title }), box);
            for (const x of m.names) {
              const b = tapButton({ class: 'dv-main dv-noteline', 'aria-label': trf('t.open-at.fa0527', 'Open “{0}” at {1}', '「{0}」の {1} を開く', m.title, x.name) }, () => { const np = openNotesTool(); if (np.showMemo) np.showMemo(m.id, x.line); });
              b.append(el('span', { class: 'dv-name', text: x.name }), el('span', { class: 'dv-val', text: '= ' + x.expr }));
              box.append(el('div', { class: 'dv-row', role: 'listitem' }, b));
            }
          }
        }
      };
      const save = async (cmd, params, clear) => {
        if (QalcCore.names.isWord(params.name)) { toast(localMessage('"' + params.name + '" is a built-in name and cannot be used')); return; } // (NG-357)
        const r = await saveDefinition(cmd, params);
        if (!r.ok) { toast(localMessage(r.error)); return; }
        const err = (r.messages || []).find((m) => m.type === 'error');
        const said = err ? [] : await Bridge.wordNotes(params.value || params.expr); // (9.8 m/s² with an m of the user's: NG-369)
        toast([err ? localMessage(err.text) : (r.saved === false ? tr('t.set-but-it-could-not-be.d1fee5', 'Set, but it could not be saved to a file', '設定しましたが、ファイルに保存できませんでした') : tr('t.saved.c0ae8f', 'Saved', '保存しました'))].concat(said).join(' · '), said.length ? 6000 : undefined);
        clear.forEach((i) => { i.value = ''; });
        if (cmd === 'define_func') tempFuncs.delete(params.name); // (saved now: no longer temporary) // await-ok: after the engine's answer to this definition, in the order sent
        invalidateCatalogs();
        await refreshDefined();
        refresh();
      };
      addVar.addEventListener('click', () => save('define_var', { name: normalizeExpr(vName.value, true), value: normalizeExpr.typed(vVal.value), timeout: DEF_TIMEOUT }, [vName, vVal]));
      addFn.addEventListener('click', () => { const no = noArgument(normalizeExpr.ofX(fExpr.value)); if (no) toast(no); else save('define_func', { name: normalizeExpr(fName.value, true), expr: normalizeExpr.ofX(fExpr.value), timeout: DEF_TIMEOUT }, [fName, fExpr]); });
      p.refresh = refresh;
    });
    p.refresh();
    return p;
  }
  // the button "Variables n" above the input field: shown when the user has variables or functions
  function updateVarsBtn() {
    const b = $('#varsbtn');
    if (!b) return;
    b.hidden = !defCount;
    b.textContent = trf('t.variables.9ab93c', 'Variables {0}', '変数 {0}', defCount);
    b.setAttribute('aria-label', trf('t.your-variables-and-functions.4da689', 'Your variables and functions ({0})', '自分の変数と関数（{0}）', defCount));
  }
  if ($('#varsbtn')) $('#varsbtn').addEventListener('click', () => { vibrate(); store.persist('qalc.lists.tab', 'defs'); openDefs(); });
  function invalidateCatalogs() {
    // ((2.2.1, the whole review of 12-21, WW-4; stage 3, K4) a new version of the definitions: every kept answer that depends on them (a name
    // in a kept integral, function, surface or solid, or before "(", may mean something else now) is old, and emptied when it is next used
    // (Bridge.fresh.derivedCache). Until WW-4 three of them were not emptied (the solids of revolution, the regions)
    Bridge.fresh.defsChanged();
    refreshDefined(); // (the user's variables may have changed)
    for (const k of Object.keys(catalogs)) delete catalogs[k];
    sugData = null; sugLoading = null; // the suggestions read the lists again when they are needed
    for (const k of ['cat-functions', 'cat-variables', 'cat-units']) {
      const p = panels[k];
      if (!p) continue;
      delete panels[k]; // built again the next time it is opened
      if (panelStack.indexOf(p) < 0) p.node.remove();
      else p.onClose = () => setTimeout(() => p.node.remove(), 300); // still on screen: remove after closing
    }
  }

