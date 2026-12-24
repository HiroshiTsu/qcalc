/* QCalc: QC.exprKeys, the keys for the formulas typed in a box of a panel (2.3.0, feature/expr-keys-230), a script of its own (D-056 【３】).
 * The owner's requests of 12-24 11:41 to 11:47: in a box for a formula (the 2D and 3D graphs, the tools) there was only the phone's
 * keyboard, where ^, =, √ and the signs of mathematics are hard to find. A tap on such a box brings the calculator's own keys (the
 * pages 123, functions, calculus and symbols: the same tables, the same makeKey) at the bottom of the panel, or, with ⌨, the phone's
 * keyboard with one row of keys above it; the one chosen last is kept (qalc.fieldkeys). ^ and = are first in the row in both and do
 * not scroll away; then the letters of the box (x y, t, θ, z). There = types "="; the key at the bottom right, = on the calculator, has
 * the name of what the panel does with the box ("Draw", "Set"; the review of 12-24 12:06) and does it. ⏎ begins the next formula.
 * The keys type through insert() and action() of the page, as into the box of a calculus form: the page's tgt() is EK.box while the box
 * has the focus. What is typed and what is sent are what they were; the line being typed is shown under the box in the notation.
 *
 * A box asks for the keys by itself, so that a part of the page takes no name for it:
 *   data-fk="x y z"   on an input or a textarea: its letters ("" none; names with a space in them: a tab between them). Before they are read the box gets the event "fk", to set them anew
 *   data-fk-words     (with data-fk) what is typed is often words or units (a note, 0.9 g/cm³): the phone's keyboard first, with the row above
 *                     it; the choice made there is kept apart (qalc.fieldwords)
 *   data-fk-do        on the button that does what the panel does with the box: the next one after the box, of those nearest around it;
 *                     its value: a shorter name for the key ("Save" for "Save variable")
 *   data-fk-next      (with data-fk) one of several boxes or a cell: the key goes to the next one; "enter": it is Enter in the box
 *   data-fk-one       on a textarea that holds one formula, not one on each line
 * In a sheet from the bottom the keys are under it, and the sheet above them.
 * A formula box without data-fk stops tests/refactor/expr-keys-230.cjs.
 * p: what the page gives: el, tr, store, vibrate, bindPress, makeKey, pages, tabs, names, draw(node, text): the notation, false: unreadable */
(function () {
  const QC = window.QC = window.QC || {};
  QC.exprKeys = function (p) {
    const { el, tr, store, vibrate, bindPress, makeKey } = p;
    let cur = null, was = ''; // the box typed into, and what it held when it was entered
    const EK = { get box() { if (cur && !cur.isConnected) leave(); return cur; }, node: null, nodes: {}, view: null, fresh: false, down: false, phone: (box) => (wordy(box || EK.box) ? store.get('qalc.fieldwords', 'phone') : store.get('qalc.fieldkeys', 'keys')) === 'phone' };
    const FP_PAGES = ['num', 'fn', 'calc', 'sym'];
    // the signs above the phone's keyboard ("Symbols"): those of formulas, which that keyboard has not or hides
    const FP_SIGNS = [['∫', 'integrate(□)', 'int'], ['Σ', 'sum(□, □, □)', 'sum'], ['∞', '∞'], ['≦', '≦'], ['≧', '≧'], ['≠', '≠'], ['<', '<'], ['>', '>'], ['θ', 'θ'], ['α', 'α'], ['β', 'β'], ['λ', 'λ'], ['²', '²'], ['³', '³'], ['∛', 'cbrt()', 1], ['!', '!'], ['°', '°'], ['±', '±'], ['%', '%']];
    const wordy = (box) => !!box && box.dataset.fkWords !== undefined;
    const isBox = (x) => !!x && !!x.dataset && x.dataset.fk !== undefined && !x.disabled && !x.readOnly;
    const lines = () => EK.box.tagName === 'TEXTAREA' && EK.box.dataset.fkOne === undefined;
    // what the panel does with the box: the nearest button marked with data-fk-do
    function doer(box) {
      for (let n = box && box.parentElement; n && n !== document.body; n = n.parentElement) {
        const b = Array.from(n.querySelectorAll('[data-fk-do]')).find((x) => x.offsetParent && box.compareDocumentPosition(x) & Node.DOCUMENT_POSITION_FOLLOWING);
        if (b) return b;
        if (n.matches('.panel, .sheet')) break;
      }
      return null;
    }
    // the box after this one, of those with data-fk-next around it (a table, the sizes of a shape)
    function nextBox(box) {
      for (let n = box.parentElement; n && !n.matches('.panel, .sheet'); n = n.parentElement) {
        const all = Array.from(n.querySelectorAll('[data-fk-next]')).filter((x) => x.offsetParent), i = all.indexOf(box);
        if (i >= 0 && i + 1 < all.length) return all[i + 1];
      }
      return null;
    }
    const doName = (b) => b.dataset.fkDo || b.textContent.trim();
    const hostOf = (box) => box.closest('.panel, .sheet');
    // (a sheet closed with its box still the focused one: no focus goes out of what is made inert)
    const sheet = document.getElementById('sheet');
    if (sheet) new MutationObserver(() => { if (EK.box && sheet.contains(EK.box) && !sheet.classList.contains('open')) EK.box.blur(); }).observe(sheet, { attributes: true, attributeFilter: ['class'] });
    // (before the focus, so that the phone's keyboard does not come up and go)
    const ready = (e) => { if (isBox(e.target)) e.target.inputMode = EK.phone(e.target) ? 'text' : 'none'; };
    document.addEventListener('pointerdown', ready, true);
    // the box is left: what the keys put in is told as a change (the browser tells only of what it put in itself). The keys go a moment
    // later: the tap that takes the focus away, on "Draw", ends where it began
    function leave() {
      const box = cur;
      cur = null;
      if (box && box.isConnected && box.value !== was) box.dispatchEvent(new Event('change', { bubbles: true }));
      setTimeout(() => { if (!cur) hideExprKeys(); }, 260);
    }
    document.addEventListener('change', (e) => { if (e.target === cur) was = cur.value; }, true);
    document.addEventListener('focusin', (e) => {
      if (cur && e.target !== cur) leave();
      if (!isBox(e.target) || !hostOf(e.target)) return;
      ready(e); cur = e.target; was = cur.value; showExprKeys();
    });
    document.addEventListener('focusout', (e) => { if (e.target === cur) leave(); });
    const now = () => { if (!EK.box) return; const h = EK.view.offsetHeight; fpLetters(); fpView(); if (EK.view.offsetHeight !== h) fpRoom(); };
    document.addEventListener('input', (e) => { if (e.target === EK.box) now(); });
    for (const ev of ['keyup', 'pointerup']) document.addEventListener(ev, (e) => { if (e.target === EK.box) setTimeout(now, 0); }); // (the caret in another line)
    // the line of the caret: [from, to]
    function fpLine(box) {
      const v = box.value, p = box.selectionStart === null ? v.length : box.selectionStart, a = v.lastIndexOf('\n', p - 1) + 1, b = v.indexOf('\n', p);
      return [a, b < 0 ? v.length : b];
    }
    // what the line under the box comes after: the row the box is in, or null for a cell of a table (the line is above the keys then)
    function rowOf(box) {
      if (box.closest('td, .st-grid, [data-fk-cells]')) return null;
      let row = box;
      for (let n = box.parentElement; n && !n.matches('.panel-body, .sheet'); n = n.parentElement) {
        const d = getComputedStyle(n);
        if (d.display === 'grid') return null;
        if (n.tagName === 'LABEL' || d.display === 'inline' || (/flex/.test(d.display) && !/column/.test(d.flexDirection))) row = n; else break;
      }
      return row;
    }
    // the line being typed in mathematical notation, right under the box (a box in a row, of a range: under the row); nothing while it cannot be read
    function fpView() {
      const box = EK.box, v = EK.view || (EK.view = el('div', { class: 'fp-view', 'aria-hidden': 'true' })), row = lines() ? box : rowOf(box);
      if (!row) { if (EK.node.firstChild !== v) EK.node.prepend(v); } else if (row.nextSibling !== v) row.after(v);
      const [a, b] = fpLine(box), t = box.value.slice(a, b);
      let ok = false;
      try { ok = !!t.trim() && p.draw(v, t, !lines()); } catch (e) { ok = false; }
      if (!ok) v.textContent = '';
      v.hidden = !ok && !lines(); // (under a box of formulas its line is kept: the graph under it does not jump at every key)
      v.scrollLeft = box.selectionStart >= b - 1 ? v.scrollWidth : 0;
    }
    const fpKey = (label, o) => {
      const b = makeKey([label, o], label === ','); // ("," is ";" with a decimal comma, as in the row of the calculator)
      b.classList.add('fp-key');
      return b;
    };
    const fpEquals = () => ['=', { ins: '=', op: false, cls: 'op', title: tr('t.equals-sign-for-equations.205cd5', 'Equals sign (for equations)', '等号（方程式用）') }];
    function fpAct() {
      const box = EK.box;
      if (!box) return;
      if (box.dataset.fkNext === 'enter') { box.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })); return; }
      const b = doer(box), n = !b && box.dataset.fkNext !== undefined ? nextBox(box) : null;
      if (n) { n.focus(); return; }
      box.blur();
      if (b) b.click();
    }
    const fpName = () => {
      const box = EK.box, b = doer(box);
      if (box.dataset.fkNext === 'enter' || (!b && box.dataset.fkNext !== undefined && nextBox(box))) return tr('t.next.bc9819', 'Next', '次へ');
      return b ? doName(b) : tr('t.done.e9b450', 'Done', '決定');
    };
    const fpDo = () => [fpName(), { run: fpAct, cls: 'eq fp-do' }];
    const fpComma = [',', { ins: ', ' }];
    // the keys of a page as they are on the calculator; in the place of = what the panel does, and a key that would leave the panel is a comma
    function fpDefs(pg) {
      return p.pages[pg].map((d) => (d[1] && d[1].act === 'eq' ? fpDo() : d[1] && d[1].act === 'more' ? fpComma : d));
    }
    function fpLetters() {
      EK.box.dispatchEvent(new CustomEvent('fk'));
      const fk = EK.box.dataset.fk, L = fk.split(fk.includes('\t') ? '\t' : ' ').filter(Boolean), id = L.join('\t');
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
      g.setAttribute('aria-label', p.tabs.find((t) => t[0] === cur)[2]);
      for (const d of fpDefs(cur)) g.append(makeKey(d, d === fpComma));
      fpFit();
    }
    // The name on the key at the bottom right ("Zeichnen", "Desenhar"): whole words only, a new line at a space and never inside a word;
    // smaller letters until it is inside the key. (Until 2.3.0-e a word was broken: "Zeichne/n" on a screen 360 wide)
    function fpFit() {
      const b = EK.nodes.grid.querySelector('.fp-do');
      if (!b || !b.offsetParent) return;
      const r = document.createRange();
      r.selectNodeContents(b);
      b.style.fontSize = '';
      for (let z = parseFloat(getComputedStyle(b).fontSize); z > 6; z -= 0.5) { // num-ok: draw (the size of letters)
        const q = r.getBoundingClientRect();
        if (q.width <= b.clientWidth - 4 && q.height <= b.clientHeight - 4) break;
        b.style.fontSize = (z - 0.5) + 'px';
      }
    }
    // the other keyboard, for every box of this kind; the box keeps the focus and its caret
    function fpSwitch() {
      const box = EK.box;
      store.persist(wordy(box) ? 'qalc.fieldwords' : 'qalc.fieldkeys', EK.phone() ? 'keys' : 'phone');
      if (box) box.inputMode = EK.phone() ? 'text' : 'none';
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
        const d = p.tabs.find((t) => t[0] === id), b = press({ class: 'ptab', role: 'tab', 'aria-label': d[2] }, () => fpPage(id));
        b.dataset.page = id;
        b.append(el('span', { class: 'ptab-t', text: d[1] }));
        N.tabs.append(b);
      }
      N.kbd = press({ class: 'tb-toggle', text: '⌨', 'aria-label': tr('t.the-keyboard-of-the-phone.ea4a4f', 'The keyboard of the phone', 'スマホのキーボード') }, fpSwitch);
      N.fold = press({ class: 'kb-fold', text: '⌄', 'aria-label': tr('t.hide-the-keys.a78927', 'Hide the keys', 'キーを隠す') }, () => { if (EK.box) EK.box.blur(); });
      N.tabrow = el('div', { class: 'pages-row' }, N.tabs, N.kbd, N.fold);
      N.grid = el('div', { class: 'grid', role: 'group' });
      const pad = el('section', { class: 'fieldpad', 'aria-label': tr('t.keys-for-the-formula.787c1b', 'Keys for the formula', '式のキー') }, N.signs, N.row, N.tabrow, N.grid);
      // (the keys come up under the finger or the pointer that tapped the box: what ends there did not begin on a key)
      pad.addEventListener('pointerdown', () => { EK.down = true; }, true);
      for (const ev of ['pointerup', 'click']) pad.addEventListener(ev, (e) => { if (EK.fresh && !EK.down) { e.stopPropagation(); e.preventDefault(); } }, true);
      return pad;
    }
    // the keys of the row, made again when it is shown (the number format, the language of the keys may be others now)
    function fpRow() {
      const N = EK.nodes, phone = EK.phone(), arrows = [['◀', { act: 'left', repeat: true, cls: 'fn' }], ['▶', { act: 'right', repeat: true, cls: 'fn' }]];
      N.first.textContent = ''; N.more.textContent = ''; N.signs.textContent = '';
      N.first.append(fpKey('^', { ins: '^', cls: 'op', title: p.names['xʸ'] }), fpKey(...fpEquals()));
      const sq = ['√', { ins: '√()', back: 1, cls: 'op' }], f = (l, t) => [l, { ins: (t || l) + '()', back: 1, cls: 'fn sm' }];
      // (above the phone's keyboard what it has not in sight; with the calculator's keys under the row, what they have not)
      const keys = phone
        ? [...arrows, ['(', { ins: '(' }], [')', { ins: ')' }], sq, ['π', { ins: 'π', cls: 'op' }], ['÷', { ins: '÷', cls: 'op' }], ['×', { ins: '×', cls: 'op' }], ['−', { ins: '−', cls: 'op' }], fpComma, ['|x|', { ins: 'abs()', back: 1, cls: 'fn sm' }], f('sin'), f('cos'), f('tan'), f('ln'), f('log', 'log10'), ['e', { ins: 'e' }]]
        : [...arrows, ...(lines() ? [['⏎', { ins: '\n', cls: 'fn', title: tr('t.the-next-formula-a-new-line.db3b15', 'The next formula (a new line)', '次の式（改行）') }]] : []), fpComma];
      for (const d of keys) N.more.append(fpKey(d[0], d[1]));
      for (const [l, t, w] of FP_SIGNS) N.signs.append(fpKey(l, { ins: t, back: w === 1 ? 1 : 0, cls: 'fn' }));
      N.sign.hidden = N.back.hidden = !phone; N.tabrow.hidden = N.grid.hidden = phone;
      if (!phone) N.signs.hidden = true;
      N.letters.dataset.id = ' ';
      fpLetters();
    }
    let told = 0;
    // (none in the tests that run the page without a screen)
    const grown = typeof ResizeObserver !== 'function' ? { observe() { }, disconnect() { } } : new ResizeObserver(() => { cancelAnimationFrame(told); told = requestAnimationFrame(() => { if (EK.box) fpRoom(); }); });
    function showExprKeys() {
      const host = hostOf(EK.box);
      const first = !EK.node;
      if (first) EK.node = fpBuild();
      const inSheet = host.classList.contains('sheet'), at = inSheet ? document.body : host;
      if (EK.node.parentNode !== at) at.append(EK.node);
      EK.node.classList.toggle('fp-under', inSheet);
      for (const n of document.querySelectorAll('.fp-open')) if (n !== host) n.classList.remove('fp-open');
      host.classList.add('fp-open');
      if (EK.node.hidden || first) { EK.fresh = true; EK.down = false; setTimeout(() => { EK.fresh = false; }, 500); }
      EK.node.hidden = false;
      EK.nodes.draw.textContent = fpName();
      fpRow();
      if (!EK.phone()) fpPage();
      fpView();
      fpRoom();
      // (an answer that comes above the box, however late, pushes it down: in sight again. Not when the panel is scrolled by hand)
      grown.disconnect();
      const body = EK.box.closest('.panel-body, .sheet');
      if (body) for (const x of [body, ...body.querySelectorAll(':scope > *, :scope > * > *')]) grown.observe(x);
    }
    // The room: the panel's body gives way to the keys (on a low screen the panel's title too: style.css). The box and the line under it are
    // always in sight, the line drawn smaller when it is high; and what the panel does with them: its button when there is room for it, or
    // else the key of the row
    function fpRoom() {
      const box = EK.box, body = box && box.closest('.panel-body, .sheet');
      if (!body || !EK.view) return;
      const vv = window.visualViewport, under = vv ? Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop)) : 0, N = EK.nodes;
      EK.node.style.marginBottom = under ? under + 'px' : '';
      if (body.classList.contains('sheet')) { const h = EK.node.offsetHeight + under; body.style.bottom = h + 'px'; body.style.maxHeight = 'calc(100vh - ' + (h + 8) + 'px)'; }
      const b = body.getBoundingClientRect(), room = b.bottom - b.top - 8, go = doer(box), foot = (x) => (x && x.offsetParent ? x.getBoundingClientRect().bottom : 0);
      let top = box.getBoundingClientRect().top;
      EK.view.style.fontSize = '';
      for (let z = 17; z >= 11 && foot(EK.view) - top > room; z -= 2) EK.view.style.fontSize = z + 'px';
      if (box.offsetHeight > room) top += Math.max(0, box.offsetHeight - room); // (a box higher than the room: its end)
      const both = Math.max(foot(box), foot(EK.view)), end = Math.max(both, foot(go)), all = end - top <= room, to = all ? end : both;
      N.draw.hidden = !EK.phone() || all || !go;
      // (a narrow screen: "Symbols" goes with the keys that scroll, so that some of them are in sight)
      N.back.before(N.sign);
      if (!N.sign.hidden && N.scroll.clientWidth < 100) N.more.before(N.sign);
      if (to > b.bottom - 4) body.scrollTop += Math.min(to - b.bottom + 4, Math.max(0, top - b.top - 4)); // (the box itself first)
      else if (top < b.top + 4) body.scrollTop += top - b.top - 4;
    }
    function hideExprKeys() {
      if (!EK.node || EK.node.hidden) return;
      EK.node.hidden = true;
      grown.disconnect();
      EK.view.hidden = true;
      for (const n of document.querySelectorAll('.fp-open')) n.classList.remove('fp-open');
      if (sheet) sheet.style.bottom = sheet.style.maxHeight = '';
    }
    for (const w of [window, window.visualViewport]) if (w) w.addEventListener('resize', () => { if (EK.box) { fpFit(); fpRoom(); } });
    // AC: the line of the caret only
    EK.clearLine = () => { const f = EK.box, [a, b] = fpLine(f), v = f.value; f.value = v.slice(0, a) + v.slice(b); f.setSelectionRange(a, a); };
    EK.line = fpLine;
    EK.redraw = () => fpPage();
    return EK;
  };
})();
