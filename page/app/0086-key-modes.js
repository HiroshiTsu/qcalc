  // ------- Simple, Functions, Convert: what the keys and the field are for (KM)
  // ((2.3.0, feature/ui-230, proposal 1, D-122 and D-129) three choices. Functions: the calculator as it was, where everybody
  // starts, those who use QCalc already and a new device. Simple: twenty large keys, as any pocket calculator (AC ( ) % ÷ at the top, ⌫
  // beside the decimal sign), without the row of x , ans and the pages. Convert: the converter of the tools (convertPane, 0470) in the
  // place of the field, typed in with the same keys: the unit, the value, the other unit and its value. The choice is kept (qalc.keymode).
  // A form of calculus, and a line of the history being edited from Convert, need the keys of Functions: they are there meanwhile, and the
  // choice comes back after them (sync))
  // ((2.3.0, feature/mode-title-230, D-168, the owner of 12-24 13:48 "the input screen is narrow") the choice is at the top left, in the place of the name of
  // the app ("Scientific ▾"), and opens a list: the band of three above the keys took 48 px of the history and the field all the time)
  const KM = { isNew: () => false, last: () => null, mode: 'func', now: 'func', box: null, pane: null, btn: null, label: null,
    alt: () => KM.now !== 'func',
    field: () => (KM.now === 'conv' && KM.pane ? KM.pane.field() : null) }; // the box of Convert the keys type into, or null
  const KM_NAMES = () => [['easy', tr('t.simple.de72ea', 'Simple', 'かんたん')], ['func', tr('t.scientific.f828e4 (keys)', 'Scientific', '関数電卓')], ['conv', tr('t.conversion.9151f8', 'Conversion', '換算')]];
  // the one key of the parentheses: ")" when one is open and something is in it, else "(", with × after a value (6÷2(1+2) is read in two ways)
  function kmParen() {
    const f = tgt(), t = f.value.slice(0, f.selectionStart === null ? f.value.length : f.selectionStart);
    let open = 0;
    for (const c of t) open += c === '(' ? 1 : c === ')' ? -1 : 0;
    insert(endsWithValue(t) && !boxSelected(f) ? (open > 0 ? ')' : '×(') : '(', 0, false);
  }
  const KM_KEYS = () => [
    ['AC', { act: 'clear', cls: 'ctl' }], ['( )', { run: kmParen, cls: 'fn', title: tr('t.parentheses.f96271', 'Parentheses', 'かっこ') }], ['%', { ins: '%' }], ['÷', { ins: '÷', op: true, cls: 'op' }],
    ['7'], ['8'], ['9'], ['×', { ins: '×', op: true, cls: 'op' }], ['4'], ['5'], ['6'], ['−', { ins: '−', cls: 'op' }],
    ['1'], ['2'], ['3'], ['+', { ins: '+', op: true, cls: 'op' }], ['0'], ['.'], ['⌫', { act: 'del', cls: 'ctl', repeat: true }], ['=', { act: 'eq', cls: 'eq', plain: 1 }]
  ];
  function kmBuild() {
    if (!KM.btn) {
      KM.btn = tapButton({ class: 'mode-btn', id: 'mode-btn', type: 'button', 'aria-haspopup': 'dialog' }, kmChoose);
      // (the picture of a calculator in the place of the name, when four chips leave no room for it: .bar.modeicon, fitBar)
      KM.label = el('span', { class: 'mode-name' });
      KM.btn.append(KM.label, el('span', { class: 'mode-ico', 'aria-hidden': 'true', html: '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM8.5 7h7M8.5 12h.01M12 12h.01M15.500 12h.01M8.500 16.500h.01M12 16.500h.01M15.500 16.500h.01" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>' }), el('span', { class: 'mode-more', 'aria-hidden': 'true', text: '▾' }));
      document.querySelector('.bar > .title').replaceChildren(KM.btn);
      const saved = store.get('qalc.keymode', 'func');
      KM.mode = saved === 'easy' || saved === 'conv' ? saved : 'func';
    }
    kmSync(true);
  }
  // the first screen of somebody new: one line, the examples, the errands (a tap opens the tool) and the choice of the screen, all in sight at 360 × 740
  // ((2.3.1, FT01) here, with the first screen: it stood with the tools, in app-2.js, which is read after this screen is drawn, and a new user saw the examples alone)
  KM.first = (chips, modes) => [el('div', { class: 'empty-t', html: tr('t.type-and-press-or-tap-one-of.243574', 'Type and press <b>=</b>, or tap one of these', '入力して <b>=</b> を押すか、下から選んでください') }), chips,
    el('div', { class: 'ex-chips first-tasks', role: 'group', 'aria-label': tr('t.tools.4fa8cc', 'Tools', '道具') }, ...[
      ['split', '👥 ' + tr('t.split-the-bill.44f815', 'Split the bill', '割り勘'), () => openToolId('split')], ['date', '📅 ' + tr('t.dates.842b7b', 'Dates', '日付'), () => openToolId('date')],
      ['loan', '🏠 ' + tr('t.loan.36c71e', 'Loan', 'ローン'), () => openToolId('loan')], ['solve', '𝑥 ' + tr('t.solve-equations.c5cff4', 'Solve equations', '方程式を解く'), () => openForm('solve', {})],
      ['tools', '🧰 ' + tr('t.tools.4fa8cc', 'Tools', '道具'), () => QC.give.tools()]
    ].map(([id, text, go]) => tapButton({ class: 'ex-chip ex-open', 'data-task': id, text }, go))), modes];
  // ((2.3.1, D-196) the last line of the first screen: which screen to use, for a new user until the first calculation
  function firstModes(used) {
    if (store.get('qalc.first231', false) !== true) return null;
    if (used) { store.persist('qalc.first231', false); return null; }
    return el('div', { class: 'first-modes', role: 'group', 'aria-label': kmTitle() }, ...KM_NAMES().map(([k, name]) => tapButton({ class: 'first-mode' + (k === KM.now ? ' on' : ''), 'data-mode': k, 'aria-pressed': String(k === KM.now), text: name }, () => kmSet(k))));
  }
  // ((2.3.2, feature/first-232) who installs QCalc now, for the first ten calculations: nobody finds the tools behind ☰ in the first minute. Somebody who uses
  // QCalc already never sees any of it
  KM.isNew = () => {
    if (store.get('qalc.first232', false) !== true) return false;
    const h = KM.last();
    if (h && h.n > 10) { store.persist('qalc.first232', false); return false; }
    return true;
  };
  const kmTitle = () => tr('t.what-the-keys-are-for.14c45b', 'What the keys are for', 'キーの使い方');
  async function kmChoose() {
    const what = { easy: tr('t.large-keys-for-everyday-sums.e977b8', 'large keys for everyday sums', '大きなキーで普段の計算'), func: tr('t.sin-calculus-matrices.126434', '√, sin, calculus, matrices …', '√・sin・微分積分・行列など'), conv: tr('t.units-and-money.2ab49e', 'units and money', '単位とお金') };
    const id = await sheet(kmTitle(), KM_NAMES().map(([k, name]) => ['mode-' + k, (k === KM.now ? '✓ ' : '') + name + ' — ' + what[k], k === KM.now ? 'on' : '']));
    if (id) kmSet(id.slice(5));
  }
  function kmSet(id) {
    QC.wide.close(); // (2.4.0, K-4: the keys chosen are seen)
    if (KM.mode !== id) { KM.mode = id; store.persist('qalc.keymode', id); }
    kmSync();
  }
  // what is on the screen now, from the choice and from what is open. all: the keys were made again
  function kmSync(all) {
    if (!KM.btn) return;
    KM.btn.disabled = !!CF.id; // (a form has the keys of Functions: chosen after it)
    const was = KM.now, now = CF.id || (KM.mode === 'conv' && histEdit) ? 'func' : KM.mode, root = document.documentElement;
    if (now === was && !all) return;
    if (now === 'conv' && !KM.pane) KM.pane = convertPane(document.querySelector('.entry'));
    if (now !== 'func' && document.body.classList.contains('kbd')) toggleKeyboard(false); // (the keyboard of the phone: its ⌨ is in Functions only)
    if (now === 'conv' && kept) releaseKept('clear'); // (the line after = goes back to the history: the field is not in sight)
    const end = histPinned && !QC.start.building;
    KM.now = now;
    root.classList.toggle('km-easy', now === 'easy');
    root.classList.toggle('km-conv', now === 'conv');
    const name = KM_NAMES().find((x) => x[0] === now)[1];
    KM.label.textContent = name; KM.btn.dataset.mode = now;
    KM.btn.setAttribute('aria-label', kmTitle() + tr('t.x.ceca32', ': ', '：') + name);
    if (!all) updateChips(); // (the angle is not in Simple and Convert; the bar fitted)
    for (const b of histEl.querySelectorAll('.first-modes [data-mode]')) { b.classList.toggle('on', b.dataset.mode === now); b.setAttribute('aria-pressed', String(b.dataset.mode === now)); }
    if (KM.pane) KM.pane.show(now === 'conv');
    if (now !== was) QC.fold.screen(); // ((2.5.0, K-8) the keys hidden there or not)
    applyDualKeys(true);
    if (was === 'conv' && now !== 'conv') autosize();
    if (!all) focusExpr();
    if (end) { histEl.scrollTop = histEl.scrollHeight; requestAnimationFrame(() => { if (histPinned) histEl.scrollTop = histEl.scrollHeight; }); } // (not when something else was put in sight meanwhile: the card of what is new, at the start)
  }
  // an expression put into the field, or a page of keys asked for, from another screen: where they are seen
  function kmLeave(easyToo) { if (KM.mode === 'conv' || (easyToo && KM.mode === 'easy')) kmSet('func'); }
