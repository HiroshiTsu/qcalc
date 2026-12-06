'use strict';
/* QCalc 2.0.0 — the tools of IT and computing (sets, logic, automata …), read when one of them is opened (app.js: openIT).
 * What they use of the page (texts, panels, the engine …) is given to open() each time (A). The examples are QCalc's own. */
(function () {
  let A = null; // the page's helpers (app.js: itApi)
  const tools = {};
  window.QIT = {
    open(id, arg, api) { A = api; const f = tools[id]; if (!f) throw new Error('no tool ' + id); return f(arg); },
    // (for the tests: the pure parts, without a page)
    _: {}
  };
  const T = (en, ja) => A.tr(en, ja);
  const TF = (en, ja, ...p) => A.trf(en, ja, ...p);
  const el = (...a) => A.el(...a);
  const exam = () => A.sym() === 'exam';

  // ------------------------------------------------------------ shared parts of the panels
  // a field: [label row, input]; multi: a textarea
  function field(label, value, o) {
    o = o || {};
    const inp = el(o.multi ? 'textarea' : 'input', { class: 'it-in' + (o.multi ? ' it-multi' : ''), autocapitalize: 'off', autocomplete: 'off', spellcheck: 'false',
      inputmode: o.mode || 'text', placeholder: o.ph || '', 'aria-label': label, rows: o.multi ? String(o.rows || 3) : undefined });
    inp.value = value || '';
    const row = el('label', { class: 'it-field' + (o.multi ? ' it-field-multi' : '') }, el('span', { class: 'it-lbl', text: label }), inp);
    return [row, inp];
  }
  // a row of buttons that put a sign into an input (at the caret)
  function signRow(inp, signs, after) {
    return el('div', { class: 'it-signs', role: 'group', 'aria-label': T('Signs', '記号') }, ...signs.map(([sign, label]) => A.tapButton({ class: 'chip it-sign', type: 'button', text: sign, 'aria-label': label || sign }, () => {
      const a = inp.selectionStart === null ? inp.value.length : inp.selectionStart, b = inp.selectionEnd === null ? a : inp.selectionEnd;
      const ins = sign === '( )' ? '()' : sign === '¯' ? 'ᶜ' : sign;
      inp.value = inp.value.slice(0, a) + ins + inp.value.slice(b);
      const c = a + (sign === '( )' ? 1 : ins.length);
      inp.focus(); inp.setSelectionRange(c, c);
      inp.dispatchEvent(new Event('input', { bubbles: true }));
      if (after) after();
    })));
  }
  // examples to try (chips): [label, values for the inputs]
  function exampleRow(items, put) {
    return el('div', { class: 'it-ex' }, el('span', { class: 'it-ex-l', text: T('Try:', '例：') }),
      ...items.map(([label, v]) => A.tapButton({ class: 'chip it-ex-b', type: 'button', text: label }, () => put(v))));
  }
  // a block of the answer: a title and its content
  function block(title, ...kids) { return el('section', { class: 'it-block' }, title ? el('h3', { class: 'it-h', text: title }) : null, ...kids); }
  // a part that can be opened (the steps, the code)
  function fold(title, open, ...kids) { const d = el('details', { class: 'it-fold' }, el('summary', { text: title }), ...kids); if (open) d.open = true; return d; }
  function table(head, rows, o) {
    o = o || {};
    const t = el('table', { class: 'tool-tbl it-tbl' + (o.cls ? ' ' + o.cls : '') });
    if (head) t.append(el('thead', {}, el('tr', {}, ...head.map((h) => el('th', typeof h === 'object' && h && !(h instanceof Node) ? h : { text: String(h) })))));
    const tb = el('tbody');
    for (const r of rows) tb.append(el('tr', r.cls ? { class: r.cls } : {}, ...(r.cells || r).map((c) => (c instanceof Node ? el('td', {}, c) : el('td', typeof c === 'object' && c ? c : { text: String(c) })))));
    t.append(tb);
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
      try { A.store.set('qalc.it.code', k); } catch (e) { }
    };
    for (const [k, label] of langs) chips.append(A.tapButton({ class: 'chip it-code-chip', type: 'button', role: 'tab', 'data-k': k, text: label }, () => pick(k)));
    const copy = A.tapButton({ class: 'btn it-copy', type: 'button', text: T('Copy', 'コピー') }, () => { A.copyText(box.textContent); A.toast(T('Copied', 'コピーしました'), 1200); });
    const want = A.store.get('qalc.it.code', '');
    pick(langs.some((x) => x[0] === want) ? want : langs[0][0]);
    return el('div', { class: 'it-codebox' }, chips, box, copy);
  }
  const msgEl = () => el('div', { class: 'geo-msg it-msg', role: 'alert' });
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
  const keep = (k, o) => { try { A.store.set('qalc.it.' + k, o); } catch (e) { } };
  const kept = (k) => { try { return A.store.get('qalc.it.' + k, null); } catch (e) { return null; } };
  // a tool's panel: built once, then shown again with what it had
  function toolPanel(id, title, build) { return A.panel('it-' + id, title, build); }

  // ================================================================ 1. sets
  // Values: a set is { set: Map(key → element) }, an element { k, t } (k: the key that makes it the same, t: as written), a number or
  // a truth value. Elements: numbers, words, and (made by the operations) sets and pairs.
  const SET_MAX = 2000, POW_MAX = 12, PROD_MAX = 2000;
  // (an error to show: its English and Japanese texts with {0} … for the parts, translated when shown: errText)
  const SetErr = (en, ja, ...p) => { const e = new Error(en); e.en = en; e.ja = ja; e.p = p; e.user = true; return e; };
  const errText = (e) => (e && e.user ? TF(e.en, e.ja, ...(e.p || [])) : T('Not understood', '読めません'));
  function elemOf(t) {
    t = String(t).trim();
    const n = /^[−-]?\d+(?:\.\d+)?$/.test(t) ? Number(t.replace('−', '-')) : NaN;
    if (Number.isFinite(n)) return { k: 'n:' + n, t: String(n).replace('-', '−'), n };
    return { k: 's:' + t, t };
  }
  const mkSet = (elems) => { const m = new Map(); for (const e of elems) if (!m.has(e.k)) m.set(e.k, e); if (m.size > SET_MAX) throw SetErr('A set has more than {0} elements', '要素が {0} 個を超える集合です', SET_MAX); return { set: m }; };
  const setKey = (s) => '{' + sortElems(Array.from(s.set.values())).map((e) => e.k).join(',') + '}';
  function sortElems(a) {
    return a.slice().sort((x, y) => {
      const nx = x.n !== undefined, ny = y.n !== undefined;
      if (nx && ny) return x.n - y.n;
      if (nx !== ny) return nx ? -1 : 1;
      return x.t < y.t ? -1 : x.t > y.t ? 1 : 0;
    });
  }
  function setText(v) {
    if (typeof v === 'boolean') return v ? T('true', '真（正しい）') : T('false', '偽（正しくない）');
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
        const a = Number(rng[1].replace('−', '-')), b = Number(rng[2].replace('−', '-'));
        if (Math.abs(b - a) > SET_MAX) throw SetErr('A range of more than {0} numbers', '{0} 個を超える範囲です', SET_MAX);
        for (let x = a; a <= b ? x <= b : x >= b; x += a <= b ? 1 : -1) out.push(elemOf(String(x)));
        continue;
      }
      if (/^(?:…|\.\.\.?|⋯)$/.test(it)) {
        // 1, 2, …, 10: the step of the two before, up to the one after
        const p = out.length >= 2 ? [out[out.length - 2].n, out[out.length - 1].n] : null, end = items[i + 1] !== undefined ? elemOf(items[i + 1]).n : undefined;
        if (!p || p.some((x) => x === undefined) || end === undefined || p[1] === p[0]) throw SetErr('“…” needs two numbers before it and one after it (1, 2, …, 10)', '「…」の前に 2 つ、後に 1 つの数が要ります（1, 2, …, 10）');
        const step = p[1] - p[0];
        if (Math.abs((end - p[1]) / step) > SET_MAX) throw SetErr('A range of more than {0} numbers', '{0} 個を超える範囲です', SET_MAX);
        for (let x = p[1] + step; step > 0 ? x < end : x > end; x += step) out.push(elemOf(String(Math.round(x * 1e9) / 1e9)));
        continue;
      }
      if (/^\{.*\}$/.test(it)) { const s = mkSet(parseElems(it.slice(1, -1))); out.push({ k: setKey(s), t: setText(s), sub: s }); continue; }
      if (/^\(.*\)$/.test(it)) { const ps = parseElems(it.slice(1, -1)); out.push({ k: '(' + ps.map((e) => e.k).join(',') + ')', t: '(' + ps.map((e) => e.t).join(', ') + ')' }); continue; }
      if (!/^[\p{L}\p{N}_.−\-+'’]+$/u.test(it)) throw SetErr('Not an element: {0}', '要素として読めません：{0}', it);
      out.push(elemOf(it));
    }
    return out;
  }
  // the expression: tokens
  const SET_OPS = { '∪': 'or', '+': 'or', '∩': 'and', '·': 'and', '・': 'and', '−': 'diff', '-': 'diff', '\\': 'diff', 'Δ': 'xor', '△': 'xor', '⊕': 'xor', '×': 'prod' };
  function setTokens(src) {
    const out = [];
    let i = 0;
    const s = String(src).replace(/\s+/g, ' ');
    while (i < s.length) {
      const c = s[i];
      if (c === ' ') { i++; continue; }
      if (c === '{') {
        let d = 0, j = i;
        for (; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}' && --d === 0) break; }
        if (j >= s.length) throw SetErr('A “{” is not closed', '「{」が閉じていません');
        out.push({ t: 'lit', v: s.slice(i + 1, j) }); i = j + 1; continue;
      }
      if ('()|'.indexOf(c) >= 0) { out.push({ t: c }); i++; continue; }
      if (c === 'ᶜ' || c === '\'' || c === '’' || c === '¯' || c === '\u0304' || c === '\u0305') { out.push({ t: 'c' }); i++; continue; }
      if (c === '~' || c === '¬') { out.push({ t: 'pre' }); i++; continue; }
      if ('∈∉⊆⊂⊇⊃=≠⊊'.indexOf(c) >= 0) { out.push({ t: 'rel', v: c === '⊊' ? '⊂' : c }); i++; continue; }
      if (c === '∅') { out.push({ t: 'lit', v: '' }); i++; continue; }
      if (SET_OPS[c]) { out.push({ t: 'op', v: SET_OPS[c] }); i++; continue; }
      const w = /^(?:(?!ᶜ)[\p{L}_])(?:(?!ᶜ)[\p{L}\p{N}_])*|^[−-]?\d+(?:\.\d+)?/u.exec(s.slice(i)); // (ᶜ is a letter for Unicode: the complement)
      if (w) {
        const word = w[0];
        if (/^(?:P|𝒫|℘|pow)$/.test(word) && s[i + word.length] === '(') { out.push({ t: 'pow' }); i += word.length; continue; }
        if (/^(?:in)$/i.test(word)) { out.push({ t: 'rel', v: '∈' }); i += word.length; continue; }
        out.push({ t: /^[−-]?\d/.test(word) ? 'num' : 'name', v: word }); i += word.length; continue;
      }
      throw SetErr('Not understood: {0}', '読めない文字：{0}', c);
    }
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
      if (!t) throw SetErr('The expression ends too soon', '式が途中で終わっています');
      if (eat('pre')) return { op: 'c', a: post() };
      if (eat('(')) { const a = rel(); if (!eat(')')) throw SetErr('A “(” is not closed', '「(」が閉じていません'); return a; }
      if (eat('|')) { const a = uni(); if (!eat('|')) throw SetErr('A “|” is not closed', '「|」が閉じていません'); return { op: 'card', a }; }
      if (eat('pow')) { if (!eat('(')) throw SetErr('P needs ( )', 'P には ( ) が要ります'); const a = uni(); if (!eat(')')) throw SetErr('A “(” is not closed', '「(」が閉じていません'); return { op: 'pow', a }; }
      if (t.t === 'lit') { i++; return { op: 'lit', v: t.v }; }
      if (t.t === 'name') { i++; return { op: 'name', v: t.v }; }
      if (t.t === 'num') throw SetErr('A number alone is not a set: write {{0}}', '数だけでは集合になりません。{{0}} と書いてください', t.v);
      throw SetErr('Not understood here: {0}', 'ここでは読めません：{0}', t.v || t.t);
    }
    const tree = rel();
    if (i < tk.length) throw SetErr('Not understood from here: {0}', 'ここから読めません：{0}', tk[i].v || tk[i].t);
    return tree;
  }
  // the definitions, one a line: "A = {1, 2, 3}", "U = {1..10}"
  function setDefs(text) {
    const defs = new Map(), order = [];
    const lines = String(text).split(/\n|;/).map((l) => l.trim()).filter(Boolean);
    for (const l of lines) {
      const m = /^([\p{L}_][\p{L}\p{N}_]*)\s*[=＝]\s*\{(.*)\}\s*$/u.exec(l);
      if (!m) throw SetErr('Write a set as A = {1, 2, 3}: {0}', '集合は A = {1, 2, 3} のように書いてください：{0}', l);
      if (!defs.has(m[1])) order.push(m[1]);
      defs.set(m[1], mkSet(parseElems(m[2])));
    }
    return { defs, order };
  }
  function setUniverse(defs) {
    if (defs.has('U')) return { u: defs.get('U'), made: false };
    const all = [];
    for (const v of defs.values()) all.push(...v.set.values());
    return { u: mkSet(all), made: true };
  }
  const isSet = (v) => v && typeof v === 'object' && v.set instanceof Map;
  // the value of the tree; steps: [text of the part, its value] of each operation
  function setEval(tree, defs, steps) {
    const U = () => setUniverse(defs).u;
    const need = (v, what) => { if (!isSet(v)) throw SetErr('{0} needs a set', '{0} には集合が要ります', what); return v; };
    function ev(n) {
      let v;
      switch (n.op) {
        case 'name': if (!defs.has(n.v)) throw SetErr('The set {0} is not defined above', '集合 {0} が上で決められていません', n.v); return defs.get(n.v);
        case 'lit': return mkSet(parseElems(n.v));
        case 'el': return elemOf(n.v);
        case 'or': { const a = need(ev(n.a), '∪'), b = need(ev(n.b), '∪'); v = mkSet([...a.set.values(), ...b.set.values()]); break; }
        case 'and': { const a = need(ev(n.a), '∩'), b = need(ev(n.b), '∩'); v = mkSet(Array.from(a.set.values()).filter((e) => b.set.has(e.k))); break; }
        case 'diff': { const a = need(ev(n.a), '−'), b = need(ev(n.b), '−'); v = mkSet(Array.from(a.set.values()).filter((e) => !b.set.has(e.k))); break; }
        case 'xor': { const a = need(ev(n.a), 'Δ'), b = need(ev(n.b), 'Δ'); v = mkSet([...Array.from(a.set.values()).filter((e) => !b.set.has(e.k)), ...Array.from(b.set.values()).filter((e) => !a.set.has(e.k))]); break; }
        case 'c': { const a = need(ev(n.a), T('The complement', '補集合')), u = U(); v = mkSet(Array.from(u.set.values()).filter((e) => !a.set.has(e.k))); break; }
        case 'prod': {
          const a = need(ev(n.a), '×'), b = need(ev(n.b), '×');
          if (a.set.size * b.set.size > PROD_MAX) throw SetErr('The product has more than {0} pairs', '直積の組が {0} 個を超えます', PROD_MAX);
          const out = [];
          for (const x of sortElems(Array.from(a.set.values()))) for (const y of sortElems(Array.from(b.set.values()))) out.push({ k: '(' + x.k + ',' + y.k + ')', t: '(' + x.t + ', ' + y.t + ')' });
          v = mkSet(out); break;
        }
        case 'pow': {
          const a = need(ev(n.a), 'P( )'), el0 = sortElems(Array.from(a.set.values()));
          if (el0.length > POW_MAX) throw SetErr('P( ) of a set of more than {0} elements: it has 2^{1} subsets', '{0} 個を超える要素の P( ) です（部分集合は 2^{1} 個）', POW_MAX, el0.length);
          const out = [];
          for (let m = 0; m < 1 << el0.length; m++) { const s = mkSet(el0.filter((e, k) => m >> k & 1)); out.push({ k: setKey(s), t: setText(s), sub: s, size: s.set.size }); }
          out.sort((x, y) => x.size - y.size);
          v = { set: new Map(out.map((e) => [e.k, e])), ordered: true }; break;
        }
        case 'card': v = need(ev(n.a), '| |').set.size; break;
        case 'rel': {
          const a = ev(n.a), b = need(ev(n.b), n.r);
          if (n.r === '∈' || n.r === '∉') { if (isSet(a)) { const k = setKey(a); v = b.set.has(k) === (n.r === '∈'); } else v = b.set.has(a.k) === (n.r === '∈'); break; }
          need(a, n.r);
          const sub = (x, y) => Array.from(x.set.keys()).every((k) => y.set.has(k));
          v = n.r === '⊆' ? sub(a, b) : n.r === '⊂' ? sub(a, b) && a.set.size < b.set.size : n.r === '⊇' ? sub(b, a) : n.r === '⊃' ? sub(b, a) && b.set.size < a.set.size
            : n.r === '=' ? sub(a, b) && sub(b, a) : !(sub(a, b) && sub(b, a));
          break;
        }
        default: throw SetErr('?', '?');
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
      case 'name': case 'el': case 'lit': return document.createTextNode(setShow(n));
      case 'c': if (exam()) return el('span', { class: 'it-ov' }, setDom(n.a)); return span(n.a.op === 'name' || n.a.op === 'lit' ? setDom(n.a) : span('(', setDom(n.a), ')'), 'ᶜ');
      case 'card': return span('|', setDom(n.a), '|');
      case 'pow': return span('P(', setDom(n.a), ')');
      case 'rel': return span(setDom(n.a), ' ' + n.r + ' ', setDom(n.b));
      default: {
        const t = span(setDom(n.a, n.op), S[n.op], setDom(n.b, n.op + 'R'));
        const pp = parent && PREC[parent.replace(/R$/, '')];
        return pp && (PREC[n.op] < pp || (PREC[n.op] === pp && /R$/.test(parent))) ? span('(', t, ')') : t;
      }
    }
  }
  // the names of the sets in the expression, in order
  function setNames(n, out) { out = out || []; if (!n) return out; if (n.op === 'name' && out.indexOf(n.v) < 0) out.push(n.v); setNames(n.a, out); setNames(n.b, out); return out; }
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
  function venn(names, defs, tree, result) {
    const W = 320, H = names.length === 3 ? 250 : 200;
    const C = names.length === 3 ? [[120, 100], [200, 100], [160, 165]] : [[125, 100], [195, 100]];
    const R = names.length === 3 ? 66 : 70;
    const s = svg('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'it-venn', role: 'img', 'aria-label': T('Venn diagram', 'ベン図') });
    const defsEl = svg('defs');
    s.append(defsEl);
    const uni = setUniverse(defs);
    const pw = tree && setPointwise(tree, names);
    // the regions filled: an image of each region made by clipping (a region: inside the sets of its mask, outside the others)
    const id = 'v' + Math.random().toString(36).slice(2, 8);
    names.forEach((nm, k) => { defsEl.append(svg('clipPath', { id: id + 'c' + k }, svg('circle', { cx: C[k][0], cy: C[k][1], r: R }))); defsEl.append(svg('mask', { id: id + 'm' + k }, svg('rect', { x: 0, y: 0, width: W, height: H, fill: 'white' }), svg('circle', { cx: C[k][0], cy: C[k][1], r: R, fill: 'black' }))); });
    s.append(svg('rect', { x: 4, y: 4, width: W - 8, height: H - 8, rx: 6, class: 'it-v-u' }));
    if (pw) {
      for (let mask = 0; mask < 1 << names.length; mask++) {
        if (!setRegion(tree, names, mask)) continue;
        let node = svg('rect', { x: 4, y: 4, width: W - 8, height: H - 8, rx: 6, class: 'it-v-fill' });
        names.forEach((nm, k) => {
          const g = svg('g', mask >> k & 1 ? { 'clip-path': 'url(#' + id + 'c' + k + ')' } : { mask: 'url(#' + id + 'm' + k + ')' });
          g.append(node); node = g;
        });
        s.append(node);
      }
    }
    names.forEach((nm, k) => s.append(svg('circle', { cx: C[k][0], cy: C[k][1], r: R, class: 'it-v-c' })));
    // the names
    const NP = names.length === 3 ? [[62, 38], [258, 38], [160, 245]] : [[62, 36], [258, 36]];
    names.forEach((nm, k) => s.append(svg('text', { x: NP[k][0], y: NP[k][1], class: 'it-v-n', 'text-anchor': 'middle' }, nm)));
    s.append(svg('text', { x: 14, y: 22, class: 'it-v-n' }, 'U'));
    // the elements: the place of each region
    const P2 = { 1: [95, 100], 2: [225, 100], 3: [160, 100], 0: [160, 186] };
    const P3 = { 1: [92, 82], 2: [228, 82], 4: [160, 200], 3: [160, 72], 5: [122, 145], 6: [198, 145], 7: [160, 120], 0: [290, 220] };
    const P = names.length === 3 ? P3 : P2;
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
      const [x, y] = P[mask];
      const shown = list.slice(0, 6), more = list.length - shown.length;
      const lines = [];
      for (let k = 0; k < shown.length; k += 3) lines.push(shown.slice(k, k + 3));
      lines.forEach((ln, li) => {
        const t = svg('text', { x, y: y - (lines.length - 1) * 7 + li * 14, 'text-anchor': mask === 0 && names.length === 3 ? 'end' : 'middle', class: 'it-v-e' });
        ln.forEach((e, k) => { t.append(svg('tspan', { class: inRes(e) ? 'it-v-on' : '' }, (k ? ' ' : '') + clipT(e.t, 6))); });
        s.append(t);
      });
      if (more > 0) s.append(svg('text', { x, y: y + lines.length * 7 + 6, 'text-anchor': 'middle', class: 'it-v-more' }, '+' + more));
    }
    return s;
  }
  const clipT = (t, n) => (Array.from(t).length > n ? Array.from(t).slice(0, n - 1).join('') + '…' : t);
  // the code of the expression: Python, JavaScript, Java, C and Verilog (a set as the bits of U)
  function setCode(tree, defs, order) {
    const names = order.filter((n) => setNames(tree).indexOf(n) >= 0 || n === 'U');
    const lit = (n) => { try { return sortElems(Array.from(mkSet(parseElems(n.v)).set.values())); } catch (e) { return []; } };
    const pyEl = (e) => (e.n !== undefined ? String(e.n) : JSON.stringify(e.t));
    const py = (n) => {
      switch (n.op) {
        case 'name': return n.v; case 'el': return pyEl(elemOf(n.v));
        case 'lit': { const l = lit(n); return l.length ? '{' + l.map(pyEl).join(', ') + '}' : 'set()'; }
        case 'or': return '(' + py(n.a) + ' | ' + py(n.b) + ')'; case 'and': return '(' + py(n.a) + ' & ' + py(n.b) + ')';
        case 'diff': return '(' + py(n.a) + ' - ' + py(n.b) + ')'; case 'xor': return '(' + py(n.a) + ' ^ ' + py(n.b) + ')';
        case 'c': return '(U - ' + py(n.a) + ')'; case 'card': return 'len(' + py(n.a) + ')';
        case 'prod': return 'set(itertools.product(' + py(n.a) + ', ' + py(n.b) + '))';
        case 'pow': return '[set(c) for r in range(len(' + py(n.a) + ') + 1) for c in itertools.combinations(sorted(' + py(n.a) + '), r)]';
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
    catch (e) { javaText = '// ' + T('× and P( ) are not written in Java here', '× と P( ) は Java では書き出しません'); }
    // C and Verilog: each element of U a bit
    const uni = setUniverse(defs).u, ue = sortElems(Array.from(uni.set.values())), bit = new Map(ue.map((e, i) => [e.k, i]));
    const mask = (s) => { let m = 0n; for (const k of s.set.keys()) if (bit.has(k)) m |= 1n << BigInt(bit.get(k)); return m; };
    const nb = ue.length;
    const bitsOK = !/(prod|pow)/.test(JSON.stringify(tree));
    const hex = (m) => '0x' + m.toString(16).toUpperCase();
    const cx = (n) => {
      switch (n.op) {
        case 'name': return n.v; case 'el': return '((' + 'X' + ' >> ' + (bit.get(elemOf(n.v).k) ?? '?') + ') & 1)';
        case 'lit': return hex(mask(mkSet(parseElems(n.v)))) + 'ULL';
        case 'or': return '(' + cx(n.a) + ' | ' + cx(n.b) + ')'; case 'and': return '(' + cx(n.a) + ' & ' + cx(n.b) + ')';
        case 'diff': return '(' + cx(n.a) + ' & ~' + cx(n.b) + ')'; case 'xor': return '(' + cx(n.a) + ' ^ ' + cx(n.b) + ')';
        case 'c': return '(U & ~' + cx(n.a) + ')'; case 'card': return '__builtin_popcountll(' + cx(n.a) + ')';
        case 'rel': return n.r === '∈' || n.r === '∉' ? (n.r === '∉' ? '!' : '') + '((' + cx(n.b) + ' >> ' + (bit.get(elemOf(n.a.v).k) ?? 0) + ') & 1)' : n.r === '⊆' ? '((' + cx(n.a) + ' & ~' + cx(n.b) + ') == 0)' : n.r === '=' ? '(' + cx(n.a) + ' == ' + cx(n.b) + ')' : n.r === '≠' ? '(' + cx(n.a) + ' != ' + cx(n.b) + ')' : '/* ' + n.r + ' */ ((' + cx(n.a) + ' & ~' + cx(n.b) + ') == 0 && ' + cx(n.a) + ' != ' + cx(n.b) + ')';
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
    const cText = !bitsOK ? '// ' + T('× and P( ) are not written as bits', '× と P( ) はビットでは書き出しません') : nb > 64 ? '// ' + T('U has more than 64 elements: not as one uint64_t', 'U の要素が 64 個を超えるので、uint64_t 1 つでは書けません')
      : '// ' + legend + '\n' + cDefs.join('\n') + '\n' + (tree.op === 'rel' || tree.op === 'card' ? 'int' : 'uint64_t') + ' answer = ' + cx(tree) + ';';
    const vBody = bitsOK ? vx(tree) : null;
    const vText = !vBody || tree.op === 'rel' ? '// ' + T('Only ∪ ∩ − Δ ᶜ and | | are written as an assign', 'assign で書くのは ∪ ∩ − Δ ᶜ と | | だけです')
      : '// ' + legend + '\nwire [' + (nb - 1) + ':0] ' + names.concat(names.indexOf('U') < 0 ? ['U'] : []).join(', ') + ';\n' + (tree.op === 'card' ? 'wire [31:0] Y;  // $countones: SystemVerilog\n' : 'wire [' + (nb - 1) + ':0] Y;\n') + 'assign Y = ' + vBody + ';';
    const pyDefs = order.map((n) => n + ' = ' + (defs.get(n).set.size ? '{' + sortElems(Array.from(defs.get(n).set.values())).map(pyEl).join(', ') + '}' : 'set()')).concat(order.indexOf('U') < 0 && /'c'/.test(JSON.stringify(tree)) ? ['U = ' + '{' + ue.map(pyEl).join(', ') + '}'] : []);
    const jsDefs = order.map((n) => 'const ' + n + ' = new Set([' + sortElems(Array.from(defs.get(n).set.values())).map(pyEl).join(', ') + ']);').concat(order.indexOf('U') < 0 && /'c'/.test(JSON.stringify(tree)) ? ['const U = new Set([' + ue.map(pyEl).join(', ') + ']);'] : []);
    return [
      ['py', 'Python', (/(prod|pow)/.test(JSON.stringify(tree)) ? 'import itertools\n' : '') + pyDefs.join('\n') + '\nanswer = ' + py(tree)],
      ['js', 'JavaScript', '// ' + T('Set methods of ES2025 (union, intersection …)', 'ES2025 の Set のメソッド（union・intersection など）') + '\n' + jsDefs.join('\n') + '\nconst answer = ' + js(tree) + ';'],
      ['java', 'Java', javaText],
      ['c', 'C', cText],
      ['v', 'Verilog', vText]
    ];
  }
  QIT._.sets = { setParse, setEval, setDefs, setText, setShow, setRegion, setPointwise, setNames, setCode, mkSet, parseElems };
  tools.sets = function () {
    const p = toolPanel('sets', T('Sets and Venn diagrams', '集合とベン図'), (p) => {
      const sv = kept('sets') || {};
      const [rDefs, inDefs] = field(T('Sets (one a line)', '集合（1 行に 1 つ）'), sv.defs !== undefined ? sv.defs : 'U = {1..10}\nA = {1, 2, 3, 4, 5}\nB = {2, 4, 6, 8}\nC = {3, 6, 9}', { multi: true, rows: 4 });
      const [rEx, inEx] = field(T('Expression', '式'), sv.ex !== undefined ? sv.ex : '(A ∪ B) ∩ C', { ph: 'A ∪ B' });
      const signs = signRow(inEx, [['∪', T('union', '和集合')], ['∩', T('intersection', '積集合（共通部分）')], ['−', T('difference', '差集合')], ['Δ', T('symmetric difference', '対称差')],
        [exam() ? '¯' : 'ᶜ', T('complement', '補集合')], ['∈', T('is an element of', '要素である')], ['∉', T('is not an element of', '要素でない')], ['⊆', T('subset', '部分集合')], ['⊂', T('proper subset', '真部分集合')],
        ['×', T('product (pairs)', '直積')], ['P(', T('power set', 'べき集合')], ['|', T('number of elements |A|', '要素の数 |A|')], ['( )', T('parentheses', 'かっこ')], ['{', '{'], ['}', '}']]);
      const msg = msgEl();
      const out = el('div', { class: 'it-out', 'aria-live': 'polite' });
      const hint = el('div', { class: 'form-hint', text: T('The complement is taken in U (when there is no U, in the union of the sets above). ᶜ, then × and ∩, then ∪, − and Δ, from the left; ( ) changes the order. A range: {1..10}; “…”: {2, 4, …, 20}.',
        '補集合は U の中で考えます（U がないときは上の集合すべての和集合）。計算の順は ᶜ、次に × と ∩、次に ∪・−・Δ（左から）。( ) で順を変えられます。範囲：{1..10}、「…」：{2, 4, …, 20}。') });
      const run = A.debounce(() => {
        keep('sets', { defs: inDefs.value, ex: inEx.value });
        msg.textContent = ''; out.textContent = '';
        let D, tree, steps = [], v;
        try {
          D = setDefs(inDefs.value);
          if (!inEx.value.trim()) return;
          tree = setParse(inEx.value);
          v = setEval(tree, D.defs, steps);
        } catch (e) { msg.textContent = errText(e); return; }
        out.append(block(null, el('div', { class: 'it-ans' }, el('span', { class: 'it-ans-ex' }, setDom(tree)), el('span', { class: 'it-ans-eq', text: ' = ' }), el('span', { class: 'it-ans-v', text: setText(v) }))));
        if (isSet(v)) out.append(el('div', { class: 'it-note', text: TF('{0} elements', '要素の数：{0}', v.set.size) }));
        if (setUniverse(D.defs).made && JSON.stringify(tree).indexOf('"c"') >= 0) out.append(el('div', { class: 'it-note', text: T('There is no U: the complement is taken in the union of the sets above', 'U がないので、補集合は上の集合すべての和集合の中で考えました') }));
        const names = setNames(tree).filter((n) => n !== 'U');
        if (names.length >= 2 && names.length <= 3) out.append(block(T('Venn diagram', 'ベン図'), venn(names, D.defs, tree, v), el('div', { class: 'it-note', text: setPointwise(tree, names) ? T('Filled: the answer. The elements of the answer are in bold.', '塗った部分が答え。答えの要素は太字です。') : T('The elements of the answer are in bold.', '答えの要素は太字です。') })));
        else if (names.length === 1) { const other = D.order.find((n) => n !== names[0] && n !== 'U'); if (other) out.append(block(T('Venn diagram', 'ベン図'), venn([names[0], other], D.defs, tree, v), el('div', { class: 'it-note', text: T('Filled: the answer. The elements of the answer are in bold.', '塗った部分が答え。答えの要素は太字です。') }))); }
        if (steps.length > 1) out.append(fold(T('Step by step', '途中の計算'), false, table([T('Part', '部分'), T('Value', '値')], steps.map(([t, x]) => [t, setText(x)]))));
        out.append(fold(T('As code (Python, JavaScript, Java, C, Verilog)', 'コードで書く（Python・JavaScript・Java・C・Verilog）'), false, codeBlock(setCode(tree, D.defs, D.order))));
      }, 200);
      inDefs.addEventListener('input', run); inEx.addEventListener('input', run);
      p.body.append(el('div', { class: 'it-tool' }, exampleRow([
        ['(A ∪ B) ∩ C', { ex: '(A ∪ B) ∩ C' }], ['A Δ B', { ex: 'A Δ B' }], ['(A ∩ B)ᶜ', { ex: '(A ∩ B)ᶜ' }], ['|A ∪ B|', { ex: '|A ∪ B|' }], ['P({a, b, c})', { ex: 'P({a, b, c})' }], ['3 ∈ A ∩ C', { ex: '3 ∈ A ∩ C' }]
      ], (v) => { inEx.value = v.ex; run(); }), rDefs, rEx, signs, msg, out, hint));
      p.run = run;
    });
    p.run();
    return p;
  };
})();
