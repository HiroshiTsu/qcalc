  // -------------------------------------------------------- memory keys
  // M+, M−, MR and MC (1.12.0; setting "Show the memory keys", off at first): a row above the keys.
  // M+ and M− add the value of the expression in the field (or else of the newest result) to the
  // memory, MR puts the memory into the expression, MC clears it. The memory is kept (qalc.memory),
  // in the engine's form, exactly when it can be (1/3 stays 1/3).
  function buildMemRow() {
    let row = $('#memrow');
    if (!row) { row = el('div', { id: 'memrow', class: 'memrow' }); $('#keypad').insertBefore(row, $('#toolbar')); }
    row.hidden = !S.memkeys;
    row.textContent = '';
    if (!S.memkeys) return;
    const k = (label, name, op) => { const b = el('button', { class: 'key mem', type: 'button', text: label, 'aria-label': name }); bindPress(b, () => { vibrate(); memOp(op); }); return b; };
    row.append(k('MC', tr('t.clear-the-memory.4781b7', 'Clear the memory', 'メモリーを消す'), 'MC'), k('MR', tr('t.insert-the-memory.1e3e8a', 'Insert the memory', 'メモリーを呼び出す'), 'MR'),
      k('M+', tr('t.add-to-the-memory.3f7809', 'Add to the memory', 'メモリーに足す'), 'M+'), k('M−', tr('t.subtract-from-the-memory.85e31a', 'Subtract from the memory', 'メモリーから引く'), 'M−'),
      el('span', { class: 'mem-val', id: 'mem-val', 'aria-live': 'polite' }));
    showMemory();
  }
  function showMemory() {
    const v = $('#mem-val');
    // ((2.2.1, CW-1) an approximate value kept with its ± (0.78343051±5E-9): shown ≈ with its digits)
    const pm = /^([^±]*)±[^±]*$/.exec(memory);
    if (v) v.textContent = memory ? (pm ? 'M ≈ ' + clip(displayText(pm[1]), 24) : 'M = ' + clip(displayText(memory), 24)) : tr('t.m-empty.578f5d', 'M: empty', 'M：空');
  }
  async function memOp(op) {
    if (!proGate('memkeys')) return;
    if (op === 'MC') { memory = ''; store.set('qalc.memory', memory); showMemory(); return; }
    if (op === 'MR') { if (memory) insert(toDisplay(wrapValue(memory)), 0, false); else toast(tr('t.the-memory-is-empty.8632ff', 'The memory is empty', 'メモリーは空です'), 1500); return; }
    const raw = exprEl.value.trim();
    const v = raw ? withoutOpenTo(normalizeExpr(raw)) : (history.length ? insertText(history[history.length - 1]) : '');
    if (!v || v.indexOf('□') >= 0) { toast(tr('t.type-a-value-or-calculate.7d2aad', 'Type a value or calculate one first', '先に値を入れるか、計算してください'), 2000); return; }
    if (!engineReady) { toast(tr('t.the-calculation-engine-is.1d94cc', 'The calculation engine is starting', '計算エンジンを準備中です'), 1500); return; }
    // ((2.2.1, CW-1) with input: true, the value as a line of the history keeps it (keptValue: its exact form, or an approximate decimal with
    // its ±), not the answer shown
    const ex = '(' + (memory || '0') + ') ' + (op === 'M+' ? '+' : '−') + ' (' + v + ')';
    const r = await Bridge.send('calc', { expr: ex, opts: Object.assign(engineOpts(), { base: 10 }), timeout: 3000, store: false, preview: false, input: true });
    const t = r.ok && !r.timeout ? keptValue(r, ex, v) : '';
    const err = (r.messages || []).find((m) => m.type === 'error');
    if (!t || err) { toast(localMessage(r.error || (err && err.text)) || tr('t.could-not-add-it-to-the.bc341e', 'Could not add it to the memory', 'メモリーに足せませんでした'), 2500); return; }
    memory = t;
    store.set('qalc.memory', memory);
    showMemory();
  }

