  // ---------------------------------------------------------------- lists
  // "Lists" (1.12.0): the functions, the units and currencies, the constants and the user's own
  // variables and functions, as four tabs above each of the four lists; the last tab used opens.
  const LIST_TABS = [['functions', tr('Functions', '関数')], ['units', tr('Units', '単位・通貨')], ['variables', tr('Constants', '定数')], ['defs', tr('My own', '自分の定義')]];
  function listTabs(active) {
    return el('div', { class: 'seg list-tabs', role: 'tablist', 'aria-label': tr('Lists', '一覧') },
      ...LIST_TABS.map(([k, label]) => tapButton({ class: k === active ? 'on' : '', role: 'tab', 'aria-selected': String(k === active), text: label }, () => {
        if (k === active) return;
        closePanel();
        openLists(k);
      })));
  }
  function openLists(kind) {
    const k = kind || store.get('qalc.lists.tab', 'functions');
    const tab = LIST_TABS.some((t) => t[0] === k) ? k : 'functions';
    store.set('qalc.lists.tab', tab);
    return tab === 'defs' ? openDefs() : openCatalog(tab);
  }

  // (1.15.0) ⋯ "Work it out with other digits": the expression of the line worked out again with 30, 50, 100 or another
  // number of digits, shown in the sheet of the tools' results (into the field, keep it in the history, copy); the
  // precision of the settings and the line stay as they are
  async function recalcWithDigits(h) {
    const i = history.indexOf(h);
    if (i < 0) return;
    const k = await sheet(tr('Work it out with other digits', '桁数を変えて計算し直す'), [30, 50, 100].map((n) => [String(n), trf('{0} digits', '{0} 桁', n)]).concat([['other', tr('Other…', 'その他…')]]));
    if (!k) return;
    let n = Number(k);
    if (k === 'other') {
      const v = await promptSheet(tr('Work it out with other digits', '桁数を変えて計算し直す'), String(Math.max(30, Number(S.precision))), trf('{0} to {1}', '{0}〜{1}', 2, hasPro() ? MAX_PRECISION : FREE_MAX_PRECISION), tr('Calculate', '計算する'), true);
      if (v === null) return;
      n = parseInt(String(v).replace(/[^\d]/g, ''), 10);
    }
    if (!Number.isFinite(n)) return;
    n = Math.max(2, Math.min(MAX_PRECISION, Math.round(n)));
    if (n > maxPrecision()) { proPrompt(tr('A precision above 1000 digits is a QCalc Pro feature', '1000 桁を超える有効桁数は QCalc Pro の機能です'), 'precision'); return; }
    // the settings of now with the digits chosen (as a line edited in place); nothing is defined or kept: a line that
    // defines a value ("a := 2/3") gives its value, a line that defines a function or changes something else is not worked out
    let expr = h.expr;
    const rx0 = refsAt(expr, i, n);
    if (rx0.error) { toast(rx0.error, 3500); return; } // (1.16.0: "#12" of a line that is gone)
    // ((2.0.0, 0-B) the approximate lines it uses worked out again with n digits first, when they can be; the answer the digits that are right)
    if (lineRefs(expr).length) await refineRefs(expr, h.n, n, clock.now() + Math.min(timeLimit() * 1000, 15000), 0);
    const calc = async (e) => { // ((2.1.0, LOW-5) and Giac
      const ex = applyUnc(withAns(e, i, n), h.unc), opts = Object.assign(lineOpts(h), { precision: n });
      return withGiac(ex, opts, timeLimit() * 1000, async () => settleUnc(await Bridge.send('calc', { expr: ex, opts, timeout: timeLimit() * 1000, max_chars: MAX_RESULT }), ex, e, refsAt(e, i, n).approx, n));
    };
    let r = await calc(expr);
    const vd = /^\s*[\p{L}_][\p{L}\p{N}_]*\s*:?=(?!=)\s*(.+)$/su.exec(expr);
    if (r.ok && r.deferred && vd && defName(expr)) { expr = vd[1].trim(); r = await calc(expr); }
    if (!r.ok || r.timeout || !r.result || r.deferred) {
      const err = r.ok ? (r.messages || []).find((m) => m.type === 'error') : null;
      toast(r.deferred ? tr('This line changes something: it is not worked out again here', 'この行は何かを変える式なので、ここでは計算し直せません') : r.timeout ? tr('The time limit was reached', '制限時間を過ぎました') : (localMessage(err ? err.text : r.error) || tr('Could not calculate', '計算できませんでした')), 3500);
      return;
    }
    const plain = displayResult({ result: r.result, approx: r.approx, cmp: r.comparison });
    // (the long number breaks only after a group of digits, as the answers do: a zero-width space after each separator)
    const sep = new RegExp('([' + (NF.group === '.' ? '\\.' : NF.group) + '\u202f])(?=\\d)', 'g');
    await resultSheet(trf('{0} digits:', '{0} 桁：', n), expr, groupText(plain).replace(sep, '$1\u200b'), plain.replace(/^[=≈]\s*/, ''), 600, plain);
  }
