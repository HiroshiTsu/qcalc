  // ---------------------------------------------------------------- lists
  // "Lists" (1.12.0): the functions, the units and currencies, the constants and the user's own
  // variables and functions, as four tabs above each of the four lists; the last tab used opens.
  const LIST_TABS = [['functions', tr('t.functions.2b961d', 'Functions', '関数')], ['units', tr('t.units.127482', 'Units', '単位・通貨')], ['variables', tr('t.constants.0f386d', 'Constants', '定数')], ['defs', tr('t.my-own.95060c', 'My own', '自分の定義')]];
  function listTabs(active) {
    return el('div', { class: 'seg list-tabs', role: 'tablist', 'aria-label': tr('t.lists.57c950', 'Lists', '一覧') },
      ...LIST_TABS.map(([k, label]) => tapButton({ class: k === active ? 'on' : '', role: 'tab', 'aria-selected': String(k === active), text: label }, () => {
        if (k === active) return;
        closePanel();
        openLists(k);
      })));
  }
  function openLists(kind) {
    const k = kind || store.get('qalc.lists.tab', 'functions');
    const tab = LIST_TABS.some((t) => t[0] === k) ? k : 'functions';
    store.persist('qalc.lists.tab', tab);
    return tab === 'defs' ? openDefs() : openCatalog(tab);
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
      const ex = rx.expr, opts = Object.assign(lineOpts(h), { precision: n });
      const work = () => withGiac(ex, opts, timeLimit() * 1000, async () => settleUnc(await Bridge.send('calc', { expr: ex, opts, timeout: timeLimit() * 1000, max_chars: MAX_RESULT }), ex, e, rx.approx, n));
      return own ? own(work) : work();
    };
    let r = await calc(expr);
    const vd = /^\s*[\p{L}_][\p{L}\p{N}_]*\s*:?=(?!=)\s*(.+)$/su.exec(expr);
    if (r.ok && r.deferred && vd && defName(expr)) { expr = vd[1].trim(); r = await calc(expr); }
    const got = kindOf(r);
    if (!came(r)) {
      const err = r.ok ? (r.messages || []).find((m) => m.type === 'error') : null;
      toast(got.kind === 'absent' && got.why === 'later' ? tr('t.this-line-changes-something.143cc5', 'This line changes something: it is not worked out again here', 'この行は何かを変える式なので、ここでは計算し直せません') : got.kind === 'absent' && got.why === 'late' ? tr('t.the-time-limit-was-reached.840c8e', 'The time limit was reached', '制限時間を過ぎました') : (localMessage(err ? err.text : r.error) || tr('t.could-not-calculate.87fa13', 'Could not calculate', '計算できませんでした')), 3500);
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
