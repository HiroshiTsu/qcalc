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
  // the decimal of a long exact value of the memory, asked once: { of: the value, text: '≈ …' or '= …', '' until it is known }
  const memDec = { of: '', text: '' };
  async function memDecimal(of) {
    memDec.of = of; memDec.text = '';
    const k = await askEngine(of, engineOpts.value({ fraction: 'decimal' }), 3000);
    if (memDec.of !== of || memory !== of || k.kind !== 'value') return; // (another value since, or no number: the exact one stays)
    memDec.text = (k.approx ? '≈ ' : '= ') + clip(displayText(k.last), 24); // await-ok: the value it was asked for is still the one (of)
    showMemory();
  }
  function showMemory() {
    // (own: 4.5±2.3 m, its own ±, as it is typed; (NG-738) \C, the constant of an integral)
    const v = $('#mem-val'), own = QalcCore.value.typedSpread(memory), text = own.replace(/\\(?=C)/g, '');
    // ((2.2.1, CW-1) an approximate value kept with its ± (0.78343051±5E-9): shown ≈ with its digits)
    const pm = own === memory ? QalcCore.value.nearShown(memory) : ''; // ((NG-734) 5.00±0.10 is shown whole; (MK-2) with its unit
    // ((2.2.1, NG-311) an exact value that would be cut (−2499999999999999999999/100…, the head of a fraction) is shown as its decimal; MR puts the whole of it in)
    if (pm) QalcCore.engine.widthsGiven(memory); // (PM-1: this width is the page's, and no ± that a person typed)
    const long = !pm && !!memory && QalcCore.value.moneyShown(memory) === memory && displayText(text).length > 16;
    if (long && memDec.of !== memory) memDecimal(memory);
    const money = QalcCore.value.moneyShown(memory); // (an amount by a rate has more digits than are shown: M ≈ €87.8889)
    if (v) v.textContent = memory ? (money !== memory ? 'M ≈ ' + displayText(money) : pm ? 'M ≈ ' + clip(displayText(pm), 24) : long && memDec.of === memory && memDec.text ? 'M ' + memDec.text : 'M = ' + clip(displayText(text), 24)) : tr('t.m-empty.578f5d', 'M: empty', 'M：空');
  }
  // ((2.2.1, the reviewer's whole review of 12-21, CW-2) the operations of the memory one after another: each starts when the one before it
  // has ended (an M+ adds to the memory as the M+ before it left it; MR puts in the memory as it is then), and MC makes the operations
  // pressed before it old: one still waiting or on its way changes nothing (its answer is dropped). Until then each M+ added to the
  // memory as it was when pressed, and its answer was kept as it came: 1 M+ and 2 M+ at once gave 2, and 5 M+ and MC gave 5 back
  const memQueue = { last: Promise.resolve(), waiting: 0 };
  const memGen = QalcCore.async.latest('memory');
  function memOp(op) {
    if (!proGate('memkeys')) return Promise.resolve();
    if (op === 'MC') { memGen.next(); memory = ''; store.persist('qalc.memory', memory); showMemory(); return Promise.resolve(); }
    const late = Bridge.heldNow(); // ((NG-736) the lines below an edit are worked out again: what #n and ans of it are is read after that, the text of it now)
    let m = null;
    if (op !== 'MR') {
      // (what M+ and M− add: the field as it is when pressed, or else the newest result: memValue)
      m = memValue();
      if (!m.v || m.v.indexOf('□') >= 0) { toast(tr('t.type-a-value-or-calculate.7d2aad', 'Type a value or calculate one first', '先に値を入れるか、計算してください'), 2000); return Promise.resolve(); }
      if (m.error && !late) { toast(m.error, 3500); return Promise.resolve(); }
      { const rest = engineReady ? null : QC.start.rest(); if (rest) { QC.turn.hold(rest); QC.turn.wait(() => memOp(op), op, true, true); return Promise.resolve(); } } // ((2.3.2, item 47) pressed before the engine is there: done then, before what is pressed after it)
      if (!engineReady) { toast(tr('t.the-calculation-engine-is.1d94cc', 'The calculation engine is starting', '計算エンジンを準備中です'), 1500); return Promise.resolve(); }
    }
    const g = memGen.now();
    if (op === 'MR' && !memQueue.waiting) { memRecall(); return Promise.resolve(); } // (nothing on its way: at once)
    memQueue.waiting++;
    memQueue.last = memQueue.last.then(() => (memGen.current(g) ? (op === 'MR' ? memRecall() : late ? Bridge.heldDone().then(() => memAdd(op, m.again(), g)) : memAdd(op, m, g)) : null)).catch(() => {}).then(() => { memQueue.waiting--; });
    return memQueue.last;
  }
  // ((2.3.0, NG-172) the memory and the stack of RPN keep values: arctan(2) of degrees is 63.43 in radians too. The lines of the history know their unit (QalcCore.value.insertText)
  const unitNow = () => String(engineOpts.shown().angle);
  QalcCore.value.unitBy(unitNow);
  const unitTurn = ((was) => () => {
    const now = unitNow(), to = (t) => QalcCore.value.turned(t, was, now), all = (l) => l.map((it) => (it && typeof it.x === 'string' ? Object.assign(it, { x: to(it.x) }) : it));
    if (now === was) return;
    memory = to(memory); store.persist('qalc.memory', memory); all(RPN.stack); rpnSave();
    RPN.undo = RPN.undo.map((t) => { try { return JSON.stringify(all(JSON.parse(t))); } catch (e) { return t; } });
    was = now;
  })(unitNow());
  function memRecall() {
    if (memory) insert(toDisplay(wrapValue(QalcCore.value.typedSpread(memory))), 0, false); else toast(tr('t.the-memory-is-empty.8632ff', 'The memory is empty', 'メモリーは空です'), 1500);
  }
  // ((2.2.2, NG-566) one place for the value that goes into the memory: what = answers to it. A definition is its value, and an answer that lost its digits is worked out again
  // (settleLoss), as = does both: until then x = 3 typed again added 1 (yes, x is 3), and ∫₀¹ x⁴⁰ eˣ dx 0 ± 2048)
  async function memAdd(op, m, g) {
    if (!memGen.current(g)) return;
    if (m.error) { toast(m.error, 3500); return; }
    // ((2.2.1, CW-1) with input: true, the value as a line of the history keeps it (keptValue: its exact form, or an approximate decimal with
    // its ±), not the answer shown; as a preview, which changes nothing (a definition in the field, save(7, "zz"), is not run: the engine
    // says it is deferred, and nothing is added, as before)
    // ((2.2.1, NG-327) 3 km to m: the memory is in m, as in 2.2.0)
    // ((2.2.1, NG-730) d/dx x² where x = 3 is worked out by itself first: in brackets after the memory the engine did not put the 3 in, and the memory was 2x)
    const o = engineOpts.value({ fraction: 'auto' }), old = () => !memGen.current(g);
    const answer = async (expr, refs) => {
      const r0 = await Bridge.send('calc', { expr, opts: o, timeout: 3000, store: false, preview: true, input: true }); // ((2.2.1, HL-2) every decimal place: with 0 of them 255.5 was kept as 255.5±0.05)
      const r = old() ? r0 : await settleLoss(r0, expr, o, 8000, old), err = (r.messages || []).find((q) => q.type === 'error');
      const none = kindOf(r), v = old() || err || !came(r) || none.kind === 'absent' ? '' : r.lossAns && !r.approx ? r.lossAns : await keptValue(r, expr, m.v, o, refs);
      return { v, lost: !!r.lossFail, no: v ? '' : (none.kind === 'absent' && none.why !== 'later' ? Bridge.noAnswer(none.why) : '') || localMessage(r.error || (err && err.text)) };
    };
    // (always by itself first, as = works it out, with more digits where = needs them: ∫₀¹ x⁵⁰ sin x dx in the memory was 3.2E18, for 0.0162…, and 5 °F², 66641 K², was 5 °F², whose 3 times is
    // another value, NG-570. In an empty memory it is that value; beside another a conversion stays what is done to the sum, 3 km to m)
    const ex = QalcCore.value.moneyPlain(QalcCore.asks.unbased(m.ex)), typed = QalcCore.asks.definedAs(ex) || ex, alone = await answer(typed, m.refs);
    if (!memGen.current(g)) return; // ((CW-2) MC meanwhile)
    if (alone.lost) { toast(alone.no, 3500); return; }
    const [first, one, to] = QalcCore.asks.converted(typed), sum = !memory && op === 'M+' && alone.v ? alone
      : await answer(first + '(' + (memory || '0') + ') ' + (op === 'M+' ? '+' : '−') + ' (' + (alone.v && !first && !to ? alone.v : one) + ')' + to, (m.refs || []).concat({ measured: QalcCore.value.measuredText(memory) })), t = sum.v;
    if (!memGen.current(g)) return;
    if (!t) { toast(sum.no || tr('t.could-not-add-it-to-the.bc341e', 'Could not add it to the memory', 'メモリーに足せませんでした'), 2500); return; }
    memory = t;
    store.persist('qalc.memory', memory);
    showMemory();
  }
