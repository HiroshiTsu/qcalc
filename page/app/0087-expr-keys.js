  // ============================================================ the keys for the formulas typed on a panel (2.2.2, feature/expr-keys-222)
  // The owner's request of 12-24 11:41 to 11:47: in a box for a formula on a panel (the 2D and 3D graphs) there was only the phone's
  // keyboard, where ^, =, √ and the signs of mathematics are hard to find. A tap on such a box brings the calculator's own keys (the
  // pages 123, functions, calculus and symbols: the same tables PAGES, the same makeKey) at the bottom of the panel, or, with ⌨, the
  // phone's keyboard with one row of keys above it; the one chosen last is kept (qalc.fieldkeys). ^ and = are first in the row in both
  // and do not scroll away; then the letters of the box (x y, t, θ, z). There = types "="; the key at the bottom right, = on the calculator,
  // has the name of what the panel does with the box ("Draw", "Set"; the review of 12-24 12:06) and does it. ⏎ begins the next formula.
  // The keys type through insert() and action(), as into the box of a calculus form: tgt() is EK.box while the box has the focus.
  // What is typed and what is sent are what they were; the line being typed is shown under the box in mathematical notation.
  const FP_PAGES = ['num', 'fn', 'calc', 'sym'];
  // the signs above the phone's keyboard ("Symbols"): those of formulas, which that keyboard has not or hides
  const FP_SIGNS = [['∫', 'integrate(□)', 'int'], ['Σ', 'sum(□, □, □)', 'sum'], ['∞', '∞'], ['≦', '≦'], ['≧', '≧'], ['≠', '≠'], ['<', '<'], ['>', '>'], ['θ', 'θ'], ['α', 'α'], ['β', 'β'], ['λ', 'λ'], ['²', '²'], ['³', '³'], ['∛', 'cbrt()', 1], ['!', '!'], ['°', '°'], ['±', '±'], ['%', '%']];
  // box: an input or a textarea; o.letters(): the letters to show for it now; o.lines: several formulas, one on each line; o.draw: its "Draw"
  function exprKeys(box, o) {
    box.inputMode = EK.phone() ? 'text' : 'none';
    EK.boxes.push(box);
    box.classList.add('fp-box');
    box.addEventListener('focus', () => { EK.box = box; EK.of = o; showExprKeys(); });
    // (a moment later: the tap that takes the focus away, on "Draw", ends where it began)
    box.addEventListener('blur', () => { EK.box = null; setTimeout(() => { if (!EK.box) hideExprKeys(); }, 260); });
    const now = () => { if (EK.box !== box) return; const h = EK.view.offsetHeight; fpLetters(); fpView(); if (EK.view.offsetHeight !== h) fpRoom(); };
    box.addEventListener('input', now);
    for (const ev of ['keyup', 'pointerup']) box.addEventListener(ev, () => setTimeout(now, 0)); // (the caret in another line)
  }
  // the line of the caret: [from, to]
  function fpLine(box) {
    const v = box.value, p = box.selectionStart === null ? v.length : box.selectionStart, a = v.lastIndexOf('\n', p - 1) + 1, b = v.indexOf('\n', p);
    return [a, b < 0 ? v.length : b];
  }
  // the line being typed in mathematical notation, right under the box (a box in a row, of a range: under the row); nothing while it cannot be read
  function fpView() {
    const box = EK.box, v = EK.view || (EK.view = el('div', { class: 'fp-view', 'aria-hidden': 'true' })), row = EK.of.lines ? box : box.closest('.plot-range, .field-row') || box;
    if (row.nextSibling !== v) row.after(v);
    const [a, b] = fpLine(box), t = box.value.slice(a, b);
    let ok = false;
    try { ok = !!t.trim() && !!window.QMath && drawMath(v, normalizeExpr(t), { richOnly: !EK.of.lines }); } catch (e) { ok = false; }
    if (ok) commaMath(v); else v.textContent = '';
    v.hidden = !ok && !EK.of.lines; // (under a box of formulas its line is kept: the graph under it does not jump at every key)
    v.scrollLeft = box.selectionStart >= b - 1 ? v.scrollWidth : 0;
  }
  const fpKey = (label, o) => {
    const b = makeKey([label, o], label === ','); // ("," is ";" with a decimal comma, as in the row of the calculator)
    b.classList.add('fp-key');
    return b;
  };
  const fpEquals = () => ['=', { ins: '=', op: false, cls: 'op', title: tr('t.equals-sign-for-equations.205cd5', 'Equals sign (for equations)', '等号（方程式用）') }];
  const fpAct = () => { const box = EK.box, b = EK.of.draw; if (box) box.blur(); if (b) b.click(); };
  const fpDo = () => [EK.of.draw ? EK.of.draw.textContent.trim() : tr('t.done.e9b450', 'Done', '完了'), { run: fpAct, cls: 'eq fp-do' }];
  const fpComma = [',', { ins: ', ' }];
  // the keys of a page as they are on the calculator; in the place of = what the panel does, and a key that would leave the panel is a comma
  function fpDefs(pg) {
    return PAGES[pg].map((d) => (d[1] && d[1].act === 'eq' ? fpDo() : d[1] && d[1].act === 'more' ? fpComma : d));
  }
  function fpLetters() {
    const L = EK.of.letters ? EK.of.letters() : [], id = L.join(' ');
    if (EK.nodes.letters.dataset.id === id) return;
    EK.nodes.letters.dataset.id = id;
    EK.nodes.letters.textContent = '';
    for (const l of L) EK.nodes.letters.append(fpKey(l, { ins: l, cls: 'fn' }));
  }
  function fpPage(pg) {
    if (pg) store.persist('qalc.fieldpage', pg);
    const saved = store.get('qalc.fieldpage', 'num'), cur = FP_PAGES.includes(saved) ? saved : 'num', g = EK.nodes.grid;
    for (const t of EK.nodes.tabs.children) { const on = t.dataset.page === cur; t.classList.toggle('on', on); t.setAttribute('aria-selected', String(on)); }
    g.textContent = '';
    g.classList.toggle('fp-flow', cur === 'sym'); // (a low, wide screen: ten keys in a row, the digits as a block; style.css)
    g.setAttribute('aria-label', PAGE_TABS.find((t) => t[0] === cur)[2]);
    for (const d of fpDefs(cur)) g.append(makeKey(d, d === fpComma));
  }
  // the other keyboard, for every box of this kind; the box keeps the focus and its caret
  function fpSwitch() {
    const box = EK.box;
    store.persist('qalc.fieldkeys', EK.phone() ? 'keys' : 'phone');
    for (const x of EK.boxes) x.inputMode = EK.phone() ? 'text' : 'none';
    if (!box) return;
    const s = box.selectionStart, e = box.selectionEnd;
    box.blur();
    setTimeout(() => { box.focus({ preventScroll: true }); box.setSelectionRange(s, e); }, 30);
  }
  function fpBuild() {
    const N = EK.nodes, press = (attrs, run) => { const b = el('button', Object.assign({ type: 'button' }, attrs)); bindPress(b, () => { vibrate(); run(b); }); return b; };
    N.letters = el('div', { class: 'fp-letters' });
    N.more = el('div', { class: 'fp-more' });
    N.first = el('div', { class: 'fp-first' });
    N.sign = press({ class: 'key fn fp-key fp-word', 'aria-expanded': 'false', text: tr('t.symbols.22ad66', 'Symbols', '記号') }, (b) => { const on = N.signs.hidden; N.signs.hidden = !on; b.classList.toggle('on', on); b.setAttribute('aria-expanded', String(on)); fpRoom(); });
    N.back = press({ class: 'key fn fp-key', text: '123', 'aria-label': tr('t.the-keys-of-qcalc.953379', 'The keys of QCalc', 'QCalc のキー') }, fpSwitch);
    N.draw = press({ class: 'key eq fp-key fp-word fp-draw' }, fpAct);
    N.signs = el('div', { class: 'fp-signs', role: 'group', 'aria-label': tr('t.symbols.22ad66', 'Symbols', '記号'), hidden: true });
    N.scroll = el('div', { class: 'fp-scroll' }, N.letters, N.more);
    N.row = el('div', { class: 'fp-row' }, N.first, N.scroll, N.sign, N.back, N.draw);
    N.tabs = el('div', { class: 'pages', role: 'tablist', 'aria-label': tr('t.keys.e5651c', 'Keys', 'キーの種類') });
    for (const id of FP_PAGES) {
      const d = PAGE_TABS.find((t) => t[0] === id), b = press({ class: 'ptab', role: 'tab', 'aria-label': d[2] }, () => fpPage(id));
      b.dataset.page = id;
      b.append(el('span', { class: 'ptab-t', text: d[1] }));
      N.tabs.append(b);
    }
    N.kbd = press({ class: 'tb-toggle', text: '⌨', 'aria-label': tr('t.the-keyboard-of-the-phone.ea4a4f', 'The keyboard of the phone', 'スマホのキーボード') }, fpSwitch);
    N.fold = press({ class: 'kb-fold', text: '⌄', 'aria-label': tr('t.hide-the-keys.a78927', 'Hide the keys', 'キーを隠す') }, () => { if (EK.box) EK.box.blur(); });
    N.tabrow = el('div', { class: 'pages-row' }, N.tabs, N.kbd, N.fold);
    N.grid = el('div', { class: 'grid', role: 'group' });
    return el('section', { class: 'fieldpad', 'aria-label': tr('t.keys-for-the-formula.787c1b', 'Keys for the formula', '式のキー') }, N.signs, N.row, N.tabrow, N.grid);
  }
  // the keys of the row, made again when it is shown (the number format, the language of the keys may be others now)
  function fpRow() {
    const N = EK.nodes, phone = EK.phone(), arrows = [['◀', { act: 'left', repeat: true, cls: 'fn' }], ['▶', { act: 'right', repeat: true, cls: 'fn' }]];
    N.first.textContent = ''; N.more.textContent = ''; N.signs.textContent = '';
    N.first.append(fpKey('^', { ins: '^', cls: 'op', title: KEY_NAMES['xʸ'] }), fpKey(...fpEquals()));
    const sq = ['√', { ins: '√()', back: 1, cls: 'op' }], f = (l, t) => [l, { ins: (t || l) + '()', back: 1, cls: 'fn sm' }];
    // (above the phone's keyboard what it has not in sight; with the calculator's keys under the row, what they have not)
    const keys = phone
      ? [...arrows, ['(', { ins: '(' }], [')', { ins: ')' }], sq, ['π', { ins: 'π', cls: 'op' }], ['÷', { ins: '÷', cls: 'op' }], ['×', { ins: '×', cls: 'op' }], ['−', { ins: '−', cls: 'op' }], fpComma, ['|x|', { ins: 'abs()', back: 1, cls: 'fn sm' }], f('sin'), f('cos'), f('tan'), f('ln'), f('log', 'log10'), ['e', { ins: 'e' }]]
      : [...arrows, ...(EK.of.lines ? [['⏎', { ins: '\n', cls: 'fn', title: tr('t.the-next-formula-a-new-line.db3b15', 'The next formula (a new line)', '次の式（改行）') }]] : []), fpComma];
    for (const d of keys) N.more.append(fpKey(d[0], d[1]));
    for (const [l, t, w] of FP_SIGNS) N.signs.append(fpKey(l, { ins: t, back: w === 1 ? 1 : 0, cls: 'fn' }));
    N.sign.hidden = N.back.hidden = !phone; N.tabrow.hidden = N.grid.hidden = phone;
    if (!phone) N.signs.hidden = true;
    N.letters.dataset.id = ' ';
    fpLetters();
  }
  function showExprKeys() {
    const p = panelStack[panelStack.length - 1];
    if (!p || !p.node.contains(EK.box)) return;
    if (!EK.node) EK.node = fpBuild();
    if (EK.node.parentNode !== p.node) p.node.append(EK.node);
    p.node.classList.add('fp-open');
    EK.node.hidden = false;
    EK.nodes.draw.textContent = EK.of.draw ? EK.of.draw.textContent : '';
    fpRow();
    if (!EK.phone()) fpPage();
    fpView();
    fpRoom();
  }
  // The room: the panel's body gives way to the keys (on a low screen the panel's title too: style.css). The box and the line under it are
  // always in sight, the line drawn smaller when it is high; and what the panel does with them: its button when there is room for it, or
  // else the key of the row
  function fpRoom() {
    const box = EK.box, body = box && box.closest('.panel-body');
    if (!body || !EK.view) return;
    const vv = window.visualViewport, under = vv ? Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop)) : 0, N = EK.nodes;
    EK.node.style.marginBottom = under ? under + 'px' : '';
    const b = body.getBoundingClientRect(), room = b.bottom - b.top - 8, go = EK.of.draw, foot = (x) => (x && x.offsetParent ? x.getBoundingClientRect().bottom : 0);
    let top = box.getBoundingClientRect().top;
    EK.view.style.fontSize = '';
    for (let z = 17; z >= 11 && foot(EK.view) - top > room; z -= 2) EK.view.style.fontSize = z + 'px';
    if (box.offsetHeight > room) top += Math.max(0, box.offsetHeight - room); // (a box higher than the room: its end)
    const both = Math.max(foot(box), foot(EK.view)), end = Math.max(both, foot(go)), all = end - top <= room, to = all ? end : both;
    N.draw.hidden = !EK.phone() || all || !go;
    // (a narrow screen: "Symbols" goes with the keys that scroll, so that some of them are in sight)
    N.back.before(N.sign);
    if (!N.sign.hidden && N.scroll.clientWidth < 100) N.more.before(N.sign);
    if (to > b.bottom - 4) body.scrollTop += to - b.bottom + 4;
    else if (top < b.top + 4) body.scrollTop += top - b.top - 4;
  }
  function hideExprKeys() {
    if (!EK.node || EK.node.hidden) return;
    EK.node.hidden = true;
    EK.view.hidden = true;
    for (const n of document.querySelectorAll('.panel.fp-open')) n.classList.remove('fp-open');
  }
  for (const w of [window, window.visualViewport]) if (w) w.addEventListener('resize', () => { if (EK.box) fpRoom(); });
