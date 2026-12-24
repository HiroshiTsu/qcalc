  // ------- Simple, Functions, Convert: what the keys and the field are for (KM)
  // ((2.3.0, feature/ui-230, proposal 1, D-122 and D-129) three choices above the keys. Functions: the calculator as it was, where everybody
  // starts, those who use QCalc already and a new device. Simple: twenty large keys, as any pocket calculator (AC ( ) % ÷ at the top, ⌫
  // beside the decimal sign), without the row of x , ans and the pages. Convert: the converter of the tools (convertPane, 0470) in the
  // place of the field, typed in with the same keys: the unit, the value, the other unit and its value. The choice is kept (qalc.keymode).
  // A form of calculus, and a line of the history being edited from Convert, need the keys of Functions: they are there meanwhile, and the
  // choice comes back after them (sync))
  const KM = { mode: 'func', now: 'func', box: null, pane: null, seg: null,
    alt: () => KM.now !== 'func',
    field: () => (KM.now === 'conv' && KM.pane ? KM.pane.field() : null) }; // the box of Convert the keys type into, or null
  const KM_NAMES = () => [['easy', tr('t.simple.de72ea', 'Simple', 'かんたん')], ['func', tr('t.functions.2b961d', 'Functions', '関数')], ['conv', tr('t.conversion.9151f8', 'Conversion', '換算')]];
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
    ['1'], ['2'], ['3'], ['+', { ins: '+', op: true, cls: 'op' }], ['0'], ['.'], ['⌫', { act: 'del', cls: 'ctl', repeat: true }], ['=', { act: 'eq', cls: 'eq' }]
  ];
  // the band of the three: the first row of the keypad; on a phone turned sideways under the field, beside the keys, which keep their height
  const kmLow = window.matchMedia('(orientation: landscape) and (min-width: 480px) and (max-height: 599px)');
  function kmPlace() {
    const kp = document.getElementById('keypad');
    if (kmLow.matches) kp.before(KM.seg); else if (KM.seg.parentNode !== kp) kp.prepend(KM.seg);
  }
  function kmBuild() {
    if (!KM.seg) {
      KM.seg = el('div', { class: 'keymodes', id: 'keymodes', role: 'tablist', 'aria-label': tr('t.what-the-keys-are-for.14c45b', 'What the keys are for', 'キーの使い方') });
      for (const [id, name] of KM_NAMES()) {
        const b = el('button', { class: 'kmode', id: 'mode-' + id, type: 'button', role: 'tab', 'aria-label': name }, el('span', { text: name }));
        bindPress(b, () => { vibrate(); kmSet(id); });
        KM.seg.append(b);
      }
      kmLow.addEventListener('change', kmPlace);
      const saved = store.get('qalc.keymode', 'func');
      KM.mode = saved === 'easy' || saved === 'conv' ? saved : 'func';
    }
    kmPlace();
    kmSync(true);
  }
  function kmSet(id) {
    if (KM.mode !== id) { KM.mode = id; store.persist('qalc.keymode', id); }
    kmSync();
  }
  // what is on the screen now, from the choice and from what is open. all: the keys were made again
  function kmSync(all) {
    if (!KM.seg) return;
    const was = KM.now, now = CF.id || (KM.mode === 'conv' && histEdit) ? 'func' : KM.mode, root = document.documentElement;
    if (now === was && !all) return;
    if (now === 'conv' && !KM.pane) KM.pane = convertPane(document.querySelector('.entry'));
    if (now !== 'func' && document.body.classList.contains('kbd')) toggleKeyboard(false); // (the keyboard of the phone: its ⌨ is in Functions only)
    if (now === 'conv' && kept) releaseKept('clear'); // (the line after = goes back to the history: the field is not in sight)
    const end = histPinned;
    KM.now = now;
    root.classList.toggle('km-easy', now === 'easy');
    root.classList.toggle('km-conv', now === 'conv');
    for (const b of KM.seg.children) { const on = b.id === 'mode-' + now; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); }
    if (KM.pane) KM.pane.show(now === 'conv');
    applyDualKeys(true);
    if (was === 'conv' && now !== 'conv') autosize();
    if (!all) focusExpr();
    if (end) { histEl.scrollTop = histEl.scrollHeight; requestAnimationFrame(() => { if (histPinned) histEl.scrollTop = histEl.scrollHeight; }); } // (not when something else was put in sight meanwhile: the card of what is new, at the start)
  }
  // an expression put into the field, or a page of keys asked for, from another screen: where they are seen
  function kmLeave(easyToo) { if (KM.mode === 'conv' || (easyToo && KM.mode === 'easy')) kmSet('func'); }
