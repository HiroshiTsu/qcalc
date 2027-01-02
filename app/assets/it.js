'use strict';
/* QCalc 2.0.0 — the tools of IT and computing (sets, logic, automata …), read when one of them is opened (app.js: openIT).
 * What they use of the page (texts, panels, the engine …) is given to open() each time (A). The examples are QCalc's own. */
(function () {
  let A = null; // the page's helpers (app.js: itApi)
  const tools = {};
  window.QIT = {
    open(id, arg, api) {
      A = api;
      const f = tools[id];
      if (f) return f(arg);
      // ((2.0.0, group 3) a tool in a file of its own (it-*.js), read when first opened
      if (!EXT[id]) throw new Error('no tool ' + id);
      // (a tool may need another file first: a list, read in order)
      return [].concat(EXT[id]).reduce((p, f) => p.then(() => loadExt(f)), Promise.resolve()).then(() => { if (api.here && !api.here()) return null; A = api; if (!tools[id]) throw new Error('no tool ' + id); return tools[id](arg); });
    },
    add(id, f) { tools[id] = f; },
    // (for the tests: the pure parts, without a page)
    _: {}
  };
  // ((2.2.0, D-060【１】) the sentence's ID first: the translations are looked up by it (core/tools/i18n-ids.mjs)
  const T = (id, en, ja) => A.tr(id, en, ja), TC = (ctx, id, en, ja) => A.tr(id + ' (' + ctx + ')', en, ja); // (TC: a word of two meanings, by where it is used, NG-620)
  const TF = (id, en, ja, ...p) => A.trf(id, en, ja, ...p);
  const el = (...a) => A.el(...a);
  const exam = () => A.sym() === 'exam';
  // ((2.3.2, feature/next-39, TB-1) the line over a negation or a complement was only drawn: a screen reader read B̄·D̄ as "B·D", another
  // answer. Its word goes before the part, for the reader alone, with brackets when the line is over more than one name)
  const forReader = (t) => el('span', { class: 'sr-only', text: t });
  const lineOver = (word, part, one) => el('span', { class: 'it-ov' }, forReader(word + (one ? ' ' : ' (')), part, one ? '' : forReader(')'));
  // (the same in a text where the line is a combining sign, C̄ and Q̄; a mean x̄ is left as it is)
  const notText = (t) => String(t).replace(/([A-Z])[\u0304\u0305]/g, 'NOT $1');
  const barLabel = (t) => { const w = notText(t); return w === String(t) ? undefined : w; };
  // (a line of text with such a letter: drawn for the eye, its words for the reader)
  const putText = (e, t) => { const w = barLabel(t); if (w) e.replaceChildren(el('span', { 'aria-hidden': 'true', text: t }), forReader(w)); else e.textContent = t; return e; };
  // ((TB-3) a button whose label is only a sign, +, << or ∞, is called by its name in the table of symbols)
  const signLabel = (t) => barLabel(t) || (/[\p{L}\p{N}]/u.test(t) ? undefined : t === '<<' ? T('t.shift-left.114670', 'Shift left (<<)', '左シフト（<<）') : t === '>>' ? T('t.shift-right.7e5213', 'Shift right (>>)', '右シフト（>>）') : signName(t) === t ? undefined : signName(t)); // regex-ok: a label, not an expression
  // ((TB-4) what is said when an answer changes: the answer alone. The whole output, its tables and buttons (up to 700 words), was one live
  // region. The words are taken away after a moment, so that they are not met a second time on the way through the page)
  function outBox() {
    const out = el('div', { class: 'it-out' }), say = el('div', { class: 'sr-only it-say', role: 'status', 'aria-live': 'polite' });
    let last = null, t1 = 0, t2 = 0;
    const words = (e) => { const c = e.cloneNode(true); for (const x of c.querySelectorAll('[aria-hidden=true]')) x.remove(); return c.textContent.replace(/\s+/g, ' ').trim(); };
    new MutationObserver(() => {
      clearTimeout(t1);
      t1 = setTimeout(() => {
        if (!out.isConnected) return;
        if (!say.isConnected) out.after(say);
        const a = out.querySelector('.it-ans'), k = a && a.parentElement.querySelector(':scope > .it-kind'); // (a formula of logic: true in which rows)
        const w = a ? words(a) + (k ? '. ' + words(k) : '') : '';
        if (last === null || w === last || !w) { last = w || (last === null ? null : ''); return; } // (the answer that is there when the tool opens is not said)
        last = w; say.textContent = w;
        clearTimeout(t2); t2 = setTimeout(() => { say.textContent = ''; }, 5000);
      }, 400);
    }).observe(out, { childList: true, subtree: true, characterData: true });
    return out;
  }

  // ------------------------------------------------------------ shared parts of the panels
  // (a box of one line that is longer than it is wide: seen whole, in lines, while it is not typed in; style.css, .it-whole)
  function allSeen(row, inp) {
    const all = el('div', { class: 'it-whole', 'aria-hidden': 'true' }), P = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value'); let due = 0;
    row.append(all);
    const look = () => {
      due = 0; row.classList.remove('whole', 'under'); if (document.activeElement === inp || !inp.clientWidth || inp.scrollWidth <= inp.clientWidth + 1) return; all.textContent = P.get.call(inp); row.classList.add('whole');
      // (three lines or more beside a wide label: under it, as wide as the screen. 67 letters stood in 8 lines beside "Text (A4B3 is turned back)")
      const fs = parseFloat(getComputedStyle(all).fontSize) || 16; if (all.clientHeight > fs * 1.4 * 2.5 + 16 && row.firstElementChild.offsetWidth > row.clientWidth * 0.2) row.classList.add('under'); // num-ok: draw
    };
    const soon = () => { if (!due) due = requestAnimationFrame(look); };
    Object.defineProperty(inp, 'value', { configurable: true, get() { return P.get.call(inp); }, set(v) { P.set.call(inp, v); soon(); } }); // (an example puts its text in with no event)
    inp.addEventListener('focus', () => row.classList.remove('whole', 'under')); inp.addEventListener('blur', soon); inp.addEventListener('input', soon);
    // (a name of three lines or more beside its box: over it, in one or two)
    const named3 = () => { row.classList.remove('over'); const l = row.firstElementChild; if (l.offsetHeight > (parseFloat(getComputedStyle(l).fontSize) || 14) * 3.3) row.classList.add('over'); }; // num-ok: draw
    if (typeof ResizeObserver === 'function') { let w = 0; new ResizeObserver(() => { if (row.clientWidth !== w) { w = row.clientWidth; named3(); soon(); } }).observe(row); }
  }
  // a field: [label row, input]; multi: a textarea; keys: what goes into it, its kind in the table of qc-kinds.js (D-269), whose keys come up for it
  function field(label, value, o) {
    o = o || {};
    const set = o.keys && window.QC && QC.kinds ? QC.kinds.KINDS[o.keys] : null;
    const inp = el(o.multi ? 'textarea' : 'input', { class: 'it-in' + (o.multi ? ' it-multi' : ''), autocapitalize: 'off', autocomplete: 'off', spellcheck: 'false',
      inputmode: o.mode || (set ? set.im : 'text'), 'data-bk': set ? o.keys : undefined, 'data-bk-more': o.units, 'data-bk-base': o.base, placeholder: o.ph || '', 'aria-label': label, rows: o.multi ? String(o.rows || 3) : undefined });
    inp.value = value || '';
    // (as high as its lines, up to 40 % of the screen: style.css, .it-multi; here for a WebView older than field-sizing)
    if (o.multi && !(window.CSS && CSS.supports('field-sizing', 'content'))) { const fit = () => { inp.style.height = 'auto'; inp.style.height = inp.scrollHeight + 2 + 'px'; }; inp.addEventListener('input', fit); inp.addEventListener('focus', fit); requestAnimationFrame(fit); }
    const row = el('label', { class: 'it-field' + (o.multi ? ' it-field-multi' : '') }, el('span', { class: 'it-lbl', text: label }), inp);
    if (set && !o.multi) allSeen(row, inp);
    return [row, inp];
  }
  // a row of buttons that put a sign into an input (at the caret)
  // ((2.2.1, UI-07) a sign with no name of its own is read aloud by its name in the table of symbols (core/src/symbols.ts), not as a sign)
  const signName = (sign) => { if (sign === '( )') return T('t.brackets.19ab36', 'Brackets', 'かっこ'); const sy = window.QalcCore && window.QalcCore.symbols, s = sy && sy.SYMBOLS.find((x) => x.chars.includes(sign)); return s ? sy.textIn(s.name, document.documentElement.lang) + (s.chars.length === 2 && s.field === 'bracket' ? ' ' + sign : '') : sign; }; // ((2.3.0, NG-636) { and } had one name)
  // ((D-269) it goes into the box of the tool that is being typed in, inp when there is none; a sign that this box does not take is dimmed. [what the button shows, its name, what it types])
  const signBox = (row, inp) => { const f = document.activeElement, home = row.closest('.it-tool, .it-form'); return f && f !== inp && home && home.contains(f) && f.matches('.it-in') ? f : inp; };
  const signFits = (box, inp, t) => box === inp || (!!box.dataset.bk && QC.boxKeys.signs(box).includes(t));
  const signKey = (sign, ins) => (ins || sign).replace(/ /g, '').replace(/^[¯ᶜ]$/, 'Aᶜ').replace(/\($/, '()');
  let signsSeen = false; // (the one listener, with the first row of signs)
  function signRow(inp, signs, after) {
    if (!signsSeen && document.addEventListener) { signsSeen = true; for (const ev of ['focusin', 'focusout']) document.addEventListener(ev, () => setTimeout(() => { for (const x of document.querySelectorAll('.panel.open .it-signs')) if (x.fit) x.fit(); }, 0)); }
    const row = el('div', { class: 'it-signs', role: 'group', 'aria-label': T('t.signs.a05433', 'Symbols', '記号') }, ...signs.map(([sign, label, typed]) => {
      const key = A.tapButton({ class: 'chip it-sign', type: 'button', text: sign, 'data-sk': signKey(sign, typed), 'aria-label': label && label !== sign ? label : signName(sign) }, () => {
        const box = signBox(row, inp);
        if (!signFits(box, inp, key.dataset.sk)) return;
        const a = box.selectionStart === null ? box.value.length : box.selectionStart, b = box.selectionEnd === null ? a : box.selectionEnd;
        const pair = { '( )': '()', '[ ]': '[]', '{ }': '{}' };
        const ins = pair[sign] || (sign === '¯' ? 'ᶜ' : typed || sign);
        box.value = box.value.slice(0, a) + ins + box.value.slice(b);
        const c = a + (pair[sign] ? 1 : ins.length);
        box.focus(); box.setSelectionRange(c, c);
        box.dispatchEvent(new Event('input', { bubbles: true }));
        if (after) after();
      });
      return key;
    }));
    row.fit = () => { const box = signBox(row, inp); for (const b of row.children) { const off = !signFits(box, inp, b.dataset.sk); b.classList.toggle('off', off); if (off) b.setAttribute('aria-disabled', 'true'); else b.removeAttribute('aria-disabled'); } };
    return row;
  }
  // examples to try (chips): [label, values for the inputs]
  function exampleRow(items, put) {
    return el('div', { class: 'it-ex' }, el('span', { class: 'it-ex-l', text: T('t.try.102acb', 'Try:', '例：') }),
      ...items.map(([label, v]) => A.tapButton({ class: 'chip it-ex-b', type: 'button', text: label, 'aria-label': signLabel(label) }, () => put(v))));
  }
  // a block of the answer: a title and its content
  // ((2.3.0, NG-852) a table in it is called by its title: a screen reader said "table" alone)
  function named(d, title) { if (title) for (const t of d.querySelectorAll('table[data-heads]')) { t.setAttribute('aria-label', title); t.removeAttribute('data-heads'); } return d; }
  function block(title, ...kids) { return named(el('section', { class: 'it-block' }, title ? el('h3', { class: 'it-h', text: title }) : null, ...kids), title); }
  // ((2.3.1, LW-3) kids put into a box that is there already, those that are null left out as in block: append of the browser writes "null"; core/tools/append-null.mjs)
  function addKids(box, ...kids) { box.append(...kids.filter((x) => x !== null && x !== undefined && x !== false)); }
  // a part that can be opened (the steps, the code)
  // the rows of a table that answer a tap (and Enter): onPick(i); the function returned marks one row (null: none), scrolled into sight
  function rowPick(tw, onPick) {
    const trs = Array.from(tw.querySelectorAll('tbody tr'));
    trs.forEach((tr, i) => { tr.classList.add('it-pick'); tr.tabIndex = 0; tr.addEventListener('click', () => onPick(i)); tr.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPick(i); } }); });
    return (i, scroll) => { trs.forEach((tr, k) => tr.classList.toggle('sel', k === i)); if (scroll && trs[i]) trs[i].scrollIntoView({ block: 'nearest', inline: 'nearest' }); };
  }
  function fold(title, open, ...kids) { const d = el('details', { class: 'it-fold' }, el('summary', { text: title }), ...kids); if (open) d.open = true; return named(d, title); }
  // ((2.6.0, the review on pictures with long examples, D-275) what belongs together stays on one line: "≈ 0.925" was "≈" on one line and the number on the next, "w = 2/49" broke before its =,
  // "51 s" before its s, and 1.07 × 10^−11 was shown as it is typed. Only how it is shown: the text of the nodes, which is copied, read aloud and looked at by the tests, is the same.
  // cells: in a table (never broken there; the table goes on sideways); else a piece that is wider than the line is broken as before
  function rich(root, cells) {
    const P = window.QalcCore && window.QalcCore.pieces; // (core/src/pieces.ts; loaded after the first screen)
    if (!P || !document.createTreeWalker) return;
    const list = [], w = document.createTreeWalker(root, 4); // 4: the texts
    while (w.nextNode()) list.push(w.currentNode);
    const fill = (box, parts) => { for (const x of parts) { if (typeof x === 'string') box.append(x); else if (x.up) box.append(el('span', { class: 'it-caret', text: '^' }), el('sup', { class: 'it-sup', text: x.up })); else box.append(el('wbr')); } return box; };
    for (const n of list) {
      const up = n.parentElement;
      if (!up || n.data.length > 4000 || !/\d|\^|[(（]/.test(n.data) || up.closest('svg, pre, code, .katex, button, summary, .it-gx-sw, .it-mono, .sr-only, .it-pc' + (cells ? '' : ', .it-tbl'))) continue;
      const t = tidyEq(n.data), box = document.createDocumentFragment(), nb = cells && up.matches('.it-nb'); // (a cell that is not broken: its powers only)
      for (const x of P.piecesOf(t, !!cells)) fill(x.keep && !nb ? box.appendChild(el('span', { class: 'it-pc' })) : box, x.parts);
      if (box.firstElementChild || t !== n.data) n.replaceWith(box);
    }
  }
  function table(head, rows, o) {
    o = o || {};
    const t = el('table', { class: 'tool-tbl it-tbl' + (o.cls ? ' ' + o.cls : '') });
    t.setAttribute('aria-label', o.aria || (head || []).map((h) => (typeof h === 'object' && h ? h.text || h.textContent || '' : String(h))).filter(Boolean).slice(0, 4).join(T('t.x.d3bc9a', ', ', '、')) || T('t.table.0424f6', 'Table', '表')); t.setAttribute('data-heads', ''); // (its heads, when nothing over it has a title)
    if (head) t.append(el('thead', {}, el('tr', {}, ...head.map((h) => el('th', typeof h === 'object' && h && !(h instanceof Node) ? Object.assign({ 'aria-label': barLabel(h.text) }, h) : String(h).length <= 10 ? { text: String(h), class: 'it-nb' } : { text: String(h) })))));
    const tb = el('tbody');
    // (2.0.0) a short number is not broken between its digits ("1 0" for 10 in a narrow column)
    // (and a short word or name is not broken between its letters either: "東 京" in a narrow column)
    const nb = (t0) => tdOf(tidyEq(t0)), tdOf = (t) => ((t.length <= 14 && /^[−\-+≈]?\s?[\d\s.,/%×·']+$/.test(t)) || Array.from(t).length <= 8 || txtW(t, 13) <= 80 ? { text: t, class: 'it-nb', 'aria-label': barLabel(t) } : { text: t, 'aria-label': barLabel(t) });
    for (const r of rows) tb.append(el('tr', Object.assign({}, r.attrs || {}, r.cls ? { class: r.cls } : {}), ...(r.cells || r).map((c) => (c instanceof Node ? el('td', {}, c) : el('td', typeof c === 'object' && c ? c : nb(String(c)))))));
    t.append(tb); rich(tb, true);
    return el('div', { class: 'tbl-wrap it-tw' }, t);
  }
  // the code in a few languages: a chip for each, the code, Copy
  function codeBlock(langs) {
    const box = el('pre', { class: 'it-code', tabindex: '0' });
    const chips = el('div', { class: 'it-code-chips', role: 'tablist' });
    let cur = null;
    const pick = (k) => {
      cur = k;
      box.textContent = langs.find((x) => x[0] === k)[2];
      for (const c of chips.children) c.setAttribute('aria-selected', String(c.dataset.k === k));
      A.store.persist('qalc.it.code', k);
    };
    for (const [k, label] of langs) chips.append(A.tapButton({ class: 'chip it-code-chip', type: 'button', role: 'tab', 'data-k': k, text: label }, () => pick(k)));
    const copy = A.tapButton({ class: 'btn it-copy', type: 'button', text: T('t.copy.af74f7', 'Copy', 'コピー') }, () => { A.copyText(box.textContent); A.toast(T('t.copied.8e3df4', 'Copied', 'コピーしました'), 1200); });
    const want = A.store.kept('qalc.it.code', '');
    pick(langs.some((x) => x[0] === want) ? want : langs[0][0]);
    return el('div', { class: 'it-codebox' }, chips, box, copy);
  }
  const msgEl = () => el('div', { class: 'geo-msg it-msg', role: 'alert' });
  // (the review of 12-06, 3) beside every answer: Copy, Keep in the history (a line with the tool's mark, what was put in and the answer; a
  // tap on it opens the tool so), To the notes; a table also as a table, into the notes as a table and as a CSV file (Pro, as elsewhere)
  // ((2.5.0, T-3, D-244 no. 11) the value of an answer for the next calculation (#n of the line kept): of a fraction { n, d }, a whole number, what the
  // engine gave { v, approx } or a number of the computer; unit: one the engine knows (B, bit, s, ms, ns, TB), kept with it. The first number of the answer, with all the
  // digits it was worked out with, not those shown. null: none (an address, a word, a table)
  const VALUE_UNIT = /^(?:(?:[kMGTPE]i?)?B|bit|s|ms|µs|ns|min|h)$/;
  function valueFor(x, unit) {
    let t = '', approx = false;
    if (x === null || x === undefined) return null;
    if (typeof x === 'bigint') t = String(x);
    else if (typeof x === 'number') { t = String(x); approx = !Number.isSafeInteger(x); }
    else if (typeof x.d === 'bigint') t = x.n + (x.d === 1n ? '' : '/' + x.d);
    else if (x.v !== undefined) { t = String(x.v); approx = !!x.approx; if (x.near && !t.includes('.')) t += '.0'; } // (near: an estimate, approximate however few its digits are)
    t = t.replace('−', '-').replace('e', 'E').replace('E+', 'E');
    if (t.length > 2000 || !t.split('/').every((k) => NUMS.parseDec(k))) return null;
    const u = String(unit || '').trim().replace(/^K(?=i?B$)/, 'k');
    if (u && !VALUE_UNIT.test(u)) return null;
    return { v: u ? (t.includes('/') ? '(' + t + ')' : t) + ' ' + (u === 'B' ? 'byte' : u) : t, approx, near: !!x.near };
  }
  // ((2.6.0, SCREENS 29) six buttons in three rows pushed the steps and the picture of the answer off the screen: with a table Copy stays, the others are
  // under one button, by the names they had. openBars: the tools where it was opened, for the answer worked out again)
  const openBars = new Set(); // cache-ok: state
  function answerBar(o) {
    const b = (label, f) => A.tapButton({ class: 'chip it-abtn', type: 'button', text: label }, f);
    const ans = () => (o.answer ? o.answer() : o.text());
    const row = el('div', { class: 'it-abar', role: 'group', 'aria-label': T('t.use-the-answer.d84d33', 'Use the answer', '答えを使う') },
      b(T('t.copy.af74f7', 'Copy', 'コピー'), () => { A.copyText(o.text()); A.toast(T('t.copied.8e3df4', 'Copied', 'コピーしました'), 1200); }));
    const more = o.table ? el('div', { class: 'it-amore' }) : row;
    more.append(
      b(T('t.keep-in-the-history.6677fd', 'Keep in the history', '履歴に残す'), () => A.keepLine({ tool: o.tool, input: o.input(), answer: ans(), state: o.state(), num: (o.val && o.val()) || null })),
      b(T('t.to-the-notes.a88132', 'To the notes', '計算メモへ'), () => A.toMemo((o.memo ? o.memo() : ['# ' + o.input(), '# = ' + ans()]).map((l) => String(l).replace(/\n/g, ' ')), o.title || '')));
    if (!o.table) return row;
    const t = T('t.save-or-export.9ebe46', 'Save or export', '保存・表の出力'), show = (on) => { more.hidden = !on; btn.setAttribute('aria-expanded', String(on)); btn.textContent = t + (on ? ' ▴' : ' ▾'); };
    const btn = A.tapButton({ class: 'chip it-amoreb', type: 'button', 'aria-label': t }, () => { const on = more.hidden; if (on) openBars.add(o.tool); else openBars.delete(o.tool); show(on); });
    row.append(btn, more); show(openBars.has(o.tool));
    more.append(
      b(T('t.copy-as-a-table.90c99c', 'Copy as a table', '表としてコピー'), () => { const t = o.table(); A.copyText([t.head].concat(t.rows).map((r) => r.join('\t')).join('\n')); A.toast(T('t.copied.8e3df4', 'Copied', 'コピーしました'), 1200); }),
      b(T('t.into-the-notes-as-a-table.201a4e', 'Into the notes as a table', '計算メモの表へ') + A.proMark('notes_table'), () => { const t = o.table(); A.toMemoTable(t.head, t.rows, t.title || ''); }),
      b(T('t.save-as-csv.1d5307', 'Save as CSV', 'CSV で保存') + A.proMark('tables'), () => { const t = o.table(); A.saveTableCsv({ head: t.head, rows: t.rows, name: t.name || o.tool, title: t.title || '' }); }));
    return row;
  }
  const oneLine = (t) => String(t).split('\n').map((x) => x.trim()).filter(Boolean).join('; ');
  const svgNS = 'http://www.w3.org/2000/svg';
  function svg(tag, attrs, ...kids) {
    const e = document.createElementNS(svgNS, tag);
    for (const k of Object.keys(attrs || {})) if (attrs[k] !== undefined && attrs[k] !== null) e.setAttribute(k, attrs[k]);
    for (const c of kids) if (c !== null && c !== undefined) e.append(typeof c === 'string' ? document.createTextNode(c) : c);
    return e;
  }
  // a number as shown on the page (the decimal comma)
  const num = (x) => A.decSign(String(x));
  // the inputs kept between visits of a tool
  // ((2.2.1, M4-5) registered as what the page keeps (persist.ts, qalc.it.*): in Reset everything and the data file, a number with its format)
  const keep = (k, o) => A.store.persist('qalc.it.' + k, o);
  const kept = (k) => A.store.kept('qalc.it.' + k, null);
  // a tool's panel: built once, then shown again with what it had; ((2.2.1, M4-5) built again from what is kept after another number format
  // is chosen: at once when it is on screen, else when it is opened)
  function toolPanel(id, title, build) {
    const again = (p) => { p.oldForm = false; p.body.textContent = ''; build(p); };
    const p = A.panel('it-' + id, title, (p) => {
      build(p);
      A.store.onFormat('qalc.it.' + id, () => null, () => { if (p.node.classList.contains('open')) again(p); else p.oldForm = true; });
    });
    if (p.oldForm) again(p);
    return p;
  }

  // ================================================================ 1. sets
  // Values: a set is { set: Map(key → element) }, an element { k, t } (k: the key that makes it the same, t: as written), a number or
  // a truth value. Elements: numbers, words, and (made by the operations) sets and pairs.
  const SET_MAX = 2000, POW_MAX = 12, PROD_MAX = 2000;
  // (an error to show: its English and Japanese texts with {0} … for the parts, translated when shown: errText)
  const SetErr = (id, en, ja, ...p) => { const e = new Error(en); e.id = id; e.en = en; e.ja = ja; e.p = p; e.user = true; return e; };
  // the one form of "no value" of the tools (core/src/real.ts, D-146): f(x), the conditions of sets and of ∀ and ∃, and what they show. Never NaN, 0 or false
  const REAL = window.QalcCore.real;
  const noNumber = () => T('t.these-values-give-no-number.92bc43', 'These values give no number as the answer (it would be infinite, or not a number: a division by 0, or too large on the way). Check the values.', 'この値では答えが数になりません（無限大か、数でない値になります。0 で割る、途中で大きくなりすぎる など）。値を確かめてください。');
  const errText = (e) => (REAL.isNoValue(e) ? (e.at === undefined ? noNumber() : T('t.f-is-not-defined-at-a-point.661a0e', 'f is not defined at a point of the division', '分点のどこかで f が定義されていません')) : e && e.user ? TF(e.id, e.en, e.ja, ...(e.p || [])) : T('t.not-understood.29262d', 'Not understood', '読めません'));
  // ((2.2.0, QRF-37 of ChatGPT's review) a number is the same element as another only when it is the same number: its key and its text
  // are its exact decimal (the sign, the digits without leading zeros, the fraction without trailing zeros: 1.0 = 1, −0 = 0, 1.50 = 1.5).
  // The key was made from Number, and 9007199254740993 was the same element as 9007199254740992, 1 as 1.0000000000000001. n (Number) is
  // kept for the rules of a set built by a rule ({x ∈ U | x mod 2 = 0}); d is the exact decimal.
  function decOf(t) {
    const m = /^([−-]?)(\d+)(?:\.(\d+))?$/.exec(t);
    if (!m) return null;
    const i = m[2].replace(/^0+(?=\d)/, ''), f = (m[3] || '').replace(/0+$/, '');
    return (m[1] && (i !== '0' || f) ? '-' : '') + i + (f ? '.' + f : '');
  }
  function elemOf(t) {
    t = String(t).trim();
    const d = decOf(t);
    if (d !== null) return { k: 'n:' + d, t: d.replace('-', '−'), n: Number(d), d };
    return { k: 's:' + t, t };
  }
  // two exact decimals compared (−1, 0, 1)
  function decCmp(a, b) {
    const sa = a[0] === '-', sb = b[0] === '-';
    if (sa !== sb) return sa ? -1 : 1;
    const [ai, af = ''] = (sa ? a.slice(1) : a).split('.'), [bi, bf = ''] = (sb ? b.slice(1) : b).split('.');
    const w = Math.max(af.length, bf.length), x = ai.length - bi.length || (ai + af.padEnd(w, '0') < bi + bf.padEnd(w, '0') ? -1 : ai + af.padEnd(w, '0') > bi + bf.padEnd(w, '0') ? 1 : 0);
    return sa ? -Math.sign(x) : Math.sign(x);
  }
  // ((QRF-31) an exact decimal as a whole number of 10^-s, and back: the steps of "…" without the rounding of Number)
  const scaled = (d, s) => { const neg = d[0] === '-', [i, f = ''] = (neg ? d.slice(1) : d).split('.'); const v = BigInt(i + f.padEnd(s, '0')); return neg ? -v : v; };
  const unscaled = (v, s) => { const neg = v < 0n, a = (neg ? -v : v).toString().padStart(s + 1, '0'); return decOf((neg ? '-' : '') + (s ? a.slice(0, -s) + '.' + a.slice(-s) : a)); };
  const fracLen = (d) => (d.indexOf('.') < 0 ? 0 : d.length - d.indexOf('.') - 1);
  const mkSet = (elems) => { const m = new Map(); for (const e of elems) if (!m.has(e.k)) m.set(e.k, e); if (m.size > SET_MAX) throw SetErr('t.a-set-has-more-than-elements.7dfc11', 'A set has more than {0} elements', '要素が {0} 個を超える集合です', SET_MAX); return { set: m }; };
  const setKey = (s) => '{' + sortElems(Array.from(s.set.values())).map((e) => e.k).join(',') + '}';
  function sortElems(a) {
    return a.slice().sort((x, y) => {
      const nx = x.n !== undefined, ny = y.n !== undefined;
      if (nx && ny) return x.d !== undefined && y.d !== undefined ? decCmp(x.d, y.d) : x.n - y.n; // ((QRF-37) exact: 2^53 + 1 after 2^53)
      if (nx !== ny) return nx ? -1 : 1;
      return x.t < y.t ? -1 : x.t > y.t ? 1 : 0;
    });
  }
  function setText(v) {
    if (typeof v === 'boolean') return v ? T('t.true.5ffe53', 'true', '真（正しい）') : T('t.false.7cb6ef', 'false', '偽（正しくない）');
    if (typeof v === 'number') return String(v);
    const a = v.ordered ? Array.from(v.set.values()) : sortElems(Array.from(v.set.values())); // (P( ): by the number of elements)
    return a.length ? '{' + a.map((e) => e.t).join(', ') + '}' : '∅';
  }
  // the elements in braces: "1, 2, 3", "a, b", "1..10", "1, 2, …, 10" (step from the first two), nested { } for sets
  function parseElems(src) {
    const out = [];
    const parts = [];
    let d = 0, from = 0;
    for (let i = 0; i < src.length; i++) {
      const c = src[i];
      if (c === '{' || c === '(') d++;
      else if (c === '}' || c === ')') d--;
      else if ((c === ',' || c === '、' || c === '，') && d === 0) { parts.push(src.slice(from, i)); from = i + 1; }
    }
    parts.push(src.slice(from));
    const items = parts.map((x) => x.trim()).filter((x) => x !== '');
    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      const rng = /^([−-]?\d+)\s*(?:\.\.|…|〜|~)\s*([−-]?\d+)$/.exec(it);
      if (rng) {
        // ((2.2.0, QRF-31 of ChatGPT's review) the ends as BigInt, the count of numbers fixed first, then that many made: with Number,
        // {2^53..2^53} added the same element for ever (2^53 + 1 is 2^53), and the thread of the page stopped)
        const a = BigInt(rng[1].replace('−', '-')), b = BigInt(rng[2].replace('−', '-')), up = a <= b, count = (up ? b - a : a - b) + 1n;
        if (count > BigInt(SET_MAX)) throw SetErr('t.a-range-of-more-than-numbers.d02264', 'A range of more than {0} numbers', '{0} 個を超える範囲です', SET_MAX);
        for (let k = 0n, x = a; k < count; k++, x += up ? 1n : -1n) out.push(elemOf(x.toString()));
        continue;
      }
      if (/^(?:…|\.\.\.?|⋯)$/.test(it)) {
        // 1, 2, …, 10: the step of the two before, up to the one after
        // ((2.0.0, the review of 12-07 16:10, 28) one number before: a step of 1 ({1, …, 10} as {1, 2, …, 10})
        // ((QRF-31) the numbers exact (d), the steps as BigInt of the smallest decimal place: with Number, x + step could stay x past 2^53)
        const end = items[i + 1] !== undefined ? elemOf(items[i + 1]).d : undefined, last = out.length ? out[out.length - 1].d : undefined;
        const two = out.length >= 2 && out[out.length - 2].d !== undefined && last !== undefined && out[out.length - 2].d !== last;
        const sc = Math.max(fracLen(last || '0'), fracLen(end || '0'), two ? fracLen(out[out.length - 2].d) : 0);
        const p = two ? [scaled(out[out.length - 2].d, sc), scaled(last, sc)] : last !== undefined && end !== undefined && end !== last ?
          [scaled(last, sc) - (decCmp(end, last) > 0 ? 1n : -1n) * 10n ** BigInt(sc), scaled(last, sc)] : null; // (one number before: a step of 1)
        if (!p || p.some((x) => x === undefined) || end === undefined || p[1] === p[0]) throw SetErr('t.needs-a-number-before-it-and.2592fb', '“…” needs a number before it and one after it (1, …, 10 or 1, 3, …, 9)', '「…」の前と後に数が必要です（1, …, 10 や 1, 3, …, 9）');
        const step = p[1] - p[0], E = scaled(end, sc), span = E - p[1];
        // (the numbers strictly between the last and the end, each step; none when the end is not ahead)
        const n = (span > 0n) === (step > 0n) && span !== 0n ? (span - (step > 0n ? 1n : -1n)) / step : 0n;
        if (n > BigInt(SET_MAX)) throw SetErr('t.a-range-of-more-than-numbers.d02264', 'A range of more than {0} numbers', '{0} 個を超える範囲です', SET_MAX);
        for (let k = 1n; k <= n; k++) out.push(elemOf(unscaled(p[1] + k * step, sc)));
        continue;
      }
      if (/^\{.*\}$/.test(it)) { const s = mkSet(parseElems(it.slice(1, -1))); out.push({ k: setKey(s), t: setText(s), sub: s }); continue; }
      if (/^\(.*\)$/.test(it)) { const ps = parseElems(it.slice(1, -1)); out.push({ k: '(' + ps.map((e) => e.k).join(',') + ')', t: '(' + ps.map((e) => e.t).join(', ') + ')' }); continue; }
      if (!/^[\p{L}\p{N}_.−\-+'’]+$/u.test(it)) throw SetErr('t.not-an-element.3b7ff3', 'Not an element: {0}', '要素として読めません：{0}', it);
      out.push(elemOf(it));
    }
    return out;
  }
  // ((2.0.0, 28) full-width letters, digits and signs as the half-width ones; a letter with a line over it written as one character (Ā) as
  // the letter and the line (the complement))
  const halfW = (s) => String(s).replace(/[\uFF01-\uFF5E]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)).replace(/\u3000/g, ' ');
  const overLine = (s) => String(s).replace(/\p{L}/gu, (c) => { const d = c.normalize('NFD'); return d.length === 2 && d[1] === '\u0304' ? d : c; });
  // the expression: tokens
  const SET_OPS = { '∪': 'or', '+': 'or', '∩': 'and', '·': 'and', '・': 'and', '−': 'diff', '-': 'diff', '\\': 'diff', 'Δ': 'xor', '△': 'xor', '⊕': 'xor', '×': 'prod' };
  // ((2.4.0, TL-4) each sign and word read keeps its text as typed (w), and a message about it shows that: "Not understood here: diff" was said of −5, with the name the program has for −
  const typedAs = (out, s) => { let at = 0; return (i) => { const k = out[out.length - 1]; if (k && k.w === undefined) k.w = s.slice(at, i).trim(); at = i; }; };
  const asTyped = (k) => k.w || k.v || k.t;
  function setTokens(src) {
    const out = [];
    let i = 0;
    const s = overLine(halfW(src)).replace(/\s+/g, ' '), typed = typedAs(out, s);
    while (i < s.length) {
      typed(i);
      const c = s[i], before = out[out.length - 1];
      if (c === ' ') { i++; continue; }
      if (c === '{') {
        let d = 0, j = i;
        for (; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}' && --d === 0) break; }
        if (j >= s.length) throw SetErr('t.a-is-not-closed.999eb8', 'A “{” is not closed', '「{」が閉じていません');
        out.push({ t: 'lit', v: s.slice(i + 1, j) }); i = j + 1; continue;
      }
      if ('()|'.indexOf(c) >= 0) { out.push({ t: c }); i++; continue; }
      if (c === 'ᶜ' || c === '\'' || c === '’' || c === '¯' || c === '\u0304' || c === '\u0305' || c === '‾') { out.push({ t: 'c' }); i++; continue; }
      if (c === '~' || c === '¬') { out.push({ t: 'pre' }); i++; continue; }
      if ('∈∉⊆⊂⊇⊃=≠⊊'.indexOf(c) >= 0) { out.push({ t: 'rel', v: c === '⊊' ? '⊂' : c }); i++; continue; }
      if (c === '∅') { out.push({ t: 'lit', v: '' }); i++; continue; }
      // ((2.4.0, TL-5) a − before a digit where a set cannot come before it is the sign of a number: −5 ∈ A)
      const minus = (c === '-' || c === '−') && /\d/.test(s[i + 1] || '') && (!before || ['op', 'rel', '(', 'pre'].indexOf(before.t) >= 0);
      if (SET_OPS[c] && !minus) { out.push({ t: 'op', v: SET_OPS[c] }); i++; continue; }
      const w = /^(?:(?!ᶜ)[\p{L}_])(?:(?!ᶜ)[\p{L}\p{N}_])*|^[−-]?\d+(?:\.\d+)?/u.exec(s.slice(i)); // (ᶜ is a letter for Unicode: the complement)
      if (w) {
        const word = w[0];
        if (/^(?:P|𝒫|℘|pow)$/.test(word) && s[i + word.length] === '(') { out.push({ t: 'pow' }); i += word.length; continue; }
        if (/^(?:in)$/i.test(word)) { out.push({ t: 'rel', v: '∈' }); i += word.length; continue; }
        out.push({ t: /^[−-]?\d/.test(word) ? 'num' : 'name', v: word }); i += word.length; continue;
      }
      throw SetErr('t.not-understood.769f20', 'Not understood: {0}', '読めない文字：{0}', c);
    }
    typed(i);
    return out;
  }
  // the tree: { op, a, b } for the binary operations, { op: 'c', a } complement, { op: 'card', a }, { op: 'pow', a }, { op: 'rel', r, a, b },
  // { op: 'name', v }, { op: 'lit', v }, { op: 'el', v } (an element, left of ∈)
  function setParse(src) {
    const tk = setTokens(src);
    let i = 0;
    const peek = () => tk[i], eat = (t) => (tk[i] && tk[i].t === t ? tk[i++] : null);
    function rel() {
      const left = i;
      // an element left of ∈ / ∉
      const r = tk.findIndex((x, k) => k >= i && x.t === 'rel');
      if (r > i && (tk[r].v === '∈' || tk[r].v === '∉')) {
        const elt = tk.slice(i, r);
        if (elt.length === 1 && (elt[0].t === 'num' || elt[0].t === 'name')) { i = r + 1; const b = uni(); return { op: 'rel', r: tk[r].v, a: { op: 'el', v: elt[0].v }, b }; }
        i = left;
      }
      const a = uni();
      const t = eat('rel');
      if (!t) return a;
      return { op: 'rel', r: t.v, a, b: uni() };
    }
    function uni() {
      let a = inter();
      while (peek() && peek().t === 'op' && (peek().v === 'or' || peek().v === 'diff' || peek().v === 'xor')) { const o = tk[i++].v; a = { op: o, a, b: inter() }; }
      return a;
    }
    function inter() {
      let a = post();
      while (peek() && peek().t === 'op' && (peek().v === 'and' || peek().v === 'prod')) { const o = tk[i++].v; a = { op: o, a, b: post() }; }
      return a;
    }
    function post() {
      let a = prim();
      while (eat('c')) a = { op: 'c', a };
      return a;
    }
    function prim() {
      const t = peek();
      if (!t) throw SetErr('t.the-expression-ends-too-soon.891ce1', 'The expression ends too soon', '式が途中で終わっています');
      if (eat('pre')) return { op: 'c', a: post() };
      if (eat('(')) { const a = rel(); if (!eat(')')) throw SetErr('t.a-is-not-closed.302918', 'A “(” is not closed', '「(」が閉じていません'); Object.defineProperty(a, 'paren', { value: true, configurable: true }); return a; }
      if (eat('|')) { const a = uni(); if (!eat('|')) throw SetErr('t.a-is-not-closed.acdbf4', 'A “|” is not closed', '「|」が閉じていません'); return { op: 'card', a }; }
      if (eat('pow')) { if (!eat('(')) throw SetErr('t.p-needs.c2a6a3', 'P needs ( )', 'P には ( ) が必要です'); const a = uni(); if (!eat(')')) throw SetErr('t.a-is-not-closed.302918', 'A “(” is not closed', '「(」が閉じていません'); return { op: 'pow', a }; }
      if (t.t === 'lit') { i++; return setBuilder(t.v) || { op: 'lit', v: t.v }; }
      if (t.t === 'name') { i++; return { op: 'name', v: t.v }; }
      if (t.t === 'num') throw SetErr('t.a-number-alone-is-not-a-set.a04ee3', 'A number alone is not a set: write {{0}}', '数だけでは集合になりません。{{0}} と書いてください', t.v);
      throw SetErr('t.not-understood-here.1985e9', 'Not understood here: {0}', 'ここでは読めません：{0}', asTyped(t));
    }
    const tree = rel();
    if (i < tk.length) throw SetErr('t.not-understood-from-here.016b20', 'Not understood from here: {0}', 'ここから読めません：{0}', asTyped(tk[i]));
    return tree;
  }
  // the definitions, one a line: "A = {1, 2, 3}", "U = {1..10}"
  function setDefs(text) {
    const defs = new Map(), order = [];
    const lines = halfW(text).split(/\n|;/).map((l) => l.trim().replace(/([=＝])\s*∅$/, '$1 {}')).filter(Boolean); // (S = ∅, D-278)
    for (const l of lines) {
      const m = /^([\p{L}_][\p{L}\p{N}_]*)\s*[=＝]\s*\{(.*)\}\s*$/u.exec(l);
      if (!m) throw SetErr('t.write-a-set-as-a-1-2-3.723fc2', 'Write a set as A = {1, 2, 3}: {0}', '集合は A = {1, 2, 3} のように書いてください：{0}', l);
      if (!defs.has(m[1])) order.push(m[1]);
      defs.set(m[1], mkSet(parseElems(m[2])));
    }
    return { defs, order };
  }
  // ((2.0.0, 28) without U: the union of the sets above and of the sets written in the expression ("Aᶜ ∩ {5, 7}" keeps 7))
  function setLits(n, out) {
    out = out || [];
    if (!n || typeof n !== 'object') return out;
    if (n.op === 'lit') { try { out.push(...parseElems(n.v)); } catch (e) { /* (said when it is worked out) */ } }
    setLits(n.a, out); setLits(n.b, out);
    if (n.op === 'build') { setLits(n.dom, out); for (const x of n.sets) setLits(x, out); }
    return out;
  }
  function setUniverse(defs, tree) {
    if (defs.has('U')) return { u: defs.get('U'), made: false };
    const all = [];
    for (const v of defs.values()) all.push(...v.set.values());
    const lits = tree ? setLits(tree) : [];
    return { u: mkSet(all.concat(lits)), made: true, lits: lits.some((e) => !all.some((x) => x.k === e.k)) };
  }
  // ((2.0.0, 28) a set written by a rule: {x | x ∈ U, x > 3}, {x ∈ A | x mod 2 = 0} ({x : …} too). The conditions (a comma is "and"):
  // = ≠ < ≤ > ≥, + − × / mod, ∧ ∨ ¬ (and, or, not), ∈ ∉ a set. x runs over the set after ∈ (before | , or the first condition x ∈ …).
  // The tree: { op: 'build', v, dom, cond, sets, src }; a condition { op: 'or'|'and'|'not'|'cmp'|'in'|'num'|'var'|'str'|'ar', … }
  function setBuilder(src) {
    const s = String(src);
    const h = /^\s*([\p{L}_][\p{L}\p{N}_]*)\s*/u.exec(s);
    if (!h) return null;
    // the | or : of the rule (not in braces or brackets)
    let bar = -1;
    for (let k = 0, dp = 0; k < s.length; k++) { const c = s[k]; if (c === '{' || c === '(') dp++; else if (c === '}' || c === ')') dp--; else if ((c === '|' || c === ':') && dp === 0) { bar = k; break; } }
    if (bar < 0) return null;
    const v = h[1], left = s.slice(h[0].length, bar).trim(), body = s.slice(bar + 1);
    let dom = null;
    const sets = [];
    if (left) {
      const m = /^(?:∈|in\b)\s*(.+)$/u.exec(left);
      if (!m) return null;
      dom = setParse(m[1]); sets.push(dom);
    }
    let i = 0;
    const ws = () => { while (i < body.length && /\s/.test(body[i])) i++; };
    const eat = (re) => { ws(); const m = re.exec(body.slice(i)); if (m) { i += m[0].length; return m[0]; } return null; };
    const bad = () => SetErr('t.not-understood-in-the-rule.b89554', 'Not understood in the rule: {0}', '条件の中で読めません：{0}', body.slice(i).trim() || body.trim());
    // the set after ∈: up to a comma, ∧, ∨ or a ) at the top
    const grabSet = () => {
      ws();
      let k = i, dp = 0;
      for (; k < body.length; k++) {
        const c = body[k];
        if (c === '{' || c === '(') dp++;
        else if (c === '}' || c === ')') { if (dp === 0) break; dp--; }
        else if (dp === 0 && (c === ',' || c === '∧' || c === '∨' || c === '&' || /^\s(?:and|or)\b/i.test(body.slice(k)))) break;
      }
      const t = setParse(body.slice(i, k)); sets.push(t); i = k; return t;
    };
    // (the commas between the conditions: "and", below ∨)
    const list = () => { let a = or(); while (eat(/^,/)) a = { op: 'and', a, b: or() }; return a; };
    const or = () => { let a = and(); while (eat(/^(?:∨|\|\||or\b)/i)) a = { op: 'or', a, b: and() }; return a; };
    const and = () => { let a = not(); while (eat(/^(?:∧|&&|&|and\b)/i)) a = { op: 'and', a, b: not() }; return a; };
    const not = () => (eat(/^(?:¬|~|!(?!=)|not\b)/i) ? { op: 'not', a: not() } : rel());
    const rel = () => {
      const a = arith();
      const nin = eat(/^(?:∉|not\s+in\b)/i);
      if (nin || eat(/^(?:∈|in\b)/i)) return { op: 'in', neg: !!nin, a, set: grabSet() };
      let r = null, prev = a, o;
      while ((o = eat(/^(?:≠|!=|<>|≤|<=|≥|>=|=|==|<|>)/))) { const b = arith(); const c = { op: 'cmp', o: { '!=': '≠', '<>': '≠', '<=': '≤', '>=': '≥', '==': '=' }[o] || o, a: prev, b }; r = r ? { op: 'and', a: r, b: c } : c; prev = b; }
      return r || a;
    };
    const arith = () => { let a = term(), o; while ((o = eat(/^(?:\+|-|−)/))) a = { op: 'ar', o: o === '+' ? '+' : '-', a, b: term() }; return a; };
    const term = () => { let a = unary(), o; while ((o = eat(/^(?:×|\*|·|\/|÷|%|mod\b)/i))) a = { op: 'ar', o: /^(?:%|mod)$/i.test(o) ? 'mod' : o === '/' || o === '÷' ? '/' : '*', a, b: unary() }; return a; };
    const unary = () => (eat(/^(?:-|−)/) ? { op: 'ar', o: '-', a: { op: 'num', v: 0 }, b: unary() } : atom());
    const atom = () => {
      if (eat(/^\(/)) { const a = list(); if (!eat(/^\)/)) throw SetErr('t.a-is-not-closed.302918', 'A “(” is not closed', '「(」が閉じていません'); return a; }
      let m = eat(/^\d+(?:\.\d+)?/);
      if (m) return { op: 'num', v: Number(m) };
      m = eat(/^[\p{L}_][\p{L}\p{N}_]*/u);
      if (m) return m === v ? { op: 'var' } : { op: 'str', v: m };
      throw bad();
    };
    const cond = list();
    ws();
    if (i < body.length) throw bad();
    if (!dom) {
      // the first condition "x ∈ S" at the top
      const tops = [], flat = (c) => { if (c.op === 'and') { flat(c.a); flat(c.b); } else tops.push(c); };
      flat(cond);
      const d = tops.find((c) => c.op === 'in' && !c.neg && c.a.op === 'var');
      if (!d) throw SetErr('t.say-where-runs-u.1da56e', 'Give the range of {0}: {{0} ∈ U | …}', '{0} がどこを動くかを書いてください：{{0} ∈ U | …}', v);
      dom = d.set;
    }
    return { op: 'build', v, dom, cond, sets, src: s.trim() };
  }
  const isSet = (v) => v && typeof v === 'object' && v.set instanceof Map;
  // the value of the tree; steps: [text of the part, its value] of each operation
  function setEval(tree, defs, steps, notes) {
    const U = () => setUniverse(defs, tree).u;
    // ((28) the value of a condition of a rule for an element e)
    // ((D-146) its values: a number, a word (red), or REAL.NONE (6/x for x = 0, red + 1); its truth: true, false or REAL.NONE)
    const R = REAL, num = (x) => (typeof x === 'number' ? x : R.NONE);
    const cv = (c, e) => {
      switch (c.op) {
        case 'num': return c.v; case 'str': return c.v;
        case 'var': return e.n !== undefined ? e.n : e.t;
        case 'ar': { const a = num(cv(c.a, e)), b = num(cv(c.b, e)); return c.o === '+' ? R.add(a, b) : c.o === '-' ? R.sub(a, b) : c.o === '*' ? R.mul(a, b) : c.o === '/' ? R.div(a, b) : R.lift((p, q) => ((p % q) + q) % q)(a, b); }
        case 'cmp': {
          const a = cv(c.a, e), b = cv(c.b, e);
          if (R.isNone(a) || R.isNone(b)) return R.NONE;
          if (c.o === '=' || c.o === '≠') { const same = typeof a === 'number' && typeof b === 'number' ? a === b : String(a) === String(b); return c.o === '=' ? same : !same; }
          if (typeof a !== 'number' || typeof b !== 'number') return false;
          return c.o === '<' ? a < b : c.o === '≤' ? a <= b : c.o === '>' ? a > b : a >= b;
        }
        case 'in': { const x = cv(c.a, e), s = need(ev(c.set), '∈'); if (R.isNone(x)) return R.NONE; const has = s.set.has(c.a.op === 'var' ? e.k : elemOf(String(x)).k); return c.neg ? !has : has; } // ((QRF-37) the element itself, not its Number)
        case 'and': return R.all([() => cv(c.a, e), () => cv(c.b, e)]);
        case 'or': return R.some([() => cv(c.a, e), () => cv(c.b, e)]);
        case 'not': return R.not(cv(c.a, e));
        default: return false;
      }
    };
    const need = (v, what) => { if (!isSet(v)) throw SetErr('t.needs-a-set.9b79d8', '{0} needs a set', '{0} には集合が必要です', what); return v; };
    function ev(n) {
      let v;
      switch (n.op) {
        case 'name': if (!defs.has(n.v)) throw SetErr('t.the-set-is-not-defined-above.4f21c4', 'The set {0} is not defined above', '集合 {0} が上で決められていません', n.v); return defs.get(n.v);
        case 'lit': return mkSet(parseElems(n.v));
        case 'el': return elemOf(n.v);
        case 'or': { const a = need(ev(n.a), '∪'), b = need(ev(n.b), '∪'); v = mkSet([...a.set.values(), ...b.set.values()]); break; }
        case 'and': { const a = need(ev(n.a), '∩'), b = need(ev(n.b), '∩'); v = mkSet(Array.from(a.set.values()).filter((e) => b.set.has(e.k))); break; }
        case 'diff': { const a = need(ev(n.a), '−'), b = need(ev(n.b), '−'); v = mkSet(Array.from(a.set.values()).filter((e) => !b.set.has(e.k))); break; }
        case 'xor': { const a = need(ev(n.a), 'Δ'), b = need(ev(n.b), 'Δ'); v = mkSet([...Array.from(a.set.values()).filter((e) => !b.set.has(e.k)), ...Array.from(b.set.values()).filter((e) => !a.set.has(e.k))]); break; }
        case 'c': { const a = need(ev(n.a), T('t.the-complement.63ebdc', 'The complement', '補集合')), u = U(); v = mkSet(Array.from(u.set.values()).filter((e) => !a.set.has(e.k))); break; }
        case 'prod': {
          const a = need(ev(n.a), '×'), b = need(ev(n.b), '×');
          if (a.set.size * b.set.size > PROD_MAX) throw SetErr('t.the-product-has-more-than.427194', 'The product has more than {0} pairs', '直積の組が {0} 個を超えます', PROD_MAX);
          const out = [];
          for (const x of sortElems(Array.from(a.set.values()))) for (const y of sortElems(Array.from(b.set.values()))) out.push({ k: '(' + x.k + ',' + y.k + ')', t: '(' + x.t + ', ' + y.t + ')' });
          v = mkSet(out); break;
        }
        case 'pow': {
          const a = need(ev(n.a), 'P( )'), el0 = sortElems(Array.from(a.set.values()));
          if (el0.length > POW_MAX) throw SetErr('t.p-of-a-set-of-more-than.99adb8', 'P( ) of a set of more than {0} elements: it has 2^{1} subsets', '{0} 個を超える要素の P( ) です（部分集合は 2^{1} 個）', POW_MAX, el0.length);
          const out = [];
          for (let m = 0; m < 1 << el0.length; m++) { const s = mkSet(el0.filter((e, k) => m >> k & 1)); out.push({ k: setKey(s), t: setText(s), sub: s, size: s.set.size }); }
          out.sort((x, y) => x.size - y.size);
          v = { set: new Map(out.map((e) => [e.k, e])), ordered: true }; break;
        }
        case 'card': v = need(ev(n.a), '| |').set.size; break;
        case 'build': { const d = need(ev(n.dom), '∈'); const is = Array.from(d.set.values()).map((e) => [e, cv(n.cond, e)]), none = is.find((q) => R.isNone(q[1])); v = mkSet(is.filter((q) => q[1] === true).map((q) => q[0])); if (none && notes) (notes.none || notes).push(TF('t.for-the-condition-has-no.0cbd6e', 'For {0} = {1} the condition has no value (a division by 0, for example): it is neither true nor false', '{0} = {1} では条件に値がありません（0 で割るなど）。真でも偽でもありません', n.v, none[0].t)); break; }
        case 'rel': {
          const a = ev(n.a), b = need(ev(n.b), n.r);
          if (n.r === '∈' || n.r === '∉') { if (isSet(a)) { const k = setKey(a); v = b.set.has(k) === (n.r === '∈'); } else v = b.set.has(a.k) === (n.r === '∈'); break; }
          need(a, n.r);
          const sub = (x, y) => Array.from(x.set.keys()).every((k) => y.set.has(k));
          v = n.r === '⊆' ? sub(a, b) : n.r === '⊂' ? sub(a, b) && a.set.size < b.set.size : n.r === '⊇' ? sub(b, a) : n.r === '⊃' ? sub(b, a) && b.set.size < a.set.size
            : n.r === '=' ? sub(a, b) && sub(b, a) : !(sub(a, b) && sub(b, a));
          // ((28) ⊂ is a proper subset here: said when the sets are equal, where ⊆ would be true)
          if (notes && (n.r === '⊂' || n.r === '⊃') && sub(a, b) && sub(b, a)) notes.push(n.r === '⊂' ? T('t.read-as-a-proper-subset-if.512a1a', 'Read ⊂ as a proper subset (⊊). If ⊆ is meant, it is true.', '⊂ を真部分集合（⊊）として読みました。⊆ の意味なら真です。') : T('t.read-as-a-proper-superset-if.7e08f6', 'Read ⊃ as a proper superset (⊋). If ⊇ is meant, it is true.', '⊃ を真の上位集合（⊋）として読みました。⊇ の意味なら真です。'));
          break;
        }
        default: throw SetErr('t.x.5bab61', '?', '?');
      }
      if (steps && n.op !== 'name' && n.op !== 'lit' && n.op !== 'el') steps.push([setShow(n), v]);
      return v;
    }
    return ev(tree);
  }
  // the expression written with the signs of the setting (Aᶜ or Ā, A − B); plain text
  const PREC = { or: 1, diff: 1, xor: 1, and: 2, prod: 2 };
  function setShow(n, parent) {
    const S = { or: ' ∪ ', and: ' ∩ ', diff: ' − ', xor: ' Δ ', prod: ' × ' };
    switch (n.op) {
      case 'name': return n.v;
      case 'el': return n.v;
      case 'lit': return n.v.trim() ? '{' + n.v.trim() + '}' : '∅';
      case 'build': return '{' + n.src + '}';
      case 'c': { const a = setShow(n.a, 'c'); const simple = n.a.op === 'name' || n.a.op === 'lit'; return exam() && n.a.op === 'name' && Array.from(n.a.v).length === 1 ? n.a.v + '\u0304' : simple ? a + 'ᶜ' : '(' + a + ')ᶜ'; }
      case 'card': return '|' + setShow(n.a) + '|';
      case 'pow': return 'P(' + setShow(n.a) + ')';
      case 'rel': return setShow(n.a) + ' ' + n.r + ' ' + setShow(n.b);
      default: {
        const t = setShow(n.a, n.op) + S[n.op] + setShow(n.b, n.op + 'R');
        const pp = parent && PREC[parent.replace(/R$/, '')];
        return pp && (PREC[n.op] < pp || (PREC[n.op] === pp && /R$/.test(parent))) || parent === 'c' ? '(' + t + ')' : t;
      }
    }
  }
  // the expression as shown: as setShow, with a line over a complement in the signs of the IT exams (over the whole group)
  function setDom(n, parent) {
    const S = { or: ' ∪ ', and: ' ∩ ', diff: ' − ', xor: ' Δ ', prod: ' × ' };
    const span = (...k) => el('span', {}, ...k);
    switch (n.op) {
      case 'name': return el('span', { class: 'it-nm', 'data-n': n.v, text: setShow(n) });
      case 'el': case 'lit': case 'build': return document.createTextNode(setShow(n));
      case 'c': if (exam()) return lineOver(T('t.complement.6d5c9d', 'complement', '補集合'), setDom(n.a, 'line'), n.a.op === 'name'); return span(n.a.op === 'name' || n.a.op === 'lit' ? setDom(n.a) : span('(', setDom(n.a, 'line'), ')'), 'ᶜ');
      case 'card': return span('|', setDom(n.a), '|');
      case 'pow': return span('P(', setDom(n.a), ')');
      case 'rel': return span(setDom(n.a), ' ' + n.r + ' ', setDom(n.b));
      default: {
        const t = span(setDom(n.a, n.op), S[n.op], setDom(n.b, n.op + 'R'));
        const pp = parent && PREC[parent.replace(/R$/, '')];
        // ((D-269) brackets that were typed stay, needed or not: (A ∩ B)ᶜ ∪ (A ∩ B); not under a line over the whole of it, which is the bracket)
        return (parent && parent !== 'line' && n.paren) || (pp && (PREC[n.op] < pp || (PREC[n.op] === pp && /R$/.test(parent)))) ? span('(', t, ')') : t;
      }
    }
  }
  // the names of the sets in the expression, in order
  function setNames(n, out) { out = out || []; if (!n) return out; if (n.op === 'name' && out.indexOf(n.v) < 0) out.push(n.v); setNames(n.a, out); setNames(n.b, out); if (n.op === 'build') for (const x of n.sets) setNames(x, out); return out; }
  // whether the expression is the same for every element of a region of the Venn diagram (only ∪ ∩ − Δ ᶜ of the named sets)
  function setPointwise(n, names) {
    if (n.op === 'name') return names.indexOf(n.v) >= 0 || n.v === 'U';
    if (n.op === 'c') return setPointwise(n.a, names);
    if (['or', 'and', 'diff', 'xor'].indexOf(n.op) >= 0) return setPointwise(n.a, names) && setPointwise(n.b, names);
    return false;
  }
  // in a region (bit k: in the k-th named set), is an element in the expression
  function setRegion(n, names, mask) {
    switch (n.op) {
      case 'name': return n.v === 'U' ? true : (mask >> names.indexOf(n.v) & 1) === 1;
      case 'c': return !setRegion(n.a, names, mask);
      case 'or': return setRegion(n.a, names, mask) || setRegion(n.b, names, mask);
      case 'and': return setRegion(n.a, names, mask) && setRegion(n.b, names, mask);
      case 'diff': return setRegion(n.a, names, mask) && !setRegion(n.b, names, mask);
      case 'xor': return setRegion(n.a, names, mask) !== setRegion(n.b, names, mask);
      default: return false;
    }
  }
  // the Venn diagram of 2 or 3 sets: the elements in their regions, the regions of the answer filled
  // the places of a Venn diagram of 2 or 3 circles; a region (inside the circles of its mask, outside the others) made by clipping
  function vennGeo(n) { return n === 3 ? { W: 320, H: 268, C: [[118, 104], [202, 104], [160, 176]], R: 76, NP: [[55, 46], [265, 46], [226, 250]] } : { W: 320, H: 200, C: [[125, 100], [195, 100]], R: 70, NP: [[62, 36], [258, 36]] }; }
  function vennClips(defsEl, g, id, n) { for (let k = 0; k < n; k++) { const [cx, cy] = g.C[k]; defsEl.append(svg('clipPath', { id: id + 'c' + k }, svg('circle', { cx, cy, r: g.R }))); defsEl.append(svg('mask', { id: id + 'm' + k }, svg('rect', { x: 0, y: 0, width: g.W, height: g.H, fill: 'white' }), svg('circle', { cx, cy, r: g.R, fill: 'black' }))); } }
  // the names of the circles: each outside its circle, off its line (a long one over or under it)
  function vennNames(s, g, names) {
    return names.map((nm, k) => {
      const w = txtW(nm, 15.5), low = k === 2, long = w > (low ? 62 : 74), at = long ? [g.C[k][0] + (low ? 0 : k ? 8 : -2), low ? g.H - 9 : 22] : g.NP[k];
      s.append(svg('text', { x: at[0], y: at[1], class: 'it-v-n', 'text-anchor': 'middle' }, long && w > 92 && !low ? clipT(nm, 9) : nm));
      return [at[0] - w / 2 - 3, at[1] - 14, at[0] + w / 2 + 3, at[1] + 5];
    });
  }
  // (2.6.0, SCREENS 05) the words of a region in the region: lines as wide as the region is there, as many words as it holds (then +n). Until 2.5.1
  // three a line whatever the room: 6 12 18 of A ∩ B ran over the circles. ws: the pieces { k: of which element, w: how wide }; off: boxes to keep away from (the names)
  function vennFit(g, mask, ws, off, wMore) {
    const ok = (x, y) => x > 9 && x < g.W - 9 && y > 9 && y < g.H - 9 && g.C.every((c, k) => { const d = Math.hypot(x - c[0], y - c[1]); return mask >> k & 1 ? d < g.R - 3 : d > g.R + 3; }) && (mask || !off.some((b) => x > b[0] && x < b[2] && y > b[1] && y < b[3]));
    const runs = []; // (the widest room of each height, asked once)
    const run = (y) => {
      if (runs[y] !== undefined) return runs[y];
      let best = null, from = null;
      for (let x = 8; x <= g.W - 8; x += 2) { const in3 = ok(x, y - 6) && ok(x, y) && ok(x, y + 6); if (in3 && from === null) from = x; if (!in3 && from !== null) { if (!best || x - 2 - from > best[1] - best[0]) best = [from, x - 2]; from = null; } }
      return (runs[y] = best);
    };
    let mid = 0, cnt = 0, best = null;
    for (let y = 16; y < g.H - 12; y += 4) { const q = run(y); if (q) { mid += y * (q[1] - q[0]); cnt += q[1] - q[0]; } }
    mid = cnt ? mid / cnt : g.H / 2;
    const widest = Math.max(0, ...runs.filter(Boolean).map((q) => q[1] - q[0]));
    if (!ws.length) return { L: [], shown: 0, most: widest };
    const most = ws.filter((x) => x.k < 12).length, of = (i) => (i < ws.length ? ws[i].k : -1);
    for (let n = 1; n <= 5; n++) for (let y0 = 16; y0 + (n - 1) * 14 < g.H - 12; y0 += 2) {
      const L = [];
      let i = 0, bad = false;
      for (let j = 0; j < n && !bad; j++) {
        const q = run(y0 + j * 14);
        if (!q) { bad = true; break; }
        const room = q[1] - q[0], it = [];
        let w = 0;
        while (i < most && w + (it.length ? 4 : 0) + ws[i].w <= room) { w += (it.length ? 4 : 0) + ws[i].w; it.push(i); i++; }
        // (the last line keeps room for +n)
        if (j === n - 1 && i < ws.length) while (it.length && w + 4 + wMore > room) { const k = it.pop(); i = k; w -= ws[k].w + (it.length ? 4 : 0); }
        L.push({ x: (q[0] + q[1]) / 2, y: y0 + j * 14, it, room, w });
      }
      if (bad || L.some((l, j) => !l.it.length && !(j === n - 1 && i < ws.length && l.room >= wMore))) continue;
      // (an element of which a piece only is there: none of it)
      if (i && i < ws.length && of(i) === of(i - 1)) { const cut = of(i); while (i && of(i - 1) === cut) i--; for (const l of L) l.it = l.it.filter((x) => x < i); if (L.slice(0, -1).some((l) => !l.it.length)) continue; }
      const k = i * 100 - n * 12 - Math.abs(y0 + (n - 1) * 7 - mid) - (Math.max(...L.map((l) => l.x)) - Math.min(...L.map((l) => l.x))) * 2 + Math.min(...L.map((l) => l.room - l.w), 12);
      if (!best || k > best.k) best = { k, L, shown: i ? of(i - 1) + 1 : 0 };
    }
    return best || { L: [], shown: 0 };
  }
  function vennRegion(g, id, n, mask, cls) {
    let node = svg('rect', { x: 4, y: 4, width: g.W - 8, height: g.H - 8, rx: 6, class: cls });
    for (let k = 0; k < n; k++) { const gg = svg('g', mask >> k & 1 ? { 'clip-path': 'url(#' + id + 'c' + k + ')' } : { mask: 'url(#' + id + 'm' + k + ')' }); gg.append(node); node = gg; }
    return node;
  }
  // (the review of 12-06, 11:50: the pictures linked to the calculation) a Venn diagram that answers a tap: on an element (onPick({ k })) or
  // in a region (onPick({ mask })); s.light({ mask, region, k, ks, circle } or null) lights it from the outside: the region, the circles of
  // the sets (an element: the sets it is in), the elements
  function vennPickable(s, g, id, n, onPick) {
    s.classList.add('it-pickable');
    const selG = svg('g', { class: 'it-v-selg', 'pointer-events': 'none' });
    s.insertBefore(selG, s.querySelector('.it-v-c'));
    const circles = Array.from(s.querySelectorAll('.it-v-c')), labels = Array.from(s.querySelectorAll('.it-v-n')).slice(0, n);
    s.light = (w) => {
      selG.textContent = '';
      for (const t of s.querySelectorAll('tspan.sel')) t.classList.remove('sel');
      circles.forEach((c, k) => { const on = !!w && (w.circle !== undefined ? w.circle === k : w.mask !== undefined && (w.mask >> k & 1) === 1); c.classList.toggle('on', on); if (labels[k]) labels[k].classList.toggle('on', on); });
      if (!w) return;
      if (w.region) selG.append(vennRegion(g, id, n, w.mask, 'it-v-sel'));
      const ks = new Set(w.ks || (w.k !== undefined ? [w.k] : []));
      if (ks.size) for (const t of s.querySelectorAll('tspan[data-k]')) if (ks.has(t.dataset.k)) t.classList.add('sel');
    };
    s.addEventListener('click', (ev) => {
      const t = ev.target.closest && ev.target.closest('tspan[data-k]');
      if (t) { onPick({ k: t.dataset.k }); return; }
      const m = s.getScreenCTM();
      if (!m) return;
      const pt = s.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY;
      const q = pt.matrixTransform(m.inverse());
      if (q.x < 4 || q.y < 4 || q.x > g.W - 4 || q.y > g.H - 4) return;
      let mask = 0;
      for (let k = 0; k < n; k++) if (Math.hypot(q.x - g.C[k][0], q.y - g.C[k][1]) <= g.R) mask |= 1 << k;
      onPick({ mask });
    });
  }
  // the sets tool: the diagram, the answer and the names in the expression lit together
  function setLink(pic, info, vn, D, tree, v, chips, exDom) {
    const n = vn.length, uni = setUniverse(D.defs, tree), all = sortElems(Array.from(uni.u.set.values()));
    const maskOf = (k) => vn.reduce((m, nm, i) => m | (D.defs.get(nm).set.has(k) ? 1 << i : 0), 0);
    const byK = new Map(all.map((e) => [e.k, e]));
    const inRes = (k) => isSet(v) && v.set.has(k);
    const jn = (xs) => xs.join(T('t.x.d3bc9a', ', ', '、'));
    const where = (mask) => { const ins = vn.filter((x, i) => mask >> i & 1), outs = vn.filter((x, i) => !(mask >> i & 1)); return { ins, outs }; };
    const pw = tree && setPointwise(tree, vn);
    const lightChips = (ks) => { for (const [k, c] of chips) c.classList.toggle('sel', ks.has(k)); };
    const nms = !exDom.querySelectorAll ? [] : exDom.matches('.it-nm') ? [exDom] : Array.from(exDom.querySelectorAll('.it-nm'));
    const pick = (w) => {
      for (const x of nms) x.classList.toggle('sel', w.name !== undefined && x.dataset.n === w.name);
      if (w.k !== undefined) {
        const e = byK.get(w.k) || (isSet(v) && v.set.get(w.k));
        if (!e) return;
        const mask = maskOf(w.k), { ins, outs } = where(mask);
        pic.light({ mask, k: w.k }); lightChips(new Set([w.k]));
        info.textContent = (ins.length ? TF('t.in.3a4e51', '{0}: in {1}', '{0}：{1} に入る', e.t, jn(ins)) + (outs.length ? T('t.x.d2d586', '; ', '。') + TF('t.not-in.ea4a5c', 'not in {0}', '{0} には入らない', jn(outs)) : '') : TF('t.in-none-of.0dd6d7', '{0}: in none of {1}', '{0}：{1} のどれにも入らない', e.t, jn(vn))) +
          ' · ' + (inRes(w.k) ? T('t.in-the-answer.842820', 'in the answer', '答えに入る') : T('t.not-in-the-answer.3842ee', 'not in the answer', '答えには入らない'));
        return;
      }
      if (w.mask !== undefined) {
        const list = all.filter((e) => maskOf(e.k) === w.mask), { ins, outs } = where(w.mask);
        pic.light({ mask: w.mask, region: true, ks: list.map((e) => e.k) }); lightChips(new Set(list.map((e) => e.k).filter(inRes)));
        const place = !ins.length ? TF('t.outside.dc32fc', 'Outside {0}', '{0} の外', jn(outs)) : !outs.length ? TF('t.inside.abe8a0', 'Inside {0}', '{0} のすべての中', jn(ins)) : TF('t.in-not-in.637823', 'In {0}, not in {1}', '{0} の中で {1} の外', jn(ins), jn(outs));
        const els = list.length ? list.slice(0, 20).map((e) => e.t).join(', ') + (list.length > 20 ? ', …' : '') : T('t.no-elements.91bfd8', 'no elements', '要素なし');
        info.textContent = place + ': ' + els + (pw ? ' · ' + (setRegion(tree, vn, w.mask) ? T('t.part-of-the-answer.062072', 'part of the answer', '答えの部分') : T('t.not-part-of-the-answer.141bd2', 'not part of the answer', '答えの外')) : '');
        return;
      }
      if (w.name !== undefined) {
        const i = vn.indexOf(w.name);
        const set = D.defs.get(w.name);
        if (!set) return;
        const ks = Array.from(set.set.keys());
        pic.light(i >= 0 ? { circle: i, ks } : { ks }); lightChips(new Set(ks.filter(inRes)));
        info.textContent = w.name + ' = ' + setText(set);
      }
    };
    vennPickable(pic, pic._geo, pic._id, n, pick);
    for (const [k, c] of chips) { c.addEventListener('click', () => pick({ k })); }
    for (const x of nms) x.addEventListener('click', () => pick({ name: x.dataset.n }));
  }
  function venn(names, defs, tree, result) {
    const g = vennGeo(names.length), { W, H, C, R } = g;
    const s = svg('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'it-venn', role: 'img', 'aria-label': T('t.venn-diagram.298299', 'Venn diagram', 'ベン図') });
    const defsEl = svg('defs');
    s.append(defsEl);
    const uni = setUniverse(defs, tree);
    const pw = tree && setPointwise(tree, names);
    // the regions filled: an image of each region made by clipping (a region: inside the sets of its mask, outside the others)
    const id = 'v' + Math.random().toString(36).slice(2, 8);
    s._geo = g; s._id = id;
    vennClips(defsEl, g, id, names.length);
    s.append(svg('rect', { x: 4, y: 4, width: W - 8, height: H - 8, rx: 6, class: 'it-v-u' }));
    if (pw) for (let mask = 0; mask < 1 << names.length; mask++) if (setRegion(tree, names, mask)) s.append(vennRegion(g, id, names.length, mask, 'it-v-fill'));
    names.forEach((nm, k) => s.append(svg('circle', { cx: C[k][0], cy: C[k][1], r: R, class: 'it-v-c' })));
    // the names
    const off = vennNames(s, g, names).concat([[8, 6, 30, 27]]);
    s.append(svg('text', { x: 14, y: 22, class: 'it-v-n' }, 'U'));
    // the elements, each in its region
    const byMask = new Map();
    const all = sortElems(Array.from(uni.u.set.values()));
    for (const e of all) {
      let mask = 0;
      names.forEach((nm, k) => { if (defs.get(nm).set.has(e.k)) mask |= 1 << k; });
      if (!byMask.has(mask)) byMask.set(mask, []);
      byMask.get(mask).push(e);
    }
    const inRes = (e) => isSet(result) && result.set.has(e.k);
    for (const [mask, list] of byMask) {
      // ((REVIEW-2) each element in full: a long one in smaller letters, and in pieces when it is wider than the region; those that have no room are counted, +n)
      const most = vennFit(g, mask, [], off, 0).most, fs = (e) => (txtW(e.t, 12) > Math.min(most, 64) ? 10 : 12), w = (e) => (x) => txtW(x, fs(e) * (inRes(e) ? 1.07 : 1));
      const ts = list.flatMap((e, k) => wrapT(e.t, w(e)(e.t) > most - 2 ? most * 0.78 : most - 2, w(e)).map((t) => ({ t, k, w: w(e)(t) }))), fit = vennFit(g, mask, ts, off, txtW('+' + list.length, 11.5));
      fit.L.forEach((ln, li) => {
        const t = svg('text', { x: ln.x, y: ln.y + 4, 'text-anchor': 'middle', class: 'it-v-e' });
        ln.it.forEach((i, a) => { const e = list[ts[i].k]; if (a) t.append(' '); t.append(svg('tspan', { class: inRes(e) ? 'it-v-on' : '', 'data-k': e.k, 'font-size': fs(e) < 12 ? 10 : undefined }, ts[i].t)); });
        if (li === fit.L.length - 1 && fit.shown < list.length) { if (ln.it.length) t.append(' '); t.append(svg('tspan', { class: 'it-v-more' }, '+' + (list.length - fit.shown))); }
        s.append(t);
      });
    }
    return s;
  }
  const clipT = (t, n) => (Array.from(t).length > n ? Array.from(t).slice(0, n - 1).join('') + '…' : t);
  // the code of the expression: Python, JavaScript, Java, C and Verilog (a set as the bits of U)
  function setCode(tree0, defs, order) {
    // ((28) a set written by a rule: its elements)
    const outB = (n) => { if (!n || typeof n !== 'object') return n; if (n.op === 'build') return { op: 'lit', v: sortElems(Array.from(setEval(n, defs).set.values())).map((e) => e.t.replace('−', '-')).join(', ') }; const c = Object.assign({}, n); if (c.a) c.a = outB(c.a); if (c.b) c.b = outB(c.b); return c; };
    const tree = outB(tree0);
    const names = order.filter((n) => setNames(tree0).indexOf(n) >= 0 || n === 'U');
    const lit = (n) => { try { return sortElems(Array.from(mkSet(parseElems(n.v)).set.values())); } catch (e) { return []; } };
    const pyEl = (e) => (e.d !== undefined ? e.d : e.n !== undefined ? String(e.n) : JSON.stringify(e.t)); // ((QRF-37) the exact number)
    const py = (n) => {
      switch (n.op) {
        case 'name': return n.v; case 'el': return pyEl(elemOf(n.v));
        case 'lit': { const l = lit(n); return l.length ? '{' + l.map(pyEl).join(', ') + '}' : 'set()'; }
        case 'or': return '(' + py(n.a) + ' | ' + py(n.b) + ')'; case 'and': return '(' + py(n.a) + ' & ' + py(n.b) + ')';
        case 'diff': return '(' + py(n.a) + ' - ' + py(n.b) + ')'; case 'xor': return '(' + py(n.a) + ' ^ ' + py(n.b) + ')';
        case 'c': return '(U - ' + py(n.a) + ')'; case 'card': return 'len(' + py(n.a) + ')';
        case 'prod': return 'set(itertools.product(' + py(n.a) + ', ' + py(n.b) + '))';
        case 'pow': return '[set(c) for r in range(len(' + py(n.a) + ') + 1) for c in itertools.combinations(' + py(n.a) + ', r)]';
        case 'rel': return n.r === '∈' ? py(n.a) + ' in ' + py(n.b) : n.r === '∉' ? py(n.a) + ' not in ' + py(n.b) : py(n.a) + ' ' + ({ '⊆': '<=', '⊂': '<', '⊇': '>=', '⊃': '>', '=': '==', '≠': '!=' }[n.r]) + ' ' + py(n.b);
        default: return '?';
      }
    };
    const js = (n) => {
      switch (n.op) {
        case 'name': return n.v; case 'el': return pyEl(elemOf(n.v));
        case 'lit': return 'new Set([' + lit(n).map(pyEl).join(', ') + '])';
        case 'or': return js(n.a) + '.union(' + js(n.b) + ')'; case 'and': return js(n.a) + '.intersection(' + js(n.b) + ')';
        case 'diff': return js(n.a) + '.difference(' + js(n.b) + ')'; case 'xor': return js(n.a) + '.symmetricDifference(' + js(n.b) + ')';
        case 'c': return 'U.difference(' + js(n.a) + ')'; case 'card': return js(n.a) + '.size';
        case 'prod': return '/* × */ [...' + js(n.a) + '].flatMap((x) => [...' + js(n.b) + '].map((y) => [x, y]))';
        case 'pow': return '/* P() */ [...' + js(n.a) + '].reduce((ps, x) => ps.concat(ps.map((s) => [...s, x])), [[]])';
        case 'rel': return n.r === '∈' ? js(n.b) + '.has(' + js(n.a) + ')' : n.r === '∉' ? '!' + js(n.b) + '.has(' + js(n.a) + ')' : n.r === '⊆' ? js(n.a) + '.isSubsetOf(' + js(n.b) + ')'
          : n.r === '⊂' ? '(' + js(n.a) + '.isSubsetOf(' + js(n.b) + ') && ' + js(n.a) + '.size < ' + js(n.b) + '.size)' : n.r === '⊇' ? js(n.a) + '.isSupersetOf(' + js(n.b) + ')'
            : n.r === '⊃' ? '(' + js(n.a) + '.isSupersetOf(' + js(n.b) + ') && ' + js(n.a) + '.size > ' + js(n.b) + '.size)' : (n.r === '≠' ? '!' : '') + '(' + js(n.a) + '.isSubsetOf(' + js(n.b) + ') && ' + js(n.b) + '.isSubsetOf(' + js(n.a) + '))';
        default: return '?';
      }
    };
    // Java: one statement a step
    let k = 0;
    const jl = [];
    const java = (n) => {
      const nv = () => 'r' + (++k);
      switch (n.op) {
        case 'name': return n.v; case 'el': return pyEl(elemOf(n.v));
        case 'lit': { const v = nv(); jl.push('Set<Object> ' + v + ' = new HashSet<>(List.of(' + lit(n).map(pyEl).join(', ') + '));'); return v; }
        case 'or': case 'and': case 'diff': case 'c': {
          const a = n.op === 'c' ? 'U' : java(n.a), b = n.op === 'c' ? java(n.a) : java(n.b), v = nv();
          jl.push('Set<Object> ' + v + ' = new HashSet<>(' + a + ');');
          jl.push(v + '.' + (n.op === 'or' ? 'addAll' : n.op === 'and' ? 'retainAll' : 'removeAll') + '(' + b + ');');
          return v;
        }
        case 'xor': { const a = java(n.a), b = java(n.b), v = nv(), w = nv(); jl.push('Set<Object> ' + v + ' = new HashSet<>(' + a + '); ' + v + '.addAll(' + b + ');'); jl.push('Set<Object> ' + w + ' = new HashSet<>(' + a + '); ' + w + '.retainAll(' + b + ');'); jl.push(v + '.removeAll(' + w + ');'); return v; }
        case 'card': return java(n.a) + '.size()';
        case 'rel': { const a = java(n.a), b = java(n.b); return n.r === '∈' ? b + '.contains(' + a + ')' : n.r === '∉' ? '!' + b + '.contains(' + a + ')' : n.r === '⊆' ? b + '.containsAll(' + a + ')' : n.r === '⊂' ? '(' + b + '.containsAll(' + a + ') && ' + a + '.size() < ' + b + '.size())' : n.r === '⊇' ? a + '.containsAll(' + b + ')' : n.r === '⊃' ? '(' + a + '.containsAll(' + b + ') && ' + a + '.size() > ' + b + '.size())' : (n.r === '≠' ? '!' : '') + a + '.equals(' + b + ')'; }
        default: throw new Error('java');
      }
    };
    let javaText;
    try { const last = java(tree); javaText = jl.concat([(/\.(size|contains|equals|containsAll)\(|^\(/.test(last) ? 'var answer = ' : 'Set<Object> answer = ') + last + ';']).join('\n'); }
    catch (e) { javaText = '// ' + T('t.and-p-are-not-written-in.ca7065', '× and P( ) are not written in Java here', '× と P( ) は Java では書き出しません'); }
    // C and Verilog: each element of U a bit
    const uni = setUniverse(defs, tree0).u, ue = sortElems(Array.from(uni.set.values())), bit = new Map(ue.map((e, i) => [e.k, i]));
    const mask = (s) => { let m = 0n; for (const k of s.set.keys()) if (bit.has(k)) m |= 1n << BigInt(bit.get(k)); return m; };
    const nb = ue.length;
    const bitsOK = !/(prod|pow)/.test(JSON.stringify(tree));
    const hex = (m) => '0x' + m.toString(16).toUpperCase();
    const cx = (n) => {
      switch (n.op) {
        case 'name': return n.v; case 'el': return '((' + 'X' + ' >> ' + (bit.has(elemOf(n.v).k) ? bit.get(elemOf(n.v).k) : '?') + ') & 1)';
        case 'lit': return hex(mask(mkSet(parseElems(n.v)))) + 'ULL';
        case 'or': return '(' + cx(n.a) + ' | ' + cx(n.b) + ')'; case 'and': return '(' + cx(n.a) + ' & ' + cx(n.b) + ')';
        case 'diff': return '(' + cx(n.a) + ' & ~' + cx(n.b) + ')'; case 'xor': return '(' + cx(n.a) + ' ^ ' + cx(n.b) + ')';
        case 'c': return '(U & ~' + cx(n.a) + ')'; case 'card': return '__builtin_popcountll(' + cx(n.a) + ')';
        case 'rel': return n.r === '∈' || n.r === '∉' ? (n.r === '∉' ? '!' : '') + '((' + cx(n.b) + ' >> ' + (bit.has(elemOf(n.a.v).k) ? bit.get(elemOf(n.a.v).k) : 0) + ') & 1)' : n.r === '⊆' ? '((' + cx(n.a) + ' & ~' + cx(n.b) + ') == 0)' : n.r === '=' ? '(' + cx(n.a) + ' == ' + cx(n.b) + ')' : n.r === '≠' ? '(' + cx(n.a) + ' != ' + cx(n.b) + ')' : '/* ' + n.r + ' */ ((' + cx(n.a) + ' & ~' + cx(n.b) + ') == 0 && ' + cx(n.a) + ' != ' + cx(n.b) + ')';
        default: return '?';
      }
    };
    const vx = (n) => {
      switch (n.op) {
        case 'name': return n.v; case 'lit': return nb + "'b" + mask(mkSet(parseElems(n.v))).toString(2).padStart(nb, '0');
        case 'or': return '(' + vx(n.a) + ' | ' + vx(n.b) + ')'; case 'and': return '(' + vx(n.a) + ' & ' + vx(n.b) + ')';
        case 'diff': return '(' + vx(n.a) + ' & ~' + vx(n.b) + ')'; case 'xor': return '(' + vx(n.a) + ' ^ ' + vx(n.b) + ')';
        case 'c': return '(U & ~' + vx(n.a) + ')'; case 'card': return '$countones(' + vx(n.a) + ')';
        default: return null;
      }
    };
    const legend = ue.slice(0, 64).map((e, i) => 'bit ' + i + ' = ' + e.t).join(', ') + (ue.length > 64 ? ', …' : '');
    const cDefs = names.map((n) => 'uint64_t ' + n + ' = ' + hex(mask(defs.get(n) || mkSet([]))) + 'ULL;').concat(names.indexOf('U') < 0 ? ['uint64_t U = ' + hex(mask(uni)) + 'ULL;'] : []);
    const cText = !bitsOK ? '// ' + T('t.and-p-are-not-written-as.b21320', '× and P( ) are not written as bits', '× と P( ) はビットでは書き出しません') : nb > 64 ? '// ' + T('t.u-has-more-than-64-elements.d537f2', 'U has more than 64 elements: not as one uint64_t', 'U の要素が 64 個を超えるので、uint64_t 1 つでは書けません')
      : '// ' + legend + '\n' + cDefs.join('\n') + '\n' + (tree.op === 'rel' || tree.op === 'card' ? 'int' : 'uint64_t') + ' answer = ' + cx(tree) + ';';
    const vBody = bitsOK ? vx(tree) : null;
    const vText = !vBody || tree.op === 'rel' ? '// ' + T('t.only-and-are-written-as-an.d7a043', 'Only ∪ ∩ − Δ ᶜ and | | are written as an assign', 'assign で書くのは ∪ ∩ − Δ ᶜ と | | だけです')
      : '// ' + legend + '\nwire [' + (nb - 1) + ':0] ' + names.concat(names.indexOf('U') < 0 ? ['U'] : []).join(', ') + ';\n' + (tree.op === 'card' ? 'wire [31:0] Y;  // $countones: SystemVerilog\n' : 'wire [' + (nb - 1) + ':0] Y;\n') + 'assign Y = ' + vBody + ';';
    const pyDefs = order.map((n) => n + ' = ' + (defs.get(n).set.size ? '{' + sortElems(Array.from(defs.get(n).set.values())).map(pyEl).join(', ') + '}' : 'set()')).concat(order.indexOf('U') < 0 && /'c'/.test(JSON.stringify(tree)) ? ['U = ' + '{' + ue.map(pyEl).join(', ') + '}'] : []);
    const jsDefs = order.map((n) => 'const ' + n + ' = new Set([' + sortElems(Array.from(defs.get(n).set.values())).map(pyEl).join(', ') + ']);').concat(order.indexOf('U') < 0 && /'c'/.test(JSON.stringify(tree)) ? ['const U = new Set([' + ue.map(pyEl).join(', ') + ']);'] : []);
    return [
      ['py', 'Python', (/(prod|pow)/.test(JSON.stringify(tree)) ? 'import itertools\n' : '') + pyDefs.join('\n') + '\nanswer = ' + py(tree)],
      ['js', 'JavaScript', '// ' + T('t.set-methods-of-es2025-union.202557', 'Set methods of ES2025 (union, intersection …)', 'ES2025 の Set のメソッド（union・intersection など）') + '\n' + jsDefs.join('\n') + '\nconst answer = ' + js(tree) + ';'],
      ['java', 'Java', javaText],
      ['c', 'C', cText],
      ['v', 'Verilog', vText]
    ];
  }
  window.QIT._.sets = { setParse, setEval, setDefs, setText, setShow, setRegion, setPointwise, setNames, setCode, mkSet, parseElems };
  tools.sets = function (arg) {
    const p = toolPanel('sets', T('t.sets-and-venn-diagrams.40815d', 'Sets and Venn diagrams', '集合とベン図'), (p) => {
      const sv = kept('sets') || {};
      const [rDefs, inDefs] = field(T('t.sets-one-a-line.56ba43', 'Sets (one per line)', '集合（1 行に 1 つ）'), sv.defs !== undefined ? sv.defs : 'U = {1..10}\nA = {1, 2, 3, 4, 5}\nB = {2, 4, 6, 8}\nC = {3, 6, 9}', { multi: true, rows: 4, keys: 'sets' });
      const [rEx, inEx] = field(T('t.expression.97b695', 'Expression', '式'), sv.ex !== undefined ? sv.ex : '(A ∪ B) ∩ C', { ph: 'A ∪ B', keys: 'setx' });
      const signs = signRow(inEx, [['∪', T('t.union.67ad5a', 'union', '和集合')], ['∩', T('t.intersection.4b6914', 'intersection', '積集合（共通部分）')], ['−', T('t.difference.48d53c', 'difference', '差集合')], ['Δ', T('t.symmetric-difference.fda22a', 'symmetric difference', '対称差')],
        ['Aᶜ', T('t.complement.6d5c9d', 'complement', '補集合'), 'ᶜ'], ['∈', T('t.is-an-element-of.3e64de', 'is an element of', '要素である')], ['∉', T('t.is-not-an-element-of.434e0d', 'is not an element of', '要素でない')], ['⊆', T('t.subset.32ee4f', 'subset', '部分集合')], ['⊂', T('t.proper-subset.48230f', 'proper subset', '真部分集合')],
        ['×', T('t.product-pairs.d256bf', 'product (pairs)', '直積')], ['P(', T('t.power-set.b6dece', 'power set', 'べき集合')], ['|', T('t.number-of-elements-a.8ec933', 'number of elements |A|', '要素の数 |A|')], ['( )', T('t.parentheses.3d4beb', 'parentheses', 'かっこ')], ['{ }', T('t.braces.25c132', 'Braces', '波かっこ')]]);
      const msg = msgEl();
      const out = outBox();
      const hint = el('div', { class: 'form-hint', text: T('t.the-complement-is-taken-in-u.5ed207', 'The complement is taken in U (when there is no U, in the union of the sets above and in the expression). ᶜ (or a line over: Ā), then × and ∩, then ∪, − and Δ, from the left; ( ) changes the order. ⊂ is a proper subset (⊊), ⊆ a subset. A range: {1..10}; “…”: {1, …, 10}, {2, 4, …, 20}. By a rule: {x ∈ A | x mod 2 = 0}, {x | x ∈ U, x > 3} (= ≠ < ≤ > ≥, + − × / mod, ∧ ∨ ¬, ∈ ∉). Full-width letters and digits are the same as half-width.',
        '補集合は U の中で考えます（U がないときは上の集合と式の中の集合すべての和集合）。計算の順は ᶜ（上の線 Ā でも）、次に × と ∩、次に ∪・−・Δ（左から）。( ) で順を変えられます。⊂ は真部分集合（⊊）、⊆ は部分集合。範囲：{1..10}、「…」：{1, …, 10}、{2, 4, …, 20}。条件で：{x ∈ A | x mod 2 = 0}、{x | x ∈ U, x > 3}（= ≠ < ≤ > ≥、+ − × / mod、∧ ∨ ¬、∈ ∉）。全角の英数字は半角と同じです。') });
      const run = A.answersOf([out], () => {
        keep('sets', { defs: inDefs.value, ex: inEx.value });
        msg.textContent = ''; out.textContent = '';
        let D, tree, steps = [], v;
        const notes = [];
        try {
          D = setDefs(inDefs.value);
          if (!inEx.value.trim()) return;
          tree = setParse(inEx.value);
          v = setEval(tree, D.defs, steps, notes);
        } catch (e) { msg.textContent = errText(e); return; }
        // the answer: each element a part that lights the diagram (up to 300 elements)
        const chips = new Map();
        const ansV = el('span', { class: 'it-ans-v' });
        const arr = isSet(v) ? (v.ordered ? Array.from(v.set.values()) : sortElems(Array.from(v.set.values()))) : null;
        if (arr && arr.length && arr.length <= 300) {
          ansV.append('{');
          arr.forEach((e, i) => { if (i) ansV.append(', '); const c = el('span', { class: 'it-el', 'data-k': e.k, text: e.t }); chips.set(e.k, c); ansV.append(c); });
          ansV.append('}');
        } else ansV.textContent = setText(v);
        const exDom = setDom(tree);
        out.append(block(null, el('div', { class: 'it-ans' }, el('span', { class: 'it-ans-ex' }, exDom), el('span', { class: 'it-ans-eq', text: ' = ' }), ansV)),
          answerBar({ tool: 'sets', val: () => (oneNum(v) === undefined ? null : { v: oneNum(v), approx: false }), input: () => inEx.value.trim() + '  (' + oneLine(inDefs.value) + ')', text: () => inEx.value.trim() + ' = ' + setText(v), answer: () => setText(v), state: () => ({ defs: inDefs.value, ex: inEx.value }), title: T('t.sets.2ab262', 'Sets', '集合') }));
        if (isSet(v)) out.append(el('div', { class: 'it-note', text: TF('t.elements.d2aef1', '{0} elements', '要素の数：{0}', v.set.size) }));
        const uv = setUniverse(D.defs, tree);
        if (uv.made && JSON.stringify(tree).indexOf('"c"') >= 0) out.append(el('div', { class: 'it-note', text: uv.lits ? T('t.there-is-no-u-the-complement.b59d60', 'There is no U: the complement is taken in the union of the sets above and those written in the expression', 'U がないので、補集合は上の集合と式に書いた集合すべての和集合の中で考えました') : T('t.there-is-no-u-the-complement.cc151c', 'There is no U: the complement is taken in the union of the sets above', 'U がないので、補集合は上の集合すべての和集合の中で考えました') }));
        for (const nt of notes) out.append(el('div', { class: 'it-note it-read', role: 'note', text: nt }));
        const names = setNames(tree).filter((n) => n !== 'U');
        const other = names.length === 1 ? D.order.find((n) => n !== names[0] && n !== 'U') : null;
        const vn = names.length >= 2 && names.length <= 3 ? names : other ? [names[0], other] : null;
        if (vn) {
          const pic = venn(vn, D.defs, tree, v), info = el('div', { class: 'it-note it-v-info', 'aria-live': 'polite' });
          out.append(block(T('t.venn-diagram.298299', 'Venn diagram', 'ベン図'), pic, info, el('div', { class: 'it-note', text: (setPointwise(tree, vn) ? T('t.filled-the-answer-the.810b6d', 'Filled: the answer. The elements of the answer are in bold.', '塗った部分が答え。答えの要素は太字です。') : T('t.the-elements-of-the-answer.577bc7', 'The elements of the answer are in bold.', '答えの要素は太字です。')) + ' ' + T('t.tap-an-element-a-region-or-a.af220e', 'Tap an element, a region or a part of the answer: they light together.', '要素・領域・答えの部分をタップすると、対応するところが一緒に光ります。') })));
          setLink(pic, info, vn, D, tree, v, chips, exDom);
        }
        if (steps.length > 1) out.append(fold(T('t.step-by-step.c16dfd', 'Step by step', '途中の計算'), false, table([T('t.part.88be9d', 'Part', '部分'), T('t.value.8dce17', 'Value', '値')], steps.map(([t, x]) => [{ text: t, 'aria-label': barLabel(t) && t.replace(/([A-Z])\u0304/g, T('t.complement.6d5c9d', 'complement', '補集合') + ' $1') }, setText(x)]))));
        out.append(fold(T('t.as-code-python-javascript.cbeb78', 'As code (Python, JavaScript, Java, C, Verilog)', 'コードで書く（Python・JavaScript・Java・C・Verilog）'), false, codeBlock(setCode(tree, D.defs, D.order))));
      }, 200);
      inDefs.addEventListener('input', run); inEx.addEventListener('input', run);
      p.body.append(el('div', { class: 'it-tool' }, exampleRow([
        ['(A ∪ B) ∩ C', { ex: '(A ∪ B) ∩ C' }], ['A Δ B', { ex: 'A Δ B' }], ['(A ∩ B)ᶜ', { ex: '(A ∩ B)ᶜ' }], ['|A ∪ B|', { ex: '|A ∪ B|' }], ['P({a, b, c})', { ex: 'P({a, b, c})' }], ['3 ∈ A ∩ C', { ex: '3 ∈ A ∩ C' }]
      ], (v) => { inEx.value = v.ex; run(); }), rDefs, rEx, signs, msg, out, hint));
      p.run = run;
      p.setState = (st) => { if (st.defs !== undefined) inDefs.value = st.defs; if (st.ex !== undefined) inEx.value = st.ex; run(); };
    });
    if (arg && arg.state && p.setState) p.setState(arg.state); else p.run();
    return p;
  };
  // ================================================================ 2. logic and truth tables
  // The tree: { op: 'v', v }, { op: 'k', v: 0|1 }, { op: 'not', a }, { op: 'and'|'or'|'xor'|'nand'|'nor'|'imp'|'iff', a, b }.
  // Signs understood: ¬ ~ ! NOT, a line over (p̄, p'), ∧ ・ · & && AND (and letters side by side when every name is one letter: AB),
  // ∨ ＋ + | || OR, ⊕ XOR, ↑ NAND, ↓ NOR, → ⇒ -> =>, ↔ ⇔ ≡ <-> <=>, 0 1. Order: ¬, then ∧ ↑, then ⊕, then ∨ ↓, then →, then ↔.
  // ((2.0.0, the review of 12-07 16:10, 26) also ⊼ NAND, ⊽ NOR, ⊻ ≢ XOR, ⊤ 1, ⊥ 0; ← ⇐ (p ← q is q → p), ↛ (p ↛ q is ¬(p → q)) and ↚
  // (p ↚ q is ¬(q → p)), on the level of →, read so and said; up to 8 variables (the Karnaugh map as before))
  const LOG_MAXV = 8;
  const LOP = { '∧': 'and', '・': 'and', '·': 'and', '&': 'and', '&&': 'and', '∨': 'or', '＋': 'or', '+': 'or', '|': 'or', '||': 'or', '⊕': 'xor', '↑': 'nand', '↓': 'nor',
    '→': 'imp', '⇒': 'imp', '->': 'imp', '=>': 'imp', '↔': 'iff', '⇔': 'iff', '≡': 'iff', '<->': 'iff', '<=>': 'iff',
    '⊼': 'nand', '⊽': 'nor', '⊻': 'xor', '≢': 'xor', '←': 'cimp', '⇐': 'cimp', '↛': 'nimp', '↚': 'ncimp' };
  const LWORD = { and: 'and', or: 'or', xor: 'xor', nand: 'nand', nor: 'nor', imp: 'imp', iff: 'iff', xnor: 'iff' };
  function logTokens(src) {
    const out = [];
    const s = overLine(halfW(src)); // ((2.0.0, 28) Ā written as one character: A with the line over it; full-width as half-width)
    let i = 0;
    const typed = typedAs(out, s);
    while (i < s.length) {
      typed(i);
      const c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      const two = s.slice(i, i + 3);
      const sym = ['<=>', '<->', '&&', '||', '->', '=>'].find((x) => two.startsWith(x));
      if (sym) { out.push({ t: 'op', v: LOP[sym] }); i += sym.length; continue; }
      if (LOP[c]) { out.push({ t: 'op', v: LOP[c] }); i++; continue; }
      if (c === '¬' || c === '~' || c === '!' || c === '￢') { out.push({ t: 'not' }); i++; continue; }
      if (c === '⊤' || c === '⊥') { out.push({ t: 'k', v: c === '⊤' ? 1 : 0 }); i++; continue; }
      if (c === '̄' || c === '̅' || c === "'" || c === '’' || c === '¯') { out.push({ t: 'bar' }); i++; continue; }
      if (c === '(' || c === ')') { out.push({ t: c }); i++; continue; }
      const w = /^[\p{L}_][\p{L}\p{N}_]*/u.exec(s.slice(i));
      if (w) {
        const lw = w[0].toLowerCase();
        if (lw === 'not') out.push({ t: 'not' });
        else if (LWORD[lw]) out.push({ t: 'op', v: LWORD[lw] });
        else if (lw === 'true') out.push({ t: 'k', v: 1 });
        else if (lw === 'false') out.push({ t: 'k', v: 0 });
        else out.push({ t: 'v', v: w[0] });
        i += w[0].length; continue;
      }
      const d = /^[01]+/.exec(s.slice(i));
      if (d) { out.push(d[0].length === 1 ? { t: 'k', v: Number(d[0]) } : { t: 'bits', v: d[0] }); i += d[0].length; continue; }
      throw SetErr('t.not-understood.769f20', 'Not understood: {0}', '読めない文字：{0}', c);
    }
    typed(i);
    // letters side by side (AB): when every name is one letter, a name of more letters is split, and side by side is ∧
    const one = out.filter((x) => x.t === 'v').every((x) => Array.from(x.v).length === 1 || /^[A-Za-z]+$/.test(x.v) && x.v === x.v.toUpperCase());
    const tk = [];
    for (const x of out) {
      if (x.t === 'v' && one && Array.from(x.v).length > 1) { for (const ch of Array.from(x.v)) tk.push({ t: 'v', v: ch }); }
      else tk.push(x);
    }
    const res = [];
    for (let k = 0; k < tk.length; k++) {
      const a = res[res.length - 1], b = tk[k];
      if (a && (a.t === 'v' || a.t === 'k' || a.t === ')' || a.t === 'bar') && (b.t === 'v' || b.t === 'k' || b.t === '(' || b.t === 'not')) res.push({ t: 'op', v: 'and', implicit: true });
      res.push(b);
    }
    return res;
  }
  function logParse(src) {
    const tk = logTokens(src);
    if (!tk.length) throw SetErr('t.type-an-expression.d0f194', 'Type an expression', '式を入れてください');
    let i = 0;
    const peek = () => tk[i];
    // ((2.0.0, the review of 12-07 16:02, 21) a chain that books read in different ways is read as before and said: a ↑ b ↑ c and a ↓ b ↓ c
    // (NAND and NOR are not associative) as (a ↑ b) ↑ c, a → b → c as a → (b → c)
    const reads = [];
    const bin = (ops, next, right) => () => {
      let a = next(), k = 0;
      const seen = [];
      while (peek() && peek().t === 'op' && ops.indexOf(peek().v) >= 0) {
        const o = tk[i++].v;
        if (right) { const b = bin(ops, next, right)(), r = { op: o, a, b }; if (b.op === o && !b.paren) reads.push(r); return r; }
        a = { op: o, a, b: next() };
        seen.push(o); k++;
      }
      if (k >= 2 && seen.some((o) => o === 'nand' || o === 'nor')) reads.push(a);
      return a;
    };
    const unary = () => {
      if (peek() && peek().t === 'not') { i++; return bar({ op: 'not', a: unary() }); }
      return bar(prim());
    };
    const bar = (a) => { while (peek() && peek().t === 'bar') { i++; a = { op: 'not', a }; } return a; };
    const prim = () => {
      const t = peek();
      if (!t) throw SetErr('t.the-expression-ends-too-soon.891ce1', 'The expression ends too soon', '式が途中で終わっています');
      if (t.t === '(') { i++; const a = iff(); if (!peek() || peek().t !== ')') throw SetErr('t.a-is-not-closed.302918', 'A “(” is not closed', '「(」が閉じていません'); i++; if (a && typeof a === 'object') Object.defineProperty(a, 'paren', { value: true, enumerable: false }); return a; }
      if (t.t === 'v') { i++; return { op: 'v', v: t.v }; }
      if (t.t === 'k') { i++; return { op: 'k', v: t.v }; }
      if (t.t === 'bits') { i++; return { op: 'bits', v: t.v }; }
      throw SetErr('t.not-understood-here.1985e9', 'Not understood here: {0}', 'ここでは読めません：{0}', asTyped(t));
    };
    const and = bin(['and', 'nand'], unary), xor = bin(['xor'], and), or = bin(['or', 'nor'], xor), imp = bin(['imp', 'cimp', 'nimp', 'ncimp'], or, true), iff = bin(['iff'], imp);
    let tree = iff();
    if (i < tk.length) throw SetErr('t.not-understood-from-here.016b20', 'Not understood from here: {0}', 'ここから読めません：{0}', asTyped(tk[i]));
    // ((26) ← ↛ ↚ written with → and ¬, and said)
    const sugar = [], done = new Map();
    const de = (n) => {
      if (!n || typeof n !== 'object') return n;
      if (done.has(n)) return done.get(n);
      if (n.a) n.a = de(n.a);
      if (n.b) n.b = de(n.b);
      if (n.op !== 'cimp' && n.op !== 'nimp' && n.op !== 'ncimp') { done.set(n, n); return n; }
      const src = logShow(n.a, 'imp', 'l') + { cimp: ' ← ', nimp: ' ↛ ', ncimp: ' ↚ ' }[n.op] + logShow(n.b, 'imp', 'r');
      const r = n.op === 'cimp' ? { op: 'imp', a: n.b, b: n.a } : { op: 'not', a: n.op === 'nimp' ? { op: 'imp', a: n.a, b: n.b } : { op: 'imp', a: n.b, b: n.a } };
      if (n.paren) Object.defineProperty(r, 'paren', { value: true, enumerable: false });
      sugar.push({ src, r });
      done.set(n, r);
      return r;
    };
    const r0 = reads.filter((r) => (r.op !== 'imp' && r.op !== 'cimp' && r.op !== 'nimp' && r.op !== 'ncimp') || reads.indexOf(r.b) < 0);
    tree = de(tree);
    Object.defineProperty(tree, 'reads', { value: r0.map((r) => de(r)), enumerable: false });
    Object.defineProperty(tree, 'sugar', { value: sugar, enumerable: false });
    return tree;
  }
  // ((2.2.1, NG-607) the same where only 0 and 1 have a place (a circuit, the coverage of a decision, an argument): a string of bits, 100, is refused. It was
  // taken as a gate without inputs: an exception, or a value that is none
  function logTree(src) {
    const tree = logParse(src), bits = [], go = (n) => { if (n.op === 'bits') bits.push(n.v); if (n.a) go(n.a); if (n.b) go(n.b); };
    go(tree);
    if (bits.length) throw SetErr('t.not-understood-here.1985e9', 'Not understood here: {0}', 'ここでは読めません：{0}', bits[0]);
    return tree;
  }
  // the line that says how a chain was read (under the answer)
  const readsNote = (tree) => {
    const ls = tree ? (tree.sugar || []).slice(0, 3).map((s) => TF('t.read-as.ff6300', 'Read {0} as {1}.', '{0} を {1} と読みました。', s.src, logShow(s.r))).concat((tree.reads || []).slice(0, 3).map((r) => TF('t.read-as-brackets-make-it.893255', 'Read as {0}: brackets make it sure.', '{0} と読みました。かっこを付けると確実です。', logShow(r)))) : [];
    return ls.length ? putText(el('div', { class: 'it-note it-read', role: 'note' }), ls.join(' ')) : null;
  };
  function logVars(n, out) { out = out || []; if (!n) return out; if (n.op === 'v' && out.indexOf(n.v) < 0) out.push(n.v); logVars(n.a, out); logVars(n.b, out); return out; }
  const sortVars = (vs) => vs.slice().sort((x, y) => (x.toLowerCase() < y.toLowerCase() ? -1 : x.toLowerCase() > y.toLowerCase() ? 1 : x < y ? -1 : 1));
  // the value in a row: env maps a name to 0 or 1
  function logEval(n, env) {
    switch (n.op) {
      case 'v': return env[n.v]; case 'k': return n.v;
      case 'not': return 1 - logEval(n.a, env);
      case 'and': return logEval(n.a, env) & logEval(n.b, env);
      case 'or': return logEval(n.a, env) | logEval(n.b, env);
      case 'xor': return logEval(n.a, env) ^ logEval(n.b, env);
      case 'nand': return 1 - (logEval(n.a, env) & logEval(n.b, env));
      case 'nor': return 1 - (logEval(n.a, env) | logEval(n.b, env));
      case 'imp': return (1 - logEval(n.a, env)) | logEval(n.b, env);
      case 'iff': return logEval(n.a, env) === logEval(n.b, env) ? 1 : 0;
      default: throw SetErr('t.x.5bab61', '?', '?');
    }
  }
  // the truth table: rows from all 0 to all 1 (the first name the highest bit); the minterms (rows of 1)
  function logTable(tree, vars) {
    vars = vars || sortVars(logVars(tree));
    if (vars.length > LOG_MAXV) throw SetErr('t.up-to-variables-this-has.29b950', 'Up to {0} variables (this has {1})', '変数は {0} 個までです（この式は {1} 個）', LOG_MAXV, vars.length);
    const rows = [], ones = [];
    for (let m = 0; m < 1 << vars.length; m++) {
      const env = {};
      vars.forEach((v, k) => { env[v] = m >> (vars.length - 1 - k) & 1; });
      const y = logEval(tree, env);
      rows.push({ m, env, y });
      if (y) ones.push(m);
    }
    return { vars, rows, ones };
  }
  // the parts worked out in the columns between (each operation once, inner first; up to 10)
  function logParts(tree) {
    const out = [];
    const go = (n) => { if (n.a) go(n.a); if (n.b) go(n.b); if (n.op !== 'v' && n.op !== 'k' && n !== tree && !out.some((x) => logShow(x) === logShow(n))) out.push(n); };
    go(tree);
    return out.slice(0, 10);
  }
  // as written with the signs of the setting
  const LPREC = { iff: 1, imp: 2, or: 3, nor: 3, xor: 4, and: 5, nand: 5 };
  function logSign(op) {
    const e = exam();
    return { and: e ? '・' : ' ∧ ', or: e ? ' ＋ ' : ' ∨ ', xor: ' ⊕ ', nand: ' ↑ ', nor: ' ↓ ', imp: ' → ', iff: ' ↔ ' }[op];
  }
  function logShow(n, parent, side) {
    switch (n.op) {
      case 'v': return n.v; case 'k': return String(n.v); case 'bits': return n.v;
      case 'not': { const a = logShow(n.a, 'not'); return exam() ? (n.a.op === 'v' && Array.from(n.a.v).length === 1 ? n.a.v + '̄' : '¬' + (n.a.op === 'v' || n.a.op === 'k' || n.a.op === 'not' ? a : '(' + a + ')')) : '¬' + (n.a.op === 'v' || n.a.op === 'k' || n.a.op === 'not' ? a : '(' + a + ')'); }
      default: {
        const t = logShow(n.a, n.op, 'l') + logSign(n.op) + logShow(n.b, n.op, 'r');
        if (!parent || parent === 'not') return t;
        if (parent === n.op && (n.op === 'nand' || n.op === 'nor')) return '(' + t + ')'; // ((2.0.0, 21) not associative: (a ↑ b) ↑ c written so)
        if (!exam() && (n.op === 'and' || n.op === 'nand') && parent !== 'and' && parent !== 'nand') return '(' + t + ')'; // ((p ∧ q) ∨ r: easier to read)
        const pp = LPREC[parent], mp = LPREC[n.op];
        return mp < pp || (mp === pp && (parent !== n.op || side === 'r' && n.op !== 'and' && n.op !== 'or' || parent === 'imp' && side === 'l')) ? '(' + t + ')' : t;
      }
    }
  }
  // as a node: a line over a negation in the signs of the IT exams (over the whole part)
  // (marks: a Map of the parts to wrap in a span with data-term, the terms of an answer that light the K-map)
  let DOM_MARKS = null;
  function logDom(n, parent, side) {
    const r = logDom0(n, parent, side), k = DOM_MARKS && DOM_MARKS.get(n);
    return k === undefined || !DOM_MARKS ? r : el('span', { class: 'it-term', 'data-term': String(k) }, r);
  }
  function logDomMarked(tree, marks) { DOM_MARKS = marks; try { return logDom(tree); } finally { DOM_MARKS = null; } }
  function logDom0(n, parent, side) {
    const span = (...k) => el('span', {}, ...k);
    switch (n.op) {
      case 'v': case 'k': case 'bits': return document.createTextNode(logShow(n));
      case 'not': return exam() ? lineOver('NOT', logDom(n.a), n.a.op === 'v' || n.a.op === 'k') : span('¬', n.a.op === 'v' || n.a.op === 'k' || n.a.op === 'not' ? logDom(n.a, 'not') : span('(', logDom(n.a), ')'));
      default: {
        const t = span(logDom(n.a, n.op, 'l'), logSign(n.op), logDom(n.b, n.op, 'r'));
        if (!parent || parent === 'not') return t;
        if (!exam() && (n.op === 'and' || n.op === 'nand') && parent !== 'and' && parent !== 'nand') return span('(', t, ')');
        const pp = LPREC[parent], mp = LPREC[n.op];
        return mp < pp || (mp === pp && (parent !== n.op || side === 'r' && n.op !== 'and' && n.op !== 'or' || parent === 'imp' && side === 'l')) ? span('(', t, ')') : t;
      }
    }
  }
  // the code: C, Java and JavaScript (&& || !), Python (and or not), Verilog (an assign of bits)
  function logCode(tree, vars) {
    const c = (n) => {
      switch (n.op) {
        case 'v': return n.v; case 'k': return n.v ? 'true' : 'false';
        case 'not': return '!' + (n.a.op === 'v' || n.a.op === 'k' ? c(n.a) : '(' + c(n.a) + ')');
        case 'and': return '(' + c(n.a) + ' && ' + c(n.b) + ')'; case 'or': return '(' + c(n.a) + ' || ' + c(n.b) + ')';
        case 'xor': return '(' + c(n.a) + ' != ' + c(n.b) + ')'; case 'nand': return '!(' + c(n.a) + ' && ' + c(n.b) + ')'; case 'nor': return '!(' + c(n.a) + ' || ' + c(n.b) + ')';
        case 'imp': return '(!' + (n.a.op === 'v' ? c(n.a) : '(' + c(n.a) + ')') + ' || ' + c(n.b) + ')'; case 'iff': return '(' + c(n.a) + ' == ' + c(n.b) + ')';
        default: return '?';
      }
    };
    const py = (n) => {
      switch (n.op) {
        case 'v': return n.v; case 'k': return n.v ? 'True' : 'False';
        case 'not': return '(not ' + py(n.a) + ')';
        case 'and': return '(' + py(n.a) + ' and ' + py(n.b) + ')'; case 'or': return '(' + py(n.a) + ' or ' + py(n.b) + ')';
        case 'xor': return '(' + py(n.a) + ' != ' + py(n.b) + ')'; case 'nand': return '(not (' + py(n.a) + ' and ' + py(n.b) + '))'; case 'nor': return '(not (' + py(n.a) + ' or ' + py(n.b) + '))';
        case 'imp': return '((not ' + py(n.a) + ') or ' + py(n.b) + ')'; case 'iff': return '(' + py(n.a) + ' == ' + py(n.b) + ')';
        default: return '?';
      }
    };
    const v = (n) => {
      switch (n.op) {
        case 'v': return n.v; case 'k': return "1'b" + n.v;
        case 'not': return '~' + (n.a.op === 'v' || n.a.op === 'k' ? v(n.a) : '(' + v(n.a) + ')');
        case 'and': return '(' + v(n.a) + ' & ' + v(n.b) + ')'; case 'or': return '(' + v(n.a) + ' | ' + v(n.b) + ')';
        case 'xor': return '(' + v(n.a) + ' ^ ' + v(n.b) + ')'; case 'nand': return '~(' + v(n.a) + ' & ' + v(n.b) + ')'; case 'nor': return '~(' + v(n.a) + ' | ' + v(n.b) + ')';
        case 'imp': return '(~' + (n.a.op === 'v' ? v(n.a) : '(' + v(n.a) + ')') + ' | ' + v(n.b) + ')'; case 'iff': return '~(' + v(n.a) + ' ^ ' + v(n.b) + ')';
        default: return '?';
      }
    };
    const strip = (t) => (/^\(.*\)$/.test(t) && balancedInner(t) ? t.slice(1, -1) : t);
    const args = vars.join(', ');
    return [
      ['c', 'C', '#include <stdbool.h>\nbool f(' + vars.map((x) => 'bool ' + x).join(', ') + ') {\n  return ' + strip(c(tree)) + ';\n}'],
      ['java', 'Java', 'static boolean f(' + vars.map((x) => 'boolean ' + x).join(', ') + ') {\n  return ' + strip(c(tree)) + ';\n}'],
      ['js', 'JavaScript', 'const f = (' + args + ') => ' + strip(c(tree)) + ';'],
      ['py', 'Python', 'def f(' + args + '):\n    return ' + strip(py(tree))],
      ['v', 'Verilog', 'module f(input ' + args + ', output Y);\n  assign Y = ' + strip(v(tree)) + ';\nendmodule']
    ];
  }
  function balancedInner(t) { let d = 0; for (let i = 0; i < t.length; i++) { if (t[i] === '(') d++; else if (t[i] === ')') { d--; if (d === 0 && i < t.length - 1) return false; } } return d === 0; }
  // bit strings side by side (1011 ∧ 0110): worked out bit by bit, each the length of the longest
  function logBits(tree) {
    const bits = [];
    let named = false;
    const go = (n) => { if (n.op === 'bits') bits.push(n.v); else if (n.op === 'v') named = true; if (n.a) go(n.a); if (n.b) go(n.b); };
    go(tree);
    if (!bits.length) return null;
    if (named) throw SetErr('t.bit-strings-and-names-cannot.677afd', 'Bit strings and names cannot be mixed', 'ビット列と変数は混ぜられません');
    const w = Math.max(...bits.map((b) => b.length));
    if (w > 64) throw SetErr('t.bit-strings-of-up-to-64-bits.946ed6', 'Bit strings of up to 64 bits', 'ビット列は 64 ビットまでです');
    const at = (n, k) => {
      switch (n.op) {
        case 'bits': { const b = n.v.padStart(w, '0'); return Number(b[k]); }
        case 'k': return n.v; case 'not': return 1 - at(n.a, k);
        default: return logEval({ op: n.op, a: { op: 'k', v: at(n.a, k) }, b: { op: 'k', v: at(n.b, k) } }, {});
      }
    };
    let out = '';
    for (let k = 0; k < w; k++) out += at(tree, k);
    return { w, out, bits };
  }
  window.QIT._.logic = { logParse, logTree, logEval, logTable, logVars, logShow, logCode, logBits, sortVars };
  tools.logic = function (arg) {
    const p = toolPanel('logic', T('t.logic-and-truth-tables.b0e102', 'Logic and truth tables', '論理と真理値表'), (p) => {
      const sv = kept('logic') || {};
      const [rEx, inEx] = field(T('t.expression.97b695', 'Expression', '式'), sv.ex !== undefined ? sv.ex : '(p → q) ∧ (q → r) → (p → r)', { ph: 'p ∧ ¬q', keys: 'logic' });
      const signs = signRow(inEx, [['¬', 'NOT'], ['∧', 'AND'], ['∨', 'OR'], ['⊕', 'XOR'], ['↑', 'NAND'], ['↓', 'NOR'], ['→', T('t.implies.470cec', 'implies', 'ならば')], ['↔', T('t.if-and-only-if.988c76', 'if and only if', '同値')], ['( )', T('t.parentheses.3d4beb', 'parentheses', 'かっこ')], ['p', 'p'], ['q', 'q'], ['r', 'r']]);
      const [rArg, inArg] = field(T('t.argument-premises-conclusion.90bb35', 'Argument (premises ⊢ conclusion)', '推論（前提 ⊢ 結論）'), sv.arg !== undefined ? sv.arg : '', { ph: 'p → q, ¬q ⊢ ¬p', keys: 'infer' });
      const msg = msgEl();
      const out = outBox();
      const hint = el('div', { class: 'form-hint', text: T('t.signs-not-and-ab-when-the.0e1ac2', 'Signs: ¬ ~ NOT, ∧ ・ & AND (AB when the names are single letters), ∨ ＋ | OR, ⊕ ⊻ ≢ XOR, ↑ ⊼ NAND, ↓ ⊽ NOR, → ->, ← (p ← q is q → p), ↛ ↚, ↔ <->, ⊤ ⊥ (1 and 0). Order: ¬, ∧ ↑, ⊕, ∨ ↓, → ←, ↔. Up to 8 variables. Bit strings (1011 ∧ 0110) are worked out bit by bit.',
        '記号：¬ ~ NOT、∧ ・ & AND（変数が 1 文字なら AB でも）、∨ ＋ | OR、⊕ ⊻ ≢ XOR、↑ ⊼ NAND、↓ ⊽ NOR、→ ->、←（p ← q は q → p）、↛ ↚、↔ <->、⊤ ⊥（1 と 0）。計算の順は ¬、∧ ↑、⊕、∨ ↓、→ ←、↔。変数は 8 個まで。ビット列（1011 ∧ 0110）はビットごとに計算します。') });
      const v01 = (x) => String(x);
      const run = A.answersOf([out], () => {
        keep('logic', { ex: inEx.value, arg: inArg.value });
        msg.textContent = ''; out.textContent = '';
        if (inArg.value.trim()) { argument(inArg.value); }
        if (!inEx.value.trim()) return;
        let tree, tb, bits;
        try { tree = logParse(inEx.value); bits = logBits(tree); if (!bits) tb = logTable(tree); } catch (e) { msg.textContent = errText(e); return; }
        if (bits) {
          out.append(block(T('t.bit-by-bit.679f0e', 'Bit by bit', 'ビットごと'), el('div', { class: 'it-ans' }, el('span', { class: 'it-ans-ex' }, logDom(tree)), el('span', { text: ' = ' }), el('span', { class: 'it-ans-v', text: bits.out })),
            A.tapButton({ class: 'btn', type: 'button', text: T('t.open-in-the-bits-page.0a61f1', 'Open in the Bits page', 'ビットのページで開く') }, () => {
              const map = { and: ' & ', or: ' | ', xor: ' xor ', nand: ' & ', nor: ' | ' };
              const e = (n) => (n.op === 'bits' ? '0b' + n.v : n.op === 'k' ? String(n.v) : n.op === 'not' ? '~(' + e(n.a) + ')' : n.op === 'nand' || n.op === 'nor' ? '~(' + e(n.a) + map[n.op] + e(n.b) + ')' : '(' + e(n.a) + (map[n.op] || ' & ') + e(n.b) + ')');
              A.closePanel(); A.openProgKeys(); A.setExpr(e(tree)); A.focusExpr();
            })));
          return;
        }
        const parts = logParts(tree);
        const all = tb.rows.every((r) => r.y), none = tb.rows.every((r) => !r.y);
        const rn = readsNote(tree);
        if (rn) out.append(rn);
        out.append(block(null, el('div', { class: 'it-ans' }, el('span', { class: 'it-ans-ex' }, logDom(tree))),
          el('div', { class: 'it-note it-kind', text: all ? T('t.always-true-a-tautology-true.46d9c8', 'Always true: a tautology (true in every row)', '恒真式（トートロジー）：どの行でも真') : none ? T('t.always-false-a-contradiction.1a856e', 'Always false: a contradiction (false in every row)', '恒偽式（矛盾）：どの行でも偽')
            : TF('t.true-in-of-rows.7b585c', 'True in {0} of {1} rows', '{1} 行のうち {0} 行で真', tb.ones.length, tb.rows.length) })));
        const head = tb.vars.map((v) => ({ text: v, class: 'num' })).concat(parts.map((n) => ({ text: logShow(n), class: 'num' })), [{ text: logShow(tree), class: 'num it-final' }]);
        const rows = tb.rows.map((r) => ({ cls: r.y ? 'on' : '', cells: tb.vars.map((v) => ({ text: v01(r.env[v]), class: 'num' })).concat(parts.map((n) => ({ text: v01(logEval(n, r.env)), class: 'num' })), [{ text: v01(r.y), class: 'num it-final' }]) }));
        const kindT = all ? T('t.always-true-a-tautology-true.46d9c8', 'Always true: a tautology (true in every row)', '恒真式（トートロジー）：どの行でも真') : none ? T('t.always-false-a-contradiction.1a856e', 'Always false: a contradiction (false in every row)', '恒偽式（矛盾）：どの行でも偽') : TF('t.true-in-of-rows.7b585c', 'True in {0} of {1} rows', '{1} 行のうち {0} 行で真', tb.ones.length, tb.rows.length);
        const tw = table(head, rows, { cls: 'it-truth' });
        out.append(block(T('t.truth-table.bbdf5b', 'Truth table', '真理値表'), tw, el('div', { class: 'it-note', text: T('t.1-true-0-false-the-rows.c97306', '1: true, 0: false. The rows where it is true are marked.', '1：真、0：偽。真になる行に色を付けています。') }),
          answerBar({ tool: 'logic', input: () => inEx.value.trim(), text: () => inEx.value.trim() + ': ' + kindT, answer: () => kindT, state: () => ({ ex: inEx.value, arg: inArg.value }), title: T('t.truth-table.bbdf5b', 'Truth table', '真理値表'),
            table: () => ({ head: head.map((h) => h.text), rows: rows.map((r) => r.cells.map((c) => c.text)), title: inEx.value.trim(), name: 'truth-table' }) })));
        if (tb.vars.length >= 2 && tb.vars.length <= 3) {
          // (the review of 12-06, 11:50) a row of the truth table and its region of the truth set lit together
          const lv = logVenn(tree, tb.vars), info = el('div', { class: 'it-note it-v-info', 'aria-live': 'polite' });
          out.append(block(T('t.truth-set.28f844', 'Truth set', '真理集合'), lv, info, el('div', { class: 'it-note', text: T('t.each-circle-where-the.de419e', 'Each circle: where the variable is true. Filled: where the expression is true.', '円はその変数が真になるところ。塗った部分が式が真になるところです。') + ' ' + T('t.tap-a-row-of-the-table-or-a.66948f', 'Tap a row of the table or a region: they light together.', '表の行か領域をタップすると、一緒に光ります。') })));
          const maskOfRow = (r) => tb.vars.reduce((m, x, k) => m | (r.env[x] ? 1 << k : 0), 0);
          const say = (i) => { const r = tb.rows[i]; info.textContent = tb.vars.map((x) => x + ' = ' + v01(r.env[x])).join(', ') + ' → ' + (r.y ? T('t.true.5ffe53', 'true', '真') : T('t.false.7cb6ef', 'false', '偽')); };
          const lightRow = rowPick(tw, (i) => { lightRow(i); lv.light({ mask: maskOfRow(tb.rows[i]), region: true }); say(i); });
          vennPickable(lv, lv._geo, lv._id, tb.vars.length, (w) => { if (w.mask === undefined) return; const i = tb.rows.findIndex((r) => maskOfRow(r) === w.mask); lv.light({ mask: w.mask, region: true }); lightRow(i, true); say(i); });
        }
        if (tree.op === 'imp') {
          const P = tree.a, Q = tree.b, N = (x) => ({ op: 'not', a: x });
          const forms = [[T('t.the-converse.d23d7c', 'The converse', '逆'), { op: 'imp', a: Q, b: P }], [T('t.the-inverse.3aaf60', 'The inverse', '裏'), { op: 'imp', a: N(P), b: N(Q) }], [T('t.the-contrapositive.e117e2', 'The contrapositive', '対偶'), { op: 'imp', a: N(Q), b: N(P) }]];
          const same = (f) => tb.rows.every((r) => logEval(f, r.env) === r.y);
          out.append(block(T('t.converse-inverse-and.836953', 'Converse, inverse and contrapositive', '逆・裏・対偶'), table([T('t.name.709a23', 'Name', '名前'), T('t.statement.a72ca2', 'Statement', '命題'), T('t.the-same-truth-as-the.4ab2aa', 'The same truth as the original', 'もとの命題と真偽が同じ')],
            forms.map(([nm, f]) => [nm, logShow(f), same(f) ? T('t.yes-always.f16422', 'yes (always)', 'いつも同じ') : T('t.not-always.2744a0', 'not always', 'いつも同じではない')]))));
        }
        out.append(fold(T('t.as-code-c-java-javascript.0c0357', 'As code (C, Java, JavaScript, Python, Verilog)', 'コードで書く（C・Java・JavaScript・Python・Verilog）'), false, codeBlock(logCode(tree, tb.vars))));
      }, 200);
      // an argument: valid when no row makes every premise true and the conclusion false (those rows are counterexamples)
      function argument(text) {
        const m = /^(.*?)(?:⊢|∴|\|-|therefore|ゆえに|よって)(.*)$/i.exec(text);
        try {
          if (!m || !m[2].trim()) throw SetErr('t.write-the-premises-then-and.5d0f4f', 'Write the premises, then ⊢ and the conclusion: p → q, p ⊢ q', '前提、⊢、結論の順に書いてください：p → q, p ⊢ q');
          const prem = splitTop(m[1]).map(logTree), concl = logTree(m[2]);
          const vars = sortVars(Array.from(new Set([].concat(...prem.map((x) => logVars(x)), logVars(concl)))));
          const tb = logTable(concl, vars);
          const bad = tb.rows.filter((r) => prem.every((x) => logEval(x, r.env)) && !r.y);
          const head = vars.map((v) => ({ text: v, class: 'num' })).concat(prem.map((x) => ({ text: logShow(x), class: 'num' })), [{ text: logShow(concl), class: 'num it-final' }]);
          const rows = tb.rows.map((r) => { const ps = prem.map((x) => logEval(x, r.env)); const allP = ps.every(Boolean); return { cls: allP && !r.y ? 'bad' : allP ? 'on' : '', cells: vars.map((v) => ({ text: String(r.env[v]), class: 'num' })).concat(ps.map((x) => ({ text: String(x), class: 'num' })), [{ text: String(r.y), class: 'num it-final' }]) }; });
          out.prepend(block(T('t.argument.ce5e57', 'Argument', '推論'), el('div', { class: 'it-ans' }, el('span', { class: 'it-ans-v', text: bad.length ? T('t.not-valid-the-conclusion.f8fd94', 'Not valid: the conclusion does not follow', '妥当でない：結論は導けません') : T('t.valid-the-conclusion-follows.423476', 'Valid: the conclusion follows from the premises', '妥当：前提から結論が導けます') })),
            el('div', { class: 'it-note', text: bad.length ? TF('t.counterexample-every-premise.cd13c8', 'Counterexample: {0} (every premise true, the conclusion false; in red)', '反例：{0}（前提がすべて真で結論が偽の行。赤）', bad.map((r) => vars.map((v) => v + '=' + r.env[v]).join(', ')).slice(0, 3).join('; ')) : T('t.in-every-row-where-all-the.785369', 'In every row where all the premises are true, the conclusion is true (marked).', '前提がすべて真の行（色付き）では、結論もすべて真です。') }),
            table(head, rows, { cls: 'it-truth' })));
        } catch (e) { msg.textContent = errText(e); }
      }
      inEx.addEventListener('input', run); inArg.addEventListener('input', run);
      p.body.append(el('div', { class: 'it-tool' }, exampleRow([
        [exam() ? 'A・B ＋ Ā・C' : '(p ∧ q) ∨ (¬p ∧ r)', { ex: exam() ? 'AB + ĀC' : '(p ∧ q) ∨ (¬p ∧ r)' }], ['¬(p ∧ q) ↔ ¬p ∨ ¬q', { ex: '¬(p ∧ q) ↔ ¬p ∨ ¬q' }], ['p → q', { ex: 'p → q' }],
        ['p → q, ¬q ⊢ ¬p', { arg: 'p → q, ¬q ⊢ ¬p' }], ['p → q, q ⊢ p', { arg: 'p → q, q ⊢ p' }], ['1011 ⊕ 0110', { ex: '1011 ⊕ 0110' }]
      ], (v) => { if (v.ex !== undefined) { inEx.value = v.ex; inArg.value = ''; } if (v.arg !== undefined) { inArg.value = v.arg; inEx.value = ''; } run(); }), rEx, signs, rArg, msg, out, hint));
      p.run = run;
      p.setState = (st) => { if (st.ex !== undefined) inEx.value = st.ex; if (st.arg !== undefined) inArg.value = st.arg; run(); };
    });
    if (arg && arg.state && p.setState) p.setState(arg.state); else p.run();
    return p;
  };
  // the premises: split at the commas outside parentheses
  function splitTop(t) { const out = []; let d = 0, from = 0; for (let i = 0; i < t.length; i++) { const c = t[i]; if (c === '(') d++; else if (c === ')') d--; else if ((c === ',' || c === ';' || c === '、') && d === 0) { out.push(t.slice(from, i)); from = i + 1; } } out.push(t.slice(from)); return out.map((x) => x.trim()).filter(Boolean); }
  // the truth set of 2 or 3 variables: the regions where the expression is true filled
  function logVenn(tree, vars) {
    const names = vars;
    const g = vennGeo(names.length), { W, H, C, R } = g;
    const s = svg('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'it-venn', role: 'img', 'aria-label': T('t.truth-set.28f844', 'Truth set', '真理集合') });
    const defsEl = svg('defs');
    s.append(defsEl);
    const id = 'l' + Math.random().toString(36).slice(2, 8);
    s._geo = g; s._id = id;
    vennClips(defsEl, g, id, names.length);
    s.append(svg('rect', { x: 4, y: 4, width: W - 8, height: H - 8, rx: 6, class: 'it-v-u' }));
    for (let mask = 0; mask < 1 << names.length; mask++) {
      const env = {};
      names.forEach((v, k) => { env[v] = mask >> k & 1; });
      if (logEval(tree, env)) s.append(vennRegion(g, id, names.length, mask, 'it-v-fill'));
    }
    names.forEach((nm, k) => s.append(svg('circle', { cx: C[k][0], cy: C[k][1], r: R, class: 'it-v-c' })));
    vennNames(s, g, names);
    return s;
  }
  // ================================================================ 3. simplifying a logic expression
  // Quine–McCluskey: the prime implicants, then an exact search for the fewest of them that cover every 1 (then the fewest letters): the
  // smallest sum of products is guaranteed. The product of sums: the same for the 0s (De Morgan). An implicant { b, m }: the bits b where
  // the mask m is 0 (m: the variables it does not use, written −).
  const popc = (x) => { let c = 0; while (x) { c += x & 1; x >>>= 1; } return c; };
  function qm(n, ones, dcs) {
    const all = Array.from(new Set(ones.concat(dcs))).sort((a, b) => a - b);
    let cur = all.map((m) => ({ b: m, m: 0, from: [m] }));
    const rounds = [cur.slice()], primes = [];
    while (cur.length) {
      const next = [], used = new Set(), seen = new Set();
      for (let i = 0; i < cur.length; i++) for (let j = i + 1; j < cur.length; j++) {
        const a = cur[i], c = cur[j];
        if (a.m !== c.m) continue;
        const d = a.b ^ c.b;
        if (popc(d) !== 1) continue;
        used.add(i); used.add(j);
        const t = { b: a.b & ~d, m: a.m | d, from: Array.from(new Set(a.from.concat(c.from))).sort((x, y) => x - y) };
        const k = t.b + ':' + t.m;
        if (!seen.has(k)) { seen.add(k); next.push(t); }
      }
      cur.forEach((t, i) => { if (!used.has(i) && !primes.some((p) => p.b === t.b && p.m === t.m)) primes.push(t); });
      if (next.length) rounds.push(next);
      cur = next;
    }
    const covers = (p, x) => (x & ~p.m) === p.b;
    const lits = (p) => n - popc(p.m);
    // the essential prime implicants: the only one for some 1
    const ess = [];
    for (const x of ones) { const c = primes.filter((p) => covers(p, x)); if (c.length === 1 && ess.indexOf(c[0]) < 0) ess.push(c[0]); }
    // the rest: an exact search (the 1 with the fewest primes first), the fewest terms, then the fewest letters
    const left = ones.filter((x) => !ess.some((p) => covers(p, x)));
    let best = null, steps = 0;
    const search = (need, chosen) => {
      if (++steps > 200000) return;
      if (!need.length) {
        const sz = chosen.length, lt = chosen.reduce((s, p) => s + lits(p), 0);
        if (!best || sz < best.sz || sz === best.sz && lt < best.lt) best = { sz, lt, set: chosen.slice() };
        return;
      }
      if (best && chosen.length >= best.sz) return;
      let col = need[0], opts = null;
      for (const x of need) { const o = primes.filter((p) => covers(p, x)); if (!opts || o.length < opts.length) { opts = o; col = x; } }
      for (const p of opts) search(need.filter((x) => !covers(p, x)), chosen.concat([p]));
    };
    search(left, []);
    const cover = ess.concat(best ? best.set : []);
    return { primes, ess, cover, rounds, exact: steps <= 200000, covers, lits, left };
  }
  // an implicant as a tree (a product of letters); a cover as a sum
  function impTree(p, vars, n) {
    const fs = [];
    vars.forEach((v, k) => { const bit = 1 << (n - 1 - k); if (p.m & bit) return; fs.push(p.b & bit ? { op: 'v', v } : { op: 'not', a: { op: 'v', v } }); });
    if (!fs.length) return { op: 'k', v: 1 };
    return fs.reduce((a, b) => ({ op: 'and', a, b }));
  }
  function sumTree(terms) { return terms.length ? terms.reduce((a, b) => ({ op: 'or', a, b })) : { op: 'k', v: 0 }; }
  // a sum (factor of a product of sums): the letters of an implicant of the 0s, each turned over
  function clauseTree(p, vars, n) {
    const fs = [];
    vars.forEach((v, k) => { const bit = 1 << (n - 1 - k); if (p.m & bit) return; fs.push(p.b & bit ? { op: 'not', a: { op: 'v', v } } : { op: 'v', v }); });
    if (!fs.length) return { op: 'k', v: 0 };
    return fs.reduce((a, b) => ({ op: 'or', a, b }));
  }
  const prodTree = (cs) => (cs.length ? cs.reduce((a, b) => ({ op: 'and', a, b })) : { op: 'k', v: 1 });
  const impText = (p, n) => { let t = ''; for (let k = n - 1; k >= 0; k--) t += p.m >> k & 1 ? '−' : p.b >> k & 1 ? '1' : '0'; return t; };
  // "Σm(1, 3, 5) + d(0, 7)", "m(…)" or "ΠM(0, 2)": the minterms (or maxterms) and the don't-cares
  function mintermsOf(src) {
    const t = String(src).replace(/\s+/g, '');
    // ((2.0.0, the review of 12-07 16:02, 19) a small m is the minterms, a capital M the maxterms (with Π, ∏, π or prod before it, or nothing):
    // "M(0,3,5,6)" was read as the minterms, as the m was looked for in either case)
    const m = /^(?:Σ|∑|[Ss][Uu][Mm])?m\(([\d,]*)\)(?:\+?[dD]\(([\d,]*)\))?$/.exec(t), M = /^(?:Π|∏|π|[Pp][Rr][Oo][Dd])?M\(([\d,]*)\)(?:\+?[dD]\(([\d,]*)\))?$/.exec(t);
    if (!m && !M) return null;
    const list = (x) => (x ? x.split(',').filter(Boolean).map(Number) : []);
    const g = m || M;
    return { kind: m ? 'm' : 'M', list: list(g[1]), dcs: list(g[2]) };
  }
  // the steps of algebra from the sum of minterms to the smallest sum: each prime implicant made by joining pairs of terms that differ in one
  // letter (XY + XȲ = X: the distributive law and the complement law), a minterm used twice written twice first (X = X + X: idempotent)
  function simpSteps(n, vars, ones, cover) {
    if (!ones.length || !cover.length || ones.length > 16) return [];
    const termKey = (p) => p.b + ':' + p.m;
    const sumOf = (terms) => sumTree(terms.map((p) => impTree(p, vars, n)));
    const lines = [];
    // the minterms each prime of the cover needs (only the 1s; a don't-care is not written)
    const groups = cover.map((p) => ({ p, ms: ones.filter((x) => (x & ~p.m) === p.b) }));
    const start = ones.map((x) => ({ b: x, m: 0 }));
    lines.push({ why: T('t.the-sum-of-the-minterms-a.a07fbb', 'The sum of the minterms (a row of the table with 1 is a term)', '主加法標準形（真理値表で 1 の行がそれぞれ 1 つの項）'), terms: start });
    const used = {};
    for (const g of groups) for (const x of g.ms) used[x] = (used[x] || 0) + 1;
    if (Object.values(used).some((c) => c > 1)) {
      const dup = [];
      for (const g of groups) for (const x of g.ms) dup.push({ b: x, m: 0 });
      lines.push({ why: T('t.idempotent-law-a-term-used.b5923c', 'Idempotent law: a term used twice is written twice (X = X + X)', 'べき等法則：2 回使う項を 2 つにする（X = X ＋ X）'), terms: dup });
    }
    // join level by level: in each group, pairs that differ in one letter
    let state = groups.map((g) => g.ms.map((x) => ({ b: x, m: 0 })));
    for (let level = 0; level < n; level++) {
      let changed = false;
      state = state.map((ts, gi) => {
        const target = groups[gi].p;
        if (ts.length <= 1) return ts;
        const out = [], done = new Set();
        for (let i = 0; i < ts.length; i++) {
          if (done.has(i)) continue;
          let joined = false;
          for (let j = i + 1; j < ts.length; j++) {
            if (done.has(j) || ts[i].m !== ts[j].m) continue;
            const d = ts[i].b ^ ts[j].b;
            if (popc(d) === 1 && (target.m & d)) { out.push({ b: ts[i].b & ~d, m: ts[i].m | d }); done.add(i); done.add(j); joined = true; changed = true; break; }
          }
          if (!joined) { out.push(ts[i]); done.add(i); }
        }
        return out;
      });
      if (!changed) break;
      lines.push({ why: T('t.distributive-and-complement.e4d9e9', 'Distributive and complement laws: XY + XȲ = X(Y + Ȳ) = X', '分配法則と補元の法則：XY ＋ XȲ = X(Y ＋ Ȳ) = X'), terms: [].concat(...state) });
    }
    const last = [].concat(...state);
    const uniq = last.filter((p, i) => last.findIndex((q) => termKey(q) === termKey(p)) === i);
    if (uniq.length < last.length) lines.push({ why: T('t.idempotent-law-x-x-x.1e221a', 'Idempotent law: X + X = X', 'べき等法則：X ＋ X = X'), terms: uniq });
    return lines.map((l) => ({ why: l.why, tree: sumOf(l.terms) }));
  }
  // the Karnaugh map of 2 to 4 variables: the rows and the columns in Gray code (00, 01, 11, 10); the implicants of the cover as frames
  const GRAY = [0, 1, 3, 2];
  function karnaugh(n, vars, ones, dcs, cover) {
    const rb = n === 2 ? 1 : n === 3 ? 1 : 2, cb = n - rb;
    const R = 1 << rb, C = 1 << cb;
    const rowCode = (i) => (rb === 1 ? i : GRAY[i]), colCode = (j) => (cb === 1 ? j : GRAY[j]);
    const cell = 46, x0 = 64, y0 = 52;
    const W = x0 + C * cell + 12, H = y0 + R * cell + 12;
    const s = svg('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'it-svg it-kmap', role: 'img', 'aria-label': T('t.karnaugh-map.55b3e1', 'Karnaugh map', 'カルノー図'), width: W });
    const bin = (x, k) => x.toString(2).padStart(k, '0');
    s.append(svg('text', { x: x0 - 8, y: y0 - 30, class: 'it-k-l', 'text-anchor': 'end' }, vars.slice(0, rb).join('')));
    s.append(svg('text', { x: x0 + 4, y: y0 - 30, class: 'it-k-l' }, '\\ ' + vars.slice(rb).join('')));
    for (let j = 0; j < C; j++) s.append(svg('text', { x: x0 + j * cell + cell / 2, y: y0 - 10, class: 'it-k-h', 'text-anchor': 'middle' }, bin(colCode(j), cb)));
    for (let i = 0; i < R; i++) s.append(svg('text', { x: x0 - 10, y: y0 + i * cell + cell / 2 + 5, class: 'it-k-h', 'text-anchor': 'end' }, bin(rowCode(i), rb)));
    for (let i = 0; i < R; i++) for (let j = 0; j < C; j++) {
      const m = rowCode(i) << cb | colCode(j);
      const v = ones.indexOf(m) >= 0 ? '1' : dcs.indexOf(m) >= 0 ? '−' : '0';
      s.append(svg('rect', { x: x0 + j * cell, y: y0 + i * cell, width: cell, height: cell, class: 'it-k-c', 'data-m': m }));
      s.append(svg('text', { x: x0 + j * cell + cell / 2, y: y0 + i * cell + cell / 2 + 6, class: 'it-k-v' + (v === '1' ? ' one' : ''), 'text-anchor': 'middle' }, v));
      s.append(svg('text', { x: x0 + j * cell + 4, y: y0 + i * cell + 11, class: 'it-k-m' }, String(m)));
    }
    // the frames: for each implicant, the cells it covers, joined into runs of rows and columns (a frame across the edge is drawn in parts)
    const COLS = ['#e11d48', '#2563eb', '#16a34a', '#d97706', '#7c3aed', '#0891b2', '#db2777', '#65a30d'];
    cover.forEach((p, k) => {
      const rows = [], cols = [];
      for (let i = 0; i < R; i++) for (let j = 0; j < C; j++) { const m = rowCode(i) << cb | colCode(j); if ((m & ~p.m) === p.b) { if (rows.indexOf(i) < 0) rows.push(i); if (cols.indexOf(j) < 0) cols.push(j); } }
      const runs = (idx, N) => { const set = new Set(idx); const out = []; for (let i = 0; i < N; i++) if (set.has(i) && !set.has(i - 1)) { let e = i; while (set.has(e + 1)) e++; out.push([i, e]); } return out; };
      const pad = 3 + (k % 4) * 3;
      for (const [r0, r1] of runs(rows, R)) for (const [c0, c1] of runs(cols, C)) {
        s.append(svg('rect', { x: x0 + c0 * cell + pad, y: y0 + r0 * cell + pad, width: (c1 - c0 + 1) * cell - 2 * pad, height: (r1 - r0 + 1) * cell - 2 * pad, rx: 10, class: 'it-k-g', stroke: COLS[k % COLS.length], 'data-term': k }));
      }
    });
    s._km = { x0, y0, cell, R, C, cellAt: (i, j) => rowCode(i) << cb | colCode(j), cols: COLS };
    return s;
  }
  // the Karnaugh map linked to the answer: a term of the smallest sum lights its frame and its cells; a cell lights the frames (and terms)
  // that cover it (a second tap on the same cell: one frame after another)
  function kmapLink(km, info, sopDom, Q, terms, vars, n, ones, dcs) {
    const tEls = !sopDom.querySelectorAll ? [] : sopDom.matches('.it-term') ? [sopDom] : Array.from(sopDom.querySelectorAll('.it-term'));
    const covers = (p, m) => (m & ~p.m) === p.b;
    const frames = Array.from(km.querySelectorAll('.it-k-g')), cells = Array.from(km.querySelectorAll('.it-k-c'));
    km.classList.add('it-pickable');
    const light = (ks, ms) => {
      frames.forEach((f) => { const on = ks.has(Number(f.dataset.term)); f.classList.toggle('on', on); f.classList.toggle('dim', ks.size > 0 && !on); }); // num-ok: index
      cells.forEach((c) => c.classList.toggle('lit', ms.has(Number(c.dataset.m)))); // num-ok: index
      tEls.forEach((t) => { const k = Number(t.dataset.term); t.classList.toggle('sel', ks.has(k)); t.style.setProperty('--term', km._km.cols[k % km._km.cols.length]); }); // num-ok: index
    };
    const termInfo = (k) => {
      const p = Q.cover[k], all = Array.from({ length: 1 << n }, (x, m) => m).filter((m) => covers(p, m));
      const o1 = all.filter((m) => ones.indexOf(m) >= 0), od = all.filter((m) => dcs.indexOf(m) >= 0);
      return { ms: new Set(all), text: TF('t.the-minterms.18b462', '{0}: the minterms {1}', '{0}：最小項 {1}', logShow(terms[k]), o1.join(', ')) + (od.length ? ' + d(' + od.join(', ') + ')' : '') };
    };
    let lastM = -1, turn = 0;
    const pick = (w) => {
      if (w.term !== undefined) { const ti = termInfo(w.term); light(new Set([w.term]), ti.ms); putText(info, ti.text); lastM = -1; return; }
      const m = w.m, by = Q.cover.map((p, k) => (covers(p, m) ? k : -1)).filter((k) => k >= 0);
      turn = m === lastM && by.length > 1 ? (turn + 1) % (by.length + 1) : 0; lastM = m;
      const ks = turn === 0 ? by : [by[turn - 1]];
      const ms = new Set([m]); for (const k of ks) for (const x of termInfo(k).ms) ms.add(x);
      light(new Set(ks), ms);
      const v = ones.indexOf(m) >= 0 ? '1' : dcs.indexOf(m) >= 0 ? '−' : '0';
      putText(info, 'm' + m + ' (' + vars.map((x, k) => x + '=' + (m >> (n - 1 - k) & 1)).join(', ') + '): ' + v + (ks.length ? ' · ' + TF('t.in.3e3aba', 'in {0}', '{0} に入る', ks.map((k) => logShow(terms[k])).join(T('t.x.d3bc9a', ', ', '、'))) : ''));
    };
    km.addEventListener('click', (ev) => {
      const M = km.getScreenCTM(); if (!M) return;
      const pt = km.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY;
      const q = pt.matrixTransform(M.inverse()), g = km._km;
      const j = Math.floor((q.x - g.x0) / g.cell), i = Math.floor((q.y - g.y0) / g.cell);
      if (i < 0 || j < 0 || i >= g.R || j >= g.C) return;
      pick({ m: g.cellAt(i, j) });
    });
    tEls.forEach((t) => { t.addEventListener('click', () => pick({ term: Number(t.dataset.term) })); t.style.setProperty('--term', km._km.cols[Number(t.dataset.term) % km._km.cols.length]); }); // num-ok: index
  }
  window.QIT._.simp = { qm, impTree, sumTree, mintermsOf, simpSteps };
  tools.simplify = function (arg) {
    const p = toolPanel('simplify', T('t.simplifying-logic-karnaugh.814613', 'Simplifying logic: Karnaugh map', '論理式の簡略化：カルノー図'), (p) => {
      const sv = kept('simplify') || {};
      const [rEx, inEx] = field(T('t.expression-or-minterms.98068c', 'Expression, or minterms', '式、または最小項'), sv.ex !== undefined ? sv.ex : 'Σm(0, 2, 5, 7, 8, 10, 13, 15)', { ph: 'AB + ĀC, Σm(1, 3) + d(0)', keys: 'kmap' });
      const [rV, inV] = field(T('t.variables-for-minterms.d0b100', 'Variables (for minterms)', '変数（最小項のとき）'), sv.vars !== undefined ? sv.vars : 'A, B, C, D', { ph: 'A, B, C, D', keys: 'vars' });
      const signs = signRow(inEx, [['¬', 'NOT'], ['∧', 'AND'], ['∨', 'OR'], ['⊕', 'XOR'], ['( )', T('t.parentheses.3d4beb', 'parentheses', 'かっこ')], ['Σm(', T('t.minterms.9a4845', 'minterms', '最小項')], ['d(', T('t.don-t-cares.6a97e3', "don't-cares", 'ドントケア')], ['ΠM(', T('t.maxterms.362afa', 'maxterms', '最大項')]]);
      const msg = msgEl();
      const out = outBox();
      const hint = el('div', { class: 'form-hint', text: T('t.the-smallest-sum-of-products.06c810', 'The smallest sum of products by Quine–McCluskey and an exact search over the prime implicants (the fewest terms, then the fewest letters); the product of sums from the 0s. Each step and the answer are checked on every row of the truth table. Up to 8 variables; the map for 2 to 4.',
        'クワイン・マクラスキー法と主項の全探索で、最小の積和形（項がいちばん少なく、次に文字が少ない形）を求めます。和積形は 0 の行から作ります。途中の行と答えは真理値表のすべての行で確かめます。変数は 8 個まで、カルノー図は 2〜4 個。') });
      const run = A.answersOf([out], () => {
        keep('simplify', { ex: inEx.value, vars: inV.value });
        msg.textContent = ''; out.textContent = '';
        if (!inEx.value.trim()) return;
        let n, vars, ones, dcs = [], tree = null;
        try {
          const mt = mintermsOf(inEx.value);
          if (mt) {
            vars = Array.from(new Set(inV.value.split(/[,、\s]+/).map((x) => x.trim()).filter(Boolean)));
            const top = Math.max(0, ...mt.list, ...mt.dcs);
            const need = Math.max(2, Math.ceil(Math.log2(top + 1)));
            // ((2.4.0, fix/review-graph-240) the names typed stay, and the ones added are told: P, Q for Σm(1, 7) became A, B, C without a word)
            const given = vars.length, more = 'ABCDEFGH'.split('').filter((x) => vars.indexOf(x) < 0).slice(0, Math.max(0, need - given));
            vars = vars.concat(more);
            if (given && more.length) out.append(el('div', { class: 'it-note', role: 'status', text: TF('t.not-enough-variable-names.29a52f', 'Not enough variable names: {0} added', '変数の名前が足りないので、{0} を足しました', more.join(', ')) }));
            n = vars.length;
            if (n > LOG_MAXV) throw SetErr('t.up-to-variables-this-has.29b950', 'Up to {0} variables (this has {1})', '変数は {0} 個までです（この式は {1} 個）', LOG_MAXV, n);
            if (mt.list.concat(mt.dcs).some((x) => x >= 1 << n)) throw SetErr('t.a-number-is-too-large-for.823a94', 'A number is too large for {0} variables', '{0} 変数には大きすぎる番号があります', n);
            dcs = mt.dcs;
            ones = mt.kind === 'm' ? mt.list.filter((x) => dcs.indexOf(x) < 0) : Array.from({ length: 1 << n }, (x, i) => i).filter((x) => mt.list.indexOf(x) < 0 && dcs.indexOf(x) < 0);
          } else {
            tree = logParse(inEx.value);
            const rn = readsNote(tree);
            if (rn) out.append(rn);
            if (logBits(tree)) throw SetErr('t.bit-strings-are-worked-out.e7e73d', 'Bit strings are worked out in “Logic and truth tables”', 'ビット列は「論理と真理値表」で計算できます');
            const tb = logTable(tree);
            vars = tb.vars; n = vars.length; ones = tb.ones;
            if (n === 0) throw SetErr('t.type-an-expression-with.de1d3a', 'Type an expression with variables', '変数のある式を入れてください');
          }
        } catch (e) { msg.textContent = errText(e); return; }
        const zeros = Array.from({ length: 1 << n }, (x, i) => i).filter((x) => ones.indexOf(x) < 0 && dcs.indexOf(x) < 0);
        const Q = qm(n, ones, dcs), Z = qm(n, zeros, dcs);
        const terms = Q.cover.map((p) => impTree(p, vars, n));
        const sop = sumTree(terms), pos = prodTree(Z.cover.map((p) => clauseTree(p, vars, n)));
        const truth = (t) => Array.from({ length: 1 << n }, (x, m) => { const env = {}; vars.forEach((v, k) => { env[v] = m >> (n - 1 - k) & 1; }); return logEval(t, env); });
        const want = Array.from({ length: 1 << n }, (x, m) => (ones.indexOf(m) >= 0 ? 1 : 0));
        const agree = (t) => truth(t).every((y, m) => dcs.indexOf(m) >= 0 || y === want[m]);
        const okS = agree(sop), okP = agree(pos);
        const check = (ok) => el('span', { class: ok ? 'it-ok' : 'it-bad', text: ok ? ' ✓' : ' ✗' });
        const sopDom = n >= 2 && n <= 4 ? logDomMarked(sop, new Map(terms.map((t, k) => [t, k]))) : logDom(sop);
        out.append(block(T('t.smallest-sum-of-products.1c01b4', 'Smallest sum of products', '最小の積和形'), el('div', { class: 'it-ans' }, el('span', { class: 'it-ans-v' }, sopDom), check(okS)),
          el('div', { class: 'it-note', text: TF('t.terms-letters.671b84', '{0} terms, {1} letters', '項 {0} 個、文字 {1} 個', Q.cover.length, Q.cover.reduce((s0, p) => s0 + Q.lits(p), 0)) + ' · ' + (Q.exact ? T('t.the-smallest-by-an-exact.b4e5c9', 'the smallest, by an exact search', '全探索で最小を確認') : T('t.found-by-a-long-search.4ed051', 'found by a long search (stopped at its limit)', '探索の上限で止めた結果')) + ' · ' + T('t.checked-on-every-row.ba538f', 'checked on every row', '全行で確認') })));
        out.append(block(T('t.smallest-product-of-sums.24dcbb', 'Smallest product of sums', '最小の和積形'), el('div', { class: 'it-ans' }, el('span', { class: 'it-ans-v' }, logDom(pos)), check(okP))));
        out.querySelector('.it-ans').parentNode.append(answerBar({ tool: 'simplify', input: () => inEx.value.trim() + (mintermsOf(inEx.value) ? '  (' + vars.join(', ') + ')' : ''), text: () => logShow(sop), state: () => ({ ex: inEx.value, vars: inV.value }), title: T('t.simplified.f965b5', 'Simplified', '簡略化'),
          memo: () => ['# ' + inEx.value.trim(), '# = ' + logShow(sop), '# = ' + logShow(pos)] }));
        out.append(block(T('t.canonical-forms.7566ef', 'Canonical forms', '標準形'), table(null, [
          [T('t.sum-of-minterms.aac0e7', 'Sum of minterms', '主加法標準形（積和標準形）'), 'Σm(' + ones.join(', ') + ')' + (dcs.length ? ' + d(' + dcs.join(', ') + ')' : '')],
          [T('t.product-of-maxterms.09961f', 'Product of maxterms', '主乗法標準形（和積標準形）'), 'ΠM(' + zeros.join(', ') + ')' + (dcs.length ? ' + d(' + dcs.join(', ') + ')' : '')]])));
        if (n >= 2 && n <= 4) {
          // (the review of 12-06, 11:50) a frame of the map, its term in the answer and its minterms lit together
          const km = karnaugh(n, vars, ones, dcs, Q.cover), info = el('div', { class: 'it-note it-v-info', 'aria-live': 'polite' });
          out.append(block(T('t.karnaugh-map.55b3e1', 'Karnaugh map', 'カルノー図'), km, info, el('div', { class: 'it-note', text: T('t.rows-and-columns-in-gray.de9199', 'Rows and columns in Gray code (one bit changes at a time); each frame is a term of the smallest sum; the small number is the minterm.', '行と列はグレイコードの順（隣どうし 1 ビットだけ違う）。枠が最小の積和形の 1 つの項。小さい数字は最小項の番号です。') + ' ' + T('t.tap-a-term-of-the-answer-or.351c25', 'Tap a term of the answer or a cell: the frame, the term and the minterms light together.', '答えの項かマスをタップすると、枠・項・最小項が一緒に光ります。') })));
          kmapLink(km, info, sopDom, Q, terms, vars, n, ones, dcs);
        }
        // the steps of algebra, each checked on the table
        const st = simpSteps(n, vars, ones, Q.cover);
        if (st.length > 1) out.append(fold(T('t.steps-with-the-names-of-the.f332b3', 'Steps with the names of the laws', '法則の名前つきの途中式'), true, ...st.map((l) => el('div', { class: 'it-step' }, el('div', { class: 'it-why', text: l.why }), el('div', { class: 'it-sx' }, logDom(l.tree), check(agree(l.tree)))))));
        // Quine–McCluskey
        const qrows = [];
        Q.rounds.forEach((r, k) => r.forEach((t) => qrows.push([String(k + 1), impText(t, n), t.from.join(', '), Q.primes.some((q) => q.b === t.b && q.m === t.m) ? '✱' : ''])));
        const chartHead = [T('t.prime-implicant.beb11b', 'Prime implicant', '主項')].concat(ones.map(String));
        const chart = () => Q.primes.map((pr) => ({ cls: Q.ess.indexOf(pr) >= 0 ? 'on' : '', cells: [logShow(impTree(pr, vars, n))].concat(ones.map((x) => (Q.covers(pr, x) ? (Q.primes.filter((q) => Q.covers(q, x)).length === 1 ? '◎' : '○') : ''))) }));
        // ((2.0.0, 26) with 7 or 8 variables the tables are cut, and said)
        const QROWS = 400, bigChart = ones.length > 64 || Q.primes.length > 200;
        out.append(fold(T('t.quine-mccluskey-joining-and.628c9d', 'Quine–McCluskey: joining and the prime implicant chart', 'クワイン・マクラスキー法：結合と主項表'), false,
          table([T('t.round.ec7b59', 'Round', '回'), T('t.implicant.257ba3', 'Implicant', '項'), T('t.minterms.f8eb3b', 'Minterms', '最小項'), T('t.prime.2533d6', 'Prime', '主項')], qrows.slice(0, QROWS)),
          qrows.length > QROWS ? el('div', { class: 'it-note', text: TF('t.the-first-of-rows.203fae', 'The first {0} of {1} rows.', '{1} 行のうち最初の {0} 行です。', QROWS, qrows.length) }) : null,
          el('div', { class: 'it-note', text: T('t.not-joined-any-more-so-a.2469b6', '✱: not joined any more, so a prime implicant. In the chart: ◎ the only prime for that 1 (an essential prime, marked), ○ another prime that covers it.', '✱：これ以上結合できないので主項。主項表の ◎ はその 1 を含む主項が 1 つだけ（必須主項、色付き）、○ はほかに含む主項があるところ。') }),
          bigChart ? el('div', { class: 'it-note', text: TF('t.the-chart-is-shown-for-up-to.71df30', 'The chart is shown for up to {0} 1s and {1} prime implicants (this has {2} and {3}).', '主項表は 1 が {0} 個、主項が {1} 個までのときに出します（この式は {2} 個と {3} 個）。', 64, 200, ones.length, Q.primes.length) }) : table(chartHead, chart())));
        out.append(fold(T('t.as-code-c-java-javascript.0c0357', 'As code (C, Java, JavaScript, Python, Verilog)', 'コードで書く（C・Java・JavaScript・Python・Verilog）'), false, codeBlock(logCode(sop, vars))));
      }, 250);
      inEx.addEventListener('input', run); inV.addEventListener('input', run);
      p.body.append(el('div', { class: 'it-tool' }, exampleRow([
        ['Σm(0, 2, 5, 7, 8, 10, 13, 15)', { ex: 'Σm(0, 2, 5, 7, 8, 10, 13, 15)', vars: 'A, B, C, D' }], ['Σm(1, 3, 7) + d(5)', { ex: 'Σm(1, 3, 7) + d(5)', vars: 'A, B, C' }],
        [exam() ? 'AB + ĀC + BC' : '(A ∧ B) ∨ (¬A ∧ C) ∨ (B ∧ C)', { ex: 'AB + ĀC + BC' }], ['ΠM(0, 3, 5, 6)', { ex: 'ΠM(0, 3, 5, 6)', vars: 'A, B, C' }]
      ], (v) => { inEx.value = v.ex; if (v.vars) inV.value = v.vars; run(); }), rEx, rV, signs, msg, out, hint));
      p.run = run;
      p.setState = (st) => { if (st.ex !== undefined) inEx.value = st.ex; if (st.vars !== undefined) inV.value = st.vars; run(); };
    });
    if (arg && arg.state && p.setState) p.setState(arg.state); else p.run();
    return p;
  };
  // ================================================================ 4. finite automata (DFA, NFA with ε)
  // An automaton: { K: [states], S: [symbols], d: Map(state → Map(symbol → [states])) (symbol '' is ε), q0, F: Set }. Written one line each:
  // "q0 0 q1", "q0 -0-> q1", "δ(q0, 0) = q1" or "= {q1, q2}" (several: an NFA), "q0 ε q1"; "start q0" (q₀ = q0) and "accept q2" (F = {q2}).
  const AUTO_MAXQ = 200, AUTO_MAXS = 64;
  const EPS = ['ε', 'eps', 'λ', 'e?'];
  // a symbol (of an automaton, an input or an output of a machine): a character or a word (login, ok, timeout)
  const SYMW = /^[^\s,/{}()#|]+$/u;
  const DIA_MAXQ = 30; // (the diagram is drawn up to this many states; the tables have them all)
  // words (login, ok) rather than characters: typed and written with spaces between
  const isWords = (list) => list.some((a) => Array.from(a).length > 1);
  // a character the code of C and Java can switch on (ASCII, one unit)
  const plainChars = (list) => list.every((a) => a.length === 1 && a.charCodeAt(0) < 128);
  // names for code: the states (or the events) as identifiers, each different
  function codeIds(K, pre) {
    const raw = K.map((q) => pre + q.replace(/[^A-Za-z0-9_]/g, '_'));
    return new Set(raw).size === raw.length ? raw : K.map((q, i) => pre + i);
  }
  const chLit = (c) => "'" + (c === '\\' ? '\\\\' : c === "'" ? "\\'" : c) + "'";
  const sLit = (x) => JSON.stringify(x);
  // the check of a specification (the review of 12-06): the empty cells (a state with no transition for a symbol), the states not reached
  // from q₀, the states with no way out (only to themselves or nowhere) and, when there are accepting states, those from which none is reached.
  // next(p, a): the next states (a list)
  function specCheck(K, S, next, q0, F, eps) {
    const missing = [];
    for (const q of K) for (const a of S) if (!next(q, a).length) missing.push([q, a]);
    const all = (q) => S.concat(eps ? [''] : []).flatMap((a) => next(q, a));
    const seen = new Set([q0]), st = [q0];
    while (st.length) { const q = st.pop(); for (const r of all(q)) if (!seen.has(r)) { seen.add(r); st.push(r); } }
    const unreachable = K.filter((q) => !seen.has(q));
    const noWayOut = K.filter((q) => all(q).every((r) => r === q));
    let dead = [];
    if (F && F.size) {
      const rev = new Map(K.map((q) => [q, []]));
      for (const q of K) for (const r of all(q)) rev.get(r).push(q);
      const good = new Set(F), s2 = Array.from(F);
      while (s2.length) { const q = s2.pop(); for (const r of rev.get(q)) if (!good.has(r)) { good.add(r); s2.push(r); } }
      dead = K.filter((q) => !good.has(q) && noWayOut.indexOf(q) < 0);
    }
    return { missing, unreachable, noWayOut, dead };
  }
  // tests that pass every transition at least once (state transition testing): from q₀, the nearest transition not yet passed, then on;
  // a new test from q₀ when none is reached any more. next1(p, a): the next state or undefined (a deterministic machine)
  function coverTests(K, S, next1, q0) {
    const key = (p, a) => p + '\u0000' + a;
    const reach = new Set([q0]), st = [q0];
    while (st.length) { const q = st.pop(); for (const a of S) { const r = next1(q, a); if (r !== undefined && !reach.has(r)) { reach.add(r); st.push(r); } } }
    const left = new Set();
    for (const q of K) if (reach.has(q)) for (const a of S) if (next1(q, a) !== undefined) left.add(key(q, a));
    const total = left.size, tests = [];
    let cur = null, t = null, guard = 0;
    while (left.size && guard++ < 100000) {
      if (cur === null) { cur = q0; t = { events: [], states: [q0] }; }
      // the nearest state with a transition not passed (breadth first)
      const prev = new Map([[cur, null]]), qu = [cur];
      let found = null;
      while (qu.length && !found) {
        const q = qu.shift();
        const a = S.find((x) => left.has(key(q, x)));
        if (a !== undefined) { found = [q, a]; break; }
        for (const x of S) { const r = next1(q, x); if (r !== undefined && !prev.has(r)) { prev.set(r, [q, x]); qu.push(r); } }
      }
      if (!found) { tests.push(t); cur = null; continue; }
      const path = [];
      for (let q = found[0]; prev.get(q); q = prev.get(q)[0]) path.unshift(prev.get(q)[1]);
      for (const a of path.concat([found[1]])) { left.delete(key(cur, a)); cur = next1(cur, a); t.events.push(a); t.states.push(cur); }
    }
    if (t && t.events.length) tests.push(t);
    return { tests, total, steps: tests.reduce((n, x) => n + x.events.length, 0) };
  }
  // the block of the check and the tests (automata and machines); cover: the tests, or null (an NFA)
  function specBlock(sc, q0, cover, sep, outCol) {
    const lines = [];
    const li = (ok, text) => el('li', { class: ok ? 'it-ok' : 'it-warn', text: (ok ? '✓ ' : '⚠ ') + text });
    lines.push(sc.missing.length ? li(false, TF('t.empty-cells-of-the-table-no.6ebb2e', 'Empty cells of the table (no transition): {0}', '表の空き（遷移なし）：{0}', sc.missing.length) + ' — ' + sc.missing.slice(0, 12).map(([q, a]) => '(' + q + ', ' + a + ')').join(' ') + (sc.missing.length > 12 ? ' …' : ''))
      : li(true, T('t.every-state-has-a-transition.6bf192', 'Every state has a transition for every symbol', 'どの状態にもすべての記号の遷移があります')));
    lines.push(sc.unreachable.length ? li(false, TF('t.not-reached-from.db4103', 'Not reached from {0}: {1}', '{0} からたどり着けない状態：{1}', q0, sc.unreachable.join(', '))) : li(true, TF('t.every-state-is-reached-from.8f3ff9', 'Every state is reached from {0}', 'どの状態にも {0} からたどり着けます', q0)));
    if (sc.noWayOut.length) lines.push(li(false, TF('t.no-way-out-only-to-itself-or.c443f4', 'No way out (only to itself, or no transition): {0}', '抜け出せない状態（自分へだけ、または遷移なし）：{0}', sc.noWayOut.join(', '))));
    if (sc.dead.length) lines.push(li(false, TF('t.no-accepting-state-is.83e54e', 'No accepting state is reached from: {0}', '受理状態に行けない状態：{0}', sc.dead.join(', '))));
    const kids = [el('ul', { class: 'it-check' }, ...lines)];
    if (cover) {
      const rows = cover.tests.map((t, i) => [String(i + 1), t.events.join(' ') || '—', t.states.join(' → ')].concat(outCol ? [outCol(t.events)] : []));
      kids.push(fold(T('t.tests-passing-every.4bba66', 'Tests passing every transition (state transition testing)', 'すべての遷移を通るテスト（状態遷移テスト）'), false,
        el('div', { class: 'it-note', text: TF('t.transitions-in-tests-events.b1a568', '{0} transitions in {1} tests ({2} events): every transition is passed at least once.', '遷移 {0} 個を {1} 本のテスト（イベント {2} 個）で、どの遷移も 1 回以上通ります。', cover.total, cover.tests.length, cover.steps) }),
        table([T('t.test.640ab2', 'Test', 'テスト'), T('t.events.c5497b', 'Events', 'イベント列'), T('t.states-passed.7c31b5', 'States passed', '通る状態')].concat(outCol ? [T('t.expected-outputs.90a004', 'Expected outputs', '期待する出力')] : []), rows, { cls: 'it-tests' })));
    }
    return block(T('t.check-of-the-specification.3676ca', 'Check of the specification', '仕様の点検'), ...kids);
  }
  // ((2.0.0, the review of 12-07 16:10, 27) also: "q0 a,b q1" (a or b to q1; it was read as a to b and q1), "q0 -a,b-> q1", "(q0, a) → q1",
  // → or -> before a name (the start), * before or after a name (accepting), and a table: the symbols on the first line ("state a b", "δ a b"
  // or "| | a | b |"), then a row a state with its marks, the cells its next states ({q1, q2} for several, − for none), as in the sequential
  // machines)
  function autoParse(text) {
    const K = [], S = [], d = new Map(), F = new Set();
    let q0 = null;
    const st = (q) => { q = String(q).trim(); if (!/^[\p{L}\p{N}_'’]+$/u.test(q)) throw SetErr('t.not-a-state.d05570', 'Not a state: {0}', '状態として読めません：{0}', q); if (K.indexOf(q) < 0) { if (K.length >= AUTO_MAXQ) throw SetErr('t.up-to-states.bb5ce6', 'Up to {0} states', '状態は {0} 個までです', AUTO_MAXQ); K.push(q); d.set(q, new Map()); } return q; };
    const sym = (a) => { a = String(a).trim(); if (EPS.indexOf(a) >= 0 || a === '') return ''; if (!SYMW.test(a) || Array.from(a).length > 24) throw SetErr('t.not-a-symbol-a-character-or.108bbc', 'Not a symbol: {0} (a character or a word without spaces, commas, / or brackets)', '記号として読めません：{0}（1 文字か、空白・カンマ・/・かっこを含まない語）', a); if (S.indexOf(a) < 0) { if (S.length >= AUTO_MAXS) throw SetErr('t.up-to-symbols.0ba3e6', 'Up to {0} symbols', '記号は {0} 種類までです', AUTO_MAXS); S.push(a); } return a; };
    const add = (p, a, qs) => { const m = d.get(p); const l = m.get(a) || []; for (const q of qs) if (l.indexOf(q) < 0) l.push(q); m.set(a, l); };
    const setStart = (q) => { if (q0 !== null && q0 !== q) throw SetErr('t.two-start-states-and.2fbe17', 'Two start states: {0} and {1}', '初期状態が 2 つあります：{0} と {1}', q0, q); q0 = q; };
    // a name with its marks: → or -> (or >) before it, * before or after it
    const stM = (t, start) => {
      let s = String(t).trim(), acc = false;
      if (/^(?:→|->|>)/.test(s)) { start = true; s = s.replace(/^(?:→|->|>)\s*/, ''); }
      if (/^[*＊]/.test(s)) { acc = true; s = s.slice(1).trim(); }
      if (/^(?:→|->|>)/.test(s)) { start = true; s = s.replace(/^(?:→|->|>)\s*/, ''); }
      if (/[*＊]$/.test(s)) { acc = true; s = s.slice(0, -1).trim(); }
      const q = st(s);
      if (start) setStart(q);
      if (acc) F.add(q);
      return q;
    };
    const targets = (x) => String(x).replace(/^\{|\}$/g, '').split(/[,\s]+/).filter(Boolean).map((q) => stM(q));
    const syms = (x) => String(x).split(/\s*,\s*/).map(sym);
    const NM = "[*＊]?[\\p{L}\\p{N}_'’]+[*＊]?";
    let head = null;
    const lines = String(text).split(/\n/).map((l) => l.replace(/#.*$/, '').trim()).filter(Boolean);
    for (const l0 of lines) {
      let m, l = l0;
      if ((m = /^(?:start|initial|開始|初期|q₀|q0\s*=)\s*[:=]?\s*([\p{L}\p{N}_'’]+)$/iu.exec(l))) { setStart(st(m[1])); continue; }
      // (a state may be named F: "F = {q2}" or "F: q2" is the set of accepting states, "F 0 q1" a transition)
      if ((m = /^(?:(?:accept|final|受理)\s*[:=]?|F\s*[:=])\s*\{?([^}]*)\}?$/iu.exec(l))) { for (const q of m[1].split(/[,\s]+/).filter(Boolean)) F.add(st(q)); continue; }
      if (/^[|\s:\-–—=+]+$/.test(l) && /[-–—=]/.test(l)) continue; // (|---|---| of a table)
      // the table
      const cells = l.indexOf('|') >= 0 ? l.replace(/^\|/, '').replace(/\|$/, '').split('|').map((x) => x.trim()) : l.match(/\{[^}]*\}|\S+/g);
      if (!head && cells.length >= 2 && (/^(?:state|states|δ|状態|現状態|現在の状態)$/iu.test(cells[0]) || (l.indexOf('|') >= 0 && cells[0] === ''))) { head = cells.slice(1).map(sym); continue; }
      if (head) {
        if (cells.length - 1 !== head.length) throw SetErr('t.cells-not.e05012', '{0} cells, not {1}: {2}', 'マスが {1} 個でなく {0} 個です：{2}', cells.length - 1, head.length, l);
        const p = stM(cells[0]);
        cells.slice(1).forEach((c, k) => { if (!NONE.includes(c.replace(/^\{\s*\}$/, ''))) add(p, head[k], targets(c)); });
        continue;
      }
      // a line of marks only: "→ q0", "*q2"
      if ((m = new RegExp('^(?:→|->|>)?\\s*' + NM + '$', 'u').exec(l)) && /^(?:→|->|>)|[*＊]/.test(l)) { stM(l); continue; }
      let start = false;
      if (/^(?:→|->)\s*\S/.test(l) && !/^(?:→|->)\s*\(/.test(l)) { start = true; l = l.replace(/^(?:→|->)\s*/, ''); }
      if ((m = /^(?:δ|delta)\s*\(\s*([^,\s]+)\s*,\s*([^)\s]*)\s*\)\s*=\s*\{?([^}]*)\}?$/iu.exec(l))) { const p = stM(m[1], start); add(p, sym(m[2]), targets(m[3])); continue; }
      // (q0, a) → q1
      if ((m = /^\(\s*([^,\s)]+)\s*,\s*([^)]*?)\s*\)\s*(?:→|->|⟶|=|↦)\s*(.+)$/u.exec(l))) { const p = stM(m[1], start); for (const a of syms(m[2])) add(p, a, targets(m[3])); continue; }
      // q0 -a,b-> q1
      if ((m = new RegExp('^(' + NM + ')\\s*-+\\s*([^\\s>-]+(?:\\s*,\\s*[^\\s>-]+)*)\\s*-+>\\s*(.+)$', 'u').exec(l))) { const p = stM(m[1], start); for (const a of syms(m[2])) add(p, a, targets(m[3])); continue; }
      // q0 a q1, q0 a,b q1 (a or b), q0 a → {q1, q2}
      if ((m = new RegExp('^(' + NM + ')\\s+([^\\s,]+(?:\\s*,\\s*[^\\s,{]+)*)\\s+(?:->|→)?\\s*(.+)$', 'u').exec(l))) { const p = stM(m[1], start); for (const a of syms(m[2])) add(p, a, targets(m[3])); continue; }
      // q0, a, q1
      if ((m = new RegExp('^(' + NM + ')\\s*[,\\s]\\s*([^\\s,]+)\\s*[,\\s]\\s*(?:->|→)?\\s*\\{?([^}]*)\\}?$', 'u').exec(l))) { const p = stM(m[1], start); add(p, sym(m[2]), targets(m[3])); continue; }
      throw SetErr('t.write-a-transition-as-q0-0.d0206f', 'Write a transition as “q0 0 q1”, or start q0 / accept q2: {0}', '遷移は「q0 0 q1」、または start q0・accept q2 の形で書いてください：{0}', l0);
    }
    if (!K.length) throw SetErr('t.write-the-transitions-one-a.1ca2b0', 'Write the transitions, one per line', '遷移を 1 行に 1 つ書いてください');
    if (q0 === null) q0 = K[0];
    S.sort();
    return { K, S, d, q0, F };
  }
  const autoNFA = (A0) => Array.from(A0.d.values()).some((m) => (m.get('') || []).length || Array.from(m.entries()).some(([a, l]) => l.length > 1));
  const autoComplete = (A0) => !autoNFA(A0) && A0.K.every((q) => A0.S.every((a) => (A0.d.get(q).get(a) || []).length === 1));
  function epsClose(A0, set) {
    const out = new Set(set), stack = Array.from(set);
    while (stack.length) { const q = stack.pop(); for (const r of A0.d.get(q).get('') || []) if (!out.has(r)) { out.add(r); stack.push(r); } }
    return out;
  }
  // the symbols typed: characters (spaces and commas between left out), or words between spaces when a symbol is a word
  const autoInputs = (A0, t) => (A0.read ? A0.read(String(t)) : isWords(A0.S) ? String(t).split(/[\s,]+/).filter(Boolean) : Array.from(String(t)).filter((c) => !/[\s,]/.test(c)));
  const autoSep = (A0) => (isWords(A0.S) ? ' ' : '');
  // the run on a string: the states after each symbol (sets, with ε); accepted when a state of the last set is in F
  function autoRun(A0, w) {
    if (A0.cond) {
      // ((2.0.0, 25) ^ $ \b \B: each set with the ε that hold before the next character, or at the end)
      const list = Array.isArray(w) ? w : autoInputs(A0, w), sets = [];
      let raw = new Set([A0.q0]), prev = null;
      for (let k = 0; k <= list.length; k++) {
        const a = list[k], known = k < list.length && A0.S.indexOf(a) >= 0;
        const cl = closeCtx(A0, raw, prev, k < list.length ? (known ? condType(A0, a) : false) : null);
        sets.push(cl);
        if (k === list.length) break;
        if (!known) return { sets, stuck: true, bad: a, ok: false };
        raw = new Set();
        for (const q of cl) for (const r of A0.d.get(q).get(a) || []) raw.add(r);
        prev = condType(A0, a);
      }
      return { sets, ok: Array.from(sets[sets.length - 1]).some((q) => A0.F.has(q)) };
    }
    const sets = [epsClose(A0, [A0.q0])];
    for (const a of Array.isArray(w) ? w : autoInputs(A0, w)) {
      if (A0.S.indexOf(a) < 0) return { sets, stuck: true, bad: a, ok: false };
      const next = new Set();
      for (const q of sets[sets.length - 1]) for (const r of A0.d.get(q).get(a) || []) next.add(r);
      sets.push(epsClose(A0, next));
    }
    const last = sets[sets.length - 1];
    return { sets, ok: Array.from(last).some((q) => A0.F.has(q)) };
  }
  // the strings accepted, up to a length (in order of length, then of the symbols), at most lim of them
  function autoWords(A0, maxLen, lim) {
    if (A0.cond) {
      const out = [];
      let level = [{ w: '', raw: new Set([A0.q0]), prev: null }];
      for (let L = 0; L <= maxLen && out.length < lim; L++) {
        for (const x of level) if (Array.from(closeCtx(A0, x.raw, x.prev, null)).some((q) => A0.F.has(q))) { out.push(x.w); if (out.length >= lim) break; }
        if (L === maxLen) break;
        const next = [];
        for (const x of level) for (const a of A0.S) { const t = condType(A0, a), cl = closeCtx(A0, x.raw, x.prev, t), n2 = new Set(); for (const q of cl) for (const r of A0.d.get(q).get(a) || []) n2.add(r); if (n2.size) next.push({ w: x.w + a, raw: n2, prev: t }); }
        if (next.length > 20000) break;
        level = next;
      }
      return out;
    }
    const out = [], sep = autoSep(A0);
    let level = [{ w: '', set: epsClose(A0, [A0.q0]) }];
    for (let L = 0; L <= maxLen && out.length < lim; L++) {
      for (const x of level) if (Array.from(x.set).some((q) => A0.F.has(q))) { out.push(x.w); if (out.length >= lim) break; }
      if (L === maxLen) break;
      const next = [];
      for (const x of level) for (const a of A0.S) { const n2 = new Set(); for (const q of x.set) for (const r of A0.d.get(q).get(a) || []) n2.add(r); if (n2.size) next.push({ w: x.w + (x.w && sep) + a, set: epsClose(A0, n2) }); }
      if (next.length > 20000) break;
      level = next;
    }
    return out;
  }
  // the definition A = ⟨K, Σ, δ, q₀, F⟩ and the table of δ
  function autoDef(A0) {
    const set = (xs) => '{' + xs.join(', ') + '}';
    const syms = A0.S.concat(Array.from(A0.d.values()).some((m) => (m.get('') || []).length) ? ['ε'] : [], A0.cond ? COND.filter((c) => Array.from(A0.d.values()).some((m) => (m.get(c) || []).length)) : []);
    return { line: 'A = ⟨K, Σ, δ, q₀, F⟩, K = ' + set(A0.K) + ', Σ = ' + set(A0.S) + ', q₀ = ' + A0.q0 + ', F = ' + set(A0.K.filter((q) => A0.F.has(q))),
      head: ['δ'].concat(syms), rows: A0.K.map((q) => [(q === A0.q0 ? '→' : '') + (A0.F.has(q) ? '◎' : '') + q].concat(syms.map((a) => { const l = A0.d.get(q).get(a === 'ε' ? '' : a) || []; return l.length === 0 ? '−' : l.length === 1 && !autoNFA(A0) ? l[0] : set(l); }))) };
  }
  // the state diagram: the states on a ring (or in layers from left to right: o.layout 'layers', for the automata made from a regular
  // expression, then scrolled sideways when wide), moved with a finger; the arrows with their symbols, bent around the other states (the
  // review of 12-06, 6: no arrow passes through a state), two curves when both ways, a loop on the outer side, the start arrow, ◎ accepting;
  // on: the states lit, o.lit: the arrows lit (p→q), a step of the run
  const EDGE_KEY = (p, q) => p + '→' + q;
  // (the review of 12-06 14:37) names in full: a node is a circle, or a rounded box (a stadium) as wide as its name; a node is
  // [x, y, hw, hh] (half the width and the height). The width of a text is guessed from its characters (wide ones count double).
  const txtW = (t, fs) => Array.from(String(t)).reduce((w, c) => w + fs * (/[\u1100-\u11ff\u2e80-\u9fff\uac00-\ud7af\uf900-\ufaff\uff00-\uffef]/.test(c) ? 1.02 : /[A-Z0-9_mwMW@#%&]/.test(c) ? 0.68 : /[ilj.,:;'|!]/.test(c) ? 0.32 : 0.57), 0);
  const nodeHW = (name, r, sub) => { const w = Math.max(txtW(name, 13), sub ? txtW(sub, 11) : 0) / 2 + 9; return w <= r + 3 ? r : w; };
  // the distance from the centre of a node to its outline in the direction (ux, uy) (a unit vector)
  function nodeEdge(hw, hh, ux, uy) {
    if (hw <= hh + 0.01) return hw;
    const a = hw - hh;
    if (Math.abs(uy) > 1e-9 && Math.abs(ux) * hh / Math.abs(uy) <= a) return hh / Math.abs(uy);
    const sx = Math.abs(ux) * a;
    return sx + Math.sqrt(Math.max(0, sx * sx - a * a + hh * hh));
  }
  // the distance of a point from the outline of a node (negative inside)
  const nodeDist = (x, y, c) => Math.hypot(Math.max(Math.abs(x - c[0]) - Math.max(0, c[2] - c[3]), 0), y - c[1]) - c[3];
  // the outline of a node drawn: a circle, or a stadium
  const nodeShape = (x, y, hw, hh, cls, inset) => { const w = hw - (inset || 0), h = hh - (inset || 0); return hw <= hh + 0.01 ? svg('circle', { cx: x, cy: y, r: h, class: cls }) : svg('rect', { x: x - w, y: y - h, width: 2 * w, height: 2 * h, rx: h, class: cls }); };
  // (the review of 12-06 14:37) a diagram fits the width of the screen (never larger than drawn), every label inside: its view is the
  // box of all it draws (measured once it is on the page); two fingers zoom it (up to ×6) and move it, one finger moves it when zoomed,
  // and + − ⤢ do the same with taps and keys
  // ((REVIEW-2) never drawn smaller than DIA_LEAST by itself: what is wider than the room then is moved sideways, as a table is; until then a
  // wide one was made as small as 34 % and could not be read. Only − and ⤢ show the whole of it smaller (s._fit))
  const DIA_LEAST = 0.85;
  const diaSize = (s) => { const b = s._base, box = s.parentNode, cw = box && box.clientWidth ? box.clientWidth : b[2], k = Math.max(s._fit ? 0 : DIA_LEAST, Math.min(1, cw / b[2])), z = s._z || 1; return { cw, k, z, over: b[2] * k > cw + 1, zoomed: z > 1.01 }; };
  // the middle of what is seen of it
  const diaSeen = (s) => { const b = s._base, q = diaSize(s), c = s._c || [b[0] + b[2] / 2, b[1] + b[3] / 2]; return q.over && !q.zoomed ? [b[0] + (s.parentNode.scrollLeft + q.cw / 2) / q.k, c[1]] : c.slice(); };
  function diaView(s) {
    const b = s._base;
    if (!b) return;
    const { cw, k, z, over, zoomed } = diaSize(s), box = s.parentNode, part = over && zoomed, moves = over && !zoomed;
    const dw = part ? cw : Math.max(40, b[2] * k), w = part ? cw / (k * z) : b[2] / z, h = b[3] / z, c = s._c || [b[0] + b[2] / 2, b[1] + b[3] / 2];
    const x = Math.max(b[0], Math.min(b[0] + b[2] - w, c[0] - w / 2)), y = Math.max(b[1], Math.min(b[1] + b[3] - h, c[1] - h / 2));
    s.setAttribute('viewBox', x + ' ' + y + ' ' + w + ' ' + h);
    s.style.width = dw + 'px'; s.style.height = (part ? b[3] * k : dw * b[3] / b[2]) + 'px'; s.style.maxWidth = 'none';
    s.style.touchAction = zoomed ? 'none' : moves ? 'pan-x pan-y' : 'pan-y';
    if (box && moves !== !!box._moves) {
      box._moves = moves; box.style.overflowX = moves ? 'auto' : '';
      if (moves) { box.tabIndex = 0; box.setAttribute('role', 'group'); box.setAttribute('aria-label', T('t.diagram-to-be-moved-sideways.907858', 'Diagram, to be moved sideways', '図（横に動かせます）')); if (s._c) box.scrollLeft = (s._c[0] - b[0]) * k - cw / 2; } else { box.removeAttribute('tabindex'); box.removeAttribute('role'); box.removeAttribute('aria-label'); box.scrollLeft = 0; }
    }
    s._c = zoomed ? [x + w / 2, y + h / 2] : null; // (only of a part that is looked at: a graph first drawn by its guessed box, all of it in sight, and then measured wider than the screen was opened in its middle)
    const zc = box && box.querySelector(':scope > .it-zoom');
    if (zc) { zc.hidden = !(b[2] > cw + 1 || zoomed || s._zoom); const lb = zc.querySelector('.it-zoom-l'); const t = Math.round(k * z * 100) + A.PCT; if (lb && lb.textContent !== t) { if (lb.textContent) lb.setAttribute('aria-live', 'polite'); lb.textContent = t; } } // ((TB-4) said when it is changed, not each time the picture is drawn)
  }
  // the box of what is drawn (fb: the box worked out while drawing, used when the page cannot measure yet); redrawn while a node is
  // moved, the view only grows
  function diaFit(s, fb, keep) {
    const apply = (bb) => {
      if (keep && s._base) { const o = s._base, x0 = Math.min(o[0], bb[0]), y0 = Math.min(o[1], bb[1]); s._base = [x0, y0, Math.max(o[0] + o[2], bb[0] + bb[2]) - x0, Math.max(o[1] + o[3], bb[1] + bb[3]) - y0]; } else { const first = !s._base; s._base = bb; if (first) { s._z = 1; s._c = null; } }
      diaZoomCtl(s); diaView(s);
    };
    apply(fb);
    if (s.parentNode) window.QC.ui.onSize(s.parentNode, () => { const d = s.parentNode; if (d) (d._turned || diaView)(s); }, true); // ((2.2.2, NG-846) as wide as there is room now)
    const measure = () => { if (!s.isConnected) return false; let bb = null; try { bb = s.getBBox(); } catch (e) { bb = null; } if (!bb || !bb.width) return false; apply([bb.x - 10, bb.y - 10, bb.width + 20, bb.height + 20]); return true; };
    // ((2.6.0) at once when it is on the page: a frame later the drawing was seen in two sizes, one after the other)
    if (!measure() && typeof requestAnimationFrame === 'function') requestAnimationFrame(measure);
  }
  // the width a diagram can have: its box on the page, else the panel's
  // ((2.2.2, NG-846) the phone turned: a graph laid out for the new width, unless one of its circles was moved by hand (then as wide as there is room: diaFit)
  const diaTurned = (dia, pos, again) => { dia._turned = (s) => { if (pos.byHand) { diaView(s); return; } pos.clear(); dia.textContent = ''; again(); }; };
  const diaCW = (dia, p) => (dia && dia.clientWidth) || (p && p.body && p.body.clientWidth - 24) || Math.min(window.innerWidth || 360, 900) - 40;
  function diaZoomCtl(s) {
    const box = s.parentNode;
    if (!box || box.querySelector(':scope > .it-zoom')) return;
    const zoom = (f) => { if (!s._base) return; const c = diaSeen(s), q = diaSize(s); if (f < 1 && q.over && !q.zoomed) s._fit = true; s._z = Math.max(1, Math.min(6, (s._z || 1) * f)); s._c = c; diaView(s); };
    const zc = el('div', { class: 'it-zoom it-signs', role: 'group', 'aria-label': T('t.zoom-of-the-diagram.215d9c', 'Zoom of the diagram', '図の拡大') },
      A.tapButton({ class: 'chip', type: 'button', text: '−', 'aria-label': T('t.smaller.302190', 'Smaller', '小さく') }, () => zoom(1 / 1.5)),
      el('span', { class: 'it-zoom-l' }),
      A.tapButton({ class: 'chip', type: 'button', text: '+', 'aria-label': T('t.larger.84ed58', 'Larger', '大きく') }, () => zoom(1.5)),
      A.tapButton({ class: 'chip', type: 'button', text: '⤢', 'aria-label': T('t.the-whole-diagram.3cbbe3', 'The whole diagram', '図の全体') }, () => { s._z = 1; s._c = null; s._fit = true; diaView(s); }));
    box.append(zc);
    // two fingers: zoom about their middle and move with it; one finger on the background moves the view when zoomed
    const pts = new Map();
    let g0 = null;
    const svgPt = (x, y) => { const m = s.getScreenCTM(); if (!m) return null; const p = s.createSVGPoint(); p.x = x; p.y = y; const q = p.matrixTransform(m.inverse()); return [q.x, q.y]; };
    const node = (e) => e.target.closest && e.target.closest('.it-a-q, .it-g-v, [data-h]');
    s.addEventListener('pointerdown', (e) => {
      if (node(e) && !pts.size) return;
      pts.set(e.pointerId, [e.clientX, e.clientY]);
      if (pts.size === 2 || (pts.size === 1 && (s._z || 1) > 1.01)) { const a = Array.from(pts.values()); g0 = { z: s._z || 1, c: diaSeen(s), d: a.length > 1 ? Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]) : 0, m: a.length > 1 ? [(a[0][0] + a[1][0]) / 2, (a[0][1] + a[1][1]) / 2] : a[0], u: Number(s.getAttribute('viewBox').split(' ')[2]) / s.getBoundingClientRect().width }; try { s.setPointerCapture(e.pointerId); } catch (x) { } }
    });
    s.addEventListener('pointermove', (e) => {
      if (!pts.has(e.pointerId) || !g0) return;
      pts.set(e.pointerId, [e.clientX, e.clientY]);
      const a = Array.from(pts.values()), k = g0.u;
      if (a.length > 1 && g0.d) { const d = Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]), m = [(a[0][0] + a[1][0]) / 2, (a[0][1] + a[1][1]) / 2]; s._z = Math.max(1, Math.min(6, g0.z * d / g0.d)); s._c = [g0.c[0] - (m[0] - g0.m[0]) * k, g0.c[1] - (m[1] - g0.m[1]) * k]; }
      else if (a.length === 1) s._c = [g0.c[0] - (a[0][0] - g0.m[0]) * k, g0.c[1] - (a[0][1] - g0.m[1]) * k];
      diaView(s); e.preventDefault();
    });
    const up = (e) => { pts.delete(e.pointerId); if (pts.size < 2) g0 = null; };
    s.addEventListener('pointerup', up); s.addEventListener('pointercancel', up);
    void svgPt;
  }
  function diaLayout(A0, o) {
    const n = A0.K.length, pos = new Map();
    if (o.layout === 'layers') {
      // the layers: the fewest steps from q₀ (ε counts as a step); a state not reached at the end
      const lay = new Map([[A0.q0, 0]]), qu = [A0.q0];
      while (qu.length) { const q = qu.shift(); for (const l of A0.d.get(q).values()) for (const r of l) if (!lay.has(r)) { lay.set(r, lay.get(q) + 1); qu.push(r); } }
      let mx = Math.max(0, ...lay.values());
      for (const q of A0.K) if (!lay.has(q)) lay.set(q, ++mx);
      const cols = [];
      for (const q of A0.K) (cols[lay.get(q)] = cols[lay.get(q)] || []).push(q);
      // in each layer, the states in the order of the places of the states before them (fewer crossings)
      const y0 = new Map();
      cols.forEach((col, i) => {
        if (i > 0) {
          const bary = (q) => { const ys = []; for (const p of A0.K) for (const l of A0.d.get(p).values()) if (l.indexOf(q) >= 0 && y0.has(p)) ys.push(y0.get(p)); return ys.length ? ys.reduce((a, b) => a + b) / ys.length : 0; };
          col.sort((a, b) => bary(a) - bary(b));
        }
        col.forEach((q, j) => y0.set(q, j - (col.length - 1) / 2));
      });
      const tall = Math.max(1, ...cols.map((c) => (c || []).length));
      // (each layer as wide as its widest node)
      const hw = o.hw || (() => 19), colW = cols.map((c) => Math.max(19, ...(c || []).map(hw))), xs = [];
      colW.forEach((w, i) => xs.push(i ? xs[i - 1] + colW[i - 1] + 36 + w : 45 + w));
      const W = Math.max(340, (xs.length ? xs[xs.length - 1] + colW[colW.length - 1] : 0) + 40), H = Math.max(210, tall * 64 + 150);
      for (const q of A0.K) pos.set(q, [xs[lay.get(q)], H / 2 + 10 + y0.get(q) * 64]);
      return { pos, W, H };
    }
    // (on a ring large enough for the widths of the names)
    const hw = o.hw || (() => 19), mx = Math.max(19, ...A0.K.map(hw)), per = A0.K.reduce((t, q) => t + 2 * hw(q) + 26, 0);
    const rq = per / (2 * Math.PI), rx = Math.max(170 - 52, rq * 1.08, n === 2 ? 80 + mx : 0), ry = Math.max((n <= 2 ? 190 : n <= 4 ? 280 : n <= 8 ? 320 : 340) / 2 - 56, rq * 0.78);
    const W = Math.max(340, 2 * (rx + mx + 16)), H = n <= 2 ? 190 : Math.max(n <= 4 ? 280 : n <= 8 ? 320 : 340, 2 * (ry + 50));
    if (n === 1) pos.set(A0.K[0], [W / 2, H / 2 + 10]);
    else if (n === 2) A0.K.forEach((q, i) => pos.set(q, [W / 2 + (i ? 1 : -1) * rx, H / 2 + 10]));
    else {
      // around the ring in the order they are reached from q₀ (breadth first): an arrow mostly goes to a neighbour
      let order = [A0.q0];
      const qu = [A0.q0], two = new Map();
      while (qu.length) { const q = qu.shift(); for (const l of A0.d.get(q).values()) for (const r of l) if (order.indexOf(r) < 0) { order.push(r); qu.push(r); } }
      for (const q of A0.K) if (order.indexOf(q) < 0) order.push(q);
      for (const a of A0.K) for (const l of A0.d.get(a).values()) for (const b of l) two.set(a < b ? a + '→' + b : b + '→' + a, [a, b]);
      order = diaRing(order, Array.from(two.values()));
      order.forEach((q, i) => { const a = Math.PI + (2 * Math.PI * i) / n; pos.set(q, [W / 2 + Math.cos(a) * rx, H / 2 + 12 + Math.sin(a) * ry]); });
    }
    return { pos, W, H };
  }
  // the route of an arrow p → q: a straight line, or a curve bent to one side as little as keeps it off the other states
  function diaRoute(pos, p, q, r, both, others, W, H, free, sz) {
    const [x1, y1] = pos.get(p), [x2, y2] = pos.get(q), sp = sz ? sz(p) : [r, r], sq = sz ? sz(q) : [r, r];
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
    const offs = both ? [22, 34, 50, 70, 95, 125, 160, 200, 250] : [0, 26, -26, 42, -42, 62, -62, 88, -88, 120, -120, 160, -160, 200, -200, 250, -250];
    let best = null;
    for (const off of offs) {
      const cx = (x1 + x2) / 2 + nx * off * 2, cy = (y1 + y2) / 2 + ny * off * 2;
      let worst = Infinity;
      for (let i = 1; i < 24; i++) {
        const t = i / 24, bx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * cx + t * t * x2, by = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * cy + t * t * y2;
        for (const s of others) { const d = nodeDist(bx, by, s.length > 2 ? s : [s[0], s[1], r, r]); if (d < worst) worst = d; }
        if (!free && (bx < 4 || bx > W - 4 || by < 4 || by > H - 4)) worst = Math.min(worst, -1);
      }
      const c = { off, cx, cy, worst };
      if (!best || worst > best.worst + 0.5) best = c;
      if (worst > 7) { best = c; break; }
    }
    const { cx, cy, off, worst } = best;
    const sv = [cx - x1, cy - y1], sl = Math.hypot(sv[0], sv[1]) || 1, ev = [cx - x2, cy - y2], el2 = Math.hypot(ev[0], ev[1]) || 1;
    const rs = nodeEdge(sp[0], sp[1], sv[0] / sl, sv[1] / sl), re = nodeEdge(sq[0], sq[1], ev[0] / el2, ev[1] / el2) + 2;
    const sx = x1 + sv[0] / sl * rs, sy = y1 + sv[1] / sl * rs, ex = x2 + ev[0] / el2 * re, ey = y2 + ev[1] / el2 * re;
    // (how far up and down the curve goes: the picture is made taller when it goes out)
    const ys = [sy, ey, 0.25 * sy + 0.5 * cy + 0.25 * ey];
    return { d: off === 0 ? `M${sx},${sy} L${ex},${ey}` : `M${sx},${sy} Q${cx},${cy} ${ex},${ey}`, line: diaCurve([sx, sy], off === 0 ? null : [cx, cy], [ex, ey]), y0: Math.min(...ys) - 12, y1: Math.max(...ys) + 12, clear: worst > 7 };
  }
  // (in layers, an arrow no curve can take: out to the gap beside p, along a lane above or below all the states, down the gap before q, in;
  // the gaps between the layers and the lanes have no state)
  function diaLane(p1, p2, r, laneY, hw1, hw2) {
    const a1 = hw1 || r, a2 = hw2 || r, [x1, y1] = p1, [x2, y2] = p2, g1 = x1 + a1 + 18, g2 = x2 - a2 - 18;
    const pts = [[x1 + a1, y1], [g1, y1], [g1, laneY], [g2, laneY], [g2, y2], [x2 - a2 - 2, y2]];
    const d = 'M' + pts.map((pt) => pt[0] + ',' + pt[1]).join(' L');
    return { d, line: pts, y0: laneY - 18, y1: laneY + 18 };
  }
  // (2.6.0, SCREENS 05) the words of a picture (the weight of an edge, the symbols of an arrow), placed when all its lines are known. Until 2.5.1
  // each took the first of 7 places of its own line that was off the vertices and the words before it, and no one asked where the OTHER lines
  // were: 11 lay on the crossing of three edges. Now a word sits on its own line, on a ground of the colour of the page (the line stops
  // for it), or beside it when the line is short, where it lies on no vertex, no other word, no other line and no arrow head.
  // the line of an edge as points: a straight one has two, a curve (one control point) 13
  function diaCurve(a, c, b) {
    if (!c) return [a, b];
    const L = [];
    for (let i = 0; i <= 12; i++) { const t = i / 12, m = 1 - t; L.push([m * m * a[0] + 2 * m * t * c[0] + t * t * b[0], m * m * a[1] + 2 * m * t * c[1] + t * t * b[1]]); }
    return L;
  }
  // how much of the segment a–b is in the box [x0, y0, x1, y1]
  function diaIn(a, b, X) {
    let t0 = 0, t1 = 1;
    const dx = b[0] - a[0], dy = b[1] - a[1];
    for (const [p, q] of [[-dx, a[0] - X[0]], [dx, X[2] - a[0]], [-dy, a[1] - X[1]], [dy, X[3] - a[1]]]) {
      if (Math.abs(p) < 1e-9) { if (q < 0) return 0; continue; }
      const k = q / p;
      if (p < 0) { if (k > t1) return 0; if (k > t0) t0 = k; } else { if (k < t0) return 0; if (k < t1) t1 = k; }
    }
    return (t1 - t0) * Math.hypot(dx, dy);
  }
  // words: [{ w, h, line (its points), cands (places of its own, for a loop) }] → x, y: the middle of each; lines: [{ pts, head }]; nodes: [x, y, hw, hh]
  function diaWords(words, lines, nodes, quick) {
    const len = (L) => { let t = 0; for (let i = 1; i < L.length; i++) t += Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]); return t; };
    const heads = lines.filter((l) => l.head).map((l) => { const e = l.pts[l.pts.length - 1], b = l.pts[l.pts.length - 2], k = Math.hypot(e[0] - b[0], e[1] - b[1]) || 1; return [e[0] - (e[0] - b[0]) / k * 6, e[1] - (e[1] - b[1]) / k * 6, l]; });
    const hull = new Map(lines.map((l) => { const xs = l.pts.map((q) => q[0]), ys = l.pts.map((q) => q[1]); return [l, [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)]]; }));
    const cands = (w) => {
      if (w.cands) return w.cands.map(([x, y], i) => ({ x, y, own: false, c: i * 4 }));
      const P = w.line.pts, all = len(P) || 1, out = [];
      for (const t of [0.5, 0.43, 0.57, 0.36, 0.64, 0.29, 0.71, 0.22, 0.78, 0.15, 0.85]) {
        let d = t * all, i = 1;
        while (i < P.length - 1 && d > Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])) { d -= Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); i++; }
        const k = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]) || 1, ux = (P[i][0] - P[i - 1][0]) / k, uy = (P[i][1] - P[i - 1][1]) / k, x = P[i - 1][0] + ux * d, y = P[i - 1][1] + uy * d;
        // (on the line: as long as enough of the line is seen before and after it)
        const along = Math.min(w.w / Math.max(Math.abs(ux), 1e-6), w.h / Math.max(Math.abs(uy), 1e-6)), side = Math.abs(uy) * w.w / 2 + Math.abs(ux) * w.h / 2 + 2, far = Math.abs(t - 0.5) * 20;
        out.push({ x, y, own: true, c: far + (Math.min(t, 1 - t) * all - along / 2 < 10 ? 45 : 0) });
        for (const sg of [-1, 1]) out.push({ x: x - uy * side * sg, y: y + ux * side * sg, own: false, c: far + 14 });
      }
      return out;
    };
    const cost = (w, c) => {
      const X = [c.x - w.w / 2, c.y - w.h / 2, c.x + w.w / 2, c.y + w.h / 2], area = w.w * w.h;
      const over = (B) => { const ox = Math.min(X[2], B[2]) - Math.max(X[0], B[0]), oy = Math.min(X[3], B[3]) - Math.max(X[1], B[1]); return ox > 0 && oy > 0 ? 60 + 900 * ox * oy / area : 0; };
      let t = c.c;
      for (const n of nodes) t += over([n[0] - n[2] - 3, n[1] - n[3] - 2, n[0] + n[2] + 3, n[1] + n[3] + 2]);
      for (const v of words) if (v !== w && v.x !== undefined) t += over([v.x - v.w / 2 - 1, v.y - v.h / 2, v.x + v.w / 2 + 1, v.y + v.h / 2]);
      for (const h of heads) t += over([h[0] - 5, h[1] - 5, h[0] + 5, h[1] + 5]) / 3;
      for (const l of lines) {
        if (c.own && l === w.line) continue;
        const B = hull.get(l);
        if (B[0] > X[2] || B[2] < X[0] || B[1] > X[3] || B[3] < X[1]) continue;
        let inl = 0;
        for (let i = 1; i < l.pts.length; i++) inl += diaIn(l.pts[i - 1], l.pts[i], X);
        if (inl > 0.5) t += 40 + inl * 3;
      }
      return t;
    };
    const order = words.slice().sort((a, b) => b.w - a.w);
    for (let pass = 0; pass < (quick || words.length > 90 ? 1 : 3); pass++) for (const w of order) {
      let best = null;
      for (const c of w._c || (w._c = cands(w))) { if (best && c.c >= best.k) continue; const k = cost(w, c); if (!best || k < best.k) best = { k, c }; }
      w.x = best.c.x; w.y = best.c.y; w.own = best.c.own;
    }
    return words;
  }
  // the order of the vertices around a ring with fewer crossings: from the order given, a vertex is put somewhere else as long as that helps
  // (two lines cross when their ends take turns around the ring)
  function diaRing(order, pairs) {
    const E = pairs.filter(([a, b]) => a !== b);
    if (order.length < 4 || E.length < 2 || E.length > 70) return order;
    const count = (o) => {
      const at = new Map(o.map((v, i) => [v, i])), n = o.length, C = E.map(([a, b]) => { const i = at.get(a), j = at.get(b); return i < j ? [i, j] : [j, i]; });
      let x = 0, l = 0;
      for (let i = 0; i < C.length; i++) { const [a, b] = C[i]; l += Math.min(b - a, n - b + a); for (let j = i + 1; j < C.length; j++) { const [c, d] = C[j]; if ((a < c && c < b && b < d) || (c < a && a < d && d < b)) x++; } }
      return { x, k: x + l / (100 * n) };
    };
    let best = order.slice(), now = count(best);
    if (!now.x) return order;
    for (let turn = 0; turn < 6; turn++) {
      let moved = false;
      for (const v of order) for (let i = 0; i < order.length; i++) { const o = best.filter((q) => q !== v); o.splice(i, 0, v); const c = count(o); if (c.k < now.k - 1e-9) { best = o; now = c; moved = true; } }
      if (!moved || !now.x) break;
    }
    const i0 = best.indexOf(order[0]);
    return best.slice(i0).concat(best.slice(0, i0));
  }
  // the arrow heads of a picture under names of its own: with one name for all the pictures the browser takes the first on the page, and when that
  // one is in a tool put away (not drawn) the arrows of all the others lost their heads
  let diaHeads = 0;
  const diaMarker = (s, k, cls) => { const id = (s._mk || (s._mk = 'it-mk' + (++diaHeads) + '-')) + (k || 'n'); return svg('marker', { id, viewBox: '0 0 10 10', refX: 9, refY: 5, markerUnits: 'userSpaceOnUse', markerWidth: k ? 14 : 11, markerHeight: k ? 14 : 11, orient: 'auto-start-reverse' }, svg('path', { d: 'M0,0 L10,5 L0,10 z', class: cls + (k ? ' ' + k : '') })); };
  const diaHead = (s, k) => 'url(#' + s._mk + (k || 'n') + ')';
  function autoDiagram(A0, pos, on, onMove, s0, o) {
    o = o || {};
    const r = 19;
    // (the review of 12-06 14:37: the names in full, the node as wide as its name)
    const hwMap = new Map(A0.K.map((q) => [q, nodeHW(q, r, A0.sub && A0.sub.has(q) ? '/' + A0.sub.get(q) : '')]));
    const hw = (q) => hwMap.get(q), sz = (q) => [hwMap.get(q), r], nodeOf = (q) => { const c = pos.get(q); return [c[0], c[1], hwMap.get(q), r]; };
    const L = diaLayout(A0, Object.assign({}, o, { hw }));
    if (!pos.size || A0.K.some((q) => !pos.has(q))) for (const q of A0.K) if (!pos.has(q)) pos.set(q, L.pos.get(q));
    const W = Math.max(L.W, ...A0.K.map((q) => pos.get(q)[0] + hw(q) + 8)), H = L.H;
    // (drawn again in the same picture while a state is moved, so that the finger keeps it)
    const s = s0 || svg('svg', { class: 'it-svg it-auto', role: 'img', 'aria-label': T('t.state-diagram.0be9ca', 'State diagram', '状態遷移図') });
    while (s.firstChild) s.removeChild(s.firstChild);
    s._W = W; s._H = H; s._Hbase = H; s._r = r; s._pos = pos; s._redraw = onMove; s._hw = hw;
    s.append(svg('defs', {}, diaMarker(s, '', 'it-a-head'), diaMarker(s, 'on', 'it-a-head')));
    // the edges, joined by their symbols
    const edges = new Map();
    for (const p of A0.K) for (const [a, l] of A0.d.get(p)) for (const q of l) { const k = EDGE_KEY(p, q); if (!edges.has(k)) edges.set(k, { p, q, syms: [] }); edges.get(k).syms.push(a === '' ? 'ε' : a); }
    const lit = o.lit || new Set();
    // (the rules of a PDA or a Turing machine on one arrow: one a line when long)
    const labParts = (e) => { const l = e.syms.slice().sort(); return o.join && l.length > 1 && l.join(o.join).length > 14 ? l : [l.join(o.join || ', ')]; };
    const labText = (x, y, parts, cls, k) => {
      const t = svg('text', { x, y, class: cls, 'text-anchor': 'middle', 'data-e': k });
      if (parts.length === 1) t.textContent = parts[0];
      else parts.forEach((pt, i) => t.append(svg('tspan', { x, dy: i === 0 ? String(-(parts.length - 1) * 6.5) : '13' }, pt)));
      return t;
    };
    const cx0 = A0.K.reduce((t, q) => t + pos.get(q)[0], 0) / A0.K.length, cy0 = A0.K.reduce((t, q) => t + pos.get(q)[1], 0) / A0.K.length;
    const centres = A0.K.map(nodeOf), words = [], lines = [];
    let top = 0, bottom = H;
    const lanes = { up: 0, down: 0 };
    const g = svg('g');
    for (const [k, e] of edges) {
      const { p, q } = e, isOn = lit.has(k);
      const [x1, y1] = pos.get(p);
      const cls = 'it-a-e' + (isOn ? ' on' : ''), head = diaHead(s, isOn ? 'on' : '');
      if (p === q) {
        // a loop on the side away from the middle of the states (above in a row or in layers)
        let ax = x1 - cx0, ay = y1 - cy0;
        if (o.layout === 'layers' || A0.K.length <= 2 || Math.hypot(ax, ay) < 1) { ax = 0; ay = -1; }
        // (the side away from the middle first, then the others: the first side where the loop is off the other states and inside)
        const others = A0.K.filter((x) => x !== p).map(nodeOf);
        const loopAt = (ux, uy) => { const px = -uy, py = ux, ed = nodeEdge(hw(p), r, ux, uy), bx = x1 + ux * (ed - 3), by = y1 + uy * (ed - 3); return { bx, by, ux, uy, P: [[bx + px * 9, by + py * 9], [bx + px * 30 + ux * 40, by + py * 30 + uy * 40], [bx - px * 30 + ux * 40, by - py * 30 + uy * 40], [bx - px * 9, by - py * 9]] }; };
        const clear = (c) => { let worst = Infinity; for (let i = 0; i <= 16; i++) { const t = i / 16, m = 1 - t, x = m * m * m * c.P[0][0] + 3 * m * m * t * c.P[1][0] + 3 * m * t * t * c.P[2][0] + t * t * t * c.P[3][0], y = m * m * m * c.P[0][1] + 3 * m * m * t * c.P[1][1] + 3 * m * t * t * c.P[2][1] + t * t * t * c.P[3][1]; if (x < 2 || x > W - 2 || y < 2 || y > H - 2) return -1; for (const s2 of others) worst = Math.min(worst, nodeDist(x, y, s2)); } return worst; };
        const al0 = Math.hypot(ax, ay), dirs = [[ax / al0, ay / al0], [0, -1], [0, 1], [1, 0], [0.707, -0.707], [0.707, 0.707], [-1, 0], [-0.707, -0.707], [-0.707, 0.707]].filter(([ux]) => !(p === A0.q0 && ux < -0.5)); // (the start arrow comes from the left)
        let lp = null, lw = -Infinity;
        for (const [ux, uy] of dirs) { const c = loopAt(ux, uy), w = clear(c); if (w > lw) { lp = c; lw = w; } if (w > 4) break; }
        const { bx, by, ux, uy } = lp, P = lp.P;
        top = Math.min(top, ...P.map((x) => x[1] - 14)); bottom = Math.max(bottom, ...P.map((x) => x[1] + 14));
        const d = `M${P[0][0]},${P[0][1]} C${P[1][0]},${P[1][1]} ${P[2][0]},${P[2][1]} ${P[3][0]},${P[3][1]}`;
        g.append(svg('path', { d, class: cls, 'marker-end': head, 'data-e': k }));
        const lps = labParts(e), lwid = Math.max(...lps.map((x) => txtW(x, 12.5))) + 6, lh = lps.length * 13 + 2, px = -uy, py = ux;
        const ln = { pts: Array.from({ length: 13 }, (x, i) => { const t = i / 12, m = 1 - t; return [0, 1].map((j) => m * m * m * P[0][j] + 3 * m * m * t * P[1][j] + 3 * m * t * t * P[2][j] + t * t * t * P[3][j]); }), head: true };
        lines.push(ln);
        // (its words: at the end of the loop, or beside it)
        const end = 30 + Math.abs(ux) * lwid / 2 + Math.abs(uy) * lh / 2, sd = 20 + Math.abs(px) * lwid / 2 + Math.abs(py) * lh / 2;
        words.push({ w: lwid, h: lh, line: ln, lps, isOn, k, cands: [[bx + ux * end, by + uy * end], [bx + ux * end + px * lwid * 0.3, by + uy * end + py * lh * 0.3], [bx + ux * end - px * lwid * 0.3, by + uy * end - py * lh * 0.3], [bx + ux * 18 + px * sd, by + uy * 18 + py * sd], [bx + ux * 18 - px * sd, by + uy * 18 - py * sd]] });
        continue;
      }
      const others = A0.K.filter((x) => x !== p && x !== q).map(nodeOf);
      let R = diaRoute(pos, p, q, r, edges.has(EDGE_KEY(q, p)), others, W, H, o.layout === 'layers', sz);
      if (!R.clear && o.layout === 'layers') {
        // the lane on the nearer side (above or below all the states), each arrow its own lane
        const ys = centres.map((c) => c[1]), yT = Math.min(...ys) - r - 18, yB = Math.max(...ys) + r + 18;
        const [, py] = pos.get(p), [, qy] = pos.get(q);
        const up = (py - yT) + (qy - yT) <= (yB - py) + (yB - qy);
        R = diaLane(pos.get(p), pos.get(q), r, up ? yT - 12 * lanes.up++ : yB + 12 * lanes.down++, hw(p), hw(q));
      }
      top = Math.min(top, R.y0); bottom = Math.max(bottom, R.y1);
      const lp = labParts(e), ln = { pts: R.line, head: true };
      lines.push(ln);
      words.push({ w: Math.max(...lp.map((x) => txtW(x, 12.5))) + 6, h: lp.length * 13 + 2, line: ln, lps: lp, isOn, k });
      g.append(svg('path', { d: R.d, class: cls, 'marker-end': head, 'data-e': k }));
    }
    { const [ax, ay] = pos.get(A0.q0), h = hw(A0.q0); lines.push({ pts: [[ax - h - 26, ay], [ax - h - 2, ay]], head: true }); } // (the start arrow)
    diaWords(words, lines, centres, !!s0 && s._dragging);
    for (const w of words) { g.append(labText(w.x, w.y + 4, w.lps, 'it-a-t' + (w.isOn ? ' on' : ''), w.k)); top = Math.min(top, w.y - w.h / 2 - 4); bottom = Math.max(bottom, w.y + w.h / 2 + 4); }
    s.append(g);
    // the start arrow
    const [qx, qy] = pos.get(A0.q0), h0 = hw(A0.q0);
    s.append(svg('path', { d: `M${qx - h0 - 26},${qy} L${qx - h0 - 2},${qy}`, class: 'it-a-e it-a-start', 'marker-end': diaHead(s) }));
    for (const q of A0.K) {
      const [x, y] = pos.get(q), w = hw(q);
      const gq = svg('g', { class: 'it-a-q' + (on && on.has(q) ? ' on' : '') + (o.sel === q ? ' sel' : ''), 'data-q': q, tabindex: '0', 'aria-label': signLabel(q) });
      gq.append(nodeShape(x, y, w, r, 'it-a-c'));
      if (A0.F.has(q)) gq.append(nodeShape(x, y, w, r, 'it-a-c2', 4));
      // (a Moore machine: the output of the state under its name, A/0)
      if (A0.sub && A0.sub.has(q)) {
        gq.append(svg('text', { x, y: y - 1, class: 'it-a-n', 'text-anchor': 'middle' }, q));
        gq.append(svg('text', { x, y: y + 12, class: 'it-a-o', 'text-anchor': 'middle' }, '/' + A0.sub.get(q)));
      } else gq.append(svg('text', { x, y: y + 5, class: 'it-a-n', 'text-anchor': 'middle' }, q));
      gq.append(svg('title', {}, q));
      s.append(gq);
    }
    s._onTap = o.onTap || null;
    // the view: the box of all that is drawn (the labels too), fitted to the width of the screen
    const xl = Math.min(0, ...words.map((b) => b.x - b.w / 2 - 4), qx - h0 - 30), xr = Math.max(W, ...words.map((b) => b.x + b.w / 2 + 4));
    diaFit(s, [xl, Math.min(0, top), xr - xl, Math.max(H, bottom) - Math.min(0, top)], !!s0 && s._dragging);
    // moving a state with a finger; a tap without moving (or Enter) picks the state (o.onTap: its row of the table lit)
    if (!s0) {
      let drag = null, from = null, moved = false;
      const pt = (e) => { const m = s.getScreenCTM(); if (!m) return null; const p0 = s.createSVGPoint(); p0.x = e.clientX; p0.y = e.clientY; const q = p0.matrixTransform(m.inverse()); return [q.x, q.y]; };
      s.addEventListener('pointerdown', (e) => { const gq = e.target.closest && e.target.closest('.it-a-q'); if (!gq) return; drag = gq.dataset.q; from = [e.clientX, e.clientY]; moved = false; try { s.setPointerCapture(e.pointerId); } catch (x) { } e.preventDefault(); e.stopPropagation(); });
      s.addEventListener('pointermove', (e) => {
        if (!drag) return;
        if (!moved && Math.hypot(e.clientX - from[0], e.clientY - from[1]) < 6) return;
        moved = true; s._dragging = true;
        const xy = pt(e);
        if (!xy) return;
        const R0 = s._r, w = s._hw(drag);
        s._pos.set(drag, [Math.max(w + 2, Math.min(s._W - w - 2, xy[0])), Math.max(R0 + 40, Math.min(s._Hbase - R0 - 2, xy[1]))]); s._redraw();
      });
      s.addEventListener('pointerup', () => { const q = drag; drag = null; s._dragging = false; if (q !== null && !moved && s._onTap) s._onTap(q); });
      s.addEventListener('pointercancel', () => { drag = null; s._dragging = false; });
      s.addEventListener('keydown', (e) => { const gq = e.target.closest && e.target.closest('.it-a-q'); if (gq && (e.key === 'Enter' || e.key === ' ') && s._onTap) { e.preventDefault(); s._onTap(gq.dataset.q); } });
    }
    return s;
  }
  // the controls of a tape: ⏮ ◀ ▶ ⏭ and Play (one step every 0.5 s, the review of 12-06, 10); go(k) moves, at() the step now, end() the last
  function tapeControls(wrap, go, at, end) {
    let timer = null;
    const playB = A.tapButton({ class: 'chip it-play', type: 'button', 'aria-pressed': 'false' }, () => (timer ? stop() : play()));
    const label = () => { playB.textContent = timer ? '⏸ ' + T('t.pause.781961', 'Pause', '一時停止') : '▶ ' + T('t.play.5d12bd', 'Play', '再生'); playB.setAttribute('aria-pressed', String(!!timer)); };
    const stop = () => { if (timer) clearTimeout(timer); timer = null; label(); };
    const tick = () => { if (!wrap.isConnected || at() >= end()) { stop(); return; } go(at() + 1, true); timer = at() >= end() ? (stop(), null) : setTimeout(tick, 500); if (timer) label(); };
    const play = () => { if (at() >= end()) go(0); timer = setTimeout(tick, 500); label(); };
    label();
    const row = el('div', { class: 'it-signs' },
      A.tapButton({ class: 'chip', type: 'button', text: '⏮', 'aria-label': T('t.to-the-start.56fe1f', 'To the start', '最初へ') }, () => { stop(); go(0); }),
      A.tapButton({ class: 'chip', type: 'button', text: '◀', 'aria-label': T('t.one-step-back.ea48b3', 'One step back', '1 手戻る') }, () => { stop(); go(at() - 1); }),
      A.tapButton({ class: 'chip', type: 'button', text: '▶', 'aria-label': T('t.one-step.61321b', 'One step', '1 手進む') }, () => { stop(); go(at() + 1, true); }),
      A.tapButton({ class: 'chip', type: 'button', text: '⏭', 'aria-label': T('t.to-the-end.3032d2', 'To the end', '最後へ') }, () => { stop(); go(1e9); }), playB);
    return { row, stop, play };
  }
  // a dot along the arrows of a step (the play of the tape); then done()
  function diaDots(s, keys, done) {
    const paths = s ? Array.from(s.querySelectorAll('path.it-a-e')).filter((x) => keys.has(x.getAttribute('data-e'))) : [];
    let reduce = false;
    try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { }
    if (!paths.length || reduce) { if (done) done(); return; }
    const dots = paths.map(() => svg('circle', { r: 6, class: 'it-a-dot' }));
    dots.forEach((d) => s.append(d));
    const t0 = performance.now(), dur = 380;
    const tick = (now) => {
      const t = Math.min(1, (now - t0) / dur);
      paths.forEach((pa, i) => { try { const L = pa.getTotalLength(), P = pa.getPointAtLength(L * t); dots[i].setAttribute('cx', P.x); dots[i].setAttribute('cy', P.y); } catch (e) { } });
      if (t < 1 && s.isConnected) requestAnimationFrame(tick); else { dots.forEach((d) => d.remove()); if (done) done(); }
    };
    requestAnimationFrame(tick);
  }
  // the code: a DFA as a table (Python, JavaScript), as an enum and a switch (C, Java), a Verilog state machine; an NFA as sets (Python,
  // JavaScript). Words (login, ok) are compared as strings: an enum of the events too (C, Java)
  function autoCode(A0) {
    const nfa = autoNFA(A0), words = isWords(A0.S), sep = autoSep(A0);
    const acc = A0.K.filter((q) => A0.F.has(q));
    const eg = words ? '# accepts(' + sLit(A0.S.slice(0, 2)) + ')\n' : '';
    if (nfa) {
      const tbl = A0.K.map((q) => '    ' + sLit(q) + ': {' + Array.from(A0.d.get(q).entries()).map(([a, l]) => sLit(a) + ': ' + sLit(l)).join(', ') + '}').join(',\n');
      return [
        ['py', 'Python', '# NFA ("" is ε)\nDELTA = {\n' + tbl + '\n}\nSTART, ACCEPT = ' + sLit(A0.q0) + ', ' + sLit(acc) + '\n\ndef close(s):\n    s, todo = set(s), list(s)\n    while todo:\n        for r in DELTA[todo.pop()].get("", []):\n            if r not in s:\n                s.add(r); todo.append(r)\n    return s\n\n' + eg + 'def accepts(w):\n    cur = close([START])\n    for a in w:\n        cur = close([r for q in cur for r in DELTA[q].get(a, [])])\n    return any(q in ACCEPT for q in cur)'],
        ['js', 'JavaScript', '// NFA ("" is ε)\nconst DELTA = {\n' + tbl + '\n};\nconst START = ' + sLit(A0.q0) + ', ACCEPT = new Set(' + sLit(acc) + ');\nconst close = (s) => { const out = new Set(s), todo = [...s]; while (todo.length) for (const r of DELTA[todo.pop()][""] || []) if (!out.has(r)) { out.add(r); todo.push(r); } return out; };\n' + eg.replace('#', '//') + 'function accepts(w) {\n  let cur = close([START]);\n  for (const a of w) cur = close([...cur].flatMap((q) => DELTA[q][a] || []));\n  return [...cur].some((q) => ACCEPT.has(q));\n}']
      ];
    }
    const to = (q, a) => (A0.d.get(q).get(a) || [])[0];
    const has = (q) => A0.S.some((a) => to(q, a));
    const sid = codeIds(A0.K, 'S_'), I = (q) => sid[A0.K.indexOf(q)];
    const eid = codeIds(A0.S, 'EV_'), E = (a) => eid[A0.S.indexOf(a)];
    const pyT = A0.K.map((q) => '    ' + sLit(q) + ': {' + A0.S.filter((a) => to(q, a)).map((a) => sLit(a) + ': ' + sLit(to(q, a))).join(', ') + '}').join(',\n');
    const strC = words || !plainChars(A0.S), strJ = words || A0.S.some((a) => a.length !== 1);
    // C: a switch on the state, in it a switch on the character (or on the event of a word)
    const cIn = (q, ind) => has(q) ? ind + 'switch (' + (strC ? 'e' : '*w') + ') {\n' + A0.S.filter((a) => to(q, a)).map((a) => ind + 'case ' + (strC ? E(a) : chLit(a)) + ': s = ' + I(to(q, a)) + '; break;').join('\n') + '\n' + ind + 'default: s = DEAD;\n' + ind + '}\n' : ind + 's = DEAD;\n';
    const cCases = A0.K.map((q) => '    case ' + I(q) + ':\n' + cIn(q, '      ') + '      break;\n').join('');
    const cAcc = acc.length ? acc.map((q) => 's == ' + I(q)).join(' || ') : '0';
    const c = strC
      ? '#include <string.h>\nenum state { ' + sid.join(', ') + ', DEAD };\nenum event { ' + eid.join(', ') + ', EV_NONE };\nstatic enum event event_of(const char *x) {\n' + A0.S.map((a) => '  if (strcmp(x, ' + sLit(a) + ') == 0) return ' + E(a) + ';').join('\n') + '\n  return EV_NONE;\n}\n/* accepts(w, n): w the events, as strings */\nint accepts(const char *const w[], int n) {\n  enum state s = ' + I(A0.q0) + ';\n  for (int i = 0; i < n; i++) {\n    enum event e = event_of(w[i]);\n    switch (s) {\n' + cCases + '    default:\n      return 0;\n    }\n  }\n  return ' + cAcc + ';\n}'
      : 'enum state { ' + sid.join(', ') + ', DEAD };\nint accepts(const char *w) {\n  enum state s = ' + I(A0.q0) + ';\n  for (; *w; w++) {\n    switch (s) {\n' + cCases + '    default:\n      return 0;\n    }\n  }\n  return ' + cAcc + ';\n}';
    // Java: enums of the states (and the events), a switch on each
    const jIn = (q, ind) => has(q) ? ind + 'switch (' + (strJ ? 'e' : 'c') + ') {\n' + A0.S.filter((a) => to(q, a)).map((a) => ind + '  case ' + (strJ ? E(a) : chLit(a)) + ': s = State.' + I(to(q, a)) + '; break;').join('\n') + '\n' + ind + '  default: s = State.DEAD;\n' + ind + '}\n' : ind + 's = State.DEAD;\n';
    const jCases = A0.K.map((q) => '      case ' + I(q) + ':\n' + jIn(q, '        ') + '        break;\n').join('');
    const jAcc = acc.length ? acc.map((q) => 's == State.' + I(q)).join(' || ') : 'false';
    const java = 'enum State { ' + sid.join(', ') + ', DEAD }\n' + (strJ ? 'enum Event { ' + eid.join(', ') + ' }\nstatic Event event(String x) {\n  switch (x) {\n' + A0.S.map((a) => '    case ' + sLit(a) + ': return Event.' + E(a) + ';').join('\n') + '\n    default: return null;\n  }\n}\n// accepts(' + A0.S.slice(0, 2).map(sLit).join(', ') + ')\nstatic boolean accepts(String... w) {\n  State s = State.' + I(A0.q0) + ';\n  for (String x : w) {\n    Event e = event(x);\n    if (e == null) return false;\n' : 'static boolean accepts(String w) {\n  State s = State.' + I(A0.q0) + ';\n  for (char c : w.toCharArray()) {\n') + '    switch (s) {\n' + jCases + '      default:\n        return false;\n    }\n  }\n  return ' + jAcc + ';\n}';
    // ((2.2.1, CG-1) a symbol with no transition leads to one more state, dead, as in C and Java: the state stayed, and a word was accepted
    // that the automaton rejects)
    const missing = (q) => A0.S.some((a) => !to(q, a)), dead = A0.K.some(missing) ? A0.K.length : -1;
    const bits = Math.max(1, Math.ceil(Math.log2(A0.K.length + (dead < 0 ? 0 : 1))));
    const sb = Math.max(1, Math.ceil(Math.log2(A0.S.length)));
    const vcase = A0.K.map((q, i) => '      ' + bits + "'d" + i + ': case (in)\n' + A0.S.map((a, j) => to(q, a) ? '        ' + sb + "'d" + j + ': state <= ' + bits + "'d" + A0.K.indexOf(to(q, a)) + ';  // ' + q + ' -' + a + '-> ' + to(q, a) : '').filter(Boolean).join('\n') + (has(q) ? '\n' : '') + '        default: state <= ' + (missing(q) ? bits + "'d" + dead : 'state') + ';\n      endcase').join('\n');
    return [
      ['py', 'Python', 'DELTA = {\n' + pyT + '\n}\nSTART, ACCEPT = ' + sLit(A0.q0) + ', ' + sLit(acc) + '\n\n' + eg + 'def accepts(w):\n    q = START\n    for a in w:\n        q = DELTA[q].get(a)\n        if q is None:\n            return False\n    return q in ACCEPT'],
      ['js', 'JavaScript', 'const DELTA = {\n' + pyT + '\n};\nconst START = ' + sLit(A0.q0) + ', ACCEPT = new Set(' + sLit(acc) + ');\n' + eg.replace('#', '//') + 'function accepts(w) {\n  let q = START;\n  for (const a of w) { q = DELTA[q][a]; if (q === undefined) return false; }\n  return ACCEPT.has(q);\n}'],
      ['c', 'C', c],
      ['java', 'Java', java],
      ['v', 'Verilog', '// the states: ' + A0.K.map((q, i) => i + ' = ' + q).join(', ') + (dead < 0 ? '' : ', ' + dead + ' = dead') + '; the input: ' + A0.S.map((a, j) => j + ' = ' + a).join(', ') + '\nmodule fsm(input clk, input rst, input [' + (sb - 1) + ':0] in, output acc);\n  reg [' + (bits - 1) + ':0] state;\n  always @(posedge clk) begin\n    if (rst) state <= ' + bits + "'d" + A0.K.indexOf(A0.q0) + ';\n    else case (state)\n' + vcase + '\n      default: state <= state;\n    endcase\n  end\n  assign acc = ' + (acc.length ? acc.map((q) => '(state == ' + bits + "'d" + A0.K.indexOf(q) + ')').join(' | ') : "1'b0") + ';\nendmodule']
    ];
  }
  window.QIT._.auto = { autoParse, autoRun, autoWords, autoNFA, epsClose, autoDef, autoCode, autoInputs, specCheck, coverTests };
  // the panel of an automaton, shared by the tools of items 4 and 5: the text, the definition, the diagram, the tape
  function autoView(p, A0, o) {
    o = o || {};
    const wrap = el('div', { class: 'it-autoview' });
    const def = autoDef(A0);
    const pos = p.autoPos || (p.autoPos = new Map());
    let on = null, pic = null, lit = new Set(), sel = null, lightRow = () => {};
    const dia = el('div', { class: 'it-dia' });
    const big = A0.K.length > DIA_MAXQ;
    // (the review of 12-06, 11:50) a state of the diagram and its row of the transition table lit together
    const pickQ = (q, fromDia) => { sel = sel === q ? null : q; draw(); const i = A0.K.indexOf(sel); if (fromDia && sel !== null) tFold.open = true; lightRow(i < 0 ? null : i, fromDia); };
    const draw = () => { if (big) return; pic = autoDiagram(A0, pos, on, draw, pic, { layout: o.layout, lit, sel, onTap: (q) => pickQ(q, true) }); if (!pic.parentNode) dia.append(pic); };
    if (big) dia.append(el('div', { class: 'it-note', text: TF('t.the-diagram-is-drawn-for-up.d883f9', 'The diagram is drawn for up to {0} states; the table has them all.', '状態遷移図は状態 {0} 個までです。表にはすべてあります。', DIA_MAXQ) }));
    // (the empty cells of the table in red: the check of the specification)
    const dRows = def.rows.map((r) => r.map((c, i) => (i > 0 && c === '−' ? { text: '−', class: 'it-miss', title: T('t.no-transition.caf41e', 'No transition', '遷移なし') } : c)));
    const tw = table(def.head, dRows), tFold = fold(T('t.transition-table.5bd20a', 'Transition table δ', '状態遷移表 δ'), false, tw);
    lightRow = rowPick(tw, (i) => pickQ(A0.K[i], false));
    draw();
    wrap.append(el('div', { class: 'it-note it-kind', text: autoNFA(A0) ? T('t.an-nfa-some-state-has-more.7a9f01', 'An NFA (some state has more than one next state, or ε)', 'NFA（次の状態が 2 つ以上ある、または ε がある状態があります）') : autoComplete(A0) ? T('t.a-dfa-one-next-state-for.1d7ee6', 'A DFA (one next state for each state and symbol)', 'DFA（どの状態と記号にも次の状態が 1 つ）') : T('t.a-dfa-without-some.ccd9db', 'A DFA without some transitions (a missing one rejects)', '遷移が足りない DFA（ない遷移では受理しません）') }),
      def.line.length > 160 ? fold(TF('t.the-definition-states.567f63', 'The definition: {0} states', '定義（状態 {0} 個）', A0.K.length), false, el('div', { class: 'it-def', text: def.line })) : el('div', { class: 'it-def', text: def.line }), dia, el('div', { class: 'it-note', text: T('t.the-start-state-an-accepting.a4da73', '→: the start state, ◎: an accepting state. A state can be moved with a finger.', '→ が初期状態、◎ が受理状態。状態の円は指で動かせます。') + ' ' + T('t.a-tap-on-a-state-lights-its.bb1782', 'A tap on a state lights its row of the table (and a row its state).', '状態をタップすると表の行が、表の行をタップすると状態が光ります。') }),
      A0.cond ? el('div', { class: 'it-note it-cond', text: T('t.b-and-b-are-that-hold-only.aa1705', '^, $, \\b and \\B are ε that hold only somewhere: ^ before the first character, $ when the end is checked for accepting, \\b where the characters on its two sides are of different kinds (a word character \\w or not; the start and the end count as not), \\B where they are of the same kind.', '^ $ \\b \\B は、通れる所が決まった ε です。^ は最初の文字の前だけ、$ は受理を調べるとき（文字列の終わり）だけ、\\b は前後の文字の種類（単語の文字 \\w かどうか。最初と最後は \\w でない側）が違う所だけ、\\B は同じ所だけ通れます。') }) : '',
      tFold);
    // the tape: one symbol a step
    const [rw, inW] = field(isWords(A0.S) ? T('t.input-events-between-spaces.1a7d85', 'Input (events between spaces)', '入力（イベントを空白で区切る）') : T('t.input-string.219441', 'Input string', '入力の文字列'), o.word !== undefined ? o.word : '', { ph: A0.S.slice(0, 3).join(autoSep(A0)), keys: 'word' });
    const tape = el('div', { class: 'it-tape' });
    const res = el('div', { class: 'it-ans', 'aria-live': 'polite' });
    const log = el('div', { class: 'it-log' });
    let k = 0, run = null, n = 0;
    const setT = (st) => { const a = Array.from(st); return a.length === 1 && !autoNFA(A0) ? a[0] : a.length ? '{' + a.join(', ') + '}' : '∅'; };
    const show = (anim) => {
      const w = autoInputs(A0, inW.value);
      // (an automaton of a regular expression reads characters as their classes: the tape shows the characters)
      const shown = A0.read ? Array.from(inW.value) : w;
      run = autoRun(A0, w);
      n = run.sets.length - 1;
      k = Math.max(0, Math.min(k, run.sets.length - 1));
      // the arrows of the step into k (and the ε arrows inside the set reached)
      lit = new Set();
      if (k > 0) {
        for (const p of run.sets[k - 1]) for (const q of A0.d.get(p).get(w[k - 1]) || []) lit.add(EDGE_KEY(p, q));
        for (const p of run.sets[k]) for (const a of A0.cond ? [''].concat(COND) : ['']) for (const q of A0.d.get(p).get(a) || []) if (run.sets[k].has(q)) lit.add(EDGE_KEY(p, q));
      }
      // the log: one row a step made (it grows while the tape plays)
      // ((2.6.0, SCREENS 24) the row of this step in sight: of ten steps the first seven were seen)
      const logEnd = () => { log.scrollTop = log.scrollHeight; log.classList.toggle('cut-t', log.scrollTop > 2); };
      log.textContent = '';
      if (k > 0) log.append(table([TC('trace', 't.step.dc416e', 'Step', '手'), T('t.state.a72502', 'State', '状態'), isWords(A0.S) ? T('t.event.ad8919', 'Event', 'イベント') : T('t.symbol.3f84ef', 'Symbol', '記号'), T('t.next-state.c6adee', 'Next state', '次の状態')],
        Array.from({ length: Math.min(k, 200) }, (x, i) => ({ cls: i === k - 1 ? 'on' : '', cells: [String(i + 1), setT(run.sets[i]), shown[i] === w[i] ? w[i] : shown[i] + ' (' + w[i] + ')', setT(run.sets[i + 1])] })), { cls: 'it-logt' }));
      if (log.isConnected) logEnd(); else requestAnimationFrame(logEnd);
      tape.textContent = '';
      tape.append(...shown.map((a, i) => el('span', { class: 'it-cell' + (i === k ? ' head' : '') + (i < k ? ' read' : ''), text: a === ' ' ? '␣' : a, title: a !== w[i] ? w[i] : null })), el('span', { class: 'it-cell end' + (k === w.length ? ' head' : ''), text: '⊔' }));
      on = run.sets[k] || new Set();
      draw();
      if (anim && lit.size) diaDots(pic, lit);
      const cur = Array.from(on);
      res.textContent = '';
      const step = TF('t.step-of-state.7b14c3', 'Step {0} of {1}: state {2}', '{1} 手中 {0} 手目：状態 {2}', k, w.length, cur.length ? (cur.length > 1 || autoNFA(A0) ? '{' + cur.join(', ') + '}' : cur[0]) : '∅');
      res.append(el('div', { text: step }), el('div', { class: 'it-ans-v', text: run.stuck && k >= run.sets.length - 1 ? TF('t.is-not-in-rejected.a3d893', '“{0}” is not in Σ: rejected', '「{0}」は Σ にないので受理しません', run.bad) : k < w.length ? '…' : run.ok ? T('t.accepted.61a057', 'Accepted', '受理する') : T('t.rejected.27eeb7', 'Rejected', '受理しない') }));
    };
    const tc = tapeControls(wrap, (j, anim) => { k = j; show(anim); }, () => k, () => n);
    const ctl = tc.row;
    inW.addEventListener('input', () => { tc.stop(); k = 1e9; show(); if (o.onWord) o.onWord(inW.value); });
    k = 1e9;
    show();
    // (from outside: a string put on the tape, and played)
    wrap._setWord = (t, play) => { tc.stop(); inW.value = t; k = play ? 0 : 1e9; show(); if (o.onWord) o.onWord(t); if (play) tc.play(); };
    const words = autoWords(A0, 10, 60);
    const nfa = autoNFA(A0);
    const sc = specCheck(A0.K, A0.S, (q, a) => A0.d.get(q).get(a) || [], A0.q0, A0.F, true);
    const cover = nfa ? null : coverTests(A0.K, A0.S, (q, a) => (A0.d.get(q).get(a) || [])[0], A0.q0);
    wrap.append(block(T('t.run-on-a-string-the-tape.4ac047', 'Run on a string (the tape)', '文字列で動かす（テープ）'), rw, tape, ctl, res, log),
      o.noCheck ? '' : specBlock(sc, A0.q0, cover, autoSep(A0)),
      fold(TF('t.strings-accepted-up-to.339114', 'Strings accepted, up to length {0}', '受理する文字列（長さ {0} まで）', 10), false, el('div', { class: 'it-words', text: words.length ? words.map((x) => (x === '' ? 'ε' : x)).join(', ') + (words.length >= 60 ? ', …' : '') : T('t.none.71f8e7', 'none', 'なし') })),
      A0.cond ? '' : fold(T('t.as-code-python-javascript-c.3bf4fe', 'As code (Python, JavaScript, C, Java, Verilog)', 'コードで書く（Python・JavaScript・C・Java・Verilog）'), false, codeBlock(autoCode(A0))));
    return wrap;
  }
  // (the examples: their notes in the language of the page, the review of 12-06, 9)
  const AUTO_EX = () => ({
    three: '# ' + T('t.the-number-of-1s-is-a.0aa6ed', 'the number of 1s is a multiple of 3', '1 の数が 3 の倍数') + '\nstart a\naccept a\na 0 a\na 1 b\nb 0 b\nb 1 c\nc 0 c\nc 1 a',
    nfa: '# ' + T('t.ends-with-ab-an-nfa.f069a9', 'ends with “ab” (an NFA)', '「ab」で終わる（NFA）') + '\nstart s\naccept u\ns a s\ns b s\ns a t\nt b u',
    eps: '# ' + T('t.a-then-b.b2c159', 'a* then b* (ε)', 'a* のあとに b*（ε）') + '\nstart p\naccept q\np a p\np ε q\nq b q',
    // (the review of 12-06: the events as words; QCalc's own examples)
    vend: '# ' + T('t.a-drink-for-150-yen-coins-of.3aebb3', 'a drink for 150 yen: coins of 50 and 100, then push (no change given)', '150 円の飲み物：50 円玉と 100 円玉、そのあと push（おつりは出ない）') + '\nstart y0\naccept sold\ny0 coin50 y50\ny0 coin100 y100\ny50 coin50 y100\ny50 coin100 y150\ny100 coin50 y150\ny150 push sold\ny50 cancel y0\ny100 cancel y0\ny150 cancel y0',
    login: '# ' + T('t.a-login-screen-locked-after.910bd8', 'a login screen: locked after two failures', 'ログイン画面：2 回失敗するとロック') + '\nstart idle\naccept home\nidle login try1\ntry1 ok home\ntry1 fail again\ntry1 timeout idle\nagain login try2\ntry2 ok home\ntry2 fail locked\ntry2 timeout idle\nhome logout idle'
  });
  tools.automata = function (arg) {
    const p = toolPanel('automata', T('t.finite-automata-dfa-nfa.7343ea', 'Finite automata (DFA, NFA)', '有限オートマトン（DFA・NFA）'), (p) => {
      const sv = kept('automata') || {};
      const [rT, inT] = field(T('t.transitions-one-a-line.00dfdf', 'Transitions (one per line)', '遷移（1 行に 1 つ）'), sv.text !== undefined ? sv.text : AUTO_EX().three, { multi: true, rows: 6, keys: 'states' });
      const msg = msgEl();
      const out = el('div', { class: 'it-out' });
      const hint = el('div', { class: 'form-hint', text: T('t.a-transition-q0-0-q1-q0-0-q1.00f77a', 'A transition: “q0 0 q1”, “q0 -0-> q1”, “(q0, 0) → q1” or “δ(q0, 0) = q1”; “q0 a,b q1” is a or b; several next states or ε make an NFA (“q0 ε q1”). “start q0” and “accept q2 q3”, or the marks →q0 (the start) and *q2 or q2* (accepting); without a start, the first state. A table: the symbols on the first line (“state a b”), then a row a state, the cells its next states ({q1, q2} for several, − for none). A symbol is a character or a word (login, ok, timeout: an event; then the input is typed with spaces between). Up to 200 states and 64 symbols.',
        '遷移は「q0 0 q1」「q0 -0-> q1」「(q0, 0) → q1」「δ(q0, 0) = q1」のどれでも。「q0 a,b q1」は a か b。次の状態が 2 つ以上や ε（「q0 ε q1」）があると NFA です。「start q0」と「accept q2 q3」、または印 →q0（初期）と *q2・q2*（受理）。初期状態がなければ最初の状態。表なら 1 行目に記号（「state a b」）、2 行目から 1 行に 1 つの状態、マスに次の状態（2 つ以上は {q1, q2}、なしは −）。記号は 1 文字か語（login、ok、timeout などのイベント。そのときは入力を空白で区切ります）。状態は 200 個、記号は 64 種類まで。') });
      let word = typeof sv.word === 'string' ? sv.word : '1011'; // ((2.2.1, fix/random-walk-221, RW-19) the empty word is one too, not the first example again
      const run = A.answersOf([out], () => {
        keep('automata', { text: inT.value, word });
        msg.textContent = ''; out.textContent = '';
        let A0;
        try { A0 = autoParse(inT.value); } catch (e) { msg.textContent = errText(e); return; }
        out.append(autoView(p, A0, { word, onWord: (w) => { word = w; keep('automata', { text: inT.value, word }); } }));
        const res = () => { const r = autoRun(A0, word); return r.ok ? T('t.accepted.61a057', 'Accepted', '受理する') : T('t.rejected.27eeb7', 'Rejected', '受理しない'); };
        const def = autoDef(A0);
        out.append(answerBar({ tool: 'automata', input: () => oneLine(inT.value.replace(/#.*$/gm, '')) + '  ⟵ ' + (word || 'ε'), text: () => (word || 'ε') + ': ' + res(), answer: () => (word || 'ε') + ': ' + res(), state: () => ({ text: inT.value, word }), title: T('t.finite-automaton.87c731', 'Finite automaton', '有限オートマトン'),
          table: () => ({ head: def.head, rows: def.rows, title: T('t.transition-table.5bd20a', 'Transition table δ', '状態遷移表 δ'), name: 'automaton' }) }));
      }, 250);
      inT.addEventListener('input', () => { p.autoPos = new Map(); run(); });
      p.body.append(el('div', { class: 'it-tool' }, exampleRow([
        [T('t.1s-a-multiple-of-3.b7f68a', '1s a multiple of 3', '1 の数が 3 の倍数'), { t: AUTO_EX().three, w: '1011' }], [T('t.ends-with-ab-nfa.d77112', 'ends with ab (NFA)', 'ab で終わる（NFA）'), { t: AUTO_EX().nfa, w: 'abab' }], ['a*b* (ε)', { t: AUTO_EX().eps, w: 'aab' }],
        [T('t.vending-machine.ea0acc', 'Vending machine', '自動販売機'), { t: AUTO_EX().vend, w: 'coin50 coin100 push' }], [T('t.login-screen.b379cd', 'Login screen', 'ログイン画面'), { t: AUTO_EX().login, w: 'login fail login ok logout' }]
      ], (v) => { inT.value = v.t; word = v.w; p.autoPos = new Map(); run(); }), rT, msg, out, hint));
      p.run = run;
      p.setState = (st) => { if (st.text !== undefined) inT.value = st.text; if (st.word !== undefined) word = st.word; p.autoPos = new Map(); run(); };
    });
    if (arg && arg.state && p.setState) p.setState(arg.state); else p.run();
    return p;
  };
  // ================================================================ 5. regular expressions: test, read and convert (NFA, DFA, smallest DFA, back)
  // (the review of 12-06, 1) The writing of programs as well as the exam's: [ ] with ranges and ^, \d \w \s and their capitals, ., {n} {n,}
  // {n,m}, \ before a sign (\t \n \xHH \uHHHH too), ( ) (?: ) (?<name> ), lazy *? +? ?? {n,m}?, ^ and $ at the ends; the exam's | * + ? ( ) ε ∅
  // stay. The characters are JavaScript's (\s its spaces, . all but the ends of lines). What is not supported is said, never read otherwise.
  // The tree: { t: 'set', s: ranges, kind } { t: 'eps' } { t: 'empty' } { t: 'cat', a, b } { t: 'or', a, b } { t: 'star', a, lazy }
  // { t: 'rep', a, min, max, lazy } { t: 'grp', a, cap } (cap: the number of a group that is kept, 0 for (?: )); p0, p1: where it is written.
  const RX_MAX = 1000, RX_REP = 1000, RX_NFA = 5000, RX_DFA = 2000, RX_CLS = 64, RX_LINES = 200, RX_LINE = 2000, RX_BACK = 40;
  const MAXCP = 0x10FFFF;
  // a set of characters: sorted ranges [lo, hi] of code points
  function csNorm(rs) { const a = rs.map((r) => [r[0], r[1]]).sort((x, y) => x[0] - y[0]); const out = []; for (const r of a) { const l = out[out.length - 1]; if (l && r[0] <= l[1] + 1) l[1] = Math.max(l[1], r[1]); else out.push(r); } return out; }
  const csAnd = (a, b) => csNot(csNorm(csNot(a).concat(csNot(b))));
  function csNot(rs) { const out = []; let lo = 0; for (const [a, b] of csNorm(rs)) { if (a > lo) out.push([lo, a - 1]); lo = b + 1; } if (lo <= MAXCP) out.push([lo, MAXCP]); return out; }
  function csHas(rs, c) { let lo = 0, hi = rs.length - 1; while (lo <= hi) { const m = (lo + hi) >> 1; if (c < rs[m][0]) hi = m - 1; else if (c > rs[m][1]) lo = m + 1; else return true; } return false; }
  const csEq = (a, b) => JSON.stringify(csNorm(a)) === JSON.stringify(csNorm(b));
  const CS = {
    d: [[48, 57]], w: [[48, 57], [65, 90], [95, 95], [97, 122]],
    s: [[9, 13], [32, 32], [160, 160], [5760, 5760], [8192, 8202], [8232, 8233], [8239, 8239], [8287, 8287], [12288, 12288], [65279, 65279]],
    dot: csNot([[10, 10], [13, 13], [8232, 8233]]), all: [[0, MAXCP]]
  };
  const SHORT = [['\\d', CS.d], ['\\D', csNot(CS.d)], ['\\w', CS.w], ['\\W', csNot(CS.w)], ['\\s', CS.s], ['\\S', csNot(CS.s)], ['.', CS.dot]];
  // ((2.0.0, the review of 12-07 16:10, 25) every writing of programs. What JavaScript has means what it means there (with u); what it has
  // not, what Python, Java and PCRE make of it. (?i) folds the cases as JavaScript's "iu" does: the pairs of toLowerCase and toUpperCase
  // (and the characters with the same capitals), each pair checked by the RegExp of the page, made once. \p{…}: the characters the RegExp of
  // the page finds for the name (all of Unicode scanned once a name). [[:alpha:]]: PCRE's classes (ASCII).
  let FOLD = null, FOLD_OF = null;
  function foldClasses() {
    if (FOLD) return FOLD;
    const par = new Map();
    const root = (x) => { while (par.has(x)) x = par.get(x); return x; };
    const join = (a, b) => { const x = root(a), y = root(b); if (x !== y) par.set(Math.max(x, y), Math.min(x, y)); };
    const cand = [], caps = new Map();
    for (let c = 0; c <= 0x1FFFF; c++) {
      if (c === 0xD800) { c = 0xDFFF; continue; }
      const ch = String.fromCodePoint(c), lo = ch.toLowerCase(), hi = ch.toUpperCase();
      if (lo === ch && hi === ch) continue;
      for (const t of [lo, hi]) if (t !== ch) { const a = Array.from(t); if (a.length === 1) cand.push([c, a[0].codePointAt(0)]); }
      if (hi !== ch && Array.from(hi).length > 1) { if (!caps.has(hi)) caps.set(hi, []); caps.get(hi).push(c); }
    }
    for (const l of caps.values()) for (let k = 1; k < l.length; k++) cand.push([l[0], l[k]]);
    const u = (c) => '\\u{' + c.toString(16) + '}';
    for (const [a, b] of cand) { try { if (new RegExp('^' + u(a) + '$', 'iu').test(String.fromCodePoint(b))) join(a, b); } catch (e) { /* (not this pair) */ } }
    const g = new Map();
    for (const [a, b] of cand) for (const c of [a, b]) { const r = root(c); if (!g.has(r)) g.set(r, new Set()); g.get(r).add(c); }
    FOLD = Array.from(g.values()).filter((x) => x.size > 1).map((x) => Array.from(x).sort((p, q) => p - q));
    FOLD_OF = new Map();
    for (const cl of FOLD) for (const c of cl) FOLD_OF.set(c, cl);
    return FOLD;
  }
  // a set and the characters of the same case class (a few characters looked up one by one; a large set by the classes)
  function csFold(rs) {
    foldClasses();
    const out = rs.map((r) => [r[0], r[1]]);
    let n = 0;
    for (const [a, b] of rs) n += b - a + 1;
    if (n <= 256) { for (const [a, b] of rs) for (let c = a; c <= b; c++) { const cl = FOLD_OF.get(c); if (cl) for (const x of cl) out.push([x, x]); } }
    else for (const cl of FOLD) if (cl.some((c) => csHas(rs, c))) for (const x of cl) out.push([x, x]);
    return csNorm(out);
  }
  let ALLCP = null;
  const PROPS = new Map();
  function propScan(js) {
    if (!ALLCP) {
      const parts = [];
      let buf = [];
      for (let c = 0; c <= MAXCP; c++) { if (c === 0xD800) c = 0xE000; buf.push(c); if (buf.length === 8192) { parts.push(String.fromCodePoint(...buf)); buf = []; } }
      if (buf.length) parts.push(String.fromCodePoint(...buf));
      ALLCP = parts.join('');
    }
    // (an index of the string to its code point: the BMP but the surrogates one unit each, then two units each)
    const B = 0xF800, cpAt = (k) => (k < 0xD800 ? k : k < B ? k + 0x800 : 0x10000 + ((k - B) >> 1));
    const re = new RegExp('\\p{' + js + '}+', 'gu'), out = [];
    let m;
    while ((m = re.exec(ALLCP))) out.push([cpAt(m.index), cpAt(m.index + m[0].length - 1)]);
    return csNorm(out);
  }
  // a name of \p{…}: JavaScript's (L, Lu, Script=Greek, Alphabetic …), or a script alone (Greek, as PCRE and Java), Is… (Java), L& (PCRE)
  function propSet(name, at) {
    let neg = false;
    if (name[0] === '^') { neg = true; name = name.slice(1); }
    const tries = name === 'L&' ? ['LC'] : [name, 'Script=' + name].concat(/^Is./.test(name) ? [name.slice(2), 'Script=' + name.slice(2)] : []);
    let js = null;
    for (const t of tries) { try { new RegExp('\\p{' + t + '}', 'u'); js = t; break; } catch (e) { /* (not this name) */ } }
    if (!js) {
      if (/^In[A-Z]/.test(name)) throw SetErr('t.the-blocks-of-unicode-in-are.7b7856', '{0}: the blocks of Unicode (In…) are not supported; write a script, such as \\p{Script=Greek}', '{0}：Unicode のブロック（In…）は使えません。\\p{Script=Greek} のように用字で書いてください', at);
      throw SetErr('t.no-such-class-of-unicode.463713', 'No such class of Unicode: {0}', 'その名前の Unicode の分類はありません：{0}', at);
    }
    if (!PROPS.has(js)) PROPS.set(js, propScan(js));
    return { set: PROPS.get(js), js, neg };
  }
  const POSIX = { alpha: [[65, 90], [97, 122]], digit: [[48, 57]], alnum: [[48, 57], [65, 90], [97, 122]], upper: [[65, 90]], lower: [[97, 122]], space: [[9, 13], [32, 32]], blank: [[9, 9], [32, 32]],
    punct: [[33, 47], [58, 64], [91, 96], [123, 126]], print: [[32, 126]], graph: [[33, 126]], cntrl: [[0, 31], [127, 127]], xdigit: [[48, 57], [65, 70], [97, 102]], word: [[48, 57], [65, 90], [95, 95], [97, 122]], ascii: [[0, 127]] };
  const HSPACE = [[9, 9], [32, 32], [160, 160], [5760, 5760], [6158, 6158], [8192, 8202], [8239, 8239], [8287, 8287], [12288, 12288]];
  const NEWLINES = [[10, 13], [133, 133], [8232, 8233]];
  const isLT = (c) => c === 10 || c === 13 || c === 0x2028 || c === 0x2029;
  // \Q…\E (PCRE, Java): the characters between written as characters (escaped), before the rest is read; a \E alone is nothing (PCRE)
  function rxUnquote(t) {
    const a = Array.from(t);
    let out = '', inCls = false;
    for (let k = 0; k < a.length; k++) {
      const c = a[k];
      if (c === '\\' && a[k + 1] === 'Q') {
        k += 2;
        while (k < a.length && !(a[k] === '\\' && a[k + 1] === 'E')) { out += chText(a[k].codePointAt(0), inCls); k++; }
        k++;
        continue;
      }
      if (c === '\\' && a[k + 1] === 'E') { k++; continue; }
      if (c === '\\') { out += c + (a[k + 1] !== undefined ? a[k + 1] : ''); k++; continue; }
      if (!inCls && c === '[') { inCls = true; out += c; if (a[k + 1] === '^') { out += '^'; k++; } continue; }
      if (inCls && c === '[' && a[k + 1] === ':') { const j = a.indexOf(']', k + 2); if (j > 0 && a[j - 1] === ':') { out += a.slice(k, j + 1).join(''); k = j; continue; } }
      if (inCls && c === ']') inCls = false;
      out += c;
    }
    return out;
  }
  // ((2.6.0) an expression written over lines, (?x): outside [ ] the spaces and what is after a # mean nothing (Python, PCRE, Java, Perl); the same
  // without them. (?a) of Python (\w and \d of ASCII) and (?J) of PCRE (one name twice) too: it is so here. Nothing to take out: the text as it is)
  function rxUnspace(src) {
    if (!/\(\?\^?[a-zA-Z-]*[xaJ]/.test(src)) return src; // regex-ok: (?x) somewhere
    const s = Array.from(src), stack = []; let out = '', x = false, gap = false, was = false;
    // (\1 2 is not \12: (?:) between them)
    const put = (t) => { if (gap && /\\\d+$/.test(out) && /^\d/.test(t)) out += '(?:)'; gap = false; out += t; };
    for (let i = 0; i < s.length;) {
      const c = s[i], rest = () => s.slice(i, i + 24).join('');
      if (c === '\\') {
        if (s[i + 1] === 'Q') { let j = i + 2; while (j < s.length && !(s[j] === '\\' && s[j + 1] === 'E')) j++; put(s.slice(i, j + 2).join('')); i = j + 2; continue; }
        put(x && /[\s#]/.test(s[i + 1] || '') ? s[i + 1] : c + (s[i + 1] || '')); i += 2; continue;
      }
      if (c === '[') { let j = i + 1, d = 1; if (s[j] === '^') j++; for (; j < s.length && d; j++) { if (s[j] === '\\') j++; else if (s[j] === '[' && s[j + 1] === ':') { while (j < s.length && !(s[j] === ':' && s[j + 1] === ']')) j++; if (s[j + 1] === ']') j++; } else if (s[j] === '[') d++; else if (s[j] === ']') d--; } put(s.slice(i, j).join('')); i = j; continue; }
      if (c === '(') {
        const n = /^\(\?#/.test(rest()) ? s.indexOf(')', i) : -1; if (n > 0) { put(s.slice(i, n + 1).join('')); i = n + 1; continue; }
        const m = /^\(\?(\^?)([a-zA-Z]*)(?:-([a-zA-Z]*))?([:)])/.exec(rest()); // regex-ok: the letters of (?ix-s: )
        if (m && /[xaJ]/.test(m[2] + (m[3] || ''))) {
          const nx = (x || m[2].includes('x')) && !(m[3] || '').includes('x'), on = m[2].replace(/[xaJ]/g, ''), off = (m[3] || '').replace(/[xaJ]/g, ''), f = m[1] + on + (off ? '-' + off : ''); was = true;
          if (m[4] === ':') { stack.push(x); put('(?' + f + ':'); } else if (f) put('(?' + f + ')');
          x = nx; i += m[0].length; continue;
        }
        if (!(m && m[4] === ')')) stack.push(x);
        else { put(m[0]); i += m[0].length; continue; }
      } else if (c === ')') { if (stack.length) x = stack.pop(); }
      else if (x && c === '#') { while (i < s.length && s[i] !== '\n') i++; gap = true; continue; } else if (x && /\s/.test(c)) { gap = true; i++; continue; }
      put(c); i++;
    }
    return was ? out : src;
  }
  function rxParse(src0) {
    let src = rxUnspace(String(src0)).replace(/^[\r\n]+|[\r\n]+$/g, ''); // (a space is a character: only the ends of lines are left out)
    if (/\\[QE]/.test(src)) src = rxUnquote(src);
    const s = Array.from(src);
    if (!s.length) throw SetErr('t.type-a-regular-expression.612b3b', 'Type a regular expression', '正規表現を入れてください');
    if (s.length > RX_MAX) throw SetErr('t.up-to-characters.8d9770', 'Up to {0} characters', '{0} 文字までです', RX_MAX);
    const nope = (what) => SetErr('t.is-not-supported.beb563', '{0} is not supported', '{0} は使えません', what);
    const path = [], at = [], dup = new Set(), sameName = (nm) => SetErr('t.two-groups-are-named.6e2570', 'Two groups are named {0}', '名前 {0} のかっこが 2 つあります', nm); let alts = 0; // cache-ok: of the expression that is being read (path: the form of each | we are in; at: that of each named group; dup: the names twice)
    const odd = (what) => SetErr('t.not-understood-here.1985e9', 'Not understood here: {0}', 'ここでは読めません：{0}', what);
    // ((2.0.0, the review of 12-07 16:02, 18) ^ and $ are read where they are, as JavaScript reads them: a ^ or $ of one branch of | is for
    // that branch only ("^(?:ab|a)a|c": c is found anywhere). Those of every branch (and of an expression without |) are the anchors of
    // the whole (anchS, anchE), as before; others stay in the tree (bol, eol), matched as JavaScript does, drawn as ε that holds only there.
    // (25) The flags (?i) (?s) (?m) to the end of their group, (?i: ) inside; why: what only the RegExp of the page matches (a look-ahead or
    // look-behind, a back reference, an atomic group or a possessive count)
    // ((2.6.0, D-265) also read, in the meaning of PCRE: a form inside itself (?R) (?1) (?&name) \g<1>; a condition (?(1)…|…) (?(?=…)…|…);
    // (?(DEFINE)…); branches with the same numbers (?|…|…); \K \X \N \G; (*SKIP) (*FAIL) (*ACCEPT) (*PRUNE) (*COMMIT). own: what only the
    // matcher of it-rxbt.js matches)
    let i = 0, groups = 0, F = { i: false, s: false, m: false }, anyCs = false;
    const end = s.length, names = [], refs = [], why = new Set();
    const txt = (a, b) => s.slice(a, b).join('');
    const peek = () => (i < end ? s[i] : undefined);
    const leaf = () => { if (!F.i) anyCs = true; };
    const fold = (rs) => (F.i ? csFold(rs) : rs);
    const lit = (cp, st, ch) => { leaf(); return { t: 'set', s: fold([[cp, cp]]), p0: st, p1: i, ch: ch !== undefined ? ch : String.fromCodePoint(cp), ci: F.i || undefined }; };
    const hex = (n) => { const h = txt(i, i + n); if (!new RegExp('^[0-9A-Fa-f]{' + n + '}$').test(h)) throw odd('\\' + s[i - 1] + h); i += n; return parseInt(h, 16); };
    const braced = (re, what, max) => { const m = re.exec(txt(i, i + 12)); if (!m || parseInt(m[1], max === 8 ? 8 : 16) > MAXCP) throw odd(what); i += m[0].length; return parseInt(m[1], max === 8 ? 8 : 16); };
    const wordSet = () => (F.i ? csFold(CS.w) : CS.w);
    // an escape: in a class (cls) or not; a set {set} or a code point {cp}
    function escape(cls) {
      const d = s[i++];
      if (d === undefined) throw SetErr('t.the-expression-ends-too-soon.891ce1', 'The expression ends too soon', '式が途中で終わっています');
      const W = wordSet();
      const sh = { d: CS.d, D: csNot(CS.d), w: W, W: csNot(W), s: CS.s, S: csNot(CS.s), h: HSPACE, H: csNot(HSPACE) };
      if (sh[d]) return { set: sh[d], kind: '\\' + d };
      const ctl = { t: 9, n: 10, r: 13, f: 12, v: 11, e: 27, a: 7 };
      if (ctl[d] !== undefined) return { cp: ctl[d], ch: '\\' + d };
      if (d === 'c') { const L = s[i]; if (!L || !/[A-Za-z]/.test(L)) throw odd('\\c'); i++; return { cp: L.codePointAt(0) % 32, ch: '\\c' + L }; }
      if (d === '0') { const m = /^[0-7]{0,2}/.exec(txt(i, i + 2))[0]; i += m.length; return { cp: parseInt('0' + m, 8), ch: '\\0' + m }; }
      if (d === 'o' && s[i] === '{') return { cp: braced(/^\{([0-7]{1,8})\}/, '\\o{', 8) };
      if (d === 'x') return s[i] === '{' ? { cp: braced(/^\{([0-9A-Fa-f]{1,6})\}/, '\\x{') } : { cp: hex(2) };
      if (d === 'u') return s[i] === '{' ? { cp: braced(/^\{([0-9A-Fa-f]{1,6})\}/, '\\u{') } : { cp: hex(4) };
      if (d === 'p' || d === 'P') {
        let name;
        if (s[i] === '{') { const m = /^\{([^}]{1,60})\}/.exec(txt(i, i + 62)); if (!m) throw odd('\\' + d + '{'); name = m[1].trim(); i += m[0].length; } else if (s[i] && /[A-Za-z]/.test(s[i])) name = s[i++]; else throw odd('\\' + d);
        const r = propSet(name, '\\' + d + '{' + name + '}'), neg = (d === 'P') !== r.neg;
        return { set: neg ? csNot(r.set) : r.set, kind: '\\p', prop: { js: r.js, neg } };
      }
      if (cls && d === 'b') return { cp: 8, ch: '\\b' };
      if (cls && /[1-9kgBRAzZG]/.test(d)) throw SetErr('t.cannot-be-written-in.9c08f1', '{0} cannot be written in [ ]', '{0} は [ ] の中には書けません', '\\' + d);
      if (/[A-Za-z0-9]/.test(d)) throw nope('\\' + d);
      return { cp: d.codePointAt(0), ch: d };
    }
    function cls() {
      const st = i; i++;
      let neg = false;
      if (s[i] === '^') { neg = true; i++; }
      if (s[i] === ']') throw SetErr('t.write-in-as.8fef6b', 'Write ] in [ ] as \\]', '[ ] の中の ] は \\] と書いてください');
      const rs = [];
      // ((D-265) what both have, [a-z&&[^aeiou]], and what the second has not, [a-z--[aeiou]], as Java and JavaScript of 2024 (v) write them)
      let cut = null;
      const item = () => {
        const c = s[i];
        if (c === '\\') { i++; return escape(true); }
        if (c === '[' && s[i + 1] === ':') {
          const m = /^\[:(\^?)([a-z]+):\]/.exec(txt(i, i + 12));
          if (!m || !POSIX[m[2]]) throw SetErr('t.not-a-class-of-posix-alpha.0e784c', 'Not a class of POSIX: {0} ([:alpha:] [:digit:] [:space:] …)', 'POSIX の分類として読めません：{0}（[:alpha:] [:digit:] [:space:] など）', txt(i, i + 10));
          i += m[0].length;
          return { set: m[1] ? csNot(POSIX[m[2]]) : POSIX[m[2]] };
        }
        i++;
        return { cp: c.codePointAt(0) };
      };
      for (;;) {
        if (i >= s.length) throw SetErr('t.a-is-not-closed.d56978', 'A “[” is not closed', '「[」が閉じていません');
        if (s[i] === ']') { i++; break; }
        if (rs.length && (s[i] === '&' && s[i + 1] === '&' || s[i] === '-' && s[i + 1] === '-') && s[i + 2] === '[' && s[i + 3] !== ':') {
          const op = s[i] + s[i + 1], at = i, a = fold(csNorm(rs)), k = (i += 2), b = cls();
          cut = { at: cut ? cut.at : at, op: cut ? null : op, p0: k, p1: i };
          rs.length = 0; rs.push(...csAnd(a, op === '&&' ? b.s : csNot(b.s)));
          if (s[i] !== ']' && !(/^(?:&&|--)$/.test(txt(i, i + 2)) && s[i + 2] === '[')) throw odd(txt(i, i + 1) || '['); // regex-ok: what goes on after a [ ] in a [ ]
          if (!rs.length) break;
          continue;
        }
        const lo = item();
        if (lo.set) { rs.push(...lo.set); continue; }
        if (s[i] === '-' && s[i + 1] !== ']' && i + 1 < s.length) {
          const at = i;
          i++;
          const hi = item();
          if (hi.set) throw SetErr('t.a-range-cannot-end-with-a.57425a', 'A range cannot end with a class: {0}', '範囲の終わりに分類は使えません：{0}', txt(at - 1, i));
          if (hi.cp < lo.cp) throw SetErr('t.a-range-written-backwards.69ffe1', 'A range written backward: {0}', '範囲が逆向きです：{0}', txt(at - 1, i));
          rs.push([lo.cp, hi.cp]);
        } else rs.push([lo.cp, lo.cp]);
      }
      // ((?i): [^…] is what is not in the folded set, as JavaScript reads it)
      leaf();
      const set = fold(csNorm(rs)), fin = neg ? csNot(set) : set;
      if (!fin.length) throw SetErr('t.this-matches-no-character.868d5e', 'This [ ] matches no character', 'この [ ] に合う文字はありません');
      return { t: 'set', s: fin, p0: st, p1: i, kind: 'class', neg, ci: F.i || undefined, cut: cut || undefined };
    }
    const anchor = (t, st, abs) => ({ t, p0: st, p1: i, m: (!abs && F.m) || undefined });
    // ((D-265) a part that only the matcher of it-rxbt.js matches)
    let own = false;
    const mine = (n) => { own = true; why.add('own'); leaf(); return n; };
    // the form of a group again, here ((?1); g 0: the whole)
    const call = (st, n, sg, name) => { if (sg) { n = sg === '-' ? groups + 1 - n : groups + n; if (n < 1) throw odd(txt(st, i)); } const b = mine({ t: 'call', n, name: name || undefined, p0: st, p1: i }); refs.push(b); return b; };
    // (?(…)yes|no): a group that matched, the inside of a call, what comes next; (?(DEFINE)…): forms only to be called
    const condition = (st) => {
      i++;
      const q = i; let c = null, def = false, m;
      if ((m = /^\((?:(DEFINE)|(R)(?:(\d{1,3})|&([A-Za-z_]\w*))?|([+-]?)(\d{1,3})|<([A-Za-z_]\w*)>|'([A-Za-z_]\w*)'|([A-Za-z_]\w*))\)/.exec(txt(i, i + 70)))) { // regex-ok: what a condition asks
        i += m[0].length;
        if (m[1]) def = true; else if (m[2]) { c = { rec: true, n: m[3] === undefined ? undefined : +m[3], name: m[4] }; if (m[3] !== undefined || m[4]) refs.push(Object.assign(c, { p0: q, p1: i })); } else { c = { n: m[6] === undefined ? undefined : m[5] === '-' ? groups + 1 - m[6] : m[5] === '+' ? groups + +m[6] : +m[6], name: m[7] || m[8] || m[9], p0: q, p1: i }; refs.push(c); } // num-ok: index
      } else { const l = peek() === '(' ? atom() : null; if (!l || l.t !== 'look') throw odd(txt(st, Math.min(end, i + 1))); c = { look: l }; }
      const keep = F, a = cat(); let b = null;
      if (peek() === '|') { i++; if (def) throw odd('|'); b = cat(); }
      F = keep;
      if (peek() === '|') throw SetErr('t.a-condition-has-two-forms-at.e639bd', 'A condition has two forms at most: {0}', '条件の後ろに書ける形は 2 つまでです：{0}', txt(st, i));
      if (peek() !== ')') throw SetErr('t.a-is-not-closed.302918', 'A “(” is not closed', '「(」が閉じていません');
      i++;
      return mine(def ? { t: 'define', a, p0: st, p1: i } : { t: 'cond', c, a, b: b || undefined, p0: st, p1: i });
    };
    const bref = (st, n, name) => { leaf(); why.add('bref'); const b = { t: 'bref', n, name: name || undefined, ci: F.i || undefined, p0: st, p1: i }; refs.push(b); return b; };
    // the inside of a group (its flags end with it) and its )
    const inner = () => { const keep = F; const a = alt(); F = keep; if (peek() !== ')') throw SetErr('t.a-is-not-closed.302918', 'A “(” is not closed', '「(」が閉じていません'); i++; return a; };
    function atom() {
      const c = peek(), st = i;
      if (c === undefined) throw SetErr('t.the-expression-ends-too-soon.891ce1', 'The expression ends too soon', '式が途中で終わっています');
      if (c === '(') {
        i++;
        let cap = true, nm = null, m;
        if (peek() === '*') {
          m = /^\*(ACCEPT|FAIL|F|SKIP|PRUNE|COMMIT)\)/.exec(txt(i, i + 12)); // regex-ok: a verb of PCRE
          if (!m) throw nope('(' + /^\*[^)]{0,20}\)?/.exec(txt(i, i + 22))[0]); // regex-ok: a verb of PCRE
          i += m[0].length;
          if (m[1] === 'F' || m[1] === 'FAIL') return { t: 'empty', v: 'FAIL', p0: st, p1: i };
          return mine({ t: 'verb', v: m[1], p0: st, p1: i });
        }
        if (peek() === '?') {
          const r = txt(i, i + 4);
          if (r.startsWith('?#')) { const k = s.indexOf(')', i); if (k < 0) throw SetErr('t.a-is-not-closed.302918', 'A “(” is not closed', '「(」が閉じていません'); i = k + 1; return null; }
          if (r.startsWith('?:')) { cap = false; i += 2; }
          else if ((m = /^\?(?:P?<|')([A-Za-z_][A-Za-z0-9_]*)[>']/.exec(txt(i, i + 70)))) { nm = m[1]; i += m[0].length; }
          else if ((m = /^\?P=([A-Za-z_][A-Za-z0-9_]*)\)/.exec(txt(i, i + 70)))) { i += m[0].length; return bref(st, null, m[1]); }
          else if ((m = /^\?(<?)([=!])/.exec(r))) { i += m[0].length; why.add('look'); const a = inner(); return { t: 'look', a, behind: m[1] === '<', neg: m[2] === '!', p0: st, p1: i }; }
          else if (r.startsWith('?>')) { i += 2; why.add('atomic'); const a = inner(); return { t: 'atom', a, p0: st, p1: i }; }
          else if ((m = /^\?([imsx]*)(?:-([imsx]*))?([:)])/.exec(txt(i, i + 14))) && (m[1] || m[2] !== undefined)) {
            if (/x/.test(m[1] + (m[2] || ''))) throw nope('(?x)');
            i += m[0].length;
            const F2 = { i: F.i, s: F.s, m: F.m };
            for (const f of m[1]) F2[f] = true;
            for (const f of m[2] || '') F2[f] = false;
            if (m[3] === ')') { F = F2; return null; } // ((?i): to the end of the group)
            const keep = F; F = F2;
            const a = alt();
            F = keep;
            if (peek() !== ')') throw SetErr('t.a-is-not-closed.302918', 'A “(” is not closed', '「(」が閉じていません');
            i++;
            return { t: 'grp', a, cap: 0, p0: st, p1: i, flags: true };
          }
          else if ((m = /^\?(?:(R)|([+-]?)(\d{1,3})|(?:&|P>)([A-Za-z_]\w*))\)/.exec(txt(i, i + 70)))) { i += m[0].length; return call(st, m[1] ? 0 : +m[3], m[2] || '', m[4]); } // num-ok: index // regex-ok: a call of a group
          else if (r.startsWith('?|')) {
            // (each branch numbered from the same number)
            i += 2;
            const g0 = groups, keep = F; let top = groups, a = null, b0 = i;
            for (;;) { groups = g0; const b = cat(); top = Math.max(top, groups); a = a ? { t: 'or', a, b, p0: b0, p1: i } : b; if (peek() !== '|') break; i++; }
            F = keep; groups = top;
            if (peek() !== ')') throw SetErr('t.a-is-not-closed.302918', 'A “(” is not closed', '「(」が閉じていません');
            i++;
            return mine({ t: 'grp', a, cap: 0, reset: true, p0: st, p1: i });
          }
          else if (r.startsWith('?(')) return condition(st);
          else throw nope(T('t.a-special-group.521e41', 'A special group (?…)', '特別なかっこ（(?…)）'));
        }
        const g = cap ? ++groups : 0;
        if (nm) {
          // (the same name again: only in another form of the same |, as JavaScript of 2025 and the (?J) of PCRE have it)
          names.forEach((x, k) => { if (x === nm && k !== g) { if (!at[k].some(([o, j]) => path.some(([p, q]) => p === o && q !== j))) throw sameName(nm); dup.add(nm); } }); at[g] = path.slice(); names[g] = nm; }
        const a = inner();
        return { t: 'grp', a, cap: g, name: nm || undefined, p0: st, p1: i };
      }
      if (c === ')' || c === '*' || c === '+' || c === '?' || c === '|') throw odd(c);
      if (c === '^' || c === '$') { i++; return anchor(c === '^' ? 'bol' : 'eol', st); }
      if (c === '{') throw SetErr('t.is-a-count-such-as-or-2-5.d07997', '“{” is a count such as {3} or {2,5} after something; a { as a character is \\{', '「{」は {3} や {2,5} のような回数です。文字の { は \\{ と書いてください');
      if (c === '[') return cls();
      i++;
      if (c === 'ε') return { t: 'eps', p0: st, p1: i };
      if (c === '∅') return { t: 'empty', p0: st, p1: i };
      if (c === '.') { leaf(); return { t: 'set', s: F.s ? CS.all : CS.dot, p0: st, p1: i, kind: '.' }; }
      if (c === '\\') {
        const d = s[i];
        if (d === 'b' || d === 'B') { i++; leaf(); return { t: d === 'b' ? 'wb' : 'nwb', ws: wordSet(), ci: F.i || undefined, p0: st, p1: i }; }
        // (\A, \z and \Z: the start and the end, whatever (?m) says; \R: a new line, \r\n first)
        if (d === 'A') { i++; return anchor('bol', st, true); }
        if (d === 'z' || d === 'Z') { i++; return anchor('eol', st, true); }
        if (d === 'R') { i++; const crlf = { t: 'cat', a: { t: 'set', s: [[13, 13]], ch: '\r', p0: st, p1: st }, b: { t: 'set', s: [[10, 10]], ch: '\n', p0: st, p1: st }, p0: st, p1: st }; return { t: 'grp', cap: 0, a: { t: 'or', a: crlf, b: { t: 'set', s: NEWLINES, p0: st, p1: st }, p0: st, p1: st }, p0: st, p1: i, kind: '\\R' }; }
        if (d && /[1-9]/.test(d)) { const m = /^\d+/.exec(txt(i, i + 6))[0]; i += m.length; return bref(st, +m, null); }
        if (d === 'k') { const m = /^k(?:<([A-Za-z_]\w*)>|'([A-Za-z_]\w*)'|\{([A-Za-z_]\w*)\})/.exec(txt(i, i + 70)); if (!m) throw odd('\\k'); i += m[0].length; return bref(st, null, m[1] || m[2] || m[3]); }
        if (d === 'g' && /^g[<']/.test(txt(i, i + 2))) { const m = /^g(?:<(?:([+-]?)(\d{1,3})|([A-Za-z_]\w*))>|'(?:([+-]?)(\d{1,3})|([A-Za-z_]\w*))')/.exec(txt(i, i + 70)); if (!m) throw odd('\\g'); i += m[0].length; return call(st, +(m[2] || m[5] || 0), m[1] || m[4] || '', m[3] || m[6]); } // num-ok: index // regex-ok: a call of a group
        if (d === 'K' || d === 'X' || d === 'G') { i++; return mine({ t: { K: 'keep', X: 'gc', G: 'gpos' }[d], p0: st, p1: i }); }
        if (d === 'N' && s[i + 1] !== '{') { i++; leaf(); return { t: 'set', s: csNot([[10, 10]]), p0: st, p1: i, kind: '\\N' }; }
        if (d === 'g') {
          const m = /^g(?:\{(-?\d+)\}|(-?\d+)|\{([A-Za-z_]\w*)\})/.exec(txt(i, i + 70));
          if (!m) throw nope('\\g');
          i += m[0].length;
          if (m[3]) return bref(st, null, m[3]);
          let n = +(m[1] || m[2]);
          if (n < 0) n = groups + 1 + n; // (\g{-1}: the group opened last)
          if (n < 1) throw SetErr('t.there-is-no-group-before-it.4473eb', '{0}: there is no group before it', '{0}：その前にかっこがありません', '\\' + m[0]);
          return bref(st, n, null);
        }
        if (d && /[NC]/.test(d)) throw nope('\\' + d);
        const e = escape(false);
        if (e.set) { leaf(); return { t: 'set', s: fold(e.set), p0: st, p1: i, kind: e.kind, prop: e.prop && !F.i ? e.prop : undefined, ci: F.i || undefined }; }
        return lit(e.cp, st, e.ch);
      }
      return lit(c.codePointAt(0), st, c);
    }
    function post() {
      const st = i;
      let a = atom();
      if (a === null) return null;
      for (;;) {
        const c = peek();
        let q = null;
        if (c === '*') q = [0, Infinity, 1]; else if (c === '+') q = [1, Infinity, 1]; else if (c === '?') q = [0, 1, 1];
        else if (c === '{') {
          const m = /^\{(\d*)(,?)(\d*)\}/.exec(txt(i, Math.min(end, i + 24)));
          // ({,n}: from 0, as Python reads it)
          if (!m || (m[1] === '' && !m[2])) throw SetErr('t.is-a-count-such-as-or-2-5.d07997', '“{” is a count such as {3} or {2,5} after something; a { as a character is \\{', '「{」は {3} や {2,5} のような回数です。文字の { は \\{ と書いてください');
          const lo = m[1] === '' ? 0 : +m[1], hi = m[2] ? (m[3] === '' ? Infinity : +m[3]) : lo;
          if (hi < lo) throw SetErr('t.the-second-number-is-smaller.a71425', '{0}: the second number is smaller than the first', '{0}：2 つ目の数が 1 つ目より小さくなっています', m[0]);
          if (lo > RX_REP || (hi !== Infinity && hi > RX_REP)) throw SetErr('t.a-count-is-up-to.70e0ef', 'A count is up to {0}', '回数は {0} までです', RX_REP);
          q = [lo, hi, m[0].length];
        }
        if (!q) break;
        if (a.t === 'bol' || a.t === 'eol' || a.t === 'wb' || a.t === 'nwb' || a.t === 'look' || /^(?:keep|gpos|verb|define)$/.test(a.t)) throw odd(c); // regex-ok: the kinds of parts
        i += q[2];
        let lazy = false, poss = false;
        if (peek() === '?') { lazy = true; i++; } else if (peek() === '+') { poss = true; i++; }
        a = q[0] === 0 && q[1] === Infinity ? { t: 'star', a, lazy, p0: st, p1: i } : { t: 'rep', a, min: q[0], max: q[1], lazy, p0: st, p1: i };
        if (poss) { why.add('atomic'); a = { t: 'atom', a, poss: true, p0: st, p1: i }; }
      }
      return a;
    }
    function cat() { const st = i; let a = null; while (i < end && peek() !== '|' && peek() !== ')') { const b = post(); if (b) a = a ? { t: 'cat', a, b, p0: st, p1: i } : b; } return a || { t: 'eps', p0: st, p1: i }; }
    function alt() { const st = i, me = [++alts, 0]; path.push(me); let a = cat(); while (peek() === '|') { i++; path[path.length - 1] = [me[0], path[path.length - 1][1] + 1]; const b = cat(); a = { t: 'or', a, b, p0: st, p1: i }; } path.pop(); return a; }
    let tree = alt();
    if (i < end) throw SetErr('t.not-understood-from-here.016b20', 'Not understood from here: {0}', 'ここから読めません：{0}', s[i]);
    // the back references: to a group there is (by its number or its name)
    for (const b of refs) {
      if (b.name !== undefined) { if (dup.has(b.name)) throw sameName(b.name); b.g = names.indexOf(b.name); if (b.g < 1) throw SetErr('t.no-group-is-named.dcec1d', 'No group is named {0}', '名前 {0} のかっこはありません', b.name); }
      else { b.g = b.n; if (b.n > groups || b.n === 0 && !b.rec && b.t !== 'call') throw SetErr('t.there-is-no-group-the-groups.7c7dd4', '{0}: there is no group {1} (the groups: {2})', '{0}：{1} 番目のかっこはありません（かっこは {2} 個）', txt(b.p0, b.p1), b.n, groups); }
    }
    const flatT = (n, op, out) => { if (n.t === op) { flatT(n.a, op, out); flatT(n.b, op, out); } else out.push(n); return out; };
    const brs = flatT(tree, 'or', []).map((b) => flatT(b, 'cat', []));
    const anchS = brs.every((it) => it[0].t === 'bol' && !it[0].m), anchE = brs.every((it) => it[it.length - 1].t === 'eol' && !it[it.length - 1].m);
    if (anchS || anchE) {
      const join = (it, p) => (it.length ? it.reduce((a, b) => ({ t: 'cat', a, b, p0: a.p0, p1: b.p1 })) : { t: 'eps', p0: p, p1: p });
      const nb = brs.map((it) => join(it.slice(anchS ? 1 : 0, anchE ? it.length - 1 : it.length), it[0].p0));
      tree = nb.reduce((a, b) => ({ t: 'or', a, b, p0: a.p0, p1: b.p1 }));
    }
    const hasAnch = (n) => !!n && (n.t === 'bol' || n.t === 'eol' || hasAnch(n.a) || hasAnch(n.b));
    tree.mixedAnch = hasAnch(tree);
    tree.anchS = anchS; tree.anchE = anchE; tree.groups = groups; tree.names = names; if (dup.size) tree.dup = true; tree.src = s.join(''); tree.chars = s;
    tree.why = Array.from(why); tree.js = why.size > 0; tree.own = own; tree.allCi = !anyCs;
    return tree;
  }
  // the sets of a tree, in the order written (and as written: the names of the classes)
  function rxSetNodes(n, out) { out = out || []; if (!n) return out; if (n.t === 'set') out.push(n); else { if (n.c && n.c.look) rxSetNodes(n.c.look, out); rxSetNodes(n.a, out); rxSetNodes(n.b, out); } return out; }
  const rxSets = (n) => rxSetNodes(n).map((x) => x.s);
  const rxSrcs = (tree) => rxSetNodes(tree).map((x) => { if (!tree.chars || (x.ci && x.s.length > 1) || x.p1 <= x.p0) return null; const t = tree.chars.slice(x.p0, x.p1).join(''); return /^(\\[dDwWsS]|\.|\[[^\]]*\]|[^\\]|\\.)$/.test(t) ? t : null; });
  // a character written in an expression (outside or inside [ ])
  const ESC_OUT = /[\\^$.|?*+()[\]{}\/ε∅]/, ESC_IN = /[\\\]\[^-]/;
  function chText(cp, inside) {
    const c = String.fromCodePoint(cp);
    const ctl = { 9: '\\t', 10: '\\n', 13: '\\r', 12: '\\f', 11: '\\v', 0: '\\0' };
    if (ctl[cp]) return ctl[cp];
    if (cp < 32 || cp === 127 || (cp >= 0x80 && cp < 0xa0) || (cp >= 0x2028 && cp <= 0x2029) || cp === 0xfeff || (cp >= 0xd800 && cp <= 0xdfff)) return cp > 0xffff ? '\\u{' + cp.toString(16) + '}' : '\\u' + cp.toString(16).padStart(4, '0');
    if (cp === MAXCP) return '\\u{10ffff}';
    return (inside ? ESC_IN : ESC_OUT).test(c) ? '\\' + c : c;
  }
  // a set written: \d, ., a character, or [ ] (or [^ ] when shorter)
  function csText(rs) {
    for (const [k, v] of SHORT) if (csEq(rs, v)) return k;
    if (csEq(rs, CS.all)) return '[\\s\\S]';
    if (rs.length === 1 && rs[0][0] === rs[0][1]) return chText(rs[0][0], false);
    const part = (list) => list.map(([a, b]) => (a === b ? chText(a, true) : b === a + 1 ? chText(a, true) + chText(b, true) : chText(a, true) + '-' + chText(b, true))).join('');
    const pos = part(rs), negr = csNot(rs), neg = part(negr);
    return neg.length < pos.length ? '[^' + neg + ']' : '[' + pos + ']';
  }
  // the classes of characters: the sets cut where they differ; each class a symbol of the automata, named as written ([0-9], \d, a)
  function partition(sets, srcs) {
    const pts = new Set([0]);
    for (const rs of sets) for (const [a, b] of rs) { pts.add(a); if (b + 1 <= MAXCP) pts.add(b + 1); }
    const bs = Array.from(pts).sort((x, y) => x - y);
    const groups = new Map();
    for (let k = 0; k < bs.length; k++) {
      const lo = bs[k], hi = k + 1 < bs.length ? bs[k + 1] - 1 : MAXCP;
      let sig = '';
      for (const rs of sets) sig += csHas(rs, lo) ? '1' : '0';
      if (sig.indexOf('1') < 0) continue; // (in no set: never read)
      if (!groups.has(sig)) groups.set(sig, []);
      groups.get(sig).push([lo, hi]);
    }
    if (groups.size > RX_CLS) throw SetErr('t.more-than-different-groups.0bf443', 'More than {0} different groups of characters', '文字のグループが {0} 種類を超えます', RX_CLS);
    const classes = Array.from(groups, ([sig, rs]) => ({ sig, rs: csNorm(rs) }));
    const used = new Set();
    for (const c of classes) {
      let lab = null;
      if (srcs) for (let k = 0; k < sets.length; k++) if (srcs[k] && !used.has(srcs[k]) && csEq(sets[k], c.rs)) { lab = srcs[k]; break; }
      c.label = lab || csText(c.rs);
      if (used.has(c.label)) c.label = csText(c.rs);
      used.add(c.label);
    }
    const iv = [];
    for (const c of classes) for (const [a, b] of c.rs) iv.push([a, b, c.label]);
    iv.sort((x, y) => x[0] - y[0]);
    const of = (cp) => { let lo = 0, hi = iv.length - 1; while (lo <= hi) { const m = (lo + hi) >> 1; if (cp < iv[m][0]) hi = m - 1; else if (cp > iv[m][1]) lo = m + 1; else return iv[m][2]; } return undefined; };
    // a character to show for a class (the first one that prints)
    const rep = new Map(classes.map((c) => { let cp = c.rs[0][0]; for (const [a, b] of c.rs) { if (b >= 33 && a <= 126) { cp = Math.max(a, 33); break; } } return [c.label, String.fromCodePoint(cp)]; }));
    return { classes, sets, of, rep, labelsOf: (rs) => classes.filter((c) => csHas(rs, c.rs[0][0])).map((c) => c.label) };
  }
  const RXP = { or: 1, cat: 2, star: 3, rep: 3, sym: 4, set: 4, eps: 4, empty: 4, grp: 4, bol: 4, eol: 4, wb: 4, nwb: 4, look: 4, atom: 4, bref: 4 };
  // the expression of a tree (an automaton's symbols are sym nodes whose names are already written as expressions)
  function rxShow(n, parent) {
    let t;
    switch (n.t) {
      case 'sym': return n.raw && n.a.length === 1 && ESC_OUT.test(n.a) ? '\\' + n.a : n.a; // (a class of a regular expression is written already)
      case 'set': return csText(n.s);
      case 'eps': return 'ε'; case 'empty': return '∅'; case 'bol': return '^'; case 'eol': return '$'; case 'wb': return '\\b'; case 'nwb': return '\\B';
      case 'bref': return n.name ? '\\k<' + n.name + '>' : '\\' + n.g;
      case 'look': return '(?' + (n.behind ? '<' : '') + (n.neg ? '!' : '=') + rxShow(n.a) + ')';
      case 'atom': return n.poss ? rxShow(n.a) + '+' : '(?>' + rxShow(n.a) + ')';
      case 'grp': return (n.cap ? '(' : '(?:') + rxShow(n.a) + ')';
      case 'or': t = rxShow(n.a, 'or') + '|' + rxShow(n.b, 'or'); break;
      case 'cat': t = rxShow(n.a, 'cat') + rxShow(n.b, 'cat'); break;
      case 'star': case 'rep': {
        const a = rxShow(n.a, 'star'), atomic = n.a.t === 'sym' || n.a.t === 'set' || n.a.t === 'eps' || n.a.t === 'empty' || n.a.t === 'grp' || (/^\(.*\)$/.test(a) && balancedInner(a));
        const q = n.t === 'star' ? '*' : n.min === 1 && n.max === Infinity ? '+' : n.min === 0 && n.max === 1 ? '?' : '{' + n.min + (n.max === n.min ? '' : ',' + (n.max === Infinity ? '' : n.max)) + '}';
        return (atomic ? a : '(' + a + ')') + q + (n.lazy ? '?' : '');
      }
    }
    return parent && RXP[n.t] < RXP[parent] ? '(' + t + ')' : t;
  }
  // a little tidying: ∅ and ε in unions and products, (r*)* = r*, the same branch twice
  function rxTidy(n) {
    if (!n) return n;
    if (n.t === 'or') {
      const a = rxTidy(n.a), b = rxTidy(n.b);
      if (a.t === 'empty') return b; if (b.t === 'empty') return a;
      if (rxShow(a) === rxShow(b)) return a;
      if (a.t === 'eps' && b.t === 'star' || b.t === 'eps' && a.t === 'star') return a.t === 'star' ? a : b;
      return { t: 'or', a, b };
    }
    if (n.t === 'cat') {
      const a = rxTidy(n.a), b = rxTidy(n.b);
      if (a.t === 'empty' || b.t === 'empty') return { t: 'empty' };
      if (a.t === 'eps') return b; if (b.t === 'eps') return a;
      return { t: 'cat', a, b };
    }
    if (n.t === 'star') {
      const a = rxTidy(n.a);
      if (a.t === 'eps' || a.t === 'empty') return { t: 'eps' };
      if (a.t === 'star') return a;
      return { t: 'star', a };
    }
    return n;
  }
  // Thompson's construction on the classes: each part an NFA with one start and one end, joined by ε; counts made of copies.
  // search: any characters before (without ^) and after (without $), for "found in the string"
  // ((2.0.0, the review of 12-07 16:10, 25) ^ $ \b \B are ε that hold only somewhere: ^ before the first character, $ when the end is
  // checked, \b and \B where the characters on the two sides are (or are not) of different kinds (\w or not). Their arrows are labelled
  // so (COND); the words of \b are a class of their own among the classes of characters)
  const COND = ['^', '$', '\\b', '\\B'];
  // the set of the word characters of the \b and \B of a tree (null: none); one set only (with and without (?i) together: not drawn)
  function rxWS(n, o) {
    o = o || { ws: null };
    if (!n) return o.ws;
    if (n.t === 'wb' || n.t === 'nwb') { if (o.ws && !csEq(o.ws, n.ws)) throw SetErr('t.not-drawn-b-with-and-without.1c6fdf', 'Not drawn: \\b with and without (?i) in one expression', '図にはしていません：(?i) のある \\b とない \\b が 1 つの式にあります'); o.ws = n.ws; }
    rxWS(n.a, o); rxWS(n.b, o);
    return o.ws;
  }
  const OWN = /^(?:call|cond|define|keep|gc|gpos|verb)$/; // regex-ok: the kinds of parts
  // why a tree is not drawn (null: it is): a back reference (not regular), look-around or an atomic group (not made), ^ $ of (?m)
  function rxNoAuto(tree) {
    const has = (n, f) => !!n && (f(n) || has(n.a, f) || has(n.b, f));
    const src = (f) => { const out = []; const go = (n) => { if (!n) return; if (f(n) && tree.chars) out.push(tree.chars.slice(n.p0, n.p1).join('')); go(n.a); go(n.b); }; go(tree); return Array.from(new Set(out)).slice(0, 3).join(' '); };
    if (has(tree, (n) => n.t === 'call')) return { kind: 'call', text: TF('t.no-finite-automaton-can-be.74590d', 'No finite automaton can be made: {0} uses a form inside itself, and a language such as “as many ) as (” is not regular. The matches above are right.', '有限オートマトンは作れません：{0} は、同じ形を自分の中でもう一度使います。「( と ) が同じ数」のような言語は正規言語ではありません。上の照合の答えは正しく出しています。', src((n) => n.t === 'call')) };
    if (tree.own) return { kind: 'own', text: TF('t.not-drawn-is-not-made-into.7b99a4', 'Not drawn: {0} is not made into an automaton here. The matches above are right.', '図にはしていません：{0} はオートマトンにしていません。上の照合の答えは正しく出しています。', src((n) => OWN.test(n.t) || n.reset)) };
    if (has(tree, (n) => n.t === 'bref')) return { kind: 'bref', text: TF('t.no-finite-automaton-can-be.e28135', 'No finite automaton can be made: a back reference ({0}) asks for the same string as one read before, and a language such as “a string written twice” is not regular. The matches above are those of JavaScript.', '有限オートマトンは作れません：後方参照（{0}）は、前に読んだのと同じ文字列をもう一度求めます。「同じ文字列を 2 回」のような言語は正規言語ではないからです。上の照合の答えは JavaScript で出しています。', src((n) => n.t === 'bref')) };
    if (has(tree, (n) => n.t === 'look')) return { kind: 'look', text: TF('t.not-drawn-look-ahead-and.3c8a71', 'Not drawn: look-ahead and look-behind ({0}) are not made into an automaton here. The matches above are those of JavaScript.', '図にはしていません：先読み・後読み（{0}）はオートマトンにしていません。上の照合の答えは JavaScript で出しています。', src((n) => n.t === 'look')) };
    if (has(tree, (n) => n.t === 'atom')) return { kind: 'atom', text: TF('t.not-drawn-an-atomic-group-or.be551e', 'Not drawn: an atomic group or a possessive count ({0}) is not made into an automaton here. The matches above are those of JavaScript.', '図にはしていません：アトミックグループ・強欲な量指定子（{0}）はオートマトンにしていません。上の照合の答えは JavaScript で出しています。', src((n) => n.t === 'atom')) };
    if (has(tree, (n) => (n.t === 'bol' || n.t === 'eol') && n.m)) return { kind: 'm', text: T('t.not-drawn-and-of-m-also.2498b6', 'Not drawn: ^ and $ of (?m) (also after and before a new line) are not made into an automaton here. The matches above are right.', '図にはしていません：(?m) の ^ と $（改行の後・前でも合う）はオートマトンにしていません。上の照合の答えは正しく出しています。') };
    return null;
  }
  // the ε arrows passed from a set: ^ $ \b \B only where they hold. prev: null at the start, else whether the character before is a word
  // character; next: null at the end, else whether the next one is
  function closeCtx(A0, set, prev, next) {
    const ok = { '': true, '^': prev === null, '$': next === null, '\\b': !!prev !== !!next, '\\B': !!prev === !!next };
    const out = new Set(set), stack = Array.from(set);
    while (stack.length) { const m = A0.d.get(stack.pop()); for (const a of ['', '^', '$', '\\b', '\\B']) if (ok[a]) for (const r of m.get(a) || []) if (!out.has(r)) { out.add(r); stack.push(r); } }
    return out;
  }
  const condType = (A0, a) => (A0.wordy ? !!A0.wordy.get(a) : false);
  function rxToNFA(tree, P, search) {
    const ws = rxWS(tree);
    P = P || partition(rxSets(tree).concat(search ? [CS.all] : [], ws ? [ws] : []), rxSrcs(tree).concat(search ? [null] : [], ws ? [null] : []));
    let k = 0, cond = false;
    const K = [], d = new Map(), S = new Set();
    const st = () => { const q = 'q' + k++; K.push(q); d.set(q, new Map()); if (K.length > RX_NFA) throw SetErr('t.the-nfa-has-more-than-states.9bf8b7', 'The NFA has more than {0} states', 'NFA の状態が {0} 個を超えます', RX_NFA); return q; };
    const add = (p, a, q) => { const m = d.get(p); const l = m.get(a) || []; l.push(q); m.set(a, l); if (COND.indexOf(a) >= 0) cond = true; else if (a) S.add(a); };
    const go = (n) => {
      if (n.t === 'grp') return go(n.a);
      const i = st(), f = st();
      switch (n.t) {
        case 'set': for (const a of P.labelsOf(n.s)) add(i, a, f); break;
        case 'sym': add(i, n.a, f); break;
        case 'eps': add(i, '', f); break;
        case 'bol': case 'eol': case 'wb': case 'nwb': { const no = n.m ? rxNoAuto(tree) : null; if (no) throw SetErr(null, no.text, no.text); add(i, { bol: '^', eol: '$', wb: '\\b', nwb: '\\B' }[n.t], f); break; }
        case 'look': case 'atom': case 'bref': { const no = rxNoAuto(tree); throw SetErr(null, no.text, no.text); }
        case 'empty': break;
        case 'cat': { const a = go(n.a), b = go(n.b); add(i, '', a[0]); add(a[1], '', b[0]); add(b[1], '', f); break; }
        case 'or': { const a = go(n.a), b = go(n.b); add(i, '', a[0]); add(i, '', b[0]); add(a[1], '', f); add(b[1], '', f); break; }
        case 'star': { const a = go(n.a); add(i, '', a[0]); add(i, '', f); add(a[1], '', a[0]); add(a[1], '', f); break; }
        case 'rep': {
          let cur = i;
          for (let j = 0; j < n.min; j++) { const a = go(n.a); add(cur, '', a[0]); cur = a[1]; }
          if (n.max === Infinity) { const a = go({ t: 'star', a: n.a }); add(cur, '', a[0]); cur = a[1]; }
          else for (let j = n.min; j < n.max; j++) { const a = go(n.a); add(cur, '', a[0]); add(cur, '', f); cur = a[1]; }
          add(cur, '', f);
          break;
        }
      }
      return [i, f];
    };
    let [q0, qf] = go(tree);
    if (search) {
      const all = P.classes.map((c) => c.label);
      if (!tree.anchS) { const s0 = st(); for (const a of all) add(s0, a, s0); add(s0, '', q0); q0 = s0; }
      if (!tree.anchE) { const s1 = st(); for (const a of all) add(s1, a, s1); add(qf, '', s1); qf = s1; }
      // (the start first in the list of the states)
      K.splice(K.indexOf(q0), 1); K.unshift(q0);
    }
    const read = (t) => Array.from(String(t)).map((ch) => { const l = P.of(ch.codePointAt(0)); return l === undefined ? ch : l; });
    const N = { K, S: Array.from(S).sort(), d, q0, F: new Set([qf]), read, P };
    if (cond) { N.cond = true; if (ws) N.wordy = new Map(P.classes.map((c) => [c.label, csHas(ws, c.rs[0][0])])); }
    return N;
  }
  // the subsets: from ε-closure({q₀}); each new set gets a name (A, B, …); ∅ is a state when needed (to make the DFA complete)
  function subsetDFA(N) {
    const name = (i) => (i < 26 ? String.fromCharCode(65 + i) : 'S' + i);
    const key = (set) => Array.from(set).sort((a, b) => N.K.indexOf(a) - N.K.indexOf(b)).join(',');
    if (N.cond) {
      // (25) a state: a set (with the plain ε) and the kind of the character before (the start, a word character or not); the ε of ^ $ \b
      // \B are taken when the next character (or the end) is known
      const sets = [epsClose(N, [N.q0])], prevs = [null], keys = new Map([[key(sets[0]) + '|null', 0]]), rows = [];
      for (let i = 0; i < sets.length; i++) {
        const row = { from: sets[i], prev: prevs[i], to: {} };
        for (const a of N.S) {
          const t = condType(N, a), cl = closeCtx(N, sets[i], prevs[i], t), n2 = new Set();
          for (const q of cl) for (const r of N.d.get(q).get(a) || []) n2.add(r);
          const c = epsClose(N, n2), kk = key(c) + '|' + (c.size ? t : '');
          let j = keys.get(kk);
          if (j === undefined) { if (sets.length >= RX_DFA) throw SetErr('t.the-dfa-has-more-than-states.d97d29', 'The DFA has more than {0} states', 'DFA の状態が {0} 個を超えます', RX_DFA); sets.push(c); prevs.push(t); j = sets.length - 1; keys.set(kk, j); }
          row.to[a] = j;
        }
        rows.push(row);
      }
      const K = sets.map((x, i) => (x.size ? name(i) : '∅'));
      const d = new Map(K.map((q) => [q, new Map()]));
      rows.forEach((r, i) => { for (const a of N.S) d.get(K[i]).set(a, [K[r.to[a]]]); });
      const F = new Set(K.filter((q, i) => Array.from(closeCtx(N, sets[i], prevs[i], null)).some((x) => N.F.has(x))));
      return { A: { K, S: N.S.slice(), d, q0: K[0], F, read: N.read, P: N.P }, sets, rows, K, key, cond: true, wordy: !!N.wordy };
    }
    const start = epsClose(N, [N.q0]);
    const sets = [start], keys = new Map([[key(start), 0]]), rows = [];
    for (let i = 0; i < sets.length; i++) {
      const row = { from: sets[i], to: {} };
      for (const a of N.S) {
        const n2 = new Set();
        for (const q of sets[i]) for (const r of N.d.get(q).get(a) || []) n2.add(r);
        const c = epsClose(N, n2), kk = key(c);
        let j = keys.get(kk);
        if (j === undefined) { if (sets.length >= RX_DFA) throw SetErr('t.the-dfa-has-more-than-states.d97d29', 'The DFA has more than {0} states', 'DFA の状態が {0} 個を超えます', RX_DFA); sets.push(c); j = sets.length - 1; keys.set(kk, j); }
        row.to[a] = j;
      }
      rows.push(row);
    }
    const K = sets.map((x, i) => (x.size ? name(i) : '∅'));
    const d = new Map(K.map((q) => [q, new Map()]));
    rows.forEach((r, i) => { for (const a of N.S) d.get(K[i]).set(a, [K[r.to[a]]]); });
    const F = new Set(K.filter((q, i) => Array.from(sets[i]).some((x) => N.F.has(x))));
    return { A: { K, S: N.S.slice(), d, q0: K[0], F, read: N.read, P: N.P }, sets, rows, K, key };
  }
  // the smallest DFA: the states reached from q₀, made complete (a dead state), then split into groups until no group splits (Moore)
  function minimize(D0) {
    const to = (q, a) => (D0.d.get(q).get(a) || [])[0];
    const reach = [D0.q0], inR = new Set(reach);
    for (let i = 0; i < reach.length; i++) for (const a of D0.S) { const r = to(reach[i], a); if (r !== undefined && !inR.has(r)) { reach.push(r); inR.add(r); } }
    let dead = null;
    const T0 = (q, a) => { const r = to(q, a); if (r !== undefined && inR.has(r)) return r; if (!dead) dead = '∅'; return dead; };
    const Q = reach.slice();
    const allTo = new Map(Q.map((q) => [q, D0.S.map((a) => T0(q, a))]));
    if (dead && !inR.has(dead)) { Q.push(dead); allTo.set(dead, D0.S.map(() => dead)); }
    let block = new Map(Q.map((q) => [q, D0.F.has(q) ? 0 : 1]));
    const rounds = [new Map(block)];
    for (let it = 0; it < Q.length + 1; it++) {
      const sig = new Map(Q.map((q) => [q, block.get(q) + '|' + allTo.get(q).map((r) => block.get(r)).join(',')]));
      const ids = new Map(), nb = new Map();
      for (const q of Q) { const k = sig.get(q); if (!ids.has(k)) ids.set(k, ids.size); nb.set(q, ids.get(k)); }
      const same = new Set(nb.values()).size === new Set(block.values()).size;
      block = nb;
      if (same) break;
      rounds.push(new Map(block));
    }
    const groups = new Map();
    for (const q of Q) { const b = block.get(q); if (!groups.has(b)) groups.set(b, []); groups.get(b).push(q); }
    const nm = (b) => (groups.get(b).length === 1 ? groups.get(b)[0] : '{' + groups.get(b).join(',') + '}');
    const K = Array.from(groups.keys()).map(nm);
    const d = new Map(K.map((q) => [q, new Map()]));
    for (const [b, qs] of groups) D0.S.forEach((a, j) => d.get(nm(b)).set(a, [nm(block.get(allTo.get(qs[0])[j]))]));
    const F = new Set(Array.from(groups.entries()).filter(([b, qs]) => D0.F.has(qs[0])).map(([b]) => nm(b)));
    return { A: { K, S: D0.S.slice(), d, q0: nm(block.get(D0.q0)), F, read: D0.read, P: D0.P }, rounds, Q, unreachable: D0.K.filter((q) => !inR.has(q)) };
  }
  // the regular expression of an automaton: the states taken away one by one (a new start S and end E with ε), each label a regular expression
  function autoToRx(A0) {
    if (A0.K.length > RX_BACK) throw SetErr('t.too-many-states-to-write.6f759a', 'Too many states to write back as an expression (up to {0})', '状態が多すぎて正規表現に戻せません（{0} 個まで）', RX_BACK);
    const R = new Map();
    const key = (p, q) => p + '\u0000' + q;
    const get = (p, q) => R.get(key(p, q)) || { t: 'empty' };
    const put = (p, q, r) => { const r2 = rxTidy(r); if (r2.t === 'empty') R.delete(key(p, q)); else R.set(key(p, q), r2); };
    const orr = (a, b) => rxTidy({ t: 'or', a, b });
    for (const p of A0.K) for (const [a, l] of A0.d.get(p)) for (const q of l) put(p, q, orr(get(p, q), a === '' ? { t: 'eps' } : { t: 'sym', a, raw: !A0.P }));
    const SS = '\u0001S', EE = '\u0001E'; // (names no state has: a state may be called S or E)
    put(SS, A0.q0, { t: 'eps' });
    for (const f of A0.F) put(f, EE, orr(get(f, EE), { t: 'eps' }));
    const steps = [];
    const left = A0.K.slice();
    function cnt(x) { let c = 0; for (const k of R.keys()) { const [p, q] = k.split('\u0000'); if (p === x || q === x) c++; } return c; }
    while (left.length) {
      left.sort((x, y) => cnt(x) - cnt(y));
      const k = left.shift();
      const loop = get(k, k), ins = [SS].concat(left).filter((p) => R.has(key(p, k))), outs = left.concat([EE]).filter((q) => R.has(key(k, q)));
      for (const p of ins) for (const q of outs) put(p, q, orr(get(p, q), { t: 'cat', a: get(p, k), b: { t: 'cat', a: { t: 'star', a: loop }, b: get(k, q) } }));
      for (const p of ins) R.delete(key(p, k));
      for (const q of outs) R.delete(key(k, q));
      R.delete(key(k, k));
      const now = rxShow(get(SS, EE));
      steps.push({ q: k, rx: now, n: R.size });
      if (now.length > 4000) throw SetErr('t.the-expression-is-too-long.a3febf', 'The expression is too long (more than {0} characters)', '式が長すぎます（{0} 文字を超えます）', 4000);
    }
    return { rx: rxTidy(get(SS, EE)), steps };
  }
  // the same language: the automata walked together; the first string one accepts and the other not (null: the same). rep: a character
  // for each symbol (a class of characters), for the string shown
  function sameLang(A1, A2) {
    const S = Array.from(new Set(A1.S.concat(A2.S))).sort();
    const pad = (A0) => ({ K: A0.K, S, d: A0.d, q0: A0.q0, F: A0.F });
    const B1 = pad(A1), B2 = pad(A2);
    const P = A1.P || A2.P, show = (a) => (P && P.rep.has(a) ? P.rep.get(a) : a);
    const start = [epsClose(B1, [B1.q0]), epsClose(B2, [B2.q0])];
    const k2 = (x) => Array.from(x[0]).sort().join(',') + '|' + Array.from(x[1]).sort().join(',');
    const seen = new Set([k2(start)]), queue = [{ s: start, w: '' }];
    while (queue.length) {
      const { s: cur, w } = queue.shift();
      const a1 = Array.from(cur[0]).some((q) => B1.F.has(q)), a2 = Array.from(cur[1]).some((q) => B2.F.has(q));
      if (a1 !== a2) return { w, a1, a2 };
      if (seen.size > 20000) return { w: null, unknown: true };
      for (const a of S) {
        const step = (B, set) => { const n2 = new Set(); for (const q of set) for (const r of (B.d.get(q) && B.d.get(q).get(a)) || []) n2.add(r); return epsClose(B, n2); };
        const nx = [step(B1, cur[0]), step(B2, cur[1])], k = k2(nx);
        if (!seen.has(k)) { seen.add(k); queue.push({ s: nx, w: w + show(a) }); }
      }
    }
    return null;
  }
  // ---- matching: a Pike machine (the threads of the NFA in the order of preference, as JavaScript does; time in proportion to the length).
  // The parts of the expression (the pieces side by side at the top, or the branches of a top |) are kept as well as the groups.
  function rxParts(tree) {
    const flat = (n, op, out) => { if (n.t === op) { flat(n.a, op, out); flat(n.b, op, out); } else out.push(n); return out; };
    if (tree.t === 'or') return flat(tree, 'or', []).map((n) => [n]);
    const items = tree.t === 'cat' ? flat(tree, 'cat', []) : [tree];
    const parts = [];
    for (const n of items) {
      const plain = n.t === 'set' && n.ch !== undefined;
      const last = parts[parts.length - 1];
      if (plain && last && last.plain) last.push(n); else { const g = [n]; g.plain = plain; parts.push(g); }
    }
    return parts;
  }
  function pikeCompile(tree) {
    const prog = [], parts = rxParts(tree), G = tree.groups || 0, base = 2 * (G + 1);
    // (the groups inside a repeated part are cleared at each round, as JavaScript does)
    const inner = (n, out) => { if (!n) return out; if (n.t === 'grp' && n.cap) out.push(2 * n.cap, 2 * n.cap + 1); inner(n.a, out); inner(n.b, out); return out; };
    // (and a round past the least number that takes no character fails: the "empty check" of JavaScript)
    let loops = 0;
    // (within: of each step, the rounds that are open there (the outermost first), for pikeRun)
    const within = []; let open = [];
    const body = (n, free) => { const sl = inner(n, []); if (sl.length) emit({ op: 'reset', sl }); if (!free) { c(n); return; } const k = loops++; emit({ op: 'mark', k }); const was = open; open = open.concat(k); c(n); emit({ op: 'check', k }); open = was; };
    const emit = (ins) => { prog.push(ins); within.push(open); if (prog.length > RX_NFA * 2) throw SetErr('t.the-expression-is-too-large.970423', 'The expression is too large (more than {0} steps)', '式が大きすぎます（{0} 手を超えます）', RX_NFA * 2); return prog.length - 1; };
    const c = (n) => {
      switch (n.t) {
        case 'set': emit({ op: 'set', s: n.s }); break;
        case 'eps': break;
        case 'empty': emit({ op: 'fail' }); break;
        case 'bol': emit({ op: 'bol', m: !!n.m }); break;
        case 'eol': emit({ op: 'eol', m: !!n.m }); break;
        case 'wb': case 'nwb': emit({ op: n.t, ws: n.ws }); break;
        case 'look': case 'atom': case 'bref': throw SetErr('t.this-expression-is-matched.21ef06', 'This expression is matched by the RegExp of the page', 'この式はページの RegExp で照合します');
        case 'grp': if (n.cap) { emit({ op: 'save', n: 2 * n.cap }); c(n.a); emit({ op: 'save', n: 2 * n.cap + 1 }); } else c(n.a); break;
        case 'cat': c(n.a); c(n.b); break;
        case 'or': { const sp = emit({ op: 'split' }); const L1 = prog.length; c(n.a); const j = emit({ op: 'jmp' }); const L2 = prog.length; c(n.b); prog[sp] = { op: 'split', x: L1, y: L2 }; prog[j] = { op: 'jmp', x: prog.length }; break; }
        case 'star': { const L1 = emit({ op: 'split' }); const L2 = prog.length; body(n.a, true); emit({ op: 'jmp', x: L1 }); const L3 = prog.length; prog[L1] = n.lazy ? { op: 'split', x: L3, y: L2 } : { op: 'split', x: L2, y: L3 }; break; }
        case 'rep': {
          for (let j = 0; j < n.min; j++) body(n.a);
          if (n.max === Infinity) c({ t: 'star', a: n.a, lazy: n.lazy });
          else {
            const holes = [];
            for (let j = n.min; j < n.max; j++) { const sp = emit({ op: 'split' }); holes.push(sp); const La = prog.length; body(n.a, true); prog[sp] = { op: 'split', x: La, y: -1, lazy: n.lazy }; }
            const Lend = prog.length;
            for (const h of holes) { const x = prog[h].x; prog[h] = prog[h].lazy ? { op: 'split', x: Lend, y: x } : { op: 'split', x, y: Lend }; }
          }
          break;
        }
      }
    };
    emit({ op: 'save', n: 0 });
    // the top: the parts, each between two saves; a top | as its branches
    if (tree.t === 'or') {
      const holes = [];
      parts.forEach((pt, j) => {
        const last = j === parts.length - 1;
        const sp = last ? -1 : emit({ op: 'split' });
        const L = prog.length;
        emit({ op: 'save', n: base + 2 * j }); c(pt[0]); emit({ op: 'save', n: base + 2 * j + 1 });
        if (!last) { holes.push(emit({ op: 'jmp' })); prog[sp] = { op: 'split', x: L, y: prog.length }; }
      });
      for (const h of holes) prog[h] = { op: 'jmp', x: prog.length };
    } else parts.forEach((pt, j) => { emit({ op: 'save', n: base + 2 * j }); for (const n of pt) c(n); emit({ op: 'save', n: base + 2 * j + 1 }); });
    emit({ op: 'save', n: 1 });
    emit({ op: 'match' });
    // (the marks of the rounds after the slots of the parts)
    const mk0 = base + 2 * parts.length;
    for (const ins of prog) if (ins.op === 'mark' || ins.op === 'check') ins.k += mk0;
    // (the place of each step in the table of pikeRun: one more than its open rounds)
    const at = new Int32Array(prog.length + 1);
    for (let k = 0; k < prog.length; k++) at[k + 1] = at[k] + within[k].length + 1;
    return { within: within.map((l) => l.map((k) => k + mk0)), at, prog, slots: mk0 + loops, parts, G, base, anchS: !!tree.anchS, anchE: !!tree.anchE };
  }
  // the first match from `from` (leftmost; then the preferred one, as in JavaScript); whole: it must take the whole string.
  // cps: the code points. Returns the slots (0, 1: the match; 2g, 2g+1: group g; then the parts) or null
  function pikeRun(M, cps, from, whole) {
    // ((2.2.1, fix/seeded-tests-221, CV-R1) a step reached twice at one place of the string is one thread, the preferred one, only when both go on
    // alike: not when one is in a round that has taken no character yet and the other is not (the first may fail at the end of the round, "check").
    // Until then the second was left out: (?:((?:a){1,3}){0,2}(a{0,2}|(?:b){1,3})){2,} found bbaa in bbaabbb, not all of it. The rounds are
    // one in the other, so what counts is how many of them, from the innermost, are still without a character
    const prog = M.prog, n = cps.length, mark = new Int32Array(M.at[prog.length]).fill(-1), listed = new Int32Array(prog.length).fill(-1);
    const emptyRounds = (pc, caps, pos) => { const l = M.within[pc]; let k = l.length; while (k > 0 && caps[l[k - 1]] === pos) k--; return l.length - k; };
    let clist = [], matched = null, stepId = 0;
    const addThread = (list, pc0, caps0, pos) => {
      const stack = [[pc0, caps0]];
      while (stack.length) {
        const [pc, caps] = stack.pop();
        if (pc >= prog.length) continue;
        const seen = M.at[pc] + emptyRounds(pc, caps, pos);
        if (mark[seen] === stepId) continue;
        mark[seen] = stepId;
        const ins = prog[pc];
        if (ins.op === 'jmp') stack.push([ins.x, caps]);
        else if (ins.op === 'split') { stack.push([ins.y, caps]); stack.push([ins.x, caps]); }
        else if (ins.op === 'save') { const c2 = caps.slice(); c2[ins.n] = pos; stack.push([pc + 1, c2]); }
        else if (ins.op === 'reset') { const c2 = caps.slice(); for (const k of ins.sl) c2[k] = -1; stack.push([pc + 1, c2]); }
        else if (ins.op === 'mark') { const c2 = caps.slice(); c2[ins.k] = pos; stack.push([pc + 1, c2]); }
        else if (ins.op === 'check') { if (caps[ins.k] !== pos) stack.push([pc + 1, caps]); }
        else if (ins.op === 'bol') { if (pos === 0 || (ins.m && isLT(cps[pos - 1]))) stack.push([pc + 1, caps]); }
        else if (ins.op === 'eol') { if (pos === n || (ins.m && isLT(cps[pos]))) stack.push([pc + 1, caps]); }
        else if (ins.op === 'wb' || ins.op === 'nwb') { const a = pos > 0 && csHas(ins.ws, cps[pos - 1]), b = pos < n && csHas(ins.ws, cps[pos]); if ((a !== b) === (ins.op === 'wb')) stack.push([pc + 1, caps]); }
        else if (ins.op !== 'fail' && listed[pc] !== stepId) { listed[pc] = stepId; list.push([pc, caps]); } // (once a character is taken, no round is empty)
      }
    };
    const start = new Array(M.slots).fill(-1);
    for (let pos = from; pos <= n; pos++) {
      // (a new start at the lowest preference, into the list being made, so the same step twice is one thread; ^: only at the start)
      if (!matched && (pos === from || !(M.anchS || whole)) && (!M.anchS || pos === 0)) addThread(clist, 0, start, pos);
      if (!clist.length) { if (matched || M.anchS || whole) break; stepId++; continue; }
      const nlist = [];
      stepId++;
      for (const [pc, caps] of clist) {
        const ins = prog[pc];
        if (ins.op === 'match') {
          if ((whole || M.anchE) && pos !== n) continue;
          matched = caps; break; // (the threads after it are less preferred)
        }
        if (ins.op === 'set' && pos < n && csHas(ins.s, cps[pos])) addThread(nlist, pc + 1, caps, pos + 1);
      }
      clist = nlist;
    }
    return matched;
  }
  // every match in a string (as matchAll with g): a list of { s, e, caps }; one only with ^ or in "the whole string"
  function rxMatches(M, text, whole, lim) {
    const cps = Array.from(String(text)).map((c) => c.codePointAt(0));
    const out = [];
    let pos = 0;
    while (pos <= cps.length && out.length < (lim || 1000)) {
      const caps = pikeRun(M, cps, pos, whole);
      if (!caps) break;
      out.push({ s: caps[0], e: caps[1], caps });
      if (whole || M.anchS) break;
      pos = caps[1] > caps[0] ? caps[1] : caps[1] + 1;
    }
    return { list: out, cps };
  }
  // a replacement as JavaScript does it: $& $` $' $$ $1 … $99 and $<name>
  function rxReplace(M, text, repl, names) {
    const { list, cps } = rxMatches(M, text, false, 5000);
    return rxReplaceList(list, cps, repl, names, M.G);
  }
  function rxReplaceList(list, cps, repl, names, G) {
    const M = { G };
    const str = (a, b) => (a < 0 || b < 0 ? '' : String.fromCodePoint(...cps.slice(a, b)));
    let out = '', last = 0;
    for (const m of list) {
      out += str(last, m.s);
      out += repl.replace(/\$(\$|&|`|'|\d{1,2}|<[^>]*>)/g, (all, k) => {
        if (k === '$') return '$'; if (k === '&') return str(m.s, m.e); if (k === '`') return str(0, m.s); if (k === "'") return str(m.e, cps.length);
        if (k[0] === '<') { const nm = k.slice(1, -1), l = (names || []).map((x, j) => (x === nm ? j : 0)).filter(Boolean), g = l.find((j) => m.caps[2 * j] >= 0) || l[0]; return g > 0 ? str(m.caps[2 * g], m.caps[2 * g + 1]) : all; } // (of two with the name, the one that took part)
        let g = Number(k);
        if (g > M.G && k.length === 2 && Number(k[0]) <= M.G) return str(m.caps[2 * Number(k[0])], m.caps[2 * Number(k[0]) + 1]) + k[1];
        return g >= 1 && g <= M.G ? str(m.caps[2 * g], m.caps[2 * g + 1]) : all;
      });
      last = m.e;
    }
    return { text: out + str(last, cps.length), n: list.length };
  }
  // ---- ((2.0.0, the review of 12-07 16:10, 25) what the Pike machine does not do (look-around, back references, atomic groups): the RegExp
  // of the page, in a worker with a time limit. An expression such as (a+)+b can take years on some strings: the worker is then stopped and
  // made again, and that is said. One job at a time (the one before is stopped: it may never end).
  const RXW_MS = 2000;
  let rxw = null, rxwSeq = 0, rxwJob = null;
  const RXW_SRC = 'onmessage = (e) => { const q = e.data, out = []; try { for (const job of q.jobs) { const re = new RegExp(job.src, job.flags), res = [];' +
    ' for (const line of job.lines) { const ms = []; re.lastIndex = 0; let m; while (ms.length < job.lim && (m = re.exec(line))) { ms.push(m.indices.map((x) => (x ? [x[0], x[1]] : null)));' +
    ' if (job.whole) break; if (m[0] === "") { const c = line.codePointAt(re.lastIndex); re.lastIndex += c > 0xffff ? 2 : 1; } } res.push(ms); } out.push(res); } postMessage({ id: q.id, out }); }' +
    ' catch (x) { postMessage({ id: q.id, err: String((x && x.message) || x) }); } };';
  function rxwStop() {
    if (rxwJob) { clearTimeout(rxwJob.timer); const x = new Error('stale'); x.stale = true; rxwJob.rej(x); rxwJob = null; }
    if (rxw) { try { rxw.terminate(); } catch (e) { /* gone */ } rxw = null; }
  }
  function rxwRun(jobs) {
    if (rxwJob) rxwStop();
    if (rxw === null) { try { rxw = new Worker(URL.createObjectURL(new Blob([RXW_SRC], { type: 'text/javascript' }))); } catch (e) { rxw = false; } }
    const w = rxw;
    if (!w) return Promise.reject(SetErr('t.this-expression-is-matched.5e02b6', 'This expression is matched in a worker of the browser, which this phone cannot make', 'この式はブラウザの別のスレッドで照合しますが、この端末では作れませんでした'));
    return new Promise((res, rej) => {
      const id = ++rxwSeq;
      const done = () => { clearTimeout(rxwJob.timer); rxwJob = null; };
      const timer = setTimeout(() => {
        if (!rxwJob || rxwJob.id !== id) return;
        rxwJob = null; try { w.terminate(); } catch (e) { /* gone */ } rxw = null;
        const x = SetErr('t.stopped-after-seconds-this.fdcd69', 'Stopped after {0} seconds: this expression takes too long on these strings. An expression such as (a+)+b, which can read the same string in many ways, is slow in the RegExp of browsers. Try writing it another way.', '{0} 秒たったので中止しました：この式は、この文字列では時間がかかりすぎます。(a+)+b のように、同じ文字列をいくつもの読み方で読める式は、ブラウザの RegExp では遅くなります。書き方を変えてみてください。', RXW_MS / 1000);
        x.timeout = true; rej(x);
      }, RXW_MS);
      rxwJob = { id, timer, rej };
      w.onmessage = (e) => { if (!rxwJob || e.data.id !== id) return; done(); if (e.data.err) rej(SetErr('t.the-regexp-of-the-page.14bec5', 'The RegExp of the page cannot read it: {0}', 'ページの RegExp が読めません：{0}', e.data.err)); else res(e.data.out); };
      w.onerror = (e) => { if (e && e.preventDefault) e.preventDefault(); if (!rxwJob || rxwJob.id !== id) return; done(); rxw = null; rej(SetErr('t.the-regexp-of-the-page.14bec5', 'The RegExp of the page cannot read it: {0}', 'ページの RegExp が読めません：{0}', (e && e.message) || '?')); };
      w.postMessage({ id, jobs });
    });
  }
  // ((2.6.0, D-265) what only the matcher of it-rxbt.js matches: a line after another, the page free in between; each with a limit of steps)
  let ownJob = null; // (the newest one: another asked for since stops it)
  async function rxOwnJobs(tree, jobs) {
    const me = {}, slow = () => Object.assign(SetErr('t.stopped-this-expression.625ec4', 'Stopped: this expression takes too long on these strings.', '時間がかかるので止めました。この式は、この文字列では手間がかかりすぎます。'), { timeout: true }), now = () => performance.now();
    ownJob = me;
    if (!window.QIT._.rxbt) await loadExt('it-rxbt.js');
    const BT = window.QIT._.rxbt, parts = rxParts(tree), G = tree.groups || 0;
    // (the parts, each a group after those written: where each part is in a match)
    const wrapped = parts.map((pt, j) => ({ t: 'grp', cap: G + 1 + j, a: pt.slice(0).reduce((a, b) => ({ t: 'cat', a, b })) })).reduce((a, b) => ({ t: tree.t === 'or' ? 'or' : 'cat', a, b }));
    const M = BT.compile(Object.assign({}, wrapped, { anchS: tree.anchS, anchE: tree.anchE, groups: G + parts.length })), out = [], t0 = now();
    let t1 = t0;
    for (const j of jobs) {
      const l = [];
      for (const x of j.texts) {
        try { l.push(BT.matches(M, x, j.whole, j.lim, 400000)); } catch (e) { if (!e.steps) throw e; throw slow(); }
        if (now() - t1 > 40) { await new Promise((r) => setTimeout(r)); t1 = now(); if (me !== ownJob) throw Object.assign(new Error('stale'), { stale: true }); if (t1 - t0 > RXW_MS) { throw slow(); } } // await-ok(1): the page free between the lines
      }
      out.push(l);
    }
    return out;
  }
  // the matches of lines as rxMatches gives them ({ list: [{ s, e, caps }], cps } a line; caps: the match, the groups, then the parts),
  // for jobs [{ texts, whole, lim }]: by the Pike machine (at once), or by the RegExp of the page (in the worker)
  async function rxMatchJobs(tree, jobs) {
    if (!tree.js) { const M = pikeCompile(tree); return jobs.map((j) => j.texts.map((x) => rxMatches(M, x, j.whole, j.lim))); }
    if (tree.own) return rxOwnJobs(tree, jobs);
    const o = { wrap: true }, body = rxSource(tree, 'js', o), P = rxParts(tree).length, G = tree.groups || 0, base = 2 * (G + 1);
    const anch = tree.anchS || tree.anchE ? (tree.anchS ? '^' : '') + '(?:' + body + ')' + (tree.anchE ? '$' : '') : body;
    const out = await rxwRun(jobs.map((j) => ({ src: j.whole ? '^(?:' + body + ')$' : anch, flags: 'd' + (j.whole ? '' : 'g') + 'u' + (o.flags || ''), lines: j.texts, whole: !!j.whole, lim: j.lim || 1000 })));
    return jobs.map((j, ji) => j.texts.map((x, li) => {
      const cps = Array.from(x).map((c) => c.codePointAt(0));
      // (the indices of JavaScript count UTF-16 units: to characters)
      const u2c = new Int32Array(x.length + 1);
      for (let u = 0, k = 0; u <= x.length; k++) { u2c[u] = k; if (u < x.length && x.codePointAt(u) > 0xffff) { u2c[u + 1] = k; u += 2; } else u++; }
      const list = out[ji][li].map((ix) => {
        const caps = new Array(base + 2 * P).fill(-1);
        const put = (slot, n) => { const v = ix[n]; if (v) { caps[slot] = u2c[v[0]]; caps[slot + 1] = u2c[v[1]]; } };
        put(0, 0);
        for (let g = 1; g <= G; g++) put(2 * g, o.gmap[g]);
        for (let k = 0; k < P; k++) put(base + 2 * k, o.pmap[k]);
        return { s: caps[0], e: caps[1], caps };
      });
      return { list, cps };
    }));
  }
  // how many characters a part takes: [least, most]
  function rxWidth(n) {
    if (!n) return [0, 0];
    switch (n.t) {
      case 'set': case 'sym': return [1, 1];
      case 'cat': { const a = rxWidth(n.a), b = rxWidth(n.b); return [a[0] + b[0], a[1] + b[1]]; }
      case 'or': { const a = rxWidth(n.a), b = rxWidth(n.b); return [Math.min(a[0], b[0]), Math.max(a[1], b[1])]; }
      case 'grp': case 'atom': return rxWidth(n.a);
      case 'star': return [0, rxWidth(n.a)[1] ? Infinity : 0];
      case 'rep': { const a = rxWidth(n.a); return [a[0] * n.min, a[1] ? a[1] * n.max : 0]; }
      case 'cond': { const a = rxWidth(n.a), b = rxWidth(n.b); return [Math.min(a[0], b[0]), Math.max(a[1], b[1])]; }
      case 'bref': case 'call': case 'gc': return [0, Infinity];
      default: return [0, 0];
    }
  }
  // ---- the expression in the languages of programs
  // the expression in a language: { src, o }, or { no }: why it cannot be written there. whole: of a text as a whole ((?R) is then the form, not ^ and $)
  function rxLang(tree, lang, whole) {
    const o = {}, a0 = tree.anchS ? '^' : '', a1 = tree.anchE ? '$' : '';
    if (lang === 'pcre' && whole) { const self = (n) => !!n && (n.t === 'call' && !n.g || n.t === 'cond' && !!n.c.rec || self(n.a) || self(n.b)); if (self(tree)) o.shift = 1; }
    try { const s = (lang === 'pcre' && tree.dup ? '(?J)' : '') + rxSource(tree, lang, o); return { src: whole ? (o.shift ? '^(' + a0 + s + a1 + ')$' : '^(?:' + s + ')$') : a0 + s + a1, body: s, o }; } catch (e) { if (!e.no) throw e; const l = { lacks: [] }; rxSource(tree, lang, l); return { no: e.no, lacks: l.lacks, o }; }
  }
  // ((2.0.0, 25) JavaScript of 2025 reads (?i: ) inside an expression; older browsers do not)
  let MODS = null;
  const rxMods = () => { if (MODS === null) { try { new RegExp('(?i:a)', 'u'); MODS = true; } catch (e) { MODS = false; } } return MODS; };
  // the expression in the languages of programs: written again from the tree, so that it means the same there. o (for JavaScript, the
  // matching of the RegExp of the page): o.wrap, each part of the top kept as a group; then o.gmap (the group of the tree → its number in
  // JavaScript), o.pmap (the part → its number), o.flags; o.pcre: the expression needs grep -P (look-around, atomic groups)
  function rxSource(tree, lang, o) {
    o = o || {};
    const names = tree.names || [];
    const special = lang === 'posix' ? /[\\^$.|?*+()[\]{}]/ : /[\\^$.|?*+()[\]{}\/]/;
    const ch = (cp, inside) => {
      const c = String.fromCodePoint(cp);
      const ctl = { 9: '\\t', 10: '\\n', 13: '\\r', 12: '\\f', 11: lang === 'java' ? '\\x0B' : lang === 'pcre' ? '\\x{b}' : '\\v' };
      if (ctl[cp] && lang !== 'posix') return ctl[cp];
      if (cp >= 32 && cp < 127) return (inside ? (lang === 'posix' ? /[\\\]^-]/ : /[\\\]\[^-]/) : special).test(c) && !(lang === 'posix' && inside) ? '\\' + c : c;
      if (lang === 'posix') return c;
      if (lang === 'js') return '\\u{' + cp.toString(16) + '}';
      if (lang === 'java' || lang === 'pcre') return '\\x{' + cp.toString(16) + '}';
      return cp > 0xffff ? '\\U' + cp.toString(16).padStart(8, '0') : '\\u' + cp.toString(16).padStart(4, '0');
    };
    const set = (rs, n) => {
      if (!rs.length) return lang === 'posix' ? 'a^' : '(?!)';
      if (csEq(rs, CS.all)) return lang === 'js' ? '[^]' : lang === 'posix' ? '(.|[[:space:]])' : '[\\s\\S]';
      if (lang === 'js' && n && n.prop) return (n.prop.neg ? '\\P{' : '\\p{') + n.prop.js + '}';
      if (lang === 'js') for (const [k, v] of SHORT) if (csEq(rs, v)) return k;
      if (lang === 'py' || lang === 'java') for (const [k, v] of SHORT) if (/^\\[dDwW]$/.test(k) && csEq(rs, v)) return k;
      // (grep -P reads a line, and a \x{2028} only where the letters are UTF-8: “.” and \s as they are)
      if (lang === 'pcre') for (const [k, v] of SHORT) if (csEq(rs, v)) return k;
      if (lang === 'posix') {
        const P = [[CS.d, '[0-9]'], [csNot(CS.d), '[^0-9]'], [CS.w, '[A-Za-z0-9_]'], [csNot(CS.w), '[^A-Za-z0-9_]'], [CS.dot, '.'], [CS.s, '[[:space:]]'], [csNot(CS.s), '[^[:space:]]']];
        for (const [v, k] of P) if (csEq(rs, v)) return k;
      }
      if (rs.length === 1 && rs[0][0] === rs[0][1]) return ch(rs[0][0], false);
      const part = (list) => {
        if (lang !== 'posix') return list.map(([a, b]) => (a === b ? ch(a, true) : b === a + 1 ? ch(a, true) + ch(b, true) : ch(a, true) + '-' + ch(b, true))).join('');
        // (POSIX: no \ in [ ]; ] first, - last, ^ not first)
        let br = false, da = false;
        const items = [];
        for (const [a, b] of list) {
          let lo = a, hi = b;
          const cut = (c) => { if (lo <= c && c <= hi) { if (lo === c) lo++; else if (hi === c) hi--; else { items.push([lo, c - 1]); lo = c + 1; } return true; } return false; };
          if (cut(93)) br = true;
          if (cut(45)) da = true;
          if (lo <= hi) items.push([lo, hi]);
        }
        let body = items.map(([a, b]) => (a === b ? ch(a, true) : ch(a, true) + '-' + ch(b, true))).join('');
        if (!br && body.startsWith('^')) body = body.slice(1) + '^';
        return (br ? ']' : '') + body + (da ? '-' : '');
      };
      const pos = part(rs), negr = csNot(rs), neg = part(negr);
      return neg.length < pos.length && negr.length ? '[^' + neg + ']' : '[' + pos + ']';
    };
    // (what the language has not: known by rxLang)
    const no = (why) => { if (o.lacks) { if (o.lacks.indexOf(why) < 0) o.lacks.push(why); return ''; } if (lang === 'posix') { o.pcre = true; return ''; } throw Object.assign(new Error('not in ' + lang), { no: why }); };
    const hasCap = (n) => !!n && (n.t === 'grp' && !!n.cap || hasCap(n.a) || hasCap(n.b));
    // a look behind: of a length that is known in Python (the same for all its branches: else one look each) and in PCRE (of each branch), with an
    // end in Java. What repeats at its beginning is asked for as few times as it may be: (?<=a+) and (?<=a) hold in the same places
    const behind = (n) => {
      const bare = (x) => (x.t === 'grp' && !x.cap && !x.reset ? bare(x.a) : x), fl = (x, op) => (x.t === op ? fl(x.a, op).concat(fl(x.b, op)) : [x]);
      const few = (l) => { while (l.length && !hasCap(l[0]) && (l[0].t === 'star' || l[0].t === 'rep')) { const r = l[0], m = r.t === 'star' ? 0 : r.min; if (m) { if (r.max !== m) l = [Object.assign({}, r, { max: m })].concat(l.slice(1)); break; } l = l.slice(1); } return l; };
      const B = fl(bare(n.a), 'or').map((x) => { const l = few(fl(bare(x), 'cat')); return l.length ? l.reduce((a, b) => ({ t: 'cat', a, b })) : { t: 'eps' }; }), W = B.map(rxWidth), one = (l) => '(?<' + (n.neg ? '!' : '=') + l.map((x) => (x.t === 'eps' ? '' : go(x, 'or'))).join('|') + ')';
      if (lang === 'java') { if (W.some((w) => w[1] === Infinity)) no('behind'); return one(B); }
      if (W.some((w) => w[0] !== w[1])) no('behind');
      if (lang === 'pcre' || W.every((w) => w[0] === W[0][0])) return one(B);
      if (hasCap(n.a)) no('behind');
      return n.neg ? B.map((x) => one([x])).join('') : '(?:' + B.map((x) => one([x])).join('|') + ')';
    };
    const par = lang === 'posix' ? '(' : '(?:';
    const gmap = o.gmap || [], pmap = [];
    let jn = 0;
    const go = (n, parent) => {
      let t;
      switch (n.t) {
        case 'set': return set(n.s, n);
        case 'sym': return n.a;
        case 'eps': return lang === 'posix' ? '()' : '(?:)';
        case 'empty': return lang === 'posix' ? 'a^' : '(?!)';
        // ((2.6.0) Python, Java: (?m:^), the lines of ^ inside the expression; it was ^ alone, the start of the string)
        case 'bol': return !n.m || lang === 'posix' ? '^' : lang === 'js' ? '(?<![^\\n\\r\\u2028\\u2029])' : '(?m:^)';
        case 'eol': return !n.m || lang === 'posix' ? '$' : lang === 'js' ? '(?![^\\n\\r\\u2028\\u2029])' : '(?m:$)';
        case 'wb': case 'nwb': {
          if (lang !== 'js' || csEq(n.ws, CS.w)) return n.t === 'wb' ? '\\b' : '\\B';
          // ((?i): the word characters of JavaScript's "iu", ſ and K too)
          const W = set(n.ws);
          return n.t === 'wb' ? '(?:(?<=' + W + ')(?!' + W + ')|(?<!' + W + ')(?=' + W + '))' : '(?:(?<=' + W + ')(?=' + W + ')|(?<!' + W + ')(?!' + W + '))';
        }
        case 'bref': {
          let r;
          if (lang === 'pcre') r = n.name ? '\\k<' + n.name + '>' : '\\' + (n.g + (o.shift || 0));
          else if (lang === 'js') r = n.name ? '\\k<' + n.name + '>' : '\\' + (gmap[n.g] || n.g);
          else if (lang === 'py') r = n.name ? '(?P=' + n.name + ')' : '\\' + n.g;
          else r = n.name && lang === 'java' ? '\\k<' + n.name + '>' : '\\' + n.g;
          if (!n.ci || lang === 'posix') return r;
          if (lang === 'js') { if (tree.allCi) { o.flags = 'i'; return r; } if (!rxMods()) throw SetErr('t.this-phone-s-browser-cannot.183679', 'This phone’s browser cannot match a back reference inside (?i)', 'この端末のブラウザは、(?i) の中の後方参照に対応していません'); }
          return '(?i:' + r + ')';
        }
        case 'look': if (lang === 'posix') o.pcre = true; if (n.behind && lang !== 'js' && lang !== 'posix') return behind(n); return '(?' + (n.behind ? '<' : '') + (n.neg ? '!' : '=') + go(n.a) + ')';
        case 'atom': {
          if (lang !== 'js') { if (lang === 'posix') o.pcre = true; return n.poss ? go(n.a, 'star') + '+' : '(?>' + go(n.a) + ')'; }
          // (JavaScript has none: (?=(X))\N, the group N taken whole and never given back)
          const k = ++jn;
          return '(?=(' + go(n.a) + '))\\' + k;
        }
        case 'grp': {
          let nm = n.cap && names[n.cap];
          // (two of the same name in two forms: in JavaScript of 2025 and PCRE; the matching here goes by the numbers)
          if (nm && tree.dup && names.indexOf(nm) !== names.lastIndexOf(nm)) { if (lang === 'py' || lang === 'java') no('dupname'); if (o.wrap) nm = ''; }
          if (n.cap && lang === 'js') gmap[n.cap] = ++jn;
          if (n.reset) { if (lang !== 'pcre') no('reset'); return '(?|' + go(n.a) + ')'; }
          return (nm && lang !== 'posix' ? (lang === 'py' ? '(?P<' : '(?<') + nm + '>' : n.cap || lang === 'posix' ? '(' : '(?:') + go(n.a) + ')';
        }
        // ((D-265) a form inside itself, a condition …: in PCRE as they are, in the others what they have, or what says the same)
        case 'call': if (lang !== 'pcre') no('call'); return n.name ? '(?&' + n.name + ')' : n.g + (o.shift || 0) ? '(?' + (n.g + (o.shift || 0)) + ')' : '(?R)';
        case 'cond': {
          const c = n.c, yes = go(n.a), els = n.b ? go(n.b) : '';
          if (lang === 'pcre') return '(?(' + (c.look ? go(c.look).slice(1, -1) : c.rec ? 'R' + (c.name ? '&' + c.name : c.n === undefined ? '' : c.n + (o.shift || 0)) : c.name ? '<' + c.name + '>' : c.g + (o.shift || 0)) + ')' + yes + (n.b ? '|' + els : '') + ')';
          if (c.look && !hasCap(c.look)) { const l = c.look, w = (neg) => go(Object.assign({}, l, { neg })); return '(?:' + w(!!l.neg) + yes + '|' + w(!l.neg) + els + ')'; }
          if (lang === 'py' && !c.look && !c.rec) return '(?(' + (c.name || c.g) + ')' + yes + (n.b ? '|' + els : '') + ')';
          return no('cond');
        }
        case 'define': if (lang !== 'pcre') no('define'); return '(?(DEFINE)' + go(n.a) + ')';
        case 'keep': if (lang !== 'pcre') no('keep'); return '\\K';
        case 'gc': if (lang !== 'pcre' && lang !== 'java') no('gc'); return '\\X';
        case 'gpos': if (lang !== 'pcre' && lang !== 'java') no('gpos'); return '\\G';
        case 'verb': if (lang !== 'pcre') no('verb'); return '(*' + n.v + ')';
        case 'or': t = go(n.a, 'or') + '|' + go(n.b, 'or'); break;
        case 'cat': { const A = go(n.a, 'cat'), B = go(n.b, 'cat'); t = A + (/\\\d+$/.test(A) && /^\d/.test(B) ? (lang === 'posix' ? '()' : '(?:)') : '') + B; break; }
        case 'star': case 'rep': {
          const a = go(n.a, 'star'), atomic = n.a.t === 'set' || n.a.t === 'sym' || n.a.t === 'grp' || n.a.t === 'eps' || n.a.t === 'empty' || n.a.t === 'bref' || (n.a.t === 'atom' && !n.a.poss && lang !== 'js'); // ((2.6.0) (?>a+)? was (?=(a+))\1? for JavaScript: the count was of the \1 alone)
          const q = n.t === 'star' ? '*' : n.min === 1 && n.max === Infinity ? '+' : n.min === 0 && n.max === 1 ? '?' : '{' + n.min + (n.max === n.min ? '' : ',' + (n.max === Infinity ? '' : n.max)) + '}';
          return (atomic ? a : par + a + ')') + q + (n.lazy && lang !== 'posix' ? '?' : '');
        }
      }
      return parent && RXP[n.t] < RXP[parent] ? par + t + ')' : t;
    };
    const top = () => {
      jn = 0;
      if (!o.wrap) return go(tree);
      // (the parts, each a group: where each part is in a match)
      const parts = rxParts(tree);
      if (tree.t === 'or') return parts.map((pt, j) => { pmap[j] = ++jn; return '(' + go(pt[0]) + ')'; }).join('|');
      return parts.map((pt, j) => { pmap[j] = ++jn; let x = ''; for (const n of pt) { const B = go(n, 'cat'); x += (/\\\d+$/.test(x) && /^\d/.test(B) ? '(?:)' : '') + B; } return '(' + x + ')'; }).join('');
    };
    // (twice for JavaScript: a back reference may come before its group, whose number is known only once the whole is written)
    let out = top();
    if (lang === 'js') { o.gmap = gmap; out = top(); o.pmap = pmap; o.groups = jn; }
    return out;
  }
  // the code of the languages: the whole string, or the matches found in it
  // ((2.0.0, 25) the notes of the forms that are newer or missing somewhere: (?>…) and a++ from Python 3.11; JavaScript has none (written
  // with a look-ahead); look-around and atomic groups need grep -P)
  // ((D-265) what a language has not, in words, and what can be written instead)
  const rxWhyNot = (k) => ({
    call: () => [T('t.a-form-inside-itself.e097cf', 'a form inside itself (recursion)', '自分の形を中でもう一度使う書き方（再帰）'), T('t.write-the-form-out-as-many.05079c', 'Write the form out as many levels deep as you need.', '代わりに、要る深さの分だけ、形をならべて書きます。')],
    cond: () => [T('t.a-condition-if-this-was.557132', 'a condition (if this was there …)', '条件（これがあった時は…）'), T('t.write-the-two-cases-as-two.ebf803', 'Write the two cases as two forms, one or the other.', '代わりに、2 つの場合を「どれかの形」として書きます。')],
    define: () => [T('t.a-form-only-to-be-used.e33f83', 'a form only to be used elsewhere', '使う形だけを先に決める書き方'), T('t.write-the-form-where-it-is.46b406', 'Write the form where it is used.', '代わりに、使う所に形をそのまま書きます。')],
    dupname: () => [T('t.two-groups-of-the-same-name.97ad04', 'two groups of the same name', '同じ名前の取り出しが 2 つ'), T('t.give-each-its-own-name-year1.e3b181', 'Give each its own name (year1, year2).', '代わりに、名前を別にします（year1 と year2 など）。')],
    keep: () => [T('t.leaving-out-what-was-read-so.6b2262', 'leaving out what was read so far', 'ここまでを結果に入れない書き方'), T('t.use-only-just-after-or-take.753f08', 'Use “only just after …”, or take the part out and use it alone.', '代わりに「前にこれがある所だけ」を使うか、要る所を取り出して使います。')],
    gc: () => [T('t.one-character-as-it-is-seen.b4c18f', 'one character as it is seen', '見た目の 1 文字'), T('t.use-any-character-an-emoji.daa3b8', 'Use “any character”; an emoji of several characters counts as several.', '代わりに「何でも 1 文字」を使います（いくつかの文字でできた絵文字は、その数になります）。')],
    gpos: () => [T('t.going-on-from-the-match.d1dec0', 'going on from the match before', '前の一致の続きから'), T('t.look-for-all-of-it-as-one.3fe336', 'Look for all of it as one repeated form.', '代わりに、全体を 1 つのくり返しの形で探します。')],
    verb: () => [T('t.an-order-for-the-search-no.f4bf0b', 'an order for the search: no going back from here', '探し方の指示（ここからは戻らない、など）'), T('t.take-out-the-part-you-want.e55c04', 'Take out the part you want, and use only that.', '代わりに、要る所を取り出して、それだけを使います。')],
    reset: () => [T('t.branches-with-the-same.8e387e', 'branches with the same numbers', 'どの枝も同じ番号で取り出す書き方'), T('t.use-ordinary-branches-each.aa68d6', 'Use ordinary branches; each has numbers of its own.', '代わりに、ふつうの「どれかの形」を使います（番号は枝ごとに変わります）。')],
    behind: () => [T('t.a-look-behind-whose-length.f29c73', 'a look behind whose length is not known', '長さの決まらない「前にこれがある所」'), T('t.give-it-a-fixed-length-or.188c91', 'Give it a fixed length, or take out the part you want.', '代わりに、長さを決めるか、要る所を取り出して使います。')]
  }[k])();
  const rxNot = (mark, l) => l.map((k) => { const w = rxWhyNot(k); return mark + ' ' + TF('t.this-cannot-be-written-in.a1dd4d', 'This cannot be written in this language: {0}', 'この言語では使えません：{0}', w[0]) + '\n' + mark + ' ' + w[1]; }).join('\n');
  function rxCodeNotes(tree, oj) {
    const w = tree.why || [];
    return { py: w.indexOf('atomic') >= 0 ? '  # ' + T('t.and-a-python-3-11-or-later.b87517', '(?> ) and a++: Python 3.11 or later', '(?> ) と a++ は Python 3.11 から') : '', js: w.indexOf('atomic') >= 0 ? '  // ' + T('t.as-n-the-group-numbers-move.591e46', '(?> ) as (?=( ))\\N: the group numbers shift', '(?> ) を (?=( ))\\N で書いているので、かっこの番号がずれます') : tree.dup ? '  // ' + T('t.javascript-of-2025-or-later.7fbe80', 'JavaScript of 2025 or later (one name in two forms)', '2025 年からの JavaScript（同じ名前が 2 つの形にあるため）') : '', fl: (oj.flags || '') };
  }
  function rxCode(tree, find) {
    const J = rxLang(tree, 'js'), Y = rxLang(tree, 'py'), V = rxLang(tree, 'java'), op = {};
    const js = J.body, py = Y.body, jv = V.body, oj = J.o, px = rxSource(tree, 'posix', op), G = op.pcre ? rxLang(tree, 'pcre', !find) : null;
    const nt = rxCodeNotes(tree, oj), or = (L, mark, f) => (L.no ? rxNot(mark, L.lacks) : f());
    const a0 = tree.anchS ? '^' : '', a1 = tree.anchE ? '$' : '';
    const jstr = (x) => '"' + x.replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"';
    const pyr = (x) => (x.indexOf('"') < 0 && !/\\$/.test(x) ? 'r"' + x + '"' : JSON.stringify(x));
    const sh = (x) => "'" + x.replace(/'/g, "'\\''") + "'";
    if (!find) return [
      ['js', 'JavaScript', or(J, '//', () => '// ' + T('t.the-whole-string-and-u-a.d60bff', 'the whole string: ^ and $; u: a character is one code point', '文字列全体：^ と $。u で 1 文字は 1 つのコードポイント') + nt.js + '\nconst re = /^(?:' + js + ')$/u' + nt.fl + ';\nre.test("…");')],
      ['py', 'Python', or(Y, '#', () => '# ' + T('t.fullmatch-the-whole-string.79b004', 'fullmatch: the whole string; re.ASCII: \\d and \\w as in JavaScript', 'fullmatch で文字列全体。re.ASCII で \\d と \\w が JavaScript と同じ') + nt.py + '\nimport re\nre.fullmatch(' + pyr(py) + ', "…", flags=re.ASCII)')],
      ['java', 'Java', or(V, '//', () => '// ' + T('t.matches-the-whole-string-is.c92236', 'matches(): the whole string; \\ is written \\\\ in a string', 'matches() は文字列全体。文字列の中では \\ を \\\\ と書く') + '\njava.util.regex.Pattern.matches(' + jstr(jv) + ', "…");')],
      op.pcre ? ['posix', 'grep -P', or(G, '#', () => '# ' + T('t.the-whole-line-and-p-pcre.f95439', 'the whole line: ^ and $; -P (PCRE) for look-around and (?> )', '行全体：^ と $。先読み・後読みと (?> ) には -P（PCRE）') + '\ngrep -P ' + sh(G.src))]
        : ['posix', 'POSIX ERE (grep -E)', '# ' + T('t.the-whole-line-and.594bc0', 'the whole line: ^ and $', '行全体：^ と $') + (/\*\?|\+\?|\?\?|\}\?/.test(js) ? '; ' + T('t.no-lazy-in-grep-the-lines.a05aab', 'no lazy *? in grep (the lines found are the same)', 'grep には *? がない（見つかる行は同じ）') : '') + '\ngrep -E ' + sh('^(' + px + ')$')]
    ];
    return [
      ['js', 'JavaScript', or(J, '//', () => '// ' + T('t.every-match-g-u-a-character.4e4d52', 'every match: g; u: a character is one code point', 'すべての一致：g。u で 1 文字は 1 つのコードポイント') + nt.js + '\nconst re = /' + a0 + js + a1 + '/gu' + nt.fl + ';\n[..."…".matchAll(re)].map((m) => m[0]);')],
      ['py', 'Python', or(Y, '#', () => '# ' + T('t.finditer-every-match-re.52971a', 'finditer: every match; re.ASCII: \\d and \\w as in JavaScript', 'finditer ですべての一致。re.ASCII で \\d と \\w が JavaScript と同じ') + nt.py + '\nimport re\n[m.group(0) for m in re.finditer(' + pyr(a0 + py + a1) + ', "…", flags=re.ASCII)]')],
      ['java', 'Java', or(V, '//', () => '// ' + T('t.find-one-match-after-another.a64da3', 'find(): one match after another', 'find() で一致を順に') + '\njava.util.regex.Matcher m = java.util.regex.Pattern.compile(' + jstr(a0 + jv + a1) + ').matcher("…");\nwhile (m.find()) System.out.println(m.group());')],
      op.pcre ? ['posix', 'grep -oP', or(G, '#', () => '# ' + T('t.o-each-match-on-its-own-line.44aeae', '-o: each match on its own line; -P (PCRE)', '-o で一致ごとに 1 行。-P（PCRE）') + '\ngrep -oP ' + sh(G.src))]
        : ['posix', 'POSIX ERE (grep -oE)', '# ' + T('t.o-each-match-on-its-own-line.acaf47', '-o: each match on its own line', '-o で一致ごとに 1 行') + '\ngrep -oE ' + sh(a0 + px + a1)]
    ];
  }
  // the code of a replacement ($1 … of JavaScript in the forms of the others)
  // (in Perl, / ends the expression and @example is a list: written \/ and \@, each once. (2.6.0) until then a / was written \\/ (an error
  // of Perl), and @ as it is (an empty list))
  const perlRx = (src) => src.replace(/\\[^]|[\/@]/g, (m) => (m.length > 1 ? m : '\\' + m)).replace(/'/g, "'\\''");
  function rxReplaceCode(tree, repl) {
    const J = rxLang(tree, 'js'), Y = rxLang(tree, 'py'), V = rxLang(tree, 'java'), op = {};
    const js = J.body, py = Y.body, jv = V.body, oj = J.o, px = rxSource(tree, 'posix', op), G = op.pcre ? rxLang(tree, 'pcre') : null, or = (L, mark, f) => (L.no ? rxNot(mark, L.lacks) : f());
    const a0 = tree.anchS ? '^' : '', a1 = tree.anchE ? '$' : '';
    const conv = (to) => repl.replace(/\$(\$|&|\d{1,2}|<[^>]*>)|\\/g, (all, k) => {
      if (all === '\\') return to === 'py' || to === 'sed' ? '\\\\' : to === 'java' ? '\\\\' : '\\';
      if (k === '$') return to === 'java' ? '\\$' : '$';
      if (k === '&') return to === 'py' ? '\\g<0>' : to === 'java' ? '$0' : to === 'sed' ? '&' : '$&';
      if (k[0] === '<') { const g = (tree.names || []).indexOf(k.slice(1, -1)); return to === 'py' ? '\\g' + k : to === 'java' ? '${' + k.slice(1, -1) + '}' : to === 'sed' ? (g > 0 ? '\\' + g : all) : all; }
      return to === 'py' ? '\\g<' + Number(k) + '>' : to === 'sed' ? '\\' + Number(k) : all;
    });
    const jstr = (x) => '"' + x.replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '"';
    return [
      ['js', 'JavaScript', or(J, '//', () => '"…".replace(/' + a0 + js + a1 + '/gu' + (oj.flags || '') + ', ' + JSON.stringify(repl) + ');')],
      ['py', 'Python', or(Y, '#', () => 'import re\nre.sub(' + JSON.stringify(a0 + py + a1) + ', ' + JSON.stringify(conv('py')) + ', "…", flags=re.ASCII)')],
      ['java', 'Java', or(V, '//', () => '"…".replaceAll(' + jstr(a0 + jv + a1) + ', ' + jstr(conv('java')) + ');')],
      op.pcre ? ['posix', 'perl', or(G, '#', () => "perl -pe 's/" + perlRx(G.src) + '/' + repl.replace(/\$\$|\$<([^>]*)>|[\/@\\]/g, (all, nm) => (all === '$$' ? '\\$' : nm !== undefined ? '$+{' + nm + '}' : '\\' + all)).replace(/'/g, "'\\''") + "/g'")] : ['posix', 'sed -E', "sed -E 's/" + (a0 + px + a1).replace(/\//g, '\\/').replace(/'/g, "'\\''") + '/' + conv('sed').replace(/\//g, '\\/').replace(/'/g, "'\\''") + "/g'"]
    ];
  }
  // ((2.6.0, D-264) the code that splits a text where the expression matches. The groups only hold together there; where \1 asks for one, what
  // JavaScript, Python and Perl put between the pieces (each group of the match) is left out again
  function rxSplitCode(tree) {
    let back = false; const look = (n) => { if (!n) return; if (/^(?:bref|call|cond)$/.test(n.t)) back = true; look(n.a); look(n.b); look(n.c); }; look(tree); // regex-ok: the kinds of parts
    const t = back ? tree : rxUncap(tree), L = (l) => rxLang(t, l), [J, Y, V, X] = ['js', 'py', 'java', 'pcre'].map(L), G = (back ? tree.groups || 0 : 0) + 1, or = (x, mark, f) => (x.no ? rxNot(mark, x.lacks) : f());
    let n = G; try { n = new RegExp(J.body + '|', 'u' + (J.o.flags || '')).exec('').length; } catch (e) { /* (not read by this browser: the groups written) */ }
    return [
      ['js', 'JavaScript', or(J, '//', () => '"…".split(/' + J.src + '/u' + (J.o.flags || '') + ')' + (n > 1 ? '.filter((x, i) => i % ' + n + ' === 0)' : '') + ';')],
      ['py', 'Python', or(Y, '#', () => 'import re\nre.split(' + JSON.stringify(Y.src) + ', "…", flags=re.ASCII)' + (G > 1 ? '[::' + G + ']' : ''))],
      ['java', 'Java', or(V, '//', () => '"…".split("' + V.src.replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '", -1);')],
      ['posix', 'perl', or(X, '#', () => "perl -ne 'chomp; print join(\"\\n\", " + (G > 1 ? 'grep { $i++ % ' + G + ' == 0 } ' : '') + 'split /' + perlRx(X.src) + '/, $_, -1), "\\n"' + (G > 1 ? '; $i = 0' : '') + "'")]
    ];
  }
  // (the same expression, its groups only to hold together)
  function rxUncap(n) { if (!n || typeof n !== 'object') return n; const o = Object.assign({}, n); if (o.t === 'grp') o.cap = 0; if (o.a) o.a = rxUncap(o.a); if (o.b && typeof o.b === 'object' && o.b.t) o.b = rxUncap(o.b); if (o.c && o.c.look) o.c = Object.assign({}, o.c, { look: rxUncap(o.c.look) }); return o; }
  // ---- the meaning of parts in words: those of the screen "Build" (R.meanOf of it-rxbui.js), the one place where they are made. ((REVIEW-2) until then
  // the screen "Type" had words of its own, which said [^\s?#] by the spaces of every script, one after another)
  const rxSay = (tree, nodes) => { const R = window.QIT._.rxb; return R && R.meanOf && tree.chars ? R.meanOf(tree, nodes) : ''; };
  // the files of the screen "Build", one after another
  let rxLoad = null;
  const rxFiles = () => rxLoad || (rxLoad = ['it-rxbt.js', 'it-rxb.js', 'it-rxex.js', 'it-rxsay.js', 'it-rxkeep.js', 'it-rxmake.js', 'it-rxbui.js'].reduce((q, f) => q.then(() => loadExt(f)), Promise.resolve()).catch((e) => { rxLoad = null; throw e; })); // cache-ok: the files, read once
  // ---- the railroad diagram: left to right, | as branches, * + as lines back, ? and * as a line over, the counts under; the parts in colours
  const rrW = (t) => Array.from(t).reduce((w, c) => w + (c.codePointAt(0) > 0x2e80 ? 13 : 7.6), 0);
  // a label in lines no wider than w: broken between words and between characters of Japanese and Chinese, no line beginning with 」 、 or ）
  const rrLines = (t, w) => wrapT(t, w, rrW);
  // ((REVIEW-2) a label of a picture in as many lines as it needs, never cut with …; wide: the width of a text)
  function wrapT(t, w, wide) {
    const out = []; let cur = '';
    const put = (x) => { if (cur && wide((cur + x).trimEnd()) > w) { out.push(cur.trimEnd()); cur = ''; } cur += cur ? x : x.trimStart(); };
    for (const k of t.match(/[「『（“(]*(?:[0-9〜–]+ (?:個|回|番目|文字|けた)(?:以上|：[0-9]+)?|として|取り出す|なくてもよい|のどれか|の文字|と改行|以外|と同じ形を|もう一度|[一-鿿]{2,4}|[ァ-ヶー]+|[\p{Script=Latin}\p{N}_]+|[^])[」』）”)、。・,.;: ]*/gu) || []) {
      const tw = wide(k.trimEnd()); if (tw <= w) { put(k); continue; }
      // (a word wider than a line: in pieces of about the same width, not one letter alone in the last line)
      const part = Math.min(w, tw / Math.ceil(tw / w) * 1.08); let p = ''; for (const c of Array.from(k)) { if (p && wide(p + c) > part) { put(p); p = ''; } p += c; } if (p) put(p);
    }
    if (cur.trim() || !out.length) out.push(cur.trimEnd());
    return out;
  }
  // ((2.6.0, the owner's phone of 12-31 13:21) a diagram wider than the room goes on in the next row, as a line of text does: until 2.5.1
  // what was past the edge was cut off and could not be reached. ((REVIEW-2) inside a branch, a bracket and a loop too, each in the room that is
  // left to it; a long label goes on in the next line of its box. Until then a | made the whole of it smaller, and a label ended with …)
  // n.tag: the words of a bracket in the diagram in words
  function rrDiagram(tree, parts, room) {
    const color = new Map();
    parts.forEach((pt, j) => pt.forEach((n) => color.set(n, j)));
    const src = (n) => (tree.chars ? tree.chars.slice(n.p0, n.p1).join('') : rxShow(n));
    const GAP = 10, ARC = 10, LEFT = 24, NARROW = 84, most = Math.max(120, (room || 340) - 60); // (most: the widest row)
    const line = (g, d) => g.append(svg('path', { d, class: 'rr-l' }));
    const litT = (m) => { const c = String.fromCodePoint(m.s[0][0]); return m.ch === ' ' ? '␣' : /[\p{C}\p{Z}]/u.test(c) ? rxShow(m) : c; }; // (a tab as \t: until 2.5.1 an empty box)
    const box = (label, col, round, title, W, id) => { // (id: the box of the screen "Build" that it is)
      const l = rrLines(label, Math.max(NARROW, W) - 16), w = Math.max(26, ...l.map((x) => rrW(x) + 16)), h = 24 + 16 * (l.length - 1);
      return { w, up: h / 2 + 1, down: h / 2 + 1, draw: (g, x, y) => {
        g.append(svg('rect', { x, y: y - h / 2, width: w, height: h, rx: round ? 12 : 4, class: 'rr-box' + (col >= 0 ? ' rr-p' + (col % 8) : ''), 'data-p': col >= 0 ? String(col) : undefined, 'data-id': id === undefined ? undefined : String(id) }, title ? svg('title', {}, title) : null));
        const y0 = y + 5 - 8 * (l.length - 1);
        g.append(l.length === 1 ? svg('text', { x: x + w / 2, y: y0, class: 'rr-t', 'text-anchor': 'middle' }, label) : svg('text', { x: x + w / 2, y: y0, class: 'rr-t', 'text-anchor': 'middle' }, ...l.map((t, k) => svg('tspan', { x: x + w / 2, y: y0 + 16 * k }, t))));
      } };
    };
    const wide = (r) => r.reduce((n, l) => n + l.w, 0) + GAP * (r.length - 1), top = (r) => Math.max(13, ...r.map((l) => l.up)), under = (r) => Math.max(13, ...r.map((l) => l.down));
    const rowsOf = (L, W) => { const rows = [[]]; for (const l of L) { const r = rows[rows.length - 1]; if (r.length && wide(r.concat(l)) > W) rows.push([l]); else r.push(l); } return rows; };
    const drawRow = (g, r, x, y) => { r.forEach((l, i) => { if (i) { line(g, `M${x},${y} H${x + GAP}`); x += GAP; } l.draw(g, x, y); x += l.w; }); return x; };
    // the rows one under another: each goes on from the right edge X back to the left one (x0) and into the next; the place of the last one
    const drawRows = (g, rows, x0, left, X, y) => {
      let x = left;
      rows.forEach((r, k) => {
        x = drawRow(g, r, left, y);
        if (k === rows.length - 1) return;
        // the way to the next row: right, down, back under this row (with an arrow) and down again
        const at = y + under(r) + ARC, next = at + ARC + Math.max(ARC, top(rows[k + 1]));
        line(g, `M${x},${y} H${X - ARC} Q${X},${y} ${X},${y + ARC} V${at - ARC} Q${X},${at} ${X - ARC},${at} H${x0 + ARC} Q${x0},${at} ${x0},${at + ARC} V${next - ARC} Q${x0},${next} ${x0 + ARC},${next} H${left}`);
        const m = (X + x0) / 2;
        g.append(svg('path', { d: `M${m + 4},${at - 4} L${m - 1},${at} L${m + 4},${at + 4}`, class: 'rr-l' }));
        y = next;
      });
      return [x, y];
    };
    const highOf = (rows) => rows.reduce((h, r, k) => h + (k ? 2 * ARC + Math.max(ARC, top(r)) : 0) + (k < rows.length - 1 ? under(r) : 0), 0); // (from the first line to the last)
    // the parts one after another, the characters side by side in one box
    const items = (n, col) => {
      const all = [], flat = (m) => { if (m.t === 'cat') { flat(m.a); flat(m.b); } else all.push(m); };
      flat(n);
      const ls = [];
      for (const m of all) {
        const c2 = color.has(m) ? color.get(m) : col, last = ls[ls.length - 1];
        if (m.t === 'set' && m.ch !== undefined && last && last.lit !== undefined && last.col === c2) { last.lit += litT(m); continue; }
        ls.push(m.t === 'set' && m.ch !== undefined ? { lit: litT(m), col: c2 } : { m, col: c2 });
      }
      return ls.map((x) => (W) => (x.lit !== undefined ? box(x.lit, x.col, false, null, W) : lay(x.m, x.col, W)));
    };
    const TAG = (n) => (n.tag !== undefined ? n.tag : n.t === 'cond' ? '(?' + (n.c.look ? src(n.c.look) : '(' + src(n.c).replace(/^\(|\)$/g, '') + ')') + ')' : n.t === 'define' ? 'DEFINE' : n.reset ? '(?|)' : n.t === 'look' ? '(?' + (n.behind ? '<' : '') + (n.neg ? '!' : '=') + ')' : n.t === 'atom' ? (n.poss ? T('t.possessive.5888d8', 'possessive', '強欲') : '(?>)') : n.cap ? '$' + n.cap : null);
    const tagW = (t) => Array.from(t).reduce((w, c) => w + (c.codePointAt(0) > 0x2e80 ? 10.5 : 6), 0);
    // W: the room there is for it
    const lay = (n, col, W) => {
      if (color.has(n)) col = color.get(n);
      switch (n.t) {
        case 'set': return box(n.ch !== undefined ? (n.ch === ' ' ? '␣' : String.fromCodePoint(n.s[0][0])) : src(n), col, n.ch === undefined, rxSay(tree, [n]), W);
        // ((D-263) a part as a whole, called by its words: the diagram of the screen "Build")
        case 'word': return box(n.text, col, true, n.text, W, n.id);
        case 'eps': return box('ε', col, true, null, W);
        case 'empty': return box('∅', col, true, null, W);
        case 'bol': case 'eol': case 'wb': case 'nwb': case 'bref': case 'call': case 'keep': case 'gc': case 'gpos': case 'verb': return box(src(n), col, true, rxSay(tree, [n]), W);
        case 'cat': {
          const f = items(n, col);
          let L = f.map((x) => x(W));
          if (wide(L) <= W || L.length === 1) return { w: wide(L), up: top(L), down: under(L), draw: (g, x, y) => { drawRow(g, L, x, y); } };
          // (several rows inside a branch, a bracket or a loop: in at the left of the first, out at the right of it, back up from the last)
          const inW = Math.max(NARROW, W - 46); L = f.map((x) => x(inW));
          const rows = rowsOf(L, inW), R = Math.max(...rows.map(wide)), h = highOf(rows);
          return { w: R + 46, up: top(rows[0]), down: h + under(rows[rows.length - 1]), draw: (g, x, y) => {
            line(g, `M${x},${y} H${x + 16}`);
            const X = x + 16 + R + ARC, [x1, y1] = drawRows(g, rows, x + 4, x + 16, X, y), Z = X + 12;
            if (rows.length === 1) line(g, `M${x1},${y1} H${x + R + 46}`); else line(g, `M${x1},${y1} H${Z - ARC} Q${Z},${y1} ${Z},${y1 - ARC} V${y + ARC} Q${Z},${y} ${Math.min(Z + ARC, x + R + 46)},${y} H${x + R + 46}`);
          } };
        }
        case 'or': {
          const bs = [], flat = (m) => { if (m.t === 'or') { flat(m.a); flat(m.b); } else bs.push(m); };
          flat(n);
          const L = bs.map((b) => lay(b, col, Math.max(NARROW, W - 4 * ARC))), inner = Math.max(...L.map((l) => l.w)), w = inner + 4 * ARC;
          const ys = [0];
          for (let k = 1; k < L.length; k++) ys.push(ys[k - 1] + L[k - 1].down + 8 + L[k].up);
          return { w, up: L[0].up, down: ys[ys.length - 1] + L[L.length - 1].down, draw: (g, x, y) => {
            L.forEach((l, k) => {
              const by = y + ys[k];
              if (k === 0) line(g, `M${x},${y} H${x + 2 * ARC}`); else line(g, `M${x},${y} Q${x + ARC},${y} ${x + ARC},${y + ARC} V${by - ARC} Q${x + ARC},${by} ${x + 2 * ARC},${by}`);
              l.draw(g, x + 2 * ARC, by);
              line(g, `M${x + 2 * ARC + l.w},${by} H${x + 2 * ARC + inner}`);
              if (k === 0) line(g, `M${x + 2 * ARC + inner},${y} H${x + w}`); else line(g, `M${x + 2 * ARC + inner},${by} Q${x + 3 * ARC + inner},${by} ${x + 3 * ARC + inner},${by - ARC} V${y + ARC} Q${x + 3 * ARC + inner},${y} ${x + w},${y}`);
            });
          } };
        }
        case 'grp': case 'look': case 'atom': case 'cond': case 'define': {
          if (n.kind === '\\R') return box('\\R', col, true, rxSay(tree, [n]), W);
          const tag = TAG(n), a = n.t === 'cond' ? { t: 'or', a: n.a, b: n.b || { t: 'eps' } } : n.a;
          if (!tag) return lay(a, col, W);
          const L = lay(a, col, Math.max(NARROW, W - 12)), tl = rrLines(tag, Math.max(L.w, W - 20, NARROW)), w = Math.max(L.w + 12, ...tl.map((t) => tagW(t) + 14)), th = 11 * (tl.length - 1), x1 = 6 + (w - 12 - L.w) / 2;
          return { w, up: L.up + 17 + th, down: L.down + 6, draw: (g, x, y) => { line(g, `M${x},${y} H${x + x1}`); L.draw(g, x + x1, y); line(g, `M${x + x1 + L.w},${y} H${x + w}`); g.append(svg('rect', { x: x + 2, y: y - L.up - 5, width: w - 4, height: L.up + L.down + 9, rx: 6, class: 'rr-grp' + (n.t !== 'grp' ? ' rr-look' : '') })); tl.forEach((t, k) => g.append(svg('text', { x: x + 6, y: y - L.up - 8 - 11 * (tl.length - 1 - k), class: 'rr-gn' }, t))); } };
        }
        case 'star': case 'rep': {
          const L = lay(n.a, col, Math.max(NARROW, W - 4 * ARC));
          const min = n.t === 'star' ? 0 : n.min, max = n.t === 'star' ? Infinity : n.max;
          const loop = max > 1, skip = min === 0;
          const label = n.t === 'star' || (min === 1 && max === Infinity) || (min === 0 && max === 1) ? '' : min === max ? TF('t.times.72f0ed', '{0} times', '{0} 回', min) : max === Infinity ? TF('t.or-more-times.ebbd5d', '{0} or more times', '{0} 回以上', min) : TF('t.to-times.d6344f', '{0} to {1} times', '{0}〜{1} 回', min, max);
          const w = L.w + 4 * ARC + Math.max(0, rrW(label) - L.w);
          const bx = (w - L.w) / 2;
          return { w, up: L.up + (skip ? 16 : 0), down: L.down + (loop ? 16 : 0) + (label ? 14 : 0), draw: (g, x, y) => {
            line(g, `M${x},${y} H${x + bx}`); L.draw(g, x + bx, y); line(g, `M${x + bx + L.w},${y} H${x + w}`);
            if (loop) { const ly = y + L.down + 8; line(g, `M${x + bx + L.w},${y} Q${x + bx + L.w + ARC},${y} ${x + bx + L.w + ARC},${y + ARC} V${ly - 4} Q${x + bx + L.w + ARC},${ly} ${x + bx + L.w},${ly} H${x + bx} Q${x + bx - ARC},${ly} ${x + bx - ARC},${ly - 4} V${y + ARC} Q${x + bx - ARC},${y} ${x + bx},${y}`); g.append(svg('path', { d: `M${x + w / 2 - 4},${ly - 4} L${x + w / 2 - 9},${ly} L${x + w / 2 - 4},${ly + 4}`, class: 'rr-l' })); if (label) g.append(svg('text', { x: x + w / 2, y: ly + 15, class: 'rr-n', 'text-anchor': 'middle' }, label)); }
            if (skip) { const sy = y - L.up - 8; line(g, `M${x},${y} Q${x + ARC},${y} ${x + ARC},${y - ARC} V${sy + 4} Q${x + ARC},${sy} ${x + 2 * ARC},${sy} H${x + w - 2 * ARC} Q${x + w - ARC},${sy} ${x + w - ARC},${sy + 4} V${y - ARC} Q${x + w - ARC},${y} ${x + w},${y}`); }
          } };
        }
      }
      return box('?', col, false, null, W);
    };
    const pre = tree.anchS ? box('^', -1, true, T('t.the-start-of-the-string.c4e91e', 'the start of the string', '文字列の最初'), most) : null, post = tree.anchE ? box('$', -1, true, T('t.the-end-of-the-string.9571d8', 'the end of the string', '文字列の最後'), most) : null;
    const rows = rowsOf([pre, ...(tree.t === 'cat' ? items(tree, -1).map((x) => x(most)) : [lay(tree, -1, most)]), post].filter(Boolean), most);
    const X = LEFT + Math.max(...rows.map(wide)) + 2 * ARC; // (where a row turns back)
    const s = svg('svg', { class: 'it-rr', role: 'img', 'aria-label': T('t.railroad-diagram-of-the.48fb47', 'Railroad diagram of the expression', '式の構文図（線路図）') });
    const g = svg('g');
    s.append(g);
    const y = top(rows[0]) + 10;
    g.append(svg('circle', { cx: 8, cy: y, r: 4, class: 'rr-end' }));
    line(g, `M12,${y} H${LEFT}`);
    const [x, yz] = drawRows(g, rows, 4, LEFT, X, y);
    line(g, `M${x},${yz} H${x + 8}`);
    g.append(svg('circle', { cx: x + 12, cy: yz, r: 4, class: 'rr-end' }));
    const W = rows.length > 1 ? X + 4 : x + 20, H = yz + under(rows[rows.length - 1]) + 10;
    s.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    s._all = [0, 0, W, H];
    return s;
  }
  // the diagram in its box: as wide as there is room, again when the room changes (the phone turned)
  function rrBox(tree, parts, p) {
    const dia = el('div', { class: 'it-dia it-rrbox' });
    let at = 0;
    const draw = () => { const room = Math.floor(diaCW(dia, p)); if (room === at) return; at = room; dia.textContent = ''; const s = rrDiagram(tree, parts, room); dia.append(s); diaFit(s, s._all); };
    dia._turned = draw;
    draw();
    // ((2.6.0) the box is not on the page yet and the width was guessed: with its own width as soon as it is there, before anything is seen. Until then it was seen too wide, with − and +, and drawn again)
    Promise.resolve().then(() => { if (dia.isConnected && dia.clientWidth) draw(); });
    return dia;
  }
  window.QIT._.conv = { rxParse, rxUnspace, rxWidth, rxShow, rxTidy, rxToNFA, subsetDFA, minimize, autoToRx, sameLang, rxCode, rxReplaceCode, rxSplitCode, rxLang, rxWhyNot, csAnd, partition, rxSets, pikeCompile, pikeRun, rxMatches, rxReplace, rxSource, rxParts, csText,
    rxMatchJobs, rxReplaceList, rxNoAuto, csFold, autoRun, autoWords, rxwStop, rxSetNodes, csNorm, csNot, csEq, CS, MAXCP, rrBox };
  // a text: a regular expression (one line, not a transition) or an automaton
  function readLang(t) {
    const x = String(t).replace(/^[\r\n]+|[\r\n]+$/g, '');
    if (!x.trim()) throw SetErr('t.type-a-regular-expression-or.ea2729', 'Type a regular expression or an automaton', '正規表現かオートマトンを入れてください');
    if (!/^\s*\(\?[a-zA-Z]*x/.test(x) && (/\n/.test(x) || /^(start|accept|δ|delta)\b/i.test(x) || /^[\p{L}\p{N}_]+\s+\S+\s+[\p{L}\p{N}_]+$/u.test(x) && !/[[\\(){}*+?|.]/.test(x) || /^\S+\s*-\S*->\s*\S+$/.test(x))) return { kind: 'auto', A: autoParse(x) };
    return { kind: 'rx', tree: rxParse(x) };
  }
  // two languages over the same classes of characters (an automaton's symbols are then characters)
  function rxPair(L1, L2, search) {
    const sets = [];
    for (const L of [L1, L2]) {
      if (L.kind === 'rx') sets.push(...rxSets(L.tree));
      else { if (L.A.S.some((a) => Array.from(a).length !== 1)) throw SetErr('t.to-compare-with-a-regular.8cd089', 'To compare with a regular expression, the symbols of the automaton must be characters', '正規表現と比べるときは、オートマトンの記号は 1 文字にしてください'); for (const a of L.A.S) sets.push([[a.codePointAt(0), a.codePointAt(0)]]); }
    }
    if (search) sets.push(CS.all);
    for (const L of [L1, L2]) if (L.kind === 'rx') { const ws = rxWS(L.tree); if (ws) sets.push(ws); }
    const P = partition(sets);
    const mk = (L) => {
      // ((2.0.0, 25) the ε of ^ $ \b \B: compared as the DFA of the subsets)
      if (L.kind === 'rx') { const N = rxToNFA(L.tree, P, search); return N.cond ? subsetDFA(N).A : N; }
      const d = new Map(L.A.K.map((q) => [q, new Map(Array.from(L.A.d.get(q)).map(([a, l]) => [a === '' ? '' : P.of(a.codePointAt(0)), l]))]));
      return { K: L.A.K, S: L.A.S.map((a) => P.of(a.codePointAt(0))).sort(), d, q0: L.A.q0, F: L.A.F, P };
    };
    return [mk(L1), mk(L2)];
  }
  const autoText = (A0) => ['start ' + A0.q0, 'accept ' + A0.K.filter((q) => A0.F.has(q)).join(' ')].concat(...A0.K.map((p) => [].concat(...Array.from(A0.d.get(p).entries()).map(([a, l]) => l.map((q) => p + ' ' + (a === '' ? 'ε' : a) + ' ' + q))))).join('\n');
  const RX_EX = () => [
    [T('t.phone-number.8961d3', 'Phone number', '電話番号'), { a: '0\\d{1,4}-\\d{1,4}-\\d{4}', t: '03-1234-5678\n090-1234-5678\n0120-12-3456\n03-1234-567\n3-1234-5678', find: false }],
    [T('t.postal-code.d7432c', 'Postal code', '郵便番号'), { a: '\\d{3}-\\d{4}', t: '〒123-4567 Tokyo\nNo code here\n1234-567 and 765-4321', find: true }],
    [T('t.date.eb9a4b', 'Date', '日付'), { a: '(\\d{4})-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])', t: '2026-12-06\n2026-13-01\n2026-02-30\n26-12-06', find: false, r: '$3/$2/$1' }],
    [T('t.e-mail-the-shape.3b7e54', 'E-mail (format only)', 'メール（形）'), { a: '[\\w.+-]+@[\\w-]+(\\.[\\w-]+)+', t: 'taro.yamada@example.com\nname+tag@mail.example.co.jp\nname@localhost\n@example.com', find: false }],
    ['(a|b)*abb', { a: '(a|b)*abb', t: 'abb\naabb\nbabb\nabab\nab', find: false }]
  ];
  tools.regex = function (arg) {
    const p = toolPanel('regex', T('t.regular-expressions.3172c4', 'Regular expressions', '正規表現'), (p) => {
      const sv = kept('regex') || {};
      const ex0 = RX_EX()[0][1];
      const [rA, inA] = field(T('t.regular-expression.cdfc76', 'Regular expression', '正規表現'), sv.a !== undefined ? sv.a : ex0.a, { multi: true, rows: 2, ph: '\\d{3}-\\d{4}' });
      const signs = signRow(inA, [['|', T('t.or.175835', 'or', 'または')], ['*', T('t.0-or-more-times.d6657f', '0 or more times', '0 回以上')], ['+', T('t.1-or-more-times.35d771', '1 or more times', '1 回以上')], ['?', T('t.0-or-1-time.63d126', '0 or 1 time', '0 回か 1 回')], ['( )', T('t.parentheses.3d4beb', 'parentheses', 'かっこ')],
        ['[ ]', T('t.one-of-the-characters.dd63c2', 'one of the characters', 'どれか 1 文字')], ['\\d', T('t.a-digit.7d0468', 'a digit', '数字')], ['.', T('t.any-character.5959d2', 'any character', '任意の 1 文字')], ['{ }', T('t.a-count.aba0b4', 'a count', '回数')], ['ε', T('t.the-empty-string.13e46a', 'the empty string', '空文字列')]]);
      let find = sv.find !== undefined ? !!sv.find : !!ex0.find;
      const kindRow = el('div', { class: 'it-ex', role: 'radiogroup', 'aria-label': T('t.how-to-match.a418b3', 'How to match', '合わせ方') });
      const kinds = () => { kindRow.textContent = ''; for (const [k, label] of [[false, build ? T('t.all-of-it-has-this-form.1feb2a', 'All of it has this form', '全部がこの形') : T('t.the-whole-string.1a43dd', 'The whole string', '文字列全体')], [true, build ? T('t.look-for-it-in-a-text.8d5663', 'Look for it in a text', '文章の中から探す') : T('t.find-in-the-string.2fd949', 'Find in the string', '文字列の中で探す')]]) kindRow.append(A.tapButton({ class: 'chip it-kindc' + (k === find ? ' on' : ''), type: 'button', role: 'radio', 'aria-checked': String(k === find), text: label }, () => { find = k; kinds(); run(); })); };
      const msg = msgEl();
      const readOut = el('div', { class: 'it-live' }), pasteOut = el('div', { class: 'it-rxpaste' });
      // the strings to try (one a line): ✓ or ✗ and the parts in their colours; a tap runs the automaton on the line
      const [rT, inT] = field(T('t.strings-to-try-one-a-line.04516b', 'Strings to try (one per line)', '試す文字列（1 行に 1 つ）'), sv.t !== undefined ? sv.t : ex0.t, { multi: true, rows: 4 });
      const linesOut = el('div', { class: 'it-rxlines it-live', 'aria-live': 'polite' });
      const matchOut = el('div', { class: 'it-live' });
      const [rR, inR] = field(T('t.replace-with-1-2-the-groups.e5242f', 'Replace with ($1, $2 … the groups; $& the match)', '置き換える文字（$1, $2 … かっこの中、$& 一致した所）'), sv.r !== undefined ? sv.r : '', { ph: '$2-$1' });
      const replOut = el('div', { class: 'it-live' });
      const splitOut = el('div', { class: 'it-live' });
      const splitFold = fold(T('t.split.fc8230', 'Split', '分ける'), false, el('div', { class: 'it-note', text: T('t.each-line-is-cut-where-the.c5550e', 'Each line is cut where the expression matches; what matches is left out.', '合った所で 1 行ずつ切り分けます。合った所の文字は入りません。') }), splitOut);
      const codeOut = el('div', { class: 'it-live' });
      const steps = el('div', { class: 'it-ex', role: 'tablist', 'aria-label': T('t.finite-automaton.87c731', 'Finite automaton', '有限オートマトン') });
      const autoOut = el('div', { class: 'it-live' });
      const [rB, inB] = field(T('t.same-language-as-optional.c2b275', 'Same language as (optional)', '同じ言語か調べる相手（任意）'), sv.b !== undefined ? sv.b : '', { multi: true, rows: 1, ph: '(a|b)*a(b|ε)b' });
      const cmpOut = el('div', { class: 'it-live' });
      const hint = el('div', { class: 'form-hint', text: T('t.as-in-programs-abc-a-z-0-9-d.dae72c', 'As in programs: [abc] [a-z] [^0-9], \\d \\w \\s (and \\D \\W \\S), . (any character but a new line), {3} {2,5} {2,} {,5}, \\ before a sign, ^ $ \\b \\B, ( ) (?: ) (?<name> ), *? +? (as few as can be); \\p{L} \\p{Script=Greek}, [[:alpha:]], (?i) (?i: ) (?s) (?m), \\Q…\\E, \\x{61}, \\R; look-ahead and look-behind (?= ) (?! ) (?<= ) (?<! ), back references \\1 \\k<name>, (?> ) and a++. The exam’s | * + ? ( ) ε stay. A space is a character. What JavaScript has means what it means there; what it has not, as in Python, Java and PCRE. Look-around, back references and (?> ) are matched by the RegExp of the page, stopped after 2 seconds; the rest takes the time of the length.',
        'プログラムと同じ書き方：[abc] [a-z] [^0-9]、\\d \\w \\s（と \\D \\W \\S）、.（改行以外の 1 文字）、{3} {2,5} {2,} {,5}、記号の前の \\、^ $ \\b \\B、( ) (?: ) (?<名前> )、*? +?（できるだけ少なく）、\\p{L} \\p{Script=Greek}、[[:alpha:]]、(?i) (?i: ) (?s) (?m)、\\Q…\\E、\\x{61}、\\R、先読み・後読み (?= ) (?! ) (?<= ) (?<! )、後方参照 \\1 \\k<名前>、(?> ) と a++。試験の | * + ? ( ) ε もそのまま。空白も文字です。JavaScript にある書き方は JavaScript の意味、ない書き方は Python・Java・PCRE の意味で読みます。先読み・後読み・後方参照・(?> ) はページの RegExp で照合し、2 秒で止めます。ほかは長さに比例する時間で終わります。') });
      let mode = sv.mode || 'nfa';
      const MODES = [['nfa', T('t.nfa-thompson.aa2702', '→ NFA (Thompson)', '→ NFA（トンプソン法）')], ['dfa', T('t.nfa-dfa-subsets.f3c94d', 'NFA → DFA (subsets)', 'NFA → DFA（部分集合構成法）')], ['min', T('t.smallest-dfa.05bcf1', 'Smallest DFA', '最小の DFA')], ['rx', T('t.regular-expression.25c05a', '→ regular expression', '→ 正規表現')]];
      const chips = () => { steps.textContent = ''; for (const [k, label] of MODES) steps.append(A.tapButton({ class: 'chip it-mode' + (k === mode ? ' on' : ''), type: 'button', role: 'tab', 'aria-selected': String(k === mode), text: label }, () => { mode = k; chips(); run(); })); };
      let view = null, word = sv.word || '';
      const save = () => keep('regex', Object.assign({ a: inA.value, t: inT.value, r: inR.value, b: inB.value, mode, find, word }, bld ? { build, good: bld.good(), bad: bld.bad(), tried: bld.tried() } : null, build ? { rx: rxText } : null));
      // ((2.6.0, D-260) the screen "Build": the parts and the examples (it-rxb.js, it-rxbui.js, read when it is first chosen); the same expression,
      // the same matching and all that is below for both. rxText: an expression that the parts wrote, read as one whatever its characters)
      let bld = null, build = false, rxText = null;
      const buildBox = el('div'), kindAt = el('div'), lowAt = el('div'), low = el('div'), typeRow = el('div'), typeTests = el('div'), typeRow2 = el('div');
      const lookRow = el('div', { class: 'it-ex', role: 'radiogroup', 'aria-label': T('t.how-to-write-it.341711', 'How to write it', '書き方') });
      const moreFold = fold(T('t.other-tools-replace-compare.125778', 'Other tools (replace, compare, automata)', 'ほかの道具（置き換え・比べる・図など）'), false);
      const looks = () => { lookRow.textContent = ''; for (const [k, label] of [[true, T('t.build.bbd80c', 'Build', '組み立てる')], [false, TC('write', 't.type.3deb74', 'Type', '文字で打つ')]]) lookRow.append(A.tapButton({ class: 'chip it-look' + (k === build ? ' on' : ''), type: 'button', role: 'radio', 'aria-checked': String(k === build), text: label }, () => setBuild(k))); };
      const putBuild = (g, b) => { build = true; looks(); kinds(); for (const x of [typeRow, typeTests, typeRow2, readOut]) x.hidden = true; buildBox.hidden = false; bld.kindSlot.append(kindRow); moreFold.append(low); if (g !== undefined) bld.setLines(g, b); if (/^\s*$/.test(inA.value)) bld.clear(); else bld.load(inA.value); run(); };
      function setBuild(on, g, b) {
        if (!on) { build = false; looks(); kinds(); for (const x of [typeRow, typeTests, typeRow2, readOut]) x.hidden = false; buildBox.hidden = true; kindAt.append(kindRow); lowAt.append(low); moreFold.hidden = true; run(); return; }
        if (bld) { putBuild(g, b); return; }
        // (the strings tried so far: those that match now should, the others should not)
        const now = () => { try { const t = rxParse(inA.value); if (t.js) return null; const M = pikeCompile(t), l = inT.value.split('\n').filter((x) => x !== ''), y = l.map((x) => rxMatches(M, x, !find, 1).list.length > 0); return [l.filter((x, j) => y[j]).join('\n'), l.filter((x, j) => !y[j]).join('\n')]; } catch (e) { return null; } };
        // (chosen twice while the files are read: made once)
        const make = () => {
          if (bld) { putBuild(g, b); return; }
          const ex = g !== undefined ? [g, b] : sv.good !== undefined ? [sv.good, sv.bad] : now() || ['', ''];
          bld = window.QIT._.rxb.mount({ panel: p, find: () => find, setFind: (v) => { find = !!v; window.QIT._.rxb.search = find; kinds(); }, set: (t) => { inA.value = t; rxText = t; p.autoPos = null; run(); }, setRepl: (t) => { inR.value = t; run(); }, repl: () => inR.value, hold: () => run(), rerun: () => run(), save: () => save(), empty: (none) => { moreFold.hidden = none || !build; } }, { good: ex[0], bad: ex[1], tried: sv.tried });
          buildBox.append(bld.node); outs.push(...bld.outs);
          putBuild();
        };
        rxFiles().then(make).catch((e) => { msg.textContent = errText(e); });
      }
      let rxGen = 0;
      const outs = [readOut, linesOut, matchOut, replOut, splitOut, codeOut, autoOut, cmpOut];
      const run = A.answersOf(() => outs, () => {
        if (build) inT.value = bld.lines().join('\n');
        save();
        const gen = ++rxGen;
        if (rxwJob) rxwStop();
        msg.textContent = '';
        for (const o of [readOut, pasteOut, linesOut, matchOut, replOut, splitOut, codeOut, autoOut, cmpOut]) o.textContent = '';
        let L;
        if (build && bld.holding()) { bld.update(null); return; }
        try { L = build || rxText === inA.value ? { kind: 'rx', tree: rxParse(inA.value) } : readLang(inA.value); } catch (e) { msg.textContent = errText(e); return; }
        // (what only the RegExp of the page matches: one job at a time, the builder's after the lines')
        if (build && !L.tree.js) bld.update(L.tree, () => gen === rxGen);
        try {
          if (L.kind === 'rx') {
            const tree = L.tree, parts = rxParts(tree), M = { G: tree.groups || 0, base: 2 * ((tree.groups || 0) + 1) };
            const partSrc = (pt) => tree.chars.slice(pt[0].p0, pt[pt.length - 1].p1).join('');
            // ((SCREENS 01) "the whole string": what to paste elsewhere so that it means the same there)
            const RB = window.QIT._.rxb; let put = ''; if (!build && !find && RB && RB.copied) try { put = RB.copied(RB.read(tree.src), false); } catch (e) { put = ''; }
            if (put && put !== tree.src) pasteOut.append(el('span', { text: T('t.to-paste-it-elsewhere.c3ba22', 'To paste it elsewhere:', 'ほかへ貼る時の式：') }), el('code', { text: put }), A.tapButton({ class: 'chip', type: 'button', text: T('t.copy.af74f7', 'Copy', 'コピー'), 'aria-label': T('t.copy.af74f7', 'Copy', 'コピー') + ': ' + put }, () => { A.copyText(put); A.toast(T('t.copied.8e3df4', 'Copied', 'コピーしました'), 1200); }));
            const notes = [];
            if (/ /.test(tree.src)) notes.push(T('t.the-spaces-are-characters-as.a76818', 'The spaces are characters (as in programs).', '空白も文字として読んでいます（プログラムと同じ）。'));
            readOut.append(block(T('t.how-it-reads.3dff2c', 'How it reads', '読み方'), rrBox(tree, parts, p),
              ...(window.QIT._.rxb && window.QIT._.rxb.meanOf ? [table([T('t.part.88be9d', 'Part', '部品'), T('t.meaning.19cd7d', 'Meaning', '意味')], (window.QIT._.rxb.rowsOf(tree.src, parts.length) || parts.map((pt, j) => [partSrc(pt), j, rxSay(tree, pt)])).map(([t, j, w]) => [el('span', { class: 'rr-chip' + (j === undefined ? '' : ' rr-p' + (j % 8)) + (Array.from(t).length <= 7 ? ' rxm-nb' : ''), text: t }), w]), { cls: 'it-mean' })] : []),
              ...notes.map((t) => el('div', { class: 'it-note', text: t }))));
            // the strings tried
            const lines = inT.value.split('\n').map((x) => x.replace(/\r$/, '')).filter((x) => x !== '').slice(0, RX_LINES);
            const texts = lines.map((line) => (Array.from(line).length > RX_LINE ? Array.from(line).slice(0, RX_LINE).join('') : line));
            // ((2.0.0, 25) the matches: at once by the Pike machine, or later by the RegExp of the page (look-around, back references, …))
            const render = (res, reps) => {
              const all = [];
              let okN = 0;
              lines.forEach((line, li) => {
                const long = Array.from(line).length > RX_LINE;
                const text = texts[li];
                const r = res[li];
                const ok = r.list.length > 0;
                if (ok) okN++;
                const col = new Array(r.cps.length).fill(-2);
                for (const m of r.list) {
                  for (let k = m.s; k < m.e; k++) col[k] = -1;
                  parts.forEach((pt, j) => { const s0 = m.caps[M.base + 2 * j], e0 = m.caps[M.base + 2 * j + 1]; if (s0 >= 0 && e0 >= 0) for (let k = s0; k < e0; k++) col[k] = j; });
                  all.push({ li, m, cps: r.cps });
                }
                const segs = [];
                for (let k = 0; k < r.cps.length; k++) { const c = col[k]; if (segs.length && segs[segs.length - 1].c === c) segs[segs.length - 1].t += String.fromCodePoint(r.cps[k]); else segs.push({ c, t: String.fromCodePoint(r.cps[k]) }); }
                const b = A.tapButton({ class: 'it-rxline' + (ok ? ' ok' : ' ng'), type: 'button', 'aria-label': (ok ? T('t.matches.ee2dbd', 'Matches', '合う') : T('t.does-not-match.3c0ba3', 'Does not match', '合わない')) + ': ' + line }, () => {
                  for (const x of linesOut.querySelectorAll('.it-rxline')) x.classList.remove('sel');
                  b.classList.add('sel');
                  word = text; save();
                  if (view && view._setWord) { view._setWord(text, true); try { view.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { } }
                });
                b.append(el('span', { class: 'it-rxmark', text: ok ? '✓' : '✗' }), el('span', { class: 'it-rxtext' }, ...(segs.length ? segs.map((sg) => el('span', { class: sg.c >= 0 ? 'rr-s rr-p' + (sg.c % 8) : sg.c === -1 ? 'rr-s rr-m' : '', text: sg.t })) : [el('span', { class: 'it-rxempty', text: T('t.empty.48b2f0', '(empty)', '（空）') })])),
                  ...(find && r.list.length > 1 ? [el('span', { class: 'it-rxn', text: TF('t.matches.fec411', '{0} matches', '{0} か所', r.list.length) })] : []));
                linesOut.append(b);
                if (long) linesOut.append(el('div', { class: 'it-note', text: TF('t.up-to-characters-a-line-the.2ce5d1', 'Up to {0} characters per line: the rest is left out', '1 行は {0} 文字までです（残りは使いません）', RX_LINE) }));
              });
              if (lines.length) linesOut.append(el('div', { class: 'it-note', text: TF('t.of-lines-match-tap-a-line-to.9a6fb8', '{0} of {1} lines match. Tap a line to run it on the automaton.', '{1} 行のうち {0} 行が合います。行をタップするとオートマトンで動かします。', okN, lines.length) }));
              const marks = () => lines.map((line, li) => (res[li].list.length ? '✓ ' : '✗ ') + line);
              const str2 = (cps, a, b) => (a < 0 || b < 0 ? '' : String.fromCodePoint(...cps.slice(a, b)));
              if (lines.length) linesOut.append(answerBar({ tool: 'regex', input: () => tree.src + (find ? ' (' + T('t.find.ded8da', 'find', '探す') + ')' : ''), text: () => [tree.src].concat(marks()).join('\n'), answer: () => TF('t.of-lines-match.5d13f7', '{0} of {1} lines match', '{1} 行のうち {0} 行が合う', okN, lines.length),
                state: () => ({ a: inA.value, t: inT.value, r: inR.value, b: inB.value, mode, find }), title: T('t.regular-expression.cdfc76', 'Regular expression', '正規表現'), memo: () => ['# ' + tree.src].concat(marks().map((l) => '# ' + l)),
                table: all.length ? () => ({ head: [T('t.line.ea9676', 'Line', '行'), TC('text', 't.position.cf1c85', 'Position', '位置'), T('t.match.033520', 'Match', '一致')].concat(Array.from({ length: M.G }, (x, g) => '$' + (g + 1))), rows: all.slice(0, 2000).map(({ li, m, cps }) => [String(li + 1), String(m.s + 1), str2(cps, m.s, m.e)].concat(Array.from({ length: M.G }, (x, g) => str2(cps, m.caps[2 * g + 2], m.caps[2 * g + 3])))), title: tree.src, name: 'matches' }) : null }));
              // every match: a table (and CSV)
              if (all.length) {
                const head = [T('t.line.ea9676', 'Line', '行'), TC('text', 't.position.cf1c85', 'Position', '位置'), T('t.match.033520', 'Match', '一致')].concat(Array.from({ length: M.G }, (x, g) => '$' + (g + 1)));
                const str = (cps, a, b) => (a < 0 || b < 0 ? '' : String.fromCodePoint(...cps.slice(a, b)));
                const rows = all.slice(0, 500).map(({ li, m, cps }) => [String(li + 1), String(m.s + 1), str(cps, m.s, m.e)].concat(Array.from({ length: M.G }, (x, g) => str(cps, m.caps[2 * g + 2], m.caps[2 * g + 3]))));
                const csv = [head].concat(rows).map((r) => r.map((c) => (/[",\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c)).join(',')).join('\n');
                matchOut.append(fold(TF('t.every-match.4e24b0', 'Every match ({0})', 'すべての一致（{0} 件）', all.length), find, table(head, rows, { cls: 'it-matches' }),
                  A.tapButton({ class: 'btn', type: 'button', text: T('t.copy-as-csv.3f40e7', 'Copy as CSV', 'CSV でコピー') }, () => { A.copyText(csv); A.toast(T('t.copied.8e3df4', 'Copied', 'コピーしました'), 1200); })));
              }
              // replacing
              if (inR.value !== '' && lines.length) {
                const rows = lines.slice(0, 200).map((line, li) => { const r = rxReplaceList(reps[li].list, reps[li].cps, inR.value, tree.names, M.G); return [String(li + 1), line, r.text, String(r.n)]; });
                replOut.append(table([T('t.line.ea9676', 'Line', '行'), T('t.before.74f396', 'Before', '前'), T('t.after.79ba5e', 'After', '後'), T('t.replaced.05033a', 'Replaced', '置換数')], rows, { cls: 'it-repl' }), fold(T('t.in-programs.24ed31', 'In programs', 'プログラムで'), false, codeBlock(rxReplaceCode(tree, inR.value))));
              }
              // cut where it matches
              if (reps && lines.length) {
                const rows = lines.slice(0, 200).map((line, li) => { const c = reps[li].cps, out = []; let at = 0; for (const m of reps[li].list) { if (m.e === m.s && (m.s === 0 || m.s === c.length)) continue; out.push(String.fromCodePoint(...c.slice(at, m.s))); at = m.e; } out.push(String.fromCodePoint(...c.slice(at))); return [String(li + 1), el('span', { class: 'it-ex it-cuts' }, ...out.slice(0, 200).map((t) => el('span', { class: 'it-cut' + (t ? '' : ' it-rxempty'), text: t || T('t.empty.48b2f0', '(empty)', '（空）') }))), String(out.length)]; });
                splitOut.append(table([T('t.line.ea9676', 'Line', '行'), T('t.the-pieces.e59531', 'The pieces', '分けた物'), T('t.how-many.503ce8', 'How many', '個数')], rows, { cls: 'it-split' }), fold(T('t.in-programs.24ed31', 'In programs', 'プログラムで'), false, codeBlock(rxSplitCode(tree))));
              }
            };
            const jobs = [{ texts, whole: !find, lim: 1000 }].concat(lines.length ? [{ texts: lines.slice(0, 200), whole: false, lim: 5000 }] : []);
            if (!tree.js) { const Mp = pikeCompile(tree); render(jobs[0].texts.map((x) => rxMatches(Mp, x, !find, 1000)), jobs[1] ? jobs[1].texts.map((x) => rxMatches(Mp, x, false, 5000)) : null); }
            else {
              const wait = el('div', { class: 'it-note it-rxwait', text: T('t.matching-with-the-regexp-of.2a9dec', 'Matching with the RegExp of the page …', 'ページの RegExp で照合しています…') });
              linesOut.append(wait);
              rxMatchJobs(tree, jobs).then((rs) => { if (gen !== rxGen) return; wait.remove(); render(rs[0], rs[1] || null); if (build) bld.update(tree, () => gen === rxGen); }, (e) => {
                if (gen === rxGen && !e.stale && build) bld.update(tree, () => gen === rxGen);
                if (gen !== rxGen || e.stale) return;
                wait.remove();
                linesOut.append(el('div', { class: 'it-note it-warn' + (e.timeout ? ' it-rxstop' : ''), role: 'alert', text: errText(e) }));
              });
            }
            codeOut.append(fold(T('t.in-programs-javascript.4d7dda', 'In programs (JavaScript, Python, Java, grep)', 'プログラムで（JavaScript・Python・Java・grep）'), false, codeBlock(rxCode(tree, find))));
          }
          // the automata ((2.0.0, 25) ^ $ \b \B drawn as ε that hold only somewhere; back references (not regular), look-around and atomic
          // groups not drawn, and said why)
          const noAuto = L.kind === 'rx' ? rxNoAuto(L.tree) : null;
          if (noAuto) { autoOut.append(el('div', { class: 'it-note it-noauto it-no-' + noAuto.kind, role: 'note', text: noAuto.text })); if (inB.value.trim()) cmpOut.append(el('div', { class: 'it-note it-noauto', role: 'note', text: noAuto.kind === 'bref' ? T('t.not-compared-an-expression.ec47ae', 'Not compared: an expression with a back reference is not a regular language.', '比べられません：後方参照のある式は正規言語ではありません。') : T('t.not-compared-the-automaton.2e16fe', 'Not compared: the automaton of this expression is not made.', '比べられません：この式のオートマトンは作っていません。') })); return; }
          let A1 = L.kind === 'rx' ? rxToNFA(L.tree, null, find) : L.A, title = L.kind === 'rx' ? T('t.nfa-by-thompson-s.f262f1', 'NFA by Thompson’s construction', 'トンプソン法の NFA') : T('t.the-automaton.4af862', 'The automaton', 'オートマトン');
          const extra = [];
          if (mode === 'dfa' || mode === 'min') {
            const D = subsetDFA(A1);
            const pv = (x) => (x === null ? T('t.start.c6ce18', '(start)', '（最初）') : x ? '\\w' : '\\W');
            extra.push(fold(T('t.subset-construction-each-set.5e2b7a', 'Subset construction: each set of NFA states a DFA state', '部分集合構成法：NFA の状態の集合を DFA の 1 つの状態に'), mode === 'dfa',
              table([T('t.dfa-state.ab4774', 'DFA state', 'DFA の状態'), D.cond ? T('t.set-of-nfa-states-with-those.f7a3ae', 'Set of NFA states (with ε; those of ^ $ \\b \\B with the next character)', 'NFA の状態の集合（ε を含む。^ $ \\b \\B の ε は次の文字を見てから）') : T('t.set-of-nfa-states-with.dee141', 'Set of NFA states (with ε)', 'NFA の状態の集合（ε を含む）')].concat(D.wordy ? [T('t.before.74f396', 'Before', '直前の文字')] : [], A1.S),
                D.rows.slice(0, 300).map((r, i) => [D.K[i], '{' + Array.from(r.from).join(', ') + '}'].concat(D.wordy ? [pv(r.prev)] : [], A1.S.map((a) => D.K[r.to[a]]))))));
            A1 = D.A; title = T('t.dfa-by-subsets.9dcd43', 'DFA by subsets', '部分集合構成法の DFA');
            if (mode === 'min') {
              const Mn = minimize(A1);
              const rr = Mn.rounds.map((b, i) => [String(i)].concat(Mn.Q.map((q) => String(b.get(q) + 1))));
              extra.push(fold(T('t.smallest-the-states-split.ac67c1', 'Smallest: the states split into groups until no group splits (the same number: the same group)', '最小化：グループが分かれなくなるまで分ける（同じ番号は同じグループ）'), true,
                Mn.Q.length <= 60 ? table([T('t.round.ec7b59', 'Round', '回')].concat(Mn.Q), rr) : null, Mn.unreachable.length ? el('div', { class: 'it-note', text: TF('t.not-reached-from-q-left-out.e9b426', 'Not reached from q₀, left out: {0}', 'q₀ から行けないので外した状態：{0}', Mn.unreachable.join(', ')) }) : null));
              A1 = Mn.A; title = TF('t.the-smallest-dfa-states.08e331', 'The smallest DFA ({0} states)', '最小の DFA（状態 {0} 個）', Mn.A.K.length);
            }
          }
          if (mode === 'rx') {
            const R = autoToRx(A1);
            autoOut.append(block(T('t.regular-expression-of-the.b63854', 'Regular expression of the automaton', 'オートマトンの正規表現'), el('div', { class: 'it-ans' }, el('span', { class: 'it-ans-v', text: rxShow(R.rx) })),
              fold(T('t.taking-the-states-away-one.3dded1', 'Taking the states away one by one (S → … → E)', '状態を 1 つずつ消す（S → … → E）'), false, table([T('t.taken-away.45d381', 'Removed state', '消した状態'), T('t.s-to-e-now.446a9e', 'S to E now', 'いまの S から E')], R.steps.map((x) => [x.q, x.rx || 'ε']))),
              fold(T('t.in-programs-javascript.4d7dda', 'In programs (JavaScript, Python, Java, grep)', 'プログラムで（JavaScript・Python・Java・grep）'), false, codeBlock(rxCode(rxParse(rxShow(R.rx)), false)))));
          }
          view = autoView(p, A1, { word, onWord: (w) => { word = w; save(); }, noCheck: true, layout: 'layers' });
          autoOut.append(...extra, block(title, view),
            A1.cond ? '' : A1.S.every((a) => Array.from(a).length === 1) && !A1.read ? A.tapButton({ class: 'btn', type: 'button', text: T('t.open-in-finite-automata.c576f7', 'Open in “Finite automata”', '「有限オートマトン」で開く') }, () => { keep('automata', { text: autoText(A1), word: '' }); A.closePanel(); window.QIT.open('automata', { state: { text: autoText(A1), word: '' } }, A); })
              : L.kind === 'rx' && L.tree && rxSets(L.tree).every((s) => s.length === 1 && s[0][0] === s[0][1]) ? A.tapButton({ class: 'btn', type: 'button', text: T('t.open-in-finite-automata.c576f7', 'Open in “Finite automata”', '「有限オートマトン」で開く') }, () => { keep('automata', { text: autoText(A1), word: '' }); A.closePanel(); window.QIT.open('automata', { state: { text: autoText(A1), word: '' } }, A); }) : '');
          // the same language
          if (inB.value.trim()) {
            const L2 = readLang(inB.value);
            const [N1, N2] = rxPair(L, L2, find);
            const r = sameLang(N1, N2);
            const w1 = autoWords(N1, 10, 400), w2 = autoWords(N2, 10, 400);
            cmpOut.append(block(T('t.same-language.846c4e', 'Same language?', '同じ言語か'), el('div', { class: 'it-ans' }, el('span', { class: 'it-ans-v', text: r === null ? T('t.yes-the-same-language.62f3b5', 'Yes: the same language', '同じ言語です') : r.unknown ? T('t.not-decided-too-many-states.8e9b82', 'Not decided (too many states)', '決められません（状態が多すぎます）') : TF('t.no-is-accepted-by-only.622a8e', 'No: “{0}” is accepted by {1} only', '違います：「{0}」は{1}だけが受理します', r.w === '' ? 'ε' : r.w, r.a1 ? T('t.the-first.7f9626', 'the first', '上') : T('t.the-second.b67cfe', 'the second', '下')) })),
              N1.P && N1.P.classes.some((c) => c.rs.length > 1 || c.rs[0][0] !== c.rs[0][1]) ? null : el('div', { class: 'it-note', text: TF('t.strings-up-to-length-10-and.7e4225', 'Strings up to length 10: {0} and {1} accepted, {2}', '長さ 10 までの文字列：上 {0} 個、下 {1} 個を受理、{2}', w1.length >= 400 ? '400+' : w1.length, w2.length >= 400 ? '400+' : w2.length, w1.join() === w2.join() ? T('t.the-same.f35b07', 'the same', '同じ') : T('t.not-the-same.9e0fed', 'not the same', '違う')) })));
          }
        } catch (e) { msg.textContent = errText(e); }
      }, 300);
      inA.addEventListener('input', () => { p.autoPos = new Map(); run(); });
      for (const i of [inT, inR, inB]) i.addEventListener('input', run);
      kinds(); chips();
      // (first: from the card of what is new: the box for an example, empty; what the user has kept here stays)
      p.setState = (st) => { if (st.a !== undefined) inA.value = st.a; if (st.first && sv.a === undefined) inA.value = ''; if (st.t !== undefined) inT.value = st.t; if (st.r !== undefined) inR.value = st.r; if (st.b !== undefined) inB.value = st.b; if (st.mode) mode = st.mode; if (st.find !== undefined) find = !!st.find; kinds(); chips(); p.autoPos = new Map(); if (st.build || build) setBuild(!!st.build, st.good, st.bad); else run(); };
      if (sv.rx !== undefined && sv.rx === inA.value) rxText = sv.rx;
      looks(); buildBox.hidden = true;
      typeRow.append(exampleRow(RX_EX(), (v) => { inA.value = v.a; inT.value = v.t; inR.value = v.r || ''; find = !!v.find; kinds(); p.autoPos = new Map(); run(); }), rA, signs);
      typeTests.append(block(T('t.try-strings.f968e6', 'Try strings', '文字列で試す'), rT, linesOut)); typeRow2.append(hint);
      low.append(readOut, typeTests, matchOut, fold(T('t.replace.a7cf7b', 'Replace', '置換'), !!inR.value, rR, replOut), splitFold, codeOut,
        block(T('t.automata.ec1073', 'Automata', 'オートマトン'), steps, autoOut), fold(T('t.compare-with-another.5ba181', 'Compare with another expression', 'ほかの式と比べる'), !!inB.value, rB, cmpOut), typeRow2);
      kindAt.append(kindRow); lowAt.append(low); moreFold.hidden = true;
      p.body.append(el('div', { class: 'it-tool' }, lookRow, typeRow, kindAt, pasteOut, msg, buildBox, lowAt, moreFold));
      p.run = run;
      // (the words of the parts: read once, then said)
      if (!(window.QIT._.rxb && window.QIT._.rxb.meanOf)) rxFiles().then(() => { if (!build) run(); }).catch(() => { /* (without them: the diagram alone) */ });
      if (sv.build) setBuild(true);
    });
    if (arg && arg.state && p.setState) p.setState(arg.state); else p.run();
    return p;
  };
  // ================================================================ 6. sequential machines (Mealy, Moore)
  // A machine: { kind: 'mealy' | 'moore', K: [states], S: [inputs], O: [outputs], d: Map(state → Map(input → state)), mo: Map(state → Map(input →
  // output)) (Mealy: the output on the transition), so: Map(state → output) (Moore: the output of the state), q0 }. Written one line each:
  // Mealy "A 0/1 B" (input 0, output 1), "A -0/1-> B", "A 0 B 1" (state, input, next, output), "δ(A, 0) = B" with "λ(A, 0) = 1";
  // Moore "A 0 B" with "out A 1" (or "λ(A) = 1", or the states written A/1); or a table: a first line "state 0 1" (Moore: "state 0 1 out"),
  // then a row a state, its cells the next state and the output (B/1, B,1 or B1) or, for Moore, the next state (and the output last).
  const MACH_MAXQ = 200, MACH_MAXS = 64, MACH_MAXO = 64, MACH_RUN = 500, MACH_ROWS = 200;
  const MNAME = /^[\p{L}\p{N}_'’]+$/u;
  const NONE = ['−', '-', '—', '–', '∅', ''];
  function machParse(text) {
    const K = [], S = [], O = [], d = new Map(), mo = new Map(), so = new Map();
    let q0 = null;
    const st = (q) => {
      q = String(q).trim();
      if (!MNAME.test(q)) throw SetErr('t.not-a-state.d05570', 'Not a state: {0}', '状態として読めません：{0}', q);
      if (K.indexOf(q) < 0) { if (K.length >= MACH_MAXQ) throw SetErr('t.up-to-states.bb5ce6', 'Up to {0} states', '状態は {0} 個までです', MACH_MAXQ); K.push(q); d.set(q, new Map()); mo.set(q, new Map()); }
      return q;
    };
    const sym = (a, list, max) => {
      a = String(a).trim();
      if (!SYMW.test(a) || Array.from(a).length > 24) throw SetErr('t.not-an-input-or-an-output-a.4f4f16', 'Not an input or an output: {0} (a word without spaces, commas, / or brackets)', '入力・出力として読めません：{0}（空白・カンマ・/・かっこを含まない語）', a);
      if (list.indexOf(a) < 0) { if (list.length >= max) throw SetErr('t.up-to-kinds-of-inputs-and-of.f23118', 'Up to {0} kinds of inputs and {1} of outputs', '入力は {0} 種類、出力は {1} 種類までです', MACH_MAXS, MACH_MAXO); list.push(a); }
      return a;
    };
    const inp = (a) => sym(a, S, MACH_MAXS), outp = (o) => sym(o, O, MACH_MAXO);
    const setO = (q, o) => { if (so.has(q) && so.get(q) !== o) throw SetErr('t.two-outputs-for-the-state.955fc6', 'Two outputs for the state {0}', '状態 {0} の出力が 2 つあります', q); so.set(q, o); };
    const setT = (p, a, q, o) => {
      const m = d.get(p);
      if (m.has(a) && m.get(a) !== q) throw SetErr('t.two-next-states-for-and-the.469b09', 'Two next states for {0} and the input {1}: a sequential machine has one', '{0} と入力 {1} の次の状態が 2 つあります（順序機械では 1 つ）', p, a);
      m.set(a, q);
      if (o !== undefined) { const mm = mo.get(p); if (mm.has(a) && mm.get(a) !== o) throw SetErr('t.two-outputs-for-and-the.6d831a', 'Two outputs for {0} and the input {1}', '{0} と入力 {1} の出力が 2 つあります', p, a); mm.set(a, o); }
    };
    // a state with its output (Moore): A/0
    const stO = (t) => { const m = /^([^/]+)\/(.+)$/.exec(t); if (m) { const q = st(m[1]); setO(q, outp(m[2])); return q; } return st(t); };
    // the input and the output of a Mealy transition: 0/1
    const io = (t) => { const m = /^([^/]+)\/(.+)$/.exec(t); return m ? [inp(m[1]), outp(m[2])] : [inp(t), undefined]; };
    let head = null; const rows = [];
    const lines = String(text).split(/\n/).map((l) => l.replace(/#.*$/, '').trim()).filter(Boolean);
    for (const l0 of lines) {
      let m, l = l0;
      if (/^[|\s:\-–—=+]+$/.test(l) && /[-–—=]/.test(l)) continue; // |---|---| of a table
      if ((m = /^(?:start|initial|開始|初期状態|初期|q₀|q0\s*=)\s*[:=]?\s*(\S+)$/iu.exec(l))) { q0 = stO(m[1]); continue; }
      if ((m = /^(?:out|output|出力)\s*[:=]?\s*([^\s:=]+)\s*[:=]?\s*(\S+)$/iu.exec(l))) { setO(st(m[1]), outp(m[2])); continue; }
      if ((m = /^(?:λ|ω|lambda)\s*\(\s*([^,\s)]+)\s*\)\s*=\s*(\S+)$/iu.exec(l))) { setO(st(m[1]), outp(m[2])); continue; }
      if ((m = /^(?:λ|ω|lambda)\s*\(\s*([^,\s]+)\s*,\s*([^)\s]+)\s*\)\s*=\s*(\S+)$/iu.exec(l))) { const p = st(m[1]), a = inp(m[2]), mm = mo.get(p); const o = outp(m[3]); if (mm.has(a) && mm.get(a) !== o) throw SetErr('t.two-outputs-for-and-the.6d831a', 'Two outputs for {0} and the input {1}', '{0} と入力 {1} の出力が 2 つあります', p, a); mm.set(a, o); continue; }
      if ((m = /^(?:δ|delta)\s*\(\s*([^,\s]+)\s*,\s*([^)\s]+)\s*\)\s*=\s*(\S+)$/iu.exec(l))) {
        const p = st(m[1]), a = inp(m[2]), r = /^([^/]+)\/(.+)$/.exec(m[3]);
        if (r) setT(p, a, st(r[1]), outp(r[2])); else setT(p, a, st(m[3]));
        continue;
      }
      // a table: the first line (state 0 1 [out]), then the rows
      const cells = l.indexOf('|') >= 0 ? l.replace(/^\|/, '').replace(/\|$/, '').split('|').map((x) => x.trim()) : l.split(/\s+/);
      if (!head && (/^(?:state|states|δ|δ\/λ|状態|現状態|現在の状態|現在)$/iu.test(cells[0]) || (l.indexOf('|') >= 0 && cells[0] === ''))) {
        const syms = cells.slice(1);
        let outCol = false;
        if (syms.length > 1 && /^(?:out|output|λ|ω|z|y|出力)$/iu.test(syms[syms.length - 1])) { outCol = true; syms.pop(); }
        if (!syms.length) throw SetErr('t.write-the-inputs-after-state.95fd5c', 'Write the inputs after “state”: state 0 1', '「state」のあとに入力を書いてください：state 0 1');
        head = { syms: syms.map(inp), outCol };
        continue;
      }
      if (head) { rows.push({ l, cells }); continue; }
      // a transition
      const tk = l.replace(/\s*(?:->|→)\s*/g, ' ').split(/[\s,]+/).filter(Boolean);
      if ((m = /^(\S+?)\s*-+\s*([^\s>-]+?)\s*-+>\s*(\S+)$/u.exec(l))) { const [a, o] = io(m[2]); const p = stO(m[1]), q = stO(m[3]); setT(p, a, q, o); continue; }
      if (tk.length === 3) { const p = stO(tk[0]); const [a, o] = io(tk[1]); setT(p, a, stO(tk[2]), o); continue; }
      if (tk.length === 4 && tk.every((x) => x.indexOf('/') < 0)) { setT(st(tk[0]), inp(tk[1]), st(tk[2]), outp(tk[3])); continue; }
      throw SetErr('t.write-a-transition-as-a-0-1.d1e23f', 'Write a transition as “A 0/1 B” (Mealy) or “A 0 B” with “out A 1” (Moore): {0}', '遷移は「A 0/1 B」（ミーリー）、または「A 0 B」と「out A 1」（ムーア）の形で書いてください：{0}', l);
    }
    // the rows of the table (the states of the rows first, so that B1 can be read as B and 1)
    if (head) {
      for (const r of rows) st(r.cells[0]);
      for (const r of rows) {
        const p = r.cells[0], want = head.syms.length + (head.outCol ? 1 : 0);
        if (r.cells.length - 1 !== want) throw SetErr('t.cells-not.e05012', '{0} cells, not {1}: {2}', 'マスが {1} 個でなく {0} 個です：{2}', r.cells.length - 1, want, r.l);
        if (head.outCol) setO(p, outp(r.cells[want]));
        head.syms.forEach((a, i) => {
          const c = r.cells[i + 1];
          if (NONE.indexOf(c) >= 0) return;
          if (head.outCol) { setT(p, a, st(c)); return; }
          let mm = /^([^/,]+)[/,](.+)$/.exec(c);
          if (mm) { setT(p, a, st(mm[1]), outp(mm[2])); return; }
          // B1: a state of the table, then the output
          const ways = K.filter((q) => c.length > q.length && c.startsWith(q));
          if (ways.length !== 1) throw SetErr('t.not-understood-as-the-next.f697a7', 'Not understood as the next state and the output: {0} (write B/1)', '次の状態と出力として読めません：{0}（B/1 の形で書いてください）', c);
          setT(p, a, ways[0], outp(c.slice(ways[0].length)));
        });
      }
    }
    if (!K.length) throw SetErr('t.write-the-transitions-one-a.1ca2b0', 'Write the transitions, one per line', '遷移を 1 行に 1 つ書いてください');
    if (q0 === null) q0 = K[0];
    const mealy = K.some((q) => mo.get(q).size > 0), moore = so.size > 0;
    if (mealy && moore) throw SetErr('t.write-the-outputs-either-on.364b16', 'Write the outputs either on the transitions (Mealy: A 0/1 B) or on the states (Moore: out A 1), not both', '出力は遷移（ミーリー：A 0/1 B）か状態（ムーア：out A 1）のどちらかに書いてください');
    if (!mealy && !moore) throw SetErr('t.write-the-outputs-on-the.b5e255', 'Write the outputs: on the transitions (Mealy: A 0/1 B) or on the states (Moore: out A 1)', '出力を書いてください：遷移に（ミーリー：A 0/1 B）、または状態に（ムーア：out A 1）');
    for (const q of K) {
      if (mealy) {
        for (const a of d.get(q).keys()) if (!mo.get(q).has(a)) throw SetErr('t.no-output-for-and-the-input.c7b13b', 'No output for {0} and the input {1}', '{0} と入力 {1} の出力がありません', q, a);
        for (const a of mo.get(q).keys()) if (!d.get(q).has(a)) throw SetErr('t.no-next-state-for-and-the.e21049', 'No next state for {0} and the input {1}', '{0} と入力 {1} の次の状態がありません', q, a);
      } else if (!so.has(q)) throw SetErr('t.no-output-for-the-state.16bac2', 'No output for the state {0}', '状態 {0} の出力がありません', q);
    }
    S.sort(); O.sort();
    return { kind: mealy ? 'mealy' : 'moore', K, S, O, d, mo, so, q0 };
  }
  // the inputs typed: one character each (spaces and commas between are left out), or words between spaces when an input is a word
  const machInputs = (M, t) => (isWords(M.S) ? String(t).split(/[\s,]+/).filter(Boolean) : Array.from(String(t)).filter((c) => !/[\s,]/.test(c)));
  const machSep = (M) => (isWords(M.O) ? ' ' : '');
  // the run: the states (q(0) … q(n)) and the outputs (Mealy: one a transition; Moore: λ(q(0)) first, then one a state)
  function machRun(M, xs) {
    let q = M.q0;
    const states = [q], outs = M.kind === 'moore' ? [M.so.get(q)] : [];
    for (let t = 0; t < xs.length; t++) {
      const a = xs[t];
      if (M.S.indexOf(a) < 0) return { states, outs, stop: t, bad: a };
      const r = M.d.get(q).get(a);
      if (r === undefined) return { states, outs, stop: t };
      if (M.kind === 'mealy') outs.push(M.mo.get(q).get(a));
      q = r; states.push(q);
      if (M.kind === 'moore') outs.push(M.so.get(q));
    }
    return { states, outs, stop: -1 };
  }
  // Mealy → Moore: a state for each (state, output) arriving there; the start (q₀, an output of an arrow into q₀, or the first output)
  function mealyToMoore(M) {
    const key = (q, o) => q + '\u0000' + o, names = new Map(), used = new Set(M.K);
    const name = (q, o) => {
      const k = key(q, o);
      if (!names.has(k)) {
        let n = q + (Array.from(o).length > 1 ? '_' : '') + o;
        if (!MNAME.test(n) || (used.has(n) && n !== q)) n = q + '_' + o;
        if (!MNAME.test(n)) n = q + '_' + names.size;
        while (Array.from(names.values()).indexOf(n) >= 0) n += '’';
        names.set(k, n);
      }
      return names.get(k);
    };
    let o0 = null;
    for (const p of M.K) for (const [a, q] of M.d.get(p)) if (q === M.q0) { const o = M.mo.get(p).get(a); if (o0 === null || o < o0) o0 = o; }
    if (o0 === null) o0 = M.O[0];
    const K = [], d = new Map(), so = new Map(), todo = [[M.q0, o0]];
    const seen = new Set([key(M.q0, o0)]);
    while (todo.length) {
      const [q, o] = todo.shift(), n = name(q, o);
      K.push(n); so.set(n, o); d.set(n, new Map());
      for (const a of M.S) {
        const r = M.d.get(q).get(a);
        if (r === undefined) continue;
        const ro = M.mo.get(q).get(a);
        d.get(n).set(a, name(r, ro));
        if (!seen.has(key(r, ro))) { seen.add(key(r, ro)); todo.push([r, ro]); }
      }
    }
    return { kind: 'moore', K, S: M.S.slice(), O: M.O.slice(), d, mo: new Map(K.map((q) => [q, new Map()])), so, q0: K[0] };
  }
  // Moore → Mealy: the output of a transition is the output of the state it goes to
  function mooreToMealy(M) {
    const d = new Map(), mo = new Map();
    for (const q of M.K) { d.set(q, new Map(M.d.get(q))); mo.set(q, new Map(Array.from(M.d.get(q)).map(([a, r]) => [a, M.so.get(r)]))); }
    const O = Array.from(new Set(Array.from(mo.values()).flatMap((m) => Array.from(m.values())))).sort();
    return { kind: 'mealy', K: M.K.slice(), S: M.S.slice(), O, d, mo, so: new Map(), q0: M.q0 };
  }
  const machText = (M) => ['start ' + M.q0].concat(M.kind === 'moore' ? M.K.map((q) => 'out ' + q + ' ' + M.so.get(q)) : [],
    ...M.K.map((p) => M.S.filter((a) => M.d.get(p).has(a)).map((a) => p + ' ' + a + (M.kind === 'mealy' ? '/' + M.mo.get(p).get(a) : '') + ' ' + M.d.get(p).get(a)))).join('\n');
  // B1 for B and 1 (the exam's way) when each such text is read only one way; else B/1
  function machJoin(M) {
    if (!exam() || isWords(M.O)) return (q, o) => q + '/' + o;
    const seen = new Map();
    for (const q of M.K) for (const o of M.O) { const t = q + o; seen.set(t, (seen.get(t) || 0) + 1); }
    const one = Array.from(seen.values()).every((n) => n === 1) && !M.K.some((q) => seen.has(q));
    return one ? (q, o) => q + o : (q, o) => q + '/' + o;
  }
  function machDef(M) {
    const set = (xs) => '{' + xs.join(', ') + '}';
    const join = machJoin(M), mealy = M.kind === 'mealy';
    const mark = (q) => (q === M.q0 ? '→' : '') + q;
    const cell = (q, a) => { const r = M.d.get(q).get(a); return r === undefined ? '−' : mealy ? join(r, M.mo.get(q).get(a)) : r; };
    return {
      line: 'M = ⟨K, Σ, Λ, δ, λ, q₀⟩, K = ' + set(M.K) + ', Σ = ' + set(M.S) + ', Λ = ' + set(M.O) + ', q₀ = ' + M.q0,
      fn: mealy ? 'δ: K × Σ → K, λ: K × Σ → Λ' : 'δ: K × Σ → K, λ: K → Λ',
      head: [T('t.state.a72502', 'State', '状態')].concat(M.S, mealy ? [] : [T('t.output.5de9d4', 'Output λ', '出力 λ')]),
      rows: M.K.map((q) => [mark(q)].concat(M.S.map((a) => cell(q, a)), mealy ? [] : [M.so.get(q)])),
      dHead: ['δ'].concat(M.S), dRows: M.K.map((q) => [mark(q)].concat(M.S.map((a) => (M.d.get(q).has(a) ? M.d.get(q).get(a) : '−')))),
      lHead: mealy ? ['λ'].concat(M.S) : ['λ', ''], lRows: M.K.map((q) => [mark(q)].concat(mealy ? M.S.map((a) => (M.mo.get(q).has(a) ? M.mo.get(q).get(a) : '−')) : [M.so.get(q)]))
    };
  }
  // the diagram: the automata's, the arrows "input/output" (Mealy) or the outputs in the states (Moore)
  function machDiaModel(M) {
    const d = new Map();
    for (const p of M.K) {
      const m = new Map();
      for (const [a, q] of M.d.get(p)) { const lab = M.kind === 'mealy' ? a + '/' + M.mo.get(p).get(a) : a; m.set(lab, [q]); }
      d.set(p, m);
    }
    return { K: M.K, S: [], d, q0: M.q0, F: new Set(), sub: M.kind === 'moore' ? M.so : null };
  }
  function machCode(M) {
    const mealy = M.kind === 'mealy', ids = codeIds(M.K, 'S_'), I = (q) => ids[M.K.indexOf(q)];
    const words = isWords(M.S) || isWords(M.O), sep = JSON.stringify(machSep(M));
    const nextT = M.K.map((q) => '    ' + JSON.stringify(q) + ': {' + M.S.filter((a) => M.d.get(q).has(a)).map((a) => JSON.stringify(a) + ': ' + JSON.stringify(M.d.get(q).get(a))).join(', ') + '}').join(',\n');
    const outT = mealy ? M.K.map((q) => '    ' + JSON.stringify(q) + ': {' + M.S.filter((a) => M.d.get(q).has(a)).map((a) => JSON.stringify(a) + ': ' + JSON.stringify(M.mo.get(q).get(a))).join(', ') + '}').join(',\n')
      : M.K.map((q) => '    ' + JSON.stringify(q) + ': ' + JSON.stringify(M.so.get(q))).join(',\n');
    const eg = JSON.stringify(M.S.slice(0, 2));
    const py = 'NEXT = {\n' + nextT + '\n}\nOUT = {  # ' + (mealy ? 'Mealy: the output of each transition' : 'Moore: the output of each state') + '\n' + outT + '\n}\nSTART = ' + JSON.stringify(M.q0) + '\n\n' + (words ? '# inputs: a list, run(' + eg + ')\n' : '') + 'def run(inputs):\n    q = START\n    out = ' + (mealy ? '[]' : '[OUT[q]]') + '\n    for x in inputs:\n        if x not in NEXT[q]:\n            break  # no transition: the machine stops\n' + (mealy ? '        out.append(OUT[q][x])\n        q = NEXT[q][x]\n' : '        q = NEXT[q][x]\n        out.append(OUT[q])\n') + '    return ' + sep + '.join(out)';
    const js = 'const NEXT = {\n' + nextT + '\n};\nconst OUT = { // ' + (mealy ? 'Mealy: the output of each transition' : 'Moore: the output of each state') + '\n' + outT + '\n};\nconst START = ' + JSON.stringify(M.q0) + ';\n' + (words ? '// inputs: an array, run(' + eg + ')\n' : '') + 'function run(inputs) {\n  let q = START;\n  const out = ' + (mealy ? '[]' : '[OUT[q]]') + ';\n  for (const x of inputs) {\n    if (!(x in NEXT[q])) break; // no transition: the machine stops\n' + (mealy ? '    out.push(OUT[q][x]);\n    q = NEXT[q][x];\n' : '    q = NEXT[q][x];\n    out.push(OUT[q]);\n') + '  }\n  return out.join(' + sep + ');\n}';
    // C and Java: an enum of the states and a switch on it, in it a switch on the input (a character, or the event of a word: an enum too)
    const has = (q) => M.S.some((a) => M.d.get(q).has(a));
    const strC = isWords(M.S) || !plainChars(M.S), strJ = isWords(M.S) || M.S.some((a) => a.length !== 1);
    const oC = isWords(M.O) || !plainChars(M.O), oJ = isWords(M.O) || M.O.some((a) => a.length !== 1);
    const eid = codeIds(M.S, 'EV_'), E = (a) => eid[M.S.indexOf(a)];
    const strOut = strC || oC;
    const cOut = (v) => (strOut ? 'out[k++] = ' + sLit(v) + ';' : '*out++ = ' + chLit(v) + ';'), cOutS = strOut ? 'out[k++] = OUT[s];' : '*out++ = OUT[s];';
    const cIn = (q, ind) => has(q) ? ind + 'switch (' + (strC ? 'e' : 'c') + ') {\n' + M.S.filter((a) => M.d.get(q).has(a)).map((a) => ind + 'case ' + (strC ? E(a) : chLit(a)) + ': ' + (mealy ? cOut(M.mo.get(q).get(a)) + ' ' : '') + 's = ' + I(M.d.get(q).get(a)) + ';' + (mealy ? '' : ' ' + cOutS) + ' break;').join('\n') + '\n' + ind + 'default: goto stop;\n' + ind + '}\n' : ind + 'goto stop;\n';
    const cCases = M.K.map((q) => '    case ' + I(q) + ':\n' + cIn(q, '      ') + '      break;\n').join('');
    const outArr = mealy ? '' : (strOut ? 'static const char *const OUT[] = { ' + M.K.map((q) => sLit(M.so.get(q))).join(', ') + ' };' : 'static const char OUT[] = { ' + M.K.map((q) => chLit(M.so.get(q))).join(', ') + ' };') + '  /* the output of each state */\n';
    const evC = strC ? 'enum event { ' + eid.join(', ') + ', EV_NONE };\nstatic enum event event_of(const char *x) {\n' + M.S.map((a) => '  if (strcmp(x, ' + sLit(a) + ') == 0) return ' + E(a) + ';').join('\n') + '\n  return EV_NONE;\n}\n' : '';
    const c = (strC || oC ? '#include <string.h>\n' : '') + 'enum state { ' + ids.join(', ') + ' };\n' + evC + outArr +
      (strC || oC
        ? '/* in: the inputs (' + (strC ? 'strings' : 'characters as strings') + '), n of them; the outputs into out (room for n + 1); returns how many */\nint run(const char *const in[], int n, const char *out[]) {\n  enum state s = ' + I(M.q0) + ';\n  int k = 0;\n' + (mealy ? '' : '  out[k++] = OUT[s];\n') + '  for (int i = 0; i < n; i++) {\n' + (strC ? '    enum event e = event_of(in[i]);\n' : '    char c = in[i][0];\n') + '    switch (s) {\n' + cCases + '    default:\n      goto stop;\n    }\n  }\nstop:\n  return k;\n}'
        : '/* the outputs into out, then \'\\0\' (out: room for strlen(in) + ' + (mealy ? '1' : '2') + ' chars) */\nvoid run(const char *in, char *out) {\n  enum state s = ' + I(M.q0) + ';\n' + (mealy ? '' : '  *out++ = OUT[s];\n') + '  for (; *in; in++) {\n    char c = *in;\n    switch (s) {\n' + cCases + '    default:\n      goto stop;\n    }\n  }\nstop:\n  *out = \'\\0\';\n}');
    const jOut = (v) => 'out.add(' + (oJ ? sLit(v) : 'String.valueOf(' + chLit(v) + ')') + ');';
    const jIn = (q, ind) => has(q) ? ind + 'switch (' + (strJ ? 'e' : 'c') + ') {\n' + M.S.filter((a) => M.d.get(q).has(a)).map((a) => ind + '  case ' + (strJ ? E(a) : chLit(a)) + ': ' + (mealy ? jOut(M.mo.get(q).get(a)) + ' ' : '') + 's = State.' + I(M.d.get(q).get(a)) + ';' + (mealy ? '' : ' out.add(OUT[s.ordinal()]);') + ' continue loop;').join('\n') + '\n' + ind + '  default: break loop;\n' + ind + '}\n' : ind + 'break loop;\n';
    const jCases = M.K.map((q) => '      case ' + I(q) + ':\n' + jIn(q, '        ')).join('');
    const java = 'enum State { ' + ids.join(', ') + ' }\n' + (strJ ? 'enum Event { ' + eid.join(', ') + ' }\nstatic Event event(String x) {\n  switch (x) {\n' + M.S.map((a) => '    case ' + sLit(a) + ': return Event.' + E(a) + ';').join('\n') + '\n    default: return null;\n  }\n}\n' : '') +
      '// the outputs ' + (machSep(M) ? 'between spaces' : 'side by side') + ', run(' + (strJ ? M.S.slice(0, 2).map(sLit).join(', ') : sLit(M.S.slice(0, 2).join(''))) + ')\nstatic String run(' + (strJ ? 'String... in' : 'String in') + ') {\n' + (mealy ? '' : '  final String[] OUT = { ' + M.K.map((q) => sLit(M.so.get(q))).join(', ') + ' };  // the output of each state\n') + '  State s = State.' + I(M.q0) + ';\n  java.util.List<String> out = new java.util.ArrayList<>();\n' + (mealy ? '' : '  out.add(OUT[s.ordinal()]);\n') + '  loop:\n  for (' + (strJ ? 'String x : in' : 'char c : in.toCharArray()') + ') {\n' + (strJ ? '    Event e = event(x);\n    if (e == null) break;\n' : '') + '    switch (s) {\n' + jCases + '      default:\n        break loop;\n    }\n  }\n  return String.join(' + sep + ', out);\n}';
    // Verilog: the state in a register; the output by assign (Mealy: from the state and the input; Moore: from the state)
    const code = (list) => (list.every((x) => /^[0-9]$/.test(x)) ? { w: Math.max(1, Math.ceil(Math.log2(Math.max(...list.map(Number)) + 1))), v: (x) => Number(x), note: '' } : { w: Math.max(1, Math.ceil(Math.log2(list.length))), v: (x) => list.indexOf(x), note: list.map((x, i) => i + ' = ' + x).join(', ') });
    const sb = Math.max(1, Math.ceil(Math.log2(M.K.length))), ci = code(M.S), co = code(M.O);
    const sv = (q) => sb + "'d" + M.K.indexOf(q), iv = (a) => ci.w + "'d" + ci.v(a), ov = (o) => co.w + "'d" + co.v(o);
    const vcase = M.K.map((q) => '      ' + sv(q) + ': case (in)\n' + M.S.filter((a) => M.d.get(q).has(a)).map((a) => '        ' + iv(a) + ': state <= ' + sv(M.d.get(q).get(a)) + ';  // ' + q + ' -' + a + '-> ' + M.d.get(q).get(a)).join('\n') + (M.S.some((a) => M.d.get(q).has(a)) ? '\n' : '') + '        default: state <= state;\n      endcase').join('\n');
    const zero = M.O.find((o) => co.v(o) === 0);
    const terms = mealy ? [].concat(...M.K.map((q) => M.S.filter((a) => M.d.get(q).has(a) && co.v(M.mo.get(q).get(a)) !== 0).map((a) => ['(state == ' + sv(q) + ' && in == ' + iv(a) + ')', M.mo.get(q).get(a)])))
      : M.K.filter((q) => co.v(M.so.get(q)) !== 0).map((q) => ['(state == ' + sv(q) + ')', M.so.get(q)]);
    const assign = !terms.length ? co.w + "'d0" : co.w === 1 && M.O.every((o) => /^[01]$/.test(o)) ? terms.map((t) => t[0]).join('\n                | ') : terms.map((t) => t[0] + ' ? ' + ov(t[1])).join('\n             : ') + '\n             : ' + co.w + "'d0";
    const v = '// ' + (mealy ? 'a Mealy machine' : 'a Moore machine') + '; the states: ' + M.K.map((q, i) => i + ' = ' + q).join(', ') + (ci.note ? '; the input: ' + ci.note : '') + (co.note ? '; the output: ' + co.note : '') + (zero === undefined && terms.length ? '; 0: none' : '') + '\nmodule ' + (mealy ? 'mealy' : 'moore') + '(input clk, input rst, input [' + (ci.w - 1) + ':0] in, output [' + (co.w - 1) + ':0] out);\n  reg [' + (sb - 1) + ':0] state;\n  always @(posedge clk) begin\n    if (rst) state <= ' + sv(M.q0) + ';\n    else case (state)\n' + vcase + '\n      default: state <= state;\n    endcase\n  end\n  assign out = ' + assign + ';\nendmodule';
    return [['py', 'Python', py], ['js', 'JavaScript', js], ['c', 'C', c], ['java', 'Java', java], ['v', 'Verilog', v]];
  }
  window.QIT._.mach = { machParse, machRun, machInputs, machSep, mealyToMoore, mooreToMealy, machText, machDef, machCode, machJoin };
  function machView(p, M, o) {
    o = o || {};
    const mealy = M.kind === 'mealy';
    const wrap = el('div', { class: 'it-machview' });
    const def = machDef(M);
    const pos = p.machPos || (p.machPos = new Map());
    const model = machDiaModel(M);
    let on = null, pic = null, lit = new Set(), sel = null, lightRow = () => {};
    const dia = el('div', { class: 'it-dia' });
    const big = M.K.length > DIA_MAXQ;
    // (the review of 12-06, 11:50) a state of the diagram and its row of the state transition table lit together
    const pickQ = (q, fromDia) => { sel = sel === q ? null : q; draw(); const i = M.K.indexOf(sel); lightRow(i < 0 ? null : i, fromDia); };
    const draw = () => { if (big) return; pic = autoDiagram(model, pos, on, draw, pic, { lit, sel, onTap: (q) => pickQ(q, true) }); if (!pic.parentNode) dia.append(pic); };
    if (big) dia.append(el('div', { class: 'it-note', text: TF('t.the-diagram-is-drawn-for-up.d883f9', 'The diagram is drawn for up to {0} states; the table has them all.', '状態遷移図は状態 {0} 個までです。表にはすべてあります。', DIA_MAXQ) }));
    draw();
    const missing = M.K.some((q) => M.S.some((a) => !M.d.get(q).has(a)));
    wrap.append(el('div', { class: 'it-note it-kind', text: mealy ? T('t.a-mealy-machine-the-output.a9b995', 'A Mealy machine: the output on each transition (input/output)', 'ミーリー型：出力は遷移ごと（入力/出力）') : T('t.a-moore-machine-the-output.a9c57c', 'A Moore machine: the output of each state', 'ムーア型：出力は状態ごと') }),
      el('div', { class: 'it-def', text: def.line }), el('div', { class: 'it-def', text: def.fn }), dia,
      el('div', { class: 'it-note', text: mealy ? T('t.the-start-state-on-each.f5ce8d', '→: the start state. On each arrow, input/output (1/0: the input 1 gives the output 0). A state can be moved with a finger.', '→ が初期状態。矢印に「入力/出力」（1/0 は入力 1 で出力 0）。状態の円は指で動かせます。') : T('t.the-start-state-in-each.b359c0', '→: the start state. In each state, its output (/0). On each arrow, the input. A state can be moved with a finger.', '→ が初期状態。円の中に状態の出力（/0）、矢印に入力。状態の円は指で動かせます。') + ' ' + T('t.a-tap-on-a-state-lights-its.bb1782', 'A tap on a state lights its row of the table (and a row its state).', '状態をタップすると表の行が、表の行をタップすると状態が光ります。') }));
    const join = machJoin(M);
    const ex = M.K.length && M.S.length && M.d.get(M.K[0]).size ? (() => { const a = M.S.find((x) => M.d.get(M.K[0]).has(x)); return mealy ? join(M.d.get(M.K[0]).get(a), M.mo.get(M.K[0]).get(a)) : ''; })() : '';
    const mtw = table(def.head, def.rows.map((r) => r.map((c, i) => (i > 0 && c === '−' ? { text: '−', class: 'it-miss', title: T('t.no-transition.caf41e', 'No transition', '遷移なし') } : c))));
    lightRow = rowPick(mtw, (i) => pickQ(M.K[i], false));
    wrap.append(block(T('t.state-transition-table.285245', 'State transition table', '状態遷移表'), mtw,
      el('div', { class: 'it-note', text: mealy ? TF('t.each-cell-the-next-state-and.2fb5ab', 'Each cell: the next state and the output ({0}).', 'マスは次の状態と出力（{0}）。', ex) + (missing ? ' ' + T('t.no-transition-the-machine.8c7acf', '−: no transition (the machine stops).', '−：遷移なし（そこで止まります）。') : '') : T('t.the-cells-the-next-state-the.fb5426', 'The cells: the next state; the last column: the output of the state.', 'マスは次の状態、最後の列は状態の出力。') + (missing ? ' ' + T('t.no-transition-the-machine.8c7acf', '−: no transition (the machine stops).', '−：遷移なし（そこで止まります）。') : '') }),
      fold(T('t.next-states-and-outputs.d0c5d9', 'Next states δ and outputs λ apart', '次の状態 δ と出力 λ を分けた表'), false, table(def.dHead, def.dRows), table(def.lHead, def.lRows))));
    // the run on an input string: the input tape, the output tape, the table of the states
    const [rw, inW] = field(T('t.input-string.219441', 'Input string', '入力の文字列'), o.word !== undefined ? o.word : '', { ph: M.S.slice(0, 2).concat(M.S.slice(0, 2)).join(isWords(M.S) ? ' ' : ''), keys: 'word' });
    const tapeI = el('div', { class: 'it-tape', 'aria-label': T('t.input.b568d4', 'Input', '入力') });
    const tapeO = el('div', { class: 'it-tape it-tape-o', 'aria-label': T('t.output.4bed33', 'Output', '出力') });
    const res = el('div', { class: 'it-ans', 'aria-live': 'polite' });
    const outV = el('div', { class: 'it-ans' });
    const trace = el('div');
    let k = 0, r = null, xs = [], nSteps = 0;
    const show = (anim) => {
      xs = machInputs(M, inW.value);
      const over = xs.length > MACH_RUN;
      if (over) xs = xs.slice(0, MACH_RUN);
      r = machRun(M, xs);
      const n = r.states.length - 1; // the steps made
      nSteps = n;
      k = Math.max(0, Math.min(k, n));
      lit = k > 0 ? new Set([EDGE_KEY(r.states[k - 1], r.states[k])]) : new Set();
      tapeI.textContent = ''; tapeO.textContent = '';
      tapeI.append(el('span', { class: 'it-tape-l', text: T('t.in.af10ef', 'in', '入力') }), ...xs.slice(0, 60).map((a, i) => el('span', { class: 'it-cell' + (i === k ? ' head' : '') + (i < k ? ' read' : ''), text: a })), xs.length > 60 ? el('span', { class: 'it-cell end', text: '…' }) : el('span', { class: 'it-cell end' + (k === xs.length ? ' head' : ''), text: '⊔' }));
      const shownO = mealy ? r.outs.slice(0, k) : r.outs.slice(0, k + 1);
      tapeO.append(el('span', { class: 'it-tape-l', text: T('t.out.f4800d', 'out', '出力') }), ...shownO.slice(0, 61).map((x) => el('span', { class: 'it-cell', text: x })), shownO.length > 61 ? el('span', { class: 'it-cell end', text: '…' }) : '');
      on = new Set([r.states[k]]);
      draw();
      if (anim && lit.size) diaDots(pic, lit);
      res.textContent = '';
      res.append(el('div', { text: TF('t.step-of-state.7b14c3', 'Step {0} of {1}: state {2}', '{1} 手中 {0} 手目：状態 {2}', k, xs.length, r.states[k]) }),
        el('div', { class: 'it-ans-v', text: r.stop >= 0 && k === n ? (r.bad !== undefined ? TF('t.is-not-an-input-of-stopped.5474d4', '“{0}” is not an input of Σ: stopped', '「{0}」は Σ の入力ではないので止まります', r.bad) : TF('t.no-transition-from-with.b6aba1', 'No transition from {0} with {1}: stopped', '{0} から入力 {1} の遷移がないので止まります', r.states[k], xs[r.stop])) : k < xs.length ? '…' : T('t.done.e9b450', 'Done', '終わり') }));
      outV.textContent = '';
      outV.append(el('span', { class: 'it-ans-l', text: T('t.output-string.024b14', 'Output string', '出力の列') + ' ' }), el('span', { class: 'it-ans-v', text: r.outs.join(machSep(M)) || T('t.none.3c6b18', '(none)', '（なし）') }));
      if (!mealy) outV.append(el('div', { class: 'it-note', text: T('t.a-moore-machine-gives-the.47a4ef', 'A Moore machine gives the output of q₀ first, before any input: one more output than inputs.', 'ムーア型は入力の前に q₀ の出力を出すので、出力は入力より 1 つ多くなります。') }));
      if (over) outV.append(el('div', { class: 'it-note', text: TF('t.up-to-inputs-the-rest-is.5bd495', 'Up to {0} inputs: the rest is left out', '入力は {0} 個までです（残りは使いません）', MACH_RUN) }));
      // the table of the states: t, q(t), x(t), z(t), q(t+1)
      const rowsT = [];
      // (the rows up to the step now: the table grows while the tape plays)
      for (let t = 0; t <= Math.max(k, mealy ? 0 : 0) && t <= n && rowsT.length < MACH_ROWS; t++) {
        const last = t === n || t === k, cls = t === k - (mealy ? 1 : 0) ? 'on' : '';
        if (mealy) { if (t < k) rowsT.push({ cls, cells: [t, r.states[t], xs[t], r.outs[t], r.states[t + 1]] }); }
        else rowsT.push({ cls, cells: [t, r.states[t], r.outs[t], last ? '' : xs[t], last ? '' : r.states[t + 1]] });
      }
      trace.textContent = '';
      trace.append(table(mealy ? ['t', T('t.state-q-t.b57dc1', 'State q(t)', '状態 q(t)'), T('t.input-x-t.2e35df', 'Input x(t)', '入力 x(t)'), T('t.output-z-t.ace2c9', 'Output z(t)', '出力 z(t)'), T('t.next-q-t-1.daeade', 'Next q(t+1)', '次 q(t+1)')] : ['t', T('t.state-q-t.b57dc1', 'State q(t)', '状態 q(t)'), T('t.output-z-t-q-t.06fbe8', 'Output z(t) = λ(q(t))', '出力 z(t) = λ(q(t))'), T('t.input-x-t.2e35df', 'Input x(t)', '入力 x(t)'), T('t.next-q-t-1.daeade', 'Next q(t+1)', '次 q(t+1)')], rowsT, { cls: 'it-trace' }));
      if (n + 1 > MACH_ROWS) trace.append(el('div', { class: 'it-note', text: TF('t.the-first-rows.98a59d', 'The first {0} rows', '最初の {0} 行', MACH_ROWS) }));
    };
    const tc = tapeControls(wrap, (j, anim) => { k = j; show(anim); }, () => k, () => nSteps);
    const ctl = tc.row;
    inW.addEventListener('input', () => { tc.stop(); k = 1e9; show(); if (o.onWord) o.onWord(inW.value); });
    k = 1e9;
    show();
    wrap.append(block(T('t.run-on-an-input-string.49cbb9', 'Run on an input string', '入力の列で動かす'), rw, tapeI, tapeO, ctl, res, outV, el('h4', { class: 'it-h4', text: T('t.the-states-one-step-a-row.3ff346', 'The states, one step per row', '状態の表（1 手 1 行）') }), trace));
    // the check of the specification and the tests passing every transition, with the outputs they should give
    const next1 = (q, a) => M.d.get(q).get(a);
    wrap.append(specBlock(specCheck(M.K, M.S, (q, a) => (M.d.get(q).has(a) ? [M.d.get(q).get(a)] : []), M.q0, null, false), M.q0, coverTests(M.K, M.S, next1, M.q0), machSep(M), (ev) => machRun(M, ev).outs.join(machSep(M) || ' ')));
    // the other kind of machine, with the same outputs
    const N = mealy ? mealyToMoore(M) : mooreToMealy(M);
    const nd = machDef(N);
    wrap.append(fold(mealy ? T('t.as-a-moore-machine.dc5560', 'As a Moore machine', 'ムーア型にすると') : T('t.as-a-mealy-machine.c62156', 'As a Mealy machine', 'ミーリー型にすると'), false,
      el('div', { class: 'it-note', text: mealy ? T('t.a-state-for-each-state-and.087d39', 'A state for each state and output arriving there (B with the output 1: B1). The outputs are the same, after the output of q₀ (not used).', '状態と、そこへ入るときの出力の組を 1 つの状態にします（出力 1 で入る B は B1）。出力は、最初の q₀ の出力（使いません）のあとが同じになります。') : T('t.the-output-of-a-transition.4866ed', 'The output of a transition is the output of the state it goes to. The outputs are the same, without the output of q₀ at the start.', '遷移の出力は、行き先の状態の出力です。出力は、最初の q₀ の出力を除いて同じになります。') }),
      N.K.length > 300 ? el('div', { class: 'it-note', text: TF('t.states-too-many-to-show.e7767f', '{0} states: too many to show', '状態が {0} 個で、表示しきれません', N.K.length) }) : table(nd.head, nd.rows),
      A.tapButton({ class: 'btn', type: 'button', text: T('t.use-this-machine.8c4b64', 'Use this machine', 'この機械を使う') }, () => { if (o.onOpen) o.onOpen(machText(N)); })));
    wrap.append(fold(T('t.as-code-python-javascript-c.3bf4fe', 'As code (Python, JavaScript, C, Java, Verilog)', 'コードで書く（Python・JavaScript・C・Java・Verilog）'), false, codeBlock(machCode(M))));
    return wrap;
  }
  const MACH_EX = () => ({
    mealy: '# ' + T('t.the-output-is-1-when-the.529563', 'the output is 1 when the last two inputs are 1', '直前の 2 つの入力が 1 のとき出力 1') + '\nstart A\nA 0/0 A\nA 1/0 B\nB 0/0 A\nB 1/1 B',
    moore: '# ' + T('t.the-output-is-1-while-the.1b389c', 'the output is 1 while the number of 1s is odd', '1 の数が奇数の間は出力 1') + '\nstart E\nout E 0\nout O 1\nE 0 E\nE 1 O\nO 0 O\nO 1 E',
    twos: '# ' + T('t.the-two-s-complement-the.5511a8', 'the two’s complement, the lowest bit first:', '2 の補数（下の桁から）：') + '\n# ' + T('t.the-bits-up-to-the-first-1.043e18', 'the bits up to the first 1 as they are, then each bit inverted', '最初の 1 まではそのまま、そのあとは各ビットを反転') + '\nstate 0 1\nA A0 B1\nB B1 B0',
    light: '# ' + T('t.a-traffic-light-with-a.0b9dd9', 'a traffic light with a button for walkers (Moore: the lamps of each state)', '歩行者ボタンつきの信号機（ムーア型：状態ごとの灯火）') + '\nstart green\nout green go\nout yellow slow\nout red stop\nout walk walk\ngreen button yellow\ngreen timer green\nyellow timer red\nred timer walk\nwalk timer green',
    screen: '# ' + T('t.a-login-screen-mealy-what-is.6d0eb8', 'a login screen (Mealy: what is shown on each event)', 'ログイン画面（ミーリー型：イベントごとの表示）') + '\nstart idle\nidle login/ask auth\nauth ok/show home\nauth fail/beep idle\nauth timeout/beep idle\nhome logout/bye idle'
  });
  tools.machines = function (arg) {
    const p = toolPanel('machines', T('t.sequential-machines-mealy.d971dd', 'Sequential machines (Mealy, Moore)', '順序機械（ミーリー型・ムーア型）'), (p) => {
      const sv = kept('machines') || {};
      const [rT, inT] = field(T('t.the-machine-one-a-line-or-a.e670ae', 'The machine (one per line, or a table)', '機械（1 行に 1 つ、または表）'), sv.text !== undefined ? sv.text : MACH_EX().mealy, { multi: true, rows: 6, keys: 'mealy' });
      const msg = msgEl();
      const out = el('div', { class: 'it-out' });
      const hint = el('div', { class: 'form-hint', text: T('t.mealy-a-0-1-b-from-a-the.0536f2', 'Mealy: “A 0/1 B” (from A, the input 0 gives the output 1 and goes to B), or “A 0 B 1”. Moore: “A 0 B” with “out A 1” for the output of each state (or the states written A/1). Or a table: a first line “state 0 1” (Moore: “state 0 1 out”), then a row a state with the next state and the output in each cell (B/1 or B1). “start A”; without it, the first state. An input or an output is a character or a word (login, ok, timeout; then the inputs are typed with spaces between). Up to 200 states and 64 kinds of inputs.',
        'ミーリー型は「A 0/1 B」（A で入力 0 なら出力 1 で B へ）、または「A 0 B 1」。ムーア型は「A 0 B」と、状態ごとの出力「out A 1」（または状態を A/1 と書く）。表でも書けます：1 行目に「state 0 1」（ムーア型は「state 0 1 out」）、そのあと 1 行に 1 状態で、マスに次の状態と出力（B/1 か B1）。「start A」がなければ最初の状態。入力と出力は 1 文字か語（login、ok、timeout など。そのときは入力を空白で区切ります）。状態は 200 個、入力は 64 種類まで。') });
      let word = sv.word !== undefined ? sv.word : '0110111';
      const run = A.answersOf([out], () => {
        keep('machines', { text: inT.value, word });
        msg.textContent = ''; out.textContent = '';
        let M;
        try { M = machParse(inT.value); } catch (e) { msg.textContent = errText(e); return; }
        const mOut = () => machRun(M, machInputs(M, word)).outs.join(machSep(M));
        const mRows = () => { const xs = machInputs(M, word), r = machRun(M, xs), rows = []; for (let t = 0; t < r.states.length; t++) rows.push(M.kind === 'mealy' ? (t < r.states.length - 1 ? [String(t), r.states[t], xs[t], r.outs[t], r.states[t + 1]] : null) : [String(t), r.states[t], r.outs[t], t < r.states.length - 1 ? xs[t] : '', t < r.states.length - 1 ? r.states[t + 1] : '']); return rows.filter(Boolean); };
        out.append(machView(p, M, { word, onWord: (w) => { word = w; keep('machines', { text: inT.value, word }); }, onOpen: (t) => { inT.value = t; p.machPos = new Map(); run(); inT.scrollIntoView({ block: 'nearest' }); } }));
        out.append(answerBar({ tool: 'machines', input: () => oneLine(inT.value.replace(/#.*$/gm, '')) + '  ⟵ ' + (word || 'ε'), text: () => (word || 'ε') + ' → ' + (mOut() || '∅'), answer: () => mOut() || '∅', state: () => ({ text: inT.value, word }), title: T('t.sequential-machine.b6c6ae', 'Sequential machine', '順序機械'),
          table: () => ({ head: M.kind === 'mealy' ? ['t', 'q(t)', 'x(t)', 'z(t)', 'q(t+1)'] : ['t', 'q(t)', 'z(t)', 'x(t)', 'q(t+1)'], rows: mRows(), title: T('t.the-states-one-step-a-row.3ff346', 'The states, one step per row', '状態の表（1 手 1 行）'), name: 'machine' }) }));
      }, 250);
      inT.addEventListener('input', () => { p.machPos = new Map(); run(); });
      p.body.append(el('div', { class: 'it-tool' }, exampleRow([
        [T('t.mealy-two-1s-in-a-row.00aa77', 'Mealy: two 1s in a row', 'ミーリー型：1 が 2 つ続く'), { t: MACH_EX().mealy, w: '0110111' }], [T('t.moore-odd-number-of-1s.a15d89', 'Moore: odd number of 1s', 'ムーア型：1 の数が奇数'), { t: MACH_EX().moore, w: '1101' }],
        [T('t.table-two-s-complement.ecac20', 'Table: two’s complement', '表：2 の補数'), { t: MACH_EX().twos, w: '01100' }], [T('t.traffic-light.dc2744', 'Traffic light', '信号機'), { t: MACH_EX().light, w: 'timer button timer timer timer' }],
        [T('t.login-screen.b379cd', 'Login screen', 'ログイン画面'), { t: MACH_EX().screen, w: 'login fail login ok logout' }]
      ], (v) => { inT.value = v.t; word = v.w; p.machPos = new Map(); run(); }), rT, msg, out, hint));
      p.run = run;
      p.setState = (st) => { if (st.text !== undefined) inT.value = st.text; if (st.word !== undefined) word = st.word; p.machPos = new Map(); run(); };
    });
    if (arg && arg.state && p.setState) p.setState(arg.state); else p.run();
    return p;
  };
  // ================================================================ 7. PCM: the amount of data of sound
  // The sampling frequency, the bits a sample, the channels and the time give the amount of data (bit = fs × n × ch × t, ÷ 8 for bytes);
  // also the bit rate, the sampling period 1/fs, the levels 2ⁿ and the sampling theorem (fs > 2 fmax). Every number is worked out by the engine.
  const PCM_LIM = { f: 1e12, t: 1e9, n: 64, ch: 1024 };
  // the settings of a request of the tools ((2.2.1, fix/tool-opts-221) not those of the calculator's own line where they change the value:
  // angles in radians, as the tools' own JavaScript works, every decimal place, 30 digits (TO-a), complex numbers as a + bi. Until then in degrees, where a
  // new phone starts, ∫₀¹ sin x dx was "exact 0.0087", and with 1 decimal place 1.23456 s was 1.2 s. The digits shown are each tool's own)
  const engOpts = (o) => Object.assign(A.engineOpts(), { angle: 'rad', max_decimals: -1, precision: 30, complex: 'rect' }, o);
  // the engine: a value as a decimal (internal), approx when it is not exact; null: none, and with no answer too: a check that is left out. need: the value is what the tool
  // is about: no answer is said, not taken for a wrong input (NG-303)
  // ((2.3.0, NG-368) a unit beside its number is the unit, whatever names the user has given: with m := 2, "1 min" was refused; with h := 4, 6/h was 1.5)
  async function eng(expr, need) {
    const r = await A.Bridge.send('calc', { expr: window.QalcCore.vars.unitsBeside(expr), opts: engOpts({ approx: 'auto', fraction: 'decimal', base: 10, grouping: false, notation: 'auto', precision: 30, units: 'none' }), timeout: 3000 });
    const k = window.QalcCore.answer.kindOf(r); // ((2.2.1, R5) by its kind)
    if (k.kind === 'absent' && need) { const t = A.noAnswer(k.why); throw Object.assign(new Error(t), { id: '', en: t, ja: t, p: [], user: true, absent: true }); }
    if (k.kind !== 'value') return null;
    const v = k.last.replace(/−/g, '-');
    if (!/^-?\d+(?:\.\d+)?(?:E[-+]?\d+)?$/i.test(v)) return null;
    return { v, approx: k.approx || k.text.includes(' ≈ ') };
  }
  // a number typed (with a unit or not) as a number of the unit: "44.1 kHz" → 44100 (Hz)
  async function qty(text, unit) {
    const t = toEng(String(text).trim());
    if (!t) return null;
    // ((2.0.0, the review of 12-07 14:38, 5) a number too large for the tools (1e309, 1E400 s), refused with the reason, as numIn does)
    const big = () => SetErr('t.too-large.5e3304', 'Too large: {0}', '大きすぎます：{0}', clipT(String(text), 20));
    if (/^\d+(?:\.\d+)?(?:e[-+]?\d+)?$/i.test(t)) { if (!Number.isFinite(Number(t))) throw big(); return { v: t, approx: false }; }
    if (t.length > 60 || /[;{}[\]]/.test(t)) throw SetErr('t.not-understood.769f20', 'Not understood: {0}', '読めません：{0}', text);
    const r = await eng('(' + t + ') / (1 ' + unit + ')', true);
    if (!r) throw SetErr('t.not-understood.769f20', 'Not understood: {0}', '読めません：{0}', text);
    if (!Number.isFinite(Number(r.v))) throw big();
    return r;
  }
  // a decimal shown: whole and short as it is, else ≈ with 10 significant digits; the decimal sign and the groups of the settings
  function pcmNum(x) {
    let s = x.v, ap = x.approx;
    const [i, f] = s.replace('-', '').split(/E/i)[0].split('.');
    if (/E/i.test(s) || (f && f.length > 10) || (i.length > 15)) {
      const r = Number(NUMS.sigText(s, 10)).toPrecision(10); // num-ok: count (10 digits, rounded as decimals: the number near 0.99840064995 is below it)
      ap = ap || !NUMS.decEq(r, s); // ((2.2.1, NG-707) of the decimal: 1234567890.00000000000000001 is not = 1234567890)
      s = r.replace(/(\.\d*?)0+(e|$)/, '$1$2').replace(/\.(e|$)/, '$1');
      if (/e/.test(s)) s = s.replace(/e\+?(-?)(\d+)/, ' × 10^$1$2');
    }
    return (ap ? '≈ ' : '') + A.groupText(A.toDisplay(s));
  }
  const PCM_EX = { cd: { f: '44.1 kHz', n: '16', ch: '2', t: '1 min', fm: '20 kHz' }, tel: { f: '8 kHz', n: '8', ch: '1', t: '1 s', fm: '3.4 kHz' }, voice: { f: '16 kHz', n: '16', ch: '1', t: '10 min', fm: '' } };
  tools.pcm = function (arg) {
    const p = toolPanel('pcm', T('t.pcm-the-amount-of-data-of.bf6519', 'PCM: the amount of data of sound', 'PCM（音のデータ量）'), (p) => {
      const sv = Object.assign({}, PCM_EX.cd, kept('pcm') || {});
      const [rF, inF] = field(T('t.sampling-frequency-fs.2bb56c', 'Sampling frequency fs', '標本化周波数 fs'), sv.f, { ph: '44.1 kHz', keys: 'amount', units: 'kHz Hz MHz' });
      const [rN, inN] = field(T('t.bits-a-sample-quantization.e3929f', 'Bits per sample (quantization)', '量子化ビット数'), sv.n, { mode: 'numeric', ph: '16', keys: 'count' });
      const [rC, inC] = field(T('t.channels-1-mono-2-stereo.1bcf9b', 'Channels (1 mono, 2 stereo)', 'チャンネル数（1 モノラル、2 ステレオ）'), sv.ch, { mode: 'numeric', ph: '2', keys: 'count' });
      const [rT, inT] = field(T('t.time.6c82e6', 'Time', '時間'), sv.t, { ph: '1 min', keys: 'amount', units: 'min s h ms' });
      const [rM, inM] = field(T('t.highest-frequency-of-the.9d5db2', 'Highest frequency of the sound (optional)', '音の最高周波数（省略可）'), sv.fm, { ph: '20 kHz', keys: 'amount', units: 'kHz Hz MHz' });
      const msg = msgEl();
      const out = outBox();
      const hint = el('div', { class: 'form-hint', text: T('t.a-frequency-in-hz-or-with.457db3', 'A frequency in Hz, or with its unit (44.1 kHz); a time in seconds, or with units (3 min 20 s). The amount of data = fs × bits × channels × time (bits), ÷ 8 for bytes. MB here is 1,000,000 bytes (as in the exams), MiB 1,048,576 bytes. Every number is worked out by the engine.',
        '周波数は Hz、または単位つき（44.1 kHz）。時間は秒、または単位つき（3 min 20 s）。データ量 = fs × ビット数 × チャンネル数 × 時間（ビット）、÷ 8 でバイト。ここでの MB は 1,000,000 バイト（試験と同じ）、MiB は 1,048,576 バイト。数はすべてエンジンで計算します。') });
      let seq = 0;
      const gen = { next: () => ++seq };
      const run = A.answersOf([out], async () => {
        const my = gen.next();
        keep('pcm', { f: inF.value, n: inN.value, ch: inC.value, t: inT.value, fm: inM.value });
        msg.textContent = '';
        try {
          const whole = (t, max) => { const r = NUMS.readField(t, numFormat(), { int: true, min: 1, max }); return r.kind === 'num' ? Number(r.dec) : 0; }; // num-ok: count
          const n = whole(inN.value, PCM_LIM.n), ch = whole(inC.value, PCM_LIM.ch);
          if (!n) throw SetErr('t.bits-a-sample-a-whole-number.ebe47a', 'Bits per sample: a whole number from 1 to {0}', '量子化ビット数は 1〜{0} の整数です', PCM_LIM.n);
          if (!ch) throw SetErr('t.channels-a-whole-number-from.1528e5', 'Channels: a whole number from 1 to {0}', 'チャンネル数は 1〜{0} の整数です', PCM_LIM.ch);
          const f = await qty(inF.value, 'Hz'), t = await qty(inT.value, 's'), fm = inM.value.trim() ? await qty(inM.value, 'Hz') : null;
          if (my !== seq) return;
          if (!f || !(Number(f.v) > 0) || Number(f.v) > PCM_LIM.f) throw SetErr('t.the-sampling-frequency-more.c3789c', 'The sampling frequency: more than 0 Hz, up to 10¹² Hz', '標本化周波数は 0 Hz より大きく 10¹² Hz までです');
          if (!t || !(Number(t.v) >= 0) || Number(t.v) > PCM_LIM.t) throw SetErr('t.the-time-from-0-s-to-10-s.1caa12', 'The time: from 0 s to 10⁹ s', '時間は 0〜10⁹ 秒です');
          if (fm && !(Number(fm.v) > 0)) throw SetErr('t.the-highest-frequency-more.e18e14', 'The highest frequency: more than 0 Hz', '最高周波数は 0 Hz より大きくしてください');
          const F = f.v, Tt = t.v, per = n * ch;
          const bytesUnit = (b) => { const x = Number(b); return x >= 1e12 ? ['TB', '1e12', 'TiB', '1099511627776'] : x >= 1e9 ? ['GB', '1e9', 'GiB', '1073741824'] : x >= 1e6 ? ['MB', '1e6', 'MiB', '1048576'] : ['kB', '1e3', 'KiB', '1024']; };
          const [rate, total, bytes, lev, half] = await Promise.all([eng(F + ' * ' + per), eng(F + ' * ' + per + ' * ' + Tt), eng(F + ' * ' + per + ' * ' + Tt + ' / 8'), eng('2^' + n), eng(F + ' / 2')]);
          if (my !== seq) return;
          if (!rate || !total || !bytes || !lev || !half) throw SetErr('t.not-worked-out-too-large.08da7c', 'Not worked out (too large?)', '計算できません（値が大きすぎる可能性があります）');
          const bu = bytesUnit(bytes.v);
          const pu = Number(F) >= 1e7 ? ['ns', '1e9'] : Number(F) >= 1e3 ? ['µs', '1e6'] : Number(F) >= 1 ? ['ms', '1e3'] : ['s', '1'];
          const [dec, bin, kbit, per1] = await Promise.all([eng(bytes.v + ' / ' + bu[1]), eng(bytes.v + ' / ' + bu[3]), eng(rate.v + ' / 1000'), eng(pu[1] + ' / ' + F)]);
          const twice = fm ? await eng('2 * ' + fm.v) : null;
          if (my !== seq) return;
          if (!dec || !bin || !kbit || !per1) throw SetErr('t.not-worked-out-too-large.08da7c', 'Not worked out (too large?)', '計算できません（値が大きすぎる可能性があります）');
          const N = pcmNum, hz = (x) => (Number(x.v) >= 1000 ? N({ v: String(Number(x.v) / 1000), approx: x.approx }) + ' kHz' : N(x) + ' Hz');
          const fT = N(f), tT = N(t);
          out.textContent = '';
          const ans = el('div', { class: 'it-ans' }, el('span', { class: 'it-ans-v', text: N(bytes) + ' B' }), el('span', { class: 'it-ans-n', text: ' = ' + N(total) + ' bit' }),
            el('div', { class: 'it-note', text: N(dec) + ' ' + bu[0] + ' (' + N(bin) + ' ' + bu[2] + ')' }));
          const steps = [
            TF('t.one-sample-bit-channel-s-bit.e46568', 'One sample: {0} bit × {1} channel(s) = {2} bit', '1 回の標本化：{0} ビット × {1} チャンネル = {2} ビット', N({ v: String(n) }), N({ v: String(ch) }), N({ v: String(per) })),
            TF('t.one-second-bit-times-bit-s.448c7d', 'One second: {0} bit × {1} times = {2} bit/s', '1 秒間：{0} ビット × {1} 回 = {2} ビット/秒', N({ v: String(per) }), fT, N(rate)),
            TF('t.s-bit-s-s-bit-8-b.2ae837', '{0} s: {1} bit/s × {0} s = {2} bit, ÷ 8 = {3} B', '{0} 秒間：{1} ビット/秒 × {0} 秒 = {2} ビット、÷ 8 = {3} バイト', tT, N(rate), N(total), N(bytes))
          ];
          const rows = [
            [T('t.bit-rate.eddca7', 'Bit rate', 'ビットレート'), N(rate) + ' bit/s = ' + N(kbit) + ' kbit/s'],
            [T('t.sampling-period-t-1-fs.cdf8e5', 'Sampling period T = 1/fs', '標本化周期 T = 1/fs'), N(per1) + ' ' + pu[0]],
            [T('t.levels-of-quantization-2.50a135', 'Levels of quantization 2ⁿ', '量子化の段階 2ⁿ'), '2^' + n + ' = ' + N(lev)],
            [T('t.highest-frequency-taken-fs-2.8efe97', 'Highest frequency taken (fs/2)', '再現できる最高周波数（fs/2）'), hz(half)]
          ];
          let thm = T('t.the-sampling-theorem-sample.2fd0cf', 'The sampling theorem: sample at more than twice the highest frequency of the sound (fs > 2 fmax).', '標本化定理：音の最高周波数の 2 倍より高い周波数で標本化します（fs > 2 fmax）。');
          let ok = null;
          if (fm && twice) {
            ok = Number(F) > Number(twice.v);
            thm += ' ' + (ok ? TF('t.2-the-sound-is-kept.b79fd6', '{0} > 2 × {1} = {2}: the sound is kept.', '{0} > 2 × {1} = {2} なので、音は保たれます。', hz(f), hz(fm), hz(twice)) : TF('t.2-too-low-the-high-sounds.631676', '{0} ≤ 2 × {1} = {2}: too low, the high sounds turn into other sounds (aliasing).', '{0} ≤ 2 × {1} = {2} なので低すぎます。高い音は別の音になります（エイリアシング）。', hz(f), hz(fm), hz(twice)));
          }
          const pcmIn = () => inF.value + ', ' + inN.value + ' bit, ' + inC.value + ' ch, ' + inT.value + (inM.value.trim() ? ', fmax ' + inM.value : '');
          out.append(block(T('t.amount-of-data.a5cba5', 'Amount of data', 'データ量'), ans, answerBar({ tool: 'pcm', val: () => valueFor(bytes, 'B'), input: pcmIn, text: () => ans.textContent.replace(/\s+/g, ' ').trim(), answer: () => N(bytes) + ' B = ' + N(total) + ' bit', state: () => ({ f: inF.value, n: inN.value, ch: inC.value, t: inT.value, fm: inM.value }), title: 'PCM',
            memo: () => ['# PCM: ' + pcmIn()].concat(steps.map((x) => '# ' + x)), table: () => ({ head: [T('t.quantity.44f6af', 'Quantity', '項目'), T('t.value.8dce17', 'Value', '値')], rows: [[T('t.amount-of-data.a5cba5', 'Amount of data', 'データ量'), N(bytes) + ' B = ' + N(total) + ' bit']].concat(rows), title: 'PCM', name: 'pcm' }) })),
            block(T('t.steps.cdde4f', 'Steps', '途中式'), el('ol', { class: 'it-steps3' }, ...steps.map((x) => el('li', { text: x })))),
            block('', table(null, rows)),
            el('div', { class: 'it-note it-thm' + (ok === false ? ' it-bad-t' : ''), text: (ok === null ? '' : ok ? '✓ ' : '✗ ') + thm }),
            el('div', { class: 'it-note', text: T('t.mb-1-000-000-bytes-as-in-the.0a3016', 'MB: 1,000,000 bytes (as in the exams); MiB: 1,048,576 bytes.', 'MB は 1,000,000 バイト（試験と同じ）、MiB は 1,048,576 バイト。') }));
          out._last = { bytes: bytes.v, total: total.v, rate: rate.v, lev: lev.v, per1: per1.v, half: half.v, ok };
        } catch (e) { if (my !== seq) return; out.textContent = ''; msg.textContent = errText(e); out._last = null; }
      }, 300, gen);
      for (const i of [inF, inN, inC, inT, inM]) i.addEventListener('input', run);
      p.body.append(el('div', { class: 'it-tool' }, exampleRow([
        [T('t.cd-1-min.531b47', 'CD (1 min)', 'CD（1 分）'), PCM_EX.cd], [T('t.telephone-1-s.047d10', 'Telephone (1 s)', '電話（1 秒）'), PCM_EX.tel], [T('t.voice-10-min.fbe941', 'Voice (10 min)', '音声（10 分）'), PCM_EX.voice]
      ], (v) => { inF.value = v.f; inN.value = v.n; inC.value = v.ch; inT.value = v.t; inM.value = v.fm; run(); }), rF, rN, rC, rT, rM, msg, out, hint));
      p.run = run;
      p.setState = (st) => { if (st.f !== undefined) inF.value = st.f; if (st.n !== undefined) inN.value = st.n; if (st.ch !== undefined) inC.value = st.ch; if (st.t !== undefined) inT.value = st.t; if (st.fm !== undefined) inM.value = st.fm; run(); };
    });
    if (arg && arg.state && p.setState) p.setState(arg.state); else p.run();
    return p;
  };

  // ================================================================ 8. Graph theory
  // A graph: { V: [names], E: [{ u, v, w, wd, wi }] (u, v: places in V; w: the weight or null, wd: its decimal text, wi: grDone), dir: directed, wt: weighted }. Read from lines of
  // edges (A → B, A - B, A → B 5, chains A → B → C, several on a line with commas), a CSV of edges (from,to,weight), an adjacency matrix
  // (0/1 or weights, with the names or not), an adjacency list (A: B, C) or arrays (from = [1, 1, 2], to = [2, 3, 3]). The kinds (simple,
  // Kₙ, bipartite, Euler, Hamilton, regular, tree, DAG) with their reasons, the four representations linked, walks of length k by Mᵏ
  // (the engine), Dijkstra step by step (Bellman–Ford for negative weights), DFS, BFS, the topological order. (The review of 12-06, 12:04.)
  const GR_MAXV = 200, GR_MAXE = 2000, GR_DIA = 40, GR_NAME = 20, GR_WALKS = 200, GR_K = 20, GR_HAM = 400000, GR_TBL = 40;
  const GR_DIR = ['→', '->', '⇒', '=>'], GR_BOTH = ['↔', '<->'], GR_UND = ['—', '–', '--', '-', '―'];
  const GR_OP = /\s*(<->|↔|->|→|⇒|=>|--|—|–|―|-)\s*/;
  function grName(t) {
    t = String(t === undefined || t === null ? '' : t).trim(); // ((2.2.1, NG-609) "," alone had two vertices named undefined)
    if (!t) throw SetErr('t.a-name-of-a-vertex-is.d9bb00', 'A name of a vertex is missing', '頂点の名前がありません');
    if (Array.from(t).length > GR_NAME) throw SetErr('t.a-name-of-a-vertex-is-up-to.5b75c1', 'A name of a vertex is up to {0} letters: {1}', '頂点の名前は {0} 文字までです：{1}', GR_NAME, clipT(t, 12));
    if (!/^[\p{L}\p{N}_.'’]+$/u.test(t)) throw SetErr('t.not-a-name-of-a-vertex.0fe495', 'Not a name of a vertex: {0}', '頂点の名前として読めません：{0}', clipT(t, 16));
    return t;
  }
  function grWeight(t) {
    const s = toEng(String(t).trim()).replace(/−/g, '-');
    if (!/^-?\d+(?:\.\d+)?$/.test(s)) throw SetErr('t.not-a-weight.bf5619', 'Not a weight: {0}', '重みとして読めません：{0}', clipT(String(t), 16));
    const x = Number(s);
    if (!Number.isFinite(x) || Math.abs(x) > 1e12) throw SetErr('t.a-weight-is-too-large.37a2dd', 'A weight is too large: {0}', '重みが大きすぎます：{0}', clipT(String(t), 16));
    return x;
  }
  // ((2.1.0, R3-05) a weight of an edge: its number and its decimal text as typed ("-0.0000002"), from which its digits are counted (the
  // double's text would be "-2e-7"); grWeight takes no exponent, so the text has none
  function grWeightDec(t) { const x = grWeight(t); return { x, d: toEng(String(t).trim()).replace(/−/g, '-').replace(/^-(?=0*(?:\.0*)?$)/, '') }; }
  function graphParse(text) {
    const lines = String(text).split('\n').map((l) => l.replace(/(^|\s)#.*$/, '').trim()).filter(Boolean);
    if (!lines.length) return null;
    if (lines.length > GR_MAXE + GR_MAXV) throw SetErr('t.up-to-lines.d752a5', 'Up to {0} lines', '{0} 行までです', GR_MAXE + GR_MAXV);
    const V = [], idx = new Map(), E = [], notes = [];
    const vx = (t) => { const nm = grName(t); if (!idx.has(nm)) { if (V.length >= GR_MAXV) throw SetErr('t.up-to-vertices.e4b058', 'Up to {0} vertices', '頂点は {0} 個までです', GR_MAXV); idx.set(nm, V.length); V.push(nm); } return idx.get(nm); };
    // (w: a weight from grWeightDec, or none; the edge keeps its number w and its decimal text wd)
    const edge = (a, b, w) => { if (E.length >= GR_MAXE) throw SetErr('t.up-to-edges.070a01', 'Up to {0} edges', '辺は {0} 本までです', GR_MAXE); E.push({ u: vx(a), v: vx(b), w: w === undefined ? null : w.x, wd: w === undefined ? null : w.d }); };
    const sep = A.commaMode() ? /[\s;\t]+/ : /[\s,;\t]+/;
    const isNum = (t) => /^[−-]?\d+(?:[.,]\d+)?$/.test(t);
    const toks = lines.map((l) => l.split(sep).filter(Boolean));
    // an adjacency matrix: n rows of n numbers (the names 1 … n), or a row of n names and n rows of a name and n numbers
    const n0 = lines.length;
    const plain = n0 >= 2 && toks.every((r) => r.length === n0 && r.every(isNum));
    const named = !plain && n0 >= 3 && toks[0].length === n0 - 1 && toks.slice(1).every((r) => r.length === n0 && r.slice(1).every(isNum)) && !lines.some((l) => /[→⇒↔:：=]/.test(l));
    if (plain || named) {
      const n = plain ? n0 : n0 - 1;
      const names = plain ? Array.from({ length: n }, (x, i) => String(i + 1)) : toks[0];
      if (named && toks.slice(1).some((r, i) => r[0] !== names[i])) throw SetErr('t.the-names-of-the-rows-are.56bd5d', 'The names of the rows are not those of the columns', '行の名前が列の名前と同じではありません');
      const M = (plain ? toks : toks.slice(1).map((r) => r.slice(1))).map((r) => r.map(grWeightDec));
      names.forEach(vx);
      const sym = M.every((r, i) => r.every((x, j) => x.x === M[j][i].x));
      const w01 = M.every((r) => r.every((x) => x.x === 0 || x.x === 1));
      if (!w01) notes.push(T('t.numbers-other-than-0-and-1.07a84f', 'Numbers other than 0 and 1 are read as weights', '0 と 1 以外の数は重みとして読みました'));
      for (let i = 0; i < n; i++) for (let j = sym ? i : 0; j < n; j++) if (M[i][j].x !== 0) edge(names[i], names[j], w01 ? undefined : M[i][j]);
      return grDone({ V, E, dir: !sym, notes, from: 'matrix' });
    }
    // arrays: from = [...], to = [...], weight = [...]
    const arr = {};
    for (const l of lines) { const m = /^(from|to|weight|始点|終点|重み|u|v|w)\s*[=:：]\s*\[?(.*?)\]?\s*;?$/i.exec(l); if (m) arr[{ 始点: 'from', 終点: 'to', 重み: 'weight', u: 'from', v: 'to', w: 'weight' }[m[1]] || m[1].toLowerCase()] = m[2].split(A.commaMode() ? /[\s;]+/ : /[\s,;]+/).filter(Boolean).map((x) => x.replace(/^["']|["']$/g, '')); }
    if (arr.from && arr.to && Object.keys(arr).length === lines.length) {
      if (arr.from.length !== arr.to.length || (arr.weight && arr.weight.length !== arr.from.length)) throw SetErr('t.the-arrays-are-not-of-the.2b774e', 'The arrays are not of the same length', '配列の長さがそろっていません');
      arr.from.forEach((a, i) => edge(a, arr.to[i], arr.weight ? grWeightDec(arr.weight[i]) : undefined));
      return grDone({ V, E, dir: true, notes, from: 'arrays' });
    }
    // an adjacency list: A: B, C (directed, unless every arc has its way back)
    if (lines.every((l) => /^[^:：→\-]+[:：]/.test(l))) {
      for (const l of lines) {
        const m = /^([^:：]+)[:：](.*)$/.exec(l), a = vx(m[1]);
        for (const b of m[2].split(/[\s,;、]+/).filter(Boolean)) edge(V[a], b);
      }
      const key = (x) => x.u + '>' + x.v, cnt = new Map();
      for (const x of E) cnt.set(key(x), (cnt.get(key(x)) || 0) + 1);
      const back = E.every((x) => (cnt.get(x.v + '>' + x.u) || 0) === cnt.get(key(x)));
      if (back) {
        // each edge written from both ends: once
        const left = new Map(), E2 = [];
        for (const x of E) { const k = Math.min(x.u, x.v) + '-' + Math.max(x.u, x.v); const c = left.get(k) || 0; if (x.u === x.v || c % 2 === 0) E2.push(x); left.set(k, c + 1); }
        return grDone({ V, E: E2, dir: false, notes, from: 'list' });
      }
      return grDone({ V, E, dir: true, notes, from: 'list' });
    }
    // lines of edges, or a CSV of edges (from,to[,weight]: directed; with the decimal comma ; or a tab between)
    const hasOp = (t) => /[^\s\-<]\s*(?:<->|↔|->|→|⇒|=>|--|—|–|―|-)\s*[^\s\->]/.test(t);
    let dirOps = 0, undOps = 0, spaced = false;
    // the cells of a row of a CSV (with the decimal comma, or ; or a tab in the row: ; and tabs between)
    const cells = (l) => l.split(A.commaMode() || /[;\t]/.test(l) ? /\s*[;\t]\s*/ : /\s*,\s*/).filter((x) => x !== '').map((x) => x.replace(/^["']|["']$/g, ''));
    // ((2.1.0, R3-08) a row of a CSV whose weight is negative ("A,B,-2", "A;B;-2,5", tabs, quotes): its "-" is the sign of the weight,
    // not an edge "A,B, - 2" (until then "Not a name of a vertex: A,B,"). Two names and a signed number, as the head from,to,weight says)
    const csvRow = (l) => { const c = cells(l); return c.length === 3 && c.slice(0, 2).every((x) => /^[\p{L}\p{N}_.'’]+$/u.test(x)) && /^[−-]\d+(?:[.,]\d+)?$/.test(c[2]); };
    for (const l of lines) {
      if (/^(from|始点)\s*[,;\t]/i.test(l)) continue; // the head of a CSV
      if (!hasOp(l) || csvRow(l)) {
        const parts = cells(l), bare = parts.length === 1 ? parts[0].split(/\s+/) : [];
        // ((2.6.0, D-278) "A B 3", two names and a weight with spaces between: an edge without a direction, and it is said)
        if (bare.length === 3 && isNum(bare[2])) { undOps++; edge(bare[0], bare[1], grWeightDec(bare[2])); if (!spaced) { spaced = true; notes.push(T('t.rows-like-a-b-5-are-read-as.aa01ee', 'Rows like “A B 5” are read as edges without a direction (A → B 5 has one)', '「A B 5」の形の行は、向きのない辺として読みました（向きがあれば A → B 5）')); } continue; }
        if (parts.length === 1) { vx(parts[0]); continue; }
        if (!parts.length || parts.length > 3) throw SetErr('t.not-understood.769f20', 'Not understood: {0}', '読めません：{0}', clipT(l, 30));
        dirOps++;
        edge(parts[0], parts[1], parts[2] !== undefined ? grWeightDec(parts[2]) : undefined);
        continue;
      }
      // several edges on a line: A - B, B - C
      const pieces = l.split(A.commaMode() ? /\s*[;、]\s*/ : /\s*[,;、]\s*/);
      const many = pieces.length > 1 && pieces.every(hasOp);
      for (const piece of many ? pieces : [l]) {
        let sx = piece, w;
        // a weight at the end: A → B 5, A → B : 5, A → B (5) (not 1 - 2, where 2 is a vertex)
        const mw = /\s*(?:[:：]\s*|\(\s*|\s)([−-]?\d+(?:[.,]\d+)?)\s*\)?$/.exec(sx);
        if (mw) { const rest = sx.slice(0, mw.index); const r = rest.split(GR_OP); if (r.length >= 3 && r[r.length - 1].trim()) { sx = rest; w = grWeightDec(mw[1]); } }
        const part = sx.split(GR_OP);
        if (part.length < 3 || part.some((x, i) => i % 2 === 0 && !x.trim())) throw SetErr('t.not-understood.769f20', 'Not understood: {0}', '読めません：{0}', clipT(piece, 30));
        for (let i = 1; i < part.length; i += 2) {
          const op = part[i], a = part[i - 1], b = part[i + 1];
          const last = i === part.length - 2;
          if (GR_DIR.indexOf(op) >= 0) { dirOps++; edge(a, b, last ? w : undefined); }
          else if (GR_BOTH.indexOf(op) >= 0) { edge(a, b, last ? w : undefined); E[E.length - 1].both = true; }
          else { undOps++; edge(a, b, last ? w : undefined); }
        }
      }
    }
    if (dirOps && undOps) throw SetErr('t.either-arrows-a-directed.6b0418', 'Either arrows (→, a directed graph) or lines (-, undirected), not both', '矢印（→、有向グラフ）か線（-、無向グラフ）のどちらかにしてください');
    const dir = dirOps > 0;
    // ↔ in a directed graph: both ways
    if (dir) for (const x of E.slice()) if (x.both) { delete x.both; edge(V[x.v], V[x.u], x.w === null ? undefined : { x: x.w, d: x.wd }); }
    for (const x of E) delete x.both;
    return grDone({ V, E, dir, notes, from: 'lines' });
  }
  function grDone(G) {
    G.wt = G.E.some((x) => x.w !== null);
    if (G.wt && G.E.some((x) => x.w === null)) { G.notes.push(T('t.an-edge-without-a-weight.93d517', 'An edge without a weight: weight 1', '重みのない辺は重み 1 にしました')); for (const x of G.E) if (x.w === null) { x.w = 1; x.wd = '1'; } }
    if (!G.wt) for (const x of G.E) { x.w = 1; x.wd = '1'; }
    // the weights as whole numbers (wi = the weight × 10^dec): the sums exact. ((2.1.0, R3-05) Counted from the decimal texts as typed:
    // until then from the double's text, which is "1e-7" for 0.0000001 (no "." in it: 0 decimals, every weight rounded to 0), and at
    // most 9 decimals (0.0000000001 rounded to 0 without a word.) A weight of more digits than a whole number of JavaScript holds
    // exactly (2⁵³), or sums that could pass it, are not rounded: G.exactErr says so (graphParse is also used by the algorithms tool,
    // whose numbers are doubles: there it changes nothing)
    const parts = G.E.map((x) => { const m = /^(-?)(\d+)(?:\.(\d+))?$/.exec(x.wd); return m ? { neg: !!m[1], i: m[2], f: m[3] || '' } : null; });
    G.exactErr = null; G.dec = 0; G.scale = 1;
    if (parts.some((q) => !q)) { G.exactErr = new Error('graph: a weight without its decimal text'); return G; } // (not by graphParse: "Not understood")
    const dec = Math.max(0, ...parts.map((q) => q.f.length));
    const big = parts.map((q) => BigInt((q.neg ? '-' : '') + q.i + q.f.padEnd(dec, '0')));
    // the largest sum used: a simple path (each edge once), twice for a step of Dijkstra; Bellman–Ford with negative weights goes
    // round a cycle up to n times in n rounds (each arc once a round): (2n + 2) times the sum of all
    const sumAbs = big.reduce((t, b) => t + (b < 0n ? -b : b), 0n), neg = big.some((b) => b < 0n);
    const room = BigInt(Number.MAX_SAFE_INTEGER) / BigInt(neg ? 2 * G.V.length + 2 : 2);
    if (sumAbs > room) { G.exactErr = SetErr('t.the-weights-have-too-many.13493b', 'The weights have too many digits to add up exactly: use fewer digits', '重みの桁が多すぎて、正確に足せません。桁を減らしてください'); return G; }
    G.E.forEach((x, e) => { x.wi = Number(big[e]); });
    G.dec = dec;
    G.scale = Math.pow(10, dec);
    return G;
  }
  // a whole number of the weights (× 10^dec) as a decimal text: 2 with dec 7 is "0.0000002" (exact; not through a division)
  function grDecText(G, i) {
    if (!G.dec) return String(i);
    const neg = i < 0, s = String(Math.abs(i)).padStart(G.dec + 1, '0');
    const t = (s.slice(0, s.length - G.dec) + '.' + s.slice(s.length - G.dec)).replace(/\.?0+$/, '');
    return (neg && t !== '0' ? '-' : '') + t;
  }
  // a number of the weights as shown (whole numbers inside: back to the decimals); −∞: a vertex that a negative cycle reaches (R3-06)
  const grW = (G, x) => (x === Infinity ? '∞' : x === -Infinity ? '−∞' : num(grDecText(G, x)).replace('-', '−'));
  // the edges out of each vertex: [{ to, e }] (undirected: both ways, a loop once)
  function grAdj(G) {
    const out = G.V.map(() => []), inn = G.V.map(() => []);
    G.E.forEach((x, e) => { out[x.u].push({ to: x.v, e }); if (G.dir) inn[x.v].push({ to: x.u, e }); else if (x.u !== x.v) out[x.v].push({ to: x.u, e }); });
    return { out, inn };
  }
  function grDeg(G) {
    const n = G.V.length, d = Array(n).fill(0), i = Array(n).fill(0), o = Array(n).fill(0);
    for (const x of G.E) { if (G.dir) { o[x.u]++; i[x.v]++; } d[x.u]++; d[x.v]++; }
    return { deg: d, in: i, out: o };
  }
  // the components (the directions left out)
  function grComp(G) {
    const n = G.V.length, und = G.V.map(() => []), comp = Array(n).fill(-1);
    G.E.forEach((x) => { und[x.u].push(x.v); und[x.v].push(x.u); });
    let nc = 0;
    for (let s = 0; s < n; s++) if (comp[s] < 0) { const st = [s]; comp[s] = nc; while (st.length) { const a = st.pop(); for (const b of und[a]) if (comp[b] < 0) { comp[b] = nc; st.push(b); } } nc++; }
    return { comp, nc };
  }
  // the strongly connected components (Tarjan, without recursion)
  function grSCC(G) {
    const n = G.V.length, { out } = grAdj(G), index = Array(n).fill(-1), low = Array(n).fill(0), on = Array(n).fill(false), st = [], comps = [];
    let k = 0;
    for (let s = 0; s < n; s++) {
      if (index[s] >= 0) continue;
      const call = [[s, 0]]; index[s] = low[s] = k++; st.push(s); on[s] = true;
      while (call.length) {
        const top = call[call.length - 1], [v, i] = top;
        if (i < out[v].length) {
          top[1]++;
          const w = out[v][i].to;
          if (index[w] < 0) { index[w] = low[w] = k++; st.push(w); on[w] = true; call.push([w, 0]); } else if (on[w]) low[v] = Math.min(low[v], index[w]);
        } else {
          call.pop();
          if (call.length) { const p = call[call.length - 1][0]; low[p] = Math.min(low[p], low[v]); }
          if (low[v] === index[v]) { const c = []; let w; do { w = st.pop(); on[w] = false; c.push(w); } while (w !== v); comps.push(c); }
        }
      }
    }
    return comps;
  }
  // a cycle as its vertices and edges: { V: [a, b, …, a], E: [e…] } (directed: along the arrows), or null
  function grCycle(G) {
    const n = G.V.length, { out } = grAdj(G);
    const lp = G.E.findIndex((x) => x.u === x.v);
    if (lp >= 0) return { E: [lp] };
    const col = Array(n).fill(0), pv = Array(n).fill(-1), pe = Array(n).fill(-1);
    for (let s0 = 0; s0 < n; s0++) {
      if (col[s0]) continue;
      const call = [[s0, 0]]; col[s0] = 1;
      while (call.length) {
        const top = call[call.length - 1], [v, i] = top;
        if (i < out[v].length) {
          top[1]++;
          const { to: w, e } = out[v][i];
          if (!G.dir && e === pe[v]) continue; // (not back along the same edge)
          if (col[w] === 1) {
            // the tree path w … v, then the edge v → w
            const back = []; let a = v;
            while (a !== w) { back.push(pe[a]); a = pv[a]; }
            return { E: back.reverse().concat([e]) };
          }
          if (!col[w]) { col[w] = 1; pv[w] = v; pe[w] = e; call.push([w, 0]); }
        } else { col[v] = 2; call.pop(); }
      }
    }
    return null;
  }
  // the vertices of a cycle from its edges (in order): a → … → a
  function grCycleVs(G, es) {
    if (!es.length) return [];
    const x0 = G.E[es[0]];
    let a = es.length > 1 ? (x0.u === G.E[es[1]].u || x0.u === G.E[es[1]].v ? x0.v : x0.u) : x0.u;
    if (G.dir) a = x0.u;
    const vs = [a];
    for (const e of es) { const x = G.E[e]; a = G.dir ? x.v : x.u === a ? x.v : x.u; vs.push(a); }
    return vs;
  }
  // Kahn: the topological order, or null (a cycle)
  function grTopo(G) {
    const n = G.V.length, { out } = grAdj(G), indeg = Array(n).fill(0);
    for (const x of G.E) indeg[x.v]++;
    const q = [], order = [];
    for (let i = 0; i < n; i++) if (!indeg[i]) q.push(i);
    while (q.length) { q.sort((a, b) => a - b); const v = q.shift(); order.push(v); for (const { to } of out[v]) if (--indeg[to] === 0) q.push(to); }
    return order.length === n ? order : null;
  }
  // two colours (the directions left out), or an odd cycle: { col } or { odd: { E: [...] } }
  function grBip(G) {
    const n = G.V.length, und = G.V.map(() => []);
    G.E.forEach((x, e) => { und[x.u].push({ to: x.v, e }); if (x.u !== x.v) und[x.v].push({ to: x.u, e }); });
    const col = Array(n).fill(-1), pv = Array(n).fill(-1), pe = Array(n).fill(-1), dep = Array(n).fill(0);
    for (let s = 0; s < n; s++) {
      if (col[s] >= 0) continue;
      col[s] = 0; const q = [s];
      while (q.length) {
        const a = q.shift();
        for (const { to: b, e } of und[a]) {
          if (col[b] < 0) { col[b] = 1 - col[a]; pv[b] = a; pe[b] = e; dep[b] = dep[a] + 1; q.push(b); }
          else if (col[b] === col[a]) {
            // the paths up the tree from a and b to where they meet, and the edge a–b: a cycle of odd length
            if (a === b) return { odd: { E: [e] } };
            let x = a, y = b; const ex = [], ey = [];
            while (dep[x] > dep[y]) { ex.push(pe[x]); x = pv[x]; }
            while (dep[y] > dep[x]) { ey.push(pe[y]); y = pv[y]; }
            while (x !== y) { ex.push(pe[x]); x = pv[x]; ey.push(pe[y]); y = pv[y]; }
            return { odd: { E: ex.concat(ey, [e]) } };
          }
        }
      }
    }
    return { col };
  }
  // Euler: { kind: 'circuit' | 'trail', E: [edges in order], start } or { kind: 'none', why, bad: [vertices] }
  function grEuler(G) {
    const n = G.V.length, d = grDeg(G), { comp } = grComp(G);
    if (!G.E.length) return { kind: 'none', why: T('t.no-edges.ac189c', 'No edges', '辺がありません'), bad: [] };
    const used = G.V.map((x, i) => d.deg[i] > 0), c0 = comp[used.indexOf(true)];
    const apart = G.V.map((x, i) => i).filter((i) => used[i] && comp[i] !== c0);
    if (apart.length) return { kind: 'none', why: T('t.the-edges-are-not-all-joined.19ad60', 'The edges are not all joined (more than one component with edges)', '辺がつながっていません（辺のある成分が 2 つ以上）'), bad: apart };
    let start = used.indexOf(true), kind = 'circuit';
    if (!G.dir) {
      const odd = G.V.map((x, i) => i).filter((i) => d.deg[i] % 2);
      if (odd.length > 2) return { kind: 'none', why: TF('t.vertices-of-odd-degree-an.5f375c', '{0} vertices of odd degree (an Euler trail needs 0 or 2)', '次数が奇数の頂点が {0} 個（オイラー路には 0 個か 2 個）', odd.length), bad: odd };
      if (odd.length === 2) { kind = 'trail'; start = odd[0]; }
    } else {
      const plus = [], minus = [], bad = [];
      for (let i = 0; i < n; i++) { const df = d.out[i] - d.in[i]; if (df === 1) plus.push(i); else if (df === -1) minus.push(i); else if (df) bad.push(i); }
      if (bad.length || plus.length > 1 || minus.length > 1 || plus.length !== minus.length) return { kind: 'none', why: T('t.the-in-degree-and-the-out.789923', 'The in-degree and the out-degree differ at too many vertices', '入次数と出次数の違う頂点が多すぎます'), bad: bad.concat(plus, minus) };
      if (plus.length) { kind = 'trail'; start = plus[0]; }
    }
    // Hierholzer
    const { out } = grAdj(G), usedE = Array(G.E.length).fill(false), ptr = Array(n).fill(0), st = [{ v: start, e: -1 }], path = [];
    while (st.length) {
      const top = st[st.length - 1];
      while (ptr[top.v] < out[top.v].length && usedE[out[top.v][ptr[top.v]].e]) ptr[top.v]++;
      if (ptr[top.v] === out[top.v].length) { path.push(st.pop()); continue; }
      const { to, e } = out[top.v][ptr[top.v]]; usedE[e] = true; st.push({ v: to, e });
    }
    path.reverse();
    return { kind, start, E: path.slice(1).map((p) => p.e), V: path.map((p) => p.v) };
  }
  // Hamilton: a cycle through every vertex once ({ cycle: [v…], E }), or a path, searched with a limit of steps
  function grHamilton(G) {
    const n = G.V.length;
    if (n > 60) return { limit: true };
    const adj = G.V.map(() => new Map());
    G.E.forEach((x, e) => { if (x.u === x.v) return; if (!adj[x.u].has(x.v)) adj[x.u].set(x.v, e); if (!G.dir && !adj[x.v].has(x.u)) adj[x.v].set(x.u, e); });
    let steps = 0, hit = false;
    const t0 = Date.now();
    const search = (start, cyc) => {
      const path = [start], seen = Array(n).fill(false); seen[start] = true;
      const go = () => {
        if (++steps > GR_HAM || (steps % 2048 === 0 && Date.now() - t0 > 1500)) { hit = true; return false; }
        const v = path[path.length - 1];
        if (path.length === n) return !cyc || adj[v].has(start);
        // (the vertex with the fewest ways on first)
        const next = Array.from(adj[v].keys()).filter((w) => !seen[w]).sort((a, b) => adj[a].size - adj[b].size);
        for (const w of next) { seen[w] = true; path.push(w); if (go()) return true; path.pop(); seen[w] = false; if (hit) return false; }
        return false;
      };
      return go() ? path.slice() : null;
    };
    const edgesOf = (p, cyc) => { const es = []; for (let i = 0; i + 1 < p.length; i++) es.push(adj[p[i]].get(p[i + 1])); if (cyc) es.push(adj[p[p.length - 1]].get(p[0])); return es; };
    if (n >= 3 || (n === 2 && G.dir)) { const c = search(0, true); if (c) return { cycle: c.concat([c[0]]), E: edgesOf(c, true) }; }
    const cycLimit = hit;
    if (cycLimit) return { limit: true };
    for (let s = 0; s < n && !hit; s++) { const p = search(s, false); if (p) return { noCycle: true, path: p, E: edgesOf(p, false) }; }
    return hit ? { noCycle: true, limit: true } : { none: true };
  }
  // the matrix of the numbers of edges i → j (an undirected edge both ways, a loop once)
  function grMat(G, weights) {
    const n = G.V.length, M = G.V.map(() => Array(n).fill(0));
    // (weights 'wi': the whole numbers of grDone, × 10^dec; true: the weights as numbers)
    for (const x of G.E) { const c = weights === 'wi' ? x.wi : weights ? x.w : 1; M[x.u][x.v] += c; if (!G.dir && x.u !== x.v) M[x.v][x.u] += c; }
    return M;
  }
  function grMatPow(M, k) {
    const n = M.length, B = M.map((r) => r.map(BigInt));
    let R = M.map((r, i) => r.map((x, j) => (i === j ? 1n : 0n)));
    for (let t = 0; t < k; t++) R = R.map((r, i) => r.map((x, j) => { let s = 0n; for (let l = 0; l < n; l++) if (R[i][l] && B[l][j]) s += R[i][l] * B[l][j]; return s; }));
    return R;
  }
  // the walks of length k from i to j: the lists of edges (up to max)
  function grWalks(G, i, j, k, max) {
    const { out } = grAdj(G), res = [], cur = [];
    const go = (v, left) => {
      if (res.length >= max) return;
      if (!left) { if (v === j) res.push(cur.slice()); return; }
      for (const { to, e } of out[v]) { cur.push({ e, to }); go(to, left - 1); cur.pop(); if (res.length >= max) return; }
    };
    go(i, k);
    return res;
  }
  // Dijkstra step by step: { steps: [{ fix, d (after), rel: [[v, old, new, e]], drop: [[v, cand, e]] }], dist, prev (edges) }
  function grDijkstra(G, s) {
    if (G.exactErr) throw G.exactErr;
    const n = G.V.length, { out } = grAdj(G), W = (e) => G.E[e].wi;
    const dist = Array(n).fill(Infinity), prev = Array(n).fill(-1), done = Array(n).fill(false), steps = [];
    dist[s] = 0;
    for (;;) {
      let u = -1;
      for (let i = 0; i < n; i++) if (!done[i] && dist[i] < Infinity && (u < 0 || dist[i] < dist[u])) u = i;
      if (u < 0) break;
      done[u] = true;
      const rel = [], drop = [];
      for (const { to, e } of out[u]) {
        if (done[to]) { if (to !== u) drop.push([to, dist[u] + W(e), e, true]); continue; }
        const nd = dist[u] + W(e);
        if (nd < dist[to]) { rel.push([to, dist[to], nd, e]); dist[to] = nd; prev[to] = e; } else drop.push([to, nd, e, false]);
      }
      steps.push({ fix: u, d: dist.slice(), done: done.slice(), rel, drop });
    }
    return { steps, dist, prev };
  }
  // Bellman–Ford: { dist, prev, neg: a negative cycle reached (its edges) or null, rounds, inf: the vertices with no shortest distance
  // (−∞ in dist), negTo(t): a negative cycle from which t is reached (its edges) or null }
  // ((2.1.0, R3-06) Until then any negative cycle reached from s meant "no shortest path" for every end, also one that the cycle does
  // not reach (A → T 5 with B ⇄ C of −1 away from T: 5). A vertex still made shorter in round n is on a negative cycle or reached from
  // one; the vertices reached from those have no shortest distance (−∞), the others keep the distance of the n − 1 rounds.)
  function grBellman(G, s) {
    if (G.exactErr) throw G.exactErr;
    const n = G.V.length, dist = Array(n).fill(Infinity), prev = Array(n).fill(-1), W = (e) => G.E[e].wi;
    const arcs = [];
    G.E.forEach((x, e) => { arcs.push([x.u, x.v, e]); if (!G.dir && x.u !== x.v) arcs.push([x.v, x.u, e]); });
    dist[s] = 0;
    let rounds = 0, last = -1;
    const upd = []; // (the vertices made shorter in round n)
    for (let r = 0; r < n; r++) {
      let ch = false; last = -1;
      for (const [a, b, e] of arcs) if (dist[a] < Infinity && dist[a] + W(e) < dist[b]) { dist[b] = dist[a] + W(e); prev[b] = e; ch = true; last = b; if (r === n - 1 && upd.indexOf(b) < 0) upd.push(b); }
      rounds = r + 1;
      if (!ch) break;
    }
    const none = new Set();
    if (last < 0) return { dist, prev, neg: null, rounds, inf: none, negTo: () => null };
    // the edges of the cycle that the steps back along prev from v0 come to (n steps: on the cycle), or null when they end (no prev)
    const cycleFrom = (v0) => {
      let v = v0;
      for (let i = 0; i < n; i++) { if (prev[v] < 0) return null; const x = G.E[prev[v]]; v = G.dir ? x.u : (x.u === v ? x.v : x.u); }
      const es = []; let a = v;
      do { const e = prev[a]; if (e < 0) return null; es.push(e); const x = G.E[e]; a = G.dir ? x.u : (x.u === a ? x.v : x.u); } while (a !== v && es.length <= n);
      return a === v ? es.reverse() : null;
    };
    // the vertices reached from those of round n: no shortest distance; each with the vertex of round n it came from
    const outs = G.V.map(() => []);
    for (const [a, b] of arcs) outs[a].push(b);
    const from = new Map(), q = [];
    for (const v of upd) { from.set(v, v); q.push(v); }
    for (let k = 0; k < q.length; k++) for (const b of outs[q[k]]) if (!from.has(b)) { from.set(b, from.get(q[k])); q.push(b); }
    for (const v of from.keys()) { dist[v] = -Infinity; none.add(v); }
    // a negative cycle that reaches t: from a vertex of round n that reaches t (the first one found, then the others)
    const negTo = (t) => {
      if (!from.has(t)) return null;
      const reach = (u) => { const seen = new Set([u]), qq = [u]; for (let k = 0; k < qq.length; k++) for (const b of outs[qq[k]]) if (!seen.has(b)) { seen.add(b); qq.push(b); } return seen.has(t); };
      for (const u of [from.get(t)].concat(upd)) if (reach(u)) { const c = cycleFrom(u); if (c) return c; }
      return null;
    };
    return { dist, prev, neg: cycleFrom(last) || negTo(Array.from(none)[0]), rounds, inf: none, negTo };
  }
  // the path to t along prev: the edges from s
  function grPath(G, prev, s, t) {
    const es = []; let a = t;
    while (a !== s) { const e = prev[a]; if (e < 0 || es.length > G.V.length) return null; es.push(e); const x = G.E[e]; a = G.dir ? x.u : (x.u === a ? x.v : x.u); }
    return es.reverse();
  }
  function grBFS(G, s) {
    const n = G.V.length, { out } = grAdj(G), dist = Array(n).fill(Infinity), prev = Array(n).fill(-1), order = [s];
    dist[s] = 0;
    for (let k = 0; k < order.length; k++) { const v = order[k]; for (const { to, e } of out[v].slice().sort((a, b) => a.to - b.to)) if (dist[to] === Infinity) { dist[to] = dist[v] + 1; prev[to] = e; order.push(to); } }
    return { order, dist, prev };
  }
  function grDFS(G, s) {
    const { out } = grAdj(G), seen = Array(G.V.length).fill(false), order = [], tree = [];
    const st = [[s, -1]];
    while (st.length) {
      const [v, e] = st.pop();
      if (seen[v]) continue;
      seen[v] = true; order.push(v); if (e >= 0) tree.push(e);
      const nx = out[v].slice().sort((a, b) => b.to - a.to);
      for (const { to, e: e2 } of nx) if (!seen[to]) st.push([to, e2]);
    }
    return { order, tree };
  }
  // a sequence of vertices: a walk (any), a trail (no edge twice), a path (no vertex twice), a circuit (a closed trail), a cycle (a closed path)
  function grWalkKind(G, names) {
    const idx = new Map(G.V.map((x, i) => [x, i])), vs = names.map((nm) => { if (!idx.has(nm)) throw SetErr('t.no-vertex.1c3520', 'No vertex {0}', '頂点 {0} はありません', nm); return idx.get(nm); });
    if (vs.length < 2) throw SetErr('t.write-two-vertices-or-more-a.085842', 'Write two vertices or more: A B C', '頂点を 2 つ以上書いてください：A B C');
    const used = new Map(), es = [];
    for (let i = 0; i + 1 < vs.length; i++) {
      const a = vs[i], b = vs[i + 1];
      // an edge a → b not used yet if there is one (parallel edges: another one)
      const cand = G.E.map((x, e) => e).filter((e) => { const x = G.E[e]; return (x.u === a && x.v === b) || (!G.dir && x.u === b && x.v === a); });
      if (!cand.length) return { ok: false, why: TF('t.no-edge-from-to.d2ebbe', 'No edge from {0} to {1}', '{0} から {1} への辺がありません', G.V[a], G.V[b]), at: i };
      const e = cand.find((c) => !used.has(c)) !== undefined ? cand.find((c) => !used.has(c)) : cand[0];
      used.set(e, (used.get(e) || 0) + 1); es.push(e);
    }
    const closed = vs[0] === vs[vs.length - 1], edgeTwice = Array.from(used.values()).some((c) => c > 1);
    const inner = closed ? vs.slice(0, -1) : vs, vertTwice = new Set(inner).size < inner.length;
    let kind;
    if (closed) kind = edgeTwice ? 'walk' : vertTwice ? 'circuit' : 'cycle';
    else kind = edgeTwice ? 'walk' : vertTwice ? 'trail' : 'path';
    return { ok: true, kind, closed, edgeTwice, vertTwice, E: es, V: vs };
  }
  // the graphs made by the buttons
  function grMake(kind, spec) {
    const m = /^\s*(\d+)\s*(?:[×x*]\s*(\d+))?\s*$/i.exec(String(spec || ''));
    if (!m) throw SetErr('t.write-a-number-5-or-a-size-3.bbdd0d', 'Write a number (5) or a size (3×4)', '数（5）か大きさ（3×4）を書いてください');
    const a = Number(m[1]), b = m[2] ? Number(m[2]) : a, L = [];
    const nm = (i) => String(i + 1);
    if (kind === 'K') { if (a < 1 || a > 12) throw SetErr('t.k-for-n-from-1-to-12.497d06', 'Kₙ for n from 1 to 12', 'Kₙ は n = 1〜12 です'); for (let i = 0; i < a; i++) for (let j = i + 1; j < a; j++) L.push(nm(i) + ' - ' + nm(j)); if (a === 1) L.push('1'); }
    else if (kind === 'C') { if (a < 3 || a > 40) throw SetErr('t.c-for-n-from-3-to-40.3a9ddf', 'Cₙ for n from 3 to 40', 'Cₙ は n = 3〜40 です'); for (let i = 0; i < a; i++) L.push(nm(i) + ' - ' + nm((i + 1) % a)); }
    else { if (a < 1 || b < 1 || a * b > 100 || a * b < 2) throw SetErr('t.a-grid-of-2-to-100-vertices.7f7f00', 'A grid of 2 to 100 vertices', '格子は頂点 2〜100 個です'); const g = (r, c) => String.fromCharCode(65 + (r % 26)) + (c + 1); for (let r = 0; r < a; r++) for (let c = 0; c < b; c++) { if (c + 1 < b) L.push(g(r, c) + ' - ' + g(r, c + 1)); if (r + 1 < a) L.push(g(r, c) + ' - ' + g(r + 1, c)); } }
    return L.join('\n');
  }
  // the places: in layers from the left for a graph without cycles (directed), on a grid for the grids made, else on a ring (or rings)
  // the half widths of the vertices (a circle for a short name, a rounded box as wide as a long one; the review of 12-06 14:37)
  const GR_R = 17;
  const grHW = (G, sub) => G.V.map((x, v) => nodeHW(x, sub ? GR_R + 4 : GR_R, sub && sub[v] !== undefined ? sub[v] : ''));
  // the layers of a directed graph without cycles. (2.6.0, SCREENS 05) An edge over two layers or more has a place of its own in each layer
  // it passes (until 2.5.1 it was bent around the vertices as one curve, and ran over the boxes of a PERT chart and their dates), and it
  // leaves a vertex on the side of the next layer. In layers from the left; from the top when that is wider than the screen.
  // via: edge → the points between its two ends
  function grLayers(G, lay, topo, hw, r, cw, pos) {
    const deep = Math.max(...lay) + 1, rows = Array.from({ length: deep }, () => []), at = new Map(), chain = [], links = [];
    const put = (it) => { it.i = rows[it.l].length; rows[it.l].push(it); return it; };
    for (const v of topo) at.set(v, put({ v, l: lay[v], up: [], down: [] }));
    G.E.forEach((x, e) => {
      if (x.u === x.v) return;
      const c = [at.get(x.u)];
      for (let l = lay[x.u] + 1; l < lay[x.v]; l++) c.push(put({ e, l, up: [], down: [] }));
      c.push(at.get(x.v)); chain[e] = c;
      for (let k = 1; k < c.length; k++) { c[k - 1].down.push(c[k]); c[k].up.push(c[k - 1]); links.push([c[k - 1], c[k]]); }
    });
    // the order in the layers: by the middle of the neighbours, down and up, the one with the fewest crossings kept
    const mean = (L, k) => L.reduce((t, q) => t + q[k], 0) / L.length, renum = () => rows.forEach((w) => w.forEach((q, i) => { q.i = i; q.m = i - (w.length - 1) / 2; }));
    const cross = () => { let t = 0; if (links.length > 400) return 0; for (let i = 0; i < links.length; i++) for (let j = i + 1; j < links.length; j++) { const [a, b] = links[i], [c, d] = links[j]; if (a.l === c.l && (a.i - c.i) * (b.i - d.i) < 0) t++; } return t; };
    renum();
    let best = null;
    const keep = () => { const x = cross(); if (!best || x < best.x) best = { x, rows: rows.map((w) => w.slice()) }; };
    for (let k = 0; k < 8; k++) {
      const down = k % 2 === 0;
      for (let q = 1; q < deep; q++) { const w = rows[down ? q : deep - 1 - q]; w.forEach((it) => { const nb = down ? it.up : it.down; it.b = nb.length ? mean(nb, 'm') : it.m; }); w.sort((a, b) => a.b - b.b || a.i - b.i); w.forEach((it, i) => { it.i = i; it.m = i - (w.length - 1) / 2; }); }
      keep();
    }
    best.rows.forEach((w, l) => { rows[l] = w; }); renum();
    // the places across the layers: as near the middle of the neighbours as the others of the layer let it
    const place = (half, gap, room) => {
      const need = Math.max(...rows.map((w) => w.reduce((t, q) => t + 2 * half(q) + gap, 0))), Wd = Math.max(room, need);
      rows.forEach((w) => { let x = Wd / 2 - w.reduce((t, q) => t + 2 * half(q) + gap, 0) / 2; for (const q of w) { x += half(q) + gap / 2; q.x = x; x += half(q) + gap / 2; } });
      for (let k = 0; k < 12; k++) for (let q0 = 0; q0 < deep; q0++) {
        const w = rows[k % 2 ? deep - 1 - q0 : q0], n = w.length;
        const want = w.map((q) => { let t = 0, c = 0; for (const o of q.up.concat(q.down)) { const g = q.v === undefined || o.v === undefined ? 2 : 1; t += g * o.x; c += g; } return c ? t / c : q.x; }), a = [], b = [];
        for (let i = 0; i < n; i++) a[i] = Math.max(want[i], i ? a[i - 1] + half(w[i - 1]) + half(w[i]) + gap : half(w[i]) + gap / 2);
        for (let i = n - 1; i >= 0; i--) { a[i] = Math.min(a[i], i < n - 1 ? a[i + 1] - half(w[i + 1]) - half(w[i]) - gap : Wd - half(w[i]) - gap / 2); }
        for (let i = n - 1; i >= 0; i--) b[i] = Math.min(want[i], i < n - 1 ? b[i + 1] - half(w[i + 1]) - half(w[i]) - gap : Wd - half(w[i]) - gap / 2);
        for (let i = 0; i < n; i++) b[i] = Math.max(b[i], i ? b[i - 1] + half(w[i - 1]) + half(w[i]) + gap : half(w[i]) + gap / 2);
        w.forEach((q, i) => { q.x = (a[i] + b[i]) / 2; });
      }
      return Wd;
    };
    const wide = (q) => (q.v === undefined ? 3 : hw[q.v]), tall = (q) => (q.v === undefined ? 3 : r), step = 2 * r + 40;
    const colW = rows.map((w) => Math.max(3, ...w.map(wide))), xs = [];
    colW.forEach((w, i) => xs.push(i ? xs[i - 1] + colW[i - 1] + 44 + w : 14 + w));
    const Wh = Math.max(300, xs[deep - 1] + colW[deep - 1] + 14), Wv = Math.max(...rows.map((w) => w.reduce((t, q) => t + 2 * wide(q) + 22, 0))), vert = Wh > cw && Wv < Wh;
    let W, H;
    if (vert) { W = place(wide, 22, Math.min(cw, Math.max(260, Wv))); H = (deep - 1) * step + 2 * r + 28; } else { H = place(tall, 24, 120); W = Wh; }
    const P = (q) => (vert ? [q.x, 14 + r + q.l * step] : [xs[q.l], q.x]), via = new Map();
    for (const [v, q] of at) pos.set(G.V[v], P(q));
    chain.forEach((c, e) => { const pts = []; for (let k = 1; k < c.length - 1; k++) { const [x, y] = P(c[k]), d = vert ? r : colW[c[k].l]; pts.push(vert ? [x, y - d] : [x - d, y], vert ? [x, y + d] : [x + d, y]); } via.set(e, pts); });
    return { pos, W, H, vert, via };
  }
  // where an edge leaves (or reaches: out = −1) a vertex on the side of the next layer, towards the point to
  function grPort(c, to, vert, out) {
    const a = Math.max(0, c[2] - c[3]), lim = 0.8;
    if (vert) { const dx = to[0] - c[0], x = Math.max(-a, Math.min(a, dx)), th = Math.max(-lim, Math.min(lim, Math.atan2(dx - x, Math.max(1, Math.abs(to[1] - c[1]))))); return [c[0] + x + c[3] * Math.sin(th), c[1] + out * c[3] * Math.cos(th)]; }
    const th = Math.max(-lim, Math.min(lim, Math.atan2(to[1] - c[1], Math.max(1, Math.abs(to[0] - c[0]) - a))));
    return [c[0] + out * (a + c[3] * Math.cos(th)), c[1] + c[3] * Math.sin(th)];
  }
  // the path along points with its corners rounded
  function diaBends(P) {
    let d = 'M' + P[0].join(',');
    for (let i = 1; i < P.length - 1; i++) {
      const [a, b, c] = [P[i - 1], P[i], P[i + 1]], l1 = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, l2 = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1, k1 = Math.min(12, l1 / 2) / l1, k2 = Math.min(12, l2 / 2) / l2;
      d += ` L${b[0] + (a[0] - b[0]) * k1},${b[1] + (a[1] - b[1]) * k1} Q${b[0]},${b[1]} ${b[0] + (c[0] - b[0]) * k2},${b[1] + (c[1] - b[1]) * k2}`;
    }
    return d + ' L' + P[P.length - 1].join(',');
  }
  function grLayout(G, o) {
    const n = G.V.length, pos = new Map(), r = o && o.label ? GR_R + 4 : GR_R, hw = grHW(G, o && o.label), mx = Math.max(GR_R, ...hw);
    // (a grid as made by the button: A1 … names, every place of the rectangle, edges only between neighbours)
    const gr = G.V.every((x) => /^[A-Z]\d+$/.test(x)) ? { rows: new Set(G.V.map((x) => x[0])).size, cols: Math.max(...G.V.map((x) => Number(x.slice(1)))) } : null;
    const grid = gr && gr.rows >= 2 && gr.cols >= 2 && gr.rows * gr.cols === n && G.E.every((x) => { const a = G.V[x.u], b = G.V[x.v]; return Math.abs(a.charCodeAt(0) - b.charCodeAt(0)) + Math.abs(Number(a.slice(1)) - Number(b.slice(1))) === 1; });
    if (grid) {
      const rows = gr.rows, cols = gr.cols, gx = Math.max(70, 2 * mx + 30);
      const W = Math.max(300, cols * gx + 20), H = Math.max(200, rows * 70 + 50);
      for (const x of G.V) pos.set(x, [mx + 20 + (Number(x.slice(1)) - 1) * gx, 40 + (x.charCodeAt(0) - 65) * 70]);
      return { pos, W, H };
    }
    const topo = G.dir && n > 1 ? grTopo(G) : null;
    if (topo) {
      const lay = Array(n).fill(0);
      for (const v of topo) for (const x of G.E) if (x.u === v && x.v !== v) lay[x.v] = Math.max(lay[x.v], lay[v] + 1);
      return grLayers(G, lay, topo, hw, r, o && o.cw ? o.cw : 1e9, pos);
    }
    // on a ring large enough for the widths of the names
    const per = hw.reduce((t, w) => t + 2 * w + 26, 0), rq = per / (2 * Math.PI);
    const rx = Math.max(n <= 8 ? 130 : Math.min(340, 130 + (n - 8) * 9), rq * 1.08), ry = Math.max(n <= 2 ? 0 : n <= 4 ? 94 : n <= 8 ? 124 : Math.min(314, 124 + (n - 8) * 7), rq * 0.8);
    const W = 2 * (rx + mx + 14), H = n <= 2 ? 160 : 2 * (ry + 40);
    if (n === 1) pos.set(G.V[0], [W / 2, H / 2]);
    else {
      // around the ring in the order reached from the first vertex (breadth first): an edge mostly goes to a neighbour
      const und = G.V.map(() => []);
      G.E.forEach((x) => { und[x.u].push(x.v); und[x.v].push(x.u); });
      let order = [];
      for (let s0 = 0; s0 < n; s0++) { if (order.indexOf(s0) >= 0) continue; order.push(s0); for (let k = order.length - 1; k < order.length; k++) for (const w of und[order[k]]) if (order.indexOf(w) < 0) order.push(w); }
      order = diaRing(order, Array.from(new Map(G.E.map((x) => [Math.min(x.u, x.v) + '-' + Math.max(x.u, x.v), [x.u, x.v]])).values()));
      order.forEach((v, i) => { const a = Math.PI + (2 * Math.PI * i) / n; pos.set(G.V[v], [W / 2 + Math.cos(a) * rx, H / 2 + Math.sin(a) * ry]); });
    }
    return { pos, W, H };
  }
  // the picture: vertices (moved with a finger, picked with a tap), edges (picked with a tap), weights, arrows when directed.
  // o: { litV, litE (Sets), red: { V, E }, col (two colours), fix (Set: Dijkstra), cur, onTapV, onTapE, cw (the width of the screen) }
  function graphDiagram(G, pos, o, s0) {
    const r = o.label ? GR_R + 4 : GR_R, hw = grHW(G, o.label), key = [o.cw || 0, r].concat(hw.map((w) => Math.round(w))).join();
    const L = pos.lay && pos.lay.G === G && pos.lay.key === key ? pos.lay.L : grLayout(G, o);
    pos.lay = { G, key, L };
    // (the places of the picture as it is laid out; a vertex moved by hand: all stay where they are, and the edges go around them)
    for (const x of G.V) if (!pos.byHand || !pos.has(x)) pos.set(x, L.pos.get(x));
    const W = Math.max(L.W, ...G.V.map((x, v) => pos.get(x)[0] + hw[v] + 8)), H = Math.max(L.H, ...G.V.map((x) => pos.get(x)[1] + r + 8));
    const s = s0 || svg('svg', { class: 'it-svg it-graph', role: 'img', 'aria-label': TC('theory', 't.graph.9a7405', 'Graph', 'グラフ') });
    while (s.firstChild) s.removeChild(s.firstChild);
    s._W = W; s._H = H; s._r = r; s._pos = pos;
    if (G.dir) s.append(svg('defs', {}, diaMarker(s, '', 'it-g-head'), diaMarker(s, 'on', 'it-g-head'), diaMarker(s, 'red', 'it-g-head')));
    const P = (v) => pos.get(G.V[v]), node = (v) => { const c = P(v); return [c[0], c[1], hw[v], r]; }, centres = G.V.map((x, v) => node(v)), words = [], lines = [];
    const cx0 = centres.reduce((t, c) => t + c[0], 0) / centres.length, cy0 = centres.reduce((t, c) => t + c[1], 0) / centres.length;
    const litE = o.litE || new Set(), litV = o.litV || new Set(), redE = (o.red && o.red.E) || new Set(), redV = (o.red && o.red.V) || new Set();
    // the edges between the same two vertices: side by side
    const group = new Map();
    G.E.forEach((x, e) => { const k = Math.min(x.u, x.v) + '-' + Math.max(x.u, x.v); if (!group.has(k)) group.set(k, []); group.get(k).push(e); });
    const g = svg('g');
    G.E.forEach((x, e) => {
      const [x1, y1] = P(x.u), [x2, y2] = P(x.v);
      const cls = 'it-g-e' + (litE.has(e) ? ' on' : '') + (redE.has(e) ? ' red' : '');
      let d, line, cands = null;
      if (x.u === x.v) {
        // a loop on the outer side
        const a = Math.atan2(y1 - cy0, x1 - cx0) || -Math.PI / 2, ux = Math.cos(a), uy = Math.sin(a);
        const k = group.get(x.u + '-' + x.u).indexOf(e), R0 = 13 + k * 7, ed = nodeEdge(hw[x.u], r, ux, uy);
        const bx = x1 + ux * (ed + R0), by = y1 + uy * (ed + R0), e1 = nodeEdge(hw[x.u], r, Math.cos(a - 0.5), Math.sin(a - 0.5)), e2 = nodeEdge(hw[x.u], r, Math.cos(a + 0.5), Math.sin(a + 0.5));
        d = `M${x1 + Math.cos(a - 0.5) * e1},${y1 + Math.sin(a - 0.5) * e1} C${bx + Math.cos(a - 1.4) * (R0 + 6)},${by + Math.sin(a - 1.4) * (R0 + 6)} ${bx + Math.cos(a + 1.4) * (R0 + 6)},${by + Math.sin(a + 1.4) * (R0 + 6)} ${x1 + Math.cos(a + 0.5) * (e2 + 2)},${y1 + Math.sin(a + 0.5) * (e2 + 2)}`;
        const C0 = [x1 + Math.cos(a - 0.5) * e1, y1 + Math.sin(a - 0.5) * e1], C1 = [bx + Math.cos(a - 1.4) * (R0 + 6), by + Math.sin(a - 1.4) * (R0 + 6)], C2 = [bx + Math.cos(a + 1.4) * (R0 + 6), by + Math.sin(a + 1.4) * (R0 + 6)], C3 = [x1 + Math.cos(a + 0.5) * (e2 + 2), y1 + Math.sin(a + 0.5) * (e2 + 2)];
        line = Array.from({ length: 13 }, (z, i) => { const t = i / 12, m = 1 - t; return [0, 1].map((j) => m * m * m * C0[j] + 3 * m * m * t * C1[j] + 3 * m * t * t * C2[j] + t * t * t * C3[j]); });
        cands = [14, 20].flatMap((k2) => [[bx + ux * k2, by + uy * k2], [bx + ux * k2 - uy * 12, by + uy * k2 + ux * 12], [bx + ux * k2 + uy * 12, by + uy * k2 - ux * 12]]);
      } else {
        const grp = group.get(Math.min(x.u, x.v) + '-' + Math.max(x.u, x.v));
        if (L.via && !pos.byHand && (grp.length === 1 || L.via.get(e).length)) {
          // (in layers: from the side of the next layer, by the places kept for it in the layers between)
          const mid = L.via.get(e), ca = node(x.u), cb = node(x.v), a = grPort(ca, mid.length ? mid[0] : cb, L.vert, 1), b = grPort(cb, mid.length ? mid[mid.length - 1] : ca, L.vert, -1);
          line = [a].concat(mid, [b]); d = diaBends(line);
        } else if (grp.length === 1) {
          const others = centres.filter((c, i) => i !== x.u && i !== x.v);
          const rt = diaRoute(new Map([['a', P(x.u)], ['b', P(x.v)]]), 'a', 'b', r, false, others, W, H, false, (k2) => [hw[k2 === 'a' ? x.u : x.v], r]);
          d = rt.d; line = rt.line;
        } else {
          // parallel edges (or both ways): bent apart, each the same amount from the straight line (in the direction of the pair)
          const k = grp.indexOf(e), c = grp.length, lo = x.u < x.v ? 1 : -1;
          const off = (k - (c - 1) / 2) * 30 * lo, dx = x2 - x1, dy = y2 - y1, Ld = Math.hypot(dx, dy) || 1, nx = -dy / Ld, ny = dx / Ld;
          const qx = (x1 + x2) / 2 + nx * off * 2, qy = (y1 + y2) / 2 + ny * off * 2;
          const sv = [qx - x1, qy - y1], sl = Math.hypot(sv[0], sv[1]) || 1, ev = [qx - x2, qy - y2], el2 = Math.hypot(ev[0], ev[1]) || 1;
          const rs = nodeEdge(hw[x.u], r, sv[0] / sl, sv[1] / sl), re = nodeEdge(hw[x.v], r, ev[0] / el2, ev[1] / el2) + 2;
          const sx = x1 + sv[0] / sl * rs, sy = y1 + sv[1] / sl * rs, ex = x2 + ev[0] / el2 * re, ey = y2 + ev[1] / el2 * re;
          d = off === 0 ? `M${sx},${sy} L${ex},${ey}` : `M${sx},${sy} Q${qx},${qy} ${ex},${ey}`;
          line = diaCurve([sx, sy], off === 0 ? null : [qx, qy], [ex, ey]);
        }
      }
      g.append(svg('path', { d, class: cls, 'data-e': e, 'marker-end': G.dir ? diaHead(s, litE.has(e) ? 'on' : redE.has(e) ? 'red' : '') : null }));
      g.append(svg('path', { d, class: 'it-g-hit', 'data-e': e }));
      const ln = { pts: line, head: G.dir };
      lines.push(ln);
      if (G.wt) { const t = grW(G, x.wi); words.push({ w: txtW(t, 12) + 6, h: 15, line: ln, cands, t, e }); }
    });
    diaWords(words, lines, centres, !!s0 && s._dragging);
    for (const w of words) g.append(svg('text', { x: w.x, y: w.y + 4, class: 'it-g-w' + (litE.has(w.e) ? ' on' : ''), 'text-anchor': 'middle', 'data-e': w.e }, w.t));
    s.append(g);
    G.V.forEach((nm, v) => {
      const [x, y] = P(v), cl = o.col ? ' c' + o.col[v] : '';
      const gq = svg('g', { class: 'it-g-v' + (litV.has(v) ? ' on' : '') + (redV.has(v) ? ' red' : '') + (o.fix && o.fix.has(v) ? ' fix' : '') + (o.cur === v ? ' cur' : '') + cl, 'data-v': v, tabindex: '0' });
      gq.append(nodeShape(x, y, hw[v], r, 'it-g-c'));
      // (the numbers of a vertex: in it, under its name. Until 2.5.1 above it or beside it, where the lines and the next vertex were)
      const sub = o.label && o.label[v] !== undefined;
      gq.append(svg('text', { x, y: sub ? y - 1 : y + 5, class: 'it-g-n', 'text-anchor': 'middle' }, nm));
      if (sub) gq.append(svg('text', { x, y: y + 13, class: 'it-g-d', 'text-anchor': 'middle' }, o.label[v]));
      gq.append(svg('title', {}, nm));
      s.append(gq);
    });
    s._onTapV = o.onTapV || null; s._onTapE = o.onTapE || null; s._redraw = o.redraw || null; s._hwv = hw;
    diaFit(s, [0, 0, W, H], !!s0 && s._dragging);
    if (!s0) {
      let drag = null, from = null, moved = false;
      const pt = (e) => { const m = s.getScreenCTM(); if (!m) return null; const p0 = s.createSVGPoint(); p0.x = e.clientX; p0.y = e.clientY; const q = p0.matrixTransform(m.inverse()); return [q.x, q.y]; };
      s.addEventListener('pointerdown', (e) => { const gq = e.target.closest && e.target.closest('.it-g-v'); if (!gq) return; drag = Number(gq.dataset.v); from = [e.clientX, e.clientY]; moved = false; try { s.setPointerCapture(e.pointerId); } catch (x) { } e.preventDefault(); }); // num-ok: index
      s.addEventListener('pointermove', (e) => {
        if (drag === null) return;
        if (!moved && Math.hypot(e.clientX - from[0], e.clientY - from[1]) < 6) return;
        moved = true; s._dragging = true;
        const xy = pt(e);
        if (!xy) return;
        const R0 = s._r, w = s._hwv[drag]; s._pos.byHand = true; s._pos.set(G.V[drag], [Math.max(w + 2, Math.min(s._W - w - 2, xy[0])), Math.max(R0 + 2, Math.min(s._H - R0 - 2, xy[1]))]); if (s._redraw) s._redraw();
      });
      s.addEventListener('pointerup', () => { const v = drag; drag = null; s._dragging = false; if (v !== null && !moved && s._onTapV) s._onTapV(v); });
      s.addEventListener('pointercancel', () => { drag = null; s._dragging = false; });
      s.addEventListener('click', (e) => { const p = e.target.closest && e.target.closest('[data-e]'); if (p && !e.target.closest('.it-g-v') && s._onTapE) s._onTapE(Number(p.getAttribute('data-e'))); }); // num-ok: index
      s.addEventListener('keydown', (e) => { const gq = e.target.closest && e.target.closest('.it-g-v'); if (gq && (e.key === 'Enter' || e.key === ' ') && s._onTapV) { e.preventDefault(); s._onTapV(Number(gq.dataset.v)); } }); // num-ok: index
    }
    return s;
  }
  const GR_EX = () => ({
    tasks: T('t.spec-design-design-build.61e4a2', 'spec → design\ndesign → build\ndesign → test_plan\nbuild → test\ntest_plan → test\ntest → release', '要件定義 → 設計\n設計 → 実装\n設計 → テスト計画\n実装 → テスト\nテスト計画 → テスト\nテスト → リリース'),
    net: 'R1 - R2 4\nR1 - R3 2\nR2 - R3 1\nR2 - R4 5\nR3 - R4 8\nR3 - R5 10\nR4 - R5 2\nR4 - R6 6\nR5 - R6 3',
    screens: T('t.top-login-login-home-login.d7db5d', 'top → login\nlogin → home\nlogin → top\nhome → settings\nhome → cart\nsettings → home\ncart → pay\npay → done\nhelp → top', 'トップ → ログイン\nログイン → ホーム\nログイン → トップ\nホーム → 設定\nホーム → カート\n設定 → ホーム\nカート → 支払い\n支払い → 完了\nヘルプ → トップ'),
    euler: 'A - B\nB - C\nC - A\nC - D\nD - E\nE - C',
    matrix: '0 1 1 0\n1 0 1 1\n1 1 0 1\n0 1 1 0'
  });
  tools.graph = function (arg) {
    const p = toolPanel('graph', T('t.graph-theory.cfb9a1', 'Graph theory', 'グラフ理論'), (p) => {
      const sv = kept('graph') || {};
      const [rT, inT] = field(T('t.edges-one-a-line-a-b-a-b-a-b.f3fa8d', 'Edges (one per line: A - B, A → B, A - B 5), a matrix, a list (A: B, C) or a CSV', '辺（1 行に 1 本：A - B、A → B、A - B 5）、行列、リスト（A: B, C）、CSV'), sv.text !== undefined ? sv.text : GR_EX().net, { keys: 'graph', multi: true, rows: 6 });
      const [rS, inS] = field(TC('place', 't.from.3f6605', 'From', '始点'), sv.s !== undefined ? sv.s : '', { ph: T('t.first.e0996a', 'first', '最初'), keys: 'labels' });
      const [rG, inG] = field(TC('place', 't.to.ae79ea', 'To', '終点'), sv.t !== undefined ? sv.t : '', { ph: T('t.last.213ed3', 'last', '最後'), keys: 'labels' });
      const [rK, inK] = field(T('t.k-of-m.774a8e', 'k of Mᵏ', 'Mᵏ の k'), sv.k !== undefined ? sv.k : '2', { mode: 'numeric', ph: '2', keys: 'count' });
      const [rW, inW] = field(T('t.a-walk-to-check-vertices.cbec2a', 'A walk to check (vertices between spaces)', '確かめる歩道（頂点を空白で区切る）'), sv.w !== undefined ? sv.w : '', { ph: 'R1 R3 R2 R4', keys: 'labels' });
      const [rM, inM] = field(T('t.make-a-graph-n-or-m-n.506898', 'Make a graph: n or m×n', 'グラフを作る：n か m×n'), '5', { ph: '5, 3×4', keys: 'grid' });
      const mk = (kind) => () => { try { inT.value = grMake(kind, inM.value); inS.value = ''; inG.value = ''; inW.value = ''; p.graphPos = new Map(); run(); } catch (e) { msg.textContent = errText(e); } };
      const makeRow = el('div', { class: 'it-signs' }, A.tapButton({ class: 'chip', type: 'button', text: T('t.complete-k.85197a', 'Complete Kₙ', '完全グラフ Kₙ') }, mk('K')), A.tapButton({ class: 'chip', type: 'button', text: T('t.cycle-c.55338a', 'Cycle Cₙ', '閉路 Cₙ') }, mk('C')), A.tapButton({ class: 'chip', type: 'button', text: T('t.grid-m-n.11970c', 'Grid m×n', '格子 m×n') }, mk('grid')));
      const msg = msgEl();
      const out = outBox();
      const hint = el('div', { class: 'form-hint', text: TF('t.up-to-vertices-and-edges-the.e23226', 'Up to {0} vertices and {1} edges; the picture up to {2} vertices. A name: letters and numbers, up to {3} (no “-”, the sign of an edge). Arrows make a directed graph, lines an undirected one. A vertex alone on a line has no edges.', '頂点 {0} 個・辺 {1} 本まで、図は頂点 {2} 個までです。名前は文字と数字で {3} 文字まで（「-」は辺の記号なので使えません）。矢印なら有向グラフ、線なら無向グラフ。1 行に頂点だけなら辺のない頂点です。', GR_MAXV, GR_MAXE, GR_DIA, GR_NAME) });
      let seq = 0;
      const run = A.answersOf([out], () => {
        keep('graph', { text: inT.value, s: inS.value, t: inG.value, k: inK.value, w: inW.value });
        msg.textContent = ''; out.textContent = '';
        const my = ++seq;
        let G;
        // ((2.1.0, R3-05) weights that cannot be added exactly: said, not rounded)
        try { G = graphParse(inT.value); if (G && G.exactErr) throw G.exactErr; } catch (e) { msg.textContent = errText(e); return; }
        if (!G) return;
        graphView(p, G, out, { s: inS.value.trim(), t: inG.value.trim(), k: inK.value.trim(), w: inW.value.trim(), alive: () => my === seq, edit: (text) => { inT.value = text; p.graphPos = new Map(); run(); } });
      }, 250);
      for (const x of [inT, inS, inG, inK, inW]) x.addEventListener('input', run);
      p.body.append(el('div', { class: 'it-tool' }, exampleRow([
        [T('t.network-routes-shortest.55873f', 'Network routes (shortest)', 'ネットワークの経路（最短）'), { t: GR_EX().net, s: 'R1', g: 'R6', w: 'R1 R3 R2 R4 R6' }],
        [T('t.task-order-topological.bdf79c', 'Task order (topological)', '作業の順序（トポロジカル順）'), { t: GR_EX().tasks, s: '', g: '' }],
        [T('t.screens-not-reached.207d1a', 'Screens (not reached)', '画面遷移（行けない画面）'), { t: GR_EX().screens, s: T('t.top.af2c7b', 'top', 'トップ'), g: T('t.done.e5fd9c', 'done', '完了') }],
        [T('t.euler-circuit.90e148', 'Euler circuit', 'オイラー閉路'), { t: GR_EX().euler, s: '', g: '' }],
        [T('t.adjacency-matrix.c8e102', 'Adjacency matrix', '隣接行列'), { t: GR_EX().matrix, s: '1', g: '4' }]
      ], (v) => { inT.value = v.t; inS.value = v.s || ''; inG.value = v.g || ''; inW.value = v.w || ''; p.graphPos = new Map(); run(); }), rT,
        fold(T('t.make-k-c-or-a-grid.4efbd4', 'Make Kₙ, Cₙ or a grid', 'Kₙ・Cₙ・格子を作る'), false, rM, makeRow), el('div', { class: 'it-grow3' }, rS, rG, rK), rW, msg, out, hint));
      p.run = run;
      p.setState = (st) => { if (st.text !== undefined) inT.value = st.text; if (st.s !== undefined) inS.value = st.s; if (st.t !== undefined) inG.value = st.t; if (st.k !== undefined) inK.value = st.k; if (st.w !== undefined) inW.value = st.w; p.graphPos = new Map(); run(); };
    });
    if (arg && arg.state && p.setState) p.setState(arg.state); else p.run();
    return p;
  };
  // the answer of a graph: the summary, the picture, the kinds, the degrees, the representations, the shortest path, Mᵏ, the orders
  function graphView(p, G, out, o) {
    const n = G.V.length, m = G.E.length, d = grDeg(G), idx = new Map(G.V.map((x, i) => [x, i]));
    const pos = p.graphPos || (p.graphPos = new Map());
    const vName = (v) => G.V[v], eText = (e) => { const x = G.E[e]; return vName(x.u) + (G.dir ? ' → ' : ' – ') + vName(x.v) + (G.wt ? ' (' + grW(G, x.wi) + ')' : ''); };
    // the state of the picture: what is lit (all the parts that show the same vertex or edge light with it)
    const st = { litV: new Set(), litE: new Set(), red: null, col: null, fix: null, cur: -1, label: null };
    const info = el('div', { class: 'it-note it-v-info', 'aria-live': 'polite' });
    const dia = el('div', { class: 'it-dia' });
    let pic = null;
    const big = n > GR_DIA;
    const linked = [];
    const draw = () => {
      if (!big) { pic = graphDiagram(G, pos, { litV: st.litV, litE: st.litE, red: st.red, col: st.col, fix: st.fix, cur: st.cur, label: st.label, onTapV: (v) => pickV(v), onTapE: (e) => pickE(e), redraw: draw, cw: diaCW(dia, p) }, pic); if (!pic.parentNode) { dia.append(pic); diaFit(pic, pic._base); diaTurned(dia, pos, () => { pic = null; draw(); }); } }
      for (const f of linked) f();
    };
    let player = null;
    const stopPlay = () => { if (player) player.stop(); };
    const clear = () => { st.litV = new Set(); st.litE = new Set(); st.red = null; st.col = null; st.fix = null; st.cur = -1; st.label = null; };
    const pickV = (v) => { stopPlay(); const same = st.litV.size === 1 && st.litV.has(v) && !st.litE.size; clear(); if (!same) { st.litV.add(v); info.textContent = G.dir ? TF('t.in-degree-out-degree.1473ab', '{0}: in-degree {1}, out-degree {2}', '{0}：入次数 {1}、出次数 {2}', vName(v), d.in[v], d.out[v]) : TF('t.degree.d67d2c', '{0}: degree {1}', '{0}：次数 {1}', vName(v), d.deg[v]); } else info.textContent = ''; draw(); };
    const pickE = (e) => { stopPlay(); const same = st.litE.size === 1 && st.litE.has(e) && !st.litV.size; clear(); if (!same) { st.litE.add(e); info.textContent = 'e' + (e + 1) + ': ' + eText(e); } else info.textContent = ''; draw(); };
    const show = (o2, text) => { stopPlay(); clear(); Object.assign(st, o2); info.textContent = text || ''; draw(); };
    // a sequence of edges lit one at a time (an Euler trail, a Hamilton cycle, a walk): Play
    const playSeq = (es, vs, text) => {
      stopPlay(); clear(); let at = 0;
      const go = (k) => { at = Math.max(0, Math.min(es.length, k)); st.litE = new Set(es.slice(0, at)); st.litV = new Set(vs.slice(0, at + 1)); st.cur = vs[at]; info.textContent = text + ' — ' + vs.slice(0, at + 1).map(vName).join(' → '); draw(); };
      const c = tapeControls(out, go, () => at, () => es.length);
      player = c;
      ctl.textContent = ''; ctl.append(c.row);
      go(0); c.play();
    };
    const ctl = el('div', { class: 'it-gctl' });
    // the summary
    const comps = grComp(G), kindsTxt = [];
    const loops = G.E.map((x, e) => (x.u === x.v ? e : -1)).filter((e) => e >= 0);
    const pairSeen = new Map(), multi = [];
    G.E.forEach((x, e) => { const k = G.dir ? x.u + '>' + x.v : Math.min(x.u, x.v) + '-' + Math.max(x.u, x.v); if (pairSeen.has(k)) multi.push(e); else pairSeen.set(k, e); });
    const simple = !loops.length && !multi.length;
    kindsTxt.push(G.dir ? T('t.directed.aad7ab', 'directed', '有向') : T('t.undirected.96cf44', 'undirected', '無向'));
    if (G.wt) kindsTxt.push(T('t.weighted.a86da7', 'weighted', '重みつき'));
    kindsTxt.push(simple ? T('t.simple.0f7d0d', 'simple', '単純') : T('t.multigraph.72a2b9', 'multigraph', '多重グラフ'));
    const summary = TF('t.vertices-edges.0f160d', '{0} vertices, {1} edges', '頂点 {0} 個、辺 {1} 本', n, m) + ' · ' + kindsTxt.join(T('t.x.d3bc9a', ', ', '、'));
    out.append(block(null, el('div', { class: 'it-ans' }, el('span', { class: 'it-ans-v', text: summary })),
      ...G.notes.map((t) => el('div', { class: 'it-note', text: t })),
      answerBar({ tool: 'graph', input: () => oneLine(G.E.map((x, e) => eText(e)).join('\n')).slice(0, 300), text: () => summary, state: () => ({ text: p.body.querySelector('.it-in').value, s: o.s, t: o.t, k: o.k, w: o.w }), title: TC('theory', 't.graph.9a7405', 'Graph', 'グラフ'),
        table: () => ({ head: G.wt ? ['from', 'to', 'weight'] : ['from', 'to'], rows: G.E.map((x) => [vName(x.u), vName(x.v)].concat(G.wt ? [grDecText(G, x.wi)] : [])), title: T('t.edges.dffa33', 'Edges', '辺'), name: 'graph-edges' }) })));
    if (big) dia.append(el('div', { class: 'it-note', text: TF('t.the-picture-is-drawn-for-up.18d20c', 'The picture is drawn for up to {0} vertices; the tables have them all.', '図は頂点 {0} 個までです。表にはすべてあります。', GR_DIA) }));
    out.append(block(TC('theory', 't.graph.9a7405', 'Graph', 'グラフ'), dia, ctl, info, el('div', { class: 'it-note', text: T('t.a-vertex-can-be-moved-with-a.686b03', 'A vertex can be moved with a finger. A tap on a vertex or an edge lights it here and in the tables.', '頂点は指で動かせます。頂点や辺をタップすると、図と表の同じところが光ります。') })));
    // the kinds, each with its reason and what shows it
    const rows = [];
    const add = (name, yes, why, showIt) => rows.push({ name, yes, why, showIt });
    add(T('t.simple-graph.df64a0', 'Simple graph', '単純グラフ'), simple, simple ? T('t.no-loop-no-two-edges-between.d4c66b', 'no loop, no two edges between the same vertices', '自己ループも多重辺もない') : [loops.length ? TF('t.loops.c9d041', 'loops: {0}', '自己ループ：{0}', loops.map((e) => vName(G.E[e].u)).join(', ')) : '', multi.length ? TF('t.parallel-edges.2a2d41', 'parallel edges: {0}', '多重辺：{0}', multi.map(eText).join(', ')) : ''].filter(Boolean).join('; '),
      simple ? null : () => show({ red: { V: new Set(), E: new Set(loops.concat(multi)) } }, T('t.loops-and-parallel-edges-in.0e0588', 'Loops and parallel edges in red', '自己ループと多重辺を赤で')));
    if (!G.dir) {
      const kn = simple && m === n * (n - 1) / 2;
      add(TF('t.complete-graph-k.4bf393', 'Complete graph K{0}', '完全グラフ K{0}', n), kn, kn ? TF('t.every-two-of-the-vertices.9c5c99', 'every two of the {0} vertices joined: {1} = {0}({0}−1)/2 edges', '{0} 個の頂点のどの 2 つも結ばれている：辺 {1} = {0}({0}−1)/2', n, m) : TF('t.edges-k-has.2c852f', '{0} edges; K{1} has {2}', '辺 {0} 本（K{1} は {2} 本）', m, n, n * (n - 1) / 2));
    }
    const degs = G.dir ? null : d.deg, reg = n > 0 && (G.dir ? d.in.every((x) => x === d.in[0]) && d.out.every((x) => x === d.in[0]) : degs.every((x) => x === degs[0]));
    add(T('t.regular.8d4e4e', 'Regular', '正則'), reg, reg ? TF('t.every-vertex-has-degree.024d27', 'every vertex has degree {0}', 'どの頂点も次数 {0}', G.dir ? d.in[0] : degs[0]) : G.dir ? T('t.the-in-and-out-degrees-are.94748f', 'the in- and out-degrees are not all the same', '入次数・出次数がすべて同じではない') : TF('t.degrees-from-to.34da4a', 'degrees from {0} to {1}', '次数は {0}〜{1}', Math.min(...degs), Math.max(...degs)));
    add(G.dir ? T('t.weakly-connected.224bf8', 'Weakly connected', '弱連結') : T('t.connected.c2f9b7', 'Connected', '連結'), comps.nc === 1, comps.nc === 1 ? T('t.one-piece.b5aac3', 'one piece', 'ひとつながり') : TF('t.components.b13459', '{0} components', '成分 {0} 個', comps.nc), comps.nc > 1 ? () => show({ col: comps.comp.map((c) => c % 6) }, TF('t.components-in-colours.8bec98', '{0} components in colors', '成分 {0} 個を色分け', comps.nc)) : null);
    if (G.dir) { const sc = grSCC(G); add(T('t.strongly-connected.85c4c1', 'Strongly connected', '強連結'), sc.length === 1, sc.length === 1 ? T('t.every-vertex-reaches-every.d16a8b', 'every vertex reaches every other', 'どの頂点からもすべての頂点へ行ける') : TF('t.strongly-connected.118e77', '{0} strongly connected components: {1}', '強連結成分 {0} 個：{1}', sc.length, sc.slice(0, 6).map((c) => '{' + c.map(vName).join(', ') + '}').join(' ')), sc.length > 1 ? () => { const col = Array(n); sc.forEach((c, i) => c.forEach((v) => { col[v] = i % 6; })); show({ col }, TF('t.strongly-connected.510180', '{0} strongly connected components in colors', '強連結成分 {0} 個を色分け', sc.length)); } : null); }
    const cyc = grCycle(G);
    if (!G.dir) {
      const forest = simple && !cyc, tree = forest && comps.nc === 1;
      add(T('t.tree.99f5ff', 'Tree', '木'), tree, tree ? TF('t.connected-no-cycle-edges-1.31bb43', 'connected, no cycle: {0} edges = {1} − 1', '連結で閉路がない：辺 {0} = {1} − 1', m, n) : forest ? TF('t.no-cycle-but-pieces-a-forest.ab85b5', 'no cycle but {0} pieces: a forest', '閉路はないが {0} つに分かれている：森', comps.nc) : cyc ? T('t.it-has-a-cycle.05964a', 'it has a cycle', '閉路がある') : T('t.not-simple.59377b', 'not simple', '単純でない'), cyc ? () => show({ red: { V: new Set(), E: new Set(cyc.E) } }, T('t.a-cycle-in-red.82c7e4', 'A cycle in red', '閉路を赤で')) : null);
      const bp = grBip(G);
      add(T('t.bipartite.3d19fe', 'Bipartite', '2 部グラフ'), !!bp.col, bp.col ? T('t.two-colours-with-no-edge.e90388', 'two colors with no edge inside a color', '同じ色の間に辺がない 2 色に塗れる') : TF('t.a-cycle-of-odd-length-in-red.681530', 'a cycle of odd length {0} (in red)', '長さ {0} の奇数の閉路がある（赤）', bp.odd.E.length), bp.col ? () => show({ col: bp.col }, T('t.the-two-colours.32180f', 'The two colors', '2 色で塗り分け')) : () => show({ red: { V: new Set(), E: new Set(bp.odd.E) } }, TF('t.an-odd-cycle-of-length.482994', 'An odd cycle of length {0}', '長さ {0} の奇数の閉路', bp.odd.E.length)));
    } else {
      const topo = grTopo(G);
      add(T('t.without-cycles-dag.608921', 'Without cycles (DAG)', '閉路なし（DAG）'), !!topo, topo ? TF('t.topological-order.7d029e', 'topological order: {0}', 'トポロジカル順：{0}', topo.map(vName).join(' → ')) : T('t.it-has-a-cycle-in-red-no.54bd81', 'it has a cycle (in red): no topological order', '閉路がある（赤）ので、トポロジカル順はない'), topo ? () => show({ label: G.V.map((x, v) => String(topo.indexOf(v) + 1)) }, T('t.the-topological-order-the.b1a34a', 'The topological order (the numbers above)', 'トポロジカル順（上の番号）')) : () => show({ red: { V: new Set(), E: new Set(cyc.E) } }, T('t.a-cycle-in-red.82c7e4', 'A cycle in red', '閉路を赤で')));
    }
    const eu = grEuler(G);
    add(T('t.euler-trail-circuit.01aa6e', 'Euler trail / circuit', 'オイラー路・閉路'), eu.kind !== 'none', eu.kind === 'circuit' ? T('t.a-circuit-through-every-edge.210ac5', 'a circuit through every edge once (Play)', 'すべての辺を 1 回ずつ通る閉路（再生）') : eu.kind === 'trail' ? TF('t.a-trail-through-every-edge.e64f77', 'a trail through every edge once from {0} (Play)', '{0} からすべての辺を 1 回ずつ通る路（再生）', vName(eu.start)) : eu.why + (eu.bad.length ? ': ' + eu.bad.slice(0, 8).map(vName).join(', ') : ''),
      eu.kind !== 'none' ? () => playSeq(eu.E, eu.V, eu.kind === 'circuit' ? T('t.euler-circuit.90e148', 'Euler circuit', 'オイラー閉路') : T('t.euler-trail.05ed13', 'Euler trail', 'オイラー路')) : eu.bad.length ? () => show({ red: { V: new Set(eu.bad), E: new Set() } }, eu.why) : null);
    const ham = n <= 60 ? grHamilton(G) : { limit: true };
    add(T('t.hamilton-cycle.128816', 'Hamilton cycle', 'ハミルトン閉路'), !!ham.cycle, ham.cycle ? T('t.a-cycle-through-every-vertex.0a8223', 'a cycle through every vertex once (Play)', 'すべての頂点を 1 回ずつ通る閉路（再生）') : ham.limit && !ham.path ? TF('t.not-decided-the-search.c20257', 'not decided: the search stopped at its limit ({0} steps)', '探索の上限（{0} 手）で止めたので分かりません', GR_HAM) : ham.path ? T('t.none-a-hamilton-path-play.49d7d3', 'none; a Hamilton path (Play)', 'ない。ハミルトン路はある（再生）') : T('t.none-every-way-searched.e16c2a', 'none (every way searched)', 'ない（すべて調べました）'),
      ham.cycle ? () => playSeq(ham.E, ham.cycle, T('t.hamilton-cycle.128816', 'Hamilton cycle', 'ハミルトン閉路')) : ham.path ? () => playSeq(ham.E, ham.path, T('t.hamilton-path.7940b2', 'Hamilton path', 'ハミルトン路')) : null);
    const kt = table([T('t.kind.e00ac2', 'Kind', '種類'), '', T('t.why.21e2ca', 'Why', '理由'), ''], rows.map((r) => [r.name, { text: r.yes ? '✓' : '✗', class: r.yes ? 'it-ok' : 'it-bad', 'aria-label': r.yes ? T('t.yes.fb360f', 'yes', 'はい') : T('t.no.fd1286', 'no', 'いいえ') }, r.why, r.showIt ? A.tapButton({ class: 'chip it-gsh', type: 'button', text: T('t.show.d97d1e', 'Show', '見る') }, r.showIt) : '']), { cls: 'it-gkinds' });
    out.append(block(T('t.kinds-and-why.daeb99', 'Kinds and why', '種類と理由'), kt));
    // the degrees
    const degHead = G.dir ? [T('t.vertex.e5648e', 'Vertex', '頂点'), T('t.in.aef365', 'In', '入次数'), T('t.out.220e06', 'Out', '出次数')] : [T('t.vertex.e5648e', 'Vertex', '頂点'), T('t.degree.41c26b', 'Degree', '次数')];
    const degRows = G.V.map((x, v) => (G.dir ? [x, String(d.in[v]), String(d.out[v])] : [x, String(d.deg[v])]));
    const dtw = table(degHead, degRows);
    const dRow = rowPick(dtw, (v) => pickV(v));
    linked.push(() => dRow(st.litV.size === 1 && !st.litE.size ? Array.from(st.litV)[0] : null));
    out.append(block(TC('graph', 't.degrees.f36756', 'Degrees', '次数'), dtw, el('div', { class: 'it-note', text: G.dir ? TF('t.the-in-degrees-add-up-to-the.da07f0', 'The in-degrees add up to {0}, the out-degrees too (the number of edges).', '入次数の合計も出次数の合計も {0}（辺の数）。', m) : TF('t.the-degrees-add-up-to-2.554d1e', 'The degrees add up to {0} = 2 × {1} edges (each edge has two ends).', '次数の合計 {0} = 2 × 辺 {1} 本（辺には端が 2 つ）。', 2 * m, m) })));
    // the four representations, linked: a tap on an edge or a vertex in any of them lights it in all; any can be edited
    const M = grMat(G, G.wt ? 'wi' : false);
    const reps = el('div', { class: 'it-reps' });
    const repBox = (title, body, text, note) => el('div', { class: 'it-rep' }, el('h4', { class: 'it-h4', text: title }), named(body, title), note ? el('div', { class: 'it-note', text: note }) : null,
      el('div', { class: 'it-signs' }, A.tapButton({ class: 'chip', type: 'button', text: T('t.copy.af74f7', 'Copy', 'コピー'), 'aria-label': title + ': ' + T('t.copy.af74f7', 'Copy', 'コピー') }, () => { A.copyText(text); A.toast(T('t.copied.8e3df4', 'Copied', 'コピーしました'), 1200); }), A.tapButton({ class: 'chip', type: 'button', text: T('t.edit-as-this.cd601f', 'Edit as this', 'この形で直す'), 'aria-label': title + ': ' + T('t.edit-as-this.cd601f', 'Edit as this', 'この形で直す') }, () => o.edit(text))));
    // (a weight or a cell of the matrix: a whole number × 10^dec, as a decimal text; (2.1.0, R3-05) not through the double: 0.0000001 was "1e-7")
    const W1 = (i) => (G.wt ? grDecText(G, i) : String(i));
    // arrays
    const arrText = 'from = [' + G.E.map((x) => vName(x.u)).join(', ') + ']\nto = [' + G.E.map((x) => vName(x.v)).join(', ') + ']' + (G.wt ? '\nweight = [' + G.E.map((x) => W1(x.wi)).join(', ') + ']' : '');
    let arrT = null;
    if (m && m <= GR_TBL) {
      arrT = table([''].concat(G.E.map((x, e) => ({ text: 'e' + (e + 1), class: 'num', 'data-e': e }))), [[T('t.from.0b1e95', 'from', '始点')].concat(G.E.map((x, e) => ({ text: vName(x.u), 'data-e': e }))), [T('t.to.4374aa', 'to', '終点')].concat(G.E.map((x, e) => ({ text: vName(x.v), 'data-e': e })))].concat(G.wt ? [[TC('edge', 't.weight.afe044', 'weight', '重み')].concat(G.E.map((x, e) => ({ text: W1(x.wi), 'data-e': e, class: 'num' })))] : []), { cls: 'it-gtbl' });
    }
    reps.append(repBox(T('t.arrays-of-the-ends.0411dd', 'Arrays of the ends', '端の配列'), arrT || el('pre', { class: 'it-code', text: arrText }), arrText, TF('t.entries.d94c61', '{0} entries ({1} × {2})', '{0} 個（{1} × {2}）', (G.wt ? 3 : 2) * m, G.wt ? 3 : 2, m)));
    // adjacency matrix
    const matText = G.V.map((x, i) => M[i].map(W1).join(' ')).join('\n');
    const matT = n <= GR_TBL ? table([''].concat(G.V.map((x, v) => ({ text: x, 'data-v': v }))), G.V.map((x, i) => [{ text: x, 'data-v': i }].concat(M[i].map((c, j) => ({ text: W1(c), class: 'num' + (c ? ' it-nz' : ''), 'data-ij': i + ',' + j })))), { cls: 'it-gtbl' }) : el('pre', { class: 'it-code', text: matText });
    reps.append(repBox(T('t.adjacency-matrix.c8e102', 'Adjacency matrix', '隣接行列'), matT, matText, TF('t.cells-n.ac5428', '{0} cells (n² = {1}²)', '{0} マス（n² = {1}²）', n * n, n)));
    // incidence matrix: undirected 1 at each end (2 for a loop); directed +1 at the start, −1 at the end
    const inc = G.V.map((x, v) => G.E.map((y) => (G.dir ? (y.u === v && y.v === v ? 0 : y.u === v ? 1 : y.v === v ? -1 : 0) : (y.u === v && y.v === v ? 2 : y.u === v || y.v === v ? 1 : 0))));
    const incText = inc.map((r) => r.join(' ')).join('\n');
    const incT = n <= GR_TBL && m <= GR_TBL && m ? table([''].concat(G.E.map((x, e) => ({ text: 'e' + (e + 1), 'data-e': e }))), G.V.map((x, v) => [{ text: x, 'data-v': v }].concat(inc[v].map((c, e) => ({ text: String(c).replace('-', '−'), class: 'num' + (c ? ' it-nz' : ''), 'data-e': e, 'data-v2': v })))), { cls: 'it-gtbl' }) : el('pre', { class: 'it-code', text: incText });
    reps.append(repBox(T('t.incidence-matrix.e18d91', 'Incidence matrix', '接続行列'), incT, incText, (G.dir ? T('t.1-where-an-edge-starts-1.381cff', '+1 where an edge starts, −1 where it ends. ', '辺の始まりに +1、終わりに −1。') : T('t.1-at-each-end-of-an-edge-2.feefa6', '1 at each end of an edge (2 for a loop). ', '辺の両端に 1（自己ループは 2）。')) + TF('t.cells-n-m.1af28d', '{0} cells (n × m = {1} × {2})', '{0} マス（n × m = {1} × {2}）', n * m, n, m)));
    // adjacency list
    const { out: adjOut } = grAdj(G);
    const listText = G.V.map((x, v) => x + ': ' + adjOut[v].map((a) => vName(a.to) + (G.wt ? '(' + W1(G.E[a.e].wi) + ')' : '')).join(', ')).join('\n');
    const listEl = el('div', { class: 'it-adjl' }, ...G.V.slice(0, 300).map((x, v) => el('div', { class: 'it-adjl-r' }, el('span', { class: 'it-adjl-v', 'data-v': v, text: x + ': ' }), ...adjOut[v].map((a, k) => el('span', { class: 'it-adjl-e', 'data-e': a.e, text: (k ? ', ' : '') + vName(a.to) + (G.wt ? '(' + W1(G.E[a.e].wi) + ')' : '') })))));
    reps.append(repBox(T('t.adjacency-list.97adcf', 'Adjacency list', '隣接リスト'), listEl, listText.replace(/\(([^)]*)\)/g, ''), TF('t.entries-n-m.beeae1', '{0} entries (n + {1}m = {2} + {3})', '{0} 個（n + {1}m = {2} + {3}）', n + (G.dir ? m : 2 * m - loops.length), G.dir ? '' : '2', n, G.dir ? m : 2 * m - loops.length)));
    out.append(block(T('t.four-ways-to-keep-it.323b2b', 'Four ways to store it', '4 つの表し方'), reps, el('div', { class: 'it-note', text: TF('t.the-memory-the-matrix-cells.750dd7', 'The memory: the matrix {0} cells, the incidence matrix {1}, the arrays {2}, the list {3}. Few edges: the list or the arrays; many: the matrix.', 'メモリ：隣接行列 {0} マス、接続行列 {1}、配列 {2}、リスト {3}。辺が少なければリストか配列、多ければ行列が向きます。', n * n, n * m, (G.wt ? 3 : 2) * m, n + (G.dir ? m : 2 * m - loops.length)) })));
    // the links of the representations: a tap lights; the lit parts get .on
    reps.addEventListener('click', (e) => {
      const t = e.target.closest('[data-e], [data-v], [data-ij]');
      if (!t || t.closest('button')) return;
      if (t.dataset.ij) { const [i, j] = t.dataset.ij.split(',').map(Number); const es = G.E.map((x, k) => k).filter((k) => { const x = G.E[k]; return (x.u === i && x.v === j) || (!G.dir && x.u === j && x.v === i); }); if (es.length) { stopPlay(); clear(); es.forEach((k) => st.litE.add(k)); info.textContent = es.map((k) => 'e' + (k + 1) + ': ' + eText(k)).join('; '); draw(); } else { stopPlay(); clear(); info.textContent = TF('t.no-edge-from-to.d2ebbe', 'No edge from {0} to {1}', '{0} から {1} への辺がありません', vName(i), vName(j)); draw(); } return; }
      if (t.dataset.e !== undefined) pickE(Number(t.dataset.e)); else pickV(Number(t.dataset.v)); // num-ok: index
    });
    linked.push(() => {
      for (const x of reps.querySelectorAll('.on')) x.classList.remove('on');
      for (const e of st.litE) for (const x of reps.querySelectorAll('[data-e="' + e + '"]')) x.classList.add('on');
      for (const e of st.litE) { const y = G.E[e]; for (const x of reps.querySelectorAll('[data-ij="' + y.u + ',' + y.v + '"]' + (G.dir ? '' : ', [data-ij="' + y.v + ',' + y.u + '"]'))) x.classList.add('on'); }
      for (const v of st.litV) for (const x of reps.querySelectorAll('[data-v="' + v + '"], [data-v2="' + v + '"]')) x.classList.add('on');
    });
    // the shortest path
    const sv = o.s ? idx.get(o.s) : 0, tv = o.t ? idx.get(o.t) : n - 1;
    if (o.s && sv === undefined) out.append(el('div', { class: 'it-msg geo-msg', text: TF('t.no-vertex.1c3520', 'No vertex {0}', '頂点 {0} はありません', o.s) }));
    else if (o.t && tv === undefined) out.append(el('div', { class: 'it-msg geo-msg', text: TF('t.no-vertex.1c3520', 'No vertex {0}', '頂点 {0} はありません', o.t) }));
    else if (n >= 2) out.append(grShortest(G, sv, tv, { show, playSeq, vName, eText, linked, st }));
    // walks of length k: Mᵏ by the engine
    out.append(grWalksBlock(G, o, { show, playSeq, vName, eText, alive: o.alive }));
    // orders from the start
    if (n >= 1 && sv !== undefined) {
      const bf = grBFS(G, sv), df = grDFS(G, sv), unreached = G.V.map((x, v) => v).filter((v) => bf.dist[v] === Infinity);
      out.append(block(TF('t.searches-from.65e05d', 'Searches from {0}', '{0} からの探索', vName(sv)),
        table([T('t.search.bce064', 'Search', '探索'), T('t.order-of-the-visits.fd1ba4', 'Order of the visits', '訪れる順')], [
          [T('t.breadth-first-bfs.023463', 'Breadth first (BFS)', '幅優先（BFS）'), A.tapButton({ class: 'chip it-gshow', type: 'button', text: bf.order.map(vName).join(' → ') }, () => playSeq(bf.order.slice(1).map((v) => bf.prev[v]), bf.order, T('t.breadth-first.f2c081', 'Breadth first', '幅優先')))],
          [T('t.depth-first-dfs.d1388d', 'Depth first (DFS)', '深さ優先（DFS）'), A.tapButton({ class: 'chip it-gshow', type: 'button', text: df.order.map(vName).join(' → ') }, () => { const es = df.order.slice(1).map((v) => df.tree.find((e) => G.E[e].v === v || (!G.dir && G.E[e].u === v))); playSeq(es, df.order, T('t.depth-first.8cc55f', 'Depth first', '深さ優先')); })]]),
        el('div', { class: 'it-note', text: T('t.the-vertices-next-to-one-are.c454d0', 'The vertices next to one are taken in the order they were written.', '隣の頂点は書いた順にたどります。') }),
        unreached.length ? el('div', { class: 'it-check' }, el('div', { class: 'it-bad', text: '⚠ ' + TF('t.not-reached-from.db4103', 'Not reached from {0}: {1}', '{0} から行けない頂点：{1}', vName(sv), unreached.map(vName).join(', ')) }), A.tapButton({ class: 'chip it-gsh', type: 'button', text: T('t.show.d97d1e', 'Show', '見る') }, () => show({ red: { V: new Set(unreached), E: new Set() } }, TF('t.not-reached-from.918ad8', 'Not reached from {0}', '{0} から行けない頂点', vName(sv))))) : el('div', { class: 'it-check' }, el('div', { class: 'it-ok', text: '✓ ' + TF('t.every-vertex-is-reached-from.171cc3', 'Every vertex is reached from {0}', 'どの頂点にも {0} から行けます', vName(sv)) })),
        G.dir ? (() => { const dead = G.V.map((x, v) => v).filter((v) => !d.out[v]); return dead.length ? el('div', { class: 'it-note', text: TF('t.no-way-out-of.592cda', 'No way out of: {0}', '出る辺のない頂点：{0}', dead.map(vName).join(', ')) }) : null; })() : null));
    }
    // a walk to check
    if (o.w) {
      try {
        const r = grWalkKind(G, o.w.split(/[\s,→\-]+/).filter(Boolean));
        const names = { walk: T('t.a-walk-an-edge-used-twice.22176b', 'a walk (an edge used twice)', '歩道（同じ辺を 2 回通る）'), trail: T('t.a-trail-no-edge-twice-a.a6c858', 'a trail (no edge twice, a vertex twice)', '小道（同じ辺は通らないが、同じ頂点を 2 回通る）'), path: T('t.a-path-no-vertex-twice.d0d851', 'a path (no vertex twice)', '道（経路：同じ頂点を通らない）'), circuit: T('t.a-circuit-closed-no-edge.96df36', 'a circuit (closed, no edge twice, a vertex twice)', '回路（閉じていて、同じ辺は通らないが同じ頂点を通る）'), cycle: T('t.a-cycle-closed-no-vertex.41ab0e', 'a cycle (closed, no vertex twice)', '閉路（閉じていて、同じ頂点を通らない）') };
        out.append(block(T('t.the-walk.13598b', 'The walk', '歩道の判定'), el('div', { class: 'it-ans' }, el('span', { class: 'it-ans-v', text: r.ok ? o.w + ': ' + names[r.kind] : '✗ ' + r.why })),
          r.ok ? el('div', { class: 'it-note', text: TF('t.edges.e77f99', '{0} edges; {1}', '辺 {0} 本。{1}', r.E.length, [r.closed ? T('t.closed.ea88fb', 'closed', '閉じている') : T('t.open.5fc7e3', 'open', '閉じていない'), r.edgeTwice ? T('t.an-edge-twice.ddcbae', 'an edge twice', '同じ辺を 2 回') : T('t.no-edge-twice.8ec68e', 'no edge twice', '同じ辺は 1 回'), r.vertTwice ? T('t.a-vertex-twice.8d6d5f', 'a vertex twice', '同じ頂点を 2 回') : T('t.no-vertex-twice.95ecd9', 'no vertex twice', '同じ頂点は 1 回')].join(T('t.x.d3bc9a', ', ', '、'))) }) : null,
          r.ok ? A.tapButton({ class: 'chip it-gshow', type: 'button', text: '▶ ' + T('t.play.5d12bd', 'Play', '再生') }, () => playSeq(r.E, r.V, o.w)) : null));
      } catch (e) { out.append(el('div', { class: 'it-msg geo-msg', text: errText(e) })); }
    }
    draw();
  }
  // the shortest path from s to t: BFS (no weights), Dijkstra step by step (weights of 0 or more), Bellman–Ford (a negative weight)
  function grShortest(G, s, t, H) {
    const n = G.V.length, box = block(TF('t.shortest-path-from-to.96b4f9', 'Shortest path from {0} to {1}', '{0} から {1} への最短経路', G.V[s], G.V[t]));
    const neg = G.E.some((x) => x.w < 0);
    if (!G.wt) {
      const b = grBFS(G, s), pth = grPath(G, b.prev, s, t);
      addKids(box, el('div', { class: 'it-ans' }, el('span', { class: 'it-ans-v', text: pth ? TF('t.edges.fa4ca1', '{0} edges: {1}', '辺 {0} 本：{1}', pth.length, grVs(G, s, pth).map(H.vName).join(' → ')) : TF('t.is-not-reached-from.a21956', '{0} is not reached from {1}', '{0} には {1} から行けません', G.V[t], G.V[s]) })),
        el('div', { class: 'it-note', text: T('t.no-weights-the-fewest-edges.8e3684', 'No weights: the fewest edges, by breadth-first search.', '重みがないので、辺の数がいちばん少ない経路（幅優先探索）。') }),
        pth ? A.tapButton({ class: 'chip it-gshow', type: 'button', text: '▶ ' + T('t.play.5d12bd', 'Play', '再生') }, () => H.playSeq(pth, grVs(G, s, pth), T('t.shortest-path.c0d799', 'Shortest path', '最短経路'))) : null);
      return box;
    }
    if (neg) {
      const bf = grBellman(G, s);
      box.append(el('div', { class: 'it-msg geo-msg', text: T('t.a-weight-is-negative.3ab531', 'A weight is negative: Dijkstra’s method does not work (a vertex fixed early could get shorter later). Bellman–Ford instead:', '負の重みがあるので、ダイクストラ法は使えません（先に確定した頂点が、あとで短くなることがあるため）。代わりにベルマン・フォード法：') }));
      const showCycle = (es) => A.tapButton({ class: 'chip it-gsh', type: 'button', text: T('t.show.d97d1e', 'Show', '見る') }, () => H.show({ red: { V: new Set(), E: new Set(es) } }, T('t.the-negative-cycle-in-red.ebf672', 'The negative cycle in red', '負の閉路を赤で')));
      // ((2.1.0, R3-06) no shortest path only when a negative cycle reaches t; the cycle shown is one of those)
      if (bf.inf.has(t)) {
        box.append(el('div', { class: 'it-ans' }, el('span', { class: 'it-ans-v', text: T('t.a-cycle-of-negative-total.0be01a', 'A cycle of negative total weight is reached: no shortest path (going round makes it shorter without end)', '合計の重みが負の閉路に行けるので、最短経路はありません（回るたびに短くなる）') })),
          showCycle(bf.negTo(t) || bf.neg));
        return box;
      }
      const pth = grPath(G, bf.prev, s, t);
      addKids(box, el('div', { class: 'it-ans' }, el('span', { class: 'it-ans-v', text: pth ? TF('t.distance.1b70c8', 'Distance {0}: {1}', '距離 {0}：{1}', grW(G, bf.dist[t]), grVs(G, s, pth).map(H.vName).join(' → ')) : TF('t.is-not-reached-from.a21956', '{0} is not reached from {1}', '{0} には {1} から行けません', G.V[t], G.V[s]) })),
        table([T('t.vertex.e5648e', 'Vertex', '頂点'), T('t.distance.423208', 'Distance', '距離')], G.V.map((x, v) => [x, grW(G, bf.dist[v])])), el('div', { class: 'it-note', text: TF('t.every-edge-relaxed-in-rounds.31ff82', 'Every edge relaxed in rounds until nothing changes ({0} rounds).', 'すべての辺を、変わらなくなるまで繰り返し緩和しました（{0} 回）。', bf.rounds) }),
        bf.neg ? el('div', { class: 'it-note', text: TF('t.a-cycle-of-negative-total.144c4f', 'A cycle of negative total weight is reached from {0}, but {1} is not reached from it: the shortest path to {1} is found. −∞: the vertices that the cycle reaches (no shortest path to them).', '{0} から合計の重みが負の閉路に行けますが、その閉路から {1} には行けないので、{1} までの最短経路は決まります。−∞ は、その閉路から行ける頂点です（最短経路がありません）。', G.V[s], G.V[t]) }) : null,
        bf.neg ? showCycle(bf.neg) : null,
        pth ? A.tapButton({ class: 'chip it-gshow', type: 'button', text: '▶ ' + T('t.play.5d12bd', 'Play', '再生') }, () => H.playSeq(pth, grVs(G, s, pth), T('t.shortest-path.c0d799', 'Shortest path', '最短経路'))) : null);
      return box;
    }
    const dj = grDijkstra(G, s), pth = grPath(G, dj.prev, s, t);
    addKids(box, el('div', { class: 'it-ans' }, el('span', { class: 'it-ans-v', text: pth ? TF('t.distance.1b70c8', 'Distance {0}: {1}', '距離 {0}：{1}', grW(G, dj.dist[t]), grVs(G, s, pth).map(H.vName).join(' → ')) : TF('t.is-not-reached-from.a21956', '{0} is not reached from {1}', '{0} には {1} から行けません', G.V[t], G.V[s]) })),
      pth ? A.tapButton({ class: 'chip it-gshow', type: 'button', text: '▶ ' + T('t.play.5d12bd', 'Play', '再生') }, () => H.playSeq(pth, grVs(G, s, pth), T('t.shortest-path.c0d799', 'Shortest path', '最短経路'))) : null);
    // the table of the steps: each step fixes the nearest vertex not fixed; the distances it changes, and the ways dropped (×)
    const showV = n <= 12;
    const head = [TC('trace', 't.step.dc416e', 'Step', '手'), T('t.fixed.ab98f5', 'Fixed', '確定')].concat(showV ? G.V : [T('t.changed.cb5424', 'Changed', '更新')]);
    const rows = dj.steps.map((stp, k) => {
      const ch = new Set(stp.rel.map((r) => r[0]));
      return [String(k + 1), G.V[stp.fix] + ' (' + grW(G, stp.d[stp.fix]) + ')'].concat(showV ? G.V.map((x, v) => ({ text: stp.done[v] && v !== stp.fix ? '✓' : grW(G, stp.d[v]), class: 'num' + (ch.has(v) ? ' it-nz' : '') + (v === stp.fix ? ' it-final' : '') }))
        : [stp.rel.map((r) => G.V[r[0]] + ' ' + grW(G, r[1]) + '→' + grW(G, r[2])).join(', ')]);
    });
    const tw = table(head, rows, { cls: 'it-dijk' });
    const stepInfo = el('div', { class: 'it-note it-v-info', 'aria-live': 'polite' });
    let at = -1;
    const go = (k) => {
      at = Math.max(-1, Math.min(dj.steps.length - 1, k));
      const stp = dj.steps[at];
      if (!stp) { H.show({}, ''); stepInfo.textContent = ''; return; }
      // the fixed vertices, the edges of the tree so far, the edges tried this step (changed: lit, dropped: red)
      const fix = new Set(stp.done.map((x, v) => (x ? v : -1)).filter((v) => v >= 0));
      const prevE = Array(n).fill(-1);
      for (let j = 0; j <= at; j++) for (const r of dj.steps[j].rel) prevE[r[0]] = r[3];
      const tree = new Set(Array.from(fix).filter((v) => v !== s && prevE[v] >= 0).map((v) => prevE[v]));
      H.show({ fix, cur: stp.fix, litE: new Set(stp.rel.map((r) => r[3]).concat(Array.from(tree))), red: { V: new Set(), E: new Set(stp.drop.filter((r) => !r[3]).map((r) => r[2])) }, label: stp.d.map((x) => grW(G, x)) }, '');
      stepInfo.textContent = TF('t.step-fixed-at.373a5a', 'Step {0}: {1} fixed at {2}.', '{0} 手目：{1} を {2} で確定。', at + 1, G.V[stp.fix], grW(G, stp.d[stp.fix])) + (stp.rel.length ? ' ' + stp.rel.map((r) => G.V[r[0]] + ': ' + grW(G, r[1]) + ' → ' + grW(G, r[2])).join(', ') + '.' : '') + (stp.drop.filter((r) => !r[3]).length ? ' × ' + stp.drop.filter((r) => !r[3]).map((r) => G.V[r[0]] + ' (' + grW(G, r[1]) + ' ≥ ' + grW(G, stp.d[r[0]]) + ')').join(', ') : '');
      const trs = tw.querySelectorAll('tbody tr'); trs.forEach((tr, j) => tr.classList.toggle('sel', j === at));
    };
    const c = tapeControls(box, go, () => at, () => dj.steps.length - 1);
    rowPick(tw, (k) => { c.stop(); go(k); });
    box.append(fold(T('t.dijkstra-s-method-step-by.175465', 'Dijkstra’s method step by step', 'ダイクストラ法を 1 手ずつ'), true, el('div', { class: 'it-note', text: T('t.each-step-fixes-the-nearest.2796b0', 'Each step fixes the nearest vertex not yet fixed, then tries the edges out of it: a shorter way changes the distance (lit), a longer one is dropped (red, ×). Above each vertex: its distance so far.', '各手で、まだ確定していない頂点のうちいちばん近いものを確定し、そこから出る辺を試します。短くなれば距離を更新（光る）、長ければ捨てます（赤、×）。頂点の上の数はその時点の距離。') }),
      c.row, stepInfo, tw));
    return box;
  }
  // the vertices along the edges from s
  function grVs(G, s, es) { const vs = [s]; let a = s; for (const e of es) { const x = G.E[e]; a = G.dir ? x.v : x.u === a ? x.v : x.u; vs.push(a); } return vs; }
  // Mᵏ by the engine (checked by counting): a tap on a cell lists its walks, played one at a time; for k = 2 the sum term by term
  function grWalksBlock(G, o, H) {
    const n = G.V.length, box = block(T('t.walks-of-length-k-m.519319', 'Walks of length k: Mᵏ', '長さ k の歩道：Mᵏ'));
    const k = Number(o.k);
    if (!/^\d+$/.test(o.k) || k < 1 || k > GR_K) { box.append(el('div', { class: 'it-msg geo-msg', text: TF('t.k-from-1-to.90e355', 'k from 1 to {0}', 'k は 1〜{0} です', GR_K) })); return box; }
    if (n > GR_TBL) { box.append(el('div', { class: 'it-note', text: TF('t.m-is-shown-for-up-to.0b3a3d', 'Mᵏ is shown for up to {0} vertices.', 'Mᵏ は頂点 {0} 個までです。', GR_TBL) })); return box; }
    const M = grMat(G, false), R = grMatPow(M, k);
    const expr = '[' + M.map((r) => '[' + r.join(',') + ']').join(',') + ']^' + k;
    const res = el('div', { class: 'it-mk' }, el('div', { class: 'it-note', text: T('t.working-out-with-the-engine.27d8ad', 'Working out with the engine…', 'エンジンで計算しています…') }));
    box.append(el('div', { class: 'it-note', text: TF('t.m-the-adjacency-matrix-the.7bf2e1', 'M: the adjacency matrix (the number of edges from i to j). The cell (i, j) of Mᵏ is the number of walks of length {0} from i to j. Tap a cell.', 'M は隣接行列（i から j への辺の数）。Mᵏ の (i, j) は、i から j への長さ {0} の歩道の数です。マスをタップしてください。', k) }), res);
    const list = el('div', { class: 'it-walks' });
    box.append(list);
    (async () => {
      let eng = null;
      try {
        const r = await A.Bridge.send('calc', { expr, opts: engOpts({ approx: 'auto', base: 10, grouping: false, notation: 'normal', precision: 60, units: 'none' }), timeout: 4000 });
        const k = window.QalcCore.answer.kindOf(r); if (k.kind === 'value' && !k.approx) { const t = k.text; const mm = /^\[(.*)\]$/.exec(t); if (mm) eng = mm[1].split(/\s*;\s*/).map((row) => row.trim().split(/\s+/).map((x) => x.replace(/−/g, '-'))); else if (n === 1 && /^\d+$/.test(t)) eng = [[t]]; }
      } catch (e) { eng = null; }
      if (o.alive && !o.alive()) return;
      const same = eng && eng.length === n && eng.every((row, i) => row.length === n && row.every((x, j) => x === R[i][j].toString()));
      res.textContent = '';
      const tw = table([''].concat(G.V), G.V.map((x, i) => [x].concat(R[i].map((c, j) => ({ text: c.toString(), class: 'num it-pickc' + (c ? ' it-nz' : ''), 'data-ij': i + ',' + j })))), { cls: 'it-gtbl' });
      const Mk = 'M' + String(k).split('').map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('');
      res.append(el('div', { class: same ? 'it-ok' : 'it-bad', text: same ? '✓ ' + TF('t.by-the-engine-the-same-as.178613', '{0} by the engine; the same as counted', '{0} はエンジンで計算し、数えた結果と一致', Mk) : eng ? '✗ ' + T('t.the-engine-and-the-count.f3ae3f', 'The engine and the count differ', 'エンジンと数えた結果が違います') : TF('t.by-counting-the-engine-did.ef72eb', '{0} by counting (the engine did not answer)', '{0} は数えて求めました（エンジンが答えませんでした）', Mk) }), tw);
      tw.addEventListener('click', (e) => {
        const c = e.target.closest('[data-ij]'); if (!c) return;
        for (const x of tw.querySelectorAll('.sel')) x.classList.remove('sel');
        c.classList.add('sel');
        const [i, j] = c.dataset.ij.split(',').map(Number), cnt = R[i][j], ws = grWalks(G, i, j, k, GR_WALKS);
        list.textContent = '';
        list.append(el('div', { class: 'it-note', text: TF('t.walks-of-length-from-to.b0f332', '{0} walks of length {1} from {2} to {3}', '{2} から {3} への長さ {1} の歩道：{0} 本', cnt.toString(), k, G.V[i], G.V[j]) + (BigInt(ws.length) < cnt ? ' ' + TF('t.the-first-listed.6e0705', '(the first {0} listed)', '（最初の {0} 本）', ws.length) : '') }));
        if (k === 2) {
          const terms = G.V.map((x, l) => [l, M[i][l] * M[l][j]]).filter((t) => t[1]);
          addKids(list, el('div', { class: 'it-sx', text: 'M²(' + G.V[i] + ', ' + G.V[j] + ') = Σ m(' + G.V[i] + ', l)·m(l, ' + G.V[j] + ') = ' + (terms.length ? terms.map(([l]) => M[i][l] + '·' + M[l][j]).join(' + ') + ' = ' + cnt : '0') }),
            terms.length ? table(['l', 'm(i, l)·m(l, j)', T('t.through.553658', 'Through', '経由')], terms.map(([l, v]) => [G.V[l], M[i][l] + '·' + M[l][j] + ' = ' + v, G.V[i] + ' → ' + G.V[l] + ' → ' + G.V[j]])) : null);
        }
        if (ws.length) {
          const wl = el('ol', { class: 'it-walkl' }, ...ws.map((w) => el('li', {}, A.tapButton({ class: 'chip it-gshow', type: 'button', text: [G.V[i]].concat(w.map((s2) => G.V[s2.to])).join(' → ') }, () => H.playSeq(w.map((s2) => s2.e), [i].concat(w.map((s2) => s2.to)), T('t.walk.e0c705', 'Walk', '歩道'))))));
          list.append(wl, A.tapButton({ class: 'chip it-play', type: 'button', text: '▶ ' + T('t.play-them-one-by-one.a6367f', 'Play them one by one', '1 本ずつ再生') }, () => {
            let q = 0;
            const next = () => { if (q >= ws.length || !list.isConnected) return; const w = ws[q++]; for (const li of wl.children) li.classList.remove('on'); wl.children[q - 1].classList.add('on'); H.show({ litE: new Set(w.map((s2) => s2.e)), litV: new Set([i].concat(w.map((s2) => s2.to))) }, [G.V[i]].concat(w.map((s2) => G.V[s2.to])).join(' → ')); setTimeout(next, 900); };
            next();
          }));
        }
      });
    })();
    return box;
  }
  // ---------------------------------------------------------------- PERT: the critical path on working days
  // Lines "task duration predecessors" (A 3, B 2 A, D 2 B C); a duration a/m/b is the three-point estimate (a + 4m + b) / 6. The earliest and
  // latest start and finish, the total and free float, the critical path (float 0), the dates on the working days from a start date (the
  // days of the week chosen, the holidays left out), a Gantt chart; the network drawn as a graph in layers.
  const PERT_MAX = 200, PERT_DUR = 10000;
  function pertParse(text) {
    const lines = String(text).split('\n').map((l) => l.replace(/(^|\s)#.*$/, '').trim()).filter(Boolean);
    if (lines.length > PERT_MAX) throw SetErr('t.up-to-tasks.e0b9fa', 'Up to {0} tasks', '作業は {0} 個までです', PERT_MAX);
    const tasks = [], idx = new Map();
    for (const l of lines) {
      const m = /^(\S+)\s+(\S+)\s*(.*)$/.exec(l.replace(/[:：]/, ' '));
      if (!m) throw SetErr('t.write-a-task-its-days-and.e16b04', 'Write a task, its days and what it waits for: B 2 A', '作業・日数・先行作業の順に書いてください：B 2 A');
      const name = grName(m[1]);
      if (idx.has(name)) throw SetErr('t.is-written-twice.488afd', '{0} is written twice', '{0} が 2 回あります', name);
      let dur, three = null;
      const t3 = /^([\d.,]+)\/([\d.,]+)\/([\d.,]+)$/.exec(m[2]);
      if (t3) { const [a, mm, b] = [t3[1], t3[2], t3[3]].map(grWeight); if (!(a <= mm && mm <= b)) throw SetErr('t.a-m-b-in-a-m-b.757dc8', '{0}: a ≤ m ≤ b in a/m/b', '{0}：a/m/b は a ≤ m ≤ b にしてください', name); three = [a, mm, b]; dur = (a + 4 * mm + b) / 6; }
      else dur = grWeight(m[2]);
      if (dur < 0 || dur > PERT_DUR) throw SetErr('t.days-from-0-to.d746f7', '{0}: days from 0 to {1}', '{0}：日数は 0〜{1} です', name, PERT_DUR);
      const pre = m[3].split(/[\s,;、]+/).filter((x) => x && !/^[−\-—–]$/.test(x));
      idx.set(name, tasks.length);
      tasks.push({ name, dur, three, preN: pre });
    }
    // (PE-2: each once: "B 3 A A" had its critical path twice)
    for (const t of tasks) t.pre = Array.from(new Set(t.preN), (p) => { if (!idx.has(p)) throw SetErr('t.waits-for-which-is-not-a.c557a9', '{0} waits for {1}, which is not a task', '{0} の先行作業 {1} がありません', t.name, p); return idx.get(p); });
    return tasks;
  }
  function pertCalc(tasks) {
    const n = tasks.length;
    // the order: Kahn on the predecessors; a cycle is an error
    const succ = tasks.map(() => []), indeg = tasks.map((t) => t.pre.length);
    tasks.forEach((t, i) => t.pre.forEach((p) => succ[p].push(i)));
    const q = [], order = [];
    for (let i = 0; i < n; i++) if (!indeg[i]) q.push(i);
    while (q.length) { const v = q.shift(); order.push(v); for (const w of succ[v]) if (--indeg[w] === 0) q.push(w); }
    if (order.length < n) { const left = tasks.filter((t, i) => order.indexOf(i) < 0).map((t) => t.name); throw SetErr('t.the-tasks-wait-for-each.04bc2f', 'The tasks wait for each other in a circle: {0}', '先行作業が循環しています：{0}', left.slice(0, 8).join(', ')); }
    const r6 = (x) => Math.round(x * 1e6) / 1e6;
    // ((2.3.2, PE-1) the sums as they are, rounded once at the end. Rounded at each step, three tasks of 8/3 days (1/3/3) ended at 8.000001: the
    // date was a working day too late, and of two paths of the same length one had a float of 0.000001 and was not critical)
    const es = Array(n).fill(0), ef = Array(n).fill(0);
    for (const v of order) { es[v] = Math.max(0, ...tasks[v].pre.map((p) => ef[p])); ef[v] = es[v] + tasks[v].dur; }
    const last = Math.max(0, ...ef), lf = Array(n).fill(last), ls = Array(n).fill(0);
    for (const v of order.slice().reverse()) { lf[v] = Math.min(last, ...succ[v].map((w) => ls[w])); ls[v] = lf[v] - tasks[v].dur; }
    const [ES, EF, LS, LF] = [es, ef, ls, lf].map((a) => a.map(r6)), end = r6(last);
    const TF = tasks.map((t, i) => r6(ls[i] - es[i])), FF = tasks.map((t, i) => r6((succ[i].length ? Math.min(...succ[i].map((w) => es[w])) : last) - ef[i]));
    // the critical path(s): float 0, joined from a start to an end
    const crit = tasks.map((t, i) => TF[i] === 0);
    // ((2.0.0, the review of 12-07 16:14, 29) every critical path (up to 20; it was the first only): from a critical task no critical task
    // ends just before, along the critical tasks that start when it ends, to the end
    const paths = [], PATH_MAX = 20;
    let cut = false;
    const next = (i) => succ[i].filter((w) => crit[w] && ES[w] === EF[i]);
    const walk = (i, acc) => {
      if (paths.length >= PATH_MAX) { cut = true; return; }
      acc.push(i);
      const nx = next(i);
      if (!nx.length) { if (EF[i] === end) paths.push(acc.slice()); } else for (const w of nx) walk(w, acc);
      acc.pop();
    };
    for (const i of order) if (crit[i] && !tasks[i].pre.some((q) => crit[q] && EF[q] === ES[i])) walk(i, []);
    return { order, ES, EF, LS, LF, TF, FF, end, crit, path: paths[0] || [], paths, cut, succ };
  }
  // the working days: day k (0, 1, …) → a date (UTC), from the first working day on or after the start
  function workDays(start, days, holidays) {
    const out = [];
    const d = new Date(start.getTime());
    let guard = 0;
    return (k) => {
      while (out.length <= k && guard < 40000) { const iso = d.toISOString().slice(0, 10); if (days.has(d.getUTCDay()) && !holidays.has(iso)) out.push(new Date(d.getTime())); d.setUTCDate(d.getUTCDate() + 1); guard++; }
      return out[k] || null;
    };
  }
  function pertDate(text) {
    const m = /^\s*(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})\s*$/.exec(String(text || ''));
    if (!m) return null;
    const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])));
    return d.getUTCMonth() === Number(m[2]) - 1 && d.getUTCFullYear() >= 1900 && d.getUTCFullYear() <= 2200 ? d : null;
  }
  const PERT_EX = () => T('t.spec-3-design-5-spec-build-8.81f99c', 'spec 3\ndesign 5 spec\nbuild 8 design\ntest_plan 2 design\ntest 4 build test_plan\nmanual 3 design\nrelease 1 test manual', '要件定義 3\n設計 5 要件定義\n実装 8 設計\nテスト計画 2 設計\nテスト 4 実装 テスト計画\n説明書 3 設計\nリリース 1 テスト 説明書');
  tools.pert = function (arg) {
    const p = toolPanel('pert', T('t.pert-the-critical-path-on.54513c', 'PERT: the critical path on working days', 'PERT：稼働日でクリティカルパス'), (p) => {
      const sv = kept('pert') || {};
      const today = new Date(), iso = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');
      const [rT, inT] = field(T('t.tasks-one-a-line-task-days.4d1d17', 'Tasks (one per line: task, days, what it waits for)', '作業（1 行に 1 つ：作業、日数、先行作業）'), sv.text !== undefined ? sv.text : PERT_EX(), { multi: true, rows: 6, keys: 'named' });
      const [rD, inD] = field(T('t.start-date.ff99f5', 'Start date', '開始日'), sv.start || iso, { ph: 'YYYY-MM-DD', keys: 'date' });
      const [rH, inH] = field(T('t.holidays-dates-optional.b8f633', 'Holidays (dates, optional)', '休日（日付、省略可）'), sv.hol || '', { ph: 'YYYY-MM-DD, …', keys: 'date' });
      let days = new Set(sv.days || [1, 2, 3, 4, 5]);
      const dayNames = [T('t.sun.48c98c', 'Sun', '日'), T('t.mon.24b2a0', 'Mon', '月'), T('t.tue.529541', 'Tue', '火'), T('t.wed.23408b', 'Wed', '水'), T('t.thu.3593cc', 'Thu', '木'), T('t.fri.bbd6e3', 'Fri', '金'), T('t.sat.6b782d', 'Sat', '土')];
      const dayRow = el('div', { class: 'it-signs', role: 'group', 'aria-label': T('t.working-days-of-the-week.6cd6ad', 'Working days of the week', '稼働する曜日') }, ...[1, 2, 3, 4, 5, 6, 0].map((k) => {
        const b = A.tapButton({ class: 'chip it-day', type: 'button', text: dayNames[k], 'aria-pressed': String(days.has(k)) }, () => { if (days.has(k)) { if (days.size > 1) days.delete(k); } else days.add(k); b.setAttribute('aria-pressed', String(days.has(k))); run(); });
        return b;
      }));
      const msg = msgEl();
      const out = outBox();
      const hint = el('div', { class: 'form-hint', text: TF('t.up-to-tasks-days-whole-or.36a242', 'Up to {0} tasks. Days: whole or decimal, or a/m/b (optimistic/most likely/pessimistic) for the three-point estimate. A task without what it waits for starts on the first day. A task of 0 days is a milestone.', '作業は {0} 個まで。日数は整数か小数、または a/m/b（楽観値/最可能値/悲観値）で三点見積り。先行作業のない作業は初日に始まります。0 日の作業はマイルストーン。', PERT_MAX) });
      const run = A.answersOf([out], () => {
        keep('pert', { text: inT.value, start: inD.value, hol: inH.value, days: Array.from(days) });
        msg.textContent = ''; out.textContent = '';
        let tasks, R, start, hol;
        try {
          tasks = pertParse(inT.value);
          if (!tasks.length) return;
          R = pertCalc(tasks);
          start = pertDate(inD.value);
          if (inD.value.trim() && !start) throw SetErr('t.a-date-as-2026-12-07.ce3367', 'A date as 2026-12-07', '日付は 2026-12-07 の形で書いてください');
          hol = new Set();
          for (const h of inH.value.split(/[\s,;、]+/).filter(Boolean)) { const d = pertDate(h); if (!d) throw SetErr('t.not-a-date.69f2b3', 'Not a date: {0}', '日付として読めません：{0}', h); hol.add(d.toISOString().slice(0, 10)); }
        } catch (e) { msg.textContent = errText(e); return; }
        pertView(p, tasks, R, out, { start, hol, days, dayNames });
      }, 250);
      for (const x of [inT, inD, inH]) x.addEventListener('input', run);
      p.body.append(el('div', { class: 'it-tool' }, exampleRow([
        [T('t.a-small-project.a32dbc', 'A small project', '小さなプロジェクト'), { t: PERT_EX() }],
        [T('t.three-point-estimates.07b0ee', 'Three-point estimates', '三点見積り'), { t: T('t.order-1-2-4-make-3-5-10.b7685c', 'order 1/2/4\nmake 3/5/10 order\npaint 2/2/3 make\nship 1/1/2 paint', '発注 1/2/4\n製作 3/5/10 発注\n塗装 2/2/3 製作\n出荷 1/1/2 塗装') }]
      ], (v) => { inT.value = v.t; p.graphPos = new Map(); run(); }), rT, rD, el('div', { class: 'it-lbl', text: T('t.working-days.d53925', 'Working days', '稼働日') }), dayRow, rH, msg, out, hint));
      p.run = run;
      p.setState = (st) => { if (st.text !== undefined) inT.value = st.text; if (st.start !== undefined) inD.value = st.start; if (st.hol !== undefined) inH.value = st.hol; if (st.days) { days = new Set(st.days); for (const b of dayRow.children) b.setAttribute('aria-pressed', String(days.has([1, 2, 3, 4, 5, 6, 0][Array.from(dayRow.children).indexOf(b)]))); } p.graphPos = new Map(); run(); };
    });
    if (arg && arg.state && p.setState) p.setState(arg.state); else p.run();
    return p;
  };
  function pertView(p, tasks, R, out, o) {
    const n = tasks.length, f = (x) => num(String(Math.round(x * 100) / 100));
    const whole = tasks.every((t) => Number.isInteger(t.dur));
    const wd = o.start ? workDays(o.start, o.days, o.hol) : null;
    const lang = A.LANG || 'en';
    let fmt = null;
    try { fmt = new Intl.DateTimeFormat(lang, { month: '2-digit', day: '2-digit', weekday: 'short', timeZone: 'UTC' }); } catch (e) { fmt = null; }
    const dt = (d) => (d ? (fmt ? fmt.format(d) : d.toISOString().slice(0, 10)) : '—');
    const isoD = (d) => (d ? d.toISOString().slice(0, 10) : '');
    // (PE-3: a milestone, 0 days, is on the day on which what it waits for ends: it was on the working day after it, the last one after the end of the project)
    const sDay = (i) => (!wd ? null : tasks[i].dur > 0 ? wd(Math.floor(R.ES[i])) : fDay(i)), fDay = (i) => (wd ? wd(Math.max(tasks[i].dur > 0 ? Math.floor(R.ES[i]) : 0, Math.ceil(R.EF[i]) - 1)) : null);
    const endD = wd && R.end > 0 ? wd(Math.ceil(R.end) - 1) : wd ? wd(0) : null;
    const three = tasks.some((t) => t.three);
    // ((29) every critical path in the answer, each with its σ when the days are three-point estimates)
    const sigOf = (pa) => Math.sqrt(pa.reduce((s, i) => s + (tasks[i].three ? Math.pow((tasks[i].three[2] - tasks[i].three[0]) / 6, 2) : 0), 0));
    const pathName = (pa) => pa.map((i) => tasks[i].name).join(' → ');
    const pathT = R.paths.map((pa) => pathName(pa) + (three && R.paths.length > 1 ? ' (σ ' + f(sigOf(pa)) + ')' : '')).join('; ') + (R.cut ? '; …' : '');
    const sigma = three ? Math.max(0, ...R.paths.map(sigOf)) : 0;
    const summary = TF('t.working-days.f66d90', '{0} working days', '{0} 稼働日', f(R.end)) + (wd ? ' · ' + TF('t.to.2e6026', '{0} to {1}', '{0}〜{1}', dt(wd(0)), dt(endD)) : '') + ' · ' + (R.paths.length > 1 ? TF('t.critical-paths.9c2de5', 'critical paths ({0}): {1}', 'クリティカルパス（{0} 本）：{1}', R.cut ? R.paths.length + '+' : R.paths.length, pathT) : TF('t.critical-path.c2a4dc', 'critical path: {0}', 'クリティカルパス：{0}', pathT));
    const head = [T('t.task.7bb0dd', 'Task', '作業'), T('t.days.f6bb0f', 'Days', '日数'), 'ES', 'EF', 'LS', 'LF', T('t.total-float.9f75de', 'Total float', '全余裕'), T('t.free-float.22172a', 'Free float', '自由余裕')].concat(wd ? [T('t.start.952f37', 'Start', '開始'), T('t.finish.b74bde', 'Finish', '終了')] : []);
    const rows = tasks.map((t, i) => [t.name, f(t.dur), f(R.ES[i]), f(R.EF[i]), f(R.LS[i]), f(R.LF[i]), f(R.TF[i]), f(R.FF[i])].concat(wd ? [dt(sDay(i)), dt(fDay(i))] : []));
    const csvRows = tasks.map((t, i) => [t.name, String(Math.round(t.dur * 1e6) / 1e6), String(R.ES[i]), String(R.EF[i]), String(R.LS[i]), String(R.LF[i]), String(R.TF[i]), String(R.FF[i])].concat(wd ? [isoD(sDay(i)), isoD(fDay(i))] : []));
    out.append(block(null, el('div', { class: 'it-ans' }, el('span', { class: 'it-ans-v', text: summary })),
      three ? el('div', { class: 'it-note', text: R.paths.length > 1 ? TF('t.three-point-estimates-the.83295a', 'Three-point estimates: the expected days (a + 4m + b) / 6. The standard deviation of each critical path is in the answer; with the largest, σ = {0} days, about 95%: {1} ± {2}', '三点見積り：期待日数 (a + 4m + b) / 6。クリティカルパスごとの標準偏差は答えの行に出します。いちばん大きい σ = {0} 日で、約 95%：{1} ± {2}', f(sigma), f(R.end), f(2 * sigma))
        : TF('t.three-point-estimates-the.75755f', 'Three-point estimates: the expected days (a + 4m + b) / 6; the standard deviation of the critical path σ = {0} days (about 95%: {1} ± {2})', '三点見積り：期待日数 (a + 4m + b) / 6。クリティカルパスの標準偏差 σ = {0} 日（約 95%：{1} ± {2}）', f(sigma), f(R.end), f(2 * sigma)) }) : null,
      !whole && wd ? el('div', { class: 'it-note', text: T('t.the-dates-count-whole.9332d2', 'The dates count whole working days (a part of a day: that day).', '日付は稼働日の単位で数えます（1 日に満たない分もその日）。') }) : null,
      answerBar({ tool: 'pert', input: () => oneLine(tasks.map((t) => t.name + ' ' + f(t.dur) + (t.preN.length ? ' ' + t.preN.join(',') : '')).join('\n')).slice(0, 300), text: () => summary, state: () => ({ text: p.body.querySelector('.it-in').value, start: o.start ? isoD(o.start) : '', days: Array.from(o.days) }), title: 'PERT',
        table: () => ({ head: ['task', 'days', 'ES', 'EF', 'LS', 'LF', 'total float', 'free float'].concat(wd ? ['start', 'finish'] : []), rows: csvRows, title: 'PERT', name: 'pert' }) })));
    // the network: the tasks as vertices in layers, the critical ones red
    const G = { V: tasks.map((t) => t.name), E: [], dir: true, wt: false, notes: [], scale: 1 };
    tasks.forEach((t, i) => t.pre.forEach((q) => G.E.push({ u: q, v: i, w: 1 })));
    const critE = new Set(G.E.map((x, e) => (R.crit[x.u] && R.crit[x.v] && R.ES[x.v] === R.EF[x.u] ? e : -1)).filter((e) => e >= 0));
    if (n <= GR_DIA) {
      const pos = p.graphPos || (p.graphPos = new Map());
      let pic = null;
      const dia = el('div', { class: 'it-dia' });
      const draw = () => { pic = graphDiagram(G, pos, { red: { V: new Set(tasks.map((t, i) => (R.crit[i] ? i : -1)).filter((i) => i >= 0)), E: critE }, label: tasks.map((t, i) => f(R.ES[i]) + '–' + f(R.EF[i])), redraw: draw, onTapV: (v) => lightRow(v, true), cw: diaCW(dia, p) }, pic); if (!pic.parentNode) { dia.append(pic); diaFit(pic, pic._base); diaTurned(dia, pos, () => { pic = null; draw(); }); } };
      draw();
      out.append(block(T('t.network.53ebc5', 'Network', 'ネットワーク'), dia, el('div', { class: 'it-note', text: T('t.red-the-critical-path-no.9b79a9', 'Red: the critical path (no float: a day late there, the whole project a day late). Under the name of each task: its earliest start–finish.', '赤がクリティカルパス（余裕がなく、遅れると全体が遅れる）。作業名の下の数は最早開始–最早終了。') })));
    }
    // the Gantt chart: a bar from ES to EF, the float after it (light)
    // ((REVIEW-2) as wide as the room there is, the names in full, in as many lines as they need; until then a name of more than 10 letters ended
    // with … and the chart was made smaller to fit)
    const gd = el('div', { class: 'it-dia' });
    const gantt = () => {
      const room = Math.max(240, diaCW(gd, p)), FS = 12, wN = (x) => txtW(x, FS) * 1.06, lw = Math.ceil(Math.min(room * 0.36, 170, Math.max(40, ...tasks.map((t) => wN(t.name)))) + 12), names = tasks.map((t) => wrapT(t.name, lw - 10, wN));
      const dayW = Math.max(1.2, Math.min(28, (room - lw - 18) / Math.max(1, R.end))), W = Math.min(lw + Math.ceil(Math.max(R.end, 1) * dayW) + 16, Math.max(room, lw + R.end * 1.2 + 16));
      const tops = []; let Hh = 26; for (const l of names) { tops.push(Hh); Hh += Math.max(22, l.length * 14 + 8); } Hh += 8;
      const g = svg('svg', { class: 'it-svg it-gantt', viewBox: '0 0 ' + W + ' ' + Hh, role: 'img', 'aria-label': T('t.gantt-chart.bc1f13', 'Gantt chart', 'ガントチャート') });
      const step = Math.max(1, Math.ceil(30 / dayW));
      for (let k = 0; k <= Math.ceil(R.end); k += step) {
        g.append(svg('line', { x1: lw + k * dayW, y1: 20, x2: lw + k * dayW, y2: Hh - 4, class: 'it-gt-grid' }));
        const d = wd ? wd(k) : null;
        g.append(svg('text', { x: lw + k * dayW + 2, y: 14, class: 'it-gt-ax' }, wd && d && k < Math.ceil(R.end) ? (d.getUTCMonth() + 1) + '/' + d.getUTCDate() : String(k)));
      }
      tasks.forEach((t, i) => {
        const y = tops[i], h = Math.max(22, names[i].length * 14 + 8), yb = y + (h - 16) / 2;
        names[i].forEach((l, j) => g.append(svg('text', { x: lw - 6, y: y + h / 2 + 4 - (names[i].length - 1) * 7 + j * 14, class: 'it-gt-n', 'text-anchor': 'end' }, l)));
        if (R.TF[i] > 0) g.append(svg('rect', { x: lw + R.EF[i] * dayW, y: yb + 2, width: R.TF[i] * dayW, height: 12, class: 'it-gt-fl' }));
        g.append(svg('rect', { x: lw + R.ES[i] * dayW, y: yb, width: Math.max(2, t.dur * dayW), height: 16, rx: 3, class: 'it-gt-b' + (R.crit[i] ? ' crit' : ''), 'data-i': i }));
      });
      g._zoom = dayW < 6; gd.textContent = ''; gd.append(g); diaFit(g, [0, 0, W, Hh]);
    };
    let ganttW = 0; gd._turned = () => { const w = diaCW(gd, p); if (w !== ganttW) { ganttW = w; gantt(); } };
    ganttW = diaCW(gd, p); gantt();
    const tw = table(head, rows.map((r, i) => ({ cls: R.crit[i] ? 'it-crit' : '', cells: r })), { cls: 'it-ptbl' });
    const lightRow = rowPick(tw, (i) => { lightRow(i); });
    out.append(block(T('t.gantt-chart.bc1f13', 'Gantt chart', 'ガントチャート'), gd, el('div', { class: 'it-note', text: T('t.bar-the-task-from-its.acfd7f', 'Bar: the task from its earliest start; light: its total float. Red: critical.', '棒は最早開始からの作業、薄い部分は全余裕。赤はクリティカル。') + (wd ? ' ' + TF('t.working-days.df8e47', 'Working days: {0}', '稼働日：{0}', [1, 2, 3, 4, 5, 6, 0].filter((k) => o.days.has(k)).map((k) => o.dayNames[k]).join(T('t.x.d3bc9a', ', ', '・'))) + (o.hol.size ? T('t.holidays-left-out.e4d893', '; holidays left out', '。休日を除く') : '') : '') })));
    out.append(block(T('t.times-and-floats.b1bd94', 'Times and floats', '日程と余裕'), tw, el('div', { class: 'it-note', text: T('t.es-ef-the-earliest-start-and.9f1582', 'ES/EF: the earliest start and finish (forward from the start); LS/LF: the latest (backward from the end). Total float = LS − ES; free float: how late a task can be without making the next one late.', 'ES/EF は最早開始・最早終了（始めから前向きに）、LS/LF は最遅開始・最遅終了（終わりから後ろ向きに）。全余裕 = LS − ES、自由余裕は次の作業を遅らせずに遅れてよい日数。') })));
  }
  window.QIT._.pert = { pertParse, pertCalc, workDays, pertDate };
  window.QIT._.graph = { graphParse, grDeg, grComp, grSCC, grCycle, grTopo, grBip, grEuler, grHamilton, grMat, grMatPow, grWalks, grDijkstra, grBellman, grPath, grBFS, grDFS, grWalkKind, grMake, grVs };

  // ================================================================ 9. Pushdown automata and Turing machines
  // The stack and the tape drawn, one step at a time forwards and backwards (⏮ ◀ ▶ ⏭, Play), the step lit on the state diagram. A PDA:
  // lines "q0, a, Z → q0, AZ" (state, input or ε, the top of the stack → state, what is pushed instead: ε pops), accepted by an accepting
  // state or by the empty stack; a nondeterministic one is searched breadth first (with limits). A Turing machine: "q0, 1 → q0, 0, R"
  // (state, read → state, write, L/R/S), the blank _ ; it runs up to a limit of steps.
  const PDA_CFG = 50000, PDA_STACK = 300, PDA_IN = 200, TM_RUN = 100000, TM_REC = 5000, TM_TAPE = 4000, MC_MAXQ = 100, MC_MAXT = 500;
  const MC_EPS = (a) => a === '' || EPS.indexOf(a) >= 0;
  function mcHead(lines) {
    // start: q0, accept: q2 q3, reject: qr, stack: Z, blank: _
    const o = { rules: [] };
    for (const l of lines) {
      // ((2.0.0, the review of 12-07 16:02, 22) the colon may be left out, as in the finite automata: "start q0", "accept q2" (not a rule line)
      const m = !/→|->|⊢/.test(l) && /^(start|初期|開始|accept|final|受理|reject|拒否|stack|スタック|blank|空白)\s*(?:[:：=]\s*|\s+)(.*)$/i.exec(l);
      if (!m) { o.rules.push(l); continue; }
      const k = { 初期: 'start', 開始: 'start', final: 'accept', 受理: 'accept', 拒否: 'reject', スタック: 'stack', 空白: 'blank' }[m[1]] || m[1].toLowerCase();
      o[k] = m[2].split(/[\s,;、{}]+/).filter(Boolean);
    }
    return o;
  }
  // a rule "p, a, X → q, γ" (or δ(p, a, X) = (q, γ)): the parts split at the commas (a symbol may be a parenthesis), [whole, …parts]
  function mcRule(piece, nl, nr) {
    const mm = /^(.*?)\s*(?:→|->|⊢|=)\s*(.*)$/.exec(piece);
    if (!mm) return null;
    let L = mm[1].trim().replace(/^δ\s*/, ''), R = mm[2].trim();
    if (/^\(.*\)$/.test(L) && L.split(',').length === nl) L = L.slice(1, -1);
    if (/^\(.*\)$/.test(R) && R.split(',').length === nr) R = R.slice(1, -1);
    const lp = L.split(',').map((x) => x.trim()), rp = R.split(',').map((x) => x.trim());
    if (lp.length !== nl || rp.length !== nr || !lp[0] || !rp[0]) return null;
    return [piece].concat(lp, rp);
  }
  const mcState = (q) => { q = String(q).trim(); if (!/^[\p{L}\p{N}_'’]+$/u.test(q) || Array.from(q).length > 20) throw SetErr('t.not-a-state.d05570', 'Not a state: {0}', '状態として読めません：{0}', clipT(q, 16)); return q; };
  const mcSym = (a) => { a = String(a).trim(); if (Array.from(a).length !== 1 || /[\s,;]/.test(a)) throw SetErr('t.a-symbol-is-one-character.6924b7', 'A symbol is one character: {0}', '記号は 1 文字です：{0}', clipT(a, 12)); return a; };
  function pdaParse(text) {
    const lines = String(text).split('\n').map((l) => l.replace(/(^|\s)#.*$/, '').trim()).filter(Boolean);
    const h = mcHead(lines), K = [], R = [];
    const st = (q) => { q = mcState(q); if (K.indexOf(q) < 0) { if (K.length >= MC_MAXQ) throw SetErr('t.up-to-states.bb5ce6', 'Up to {0} states', '状態は {0} 個までです', MC_MAXQ); K.push(q); } return q; };
    for (const l of h.rules) {
      for (const piece of l.split(/\s*;\s*/).filter(Boolean)) {
        const m = mcRule(piece, 3, 2);
        if (!m) throw SetErr('t.write-a-rule-as-q0-a-z-q1-az.b4d893', 'Write a rule as q0, a, Z → q1, AZ', '規則は q0, a, Z → q1, AZ の形で書いてください');
        if (R.length >= MC_MAXT) throw SetErr('t.up-to-rules.87f7bc', 'Up to {0} rules', '規則は {0} 個までです', MC_MAXT);
        const a = MC_EPS(m[2]) ? '' : mcSym(m[2]), push = MC_EPS(m[5]) ? '' : Array.from(m[5].replace(/\s+/g, ''));
        for (const c of push) mcSym(c);
        R.push({ p: st(m[1]), a, x: mcSym(m[3]), q: st(m[4]), push: Array.isArray(push) ? push.join('') : '' });
      }
    }
    if (!R.length) throw SetErr('t.write-the-rules-of-the.8fcb31', 'Write the rules of the automaton', 'オートマトンの規則を書いてください');
    const q0 = h.start ? st(h.start[0]) : R[0].p, F = new Set((h.accept || []).map(st)), Z = h.stack ? mcSym(h.stack[0]) : 'Z';
    const S = Array.from(new Set(R.map((r) => r.a).filter(Boolean))).sort();
    // deterministic: one rule for each (q, a, X), and no input rule beside an ε rule for (q, X)
    const key = (r) => r.p + '\u0001' + r.a + '\u0001' + r.x, seen = new Map();
    let det = true;
    for (const r of R) { seen.set(key(r), (seen.get(key(r)) || 0) + 1); if (seen.get(key(r)) > 1) det = false; }
    for (const r of R) if (r.a === '' && R.some((t) => t.p === r.p && t.x === r.x && t.a !== '')) det = false;
    return { K, R, q0, F, Z, S, det };
  }
  // breadth first over (state, position, stack): an accepting run (the configurations and the rules), or the longest one tried
  function pdaRun(P, w, byEmpty) {
    const W = Array.from(w), n = W.length;
    if (n > PDA_IN) throw SetErr('t.up-to-input-symbols.d095c9', 'Up to {0} input symbols', '入力は {0} 文字までです', PDA_IN);
    for (const c of W) if (P.S.indexOf(c) < 0 && !P.R.some((r) => r.a === c)) return { ok: false, why: TF('t.is-not-an-input-symbol.d80adb', '{0} is not an input symbol', '{0} は入力記号ではありません', c), path: [{ q: P.q0, i: 0, st: P.Z, r: -1 }] };
    const start = { q: P.q0, i: 0, st: P.Z, r: -1, par: null }, seen = new Set([P.q0 + '|0|' + P.Z]), qu = [start];
    let best = start, n0 = 0, cut = false;
    const acc = (c) => c.i === n && (byEmpty ? c.st === '' : P.F.has(c.q));
    while (qu.length) {
      const c = qu.shift();
      if (acc(c)) { best = c; break; }
      if (c.i > best.i || (c.i === best.i && !best.par)) best = c;
      if (++n0 > PDA_CFG) { cut = true; break; }
      if (!c.st.length) continue;
      const top = c.st[0];
      P.R.forEach((r, k) => {
        if (r.p !== c.q || r.x !== top) return;
        if (r.a !== '' && W[c.i] !== r.a) return;
        const st = r.push + c.st.slice(1);
        if (st.length > PDA_STACK) { cut = true; return; }
        const nc = { q: r.q, i: c.i + (r.a === '' ? 0 : 1), st, r: k, par: c }, key = nc.q + '|' + nc.i + '|' + st;
        if (seen.has(key)) return;
        seen.add(key); qu.push(nc);
      });
    }
    const path = []; for (let c = best; c; c = c.par) path.push(c); path.reverse();
    const ok = acc(best);
    return { ok, path, cut, tried: n0, why: ok ? '' : cut ? TF('t.not-found-within-the-limit.7a2bc9', 'Not found within the limit ({0} configurations)', '上限（{0} 個の状況）までに見つかりません', PDA_CFG) : best.i < n ? TF('t.stuck-at-after-symbols.7c5b15', 'Stuck at {0} after {1} symbols', '{1} 文字読んだところ（{0}）で進めません', best.q, best.i) : byEmpty ? T('t.all-read-but-the-stack-is.6817e1', 'All read, but the stack is not empty', '全部読んだが、スタックが空でない') : TF('t.all-read-but-no-accepting.25473b', 'All read, but no accepting state reached ({0})', '全部読んだが、受理状態に行けない（{0}）', best.q) };
  }
  function tmParse(text) {
    const lines = String(text).split('\n').map((l) => l.replace(/(^|\s)#.*$/, '').trim()).filter(Boolean);
    const h = mcHead(lines), K = [], R = new Map(), list = [];
    const blank = h.blank ? mcSym(h.blank[0]) : '_';
    const st = (q) => { q = mcState(q); if (K.indexOf(q) < 0) { if (K.length >= MC_MAXQ) throw SetErr('t.up-to-states.bb5ce6', 'Up to {0} states', '状態は {0} 個までです', MC_MAXQ); K.push(q); } return q; };
    const sy = (a) => (a === '□' || a === '␣' ? blank : mcSym(a));
    for (const l of h.rules) for (const piece of l.split(/\s*;\s*/).filter(Boolean)) {
      const m = mcRule(piece, 2, 3);
      if (!m || !/^(?:[LRSN←→]|left|right|stay)$/i.test(m[5])) throw SetErr('t.write-a-rule-as-q0-1-q1-0-r.f1c136', 'Write a rule as q0, 1 → q1, 0, R', '規則は q0, 1 → q1, 0, R の形で書いてください');
      if (list.length >= MC_MAXT) throw SetErr('t.up-to-rules.87f7bc', 'Up to {0} rules', '規則は {0} 個までです', MC_MAXT);
      const p = st(m[1]), a = sy(m[2]), k = p + '\u0001' + a;
      if (R.has(k)) throw SetErr('t.two-rules-for-reading-a.839399', 'Two rules for {0} reading {1} (a Turing machine here has one)', '{0} で {1} を読む規則が 2 つあります（ここでのチューリング機械は 1 つ）', p, a);
      const mv = { l: 'L', left: 'L', '←': 'L', r: 'R', right: 'R', '→': 'R', s: 'S', n: 'S', stay: 'S' }[m[5].toLowerCase()] || m[5].toUpperCase();
      const r = { p, a, q: st(m[3]), b: sy(m[4]), mv };
      R.set(k, r); list.push(r);
    }
    if (!list.length) throw SetErr('t.write-the-rules-of-the.d2112c', 'Write the rules of the machine', '機械の規則を書いてください');
    const q0 = h.start ? st(h.start[0]) : list[0].p;
    return { K, R, list, q0, blank, F: new Set((h.accept || []).map(st)), X: new Set((h.reject || []).map(st)) };
  }
  // the run: the snapshots of the first TM_REC steps ({ q, head, tape (string from lo), lo, rule }), the end
  function tmRun(M, w, limit) {
    const tape = new Map(), W = Array.from(w);
    W.forEach((c, i) => { if (c !== M.blank) tape.set(i, c); });
    let q = M.q0, head = 0, steps = 0, lo = 0, hi = Math.max(0, W.length - 1);
    const snap = (rule) => { let t = ''; for (let i = lo; i <= hi; i++) t += tape.get(i) || M.blank; return { q, head, lo, t, rule }; };
    const rec = [snap(null)];
    let end = 'limit';
    while (steps < limit) {
      if (M.F.has(q)) { end = 'accept'; break; }
      if (M.X.has(q)) { end = 'reject'; break; }
      const r = M.R.get(q + '\u0001' + (tape.get(head) || M.blank));
      if (!r) { end = 'halt'; break; }
      if (r.b === M.blank) tape.delete(head); else tape.set(head, r.b);
      q = r.q; head += r.mv === 'L' ? -1 : r.mv === 'R' ? 1 : 0; steps++;
      lo = Math.min(lo, head); hi = Math.max(hi, head);
      if (hi - lo > TM_TAPE) { end = 'tape'; break; }
      if (rec.length <= TM_REC) rec.push(snap(r));
    }
    if (end === 'limit' && (M.F.has(q) || M.X.has(q) || !M.R.get(q + '\u0001' + (tape.get(head) || M.blank)))) end = M.F.has(q) ? 'accept' : M.X.has(q) ? 'reject' : 'halt';
    let t = ''; for (let i = lo; i <= hi; i++) t += tape.get(i) || M.blank;
    const bl = M.blank.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return { rec, steps, end, q, head, lo, tape: t, out: t.replace(new RegExp('^(?:' + bl + ')+|(?:' + bl + ')+$', 'g'), '') };
  }
  // the cells of a tape around the head (a window), the head marked
  function tapeCells(t, lo, head, blank, from, to) {
    const row = el('div', { class: 'it-tape it-tm-tape', role: 'img', 'aria-label': T('t.tape.c51c55', 'Tape', 'テープ') });
    for (let i = from; i <= to; i++) { const c = i - lo >= 0 && i - lo < t.length ? t[i - lo] : blank; row.append(el('span', { class: 'it-cell' + (i === head ? ' head' : '') + (c === blank ? ' end' : ''), text: c === blank ? '□' : c })); }
    return row;
  }
  const PDA_EX = () => ({
    anbn: 'start: q0\naccept: q0, q3\nq0, a, Z → q1, AZ\nq1, a, A → q1, AA\nq1, b, A → q2, ε\nq2, b, A → q2, ε\nq2, ε, Z → q3, Z',
    paren: 'start: q0\naccept: q0\nq0, (, Z → q1, (Z\nq1, (, ( → q1, ((\nq1, ), ( → q1, ε\nq1, ε, Z → q0, Z',
    pal: 'start: p\naccept: f\np, a, Z → p, aZ\np, a, a → p, aa\np, a, b → p, ab\np, b, Z → p, bZ\np, b, a → p, ba\np, b, b → p, bb\np, ε, Z → q, Z\np, ε, a → q, a\np, ε, b → q, b\nq, a, a → q, ε\nq, b, b → q, ε\nq, ε, Z → f, Z'
  });
  const TM_EX = () => ({
    inc: 'start: right\naccept: done\nright, 0 → right, 0, R\nright, 1 → right, 1, R\nright, _ → carry, _, L\ncarry, 1 → carry, 0, L\ncarry, 0 → done, 1, S\ncarry, _ → done, 1, S',
    add: 'start: a\naccept: done\na, 1 → a, 1, R\na, + → b, 1, R\nb, 1 → b, 1, R\nb, _ → c, _, L\nc, 1 → done, _, S',
    pal: 'start: q0\naccept: yes\nreject: no\nq0, a → ra, _, R\nq0, b → rb, _, R\nq0, _ → yes, _, S\nra, a → ra, a, R\nra, b → ra, b, R\nra, _ → ca, _, L\nrb, a → rb, a, R\nrb, b → rb, b, R\nrb, _ → cb, _, L\nca, a → back, _, L\nca, _ → yes, _, S\nca, b → no, b, S\ncb, b → back, _, L\ncb, _ → yes, _, S\ncb, a → no, a, S\nback, a → back, a, L\nback, b → back, b, L\nback, _ → q0, _, R'
  });
  // the steps shared by both: a picture (diagram), the controls, what one step shows
  function mcSteps(box, n, show) {
    let at = 0;
    const go = (k) => { at = Math.max(0, Math.min(n - 1, k)); show(at); };
    const c = tapeControls(box, go, () => at, () => n - 1);
    return { row: c.row, go, stop: c.stop };
  }
  tools.pda = function (arg) {
    const p = toolPanel('pda', T('t.pushdown-automata-pda.816568', 'Pushdown automata (PDA)', 'プッシュダウン・オートマトン（PDA）'), (p) => {
      const sv = kept('pda') || {};
      const [rT, inT] = field(T('t.rules-q0-a-z-q1-az-nothing.65b21a', 'Rules (q0, a, Z → q1, AZ; ε: nothing read or pushed)', '規則（q0, a, Z → q1, AZ。ε は読まない・積まない）'), sv.text !== undefined ? sv.text : PDA_EX().anbn, { multi: true, rows: 6, keys: 'pda' });
      const [rW, inW] = field(T('t.input-string.219441', 'Input string', '入力の文字列'), sv.w !== undefined ? sv.w : 'aaabbb', { ph: 'aabb', keys: 'word' });
      let byEmpty = !!sv.empty;
      const modeRow = el('div', { class: 'it-signs', role: 'group', 'aria-label': T('t.accepted-by.3b493e', 'Accepted by', '受理の決め方') });
      const modes = () => { modeRow.textContent = ''; for (const [v, label] of [[false, T('t.by-an-accepting-state.d42a49', 'Accepting state', '受理状態で')], [true, T('t.by-the-empty-stack.0ba644', 'Empty stack', 'スタックが空で')]]) modeRow.append(A.tapButton({ class: 'chip it-mode' + (byEmpty === v ? ' on' : ''), type: 'button', text: label, 'aria-pressed': String(byEmpty === v) }, () => { byEmpty = v; modes(); run(); })); };
      modes();
      const msg = msgEl(), out = outBox();
      const hint = el('div', { class: 'form-hint', text: TF('t.lines-start-q0-accept-q2-and.91feaa', 'Lines “start: q0”, “accept: q2” and “stack: Z” (the first symbol of the stack, Z if not written). Symbols are one character; what is pushed is written top first (AZ: A on top of Z). Up to {0} states, {1} rules, {2} input symbols; a nondeterministic automaton is searched breadth first up to {3} configurations.', '「start: q0」「accept: q2」「stack: Z」（スタックの最初の記号。書かなければ Z）の行も書けます。記号は 1 文字、積む列は上から書きます（AZ は Z の上に A）。状態 {0} 個・規則 {1} 個・入力 {2} 文字まで。非決定性のものは状況 {3} 個まで幅優先で探します。', MC_MAXQ, MC_MAXT, PDA_IN, PDA_CFG) });
      const run = A.answersOf([out], () => {
        keep('pda', { text: inT.value, w: inW.value, empty: byEmpty });
        msg.textContent = ''; out.textContent = '';
        let P, R;
        try { P = pdaParse(inT.value); R = pdaRun(P, inW.value.replace(/\s+/g, ''), byEmpty); } catch (e) { msg.textContent = errText(e); return; }
        pdaView(p, P, R, out, { w: inW.value.replace(/\s+/g, ''), byEmpty, state: () => ({ text: inT.value, w: inW.value, empty: byEmpty }) });
      }, 250);
      inT.addEventListener('input', run); inW.addEventListener('input', run);
      p.body.append(el('div', { class: 'it-tool' }, exampleRow([
        ['aⁿbⁿ', { t: PDA_EX().anbn, w: 'aaabbb' }], [T('t.balanced.48320f', 'Balanced ( )', '対応する ( )'), { t: PDA_EX().paren, w: '(()(()))' }], [T('t.even-palindromes.b3f531', 'Even palindromes (nondeterministic)', '偶数の回文（非決定性）'), { t: PDA_EX().pal, w: 'abbaabba' }]
      ], (v) => { inT.value = v.t; inW.value = v.w; p.autoPos = new Map(); run(); }), rT, rW, modeRow, msg, out, hint));
      p.run = run;
      p.setState = (st) => { if (st.text !== undefined) inT.value = st.text; if (st.w !== undefined) inW.value = st.w; if (st.empty !== undefined) { byEmpty = !!st.empty; modes(); } p.autoPos = new Map(); run(); };
    });
    if (arg && arg.state && p.setState) p.setState(arg.state); else p.run();
    return p;
  };
  function pdaView(p, P, R, out, o) {
    const W = Array.from(o.w), rl = (r) => (r.a || 'ε') + ',' + r.x + '/' + (r.push || 'ε');
    const ans = R.ok ? TF('t.accepted-steps.91a11c', 'Accepted ({0} steps)', '受理（{0} 手）', R.path.length - 1) : T('t.not-accepted.7ccceb', 'Not accepted', '受理しない') + ': ' + R.why;
    out.append(block(null, el('div', { class: 'it-ans' }, el('span', { class: 'it-ans-v', text: (o.w || 'ε') + ': ' + ans })),
      el('div', { class: 'it-note it-kind', text: P.det ? T('t.deterministic-dpda-at-most.517f8f', 'Deterministic (DPDA): at most one move at each step', '決定性（DPDA）：各時点で動き方は 1 つ以下') : T('t.nondeterministic-several.175167', 'Nondeterministic: several moves are tried (breadth first); the run shown is one that accepts', '非決定性：複数の動き方を試します（幅優先）。表示するのは受理する道筋の 1 つです') }),
      answerBar({ tool: 'pda', input: () => o.w || 'ε', text: () => (o.w || 'ε') + ': ' + ans, state: o.state, title: 'PDA',
        table: () => ({ head: ['step', 'state', 'rest of input', 'stack (top first)', 'rule'], rows: R.path.map((c, i) => [String(i), c.q, W.slice(c.i).join('') || 'ε', c.st || 'ε', c.r >= 0 ? P.R[c.r].p + ', ' + (P.R[c.r].a || 'ε') + ', ' + P.R[c.r].x + ' → ' + P.R[c.r].q + ', ' + (P.R[c.r].push || 'ε') : '']), title: 'PDA', name: 'pda' }) })));
    // the diagram: the rules as arrows "a,Z/AZ"
    const d = new Map(P.K.map((q) => [q, new Map()]));
    for (const r of P.R) { const m = d.get(r.p), l = m.get(rl(r)) || []; if (l.indexOf(r.q) < 0) l.push(r.q); m.set(rl(r), l); }
    const A0 = { K: P.K, S: [], d, q0: P.q0, F: P.F };
    const pos = p.autoPos || (p.autoPos = new Map());
    let pic = null, on = new Set([P.q0]), lit = new Set();
    const dia = el('div', { class: 'it-dia' });
    const draw = () => { if (P.K.length > DIA_MAXQ) return; pic = autoDiagram(A0, pos, on, draw, pic, { lit, join: ' ; ' }); if (!pic.parentNode) dia.append(pic); };
    draw();
    const view = el('div', { class: 'it-pdaview' }), stepInfo = el('div', { class: 'it-note it-v-info', 'aria-live': 'polite' });
    const tw = table([TC('trace', 't.step.dc416e', 'Step', '手'), T('t.state.a72502', 'State', '状態'), T('t.rest-of-the-input.6730b1', 'Rest of the input', '残りの入力'), T('t.stack-top-first.9ca50d', 'Stack (top first)', 'スタック（上から）'), T('t.rule.78e179', 'Rule', '規則')], R.path.slice(0, 500).map((c, i) => [String(i), c.q, W.slice(c.i).join('') || 'ε', c.st || 'ε', c.r >= 0 ? rl(P.R[c.r]) + ' → ' + P.R[c.r].q : '']), { cls: 'it-trace' });
    const show = (k) => {
      const c = R.path[k];
      on = new Set([c.q]); lit = new Set(c.r >= 0 ? [EDGE_KEY(P.R[c.r].p, P.R[c.r].q)] : []); draw();
      view.textContent = '';
      const tape = el('div', { class: 'it-tape' }, el('span', { class: 'it-tape-l', text: T('t.input.b568d4', 'Input', '入力') }), ...W.map((ch, i) => el('span', { class: 'it-cell' + (i < c.i ? ' read' : '') + (i === c.i ? ' head' : ''), text: ch })), el('span', { class: 'it-cell end' + (c.i === W.length ? ' head' : ''), text: '⊣' }));
      const stack = el('div', { class: 'it-stack', role: 'img', 'aria-label': T('t.stack.83e5a0', 'Stack', 'スタック') + ': ' + (c.st || 'ε') }, el('div', { class: 'it-stack-l', text: T('t.stack.83e5a0', 'Stack', 'スタック') }), ...(c.st ? Array.from(c.st).slice(0, 40).map((x, i) => el('span', { class: 'it-cell' + (i === 0 ? ' head' : ''), text: x })) : [el('span', { class: 'it-cell end', text: T('t.empty.ad8710', 'empty', '空') })]), c.st.length > 40 ? el('span', { class: 'it-note', text: '… ' + c.st.length }) : null);
      view.append(tape, stack);
      stepInfo.textContent = TF('t.step-of.93780b', 'Step {0} of {1}', '{1} 手中 {0} 手目', k, R.path.length - 1) + ': ' + c.q + (c.r >= 0 ? ' — ' + T('t.rule.0f4001', 'rule', '規則') + ' ' + P.R[c.r].p + ', ' + (P.R[c.r].a || 'ε') + ', ' + P.R[c.r].x + ' → ' + P.R[c.r].q + ', ' + (P.R[c.r].push || 'ε') : '');
      tw.querySelectorAll('tbody tr').forEach((tr, j) => tr.classList.toggle('on', j === k));
    };
    const ctl = mcSteps(out, R.path.length, show);
    out.append(block(T('t.step-by-step.c16dfd', 'Step by step', '1 手ずつ'), ctl.row, stepInfo, view, dia, el('div', { class: 'it-note', text: T('t.on-each-arrow-input-top-of.512ef2', 'On each arrow: input, top of the stack / what is pushed (ε: nothing). ◎: an accepting state.', '矢印には「入力, スタックの上 / 積むもの」（ε はなし）。◎ は受理状態。') })), fold(T('t.the-configurations.8871be', 'The configurations', '状況の列'), false, tw));
    rowPick(tw, (k) => { ctl.stop(); ctl.go(k); });
    show(0);
    // the strings accepted, up to length 8
    if (P.S.length && P.S.length <= 6) {
      const acc = [];
      let total = 0;
      for (let L = 0; L <= 8 && acc.length < 60 && total < 3000; L++) {
        const idx = Array(L).fill(0);
        for (;;) { const w = idx.map((i) => P.S[i]).join(''); total++; try { if (pdaRun(P, w, o.byEmpty).ok) acc.push(w || 'ε'); } catch (e) { } let j = L - 1; while (j >= 0 && ++idx[j] === P.S.length) { idx[j] = 0; j--; } if (j < 0 || acc.length >= 60 || total >= 3000) break; }
      }
      out.append(fold(T('t.strings-accepted-up-to.f6a514', 'Strings accepted, up to length 8', '受理する文字列（長さ 8 まで）'), false, el('div', { class: 'it-words', text: acc.join(', ') || T('t.none.71f8e7', 'none', 'なし') })));
    }
  }
  tools.turing = function (arg) {
    const p = toolPanel('turing', T('t.turing-machines.dfd94c', 'Turing machines', 'チューリング機械'), (p) => {
      const sv = kept('turing') || {};
      const [rT, inT] = field(T('t.rules-q0-1-q1-0-r-the-blank.b16721', 'Rules (q0, 1 → q1, 0, R; _ the blank)', '規則（q0, 1 → q1, 0, R。_ は空白）'), sv.text !== undefined ? sv.text : TM_EX().inc, { multi: true, rows: 6, keys: 'turing' });
      const [rW, inW] = field(T('t.tape-at-the-start.e1f6db', 'Tape at the start', '最初のテープ'), sv.w !== undefined ? sv.w : '1011', { ph: '1011', keys: 'word' });
      const [rL, inL] = field(T('t.steps-at-most.c476f1', 'Steps at most', '最大の手数'), sv.lim || '10000', { mode: 'numeric', ph: '10000', keys: 'count' });
      const msg = msgEl(), out = outBox();
      const hint = el('div', { class: 'form-hint', text: TF('t.lines-start-q0-accept-q.2644d9', 'Lines “start: q0”, “accept: q”, “reject: q” and “blank: _”. A move: L, R or S (stay). The machine stops in an accepting or rejecting state, or when no rule fits. The head starts on the first symbol. Up to {0} steps ({1} kept for stepping back), a tape of {2} cells.', '「start: q0」「accept: q」「reject: q」「blank: _」の行も書けます。動きは L・R・S（とどまる）。受理・拒否の状態に入るか、合う規則がないと止まります。ヘッドは最初の記号から。{0} 手まで（戻れるのは {1} 手まで）、テープは {2} マスまで。', TM_RUN, TM_REC, TM_TAPE) });
      const run = A.answersOf([out], () => {
        keep('turing', { text: inT.value, w: inW.value, lim: inL.value });
        msg.textContent = ''; out.textContent = '';
        let M, R;
        try {
          const lim = Number(inL.value || 10000);
          if (!Number.isInteger(lim) || lim < 1 || lim > TM_RUN) throw SetErr('t.steps-from-1-to.0ec495', 'Steps from 1 to {0}', '手数は 1〜{0} です', TM_RUN);
          M = tmParse(inT.value);
          const w = inW.value.replace(/\s+/g, '');
          if (Array.from(w).length > 500) throw SetErr('t.up-to-symbols-at-the-start.64a584', 'Up to {0} symbols at the start', '最初のテープは {0} 文字までです', 500);
          R = tmRun(M, w, lim);
        } catch (e) { msg.textContent = errText(e); return; }
        tmView(p, M, R, out, { w: inW.value.replace(/\s+/g, ''), state: () => ({ text: inT.value, w: inW.value, lim: inL.value }) });
      }, 250);
      for (const x of [inT, inW, inL]) x.addEventListener('input', run);
      p.body.append(el('div', { class: 'it-tool' }, exampleRow([
        [T('t.binary-1.53abc7', 'Binary +1', '2 進数に 1 を足す'), { t: TM_EX().inc, w: '1011' }], [T('t.unary-addition.967e22', 'Unary addition', '1 進法の足し算'), { t: TM_EX().add, w: '111+11' }], [T('t.palindromes-of-a-b.cfc450', 'Palindromes of a, b', 'a・b の回文'), { t: TM_EX().pal, w: 'abba' }]
      ], (v) => { inT.value = v.t; inW.value = v.w; p.autoPos = new Map(); run(); }), rT, rW, rL, msg, out, hint));
      p.run = run;
      p.setState = (st) => { if (st.text !== undefined) inT.value = st.text; if (st.w !== undefined) inW.value = st.w; if (st.lim !== undefined) inL.value = st.lim; p.autoPos = new Map(); run(); };
    });
    if (arg && arg.state && p.setState) p.setState(arg.state); else p.run();
    return p;
  };
  function tmView(p, M, R, out, o) {
    const endT = { accept: T('t.accepted.61a057', 'Accepted', '受理'), reject: T('t.rejected.27eeb7', 'Rejected', '拒否'), halt: TF('t.stopped-in-no-rule-fits.68950d', 'Stopped in {0} (no rule fits)', '{0} で停止（合う規則がない）', R.q), limit: TF('t.did-not-stop-within-steps-it.431a87', 'Did not stop within {0} steps (it may never stop)', '{0} 手以内に止まりません（止まらない機械かもしれません）', R.steps), tape: TF('t.the-tape-grew-past-cells.e6d8a3', 'The tape grew past {0} cells', 'テープが {0} マスを超えました', TM_TAPE) }[R.end];
    const outT = R.out || '□';
    const ans = endT + ' · ' + TF('t.steps.b491ad', '{0} steps', '{0} 手', R.steps) + ' · ' + T('t.tape.e9b6c7', 'tape', 'テープ') + ': ' + outT;
    const rec = R.rec;
    out.append(block(null, el('div', { class: 'it-ans' }, el('span', { class: 'it-ans-v', text: ans })),
      rec.length - 1 < R.steps ? el('div', { class: 'it-note', text: TF('t.the-first-steps-can-be.ea802d', 'The first {0} steps can be stepped through; the answer is after all {1}.', '最初の {0} 手まで 1 手ずつ見られます。答えは {1} 手すべてのあとです。', rec.length - 1, R.steps) }) : null,
      answerBar({ tool: 'turing', input: () => o.w || '□', text: () => (o.w || '□') + ': ' + ans, answer: () => ans, state: o.state, title: T('t.turing-machine.8aed95', 'Turing machine', 'チューリング機械'),
        table: () => ({ head: ['step', 'state', 'head', 'tape'], rows: rec.map((c, i) => [String(i), c.q, String(c.head), c.t]), title: T('t.turing-machine.8aed95', 'Turing machine', 'チューリング機械'), name: 'turing' }) })));
    const d = new Map(M.K.map((q) => [q, new Map()]));
    const rl = (r) => (r.a === M.blank ? '□' : r.a) + '/' + (r.b === M.blank ? '□' : r.b) + ',' + r.mv;
    for (const r of M.list) { const m = d.get(r.p), l = m.get(rl(r)) || []; if (l.indexOf(r.q) < 0) l.push(r.q); m.set(rl(r), l); }
    const A0 = { K: M.K, S: [], d, q0: M.q0, F: M.F };
    const pos = p.autoPos || (p.autoPos = new Map());
    let pic = null, on = new Set([M.q0]), lit = new Set();
    const dia = el('div', { class: 'it-dia' });
    const draw = () => { if (M.K.length > DIA_MAXQ) return; pic = autoDiagram(A0, pos, on, draw, pic, { lit, join: ' ; ' }); if (!pic.parentNode) dia.append(pic); };
    draw();
    const view = el('div', { class: 'it-tmview' }), stepInfo = el('div', { class: 'it-note it-v-info', 'aria-live': 'polite' });
    const show = (k) => {
      const c = rec[k];
      on = new Set([c.q]); lit = new Set(c.rule ? [EDGE_KEY(c.rule.p, c.rule.q)] : []); draw();
      view.textContent = '';
      // a window of the tape around the head (wider when the tape is short)
      const from = Math.min(c.head - 5, c.lo), to = Math.max(c.head + 5, c.lo + c.t.length - 1);
      const a = Math.max(from, c.head - 9), b = Math.min(to, a + 18);
      view.append(el('div', { class: 'it-tm-state', text: T('t.state.a72502', 'State', '状態') + ': ' + c.q + (M.F.has(c.q) ? ' ◎' : M.X.has(c.q) ? ' ✗' : '') }), tapeCells(c.t, c.lo, c.head, M.blank, a, b));
      stepInfo.textContent = TF('t.step-of.93780b', 'Step {0} of {1}', '{1} 手中 {0} 手目', k, rec.length - 1) + (c.rule ? ': ' + c.rule.p + ', ' + (c.rule.a === M.blank ? '□' : c.rule.a) + ' → ' + c.rule.q + ', ' + (c.rule.b === M.blank ? '□' : c.rule.b) + ', ' + c.rule.mv : '');
    };
    const ctl = mcSteps(out, rec.length, show);
    out.append(block(T('t.step-by-step.c16dfd', 'Step by step', '1 手ずつ'), ctl.row, stepInfo, view, dia, el('div', { class: 'it-note', text: T('t.on-each-arrow-read-written.df34af', 'On each arrow: read / written, move (□: the blank). ◎: an accepting state.', '矢印には「読む / 書く, 動き」（□ は空白）。◎ は受理状態。') })));
    const tw = table([TC('trace', 't.step.dc416e', 'Step', '手'), T('t.state.a72502', 'State', '状態'), T('t.head.e5ffd1', 'Head', 'ヘッド'), T('t.tape.c51c55', 'Tape', 'テープ')], rec.slice(0, 300).map((c, i) => [String(i), c.q, String(c.head), c.t.replace(new RegExp(M.blank.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), '□')]), { cls: 'it-trace' });
    out.append(fold(T('t.the-steps.7452cf', 'The steps', '手の列'), false, tw));
    rowPick(tw, (k) => { ctl.stop(); ctl.go(k); });
    show(0);
  }
  window.QIT._.mc = { pdaParse, pdaRun, tmParse, tmRun };
  // ================================================================ 10. A ruler and a protractor on the screen
  // The size of a pixel of the screen is not known to the page: it is set once with a coin or a card laid on the screen (its circle or
  // outline made as large as the real thing), or a length measured with a real ruler, and kept (qalc.it.ruler). Then two points measure a
  // length (the total of several pieces for longer things), and a protractor the angle between two arms. The result goes to the history,
  // the notes, the input field, or a size of Shapes and tanks. Free (the reviewer's rules of 12-06).
  const RULER_REF = () => [
    ['yen1', T('t.1-yen-coin.9ae623', '1-yen coin', '1 円玉'), 20.0], ['yen5', T('t.5-yen-coin.edd58b', '5-yen coin', '5 円玉'), 22.0], ['yen10', T('t.10-yen-coin.ba516b', '10-yen coin', '10 円玉'), 23.5], ['yen50', T('t.50-yen-coin.548535', '50-yen coin', '50 円玉'), 21.0],
    ['yen100', T('t.100-yen-coin.6e3cd8', '100-yen coin', '100 円玉'), 22.6], ['yen500', T('t.500-yen-coin.8b8a4c', '500-yen coin', '500 円玉'), 26.5], ['usd1c', T('t.us-cent.1dac2d', 'US cent', '米国 1 セント'), 19.05], ['usd25c', T('t.us-quarter.4a3201', 'US quarter', '米国 25 セント'), 24.26],
    ['eur1', T('t.1-euro-coin.ce72a2', '1 euro coin', '1 ユーロ硬貨'), 23.25], ['eur2', T('t.2-euro-coin.2416f3', '2 euro coin', '2 ユーロ硬貨'), 25.75]];
  const RULER_DEF = 160 / 25.4; // (CSS pixels a millimetre when nothing is set: 160 dpi, as Android counts a dp)
  tools.ruler = function (arg) {
    const p = toolPanel('ruler', T('t.ruler-and-protractor-on-the.209062', 'Ruler and protractor on the screen', '画面の定規・分度器'), (p) => {
      const sv = kept('ruler') || {};
      // ((2.3.0, NG-858) the picture of the ruler is one CSS pixel a pixel, also when the panel is drawn larger with the large letters of the phone (.it-ruler-svg, zoom): the millimetres were up
      // to 15 % longer than those of the size set with other letters, and the points stood beside the finger. A size set before (no px) was set in the enlarged picture)
      const large = () => Number(getComputedStyle(document.documentElement).getPropertyValue('--pfs')) || 1; // num-ok: draw
      if (sv.ppm && !sv.px) sv.ppm *= large();
      let ppm = sv.ppm > 1 && sv.ppm < 100 ? sv.ppm : null, mode = sv.mode || (ppm ? 'ruler' : 'cal'), unit = sv.unit || 'mm', total = 0, pieces = [];
      // ((2.0.1, the review of 12-08 15:26) a value measured since the tool was opened: a moment that worked for the review of the app
      // when the value is used (Copy, Keep in the history, To the notes: the bar of the tool; Add to the total) or when the tool is
      // closed after it (as the 3D view), not each time a point is let go: the points are still being set then, and the sheet of
      // Google Play would come 1.5 s after the first one)
      let measured = false;
      const moment = () => { measured = false; if (A.measured) A.measured(); };
      p.onClose = () => { if (measured) moment(); };
      const cal = () => ppm || RULER_DEF;
      const save = () => keep('ruler', { ppm, px: 1, ref: sv.ref, refName: sv.refName, mode, unit, at: sv.at });
      const modeRow = el('div', { class: 'seg mini', role: 'group', 'aria-label': TC('switch', 't.mode.a7b93d', 'Mode', 'モード') });
      const box = el('div', { class: 'it-ruler' });
      const status = el('div', { class: 'it-note it-ruler-st' });
      const showStatus = () => { status.textContent = ppm ? TF('t.set-1-mm-px.fc630a', 'Set: 1 mm = {0} px ({1})', '合わせ済み：1 mm = {0} px（{1}）', num((Math.round(ppm * 100) / 100).toString()), sv.refName || T('t.measured.38130e', 'measured', '実測')) : T('t.not-set-yet-the-lengths-are.5ada5f', 'Not set yet: the lengths are rough (set it with a coin first)', 'まだ合わせていないので、長さはおおよそです（先に硬貨で合わせてください）'); };
      const fmtL = (mm) => (unit === 'cm' ? num((Math.round(mm) / 10).toFixed(1)) + ' cm' : unit === 'in' ? num((mm / 25.4).toFixed(2)) + ' in' : num(mm.toFixed(1)) + ' mm');
      const valIn = (mm) => (unit === 'cm' ? Math.round(mm) / 10 : unit === 'in' ? Math.round(mm / 25.4 * 100) / 100 : Math.round(mm * 10) / 10);
      const modes = () => { modeRow.textContent = ''; for (const [k, label] of [['ruler', T('t.ruler.c2281c', 'Ruler', '定規')], ['prot', T('t.protractor.c2dfdb', 'Protractor', '分度器')], ['cal', T('t.set-the-size.af5763', 'Set the size', '大きさを合わせる')]]) modeRow.append(A.tapButton({ text: label, class: mode === k ? 'on' : '', 'aria-pressed': String(mode === k) }, () => { mode = k; save(); modes(); draw(); })); };
      const unitRow = el('div', { class: 'it-signs', role: 'group', 'aria-label': T('t.unit.f6b935', 'Unit', '単位') });
      const units = () => { unitRow.textContent = ''; for (const u of ['mm', 'cm', 'in']) unitRow.append(A.tapButton({ class: 'chip it-mode' + (unit === u ? ' on' : ''), type: 'button', text: u, 'aria-pressed': String(unit === u) }, () => { unit = u; save(); units(); draw(); })); };
      // a point moved with a finger in the picture: [x, y] in CSS pixels of the picture
      // ((2.0.1) onDone: a point moved and let go (or an arrow key let go): a value measured (counted for the review when it is used or the
      // tool is closed))
      const drag = (s, pts, onMove, onDone) => {
        let k = -1, moved = false;
        const at = (e) => { const b = s.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
        s.addEventListener('pointerdown', (e) => { const h = e.target.closest && e.target.closest('[data-h]'); if (!h) return; k = Number(h.dataset.h); moved = false; try { s.setPointerCapture(e.pointerId); } catch (x) { } e.preventDefault(); }); // num-ok: index
        s.addEventListener('pointermove', (e) => { if (k < 0) return; const [x, y] = at(e), b = s.getBoundingClientRect(); pts[k] = [Math.max(0, Math.min(b.width, x)), Math.max(0, Math.min(b.height, y))]; moved = true; onMove(); });
        s.addEventListener('pointerup', () => { const done = k >= 0 && moved; k = -1; moved = false; if (done && onDone) onDone(); });
        s.addEventListener('pointercancel', () => { k = -1; moved = false; });
        // (the keyboard: the arrows move the point focused, 1 px; with Shift 10 px)
        const ARROWS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
        // ((2.0.1) the point keeps the focus: the picture is drawn again on each move, and the point focused was gone after the first
        // arrow (found by the test of the review: a second arrow did nothing))
        s.addEventListener('keydown', (e) => { const h = e.target.closest && e.target.closest('[data-h]'); if (!h) return; const i = Number(h.dataset.h), st = e.shiftKey ? 10 : 1, d = ARROWS[e.key]; if (!d) return; e.preventDefault(); pts[i] = [pts[i][0] + d[0] * st, pts[i][1] + d[1] * st]; onMove(); const g = s.querySelector('[data-h="' + i + '"]'); if (g && g !== document.activeElement) g.focus(); }); // num-ok: index
        s.addEventListener('keyup', (e) => { const h = e.target.closest && e.target.closest('[data-h]'); if (h && ARROWS[e.key] && onDone) onDone(); });
      };
      const res = outBox();
      let state = { a: null, b: null, c: null, size: null }, drawnW = 0;
      const useBar = (text, mm, deg) => {
        const bar = answerBar({ tool: 'ruler', input: () => (deg !== undefined ? T('t.protractor.c2dfdb', 'Protractor', '分度器') : T('t.ruler.c2281c', 'Ruler', '定規')), text: () => text, state: () => ({}), title: T('t.ruler.c2281c', 'Ruler', '定規') });
        bar.append(A.tapButton({ class: 'chip it-abtn', type: 'button', text: T('t.into-the-input-field.31b79a', 'Into the input field', '入力欄へ') }, () => { A.closePanel(); A.setExpr(deg !== undefined ? num(String(Math.round(deg * 10) / 10)) + '°' : num(String(valIn(mm))) + ' ' + unit); A.focusExpr(); }));
        if (mm !== undefined) bar.append(A.tapButton({ class: 'chip it-abtn', type: 'button', text: T('t.into-shapes-and-tanks.20267e', 'Into Shapes and tanks', '図形・容器へ') }, () => A.toShapes(valIn(mm), unit)));
        return bar;
      };
      function draw() {
        box.textContent = ''; res.textContent = '';
        const W = drawnW = Math.max(240, Math.min(Math.floor((box.clientWidth || (box.parentNode && box.parentNode.clientWidth) || 360) * large()), 900)), k = cal(); // (the picture at 1 CSS px a px: not scaled, or the lengths would be wrong)
        if (mode === 'cal') {
          // a circle (a coin) or a rectangle (a card) made as large as the real thing with the slider, or a line measured with a ruler
          const refs = RULER_REF(), cur = refs.find((r) => r[0] === (state.ref || sv.ref || 'yen1')) || refs[0];
          state.ref = cur[0];
          const sel = el('select', { 'aria-label': T('t.what-is-laid-on-the-screen.bf4922', 'What is laid on the screen', '画面に置くもの') }, ...refs.map((r) => el('option', { value: r[0], text: r[1] + ' — ' + num(String(r[2])) + ' mm' })));
          sel.value = cur[0];
          sel.addEventListener('change', () => { state.ref = sel.value; draw(); });
          const px0 = state.size || cur[2] * k, H = cur[0] === 'card' ? 53.98 / 85.6 * px0 + 40 : px0 + 40;
          const s = svg('svg', { class: 'it-ruler-svg', 'aria-hidden': 'true', width: W, height: Math.max(160, H), viewBox: '0 0 ' + W + ' ' + Math.max(160, H) });
          const draw2 = (px) => {
            while (s.firstChild) s.removeChild(s.firstChild);
            if (cur[0] === 'card') s.append(svg('rect', { x: 20, y: 20, width: px, height: px * 53.98 / 85.6, rx: px * 3.18 / 85.6, class: 'it-ruler-ref' }));
            else s.append(svg('circle', { cx: 20 + px / 2, cy: 20 + px / 2, r: px / 2, class: 'it-ruler-ref' }));
          };
          draw2(px0);
          const slider = el('input', { type: 'range', min: String(Math.round(cur[2] * 3)), max: String(Math.round(cur[2] * 12)), step: '0.1', value: String(px0), 'aria-label': T('t.the-size-on-the-screen.1fd655', 'The size on the screen', '画面の上の大きさ') });
          const fine = (d) => () => { slider.value = String(Number(slider.value) + d); slider.dispatchEvent(new Event('input')); };
          slider.addEventListener('input', () => { state.size = Number(slider.value); draw2(state.size); });
          const saveB = A.tapButton({ class: 'btn', type: 'button', text: T('t.use-this-size.9cfc9b', 'Use this size', 'この大きさで合わせる') }, () => {
            ppm = Number(slider.value) / cur[2]; sv.ref = cur[0]; sv.refName = cur[1]; sv.at = Date.now(); save(); state.size = null; showStatus(); mode = 'ruler'; save(); modes(); draw(); A.toast(T('t.set.448ab7', 'Set', '合わせました'), 1500);
          });
          // or a line measured with a real ruler
          const [rReal, inReal] = field(T('t.or-the-length-of-the-line.856dd0', 'Or: from one end of the blue line to the other, measured with a real ruler (mm)', 'または：青い線の両端の間を、本物の定規で測った長さ（mm）'), '', { mode: 'decimal', ph: '50', keys: 'dec' });
          const line = svg('svg', { class: 'it-ruler-svg', 'aria-hidden': 'true', width: W, height: 40, viewBox: '0 0 ' + W + ' 40' }, svg('line', { x1: 20, y1: 20, x2: W - 20, y2: 20, class: 'it-ruler-line' }), svg('line', { x1: 20, y1: 8, x2: 20, y2: 32, class: 'it-ruler-line' }), svg('line', { x1: W - 20, y1: 8, x2: W - 20, y2: 32, class: 'it-ruler-line' }));
          const saveR = A.tapButton({ class: 'btn', type: 'button', text: T('t.use-this-length.21814d', 'Use this length', 'この長さで合わせる') }, () => {
            const len = NUMS.readField(inReal.value, numFormat()), mm = len.kind === 'num' ? Number(len.dec) : 0; // num-ok: draw
            if (!(mm > 5 && mm < 1000)) { A.toast(T('t.a-length-from-5-to-1000-mm.68b2f5', 'A length from 5 to 1000 mm', '5〜1000 mm の長さを入れてください'), 2500); return; }
            ppm = (W - 40) / mm; sv.ref = 'line'; sv.refName = T('t.a-ruler.f0ed70', 'a ruler', '定規'); sv.at = Date.now(); save(); showStatus(); mode = 'ruler'; save(); modes(); draw(); A.toast(T('t.set.448ab7', 'Set', '合わせました'), 1500);
          });
          box.append(el('div', { class: 'it-note', text: T('t.lay-the-coin-in-the-circle.b71235', 'Lay the coin in the circle on the screen and move the slider until the circle is just as large as the coin.', '硬貨を画面の円の中に置き、円がちょうど硬貨と同じ大きさになるまでスライダーを動かします。') }),
            sel, s, el('div', { class: 'it-signs' }, A.tapButton({ class: 'chip', type: 'button', text: '−', 'aria-label': T('t.smaller.302190', 'Smaller', '小さく') }, fine(-0.5)), slider, A.tapButton({ class: 'chip', type: 'button', text: '+', 'aria-label': T('t.larger.84ed58', 'Larger', '大きく') }, fine(0.5))), saveB,
            line, rReal, saveR);
          return;
        }
        if (mode === 'ruler') {
          const H = 230;
          const s = svg('svg', { class: 'it-ruler-svg it-ruler-m', width: W, height: H, viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': T('t.ruler.c2281c', 'Ruler', '定規') });
          if (!state.a) { state.a = [24, 120]; state.b = [Math.min(W - 24, 24 + 50 * k), 120]; }
          const pts = [state.a, state.b];
          const paint = () => {
            while (s.firstChild) s.removeChild(s.firstChild);
            // the scale along the top: mm ticks, numbers each cm (or the inch with eighths)
            const step = unit === 'in' ? 25.4 / 8 : 1, n = Math.floor((W - 4) / (step * k));
            for (let i = 0; i <= n; i++) {
              const x = 2 + i * step * k, big = unit === 'in' ? i % 8 === 0 : i % 10 === 0, mid = unit === 'in' ? i % 4 === 0 : i % 5 === 0;
              s.append(svg('line', { x1: x, y1: 0, x2: x, y2: big ? 22 : mid ? 15 : 9, class: 'it-ruler-tick' }));
              if (big) s.append(svg('text', { x: x + 2, y: 34, class: 'it-ruler-num' }, String(unit === 'in' ? i / 8 : unit === 'cm' ? i / 10 : i)));
            }
            const [a, b] = [pts[0], pts[1]], mm = Math.hypot(b[0] - a[0], b[1] - a[1]) / k;
            state.a = a; state.b = b;
            s.append(svg('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], class: 'it-ruler-line' }));
            for (const [i, q] of pts.entries()) s.append(svg('g', { 'data-h': i, tabindex: '0', role: 'button', 'aria-label': (i ? 'B' : 'A') + ': ' + T('t.move-with-a-finger-or-the.a4466f', 'move with a finger or the arrow keys', '指か矢印キーで動かす'), class: 'it-ruler-h' }, svg('circle', { cx: q[0], cy: q[1], r: 22, class: 'it-ruler-hit' }), svg('line', { x1: q[0], y1: q[1] - 14, x2: q[0], y2: q[1] + 14, class: 'it-ruler-x' }), svg('line', { x1: q[0] - 14, y1: q[1], x2: q[0] + 14, y2: q[1], class: 'it-ruler-x' }), svg('text', { x: q[0] + 8, y: q[1] - 10, class: 'it-ruler-lab' }, i ? 'B' : 'A')));
            out.textContent = fmtL(mm) + (pieces.length ? '  ·  ' + T('t.total.5a537e', 'total', '合計') + ' ' + fmtL(total + mm) : '');
            state.mm = mm;
          };
          const out = el('div', { class: 'it-ans-v it-ruler-v' });
          drag(s, pts, paint, () => { if (state.mm > 0) measured = true; });
          paint();
          const addB = A.tapButton({ class: 'chip', type: 'button', text: T('t.add-to-the-total-and-go-on.62cfa9', 'Add to the total and go on', '合計に足して続ける') }, () => { pieces.push(state.mm); total += state.mm; paint(); if (state.mm > 0) moment(); });
          const clrB = A.tapButton({ class: 'chip', type: 'button', text: T('t.clear-the-total.6fe7e1', 'Clear the total', '合計を消す') }, () => { pieces = []; total = 0; paint(); });
          box.append(el('div', { class: 'it-note', text: T('t.lay-the-thing-along-the-line.fbec6a', 'Lay the thing along the line and move A and B to its ends (they also measure across). For a longer thing: add a piece to the total, move it on, measure the rest.', '線に沿って置き、A と B を両端に合わせます（斜めにも測れます）。長いものは、1 回分を合計に足してずらし、残りを測ります。') }), unitRow, s);
          res.append(el('div', { class: 'it-ans' }, out), el('div', { class: 'it-signs' }, addB, clrB), useBar(fmtL(state.mm), state.mm), el('div', { class: 'it-note', text: T('t.a-guide-about-0-5-mm-when.c2a02f', 'A guide: about ±0.5 mm when set with care.', '目安です。丁寧に合わせて約 ±0.5 mm。') }));
          // (the bar's text follows the points: made again after a move)
          s.addEventListener('pointerup', () => { const nb = useBar(fmtL(total ? total + state.mm : state.mm), total ? total + state.mm : state.mm); res.replaceChild(nb, res.children[2]); });
          return;
        }
        // the protractor: a centre and two arms, each moved with a finger; the angle between the arms (and the angle of each from the right)
        const H = 300;
        const s = svg('svg', { class: 'it-ruler-svg it-ruler-m', width: W, height: H, viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': T('t.protractor.c2dfdb', 'Protractor', '分度器') });
        if (!state.c) { state.c = [W / 2, H / 2]; state.p1 = [W / 2 + 120, H / 2]; state.p2 = [W / 2 + 60, H / 2 - 104]; }
        const pts = [state.c, state.p1, state.p2];
        const out = el('div', { class: 'it-ans-v it-ruler-v' });
        const ang = (q) => (Math.atan2(-(q[1] - pts[0][1]), q[0] - pts[0][0]) * 180 / Math.PI + 360) % 360;
        const paint = () => {
          while (s.firstChild) s.removeChild(s.firstChild);
          const [c] = pts, R = Math.min(130, W / 2 - 10);
          state.c = pts[0]; state.p1 = pts[1]; state.p2 = pts[2];
          // the degrees around the centre, every 10° numbered
          for (let d = 0; d < 360; d += 5) { const r1 = d % 10 === 0 ? R - 12 : R - 6, t = d * Math.PI / 180; s.append(svg('line', { x1: c[0] + Math.cos(t) * r1, y1: c[1] - Math.sin(t) * r1, x2: c[0] + Math.cos(t) * R, y2: c[1] - Math.sin(t) * R, class: 'it-ruler-tick' })); if (d % 30 === 0) s.append(svg('text', { x: c[0] + Math.cos(t) * (R - 24), y: c[1] - Math.sin(t) * (R - 24) + 4, class: 'it-ruler-num', 'text-anchor': 'middle' }, String(d))); }
          s.append(svg('circle', { cx: c[0], cy: c[1], r: R, class: 'it-ruler-arc' }));
          const a1 = ang(pts[1]), a2 = ang(pts[2]);
          let between = Math.abs(a2 - a1); if (between > 180) between = 360 - between;
          // the arc of the angle between
          const from = Math.min(a1, a2), to = Math.max(a1, a2), small = to - from <= 180, st0 = small ? from : to, sweep = between, r2 = 36;
          const P = (dg) => [c[0] + Math.cos(dg * Math.PI / 180) * r2, c[1] - Math.sin(dg * Math.PI / 180) * r2];
          const [x1, y1] = P(st0), [x2, y2] = P(st0 + sweep);
          s.append(svg('path', { d: `M${c[0]},${c[1]} L${x1},${y1} A${r2},${r2} 0 0 0 ${x2},${y2} Z`, class: 'it-ruler-ang' }));
          for (const i of [1, 2]) s.append(svg('line', { x1: c[0], y1: c[1], x2: pts[i][0], y2: pts[i][1], class: 'it-ruler-line' }));
          for (const [i, q] of pts.entries()) s.append(svg('g', { 'data-h': i, tabindex: '0', role: 'button', 'aria-label': [T('t.centre.16e544', 'Center', '中心'), T('t.arm-1.5fd446', 'Arm 1', '腕 1'), T('t.arm-2.7521f6', 'Arm 2', '腕 2')][i] + ': ' + T('t.move-with-a-finger-or-the.a4466f', 'move with a finger or the arrow keys', '指か矢印キーで動かす'), class: 'it-ruler-h' }, svg('circle', { cx: q[0], cy: q[1], r: 22, class: 'it-ruler-hit' }), svg('circle', { cx: q[0], cy: q[1], r: 6, class: 'it-ruler-dot' })));
          state.deg = between;
          out.textContent = num((Math.round(between * 10) / 10).toFixed(1)) + '°  ·  ' + TF('t.the-other-side.d85fbb', 'the other side {0}°', '反対側 {0}°', num((Math.round((360 - between) * 10) / 10).toFixed(1))) + '  ·  ' + num((between * Math.PI / 180).toFixed(4)) + ' rad';
        };
        drag(s, pts, paint, () => { if (Number.isFinite(state.deg)) measured = true; });
        paint();
        box.append(el('div', { class: 'it-note', text: T('t.put-the-centre-on-the-corner.a5a5eb', 'Put the center on the corner and the two arms along the sides.', '中心を角に、2 本の腕を辺に合わせます。') }), s);
        res.append(el('div', { class: 'it-ans' }, out), useBar(out.textContent, undefined, state.deg));
        s.addEventListener('pointerup', () => { res.replaceChild(useBar(out.textContent, undefined, state.deg), res.children[1]); });
      }
      modes(); units(); showStatus();
      p.body.append(el('div', { class: 'it-tool' }, modeRow, status, box, res));
      p.run = () => { measured = false; showStatus(); draw(); };
      // ((2.2.1, fix/random-walk-221, RW-12) the phone turned: drawn again as wide as the screen is now (the ruler of a phone on its side went
      // 366 px past the edge upright); the points that are off the picture then go back to where they start
      if (typeof ResizeObserver === 'function') new ResizeObserver(() => {
        const w = Math.floor(box.clientWidth * large()), W = Math.max(240, Math.min(w, 900));
        if (!w || !drawnW || W === drawnW) return;
        if ([state.a, state.b, state.c, state.p1, state.p2].some((q) => q && q[0] > W)) state.a = state.b = state.c = null;
        draw();
      }).observe(box);
      setTimeout(draw, 50);
    });
    if (p.run) p.run();
    return p;
  };
  // ================================================================ the input field of the calculator (the review of 12-06, 4)
  // { } with ∪ ∩ − Δ ᶜ ∈ ⊆ worked out as sets, ∧ ∨ ¬ → ↔ ⊕ as logic: the answer, a line of the history (the tool's), and a small picture.
  // A set defined there (A = {1, 2, 3}) is kept and used by the next expressions, as a variable (qalc.it.setvars), not by the engine.
  function setVarsText() { const v = kept('setvars') || {}; return Object.keys(v).map((k) => k + ' = ' + v[k]).join('\n'); }
  // the sets written in the expression get the names left (A, B, … not defined), so that the picture can show them
  function nameLits(tree, defsText) {
    const D = setDefs(defsText), used = new Set(D.order), extra = [];
    const free = 'ABCDEFGHIJKLMNOPQRSTVWXYZ'.split('').filter((x) => !used.has(x));
    const walk = (n) => { if (!n) return n; if (n.op === 'lit' && free.length) { const nm = free.shift(); extra.push(nm + ' = {' + n.v + '}'); return { op: 'name', v: nm }; } return Object.assign({}, n, { a: walk(n.a), b: walk(n.b) }); };
    const t2 = walk(tree);
    return { tree: t2, defs: [defsText].concat(extra).filter(Boolean).join('\n') };
  }
  // ================================================================ group 3 (items 12–27): the frame of the tools in their own files
  // Each tool of group 3 is in a file of its own (it-*.js), read when it is first opened, so that it.js stays as small as it is. The files
  // use the parts above (window.QIT.h) and a tool of modes: chips on top, one form a mode with its fields, the answer at once (the steps
  // folded), the answer bar (copy, history, notes, table) and what was typed kept.
  const EXT = { numrep: 'it-num.js', circuit: 'it-circ.js', coding: 'it-code.js', syntax: 'it-syn.js', algo: ['it-trace.js', 'it-algo.js'], prob: 'it-prob.js', linalg: 'it-la.js', sysperf: 'it-sys.js', mgmt: 'it-mgmt.js', ntheory: 'it-nt.js', ml: 'it-ml.js', prac: ['it-sys.js', 'it-prac.js'], testd: 'it-test.js', emb: 'it-emb.js', gfx: 'it-gfx.js' };
  const extLoading = {};
  function loadExt(file) {
    if (!extLoading[file]) extLoading[file] = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = file;
      s.onload = () => resolve();
      s.onerror = () => { s.remove(); delete extLoading[file]; reject(new Error(file)); };
      document.head.append(s);
    });
    return extLoading[file];
  }
  // the steps (folded; opened or not as the last time)
  // "= ≈ 0.15" and "E ≈ ≈ 0.15" read as "≈ 0.15" (an approximate value after an equals sign, or after another ≈: the COCOMO in the history)
  const tidyEq = (t) => String(t).replace(/[=≈] ≈ /g, '≈ ').replace(/([±×÷+−]) ≈ /g, '$1 ');
  function stepsFold(steps, title) {
    const ol = el('ol', { class: 'it-steps3' }, ...steps.map((x) => (x instanceof Node ? el('li', {}, x) : el('li', { text: tidyEq(x) }))));
    const d = fold(title || T('t.steps.cdde4f', 'Steps', '途中式'), !!kept('stepsopen'), ol);
    d.addEventListener('toggle', () => keep('stepsopen', d.open));
    return d;
  }
  // lines of a text (empty ones left out), at most max
  function lines(text, max) {
    const a = String(text || '').split(/\r?\n/).map((x) => x.trim()).filter(Boolean);
    if (a.length > max) throw SetErr('t.up-to-lines.d752a5', 'Up to {0} lines', '{0} 行までです', max);
    return a;
  }
  // the number format of the page as the core reads it
  const NUMS = window.QalcCore && window.QalcCore.numbers, numFormat = () => (A.commaMode() ? { dec: ',', group: '.' } : { dec: '.', group: ',' });
  // a text typed in a tool in the engine's form. ((2.2.1, NG-700) with the decimal comma, 1.000 was 1: the groups go first)
  const toEng = (t) => A.toInternal(NUMS.withoutGroups(String(t), numFormat()));
  // a number typed in the language of the page ("1,5" in German) as an internal decimal text; what: its name for the message; o: { empty, min, max, int }.
  // ((2.2.1, R20, NG-700, NG-701) read by the core as the boxes of the money tools are, and held against min, max and "a whole number" as the decimal typed)
  // ((2.6.0, D-278) 10^8, 5 × 10^8 and 2^32, as people write a large number: exactly, 5e8 and 4294967296. Anything else is as it was typed)
  function powersIn(t) {
    const s = String(t == null ? '' : t).trim().replace(/[−–]/g, '-').replace(/\s+/g, ' ');
    const ten = /^(?:(-?\d+(?:[.,]\d+)?) ?[×*] ?)?10 ?\^ ?\(?(-?\d{1,3})\)?$/.exec(s); // regex-ok: a number of a tool, no expression of the engine
    if (ten) return (ten[1] === undefined ? '1' : ten[1]) + 'e' + ten[2];
    const p = /^(\d{1,6}) ?\^ ?(\d{1,4})$/.exec(s); // regex-ok: a number of a tool, no expression of the engine
    return p && p[1].length * p[2] <= 400 ? (BigInt(p[1]) ** BigInt(p[2])).toString() : t;
  }
  function numIn(t, what, o) {
    o = o || {};
    const r = NUMS.readField(powersIn(t), numFormat(), o);
    if (r.kind === 'num') return r.dec;
    if (r.kind === 'empty') { if (o.empty !== undefined) return o.empty; throw SetErr('t.a-number-is-needed.460f44', '{0}: a number is needed', '{0}：数を入れてください', what); }
    if (r.why === 'size') throw SetErr('t.too-large.b2eb6a', '{0}: too large', '{0}：大きすぎます', what);
    if (r.why === 'low') throw SetErr('t.at-least.814e2a', '{0}: at least {1}', '{0}：{1} 以上にしてください', what, num(o.min));
    if (r.why === 'high') throw SetErr('t.at-most.839543', '{0}: at most {1}', '{0}：{1} 以下にしてください', what, num(o.max));
    if (r.why === 'whole') throw SetErr('t.a-whole-number.d0eccf', '{0}: a whole number', '{0}：整数にしてください', what);
    throw SetErr('t.not-a-number.4172e2', '{0}: not a number: {1}', '{0}：数として読めません：{1}', what, clipT(String(t), 16));
  }
  // ((2.2.1, R20) the two places where a number typed becomes a JavaScript number. realIn: a value of a tool that works with the computer's numbers
  // and shows at most 15 digits of its answer; countIn: a whole number, a count or a key
  const realIn = (t, what, o) => Number(numIn(t, what, o));
  // ((2.3.1, T-17) the one reader of a unit typed after a number: the key of the table it stands for, or null. As it is written first; else without minding capitals (KW, HZ, MIN),
  // but never with m for M, which are two prefixes: 5 Ms is not 5 ms. What is null is refused by the tool with its message, and never left out: 2 MW was 2 times, 3 dB)
  const unitKey = (u, table) => {
    const own = (k) => Object.prototype.hasOwnProperty.call(table, k), low = String(u).toLowerCase(), keys = Object.keys(table);
    if (own(u)) return u;
    const like = keys.filter((x) => x.toLowerCase() === low), k = like.find((x) => x[0] === u[0]);
    return k || (like.length && !(low[0] === 'm' && keys.some((x) => x.toLowerCase() === low.slice(1))) ? like[0] : null);
  };
  const countIn = (t, what, o) => {
    const x = realIn(t, what, Object.assign({}, o, { int: true }));
    if (!Number.isSafeInteger(x)) throw SetErr('t.too-large.b2eb6a', '{0}: too large', '{0}：大きすぎます', what);
    return x;
  };
  // ------------------------------------------------------------ exact fractions { n, d } of BigInts, for money, probabilities, sizes and steps ((2.2.1, R20) one for
  // all the tools: it-mgmt.js and it-sys.js had each its own)
  const FR = (() => {
    const gcd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; };
    const R = (n, d) => { d = d === undefined ? 1n : d; if (d === 0n) throw SetErr('t.division-by-0.bd3624', 'Division by 0', '0 で割っています'); if (d < 0n) { n = -n; d = -d; } const g = gcd(n, d) || 1n; return { n: n / g, d: d / g }; };
    const ONE = R(1n), ZERO = R(0n);
    const add = (a, b) => R(a.n * b.d + b.n * a.d, a.d * b.d), sub = (a, b) => R(a.n * b.d - b.n * a.d, a.d * b.d);
    const mul = (a, b) => R(a.n * b.n, a.d * b.d), div = (a, b) => R(a.n * b.d, a.d * b.n), neg = (a) => R(-a.n, a.d);
    const cmp = (a, b) => { const x = a.n * b.d - b.n * a.d; return x > 0n ? 1 : x < 0n ? -1 : 0; };
    const isZ = (a) => a.n === 0n;
    const toNum = (r) => { const s = Number(r.n) / Number(r.d); if (Number.isFinite(s)) return s; const k = r.n.toString().length - r.d.toString().length; return Number(r.n / 10n ** BigInt(Math.max(0, k - 15))) / Number(r.d) * 10 ** Math.max(0, k - 15); };
    function rDec(s) {
      const m = /^(-?)(\d*)(?:\.(\d*))?(?:e([-+]?\d+))?$/i.exec(String(s).trim());
      if (!m || !(m[2] + (m[3] || ''))) throw SetErr('t.not-a-number.505a7b', 'Not a number: {0}', '数として読めません：{0}', s);
      let n = BigInt((m[2] || '0') + (m[3] || '')), d = 10n ** BigInt((m[3] || '').length);
      const e = Number(m[4] || 0); // num-ok: count
      if (Math.abs(e) > 400) throw SetErr('t.too-large.b2eb6a', '{0}: too large', '{0}：大きすぎます', s);
      if (e > 0) n *= 10n ** BigInt(e); else if (e < 0) d *= 10n ** BigInt(-e);
      return R(m[1] ? -n : n, d);
    }
    function rDecStr(r) {
      let d = r.d, a = 0, b = 0;
      while (d % 2n === 0n) { d /= 2n; a++; }
      while (d % 5n === 0n) { d /= 5n; b++; }
      if (d !== 1n || Math.max(a, b) > 60) return null;
      const k = Math.max(a, b), q = (r.n < 0n ? -r.n : r.n) * 10n ** BigInt(k) / r.d;
      let s = q.toString();
      if (k) { s = s.padStart(k + 1, '0'); s = s.slice(0, s.length - k) + '.' + s.slice(s.length - k); s = s.replace(/\.?0+$/, ''); }
      return (r.n < 0n ? '-' : '') + s;
    }
    // the number of n significant digits nearest to a fraction (rounded as decimals), to be shown with as many
    const near = (r, n) => { const N = NUMS, d = (x) => N.dec(x, 0); return Number(N.sigText(N.decQuotText(d(r.n), d(r.d), n + 2 + Math.max(0, r.d.toString().length - r.n.toString().length)), n)); }; // num-ok: count
    // a number typed as a fraction: 0.95, 3/4, 5 % (divided by 100)
    function rIn(t, what, o) {
      o = o || {};
      const s = String(t == null ? '' : t).trim();
      if (!s) { if (o.empty !== undefined) return o.empty; throw SetErr('t.a-number-is-needed.460f44', '{0}: a number is needed', '{0}：数を入れてください', what); }
      const fr = /^(-?\d+)\s*\/\s*(\d+)$/.exec(s);
      let r = fr ? R(BigInt(fr[1]), BigInt(fr[2])) : rDec(numIn(s.replace(/\s*%$/, ''), what));
      if (/%$/.test(s)) r = div(r, R(100n));
      if (o.min !== undefined && cmp(r, rDec(String(o.min))) < 0) throw SetErr('t.at-least.814e2a', '{0}: at least {1}', '{0}：{1} 以上にしてください', what, num(o.min));
      if (o.max !== undefined && cmp(r, rDec(String(o.max))) > 0) throw SetErr('t.at-most.839543', '{0}: at most {1}', '{0}：{1} 以下にしてください', what, num(o.max));
      if (o.pos && !(r.n > 0n)) throw SetErr('t.more-than-0.f727ba', '{0}: more than 0', '{0}：0 より大きくしてください', what);
      return r;
    }
    return { gcd, R, ONE, ZERO, add, sub, mul, div, neg, cmp, isZ, num: toNum, near, rDec, rDecStr, rIn };
  })();
  // ((2.3.2, M7-8) the sums of numbers typed as decimals, without the noise of doubles (0.1 + 0.1 + 0.1 is 0.3): each list as whole numbers over one power of ten.
  // Until then three times 0.1 had a spread of 1.7E-17, and a t-test against 0.2 rejected with t = −10¹⁶.
  // moments(x, y, w): w the weights (1 without); { mean, sxx, meanY, syy, sxy (the sums of squares and products about the means), rest: 1 − r², dev(i): xᵢ − mean }
  const moments = (() => {
    const whole = (a) => {
      const p = a.map((x) => { const m = /^(-?)(\d+)(?:\.(\d+))?(?:e([-+]\d+))?$/.exec(String(REAL.need(x))); return { n: BigInt(m[1] + m[2] + (m[3] || '')), e: parseInt(m[4] || '0', 10) - (m[3] || '').length }; }); // num-ok: count (an exponent)
      const e = p.reduce((m, q) => Math.min(m, q.e), 0);
      return { v: p.map((q) => q.n * 10n ** BigInt(q.e - e)), e };
    };
    // n·10^e ÷ d as a number
    const num = (n, d, e) => FR.near(e < 0 ? FR.R(n, d * 10n ** BigInt(-e)) : FR.R(n * 10n ** BigInt(e), d), 17);
    const moments = (x, y, w) => {
      const X = whole(x), Y = y ? whole(y) : X, W = w ? whole(w) : null, q = (i) => (W ? W.v[i] : 1n);
      let N = 0n, a = 0n, b = 0n, aa = 0n, bb = 0n, ab = 0n;
      for (let i = 0; i < x.length; i++) { const k = q(i), u = X.v[i], v = Y.v[i]; N += k; a += k * u; b += k * v; aa += k * u * u; bb += k * v * v; ab += k * u * v; }
      const xx = N * aa - a * a, yy = N * bb - b * b, xy = N * ab - a * b, we = W ? W.e : 0;
      return { mean: num(a, N, X.e), meanY: num(b, N, Y.e), sxx: num(xx, N, 2 * X.e + we), syy: num(yy, N, 2 * Y.e + we), sxy: num(xy, N, X.e + Y.e + we),
        rest: xx && yy ? num(xx * yy - xy * xy, xx * yy, 0) : 0, dev: (i) => num(N * X.v[i] - a, N, X.e) };
    };
    // the mean of x less the mean of y
    const gap = (x, y) => { const Z = whole(x.concat(y)), S = (v) => v.reduce((p, q) => p + q, 0n), n = BigInt(x.length), m = BigInt(y.length); return num(S(Z.v.slice(0, x.length)) * m - S(Z.v.slice(x.length)) * n, n * m, Z.e); };
    return Object.assign(moments, { gap });
  })();
  // whole numbers written in groups of digits, as copied from a book (1 000 007, 12345 67890: groups as long as each other, of 3 or more, the first
  // no longer) → without the spaces; 1 2 is two numbers, and said ((2.2.1, NT-1): it was 12 without a word)
  function joinDigits(t, what) {
    return String(t).replace(/\d+(?:[ \u00a0\u2009\u202f_']+\d+)+/g, (m) => {
      const g = m.split(/[ \u00a0\u2009\u202f_']+/), n = g[1].length;
      if (n < 3 || g[0].length > n || g.slice(1).some((x) => x.length !== n)) throw SetErr('t.not-a-number.4172e2', '{0}: not a number: {1}', '{0}：数として読めません：{1}', what, clipT(m, 16));
      return g.join('');
    });
  }
  // the parts of a list of numbers. ((2.2.1, UI-1) 1,000 2,000 was 1, 0, 2, 0 without a word: a number written with its thousands is told from a
  // separator when another space or line parts the list, or a group starts with 0; then what to type is said)
  function numParts(raw, sep) {
    const words = raw.split(/[;\s]+/).map((x) => x.replace(/^,+|,+$/g, '')).filter(Boolean);
    const g = (A.commaMode() ? undefined : words.find((x) => /^[-+−]?[1-9]\d{0,2}(?:,\d{3})+(?:\.\d+)?$/.test(x) && (words.length > 1 || /,0|\./.test(x)))) // ((2.3.1, T-16) 1,234.5 alone too: it was 1 and 234.5, with no word)
      || (/(?:^|[;,\s])([-+−]?[1-9]\d{0,2}(?:[ \u00a0\u202f]\d{3})*[ \u00a0\u202f]0\d\d(?:[ \u00a0\u202f]0\d\d)*)(?![\d.,]\d)/.exec(raw) || [])[1];
    if (g) throw SetErr('t.a-list-has-no-thousands.77a215', 'A list has no thousands separators: type {1} for one number, not {0} (several numbers: a space between them)', '数の並びの中では、桁区切りは使えません。1 つの数なら {0} でなく {1}、いくつかの数なら間を空白にしてください', g, g.replace(/[,\s]/g, ''));
    return raw.split(sep).filter(Boolean);
  }
  // a field for one number that takes several too (the MTBF, the values of EVM). ((2.3.1, VL-2) 1,200 alone there was 1 and 200, with no word: it is asked for as in a list, 1200 or 1 200 with a
  // space between. A list as a list, 100,200 of keys or a point, stays two numbers)
  function oneOrMore(raw, sep) { return numParts(!A.commaMode() && /^[-+−]?[1-9]\d{0,2}(?:,\d{3})+$/.test(raw) ? raw + ' ' + raw : raw, sep); }
  // a list of numbers (commas, semicolons, spaces or lines between; the decimal comma: semicolons or spaces between)
  function numList(t, what, max, read) {
    const raw = String(t || '').trim();
    if (!raw) return [];
    // ((2.2.1, M4-5) with the decimal comma, a comma and a space separate too: 1, 2, 3 typed before the format was changed)
    const a = numParts(raw, A.commaMode() ? /[;\s]+|,(?=\s)/ : /[,;\s]+/);
    if (a.length > max) throw SetErr('t.up-to-numbers.706e72', '{0}: up to {1} numbers', '{0}：数は {1} 個までです', what, max);
    return a.map((x) => (read || realIn)(x, what));
  }
  // a decimal shown with the decimal sign and the groups of the settings (≈ when approx)
  // (beyond the doubles, 1E309 or 1E-400: from the digits themselves); the minus sign −
  function show(v, approx) {
    const t = String(v), n = Number(t);
    if (Number.isFinite(n) && (n === 0 || Math.abs(n) > 1e-300)) return pcmNum({ v: t, approx: !!approx }).replace(/-/g, '−');
    const m = /^(-?)(\d+)(?:\.(\d+))?(?:e([-+]?\d+))?$/i.exec(t.trim());
    if (!m) return t;
    let d = m[2] + (m[3] || '');
    const lead = d.search(/[1-9]/);
    if (lead < 0) return '0';
    let E = Number(m[4] || 0) + m[2].length - 1 - lead;
    d = d.slice(lead);
    let cut = d.length > 10, q = BigInt(d.slice(0, 10).padEnd(10, '0'));
    if (cut && Number(d[10]) >= 5) q++;
    let qs = q.toString();
    if (qs.length > 10) { qs = qs.slice(0, 10); E++; }
    qs = qs.replace(/0+$/, '') || '0';
    return (approx || cut ? '≈ ' : '') + (m[1] ? '−' : '') + A.toDisplay(qs[0] + (qs.length > 1 ? '.' + qs.slice(1) : '')) + ' × 10^' + String(E).replace('-', '−');
  }
  // a JS number shown: whole numbers as they are, else 10 significant digits (≈ when cut)
  function showN(x, digits) {
    x = REAL.need(x); // (no number is not written as one: the form says so)
    if (Number.isInteger(x) && Math.abs(x) < 1e15) return A.groupText(A.toDisplay(String(x))).replace(/-/g, '−');
    const r = Number(x.toPrecision(digits || 10));
    let s = String(r);
    if (/e/.test(s)) s = r.toPrecision(digits || 10).replace(/(\.\d*?)0+(e|$)/, '$1$2').replace(/\.(e|$)/, '$1').replace(/e\+?(-?)(\d+)/, ' × 10^$1$2');
    return ((r !== x ? '≈ ' : '') + A.groupText(A.toDisplay(s))).replace(/-/g, '−');
  }
  // a form of a mode: m = { k, label, fields: [[key, label, default, { ph, multi, rows, mode, pick: [[value, label]], signs }]], ex: [[label, values]],
  // hint, input(v) (the input as a line of the history), compute: async (v, ctx) → { ans, sub, note, steps, blocks, table, answer, memo, copy } }
  // the values of an example: a box that it does not name goes back to its first text. ((2.2.1, UI-3) until then it kept what the example before had
  // put there: after the slerp of the quaternions the other four said "give the second axis"). A choice (the method of a sort) stays as chosen
  // ((NG-700) an example is written with the decimal point; with the decimal comma, one with three decimals (18.432 MHz) would be read as 18432: its sign is put)
  const shownEx = (t) => (typeof t === 'string' && A.commaMode() ? t.replace(/(?<![\w.,])([1-9]\d{0,2})\.(\d{3})(?![\w.,])/g, '$1,$2') : t);
  const exampleOf = (m, vals) => Object.fromEntries(Object.entries(Object.assign(Object.fromEntries(m.fields.filter((f) => !(f[3] && f[3].pick)).map((f) => [f[0], f[2]])), vals)).map(([k, t]) => [k, shownEx(t)]));
  function form(id, m, v0, onSave) {
    const ins = {}, rows = [];
    let run = () => { };
    for (const f of m.fields) {
      const [k, label, def, o] = f, oo = o || {};
      if (oo.pick) {
        let val = v0[k] !== undefined ? v0[k] : def;
        const box = el('div', { class: 'it-picks', role: 'radiogroup', 'aria-label': label });
        const paint = () => { for (const c of box.children) { const on = c.dataset.v === String(val); c.classList.toggle('on', on); c.setAttribute('aria-checked', String(on)); } };
        for (const [pv, pl] of oo.pick) box.append(A.tapButton({ class: 'chip it-mode', type: 'button', role: 'radio', 'data-v': String(pv), text: pl, 'aria-label': signLabel(pl) }, () => { val = pv; paint(); run(); }));
        paint();
        const row = el('div', { class: 'it-field it-pickrow' }, el('span', { class: 'it-lbl', text: label }), box);
        ins[k] = { get: () => val, set: (x) => { val = x; paint(); }, row };
        rows.push(row);
      } else {
        const [row, inp] = field(label, v0[k] !== undefined ? v0[k] : shownEx(def), oo);
        inp.dataset.k = k;
        inp.addEventListener('input', () => run());
        ins[k] = { get: () => inp.value, set: (x) => { inp.value = x; }, row, inp };
        rows.push(row);
        if (oo.signs) rows.push(signRow(inp, oo.signs));
      }
    }
    const msg = msgEl(), out = outBox();
    const node = el('div', { class: 'it-form', 'data-mode': m.k });
    // (the review of 12-06 18:11) the parts of the answer, the table and the diagram with the same data-lk light together when one of them
    // is tapped (again: off); kept when the answer is worked out again
    let lk = '';
    const lkAll = (k) => out.querySelectorAll('[data-lk="' + (window.CSS && CSS.escape ? CSS.escape(k) : k) + '"]');
    const lightUp = (k) => { for (const x of out.querySelectorAll('.lk-on')) x.classList.remove('lk-on'); lk = k; if (k) for (const x of lkAll(k)) x.classList.add('lk-on'); };
    out.addEventListener('click', (e) => { if (e.target.closest('button, a, input, .it-abar')) return; const t = e.target.closest('[data-lk]'); if (t && out.contains(t)) lightUp(lk === t.dataset.lk ? '' : t.dataset.lk); });
    out.addEventListener('keydown', (e) => { if (e.key !== 'Enter' && e.key !== ' ') return; const t = e.target; if (t && t.dataset && t.dataset.lk && t.getAttribute('role') !== 'slider') { e.preventDefault(); lightUp(lk === t.dataset.lk ? '' : t.dataset.lk); } });
    // (a number in a base that another box of the form says: the keys of its figures)
    const baseOf = () => { for (const f of m.fields) if (f[3] && f[3].baseIn && ins[f[0]]) ins[f[0]].inp.dataset.bkBase = ins[f[3].baseIn].get(); };
    const get = () => { const v = {}; for (const k of Object.keys(ins)) v[k] = ins[k].get(); baseOf(); return v; };
    const set = (v) => { for (const k of Object.keys(v || {})) if (ins[k]) ins[k].set(v[k]); };
    let seq = 0;
    const gen = { next: () => ++seq };
    run = A.answersOf([out], async () => {
      const my = gen.next(), v = get();
      onSave(v);
      let r;
      try { r = await m.compute(v, { stale: () => my !== seq, out, set: (k, x) => { if (ins[k]) { ins[k].set(x); run(); } } }); } catch (e) {
        if (my !== seq) return;
        if (!(e && e.user)) { try { console.error(e); } catch (e2) { } }
        out.textContent = ''; msg.textContent = errText(e); node._last = null; node._err = errText(e);
        // (fix: what would read it, a button under the words of the error)
        if (e && e.fix) msg.append(el('div', { class: 'it-fix' }, A.tapButton({ class: 'chip', type: 'button', text: e.fix.text }, () => { for (const k of Object.keys(e.fix.set)) ins[k].set(e.fix.set[k]); run(); })));
        return;
      }
      if (my !== seq) return;
      msg.textContent = ''; out.textContent = ''; node._err = '';
      node._last = r || null;
      if (!r) return;
      // ((2.0.0, the review of 12-07 14:38, 5) a result with an infinite value or a value that is not a number (1 ÷ 0, an overflow, 0 ÷ 0) is
      // not shown as an answer: the values are said to give none. The modes about IEEE 754 itself show ∞ and NaN on purpose (m.nonFinite)
      if (!m.nonFinite && hasNonFinite(r)) { out.textContent = ''; node._last = null; node._err = msg.textContent = noNumber(); return; }
      if (r.ans instanceof Node) { const w = document.createTreeWalker(r.ans, 4); while (w.nextNode()) if (tidyEq(w.currentNode.data) !== w.currentNode.data) w.currentNode.data = tidyEq(w.currentNode.data); }
      const ansEl = el('div', { class: 'it-ans' }, r.cut ? el('div', { class: 'it-ans-cut', text: r.cut }) : '', el('span', { class: 'it-ans-v' }, r.ans instanceof Node ? r.ans : tidyEq(r.ans)), r.sub ? el('span', { class: 'it-ans-n', text: ' ' + tidyEq(r.sub) }) : '');
      const ansT = Array.from(ansEl.children).filter((x) => !x.matches('.it-ans-cut')).map((x) => x.textContent).join('').replace(/\s+/g, ' ').trim(); // (what is copied, without the words for a screen reader and that it is cut off)
      if (barLabel(ansT)) ansEl.replaceChildren(el('span', { 'aria-hidden': 'true' }, ...ansEl.childNodes), forReader(notText(ansT)));
      const inputText = () => (m.input ? m.input(v) : m.fields.filter((f) => !(f[3] && f[3].pick)).map((f) => oneLine(v[f[0]] || '')).filter(Boolean).join(', '));
      out.append(block(null, ansEl, answerBar({ tool: id, input: inputText, text: () => r.copy || ansT, answer: () => tidyEq(r.answer || ansT),
        val: () => r.val, state: () => ({ m: m.k, v }), memo: r.memo ? () => r.memo : undefined, table: r.table ? () => r.table : undefined, title: m.label })));
      if (r.note) out.append(el('div', { class: 'it-note', text: tidyEq(r.note) }));
      if (r.steps && r.steps.length) out.append(stepsFold(r.steps, r.stepsTitle));
      for (const b of r.blocks || []) if (b) out.append(b);
      // ((TB-2) a point of a drawing that can be chosen had no name (the interpolation, the easing, the moving average): the cells of its row of
      // the table, with the heads)
      for (const g of out.querySelectorAll('svg g[data-lk][tabindex]')) {
        if (g.hasAttribute('aria-label') || g.textContent.trim()) continue;
        const tr = Array.from(lkAll(g.dataset.lk)).find((x) => x.tagName === 'TR'), hs = tr ? tr.closest('table').querySelectorAll('thead th') : [];
        if (!tr) { if (lkAll(g.dataset.lk).length < 2) g.removeAttribute('tabindex'); } // (it lights nothing: not a stop)
        else g.setAttribute('aria-label', Array.from(tr.cells, (c, i) => ((hs[i] ? hs[i].textContent.trim() + ' ' : '') + c.textContent.trim()).trim()).filter(Boolean).join(', '));
      }
      rich(out);
      if (lk) { if (lkAll(lk).length) lightUp(lk); else lk = ''; }
    }, 250, gen);
    node.append(m.ex && m.ex.length ? exampleRow(m.ex, (vals) => { set(exampleOf(m, vals)); run(); }) : '', ...rows,
      // ((2.2.1, FX-G) f(x) of the numerical tools: its log is log10, the calculator's log(x) the natural one: said under the fields)
      m.fx ? el('div', { class: 'form-hint', 'data-fxlog': '1', text: 'log = ' + T('t.common-logarithm-base-10.f827ff', 'Common logarithm (base 10)', '常用対数（底は 10）') }) : '', msg, out, m.hint ? el('div', { class: 'form-hint', text: m.hint }) : '');
    return { node, run, get, set: (v) => { set(v); run(); }, ins };
  }
  // ((D-146) the second net: showN writes no such word any more, it throws REAL.noValue)
  // ((2.0.0, the review of 12-07 14:38, 5) Infinity or NaN anywhere in what a mode would show (the words of JavaScript: shown values use ∞)
  function hasNonFinite(r) {
    const bad = (t) => /(^|[^A-Za-z])-?(Infinity|NaN)(?![A-Za-z])/.test(String(t == null ? '' : t));
    const txt = (x) => (x instanceof Node ? x.textContent : x);
    if ([r.ans, r.sub, r.note, r.answer, r.copy].some((x) => bad(txt(x)))) return true;
    if ((r.steps || []).some((x) => bad(txt(x)))) return true;
    if (r.table && [r.table.head || []].concat(r.table.rows || []).some((row) => (row.cells || row || []).some((c) => bad(txt(c))))) return true;
    return (r.blocks || []).some((b) => b instanceof Node && bad(b.textContent));
  }
  // ((2.2.1, S4 of handoff/plan/one-parser-221.md) what is typed in the numerical tools, read by the one parser (QalcCore.fx): the text for the engine (.src) and
  // the tree of that text (.tree), from which the tool works out its own values: what is drawn, what the engine works out and what the calculator reads are one.
  // log is the common logarithm (log10), said under the fields. null: nothing typed
  const fxUnknown = (w) => SetErr('t.not-known-here.56a8fe', 'Not known here: {0}', 'ここでは使えません：{0}', A.toDisplay ? A.toDisplay(w) : w);
  const fxBad = (t) => SetErr('t.not-understood-at.6db5f9', 'Not understood at “{0}”', '「{0}」の部分を読み取れません', clipT(t, 8));
  function readTyped(src, vars, most) {
    const typed = String(src), s = A.normalizeExpr ? A.normalizeExpr(NUMS.withoutGroups(typed, numFormat())) : toEng(typed);
    if (s.length > most) throw SetErr('t.up-to-letters.c4379a', 'Up to {0} letters', '{0} 文字までです', most);
    const r = window.QalcCore.fx.readOf(s, vars);
    if (r && !r.tree) throw fxBad(r.text || typed.trim());
    return r;
  }
  // a function of x (and y …) for the tables and the charts: the computer's own numbers (the answer itself is the engine's)
  const fxWhole = (x) => Number.isInteger(x);
  const NO = () => NaN; // none-ok: what lift() takes for "no number"; it never leaves it
  const FX_LANCZOS = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  function fxFactorial(n, step = 1) { let r = 1; for (let k = n; k > 1 && r < Infinity; k -= step) r *= k; return r; }
  function fxGamma(z) {
    if (fxWhole(z)) return z > 0 ? fxFactorial(z - 1) : NO();
    if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * fxGamma(1 - z));
    const t = z + 6.5; // num-ok: draw (Lanczos, 15 digits)
    return Math.sqrt(2 * Math.PI) * Math.pow(t, (z - 0.5) / 2) * Math.exp(-t) * Math.pow(t, (z - 0.5) / 2) * FX_LANCZOS.reduce((s, c, i) => s + (i ? c / (z - 1 + i) : c), 0);
  }
  const fxRounded = (x) => Math.sign(x) * Math.floor(Math.abs(x) + 0.5); // (a half away from 0)
  // (b in a a whole number of times, but for the last digits of the computer's numbers: x rem (x/2590) is 0)
  const fxDivides = (a, b) => { const q = a / b; return Math.abs(q - Math.round(q)) <= 1e-15 * Math.abs(q); };
  // ((2.3.0, NG-825) what is left of a number of 16 digits after whole turns, or whole times b, are taken out of it: nothing when it is 10^9 of them or more, so there is no value.
  // 7³³ rem 1.7 was 0, without a word, and is 0.2. Whole numbers the computer has exactly stay: 10^15 mod 7. b too large for it, 2 mod e^950, was 0)
  const FX_TURNS = 1e9, fxTurn = (f) => (x) => (Math.abs(x) < FX_TURNS ? f(x) : NO());
  const fxLeft = (f) => (a, b) => (Number.isFinite(b) && Math.abs(a / b) < FX_TURNS || (Number.isSafeInteger(a) && Number.isSafeInteger(b)) ? (fxDivides(a, b) ? 0 : f(a, b)) : NO());
  // the functions by the names of the engine, as write.ts writes them, with how many values they take. Each gives a number, or REAL.NONE where it has no value
  // (core/src/real.ts, D-146: never NaN, 0 or false); those of fxLarge may be too large for the computer's numbers (∞), which is not "no value"
  const fxAll = (o, large) => Object.freeze(Object.fromEntries(Object.keys(o).map((k) => [k, REAL.lift(o[k], large)])));
  const fxFactorialOf = (x, step) => (fxWhole(x) && x >= 0 ? fxFactorial(x, step) : NO());
  const FX_ONE = Object.freeze(Object.assign({}, fxAll({
    sin: fxTurn(Math.sin), cos: fxTurn(Math.cos), tan: fxTurn(Math.tan), sec: fxTurn((x) => 1 / Math.cos(x)), csc: fxTurn((x) => 1 / Math.sin(x)), cot: fxTurn((x) => 1 / Math.tan(x)),
    tanh: Math.tanh, sech: (x) => 1 / Math.cosh(x), csch: (x) => 1 / Math.sinh(x), coth: (x) => 1 / Math.tanh(x),
    sin1: Math.asin, cos1: Math.acos, tan1: Math.atan, sec1: (x) => Math.acos(1 / x), csc1: (x) => Math.asin(1 / x), cot1: (x) => Math.atan(1 / x),
    sinh1: Math.asinh, cosh1: Math.acosh, tanh1: Math.atanh, sech1: (x) => Math.acosh(1 / x), csch1: (x) => Math.asinh(1 / x), coth1: (x) => Math.atanh(1 / x),
    ln: Math.log, log10: Math.log10, lg: Math.log10, log2: Math.log2, lb: Math.log2, sqrt: Math.sqrt, cbrt: Math.cbrt,
    abs: Math.abs, floor: Math.floor, ceil: Math.ceil, round: fxRounded, trunc: Math.trunc, int: Math.trunc, sgn: Math.sign
  }, false), fxAll({ sinh: Math.sinh, cosh: Math.cosh, exp: Math.exp, exp2: (x) => Math.pow(2, x), exp10: (x) => Math.pow(10, x), gamma: fxGamma, factorial: (x) => fxFactorialOf(x) }, true)));
  const FX_TWO = fxAll({
    log: (x, b) => Math.log(x) / Math.log(b), atan2: (y, x) => Math.atan2(y + 0, x + 0), mod: fxLeft((a, b) => a - b * Math.floor(a / b)), rem: fxLeft((a, b) => a % b), round: (x, n) => fxRounded(x * 10 ** n) / 10 ** n,
    root: (x, n) => (!fxWhole(n) || n <= 0 ? NO() : x < 0 ? (n % 2 ? -Math.pow(-x, 1 / n) : NO()) : Math.pow(x, 1 / n))
  }, false);
  const FX_MANY = Object.freeze({ max: REAL.lift(Math.max), min: REAL.lift(Math.min), gcd: REAL.gcd, lcm: REAL.lcm });
  const FX_BIG = Object.freeze({ k: 1000, M: 1000000 });
  const fxHas = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  // arcsin, asin, arsinh, asinh: the inverse of sin, sinh
  const fxInverse = (name) => { const p = ['arc', 'ar', 'a'].find((q) => name.startsWith(q) && fxHas(FX_ONE, name.slice(q.length) + '1')); return p ? name.slice(p.length) + '1' : name; };
  // the value of a tree that was written for the engine: names, numbers, brackets, × / + − ^, calls (each other form is written with these: 5%, 7 mod 3, 30°)
  function fxValue(n, vars, typed) {
    const unknown = (w) => { throw fxUnknown(w); }, bad = (t) => { throw fxBad(t || typed); };
    const go = (x) => fxValue(x, vars, typed), R = REAL;
    switch (n.k) {
      case 'num': { const v = Number(n.text.replace('−', '-')); if (v !== v) bad(n.text); return () => v; } // num-ok: draw
      case 'name': {
        const name = n.name;
        if (vars.includes(name)) return (at) => at[name];
        const v = name === 'pi' || name === 'π' ? Math.PI : name === 'e' && n.as === 'const' ? Math.E : name === 'deg' ? Math.PI / 180 : null;
        return v === null ? unknown(name) : () => v;
      }
      case 'group': return go(n.x);
      case 'neg': { const a = go(n.x); return (at) => R.neg(a(at)); }
      case 'pow': { const a = go(n.base), b = go(n.exp); return (at) => R.pow(a(at), b(at)); }
      case 'prod': {
        // (2k, 3M: thousands and millions right after a number, as the engine takes them, and 2k² is (2k)²)
        const big = (v) => (n.side && v.k === 'name' && v.as === 'word' && !vars.includes(v.name) && fxHas(FX_BIG, v.name) ? FX_BIG[v.name] : 0), L = [];
        n.x.forEach((q, i) => {
          const pow = q.v.k === 'pow', b = i && n.x[i - 1].v.k === 'num' ? big(pow ? q.v.base : q.v) : 0;
          if (!b) { L.push({ op: q.op, v: go(q.v) }); return; }
          const a = L.pop(), e = pow ? go(q.v.exp) : null;
          L.push({ op: a.op, v: e ? (at) => R.pow(R.mul(a.v(at), b), e(at)) : (at) => R.mul(a.v(at), b) });
        });
        return L.reduce((a, q) => (a === null ? q.v : q.op === '×' ? (at) => R.mul(a(at), q.v(at)) : q.op === '/' ? (at) => R.div(a(at), q.v(at)) : bad()), null);
      }
      case 'sum': return n.x.map((q) => ({ minus: q.sign === '−', v: go(q.v) })).reduce((a, q) => (a === null ? (q.minus ? (at) => R.neg(q.v(at)) : q.v) : q.minus ? (at) => R.sub(a(at), q.v(at)) : (at) => R.add(a(at), q.v(at))), null);
      case 'post': {
        const a = go(n.x), step = n.op.length;
        return /^!+$/.test(n.op) ? (at) => R.lift((v) => fxFactorialOf(v, step), true)(a(at)) : bad(n.op);
      }
      case 'call': {
        const name = fxInverse(n.name), a = n.args.flatMap((x) => (x.k === 'matrix' && fxHas(FX_MANY, name) ? x.rows.flat() : [x])).map(go), // (max([1, x]))
          v = a.length === 1 && fxHas(FX_ONE, name) ? FX_ONE[name] : null, w = a.length === 2 && fxHas(FX_TWO, name) ? FX_TWO[name] : null, l = a.length && fxHas(FX_MANY, name) ? FX_MANY[name] : null;
        return v ? (at) => v(a[0](at)) : w ? (at) => w(a[0](at), a[1](at)) : l ? (at) => l(...a.map((f) => f(at))) : unknown(n.name);
      }
      default: return bad();
    }
  }
  // vars: the names; the function takes them as { x: … } and gives a number or QalcCore.real.NONE (isNone, need)
  const fxParse = (src, vars) => { const v = vars || ['x'], r = readTyped(src, v, 200); return r && fxValue(r.tree, v, String(src).trim()); };
  const engFx = (src, vars) => { const r = readTyped(src, vars || ['x'], 200); return r ? r.src : ''; };
  // a tool of modes (kept: { m: the mode, v: { mode: its values } })
  function modeTool(id, title, modes, arg) {
    const p = toolPanel(id, title, (p) => {
      const sv = kept(id) || {};
      let cur = modes.some((m) => m.k === sv.m) ? sv.m : modes[0].k;
      const vals = Object.assign({}, sv.v || {});
      const chips = el('div', { class: 'it-ex it-modes', role: 'tablist', 'aria-label': T('t.calculations.05d27d', 'Calculations', '計算') });
      // ((2.2.1, the owner's choice C) seven calculations or more in one choice: up to 15 chips took six rows, and the answer was out of sight
      const pick = modes.length >= 7 ? el('select', { class: 'it-in it-mode-pick', 'aria-label': T('t.calculations.05d27d', 'Calculations', '計算') }, ...modes.map((m) => el('option', { value: m.k, text: m.label }))) : null;
      // (its letters as small as the longest name that is chosen needs, down to 70 %: "Gleitender Durchsc" at 200 %; a choice cannot be broken into two lines)
      const fitPick = () => { pick.style.fontSize = ''; const o = pick.selectedOptions[0], c = getComputedStyle(pick), fs = parseFloat(c.fontSize), room = pick.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight) - 22; if (!o || !(room > 0)) return; const g = document.createElement('canvas').getContext('2d'); g.font = c.fontWeight + ' ' + fs + 'px ' + c.fontFamily; const w = g.measureText(o.text).width; if (w > room) pick.style.fontSize = Math.max(0.7, Math.floor(room / w * 100) / 100) + 'em'; }; // num-ok: draw
      if (pick) { pick.addEventListener('change', () => { A.vibrate(); showMode(pick.value); }); window.QC.ui.onSize(pick, fitPick); }
      const area = el('div');
      const built = {};
      const save = () => keep(id, { m: cur, v: vals });
      const showMode = (k, st) => {
        cur = k;
        if (pick) { pick.value = k; fitPick(); }
        for (const c of chips.children) { const on = c.dataset.k === k; c.classList.toggle('on', on); c.setAttribute('aria-selected', String(on)); }
        if (!built[k]) { const m = modes.find((x) => x.k === k); built[k] = form(id, m, vals[k] || {}, (v) => { vals[k] = v; save(); }); area.append(built[k].node); }
        for (const kk of Object.keys(built)) built[kk].node.hidden = kk !== k;
        if (st) built[k].set(st); else built[k].run();
        save();
      };
      if (!pick) for (const m of modes) chips.append(A.tapButton({ class: 'chip it-mode', type: 'button', role: 'tab', 'data-k': m.k, text: m.label }, () => showMode(m.k)));
      p.body.append(el('div', { class: 'it-tool' }, pick || (modes.length > 1 ? chips : ''), area));
      p.showMode = showMode;
      p.setState = (st) => showMode(modes.some((m) => m.k === st.m) ? st.m : cur, st.v || null);
      p.mode = () => cur;
      p.last = () => (built[cur] ? built[cur].node._last : null);
      p.err = () => (built[cur] ? built[cur].node._err : '');
      showMode(cur);
    });
    if (arg && arg.state && p.setState) p.setState(arg.state);
    return p;
  }
  // ------------------------------------------------------------ a chart of lines and points, one for all the numerical tools
  // ((2.6.0, the review on pictures with long examples, D-275) four tools each had their own copy, with a fixed margin of 38 px: "2,293,014" was cut to "293,014", the name of the axis
  // lay on the curve, a curve that left the picture ran on along its top as if it were level, and both ends of an axis of 12.345671 to 12.345678 said "12.3".)
  // the texts for both ends of an axis: as few digits as tell them apart and place them to a hundredth of its length; past 11 letters with a power of ten
  function axisLabels(lo, hi) {
    const at = (x, d) => showN(x, d).replace(/^≈ /, ''), ok = (x, d) => Math.abs(Number(x.toPrecision(d)) - x) <= (hi - lo) * 0.01; // num-ok: draw
    let d = 3;
    while (d < 12 && !(ok(lo, d) && ok(hi, d) && at(lo, d) !== at(hi, d))) d++;
    const sci = (x) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return at(m, d) + '×10' + String(e).replace('-', '−').replace(/[−\d]/g, (c) => '⁰¹²³⁴⁵⁶⁷⁸⁹⁻'['0123456789−'.indexOf(c)]); };
    return [lo, hi].map((x) => { const r = Number(x.toPrecision(d)), t = at(r, d); return Array.from(t).length > 11 && Math.abs(r) >= 1e9 ? sci(r) : t.replace(/ × 10\^([−\d]+)$/, (z, e) => '×10' + e.replace(/[−\d]/g, (c) => '⁰¹²³⁴⁵⁶⁷⁸⁹⁻'['0123456789−'.indexOf(c)])); }); // num-ok: draw
  }
  // the parts of a line between the heights lo and hi (it leaves the picture and comes back, and is not drawn along its edge)
  function lineParts(pts, lo, hi) {
    const out = [];
    let cur = null;
    for (let i = 1; i < pts.length; i++) {
      const [p, q] = [pts[i - 1], pts[i]], dy = q[1] - p[1];
      let t0 = 0, t1 = 1;
      if (dy === 0) { if (p[1] < lo || p[1] > hi) { cur = null; continue; } } else {
        const a = (lo - p[1]) / dy, b = (hi - p[1]) / dy;
        t0 = Math.max(0, Math.min(a, b)); t1 = Math.min(1, Math.max(a, b));
        if (!(t0 < t1)) { cur = null; continue; }
      }
      const P = (t) => [p[0] + (q[0] - p[0]) * t, p[1] + dy * t];
      if (!cur || t0 > 0) { cur = [P(t0)]; out.push(cur); }
      cur.push(P(t1));
      if (t1 < 1) cur = null;
    }
    return out;
  }
  // the names of the lines in a row under a picture, each after a piece of its line; the height they take
  function chartLegend(s, W, y, items) {
    let lx = 8, ly = y + 12, h = y + 18;
    for (const it of items) {
      const w = 20 + txtW(it.label, 10) + 10;
      if (lx + w > W - 4 && lx > 8) { lx = 8; ly += 14; h += 14; }
      s.append(it.box ? svg('rect', { x: lx, y: ly - 9, width: 10, height: 10, rx: 2, class: it.cls + ' key' }) : svg('line', { x1: lx, x2: lx + 14, y1: ly - 4, y2: ly - 4, class: it.cls }), svg('text', { x: lx + (it.box ? 14 : 18), y: ly, class: 'it-ch-t' }, it.label));
      lx += w;
    }
    return h;
  }
  // series: [{ pts, c, label, marks, noline, dots, dash, bad, cls, big, r }]; o: { x0, x1, y0, y1, pad: 'y' | 'xy', xl, yl, hlines: [{ y, label, cls }], bars, fill: [polygon], h, aria, kp }
  function chart(series, o) {
    o = o || {};
    const W = o.w || 320, B = 22, all = series.flatMap((s) => s.pts), one = series.filter((s) => s.marks && s.noline && s.pts.length === 1).map((s) => s.pts[0]);
    if (!all.length) return '';
    const of = (k, f, pts) => f(...pts.map((p) => p[k])), hy = (o.hlines || []).map((h) => [0, h.y]);
    let x0 = o.x0 !== undefined ? o.x0 : of(0, Math.min, all), x1 = o.x1 !== undefined ? o.x1 : of(0, Math.max, all);
    let y0 = o.y0 !== undefined ? of(1, Math.min, one.concat(hy, [[0, o.y0]])) : of(1, Math.min, all.concat(hy)), y1 = o.y1 !== undefined ? of(1, Math.max, one.concat(hy, [[0, o.y1]])) : of(1, Math.max, all.concat(hy));
    if (!(Number.isFinite(y0) && Number.isFinite(y1))) return '';
    if (x1 === x0) { x0 -= o.x0 === undefined ? 1 : 0; x1 += 1; }
    if (y1 - y0 < 1e-12 * Math.max(1, Math.abs(y1))) { y0 -= o.y0 === undefined && y0 !== 0 ? 1 : 0; y1 += 1; }
    if (o.pad) { const px = (x1 - x0) * 0.08, py = (y1 - y0) * (o.pad === 'xy' ? 0.08 : 0.06); if (o.pad === 'xy') { x0 -= px; x1 += px; } if (o.y0 === undefined) y0 -= py; if (o.y1 === undefined) y1 += py; }
    const [b0, b1] = axisLabels(y0, y1), [a0, a1] = axisLabels(x0, x1), L = Math.max(26, Math.ceil(Math.max(txtW(b0, 10), txtW(b1, 10))) + 6), top = o.yl ? 24 : 10;
    const side = Math.max(0, ...(o.hlines || []).map((h) => (h.label ? Math.ceil(txtW(h.label, 10)) + 4 : 0))), PR = W - 8 - side, Hh = (o.h || 180) + (o.yl ? 12 : 0);
    const X = (x) => L + (x - x0) / (x1 - x0) * (PR - L), Y = (y) => Hh - B - (y - y0) / (y1 - y0) * (Hh - B - top), inside = (p) => p[1] >= y0 - (y1 - y0) * 1e-9 && p[1] <= y1 + (y1 - y0) * 1e-9 && p[0] >= x0 - (x1 - x0) * 1e-9 && p[0] <= x1 + (x1 - x0) * 1e-9;
    const d = (pts) => pts.map((p, k) => (k ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join(' '); // num-ok: draw
    const s = svg('svg', { viewBox: `0 0 ${W} ${Hh}`, width: W, height: Hh, class: 'it-chart', role: 'img', 'aria-label': o.aria || T('t.chart.66c773', 'Chart', 'グラフ') });
    for (const p of o.fill || []) s.append(svg('path', { d: d(p) + 'Z', class: 'it-ch-fill' }));
    s.append(svg('line', { x1: L, y1: Hh - B, x2: PR + 2, y2: Hh - B, class: 'it-ch-ax' }), svg('line', { x1: L, y1: top - 4, x2: L, y2: Hh - B, class: 'it-ch-ax' }));
    if (y0 < 0 && y1 > 0) s.append(svg('line', { x1: L, x2: PR + 2, y1: Y(0), y2: Y(0), class: 'it-ch-h' }));
    for (const b of o.bars || []) s.append(svg('rect', { x: X(b[0]) - b[2] / 2, y: Y(b[1]), width: b[2], height: Math.max(0, Y(y0 < 0 ? 0 : y0) - Y(b[1])), class: 'it-mg-bar' + (b[3] ? ' ' + b[3] : '') }));
    for (const h of o.hlines || []) s.append(svg('line', { x1: L, x2: PR + 2, y1: Y(h.y), y2: Y(h.y), class: 'it-ch-h ' + (h.cls || '') }));
    const color = (sr, i) => 'c' + (sr.c !== undefined ? sr.c : i);
    series.forEach((sr, i) => {
      if (sr.pts.length > 1 && !sr.noline && !sr.dots) for (const part of lineParts(sr.pts, y0, y1)) s.append(svg('path', { d: d(part), class: 'it-ch-l ' + color(sr, i) + (sr.dash ? ' it-ml-dash' : '') }));
      if (sr.marks || sr.dots) sr.pts.forEach((p, k) => { if (inside(p)) s.append(svg('circle', { cx: X(p[0]).toFixed(1), cy: Y(p[1]).toFixed(1), r: sr.r || (sr.dots ? 1.6 : sr.noline && sr.pts.length === 1 ? 4 : 3), class: (o.kp ? 'it-ml-p k' + (sr.cls ? sr.cls[k] : sr.c !== undefined ? sr.c : i) + (sr.big ? ' big' : '') : 'it-ch-d ' + color(sr, i)) + (sr.bad && sr.bad[k] ? ' bad' : '') })); }); // num-ok: draw
    });
    // the words last, over the lines
    const t = (x, y, text, anchor) => svg('text', { x, y, 'text-anchor': anchor || 'start', class: 'it-ch-t' }, text);
    s.append(t(L - 3, top + 4, b1, 'end'), t(L - 3, Hh - B, b0, 'end'), t(L, Hh - 6, a0), t(PR, Hh - 6, a1, 'end'));
    if (o.xl) s.append(t((L + PR) / 2, Hh - 6, o.xl, 'middle'));
    if (o.yl) s.append(t(Math.max(2, L - 3 - txtW(o.yl, 10)), 10, o.yl));
    // (the names of the level lines at their right, moved apart when they are close)
    const hl = (o.hlines || []).filter((h) => h.label).map((h) => ({ h, y: Y(h.y) + 3 })).sort((a, b) => a.y - b.y);
    hl.forEach((x, k) => { if (k && x.y - hl[k - 1].y < 11) x.y = hl[k - 1].y + 11; s.append(t(PR + 5, x.y.toFixed(1), x.h.label)); }); // num-ok: draw
    const named2 = series.map((sr, i) => ({ label: sr.label, cls: 'it-ch-l ' + color(sr, i) + (sr.dash ? ' it-ml-dash' : '') })).filter((x) => x.label);
    if (named2.length) { const h2 = chartLegend(s, W, Hh, named2); s.setAttribute('viewBox', `0 0 ${W} ${h2}`); s.setAttribute('height', String(h2)); }
    return el('div', { class: 'it-tw' }, s);
  }
  window.QIT.h = { A: () => A, T, TC, TF, el, exam, field, signRow, exampleRow, block, fold, table, rowPick, codeBlock, msgEl, answerBar, valueFor, oneLine, svg, num, keep, kept,
    toolPanel, moments, readTyped, fxParse, engFx, SetErr, errText, clipT, wrapT, engOpts, eng, qty, pcmNum, tapeControls, txtW, nodeHW, nodeShape, diaFit, diaZoomCtl, diaCW, diaLayout, diaRoute, stepsFold, lines, numIn, realIn, countIn, unitKey, FR, NUMS, numFormat, toEng, numParts, oneOrMore, joinDigits, numList, exampleOf,
    show, showN, form, modeTool, EXT, chart, chartLegend, axisLabels, lineParts };

  // the number of an answer, which ans and #n of its line take (|{1, 2, 3}| is 3, 1 (true) is 1, as the engine has 1 < 2), or undefined: a set, a table (NG-735)
  const oneNum = (v) => (v === true ? '1' : v === false ? '0' : /^\d{1,15}$/.test(String(v)) ? String(v) : undefined);
  window.QIT.calc = function (kind, expr, api, dry) {
    A = api;
    const x = String(expr).trim();
    if (kind === 'sets') {
      const vars = kept('setvars') || {};
      const m = /^([\p{L}_][\p{L}\p{N}_]*)\s*[=＝]\s*(.+)$/u.exec(x);
      const defsText = setVarsText();
      if (m && !/[=＝]/.test(m[2])) {
        // a set defined: kept for the next expressions
        const tree = setParse(m[2]);
        const said = [], v = setEval(tree, setDefs(defsText).defs, [], { none: said, push() { } }); // (of what is said, a condition with no value)
        if (!isSet(v)) throw SetErr('t.needs-a-set.9b79d8', '{0} needs a set', '{0} には集合が必要です', m[1]);
        vars[m[1]] = setText(v) === '∅' ? '{}' : setText(v);
        if (!dry) keep('setvars', vars); // (not by the preview)
        return { tool: 'sets', input: x, answer: m[1] + ' = ' + setText(v), state: { defs: setVarsText(), ex: m[1] }, note: /^\s*\{[^{}]*\}\s*$/.test(m[2]) ? T('t.a-set-for-a-vector.8f9371', 'A set (for a vector, [ ])', '集合として（ベクトルは [ ]）') : said.join(' ') };
      }
      const tree0 = setParse(x);
      const said = [], v = setEval(tree0, setDefs(defsText).defs, [], { none: said, push() { } }); // (of what is said, a condition with no value)
      const N = nameLits(tree0, defsText), names = setNames(N.tree).filter((n) => n !== 'U');
      // with the decimal comma (German, …) “1,5” in { } is two elements: said
      const note = A.commaMode() && /\{[^{}]*\d,\d[^{}]*\}/.test(x) ? T('t.in-separates-the-elements.2b514c', 'In { }, “,” separates the elements', '{ } の中の「,」は要素の区切りです') : said.join(' ');
      return { tool: 'sets', input: x, answer: setText(v), note, value: oneNum(v), state: { defs: N.defs, ex: N.defs !== defsText ? setShow(N.tree) : x }, mini: names.length >= 2 && names.length <= 3 ? { kind: 'venn', defs: N.defs, tree: N.tree } : null };
    }
    if (kind === 'logic') {
      const tree = logParse(x), bits = logBits(tree);
      if (bits) return { tool: 'logic', input: x, answer: bits.out, state: { ex: x, arg: '' } };
      const tb = logTable(tree), all = tb.rows.every((r) => r.y), none = tb.rows.every((r) => !r.y);
      // only 0 and 1 (no names): the value itself
      if (!tb.vars.length) return { tool: 'logic', input: x, answer: all ? T('t.1-true.b3b6a8', '1 (true)', '1（真）') : T('t.0-false.724b44', '0 (false)', '0（偽）'), value: oneNum(all), state: { ex: x, arg: '' } };
      const ans = all ? T('t.always-true-a-tautology.290500', 'Always true (a tautology)', '恒真式（いつも真）') : none ? T('t.always-false-a-contradiction.9a4c96', 'Always false (a contradiction)', '恒偽式（いつも偽）') : TF('t.true-in-of-rows.7b585c', 'True in {0} of {1} rows', '{1} 行のうち {0} 行で真', tb.ones.length, tb.rows.length);
      // the small strip of the rows up to 6 names (64 rows)
      return { tool: 'logic', input: x, answer: ans, state: { ex: x, arg: '' }, mini: tb.rows.length <= 64 ? { kind: 'truth', n: tb.rows.length, ones: tb.ones, vars: tb.vars } : null };
    }
    throw new Error('no kind ' + kind);
  };
  // ((2.3.1, the gate of the history, D-189) what a line of sets or of logic answers when it is opened again: from its state alone, as it was saved and read
  window.QIT.again = function (kind, state, api) {
    A = api;
    if (kind === 'sets') {
      const v = setEval(setParse(state.ex), setDefs(state.defs).defs, [], { none: [], push() { } }), one = /^\s*[\p{L}_][\p{L}\p{N}_]*\s*$/u.test(state.ex);  // regex-ok: the name of a set
      return [setText(v)].concat(one ? [state.ex.trim() + ' = ' + setText(v)] : []);
    }
    const r = window.QIT.calc('logic', state.ex, api, true);
    return [r.answer];
  };
  // the small picture of a line: a Venn diagram of 2 or 3 sets, or the rows of a truth table (true filled)
  window.QIT.mini = function (m, api) {
    A = api;
    if (m.kind === 'venn') {
      const D = setDefs(m.defs), names = setNames(m.tree).filter((n) => n !== 'U');
      const pic = venn(names, D.defs, m.tree, setEval(m.tree, D.defs, []));
      pic.classList.add('it-mini');
      return pic;
    }
    if (m.kind === 'truth') {
      const box = el('span', { class: 'it-mini-tt', role: 'img', 'aria-label': TF('t.true-in-of-rows.7b585c', 'True in {0} of {1} rows', '{1} 行のうち {0} 行で真', m.ones.length, m.n) });
      for (let i = 0; i < m.n; i++) box.append(el('span', { class: 'it-mini-c' + (m.ones.indexOf(i) >= 0 ? ' on' : ''), title: (m.vars || []).map((x, k) => x + '=' + ((i >> (m.vars.length - 1 - k)) & 1)).join(' ') }));
      return box;
    }
    return null;
  };
  window.QIT.errText = (e, api) => { A = api; return errText(e); };
})();
