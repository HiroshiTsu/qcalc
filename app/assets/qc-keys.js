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
 *
 * ((2.5.0, K-8, D-240) every other box of a panel or a sheet, for a number, a name, a search, has the band above the phone's keyboard too, with "Hide"; a box for a number
 * (inputmode decimal or numeric) may be typed with twenty large keys instead ("Calculator keys" on the band, kept in qalc.fieldnum). Hidden, the bar "Show the keys" is at the bottom
 * of the panel, in the place of the keys and over nothing; the box keeps the focus and its caret, so a keyboard of its own types on. A touch on a box brings the keys back.
 * EK.box is the box the calculator's keys type into; at() any box that has the focus.)
 * ((D-269) A box of a tool that takes no formula has the keys of what goes into it: data-bk="set", one of those of qc-kinds.js. Its signs and letters stand at the left, the digits at the right; "abc"
 * has the letters a to z; ⌨ is the phone's keyboard, with the signs in a row above it, kept for each kind of box (qalc.boxkeys). A new kind is one line of the table there.)
 * In a sheet from the bottom the keys are under it, and the sheet above them.
 * A formula box without data-fk stops tests/refactor/expr-keys-230.cjs.
 * p: what the page gives: el, tr, store, vibrate, bindPress, makeKey, pages, tabs, names, draw(node, text): the notation, false: unreadable */
(function () {
  const QC = window.QC = window.QC || {};
  // the boxes typed with the keys of their kind (qc-kinds.js)
  const PAIRS = { '(': ')', '[': ']', '{': '}', '<': '>' };
  const page = { form: () => ({ dec: '.', group: ',', lang: 'en', ja: false, cur: 'USD' }) }; // (QC.exprKeys below puts that of the page)
  QC.boxKeys = {
    /** the signs of a box, as they stand on its keys */
    signs: (box) => { if (!QC.kinds.own(box)) return []; const k = QC.kinds.of(box, page.form()); return k.signs.concat(k.low); },
    types: (t, box) => QC.kinds.types(t, box, page.form()),
    // what the key t types into box, at the caret or for the selection: around it when it is a pair. A sign with spaces around it (A ∪ B) puts none where one is, nor at the start of a line;
    // a word that comes after a number (円, kg) goes behind a box selected as a whole
    type(box, t) {
      let v = box.value; const K = QC.kinds.own(box) ? QC.kinds.KINDS[box.dataset.bk] : {}, num = K.num;
      let a = box.selectionStart === null ? v.length : box.selectionStart, b = box.selectionEnd === null ? a : box.selectionEnd;
      if (num && a === 0 && b === v.length && QC.kinds.after(t, box)) a = b;
      if (QC.kinds.has(box, 'whole')) { a = 0; b = v.length; }
      let x = QC.boxKeys.types(t, box), back = 0;
      if (K.unit && /^\d$/.test(t) && /[a-zA-Z%]$/.test(v.slice(0, a))) x = ' ' + x; // (3 min, then 30 s)
      if (K.unit && a === b && a > 0 && QC.kinds.after(t)) { const w = QC.kinds.bare(box, v.slice(0, a)); a = w.length; } // (500 g, then kg: 500 kg)
      const sel = a === b || K.unit ? '' : v.slice(a, b);
      if (/^ [−+] $/.test(x) && /(?:^|[([{|=<>≤≥≠+−×÷*/^,;-])\s*$/.test(v.slice(0, a))) x = x.trim(); // (a sign before a number, not between two)
      if (/(?:[([{][)\]}]|<>)$/.test(x)) { x = x.slice(0, -1) + sel + x.slice(-1); back = 1; } else if (sel === '' && /^[)\]}]$/.test(x) && v[a] === x) { box.setSelectionRange(a + 1, a + 1); return; }
      if (x.length > 1 && x[0] === ' ' && !K.unit && (a === 0 || /[\s([{|¬]/.test(v[a - 1]))) x = x.slice(1);
      if (x.length > 1 && x.endsWith(' ') && v[b] === ' ') x = x.slice(0, -1);
      QC.boxKeys.put(box, a, b, x, back);
    },
    // ⌫: the selection, an empty pair, or one letter, whole (𝑥)
    del(box) {
      const v = box.value, a = box.selectionStart, b = box.selectionEnd;
      if (a !== b) QC.boxKeys.put(box, a, b, '', 0);
      else if (a > 0) { const c = Array.from(v.slice(0, a)).pop(); QC.boxKeys.put(box, a - c.length, a + (PAIRS[c] && v[a] === PAIRS[c] ? 1 : 0), '', 0); }
    },
    go(box, d) { const v = box.value, a = d < 0 ? box.selectionStart : box.selectionEnd, c = box.selectionStart !== box.selectionEnd ? a : d < 0 ? a - (Array.from(v.slice(0, a)).pop() || '').length : a + (Array.from(v.slice(a))[0] || '').length; box.setSelectionRange(c, c); },
    put(box, a, b, x, back) { box.value = box.value.slice(0, a) + x + box.value.slice(b); const c = a + x.length - back; box.setSelectionRange(c, c); box.dispatchEvent(new InputEvent('input', { bubbles: true })); }
  };
  QC.exprKeys = function (p) {
    const { el, tr, store, vibrate, bindPress, makeKey } = p;
    page.form = () => { const nf = store.form().nf, lang = document.documentElement.lang; return { dec: nf[0], group: nf.slice(1), lang, ja: lang === 'ja', cur: QC.moneyCode ? QC.moneyCode() : 'USD', today: () => QC.today() }; };
    let cur = null, was = ''; // the box typed into, and what it held when it was entered
    const at = () => { if (cur && !cur.isConnected) leave(); return cur; };
    const EK = { aside: false, get box() { const b = at(); return EK.aside || (b && kind(b) !== 'fk' && EK.phone(b)) ? null : b; }, node: null, nodes: {}, view: null, fresh: false, down: false, phone: (box) => { const b = box || at(), k = b ? kind(b) : 'fk'; return k === 'other' || (k === 'bk' ? boxChoice(b.dataset.bk) : k === 'num' ? store.get('qalc.fieldnum', 'phone') : wordy(b) ? store.get('qalc.fieldwords', 'phone') : store.get('qalc.fieldkeys', 'keys')) === 'phone'; } };
    const boxChoice = (set) => (store.get('qalc.boxkeys', {}) || {})[set] || (QC.kinds.KINDS[set].phone ? 'phone' : 'keys');
    const FP_PAGES = ['num', 'fn', 'calc', 'sym'];
    // the signs above the phone's keyboard ("Symbols"): those of formulas, which that keyboard has not or hides
    const FP_SIGNS = [['∫', 'integrate(□)', 'int'], ['Σ', 'sum(□, □, □)', 'sum'], ['∞', '∞'], ['≦', '≦'], ['≧', '≧'], ['≠', '≠'], ['<', '<'], ['>', '>'], ['θ', 'θ'], ['α', 'α'], ['β', 'β'], ['λ', 'λ'], ['²', '²'], ['³', '³'], ['∛', 'cbrt()', 1], ['!', '!'], ['°', '°'], ['±', '±'], ['%', '%']];
    const wordy = (box) => !!box && box.dataset.fkWords !== undefined;
    // what a box is typed with: 'fk' a formula, 'bk' what a kind of SETS has keys for, 'num' a number (typed with a caret of its own: not type=number), 'other' the phone's keyboard only; '' not a box
    const kind = (x) => {
      if (!x || !x.dataset || x.disabled || x.readOnly || !/^(?:INPUT|TEXTAREA)$/.test(x.tagName)) return '';
      if (x.dataset.fk !== undefined) return 'fk';
      if (QC.kinds.own(x)) return 'bk';
      if (x.tagName === 'INPUT' && !/^(?:text|search|number|tel|url|email)$/.test(x.type)) return '';
      const im = x._im === undefined ? x.inputMode : x._im;
      return im === 'none' ? '' : /^(?:decimal|numeric)$/.test(im) && x.type !== 'number' ? 'num' : 'other';
    };
    const isBox = (x) => kind(x) !== '';
    const lines = () => at().tagName === 'TEXTAREA' && at().dataset.fkOne === undefined;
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
    // (a box for a number: the next one of the panel, in the order they are seen)
    function after(box) {
      if (box.dataset.fkNext !== undefined) return nextBox(box);
      const k = kind(box);
      if (k !== 'num' && k !== 'bk') return null;
      const body = box.closest(k === 'bk' ? '.it-form, .it-tool, .panel-body, .sheet' : '.panel-body, .sheet'), all = body ? Array.from(body.querySelectorAll('input, textarea')).filter((x) => x.offsetParent && (k === 'bk' ? kind(x) !== '' : /^(?:num|bk)$/.test(kind(x)))) : [];
      return all[all.indexOf(box) + 1] || null;
    }
    const doName = (b) => b.dataset.fkDo || b.textContent.trim();
    const hostOf = (box) => box.closest('.panel, .sheet');
    // (a sheet closed with its box still the focused one: no focus goes out of what is made inert)
    const sheet = document.getElementById('sheet');
    if (sheet) new MutationObserver(() => { if (sheet.classList.contains('open')) return; if (at() && sheet.contains(at())) at().blur(); }).observe(sheet, { attributes: true, attributeFilter: ['class'] });
    // (before the focus, so that the phone's keyboard does not come up and go)
    const setMode = (b, keys) => { if (b._im === undefined) b._im = b.dataset.fk !== undefined ? 'text' : b.inputMode; b.inputMode = keys ? 'none' : b._im; };
    const ready = (e) => { if (isBox(e.target) && hostOf(e.target)) setMode(e.target, !EK.phone(e.target)); };
    let touched = null; // (the box touched last)
    const H = QC.fold.box; // (the box whose keys are hidden, and why: the table of qc-fold.js)
    document.addEventListener('pointerdown', (e) => { touched = e.target; ready(e); if (H.at && e.target === H.at) show(); }, true);
    // the box is left: what the keys put in is told as a change (the browser tells only of what it put in itself). The keys go a moment
    // later: the tap that takes the focus away, on "Draw", ends where it began
    function leave() {
      const box = cur;
      cur = null;
      if (box && box.style.maxHeight) box.style.maxHeight = box.style.minHeight = '';
      if (box && box.isConnected && box.value !== was) box.dispatchEvent(new Event('change', { bubbles: true }));
      setTimeout(() => { if (!cur) hideExprKeys(); }, 260);
    }
    const caret = (b) => { try { return [b.selectionStart, b.selectionEnd]; } catch (e) { return [null, null]; } }, setCaret = (b, c) => { try { if (c[0] !== null) b.setSelectionRange(c[0], c[1]); } catch (e) { /* a box without a caret of its own */ } };
    // the keys hidden by hand (the button, a swipe, back; the phone's own way to close its keyboard): the box keeps the focus. false: nothing was there
    function hide(why) {
      const b = at();
      if (!b) return false;
      const c = caret(b);
      H.busy = true; b.blur(); H.hide(b, why === 'phone' ? why : 'box'); setMode(b, true);
      hideExprKeys();
      setTimeout(() => { if (H.at === b && b.isConnected && !cur) { b.focus({ preventScroll: true }); setCaret(b, c); } H.busy = false; }, 30);
      return true;
    }
    function show() {
      const b = H.free();
      noBar();
      if (!b || !b.isConnected) return;
      const c = caret(b);
      H.busy = true; b.blur(); H.busy = false; touched = b;
      setTimeout(() => { b.focus({ preventScroll: true }); setCaret(b, c); }, 30);
    }
    EK.hide = hide;
    function noBar() { if (!EK.bar) return; EK.bar.hidden = true; for (const n of document.querySelectorAll('.fp-hid')) n.classList.remove('fp-hid'); }
    // (the panel or the sheet closed: opened again, its keys are there again)
    const shut = new MutationObserver(() => { const h = H.at && hostOf(H.at); if (h && h.isConnected && h.classList.contains('open')) return; H.free(); noBar(); if (sheet) sheet.style.bottom = ''; shut.disconnect(); });
    // the bar in the place of the keys, at the bottom of the panel (or under the sheet)
    function hiddenBar(host) {
      const inSheet = host.classList.contains('sheet'), to = inSheet ? document.body : host;
      if (EK.bar.parentNode !== to) to.append(EK.bar);
      EK.bar.classList.toggle('fp-under', inSheet);
      shut.disconnect(); shut.observe(host, { attributes: true, attributeFilter: ['class'] });
      EK.bar.hidden = false; host.classList.add('fp-hid'); // (what is pinned at the bottom of the panel stands above the bar)
      if (inSheet) host.style.bottom = EK.bar.offsetHeight + 'px';
    }
    document.addEventListener('change', (e) => { if (e.target === cur) was = cur.value; }, true);
    document.addEventListener('focusin', (e) => {
      if (cur && e.target !== cur) leave();
      if (!isBox(e.target) || !hostOf(e.target)) return;
      if (H.stays(e.target, touched === e.target, !!H.at && hostOf(H.at) === hostOf(e.target))) { setMode(e.target, true); return; } // (the focus without a touch, by Enter, Tab or the page itself: still hidden)
      H.free(); noBar();
      ready(e); cur = e.target; was = cur.value; showExprKeys();
    });
    document.addEventListener('focusout', (e) => { if (e.target === cur) leave(); });
    const now = () => { if (at() && kind(cur) === 'bk') { const was = EK.nodes.names.hidden; bkNames(); if (was !== EK.nodes.names.hidden) fpRoom(); } if (!at() || kind(cur) !== 'fk') return; const h = EK.view.offsetHeight; fpLetters(); fpView(); if (EK.view.offsetHeight !== h) fpRoom(); };
    document.addEventListener('input', (e) => { if (e.target === at()) now(); });
    for (const ev of ['keyup', 'pointerup']) document.addEventListener(ev, (e) => { if (e.target === at()) setTimeout(now, 0); }); // (the caret in another line)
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
      const box = at(), v = EK.view || (EK.view = el('div', { class: 'fp-view', 'aria-hidden': 'true' })), row = lines() ? box : rowOf(box);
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
      const box = at();
      if (!box) return;
      if (box.dataset.fkNext === 'enter') { box.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })); return; }
      const b = doer(box), n = !b ? after(box) : null;
      if (n) { n.focus(); return; }
      box.blur();
      if (b) b.click();
    }
    const fpName = () => {
      const box = at(), b = doer(box);
      if (box.dataset.fkNext === 'enter' || (!b && after(box))) return tr('t.next.bc9819', 'Next', '次へ');
      return b ? doName(b) : tr('t.done.e9b450', 'Done', '決定');
    };
    const fpDo = () => [fpName(), { run: fpAct, cls: 'eq fp-do' }];
    const fpComma = [',', { ins: ', ' }];
    // the keys of a page as they are on the calculator; in the place of = what the panel does, and a key that would leave the panel is a comma
    function fpDefs(pg) {
      return p.pages[pg].map((d) => (d[1] && d[1].act === 'eq' ? fpDo() : d[1] && d[1].act === 'more' ? fpComma : d));
    }
    function fpLetters() {
      at().dispatchEvent(new CustomEvent('fk'));
      const fk = at().dataset.fk, L = fk.split(fk.includes('\t') ? '\t' : ' ').filter(Boolean), id = L.join('\t');
      if (EK.nodes.letters.dataset.id === id) return;
      EK.nodes.letters.dataset.id = id;
      EK.nodes.letters.textContent = '';
      for (const l of L) EK.nodes.letters.append(fpKey(l, { ins: l, cls: 'fn' }));
    }
    // the keys for a number: the digits, the sign, % (or the next line, in a box of several), and on to the next box
    function fpDigits() {
      const g = EK.nodes.grid, many = cur.tagName === 'TEXTAREA';
      g.textContent = ''; g.style.gridTemplateColumns = ''; g.classList.remove('fp-flow', 'bk-num'); g.setAttribute('aria-label', p.tabs[0][2]);
      const del = ['⌫', { act: 'del', cls: 'ctl', repeat: true }], ac = ['AC', { act: 'clear', cls: 'ctl' }];
      for (const d of [['7'], ['8'], ['9'], del, ['4'], ['5'], ['6'], ac, ['1'], ['2'], ['3'], ['−', { ins: '-', cls: 'op' }], ['0'], ['.'],
        many ? ['⏎', { ins: '\n', cls: 'fn', title: tr('t.the-next-formula-a-new-line.db3b15', 'The next formula (a new line)', '次の式（改行）') }] : ['%', { ins: '%' }], fpDo()]) g.append(makeKey(d, false));
      fpFit();
    }
    function fpPage(pg) {
      if (pg) store.persist('qalc.fieldpage', pg);
      const saved = store.get('qalc.fieldpage', 'num'), cur = FP_PAGES.includes(saved) ? saved : 'num', g = EK.nodes.grid;
      for (const t of EK.nodes.tabs.children) { const on = t.dataset.page === cur; t.classList.toggle('on', on); t.setAttribute('aria-selected', String(on)); }
      g.textContent = '';
      g.style.gridTemplateColumns = ''; g.classList.remove('bk-num'); // (those of a kind of box, when such a box was there before)
      g.classList.toggle('fp-flow', cur === 'sym'); // (a low, wide screen: ten keys in a row, the digits as a block; style.css)
      g.setAttribute('aria-label', p.tabs.find((t) => t[0] === cur)[2]);
      for (const d of fpDefs(cur)) g.append(makeKey(d, d === fpComma));
      fpFit();
    }
    // the keys of a kind of box (SETS): its signs at the left, the digits at the right; or the letters. (A narrow screen has them in one block, the digits in a row: style.css)
    let caps = false, abc = false, last = null;
    const bkKey = (label, run, cls, name, repeat) => {
      const b = el('button', { type: 'button', class: 'key bk ' + (cls || ''), 'data-t': label, 'aria-label': name || label, text: label });
      bindPress(b, () => { if (!at()) return; vibrate(); run(at()); if (at() && kind(at()) === 'bk') bkNames(); }, repeat);
      return b;
    };
    const bkName = (t) => {
      if (t === '␣') return tr('t.space.6d8c9b', 'Space', '空白');
      if (t === 'Aᶜ' || t === 'Ā') return tr('t.complement.6d5c9d', 'complement', '補集合');
      const sy = window.QalcCore && window.QalcCore.symbols, s = sy && sy.SYMBOLS.find((x) => x.chars.includes(t));
      return s ? sy.textIn(s.name, document.documentElement.lang) : p.names[t] || t;
    };
    const bkSign = (t) => {
      const c = t === '⏎' ? [t, 'fn', tr('t.a-new-line.19b4f3', 'A new line', '改行')] : t === '.' || t === ',' ? [t === ',' && !kindOf().num ? t : QC.boxKeys.types(t, at()), kindOf().num ? '' : 'fn', bkName(t)]
        : t === 'today' ? [tr('t.today.24345a', 'Today', '今日'), 'fn sm', tr('t.today.24345a', 'Today', '今日')]
          : [t === '{}' ? '{ }' : t === '()' ? '( )' : /\(\)$/.test(t) ? t.slice(0, -1) : t, /^[A-Za-z]$/.test(t) ? '' : t.length > 2 ? 'fn sm' : 'fn', bkName(t)];
      const b = bkKey(c[0], (x) => QC.boxKeys.type(x, t), c[1], c[2]); b.dataset.t = t; return b;
    };
    const kindOf = () => QC.kinds.of(at(), page.form());
    // (a phone turned: three rows, and the keys after the digits beside them)
    const flat = () => window.innerHeight <= 520 && window.innerWidth >= 600;
    function bkPage() {
      const N = EK.nodes, g = N.grid, K = kindOf(), low = flat();
      if (last !== at()) { last = at(); if (QC.kinds.has(last, 'abc1')) { abc = true; caps = false; } else if (K.whole) abc = false; }
      if (!K.abc) abc = false;
      const del = bkKey('⌫', (x) => QC.boxKeys.del(x), 'ctl', p.names['⌫'], true), left = bkKey('◀', (x) => QC.boxKeys.go(x, -1), 'fn', p.names['◀'], true), right = bkKey('▶', (x) => QC.boxKeys.go(x, 1), 'fn', p.names['▶'], true), act = bkKey(fpName(), fpAct, 'eq fp-do');
      for (const b of N.btabs.children) { const on = (b.dataset.page === 'abc') === abc; b.classList.toggle('on', on); b.setAttribute('aria-selected', String(on)); }
      g.textContent = ''; g.classList.add('fp-flow'); N.quick.textContent = '';
      N.btabs.hidden = !K.abc; N.quick.hidden = K.abc;
      g.setAttribute('aria-label', abc ? tr('t.letters.6a37a6', 'Letters', '文字') : tr('t.symbols.22ad66', 'Symbols', '記号'));
      const wide = g.clientWidth || window.innerWidth - 16, rows = (n) => { g.style.gridTemplateColumns = 'repeat(' + n + ', minmax(0, 1fr))'; }, most = Math.floor((wide + 5) / 48); // num-ok: draw (how many keys go in a row)
      g.classList.toggle('bk-num', K.num);
      if (abc) {
        const cols = low ? 11 : Math.min(7, most);
        rows(cols);
        const type = (t) => () => QC.boxKeys.put(at(), at().selectionStart, at().selectionEnd, t, 0), up = bkKey('⇧', () => { caps = !caps; bkPage(); }, 'fn' + (caps ? ' on' : ''), tr('t.capital-letters.f04fd8', 'Capital letters', '大文字'));
        up.setAttribute('aria-pressed', String(caps));
        g.append(...Array.from('abcdefghijklmnopqrstuvwxyz', (c) => { const t = caps ? c.toUpperCase() : c; return bkKey(t, type(t), ''); }), up, ...(at().tagName === 'TEXTAREA' ? [bkSign('⏎')] : []), bkSign('␣'), left, right, del, act);
        const over = (g.children.length - 1) % cols; if (over) act.style.gridColumn = 'span ' + Math.min(3, cols - over); // (what is left of the last row: "Speichern" had one key's width)
      } else {
        const D = Array.from('7894561230', (t) => (!K.digits.includes(t) ? el('span') : bkKey(t, (x) => QC.boxKeys.type(x, t), 'bk-d'))), L = K.low.map(bkSign), pad = el('div', { class: 'bk-r' });
        while (L.length < 2) L.push(el('span'));
        if (K.whole) { const cols = low ? 8 : 4; rows(cols); g.append(...K.signs.map(bkSign), del, act); act.style.gridColumn = 'span 2'; fpFit(); return; }
        pad.append(...(low ? [...D.slice(0, 3), del, left, right, ...D.slice(3, 6), D[9], ...L, ...D.slice(6, 9), act] : [...D.slice(0, 3), del, ...D.slice(3, 6), left, ...D.slice(6, 9), right, D[9], ...L, act]));
        const n = K.signs.length, wr = low ? 6 : 4, hr = low ? 3 : 4, signs = K.signs.map(bkSign);
        if (K.num) { // (the signs in the row of ⌨ when they are few, or else in rows of their own over the digits)
          const row = !K.abc && n > 0 && n * 48 <= N.quick.clientWidth + 5;
          rows(row || !n ? 1 : Math.min(n, most));
          if (row) N.quick.append(...signs); else g.append(...signs);
          pad.style.gridColumn = '1 / -1';
        } else { // (at the left of the digits, and over them what has no place there)
          const cols = low ? most : Math.min(7, most), over = Math.ceil(Math.max(0, n - (cols - wr) * hr) / cols);
          rows(cols);
          pad.style.gridColumn = (cols - wr + 1) + ' / -1'; pad.style.gridRow = (over + 1) + ' / span ' + hr;
          g.append(...signs);
        }
        g.append(pad);
      }
      fpFit();
    }
    // The name on the key at the bottom right ("Zeichnen", "Desenhar"): whole words only, a new line at a space and never inside a word;
    // smaller letters until it is inside the key. (Until 2.3.0-e a word was broken: "Zeichne/n" on a screen 360 wide)
    function fpFit() {
      QC.give.tabs(EK.nodes.tabs);
      // (the signs of a kind of box, with large letters: as wide as the key)
      const wide = document.createRange();
      for (const k of EK.node.querySelectorAll(':is(.grid, .bk-quick) .key.bk:not(.fp-do)')) {
        k.style.fontSize = ''; wide.selectNodeContents(k);
        const w = wide.getBoundingClientRect().width, room = k.clientWidth - 4;
        if (w > room && room > 0) k.style.fontSize = (20 * room / w) * (k.classList.contains('sm') ? 0.7 : 1) + 'px';
      }
      const b = EK.nodes.grid.querySelector('.fp-do');
      if (!b || !b.offsetParent) return;
      const r = document.createRange();
      r.selectNodeContents(b);
      b.style.fontSize = b.style.letterSpacing = '';
      for (let z = parseFloat(getComputedStyle(b).fontSize); z > 3.5; z -= 0.5) { // num-ok: draw (the size of letters)
        b.style.letterSpacing = z < 11.5 ? '-.035em' : ''; // (Comprobar, Enregistrer on a screen 320 wide: 9 px since the last column is as wide as the others; EK14)
        const q = r.getBoundingClientRect();
        if (q.width <= b.clientWidth - (z < 11.5 ? 1 : 4) && q.height <= b.clientHeight - 4) break;
        b.style.fontSize = (z - 0.5) + 'px';
      }
    }
    // the other keyboard, for every box of this kind; the box keeps the focus and its caret
    function fpSwitch() {
      const box = at();
      if (!box) return;
      if (kind(box) === 'bk') store.persist('qalc.boxkeys', Object.assign({}, store.get('qalc.boxkeys', {}), { [box.dataset.bk]: EK.phone() ? 'keys' : 'phone' }));
      else store.persist(kind(box) === 'num' ? 'qalc.fieldnum' : wordy(box) ? 'qalc.fieldwords' : 'qalc.fieldkeys', EK.phone() ? 'keys' : 'phone');
      setMode(box, !EK.phone());
      const c = caret(box);
      box.blur(); touched = box;
      setTimeout(() => { box.focus({ preventScroll: true }); setCaret(box, c); }, 30);
    }
    function fpBuild() {
      const N = EK.nodes, press = (attrs, run) => { const b = el('button', Object.assign({ type: 'button' }, attrs)); bindPress(b, () => { vibrate(); run(b); }); return b; };
      N.letters = el('div', { class: 'fp-letters' });
      N.more = el('div', { class: 'fp-more' });
      N.first = el('div', { class: 'fp-first' });
      N.sign = press({ class: 'key fn fp-key fp-word', 'aria-expanded': 'false', text: tr('t.symbols.22ad66', 'Symbols', '記号') }, (b) => { const on = N.signs.hidden; N.signs.hidden = !on; b.classList.toggle('on', on); b.setAttribute('aria-expanded', String(on)); fpRoom(); });
      // the band above the phone's keyboard, and above the keys for a number: the other keys, the grip, "Hide"
      N.sw = press({ class: 'kbar-sw' }, fpSwitch);
      N.band = el('div', { class: 'kbar' }, N.sw, QC.fold.grip());
      N.draw = press({ class: 'key eq fp-key fp-word fp-draw' }, fpAct);
      N.signs = el('div', { class: 'fp-signs', role: 'group', 'aria-label': tr('t.symbols.22ad66', 'Symbols', '記号'), hidden: true });
      N.scroll = el('div', { class: 'fp-scroll' }, N.letters, N.more);
      N.row = el('div', { class: 'fp-row' }, N.first, N.scroll, N.sign, N.draw);
      N.tabs = el('div', { class: 'pages', role: 'tablist', 'aria-label': tr('t.keys.e5651c', 'Keys', 'キーの種類') });
      for (const id of FP_PAGES) {
        const d = p.tabs.find((t) => t[0] === id), b = press({ class: 'ptab', role: 'tab', 'aria-label': d[2] }, () => fpPage(id));
        b.dataset.page = id;
        b.append(el('span', { class: 'ptab-t', text: d[1] }));
        N.tabs.append(b);
      }
      N.btabs = el('div', { class: 'pages', role: 'tablist', 'aria-label': tr('t.keys.e5651c', 'Keys', 'キーの種類') });
      for (const [id, t] of [['set', tr('t.symbols.22ad66', 'Symbols', '記号')], ['abc', 'abc']]) {
        const b = press({ class: 'ptab', role: 'tab', 'aria-label': id === 'abc' ? tr('t.letters.6a37a6', 'Letters', '文字') : t }, () => { abc = id === 'abc'; bkPage(); });
        b.dataset.page = id; b.append(el('span', { class: 'ptab-t', text: t })); N.btabs.append(b);
      }
      N.quick = el('div', { class: 'bk-quick', role: 'group', 'aria-label': tr('t.symbols.22ad66', 'Symbols', '記号') });
      N.kbd = press({ class: 'tb-toggle', text: '⌨', 'aria-label': tr('t.the-keyboard-of-the-phone.ea4a4f', 'The keyboard of the phone', 'スマホのキーボード') }, fpSwitch);
      N.fold = QC.fold.button(hide);
      N.tabrow = el('div', { class: 'pages-row' }, N.tabs, N.btabs, N.quick, N.kbd);
      N.grid = el('div', { class: 'grid', role: 'group' });
      N.names = el('div', { class: 'bk-names', role: 'group', 'aria-label': tr('t.names-already-typed.917e20', 'Names already typed', '打った名前'), 'data-id': '', hidden: true });
      N.ans = el('div', { class: 'fp-view fp-ans', 'aria-hidden': 'true', hidden: true });
      const pad = el('section', { class: 'fieldpad', 'aria-label': tr('t.keys-for-the-formula.787c1b', 'Keys for the formula', '式のキー') }, N.ans, N.names, N.band, N.signs, N.row, N.tabrow, N.grid);
      // (the keys come up under the finger or the pointer that tapped the box: what ends there did not begin on a key)
      pad.addEventListener('pointerdown', () => { EK.down = true; }, true);
      for (const ev of ['pointerup', 'click']) pad.addEventListener(ev, (e) => { if (EK.fresh && !EK.down) { e.stopPropagation(); e.preventDefault(); } }, true);
      QC.fold.swipes(pad, '.kbar, .pages-row', () => false, hide);
      EK.bar = QC.fold.bar(show); EK.bar.classList.add('fp-bar'); QC.fold.swipes(EK.bar, '.kb-bar', () => true, show);
      return pad;
    }
    // (D-274) a key of the row of a box with the calculator's keys and a kind of its own: a function with its brackets, a unit after a space, the next cell
    const MOVE = { '↑': [0, -1], '↓': [0, 1], '←': [-1, 0], '→': [1, 0] };
    function calcSign(t) {
      if (MOVE[t]) { const b = bkKey(t, () => toCell(MOVE[t]), 'fn', bkName(t)); b.classList.add('fp-key'); return b; }
      if (t === '=') return fpKey(...fpEquals());
      if (t === ',' && at().dataset.bk === 'cell') { const g = page.form().group; return fpKey(/\s/.test(g) ? '␣' : g, { ins: g, title: p.names[','] }); } // (1,234: the sign between thousands)
      if (t === ',') return fpKey(...fpComma);
      if (t === '|x|') return fpKey(t, { ins: 'abs()', back: 1, cls: 'fn sm' });
      if (t === 'log') return fpKey(t, { ins: 'log10()', back: 1, cls: 'fn sm' });
      if (t === '⏎') return fpKey('⏎', { ins: '\n', cls: 'fn', title: tr('t.the-next-formula-a-new-line.db3b15', 'The next formula (a new line)', '次の式（改行）') });
      if (window.QalcCore.functions.BARE_NAMES.includes(t)) return fpKey(t, { ins: t + '()', back: 1, cls: 'fn sm' });
      const w = t.replace(/␣/g, ' ');
      return fpKey(w, { ins: t === 'to' ? ' to ' : /^[A-Za-zµΩ]/.test(t) && t !== 'e' ? ' ' + w : w, cls: 'fn' + (t.length > 2 ? ' sm' : '') });
    }
    // the cell beside this one: the nearest in that direction
    function toCell([dx, dy]) {
      const b = at(), body = b && b.closest('.panel-body, .sheet'), r = b && b.getBoundingClientRect();
      if (!body) return;
      let best = null, d = Infinity;
      for (const x of body.querySelectorAll('input[data-bk="cell"], input[data-fk-next]')) {
        const q = x.getBoundingClientRect(); if (x === b || !x.offsetParent) continue;
        const along = dx ? (dx > 0 ? q.left - r.right : r.left - q.right) : (dy > 0 ? q.top - r.bottom : r.top - q.bottom), side = dx ? Math.min(q.bottom, r.bottom) - Math.max(q.top, r.top) : Math.min(q.right, r.right) - Math.max(q.left, r.left);
        if (along > -2 && side > 4 && along < d) { d = along; best = x; }
      }
      if (best) { touched = best; best.focus(); }
    }
    // the keys of the row, made again when it is shown (the number format, the language of the keys may be others now)
    function fpRow() {
      const N = EK.nodes, phone = EK.phone(), k = kind(cur), own = k === 'fk' || k === 'bk', arrows = [['◀', { act: 'left', repeat: true, cls: 'fn' }], ['▶', { act: 'right', repeat: true, cls: 'fn' }]];
      N.first.textContent = ''; N.more.textContent = ''; N.signs.textContent = '';
      N.first.append(fpKey('^', { ins: '^', cls: 'op', title: p.names['xʸ'] }), fpKey(...fpEquals()));
      const sq = ['√', { ins: '√()', back: 1, cls: 'op' }], f = (l, t) => [l, { ins: (t || l) + '()', back: 1, cls: 'fn sm' }];
      // (above the phone's keyboard what it has not in sight; with the calculator's keys under the row, what they have not)
      const keys = phone
        ? [...arrows, ['(', { ins: '(' }], [')', { ins: ')' }], sq, ['π', { ins: 'π', cls: 'op' }], ['÷', { ins: '÷', cls: 'op' }], ['×', { ins: '×', cls: 'op' }], ['−', { ins: '−', cls: 'op' }], fpComma, ['|x|', { ins: 'abs()', back: 1, cls: 'fn sm' }], f('sin'), f('cos'), f('tan'), f('ln'), f('log', 'log10'), ['e', { ins: 'e' }]]
        : [...arrows, ...(lines() ? [['⏎', { ins: '\n', cls: 'fn', title: tr('t.the-next-formula-a-new-line.db3b15', 'The next formula (a new line)', '次の式（改行）') }]] : []), fpComma];
      const calc = k === 'fk' && QC.kinds.has(cur, 'calc');
      if (calc && !phone) for (const t of kindOf().signs) N.more.append(calcSign(t));
      if (calc && phone) for (const t of kindOf().signs) if (!/^[↑↓←→⏎=,]$|^[a-z]{1,3}$/.test(t)) N.more.append(calcSign(t));
      if (k === 'bk') { const K = kindOf(); for (const t of K.signs.concat(K.low)) if (!/^[␣⏎.]$|^[A-Za-z]$/.test(t)) { /* (the letters are on the phone's keyboard) */ const b = bkSign(t); b.classList.add('fp-key'); N.more.append(b); } } else for (const d of calc && !phone ? arrows : keys) N.more.append(fpKey(d[0], d[1]));
      for (const [l, t, w] of FP_SIGNS) N.signs.append(fpKey(l, { ins: t, back: w === 1 ? 1 : 0, cls: 'fn' }));
      N.first.hidden = k === 'bk' || (calc && !phone && !QC.kinds.has(cur, 'eqs')); N.letters.hidden = k === 'bk'; N.tabs.hidden = k === 'bk'; N.btabs.hidden = N.quick.hidden = k !== 'bk'; if (k === 'bk') N.draw.hidden = true;
      N.sign.hidden = !phone || k === 'bk'; N.row.hidden = !own || (k === 'bk' && !phone); N.tabrow.hidden = phone || !own; N.grid.hidden = phone; N.band.hidden = !phone && own; (N.band.hidden ? N.tabrow : N.band).append(N.fold); N.band.classList.remove('tight');
      N.sw.hidden = k === 'other'; N.sw.textContent = phone ? tr('t.calculator-keys.416b2e', 'Calculator keys', '電卓のキー') : tr('t.phone-keyboard.7b9bfa', 'Phone keyboard', 'スマホのキー');
      EK.node.classList.toggle('fp-num', k === 'num'); EK.node.classList.toggle('fp-bk', k === 'bk'); EK.node.classList.toggle('fp-band', phone && k !== 'fk'); // (the band alone: the phone's keyboard is under it, and back is the phone's)
      if (!phone) N.signs.hidden = true;
      N.letters.dataset.id = ' ';
      if (k === 'fk') fpLetters();
    }
    let told = 0;
    const grown = typeof ResizeObserver !== 'function' ? { observe() {}, disconnect() {} } : new ResizeObserver(() => { cancelAnimationFrame(told); told = requestAnimationFrame(() => { if (at()) fpRoom(); }); });
    function showExprKeys() {
      const host = hostOf(at());
      const first = !EK.node;
      if (first) { EK.node = fpBuild(); }
      const inSheet = host.classList.contains('sheet'), home = inSheet ? document.body : host;
      if (EK.node.parentNode !== home) home.append(EK.node);
      EK.node.classList.toggle('fp-under', inSheet);
      for (const n of document.querySelectorAll('.fp-open')) if (n !== host) n.classList.remove('fp-open');
      host.classList.add('fp-open');
      if (EK.node.hidden || first) { EK.fresh = true; EK.down = false; setTimeout(() => { EK.fresh = false; }, 500); }
      EK.node.hidden = false;
      EK.nodes.draw.textContent = fpName();
      fpRow();
      const fk = kind(cur) === 'fk', band = EK.nodes.band;
      if (!band.hidden && EK.nodes.sw.offsetWidth + EK.nodes.fold.offsetWidth + 6 > band.clientWidth) band.classList.add('tight'); // (large letters: the pictures give their room to the words)
      if (!EK.phone()) { if (fk) fpPage(); else if (kind(cur) === 'bk') bkPage(); else fpDigits(); } host.classList.toggle('fp-ownsigns', kind(cur) === 'bk'); // (the row of signs of the tool: the same are on the keys, or above the phone's)
      bkNames(); if (fk) fpView(); else if (EK.view) EK.view.hidden = true;
      low = [window.innerWidth, window.innerHeight];
      fpRoom();
      // (an answer that comes above the box, however late, pushes it down: in sight again. Not when the panel is scrolled by hand)
      grown.disconnect(); answers.disconnect();
      const body = at().closest('.panel-body, .sheet');
      if (body) for (const x of [body, ...body.querySelectorAll(':scope > *, :scope > * > *')]) grown.observe(x);
      if (body && kind(cur) === 'bk') answers.observe(body, { childList: true, characterData: true, subtree: true });
    }
    // ((D-269) the answer of the tool in one line above the keys, while the answer itself is not in sight (a low screen))
    function bkAnswer(box, b) {
      const v = EK.nodes.ans, home = box.closest('.it-form, .it-tool, .panel-body');
      const a = kind(box) === 'bk' && home ? Array.from(home.querySelectorAll('.it-ans')).find((x) => x.offsetParent) : null, r = a && a.getBoundingClientRect();
      v.hidden = !r || (r.top >= b.top && Math.min(r.bottom, r.top + 40) <= b.bottom + (v.hidden ? 0 : v.offsetHeight + 5));
      if (!v.hidden) { v.textContent = ''; v.append(...Array.from(a.cloneNode(true).childNodes)); for (const x of v.querySelectorAll('[id]')) x.removeAttribute('id'); }
    }
    const answers = new MutationObserver(() => { cancelAnimationFrame(told); told = requestAnimationFrame(() => { if (at()) fpRoom(); }); });
    // ((D-274, SCREENS 34) the names already typed in this tool, in a row above the keys: a tap puts the rest of the one begun)
    function bkNames() {
      const N = EK.nodes, box = at(), home = box && kind(box) === 'bk' ? box.closest('.it-form, .it-tool, .panel-body') : null, [begun, l] = home ? QC.kinds.names(box, Array.from(home.querySelectorAll('textarea, input[data-bk]')).filter((x) => x.type !== 'range').map((x) => x.value)) : ['', []], id = l.join('\t') + '\n' + begun;
      if (N.names.dataset.id === id) return;
      N.names.dataset.id = id; N.names.textContent = ''; N.names.hidden = !l.length;
      for (const w of l) { const b = bkKey(w, (x) => { const c = x.selectionStart; QC.boxKeys.put(x, c - begun.length, c, w, 0); }, 'fn bk-name', w); N.names.append(b); }
      N.names.scrollLeft = 0;
    }
    // The room: the panel's body gives way to the keys (on a low screen the panel's title too: style.css). The box and the line under it are
    // always in sight, the line drawn smaller when it is high; and what the panel does with them: its button when there is room for it, or
    // else the key of the row
    function fpRoom() {
      const box = at(), body = box && box.closest('.panel-body, .sheet');
      if (!body) return;
      const vv = window.visualViewport, under = vv ? Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop)) : 0, N = EK.nodes;
      EK.node.style.marginBottom = under ? under + 'px' : '';
      if (body.classList.contains('sheet')) { const h = EK.node.offsetHeight + under; body.style.bottom = h + 'px'; body.style.maxHeight = 'calc(100vh - ' + (h + 8) + 'px)'; }
      const b = body.getBoundingClientRect(), room = b.bottom - b.top - 8, go = doer(box), foot = (x) => (x && x.offsetParent ? x.getBoundingClientRect().bottom : 0);
      let top = box.getBoundingClientRect().top;
      if (kind(box) !== 'fk') { // (a box alone: in sight above the keys. One that is whole at the edge stays where it was tapped: until rc67 it went 4 px down or 8 px up)
        bkAnswer(box, b);
        if (box.tagName === 'TEXTAREA') { box.style.maxHeight = box.style.minHeight = ''; const h = body.getBoundingClientRect().height - 8; if (box.offsetHeight > h && h > 30) { box.style.maxHeight = h + 'px'; box.style.minHeight = '0'; } } // (no higher than the room: the line of the caret is in sight)
        const q = box.getBoundingClientRect(), foot = body.getBoundingClientRect().bottom, end = Math.min(q.bottom, q.top + foot - b.top - 8);
        if (end > foot + 0.5) body.scrollTop += end - foot + 8; else if (q.top < b.top - 0.5) body.scrollTop += q.top - b.top - 4;
        return;
      }
      EK.view.style.fontSize = '';
      for (let z = 17; z >= 11 && foot(EK.view) - top > room; z -= 2) EK.view.style.fontSize = z + 'px';
      if (box.offsetHeight > room) top += Math.max(0, box.offsetHeight - room); // (a box higher than the room: its end)
      const both = Math.max(foot(box), foot(EK.view)), end = Math.max(both, foot(go)), all = end - top <= room, to = all ? end : both;
      N.draw.hidden = !EK.phone() || all || !go;
      // (a narrow screen: "Symbols" goes with the keys that scroll, so that some of them are in sight)
      N.scroll.after(N.sign);
      if (!N.sign.hidden && N.scroll.clientWidth < 100) N.more.before(N.sign);
      if (to > b.bottom + 0.5) body.scrollTop += Math.min(to - b.bottom + 4, Math.max(0, top - b.top - 4)); // (the box itself first)
      else if (top < b.top - 0.5) body.scrollTop += top - b.top - 4;
    }
    function hideExprKeys() {
      if (!EK.node || EK.node.hidden) return;
      EK.node.hidden = true;
      grown.disconnect(); answers.disconnect();
      if (EK.view) EK.view.hidden = true;
      for (const n of document.querySelectorAll('.fp-open')) n.classList.remove('fp-open', 'fp-ownsigns');
      if (sheet) sheet.style.bottom = sheet.style.maxHeight = '';
      if (H.at && H.at.isConnected && hostOf(H.at)) hiddenBar(hostOf(H.at));
    }
    // (the phone's keyboard closed by the phone, its back or its own key: the screen is higher at once, and the keys are hidden as with "Hide")
    let low = [0, 0];
    for (const w of [window, window.visualViewport]) if (w) w.addEventListener('resize', () => {
      if (!at()) return;
      const vv = window.visualViewport, h = vv ? Math.min(window.innerHeight, vv.height) : window.innerHeight;
      if (low[0] !== window.innerWidth) low = [window.innerWidth, h];
      else if (EK.phone() && h > low[1] * 1.3 && hide('phone')) return;
      low[1] = Math.min(low[1], h);
      if (kind(cur) === 'bk' && !EK.phone()) bkPage(); else fpFit();
      fpRoom();
    });
    // AC: the line of the caret only
    EK.clearLine = () => { const f = at(), [a, b] = fpLine(f), v = f.value; f.value = v.slice(0, a) + v.slice(b); f.setSelectionRange(a, a); };
    EK.line = fpLine;
    EK.redraw = () => (kind(cur) === 'fk' ? fpPage() : kind(cur) === 'bk' ? bkPage() : fpDigits());
    return EK;
  };
})();
