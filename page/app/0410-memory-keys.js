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
    row.append(k('MC', tr('Clear the memory', 'メモリーを消す'), 'MC'), k('MR', tr('Insert the memory', 'メモリーを呼び出す'), 'MR'),
      k('M+', tr('Add to the memory', 'メモリーに足す'), 'M+'), k('M−', tr('Subtract from the memory', 'メモリーから引く'), 'M−'),
      el('span', { class: 'mem-val', id: 'mem-val', 'aria-live': 'polite' }));
    showMemory();
  }
  function showMemory() {
    const v = $('#mem-val');
    if (v) v.textContent = memory ? 'M = ' + clip(displayText(memory), 24) : tr('M: empty', 'M：空');
  }
  async function memOp(op) {
    if (!proGate('memkeys')) return;
    if (op === 'MC') { memory = ''; store.set('qalc.memory', memory); showMemory(); return; }
    if (op === 'MR') { if (memory) insert(toDisplay(wrapValue(memory)), 0, false); else toast(tr('The memory is empty', 'メモリーは空です'), 1500); return; }
    const raw = exprEl.value.trim();
    const v = raw ? withoutOpenTo(normalizeExpr(raw)) : (history.length ? insertText(history[history.length - 1]) : '');
    if (!v || v.indexOf('□') >= 0) { toast(tr('Type a value or calculate one first', '先に値を入れるか、計算してください'), 2000); return; }
    if (!engineReady) { toast(tr('The calculation engine is starting', '計算エンジンを準備中です'), 1500); return; }
    const r = await Bridge.send('calc', { expr: '(' + (memory || '0') + ') ' + (op === 'M+' ? '+' : '−') + ' (' + v + ')', opts: Object.assign(engineOpts(), { base: 10 }), timeout: 3000 });
    if (!r.ok || !r.result || r.timeout || (r.messages || []).some((m) => m.type === 'error')) { toast(localMessage(r.error) || tr('Could not add it to the memory', 'メモリーに足せませんでした'), 2500); return; }
    const t = legacyInsertText({ result: r.result, base: 10 });
    if (!t) { toast(tr('Could not add it to the memory', 'メモリーに足せませんでした'), 2500); return; }
    memory = t.replace(/^\((.*)\)$/, '$1');
    store.set('qalc.memory', memory);
    showMemory();
  }

