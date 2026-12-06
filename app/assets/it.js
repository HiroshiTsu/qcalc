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
  window.QIT._.sets = { setParse, setEval, setDefs, setText, setShow, setRegion, setPointwise, setNames, setCode, mkSet, parseElems };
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
  // ================================================================ 2. logic and truth tables
  // The tree: { op: 'v', v }, { op: 'k', v: 0|1 }, { op: 'not', a }, { op: 'and'|'or'|'xor'|'nand'|'nor'|'imp'|'iff', a, b }.
  // Signs understood: ¬ ~ ! NOT, a line over (p̄, p'), ∧ ・ · & && AND (and letters side by side when every name is one letter: AB),
  // ∨ ＋ + | || OR, ⊕ XOR, ↑ NAND, ↓ NOR, → ⇒ -> =>, ↔ ⇔ ≡ <-> <=>, 0 1. Order: ¬, then ∧ ↑, then ⊕, then ∨ ↓, then →, then ↔.
  const LOG_MAXV = 6;
  const LOP = { '∧': 'and', '・': 'and', '·': 'and', '&': 'and', '&&': 'and', '∨': 'or', '＋': 'or', '+': 'or', '|': 'or', '||': 'or', '⊕': 'xor', '↑': 'nand', '↓': 'nor',
    '→': 'imp', '⇒': 'imp', '->': 'imp', '=>': 'imp', '↔': 'iff', '⇔': 'iff', '≡': 'iff', '<->': 'iff', '<=>': 'iff' };
  const LWORD = { and: 'and', or: 'or', xor: 'xor', nand: 'nand', nor: 'nor', imp: 'imp', iff: 'iff', xnor: 'iff' };
  function logTokens(src) {
    const out = [];
    const s = String(src);
    let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      const two = s.slice(i, i + 3);
      const sym = ['<=>', '<->', '&&', '||', '->', '=>'].find((x) => two.startsWith(x));
      if (sym) { out.push({ t: 'op', v: LOP[sym] }); i += sym.length; continue; }
      if (LOP[c]) { out.push({ t: 'op', v: LOP[c] }); i++; continue; }
      if (c === '¬' || c === '~' || c === '!' || c === '￢') { out.push({ t: 'not' }); i++; continue; }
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
      throw SetErr('Not understood: {0}', '読めない文字：{0}', c);
    }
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
    if (!tk.length) throw SetErr('Type an expression', '式を入れてください');
    let i = 0;
    const peek = () => tk[i];
    const bin = (ops, next, right) => () => {
      let a = next();
      while (peek() && peek().t === 'op' && ops.indexOf(peek().v) >= 0) {
        const o = tk[i++].v;
        if (right) return { op: o, a, b: bin(ops, next, right)() };
        a = { op: o, a, b: next() };
      }
      return a;
    };
    const unary = () => {
      if (peek() && peek().t === 'not') { i++; return bar({ op: 'not', a: unary() }); }
      return bar(prim());
    };
    const bar = (a) => { while (peek() && peek().t === 'bar') { i++; a = { op: 'not', a }; } return a; };
    const prim = () => {
      const t = peek();
      if (!t) throw SetErr('The expression ends too soon', '式が途中で終わっています');
      if (t.t === '(') { i++; const a = iff(); if (!peek() || peek().t !== ')') throw SetErr('A “(” is not closed', '「(」が閉じていません'); i++; return a; }
      if (t.t === 'v') { i++; return { op: 'v', v: t.v }; }
      if (t.t === 'k') { i++; return { op: 'k', v: t.v }; }
      if (t.t === 'bits') { i++; return { op: 'bits', v: t.v }; }
      throw SetErr('Not understood here: {0}', 'ここでは読めません：{0}', t.v || t.t);
    };
    const and = bin(['and', 'nand'], unary), xor = bin(['xor'], and), or = bin(['or', 'nor'], xor), imp = bin(['imp'], or, true), iff = bin(['iff'], imp);
    const tree = iff();
    if (i < tk.length) throw SetErr('Not understood from here: {0}', 'ここから読めません：{0}', tk[i].v || tk[i].t);
    return tree;
  }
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
      default: throw SetErr('?', '?');
    }
  }
  // the truth table: rows from all 0 to all 1 (the first name the highest bit); the minterms (rows of 1)
  function logTable(tree, vars) {
    vars = vars || sortVars(logVars(tree));
    if (vars.length > LOG_MAXV) throw SetErr('Up to {0} variables (this has {1})', '変数は {0} 個までです（この式は {1} 個）', LOG_MAXV, vars.length);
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
        if (!exam() && (n.op === 'and' || n.op === 'nand') && parent !== 'and' && parent !== 'nand') return '(' + t + ')'; // ((p ∧ q) ∨ r: easier to read)
        const pp = LPREC[parent], mp = LPREC[n.op];
        return mp < pp || (mp === pp && (parent !== n.op || side === 'r' && n.op !== 'and' && n.op !== 'or' || parent === 'imp' && side === 'l')) ? '(' + t + ')' : t;
      }
    }
  }
  // as a node: a line over a negation in the signs of the IT exams (over the whole part)
  function logDom(n, parent, side) {
    const span = (...k) => el('span', {}, ...k);
    switch (n.op) {
      case 'v': case 'k': case 'bits': return document.createTextNode(logShow(n));
      case 'not': return exam() ? el('span', { class: 'it-ov' }, logDom(n.a)) : span('¬', n.a.op === 'v' || n.a.op === 'k' || n.a.op === 'not' ? logDom(n.a, 'not') : span('(', logDom(n.a), ')'));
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
    if (named) throw SetErr('Bit strings and names cannot be mixed', 'ビット列と変数は混ぜられません');
    const w = Math.max(...bits.map((b) => b.length));
    if (w > 64) throw SetErr('Bit strings of up to 64 bits', 'ビット列は 64 ビットまでです');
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
  window.QIT._.logic = { logParse, logEval, logTable, logVars, logShow, logCode, logBits, sortVars };
  tools.logic = function () {
    const p = toolPanel('logic', T('Logic and truth tables', '論理と真理値表'), (p) => {
      const sv = kept('logic') || {};
      const [rEx, inEx] = field(T('Expression', '式'), sv.ex !== undefined ? sv.ex : '(p → q) ∧ (q → r) → (p → r)', { ph: 'p ∧ ¬q' });
      const signs = signRow(inEx, [['¬', 'NOT'], ['∧', 'AND'], ['∨', 'OR'], ['⊕', 'XOR'], ['↑', 'NAND'], ['↓', 'NOR'], ['→', T('implies', 'ならば')], ['↔', T('if and only if', '同値')], ['( )', T('parentheses', 'かっこ')], ['p', 'p'], ['q', 'q'], ['r', 'r']]);
      const [rArg, inArg] = field(T('Argument (premises ⊢ conclusion)', '推論（前提 ⊢ 結論）'), sv.arg !== undefined ? sv.arg : '', { ph: 'p → q, ¬q ⊢ ¬p' });
      const msg = msgEl();
      const out = el('div', { class: 'it-out', 'aria-live': 'polite' });
      const hint = el('div', { class: 'form-hint', text: T('Signs: ¬ ~ NOT, ∧ ・ & AND (AB when the names are single letters), ∨ ＋ | OR, ⊕ XOR, ↑ NAND, ↓ NOR, → ->, ↔ <->. Order: ¬, ∧ ↑, ⊕, ∨ ↓, →, ↔. Up to 6 variables. Bit strings (1011 ∧ 0110) are worked out bit by bit.',
        '記号：¬ ~ NOT、∧ ・ & AND（変数が 1 文字なら AB でも）、∨ ＋ | OR、⊕ XOR、↑ NAND、↓ NOR、→ ->、↔ <->。計算の順は ¬、∧ ↑、⊕、∨ ↓、→、↔。変数は 6 個まで。ビット列（1011 ∧ 0110）はビットごとに計算します。') });
      const v01 = (x) => String(x);
      const run = A.debounce(() => {
        keep('logic', { ex: inEx.value, arg: inArg.value });
        msg.textContent = ''; out.textContent = '';
        if (inArg.value.trim()) { argument(inArg.value); }
        if (!inEx.value.trim()) return;
        let tree, tb, bits;
        try { tree = logParse(inEx.value); bits = logBits(tree); if (!bits) tb = logTable(tree); } catch (e) { msg.textContent = errText(e); return; }
        if (bits) {
          out.append(block(T('Bit by bit', 'ビットごと'), el('div', { class: 'it-ans' }, el('span', { class: 'it-ans-ex' }, logDom(tree)), el('span', { text: ' = ' }), el('span', { class: 'it-ans-v', text: bits.out })),
            A.tapButton({ class: 'btn', type: 'button', text: T('Open in the Bits page', 'ビットのページで開く') }, () => {
              const map = { and: ' & ', or: ' | ', xor: ' xor ', nand: ' & ', nor: ' | ' };
              const e = (n) => (n.op === 'bits' ? '0b' + n.v : n.op === 'k' ? String(n.v) : n.op === 'not' ? '~(' + e(n.a) + ')' : n.op === 'nand' || n.op === 'nor' ? '~(' + e(n.a) + map[n.op] + e(n.b) + ')' : '(' + e(n.a) + (map[n.op] || ' & ') + e(n.b) + ')');
              A.closePanel(); A.openProgKeys(); A.setExpr(e(tree)); A.focusExpr();
            })));
          return;
        }
        const parts = logParts(tree);
        const all = tb.rows.every((r) => r.y), none = tb.rows.every((r) => !r.y);
        out.append(block(null, el('div', { class: 'it-ans' }, el('span', { class: 'it-ans-ex' }, logDom(tree))),
          el('div', { class: 'it-note it-kind', text: all ? T('Always true: a tautology (true in every row)', '恒真式（トートロジー）：どの行でも真') : none ? T('Always false: a contradiction (false in every row)', '恒偽式（矛盾）：どの行でも偽')
            : TF('True in {0} of {1} rows', '{1} 行のうち {0} 行で真', tb.ones.length, tb.rows.length) })));
        const head = tb.vars.map((v) => ({ text: v, class: 'num' })).concat(parts.map((n) => ({ text: logShow(n), class: 'num' })), [{ text: logShow(tree), class: 'num it-final' }]);
        const rows = tb.rows.map((r) => ({ cls: r.y ? 'on' : '', cells: tb.vars.map((v) => ({ text: v01(r.env[v]), class: 'num' })).concat(parts.map((n) => ({ text: v01(logEval(n, r.env)), class: 'num' })), [{ text: v01(r.y), class: 'num it-final' }]) }));
        out.append(block(T('Truth table', '真理値表'), table(head, rows, { cls: 'it-truth' }), el('div', { class: 'it-note', text: T('1: true, 0: false. The rows where it is true are marked.', '1：真、0：偽。真になる行に色を付けています。') })));
        if (tb.vars.length >= 2 && tb.vars.length <= 3) out.append(block(T('Truth set', '真理集合'), logVenn(tree, tb.vars), el('div', { class: 'it-note', text: T('Each circle: where the variable is true. Filled: where the expression is true.', '円はその変数が真になるところ。塗った部分が式が真になるところです。') })));
        if (tree.op === 'imp') {
          const P = tree.a, Q = tree.b, N = (x) => ({ op: 'not', a: x });
          const forms = [[T('The converse', '逆'), { op: 'imp', a: Q, b: P }], [T('The inverse', '裏'), { op: 'imp', a: N(P), b: N(Q) }], [T('The contrapositive', '対偶'), { op: 'imp', a: N(Q), b: N(P) }]];
          const same = (f) => tb.rows.every((r) => logEval(f, r.env) === r.y);
          out.append(block(T('Converse, inverse and contrapositive', '逆・裏・対偶'), table([T('Name', '名前'), T('Statement', '命題'), T('The same truth as the original', 'もとの命題と真偽が同じ')],
            forms.map(([nm, f]) => [nm, logShow(f), same(f) ? T('yes (always)', 'いつも同じ') : T('not always', 'いつも同じではない')]))));
        }
        out.append(fold(T('As code (C, Java, JavaScript, Python, Verilog)', 'コードで書く（C・Java・JavaScript・Python・Verilog）'), false, codeBlock(logCode(tree, tb.vars))));
      }, 200);
      // an argument: valid when no row makes every premise true and the conclusion false (those rows are counterexamples)
      function argument(text) {
        const m = /^(.*?)(?:⊢|∴|\|-|therefore|ゆえに|よって)(.*)$/i.exec(text);
        try {
          if (!m || !m[2].trim()) throw SetErr('Write the premises, then ⊢ and the conclusion: p → q, p ⊢ q', '前提、⊢、結論の順に書いてください：p → q, p ⊢ q');
          const prem = splitTop(m[1]).map(logParse), concl = logParse(m[2]);
          const vars = sortVars(Array.from(new Set([].concat(...prem.map((x) => logVars(x)), logVars(concl)))));
          const tb = logTable(concl, vars);
          const bad = tb.rows.filter((r) => prem.every((x) => logEval(x, r.env)) && !r.y);
          const head = vars.map((v) => ({ text: v, class: 'num' })).concat(prem.map((x) => ({ text: logShow(x), class: 'num' })), [{ text: logShow(concl), class: 'num it-final' }]);
          const rows = tb.rows.map((r) => { const ps = prem.map((x) => logEval(x, r.env)); const allP = ps.every(Boolean); return { cls: allP && !r.y ? 'bad' : allP ? 'on' : '', cells: vars.map((v) => ({ text: String(r.env[v]), class: 'num' })).concat(ps.map((x) => ({ text: String(x), class: 'num' })), [{ text: String(r.y), class: 'num' }]) }; });
          out.prepend(block(T('Argument', '推論'), el('div', { class: 'it-ans' }, el('span', { class: 'it-ans-v', text: bad.length ? T('Not valid: the conclusion does not follow', '妥当でない：結論は導けません') : T('Valid: the conclusion follows from the premises', '妥当：前提から結論が導けます') })),
            el('div', { class: 'it-note', text: bad.length ? TF('Counterexample: {0} (every premise true, the conclusion false; in red)', '反例：{0}（前提がすべて真で結論が偽の行。赤）', bad.map((r) => vars.map((v) => v + '=' + r.env[v]).join(', ')).slice(0, 3).join('; ')) : T('In every row where all the premises are true, the conclusion is true (marked).', '前提がすべて真の行（色付き）では、結論もすべて真です。') }),
            table(head, rows, { cls: 'it-truth' })));
        } catch (e) { msg.textContent = errText(e); }
      }
      inEx.addEventListener('input', run); inArg.addEventListener('input', run);
      p.body.append(el('div', { class: 'it-tool' }, exampleRow([
        [exam() ? 'A・B ＋ Ā・C' : '(p ∧ q) ∨ (¬p ∧ r)', { ex: exam() ? 'AB + ĀC' : '(p ∧ q) ∨ (¬p ∧ r)' }], ['¬(p ∧ q) ↔ ¬p ∨ ¬q', { ex: '¬(p ∧ q) ↔ ¬p ∨ ¬q' }], ['p → q', { ex: 'p → q' }],
        ['p → q, ¬q ⊢ ¬p', { arg: 'p → q, ¬q ⊢ ¬p' }], ['p → q, q ⊢ p', { arg: 'p → q, q ⊢ p' }], ['1011 ⊕ 0110', { ex: '1011 ⊕ 0110' }]
      ], (v) => { if (v.ex !== undefined) { inEx.value = v.ex; inArg.value = ''; } if (v.arg !== undefined) { inArg.value = v.arg; inEx.value = ''; } run(); }), rEx, signs, rArg, msg, out, hint));
      p.run = run;
    });
    p.run();
    return p;
  };
  // the premises: split at the commas outside parentheses
  function splitTop(t) { const out = []; let d = 0, from = 0; for (let i = 0; i < t.length; i++) { const c = t[i]; if (c === '(') d++; else if (c === ')') d--; else if ((c === ',' || c === ';' || c === '、') && d === 0) { out.push(t.slice(from, i)); from = i + 1; } } out.push(t.slice(from)); return out.map((x) => x.trim()).filter(Boolean); }
  // the truth set of 2 or 3 variables: the regions where the expression is true filled
  function logVenn(tree, vars) {
    const names = vars;
    const W = 320, H = names.length === 3 ? 250 : 200;
    const C = names.length === 3 ? [[120, 100], [200, 100], [160, 165]] : [[125, 100], [195, 100]];
    const R = names.length === 3 ? 66 : 70;
    const s = svg('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'it-venn', role: 'img', 'aria-label': T('Truth set', '真理集合') });
    const defsEl = svg('defs');
    s.append(defsEl);
    const id = 'l' + Math.random().toString(36).slice(2, 8);
    names.forEach((nm, k) => { defsEl.append(svg('clipPath', { id: id + 'c' + k }, svg('circle', { cx: C[k][0], cy: C[k][1], r: R }))); defsEl.append(svg('mask', { id: id + 'm' + k }, svg('rect', { x: 0, y: 0, width: W, height: H, fill: 'white' }), svg('circle', { cx: C[k][0], cy: C[k][1], r: R, fill: 'black' }))); });
    s.append(svg('rect', { x: 4, y: 4, width: W - 8, height: H - 8, rx: 6, class: 'it-v-u' }));
    for (let mask = 0; mask < 1 << names.length; mask++) {
      const env = {};
      names.forEach((v, k) => { env[v] = mask >> k & 1; });
      if (!logEval(tree, env)) continue;
      let node = svg('rect', { x: 4, y: 4, width: W - 8, height: H - 8, rx: 6, class: 'it-v-fill' });
      names.forEach((nm, k) => { const g = svg('g', mask >> k & 1 ? { 'clip-path': 'url(#' + id + 'c' + k + ')' } : { mask: 'url(#' + id + 'm' + k + ')' }); g.append(node); node = g; });
      s.append(node);
    }
    names.forEach((nm, k) => s.append(svg('circle', { cx: C[k][0], cy: C[k][1], r: R, class: 'it-v-c' })));
    const NP = names.length === 3 ? [[62, 38], [258, 38], [160, 245]] : [[62, 36], [258, 36]];
    names.forEach((nm, k) => s.append(svg('text', { x: NP[k][0], y: NP[k][1], class: 'it-v-n', 'text-anchor': 'middle' }, nm)));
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
    const m = /^(?:Σ|∑|sum)?m\(([\d,]*)\)(?:\+?d\(([\d,]*)\))?$/i.exec(t), M = /^(?:Π|∏|prod)?M\(([\d,]*)\)(?:\+?d\(([\d,]*)\))?$/.exec(t);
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
    lines.push({ why: T('The sum of the minterms (a row of the table with 1 is a term)', '主加法標準形（真理値表で 1 の行がそれぞれ 1 つの項）'), terms: start });
    const used = {};
    for (const g of groups) for (const x of g.ms) used[x] = (used[x] || 0) + 1;
    if (Object.values(used).some((c) => c > 1)) {
      const dup = [];
      for (const g of groups) for (const x of g.ms) dup.push({ b: x, m: 0 });
      lines.push({ why: T('Idempotent law: a term used twice is written twice (X = X + X)', 'べき等法則：2 回使う項を 2 つにする（X = X ＋ X）'), terms: dup });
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
      lines.push({ why: T('Distributive and complement laws: XY + XȲ = X(Y + Ȳ) = X', '分配法則と補元の法則：XY ＋ XȲ = X(Y ＋ Ȳ) = X'), terms: [].concat(...state) });
    }
    const last = [].concat(...state);
    const uniq = last.filter((p, i) => last.findIndex((q) => termKey(q) === termKey(p)) === i);
    if (uniq.length < last.length) lines.push({ why: T('Idempotent law: X + X = X', 'べき等法則：X ＋ X = X'), terms: uniq });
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
    const s = svg('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'it-svg it-kmap', role: 'img', 'aria-label': T('Karnaugh map', 'カルノー図'), width: W });
    const bin = (x, k) => x.toString(2).padStart(k, '0');
    s.append(svg('text', { x: x0 - 8, y: y0 - 30, class: 'it-k-l', 'text-anchor': 'end' }, vars.slice(0, rb).join('')));
    s.append(svg('text', { x: x0 + 4, y: y0 - 30, class: 'it-k-l' }, '\\ ' + vars.slice(rb).join('')));
    for (let j = 0; j < C; j++) s.append(svg('text', { x: x0 + j * cell + cell / 2, y: y0 - 10, class: 'it-k-h', 'text-anchor': 'middle' }, bin(colCode(j), cb)));
    for (let i = 0; i < R; i++) s.append(svg('text', { x: x0 - 10, y: y0 + i * cell + cell / 2 + 5, class: 'it-k-h', 'text-anchor': 'end' }, bin(rowCode(i), rb)));
    for (let i = 0; i < R; i++) for (let j = 0; j < C; j++) {
      const m = rowCode(i) << cb | colCode(j);
      const v = ones.indexOf(m) >= 0 ? '1' : dcs.indexOf(m) >= 0 ? '−' : '0';
      s.append(svg('rect', { x: x0 + j * cell, y: y0 + i * cell, width: cell, height: cell, class: 'it-k-c' }));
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
        s.append(svg('rect', { x: x0 + c0 * cell + pad, y: y0 + r0 * cell + pad, width: (c1 - c0 + 1) * cell - 2 * pad, height: (r1 - r0 + 1) * cell - 2 * pad, rx: 10, class: 'it-k-g', stroke: COLS[k % COLS.length] }));
      }
    });
    return s;
  }
  window.QIT._.simp = { qm, impTree, sumTree, mintermsOf, simpSteps };
  tools.simplify = function () {
    const p = toolPanel('simplify', T('Simplifying logic: Karnaugh map', '論理式の簡略化：カルノー図'), (p) => {
      const sv = kept('simplify') || {};
      const [rEx, inEx] = field(T('Expression, or minterms', '式、または最小項'), sv.ex !== undefined ? sv.ex : 'Σm(0, 2, 5, 7, 8, 10, 13, 15)', { ph: 'AB + ĀC, Σm(1, 3) + d(0)' });
      const [rV, inV] = field(T('Variables (for minterms)', '変数（最小項のとき）'), sv.vars !== undefined ? sv.vars : 'A, B, C, D', { ph: 'A, B, C, D' });
      const signs = signRow(inEx, [['¬', 'NOT'], ['∧', 'AND'], ['∨', 'OR'], ['⊕', 'XOR'], ['( )', T('parentheses', 'かっこ')], ['Σm(', T('minterms', '最小項')], ['d(', T("don't-cares", 'ドントケア')], ['ΠM(', T('maxterms', '最大項')]]);
      const msg = msgEl();
      const out = el('div', { class: 'it-out', 'aria-live': 'polite' });
      const hint = el('div', { class: 'form-hint', text: T('The smallest sum of products by Quine–McCluskey and an exact search over the prime implicants (the fewest terms, then the fewest letters); the product of sums from the 0s. Each step and the answer are checked on every row of the truth table. Up to 6 variables; the map for 2 to 4.',
        'クワイン・マクラスキー法と主項の全探索で、最小の積和形（項がいちばん少なく、次に文字が少ない形）を求めます。和積形は 0 の行から。途中の行と答えは真理値表のすべての行で確かめます。変数は 6 個まで、カルノー図は 2〜4 個。') });
      const run = A.debounce(() => {
        keep('simplify', { ex: inEx.value, vars: inV.value });
        msg.textContent = ''; out.textContent = '';
        if (!inEx.value.trim()) return;
        let n, vars, ones, dcs = [], tree = null;
        try {
          const mt = mintermsOf(inEx.value);
          if (mt) {
            vars = inV.value.split(/[,、\s]+/).map((x) => x.trim()).filter(Boolean);
            const top = Math.max(0, ...mt.list, ...mt.dcs);
            const need = Math.max(2, Math.ceil(Math.log2(top + 1)));
            if (vars.length < need) vars = ['A', 'B', 'C', 'D', 'E', 'F'].slice(0, Math.max(need, vars.length));
            n = vars.length;
            if (n > LOG_MAXV) throw SetErr('Up to {0} variables (this has {1})', '変数は {0} 個までです（この式は {1} 個）', LOG_MAXV, n);
            if (mt.list.concat(mt.dcs).some((x) => x >= 1 << n)) throw SetErr('A number is too large for {0} variables', '{0} 変数には大きすぎる番号があります', n);
            dcs = mt.dcs;
            ones = mt.kind === 'm' ? mt.list.filter((x) => dcs.indexOf(x) < 0) : Array.from({ length: 1 << n }, (x, i) => i).filter((x) => mt.list.indexOf(x) < 0 && dcs.indexOf(x) < 0);
          } else {
            tree = logParse(inEx.value);
            if (logBits(tree)) throw SetErr('Bit strings are worked out in “Logic and truth tables”', 'ビット列は「論理と真理値表」で計算できます');
            const tb = logTable(tree);
            vars = tb.vars; n = vars.length; ones = tb.ones;
            if (n === 0) throw SetErr('Type an expression with variables', '変数のある式を入れてください');
          }
        } catch (e) { msg.textContent = errText(e); return; }
        const zeros = Array.from({ length: 1 << n }, (x, i) => i).filter((x) => ones.indexOf(x) < 0 && dcs.indexOf(x) < 0);
        const Q = qm(n, ones, dcs), Z = qm(n, zeros, dcs);
        const sop = sumTree(Q.cover.map((p) => impTree(p, vars, n))), pos = prodTree(Z.cover.map((p) => clauseTree(p, vars, n)));
        const truth = (t) => Array.from({ length: 1 << n }, (x, m) => { const env = {}; vars.forEach((v, k) => { env[v] = m >> (n - 1 - k) & 1; }); return logEval(t, env); });
        const want = Array.from({ length: 1 << n }, (x, m) => (ones.indexOf(m) >= 0 ? 1 : 0));
        const agree = (t) => truth(t).every((y, m) => dcs.indexOf(m) >= 0 || y === want[m]);
        const okS = agree(sop), okP = agree(pos);
        const check = (ok) => el('span', { class: ok ? 'it-ok' : 'it-bad', text: ok ? ' ✓' : ' ✗' });
        out.append(block(T('Smallest sum of products', '最小の積和形'), el('div', { class: 'it-ans' }, el('span', { class: 'it-ans-v' }, logDom(sop)), check(okS)),
          el('div', { class: 'it-note', text: TF('{0} terms, {1} letters', '項 {0} 個、文字 {1} 個', Q.cover.length, Q.cover.reduce((s0, p) => s0 + Q.lits(p), 0)) + ' · ' + (Q.exact ? T('the smallest, by an exact search', '全探索で最小を確認') : T('found by a long search (stopped at its limit)', '探索の上限で止めた結果')) + ' · ' + T('checked on every row', '全行で確認') })));
        out.append(block(T('Smallest product of sums', '最小の和積形'), el('div', { class: 'it-ans' }, el('span', { class: 'it-ans-v' }, logDom(pos)), check(okP))));
        out.append(block(T('Canonical forms', '標準形'), table(null, [
          [T('Sum of minterms', '主加法標準形（積和標準形）'), 'Σm(' + ones.join(', ') + ')' + (dcs.length ? ' + d(' + dcs.join(', ') + ')' : '')],
          [T('Product of maxterms', '主乗法標準形（和積標準形）'), 'ΠM(' + zeros.join(', ') + ')' + (dcs.length ? ' + d(' + dcs.join(', ') + ')' : '')]])));
        if (n >= 2 && n <= 4) out.append(block(T('Karnaugh map', 'カルノー図'), karnaugh(n, vars, ones, dcs, Q.cover), el('div', { class: 'it-note', text: T('Rows and columns in Gray code (one bit changes at a time); each frame is a term of the smallest sum; the small number is the minterm.', '行と列はグレイコードの順（隣どうし 1 ビットだけ違う）。枠が最小の積和形の 1 つの項。小さい数字は最小項の番号です。') })));
        // the steps of algebra, each checked on the table
        const st = simpSteps(n, vars, ones, Q.cover);
        if (st.length > 1) out.append(fold(T('Steps with the names of the laws', '法則の名前つきの途中式'), true, ...st.map((l) => el('div', { class: 'it-step' }, el('div', { class: 'it-why', text: l.why }), el('div', { class: 'it-sx' }, logDom(l.tree), check(agree(l.tree)))))));
        // Quine–McCluskey
        const qrows = [];
        Q.rounds.forEach((r, k) => r.forEach((t) => qrows.push([String(k + 1), impText(t, n), t.from.join(', '), Q.primes.some((q) => q.b === t.b && q.m === t.m) ? '✱' : ''])));
        const chartHead = [T('Prime implicant', '主項')].concat(ones.map(String));
        const chart = Q.primes.map((pr) => ({ cls: Q.ess.indexOf(pr) >= 0 ? 'on' : '', cells: [logShow(impTree(pr, vars, n))].concat(ones.map((x) => (Q.covers(pr, x) ? (Q.primes.filter((q) => Q.covers(q, x)).length === 1 ? '◎' : '○') : ''))) }));
        out.append(fold(T('Quine–McCluskey: joining and the prime implicant chart', 'クワイン・マクラスキー法：結合と主項表'), false,
          table([T('Round', '回'), T('Implicant', '項'), T('Minterms', '最小項'), T('Prime', '主項')], qrows),
          el('div', { class: 'it-note', text: T('✱: not joined any more, so a prime implicant. In the chart: ◎ the only prime for that 1 (an essential prime, marked), ○ another prime that covers it.', '✱：これ以上結合できないので主項。主項表の ◎ はその 1 を含む主項が 1 つだけ（必須主項、色付き）、○ はほかに含む主項があるところ。') }),
          table(chartHead, chart)));
        out.append(fold(T('As code (C, Java, JavaScript, Python, Verilog)', 'コードで書く（C・Java・JavaScript・Python・Verilog）'), false, codeBlock(logCode(sop, vars))));
      }, 250);
      inEx.addEventListener('input', run); inV.addEventListener('input', run);
      p.body.append(el('div', { class: 'it-tool' }, exampleRow([
        ['Σm(0, 2, 5, 7, 8, 10, 13, 15)', { ex: 'Σm(0, 2, 5, 7, 8, 10, 13, 15)', vars: 'A, B, C, D' }], ['Σm(1, 3, 7) + d(5)', { ex: 'Σm(1, 3, 7) + d(5)', vars: 'A, B, C' }],
        [exam() ? 'AB + ĀC + BC' : '(A ∧ B) ∨ (¬A ∧ C) ∨ (B ∧ C)', { ex: 'AB + ĀC + BC' }], ['ΠM(0, 3, 5, 6)', { ex: 'ΠM(0, 3, 5, 6)', vars: 'A, B, C' }]
      ], (v) => { inEx.value = v.ex; if (v.vars) inV.value = v.vars; run(); }), rEx, rV, signs, msg, out, hint));
      p.run = run;
    });
    p.run();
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
    lines.push(sc.missing.length ? li(false, TF('Empty cells of the table (no transition): {0}', '表の空き（遷移なし）：{0}', sc.missing.length) + ' — ' + sc.missing.slice(0, 12).map(([q, a]) => '(' + q + ', ' + a + ')').join(' ') + (sc.missing.length > 12 ? ' …' : ''))
      : li(true, T('Every state has a transition for every symbol', 'どの状態にもすべての記号の遷移があります')));
    lines.push(sc.unreachable.length ? li(false, TF('Not reached from {0}: {1}', '{0} からたどり着けない状態：{1}', q0, sc.unreachable.join(', '))) : li(true, TF('Every state is reached from {0}', 'どの状態にも {0} からたどり着けます', q0)));
    if (sc.noWayOut.length) lines.push(li(false, TF('No way out (only to itself, or no transition): {0}', '抜け出せない状態（自分へだけ、または遷移なし）：{0}', sc.noWayOut.join(', '))));
    if (sc.dead.length) lines.push(li(false, TF('No accepting state is reached from: {0}', '受理状態に行けない状態：{0}', sc.dead.join(', '))));
    const kids = [el('ul', { class: 'it-check' }, ...lines)];
    if (cover) {
      const rows = cover.tests.map((t, i) => [String(i + 1), t.events.join(' ') || '—', t.states.join(' → ')].concat(outCol ? [outCol(t.events)] : []));
      kids.push(fold(T('Tests passing every transition (state transition testing)', 'すべての遷移を通るテスト（状態遷移テスト）'), false,
        el('div', { class: 'it-note', text: TF('{0} transitions in {1} tests ({2} events): every transition is passed at least once.', '遷移 {0} 個を {1} 本のテスト（イベント {2} 個）で、どの遷移も 1 回以上通ります。', cover.total, cover.tests.length, cover.steps) }),
        table([T('Test', 'テスト'), T('Events', 'イベント列'), T('States passed', '通る状態')].concat(outCol ? [T('Expected outputs', '期待する出力')] : []), rows, { cls: 'it-tests' })));
    }
    return block(T('Check of the specification', '仕様の点検'), ...kids);
  }
  function autoParse(text) {
    const K = [], S = [], d = new Map(), F = new Set();
    let q0 = null;
    const st = (q) => { q = String(q).trim(); if (!/^[\p{L}\p{N}_'’]+$/u.test(q)) throw SetErr('Not a state: {0}', '状態として読めません：{0}', q); if (K.indexOf(q) < 0) { if (K.length >= AUTO_MAXQ) throw SetErr('Up to {0} states', '状態は {0} 個までです', AUTO_MAXQ); K.push(q); d.set(q, new Map()); } return q; };
    const sym = (a) => { a = String(a).trim(); if (EPS.indexOf(a) >= 0 || a === '') return ''; if (!SYMW.test(a) || Array.from(a).length > 24) throw SetErr('Not a symbol: {0} (a character or a word without spaces, commas, / or brackets)', '記号として読めません：{0}（1 文字か、空白・カンマ・/・かっこを含まない語）', a); if (S.indexOf(a) < 0) { if (S.length >= AUTO_MAXS) throw SetErr('Up to {0} symbols', '記号は {0} 種類までです', AUTO_MAXS); S.push(a); } return a; };
    const add = (p, a, qs) => { const m = d.get(p); const l = m.get(a) || []; for (const q of qs) if (l.indexOf(q) < 0) l.push(q); m.set(a, l); };
    const lines = String(text).split(/\n/).map((l) => l.replace(/#.*$/, '').trim()).filter(Boolean);
    for (const l of lines) {
      let m;
      if ((m = /^(?:start|initial|開始|初期|q₀|q0\s*=)\s*[:=]?\s*([\p{L}\p{N}_'’]+)$/iu.exec(l))) { q0 = st(m[1]); continue; }
      // (a state may be named F: "F = {q2}" or "F: q2" is the set of accepting states, "F 0 q1" a transition)
      if ((m = /^(?:(?:accept|final|受理)\s*[:=]?|F\s*[:=])\s*\{?([^}]*)\}?$/iu.exec(l))) { for (const q of m[1].split(/[,\s]+/).filter(Boolean)) F.add(st(q)); continue; }
      if ((m = /^(?:δ|delta)\s*\(\s*([^,\s]+)\s*,\s*([^)\s]*)\s*\)\s*=\s*\{?([^}]*)\}?$/iu.exec(l))) { const p = st(m[1]), a = sym(m[2]); add(p, a, m[3].split(/[,\s]+/).filter(Boolean).map(st)); continue; }
      if ((m = /^([\p{L}\p{N}_'’]+)\s*-+\s*([^\s>-]+)\s*-+>\s*([\p{L}\p{N}_'’]+)$/u.exec(l))) { add(st(m[1]), sym(m[2]), [st(m[3])]); continue; }
      if ((m = /^([\p{L}\p{N}_'’]+)\s*[,\s]\s*([^\s,]+)\s*[,\s]\s*(?:->|→)?\s*\{?([^}]*)\}?$/u.exec(l))) { const p = st(m[1]), a = sym(m[2]); add(p, a, m[3].split(/[,\s]+/).filter(Boolean).map(st)); continue; }
      throw SetErr('Write a transition as “q0 0 q1”, or start q0 / accept q2: {0}', '遷移は「q0 0 q1」、または start q0・accept q2 の形で書いてください：{0}', l);
    }
    if (!K.length) throw SetErr('Write the transitions, one a line', '遷移を 1 行に 1 つ書いてください');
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
    const syms = A0.S.concat(Array.from(A0.d.values()).some((m) => (m.get('') || []).length) ? ['ε'] : []);
    return { line: 'A = ⟨K, Σ, δ, q₀, F⟩, K = ' + set(A0.K) + ', Σ = ' + set(A0.S) + ', q₀ = ' + A0.q0 + ', F = ' + set(A0.K.filter((q) => A0.F.has(q))),
      head: ['δ'].concat(syms), rows: A0.K.map((q) => [(q === A0.q0 ? '→' : '') + (A0.F.has(q) ? '◎' : '') + q].concat(syms.map((a) => { const l = A0.d.get(q).get(a === 'ε' ? '' : a) || []; return l.length === 0 ? '−' : l.length === 1 && !autoNFA(A0) ? l[0] : set(l); }))) };
  }
  // the state diagram: the states on a ring (or in layers from left to right: o.layout 'layers', for the automata made from a regular
  // expression, then scrolled sideways when wide), moved with a finger; the arrows with their symbols, bent around the other states (the
  // review of 12-06, 6: no arrow passes through a state), two curves when both ways, a loop on the outer side, the start arrow, ◎ accepting;
  // on: the states lit, o.lit: the arrows lit (p→q), a step of the run
  const EDGE_KEY = (p, q) => p + '→' + q;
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
      const W = Math.max(340, cols.length * 74 + 70), H = Math.max(210, tall * 64 + 150);
      for (const q of A0.K) pos.set(q, [64 + lay.get(q) * 74, H / 2 + 10 + y0.get(q) * 64]);
      return { pos, W, H };
    }
    const W = 340, H = n <= 2 ? 190 : n <= 4 ? 280 : n <= 8 ? 320 : 340;
    if (n === 1) pos.set(A0.K[0], [W / 2, H / 2 + 10]);
    else if (n === 2) A0.K.forEach((q, i) => pos.set(q, [90 + i * 160, H / 2 + 10]));
    else {
      // around the ring in the order they are reached from q₀ (breadth first): an arrow mostly goes to a neighbour
      const order = [A0.q0], qu = [A0.q0];
      while (qu.length) { const q = qu.shift(); for (const l of A0.d.get(q).values()) for (const r of l) if (order.indexOf(r) < 0) { order.push(r); qu.push(r); } }
      for (const q of A0.K) if (order.indexOf(q) < 0) order.push(q);
      order.forEach((q, i) => { const a = Math.PI + (2 * Math.PI * i) / n; pos.set(q, [W / 2 + Math.cos(a) * (W / 2 - 52), H / 2 + 12 + Math.sin(a) * (H / 2 - 56)]); });
    }
    return { pos, W, H };
  }
  // the route of an arrow p → q: a straight line, or a curve bent to one side as little as keeps it off the other states
  function diaRoute(pos, p, q, r, both, others, W, H, free) {
    const [x1, y1] = pos.get(p), [x2, y2] = pos.get(q);
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
    const offs = both ? [22, 34, 50, 70, 95, 125, 160, 200, 250] : [0, 26, -26, 42, -42, 62, -62, 88, -88, 120, -120, 160, -160, 200, -200, 250, -250];
    let best = null;
    for (const off of offs) {
      const cx = (x1 + x2) / 2 + nx * off * 2, cy = (y1 + y2) / 2 + ny * off * 2;
      let worst = Infinity;
      for (let i = 1; i < 24; i++) {
        const t = i / 24, bx = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * cx + t * t * x2, by = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * cy + t * t * y2;
        for (const s of others) { const d = Math.hypot(bx - s[0], by - s[1]); if (d < worst) worst = d; }
        if (!free && (bx < 4 || bx > W - 4 || by < 4 || by > H - 4)) worst = Math.min(worst, 0);
      }
      const c = { off, cx, cy, worst };
      if (!best || worst > best.worst + 0.5) best = c;
      if (worst > r + 7) { best = c; break; }
    }
    const { cx, cy, off, worst } = best;
    const sv = [cx - x1, cy - y1], sl = Math.hypot(sv[0], sv[1]) || 1, ev = [cx - x2, cy - y2], el2 = Math.hypot(ev[0], ev[1]) || 1;
    const sx = x1 + sv[0] / sl * r, sy = y1 + sv[1] / sl * r, ex = x2 + ev[0] / el2 * (r + 2), ey = y2 + ev[1] / el2 * (r + 2);
    const side = off === 0 ? 9 : 9 * Math.sign(off);
    const at = (t) => [(1 - t) * (1 - t) * sx + 2 * (1 - t) * t * cx + t * t * ex + nx * side, (1 - t) * (1 - t) * sy + 2 * (1 - t) * t * cy + t * t * ey + ny * side + 4];
    // (how far up and down the curve goes: the picture is made taller when it goes out)
    const ys = [sy, ey, 0.25 * sy + 0.5 * cy + 0.25 * ey];
    return { d: off === 0 ? `M${sx},${sy} L${ex},${ey}` : `M${sx},${sy} Q${cx},${cy} ${ex},${ey}`, at, y0: Math.min(...ys) - 12, y1: Math.max(...ys) + 12, clear: worst > r + 7 };
  }
  // (in layers, an arrow no curve can take: out to the gap beside p, along a lane above or below all the states, down the gap before q, in;
  // the gaps between the layers and the lanes have no state)
  function diaLane(p1, p2, r, laneY) {
    const [x1, y1] = p1, [x2, y2] = p2, g1 = x1 + 37, g2 = x2 - 37;
    const pts = [[x1 + r, y1], [g1, y1], [g1, laneY], [g2, laneY], [g2, y2], [x2 - r - 2, y2]];
    const d = 'M' + pts.map((pt) => pt[0] + ',' + pt[1]).join(' L');
    const at = (t) => [g1 + (g2 - g1) * t, laneY + (laneY < y1 ? -5 : 14)];
    return { d, at, y0: laneY - 18, y1: laneY + 18 };
  }
  // a place for the label of an arrow: along it, off the states and the labels placed before
  function diaLabel(at, centres, placed, r, text) {
    const w = Array.from(text).length * 7.4 + 6, h = 15;
    let best = null;
    for (const t of [0.5, 0.4, 0.6, 0.3, 0.7, 0.22, 0.78]) {
      const [x, y] = at(t), cy = y - 4;
      // the box of the text: off every circle and every box placed
      const dC = Math.min(...centres.map((c) => Math.hypot(Math.max(Math.abs(x - c[0]) - w / 2, 0), Math.max(Math.abs(cy - c[1]) - h / 2, 0)) - r - 2), 99);
      const dL = Math.min(...placed.map((b) => Math.max(Math.abs(x - b[0]) - (w + b[2]) / 2, Math.abs(cy - b[1]) - h)), 99);
      const d = Math.min(dC, dL);
      if (!best || d > best.d) best = { x, y, d };
      if (d > 0) break;
    }
    placed.push([best.x, best.y - 4, w]);
    return best;
  }
  function autoDiagram(A0, pos, on, onMove, s0, o) {
    o = o || {};
    const r = 19;
    const L = diaLayout(A0, o);
    if (!pos.size || A0.K.some((q) => !pos.has(q))) for (const q of A0.K) if (!pos.has(q)) pos.set(q, L.pos.get(q));
    const W = Math.max(L.W, ...A0.K.map((q) => pos.get(q)[0] + r + 8)), H = L.H;
    // (drawn again in the same picture while a state is moved, so that the finger keeps it)
    const s = s0 || svg('svg', { class: 'it-svg it-auto', role: 'img', 'aria-label': T('State diagram', '状態遷移図') });
    s.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    if (W > 440) { s.style.width = W + 'px'; s.style.maxWidth = 'none'; } else { s.style.width = ''; s.style.maxWidth = ''; }
    while (s.firstChild) s.removeChild(s.firstChild);
    s._W = W; s._H = H; s._Hbase = H; s._r = r; s._pos = pos; s._redraw = onMove;
    const mk = svg('marker', { id: 'it-arr', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, svg('path', { d: 'M0,0 L10,5 L0,10 z', class: 'it-a-head' }));
    const mk2 = svg('marker', { id: 'it-arr-on', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, svg('path', { d: 'M0,0 L10,5 L0,10 z', class: 'it-a-head on' }));
    s.append(svg('defs', {}, mk, mk2));
    // the edges, joined by their symbols
    const edges = new Map();
    for (const p of A0.K) for (const [a, l] of A0.d.get(p)) for (const q of l) { const k = EDGE_KEY(p, q); if (!edges.has(k)) edges.set(k, { p, q, syms: [] }); edges.get(k).syms.push(a === '' ? 'ε' : a); }
    const lit = o.lit || new Set();
    const cx0 = A0.K.reduce((t, q) => t + pos.get(q)[0], 0) / A0.K.length, cy0 = A0.K.reduce((t, q) => t + pos.get(q)[1], 0) / A0.K.length;
    const centres = A0.K.map((q) => pos.get(q)), placed = [];
    let top = 0, bottom = H;
    const lanes = { up: 0, down: 0 };
    const g = svg('g');
    for (const [k, e] of edges) {
      const { p, q } = e, label = e.syms.sort().join(', '), isOn = lit.has(k);
      const [x1, y1] = pos.get(p);
      const cls = 'it-a-e' + (isOn ? ' on' : ''), head = isOn ? 'url(#it-arr-on)' : 'url(#it-arr)';
      if (p === q) {
        // a loop on the side away from the middle of the states (above in a row or in layers)
        let ax = x1 - cx0, ay = y1 - cy0;
        if (o.layout === 'layers' || A0.K.length <= 2 || Math.hypot(ax, ay) < 1) { ax = 0; ay = -1; }
        // (the side away from the middle first, then the others: the first side where the loop is off the other states and inside)
        const others = A0.K.filter((x) => x !== p).map((x) => pos.get(x));
        const loopAt = (ux, uy) => { const px = -uy, py = ux, bx = x1 + ux * (r - 3), by = y1 + uy * (r - 3); return { bx, by, ux, uy, P: [[bx + px * 9, by + py * 9], [bx + px * 30 + ux * 40, by + py * 30 + uy * 40], [bx - px * 30 + ux * 40, by - py * 30 + uy * 40], [bx - px * 9, by - py * 9]] }; };
        const clear = (c) => { let worst = Infinity; for (let i = 0; i <= 16; i++) { const t = i / 16, m = 1 - t, x = m * m * m * c.P[0][0] + 3 * m * m * t * c.P[1][0] + 3 * m * t * t * c.P[2][0] + t * t * t * c.P[3][0], y = m * m * m * c.P[0][1] + 3 * m * m * t * c.P[1][1] + 3 * m * t * t * c.P[2][1] + t * t * t * c.P[3][1]; if (x < 2 || x > W - 2 || y < 2 || y > H - 2) return -1; for (const s2 of others) worst = Math.min(worst, Math.hypot(x - s2[0], y - s2[1])); } return worst; };
        const al0 = Math.hypot(ax, ay), dirs = [[ax / al0, ay / al0], [0, -1], [0, 1], [1, 0], [0.707, -0.707], [0.707, 0.707], [-1, 0], [-0.707, -0.707], [-0.707, 0.707]].filter(([ux]) => !(p === A0.q0 && ux < -0.5)); // (the start arrow comes from the left)
        let lp = null, lw = -Infinity;
        for (const [ux, uy] of dirs) { const c = loopAt(ux, uy), w = clear(c); if (w > lw) { lp = c; lw = w; } if (w > r + 4) break; }
        const { bx, by, ux, uy } = lp, P = lp.P;
        top = Math.min(top, ...P.map((x) => x[1] - 14)); bottom = Math.max(bottom, ...P.map((x) => x[1] + 14));
        const d = `M${P[0][0]},${P[0][1]} C${P[1][0]},${P[1][1]} ${P[2][0]},${P[2][1]} ${P[3][0]},${P[3][1]}`;
        g.append(svg('path', { d, class: cls, 'marker-end': head, 'data-e': k }));
        g.append(svg('text', { x: bx + ux * 42, y: by + uy * 42 + 4, class: 'it-a-t' + (isOn ? ' on' : ''), 'text-anchor': 'middle', 'data-e': k }, label));
        placed.push([bx + ux * 42, by + uy * 42, Array.from(label).length * 7.4 + 6]);
        continue;
      }
      const others = A0.K.filter((x) => x !== p && x !== q).map((x) => pos.get(x));
      let R = diaRoute(pos, p, q, r, edges.has(EDGE_KEY(q, p)), others, W, H, o.layout === 'layers');
      if (!R.clear && o.layout === 'layers') {
        // the lane on the nearer side (above or below all the states), each arrow its own lane
        const ys = centres.map((c) => c[1]), yT = Math.min(...ys) - r - 18, yB = Math.max(...ys) + r + 18;
        const [, py] = pos.get(p), [, qy] = pos.get(q);
        const up = (py - yT) + (qy - yT) <= (yB - py) + (yB - qy);
        R = diaLane(pos.get(p), pos.get(q), r, up ? yT - 12 * lanes.up++ : yB + 12 * lanes.down++);
      }
      top = Math.min(top, R.y0); bottom = Math.max(bottom, R.y1);
      const lb = diaLabel(R.at, centres, placed, r, label);
      g.append(svg('path', { d: R.d, class: cls, 'marker-end': head, 'data-e': k }));
      g.append(svg('text', { x: lb.x, y: lb.y, class: 'it-a-t' + (isOn ? ' on' : ''), 'text-anchor': 'middle', 'data-e': k }, label));
    }
    s.append(g);
    // (taller when an arrow goes out of the picture)
    if (top < 0 || bottom > H) { s.setAttribute('viewBox', '0 ' + top + ' ' + W + ' ' + (bottom - top)); s._y0 = top; s._H = bottom - top; } else s._y0 = 0;
    // the start arrow
    const [qx, qy] = pos.get(A0.q0);
    s.append(svg('path', { d: `M${qx - r - 26},${qy} L${qx - r - 2},${qy}`, class: 'it-a-e it-a-start', 'marker-end': 'url(#it-arr)' }));
    for (const q of A0.K) {
      const [x, y] = pos.get(q);
      const gq = svg('g', { class: 'it-a-q' + (on && on.has(q) ? ' on' : ''), 'data-q': q, tabindex: '0' });
      gq.append(svg('circle', { cx: x, cy: y, r, class: 'it-a-c' }));
      if (A0.F.has(q)) gq.append(svg('circle', { cx: x, cy: y, r: r - 4, class: 'it-a-c2' }));
      // (a Moore machine: the output of the state under its name, A/0)
      if (A0.sub && A0.sub.has(q)) {
        gq.append(svg('text', { x, y: y - 1, class: 'it-a-n', 'text-anchor': 'middle' }, clipT(q, 4)));
        gq.append(svg('text', { x, y: y + 12, class: 'it-a-o', 'text-anchor': 'middle' }, '/' + clipT(A0.sub.get(q), 3)));
      } else { const nq = Array.from(q).length; gq.append(svg('text', { x, y: y + (nq <= 4 ? 5 : 4), class: 'it-a-n', 'text-anchor': 'middle', style: nq <= 3 ? null : nq <= 4 ? 'font-size:12px' : 'font-size:10.5px' }, clipT(q, 6))); }
      gq.append(svg('title', {}, q));
      s.append(gq);
    }
    // moving a state with a finger
    if (!s0) {
      let drag = null;
      const pt = (e) => { const b = s.getBoundingClientRect(); return [(e.clientX - b.left) * s._W / b.width, s._y0 + (e.clientY - b.top) * s._H / b.height]; };
      s.addEventListener('pointerdown', (e) => { const gq = e.target.closest && e.target.closest('.it-a-q'); if (!gq) return; drag = gq.dataset.q; try { s.setPointerCapture(e.pointerId); } catch (x) { } e.preventDefault(); });
      s.addEventListener('pointermove', (e) => { if (!drag) return; const [x, y] = pt(e), R0 = s._r; s._pos.set(drag, [Math.max(R0 + 2, Math.min(s._W - R0 - 2, x)), Math.max(R0 + 40, Math.min(s._Hbase - R0 - 2, y))]); s._redraw(); });
      s.addEventListener('pointerup', () => { drag = null; });
      s.addEventListener('pointercancel', () => { drag = null; });
    }
    return s;
  }
  // the controls of a tape: ⏮ ◀ ▶ ⏭ and Play (one step every 0.5 s, the review of 12-06, 10); go(k) moves, at() the step now, end() the last
  function tapeControls(wrap, go, at, end) {
    let timer = null;
    const playB = A.tapButton({ class: 'chip it-play', type: 'button', 'aria-pressed': 'false' }, () => (timer ? stop() : play()));
    const label = () => { playB.textContent = timer ? '⏸ ' + T('Pause', '一時停止') : '▶ ' + T('Play', '再生'); playB.setAttribute('aria-pressed', String(!!timer)); };
    const stop = () => { if (timer) clearTimeout(timer); timer = null; label(); };
    const tick = () => { if (!wrap.isConnected || at() >= end()) { stop(); return; } go(at() + 1, true); timer = at() >= end() ? (stop(), null) : setTimeout(tick, 500); if (timer) label(); };
    const play = () => { if (at() >= end()) go(0); timer = setTimeout(tick, 500); label(); };
    label();
    const row = el('div', { class: 'it-signs' },
      A.tapButton({ class: 'chip', type: 'button', text: '⏮', 'aria-label': T('To the start', '最初へ') }, () => { stop(); go(0); }),
      A.tapButton({ class: 'chip', type: 'button', text: '◀', 'aria-label': T('One step back', '1 手戻る') }, () => { stop(); go(at() - 1); }),
      A.tapButton({ class: 'chip', type: 'button', text: '▶', 'aria-label': T('One step', '1 手進む') }, () => { stop(); go(at() + 1, true); }),
      A.tapButton({ class: 'chip', type: 'button', text: '⏭', 'aria-label': T('To the end', '最後へ') }, () => { stop(); go(1e9); }), playB);
    return { row, stop };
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
    const bits = Math.max(1, Math.ceil(Math.log2(A0.K.length)));
    const sb = Math.max(1, Math.ceil(Math.log2(A0.S.length)));
    const vcase = A0.K.map((q, i) => '      ' + bits + "'d" + i + ': case (in)\n' + A0.S.map((a, j) => to(q, a) ? '        ' + sb + "'d" + j + ': state <= ' + bits + "'d" + A0.K.indexOf(to(q, a)) + ';  // ' + q + ' -' + a + '-> ' + to(q, a) : '').filter(Boolean).join('\n') + (has(q) ? '\n' : '') + '        default: state <= state;\n      endcase').join('\n');
    return [
      ['py', 'Python', 'DELTA = {\n' + pyT + '\n}\nSTART, ACCEPT = ' + sLit(A0.q0) + ', ' + sLit(acc) + '\n\n' + eg + 'def accepts(w):\n    q = START\n    for a in w:\n        q = DELTA[q].get(a)\n        if q is None:\n            return False\n    return q in ACCEPT'],
      ['js', 'JavaScript', 'const DELTA = {\n' + pyT + '\n};\nconst START = ' + sLit(A0.q0) + ', ACCEPT = new Set(' + sLit(acc) + ');\n' + eg.replace('#', '//') + 'function accepts(w) {\n  let q = START;\n  for (const a of w) { q = DELTA[q][a]; if (q === undefined) return false; }\n  return ACCEPT.has(q);\n}'],
      ['c', 'C', c],
      ['java', 'Java', java],
      ['v', 'Verilog', '// the states: ' + A0.K.map((q, i) => i + ' = ' + q).join(', ') + '; the input: ' + A0.S.map((a, j) => j + ' = ' + a).join(', ') + '\nmodule fsm(input clk, input rst, input [' + (sb - 1) + ':0] in, output acc);\n  reg [' + (bits - 1) + ':0] state;\n  always @(posedge clk) begin\n    if (rst) state <= ' + bits + "'d" + A0.K.indexOf(A0.q0) + ';\n    else case (state)\n' + vcase + '\n      default: state <= state;\n    endcase\n  end\n  assign acc = ' + (acc.length ? acc.map((q) => '(state == ' + bits + "'d" + A0.K.indexOf(q) + ')').join(' | ') : "1'b0") + ';\nendmodule']
    ];
  }
  window.QIT._.auto = { autoParse, autoRun, autoWords, autoNFA, epsClose, autoDef, autoCode, autoInputs, specCheck, coverTests };
  // the panel of an automaton, shared by the tools of items 4 and 5: the text, the definition, the diagram, the tape
  function autoView(p, A0, o) {
    o = o || {};
    const wrap = el('div', { class: 'it-autoview' });
    const def = autoDef(A0);
    const pos = p.autoPos || (p.autoPos = new Map());
    let on = null, pic = null, lit = new Set();
    const dia = el('div', { class: 'it-dia' });
    const big = A0.K.length > DIA_MAXQ;
    const draw = () => { if (big) return; pic = autoDiagram(A0, pos, on, draw, pic, { layout: o.layout, lit }); if (!pic.parentNode) dia.append(pic); };
    if (big) dia.append(el('div', { class: 'it-note', text: TF('The diagram is drawn for up to {0} states; the table has them all.', '状態遷移図は状態 {0} 個までです。表にはすべてあります。', DIA_MAXQ) }));
    draw();
    // (the empty cells of the table in red: the check of the specification)
    const dRows = def.rows.map((r) => r.map((c, i) => (i > 0 && c === '−' ? { text: '−', class: 'it-miss', title: T('No transition', '遷移なし') } : c)));
    wrap.append(el('div', { class: 'it-note it-kind', text: autoNFA(A0) ? T('An NFA (some state has more than one next state, or ε)', 'NFA（次の状態が 2 つ以上ある、または ε がある状態があります）') : autoComplete(A0) ? T('A DFA (one next state for each state and symbol)', 'DFA（どの状態と記号にも次の状態が 1 つ）') : T('A DFA without some transitions (a missing one rejects)', '遷移が足りない DFA（ない遷移では受理しません）') }),
      el('div', { class: 'it-def', text: def.line }), dia, el('div', { class: 'it-note', text: T('→: the start state, ◎: an accepting state. A state can be moved with a finger.', '→ が初期状態、◎ が受理状態。状態の円は指で動かせます。') }),
      fold(T('Transition table δ', '状態遷移表 δ'), false, table(def.head, dRows)));
    // the tape: one symbol a step
    const [rw, inW] = field(isWords(A0.S) ? T('Input (events between spaces)', '入力（イベントを空白で区切る）') : T('Input string', '入力の文字列'), o.word !== undefined ? o.word : '', { ph: A0.S.slice(0, 3).join(autoSep(A0)) });
    const tape = el('div', { class: 'it-tape' });
    const res = el('div', { class: 'it-ans', 'aria-live': 'polite' });
    const log = el('div', { class: 'it-log' });
    let k = 0, run = null, n = 0;
    const setT = (st) => { const a = Array.from(st); return a.length === 1 && !autoNFA(A0) ? a[0] : a.length ? '{' + a.join(', ') + '}' : '∅'; };
    const show = (anim) => {
      const w = autoInputs(A0, inW.value);
      run = autoRun(A0, w);
      n = run.sets.length - 1;
      k = Math.max(0, Math.min(k, run.sets.length - 1));
      // the arrows of the step into k (and the ε arrows inside the set reached)
      lit = new Set();
      if (k > 0) {
        for (const p of run.sets[k - 1]) for (const q of A0.d.get(p).get(w[k - 1]) || []) lit.add(EDGE_KEY(p, q));
        for (const p of run.sets[k]) for (const q of A0.d.get(p).get('') || []) if (run.sets[k].has(q)) lit.add(EDGE_KEY(p, q));
      }
      // the log: one row a step made (it grows while the tape plays)
      log.textContent = '';
      if (k > 0) log.append(table([T('Step', '手'), T('State', '状態'), isWords(A0.S) ? T('Event', 'イベント') : T('Symbol', '記号'), T('Next state', '次の状態')],
        Array.from({ length: Math.min(k, 200) }, (x, i) => ({ cls: i === k - 1 ? 'on' : '', cells: [String(i + 1), setT(run.sets[i]), w[i], setT(run.sets[i + 1])] })), { cls: 'it-logt' }));
      tape.textContent = '';
      tape.append(...w.map((a, i) => el('span', { class: 'it-cell' + (i === k ? ' head' : '') + (i < k ? ' read' : ''), text: a })), el('span', { class: 'it-cell end' + (k === w.length ? ' head' : ''), text: '⊔' }));
      on = run.sets[k] || new Set();
      draw();
      if (anim && lit.size) diaDots(pic, lit);
      const cur = Array.from(on);
      res.textContent = '';
      const step = TF('Step {0} of {1}: state {2}', '{1} 手中 {0} 手目：状態 {2}', k, w.length, cur.length ? (cur.length > 1 || autoNFA(A0) ? '{' + cur.join(', ') + '}' : cur[0]) : '∅');
      res.append(el('div', { text: step }), el('div', { class: 'it-ans-v', text: run.stuck && k >= run.sets.length - 1 ? TF('“{0}” is not in Σ: rejected', '「{0}」は Σ にないので受理しません', run.bad) : k < w.length ? '…' : run.ok ? T('Accepted', '受理する') : T('Rejected', '受理しない') }));
    };
    const tc = tapeControls(wrap, (j, anim) => { k = j; show(anim); }, () => k, () => n);
    const ctl = tc.row;
    inW.addEventListener('input', () => { tc.stop(); k = 1e9; show(); if (o.onWord) o.onWord(inW.value); });
    k = 1e9;
    show();
    const words = autoWords(A0, 10, 60);
    const nfa = autoNFA(A0);
    const sc = specCheck(A0.K, A0.S, (q, a) => A0.d.get(q).get(a) || [], A0.q0, A0.F, true);
    const cover = nfa ? null : coverTests(A0.K, A0.S, (q, a) => (A0.d.get(q).get(a) || [])[0], A0.q0);
    wrap.append(block(T('Run on a string (the tape)', '文字列で動かす（テープ）'), rw, tape, ctl, res, log),
      o.noCheck ? null : specBlock(sc, A0.q0, cover, autoSep(A0)),
      fold(TF('Strings accepted, up to length {0}', '受理する文字列（長さ {0} まで）', 10), false, el('div', { class: 'it-words', text: words.length ? words.map((x) => (x === '' ? 'ε' : x)).join(', ') + (words.length >= 60 ? ', …' : '') : T('none', 'なし') })),
      fold(T('As code (Python, JavaScript, C, Java, Verilog)', 'コードで書く（Python・JavaScript・C・Java・Verilog）'), false, codeBlock(autoCode(A0))));
    return wrap;
  }
  // (the examples: their notes in the language of the page, the review of 12-06, 9)
  const AUTO_EX = () => ({
    three: '# ' + T('the number of 1s is a multiple of 3', '1 の数が 3 の倍数') + '\nstart a\naccept a\na 0 a\na 1 b\nb 0 b\nb 1 c\nc 0 c\nc 1 a',
    nfa: '# ' + T('ends with “ab” (an NFA)', '「ab」で終わる（NFA）') + '\nstart s\naccept u\ns a s\ns b s\ns a t\nt b u',
    eps: '# ' + T('a* then b* (ε)', 'a* のあとに b*（ε）') + '\nstart p\naccept q\np a p\np ε q\nq b q',
    // (the review of 12-06: the events as words; QCalc's own examples)
    vend: '# ' + T('a drink for 150 yen: coins of 50 and 100, then push (no change given)', '150 円の飲み物：50 円玉と 100 円玉、そのあと push（おつりは出ない）') + '\nstart y0\naccept sold\ny0 coin50 y50\ny0 coin100 y100\ny50 coin50 y100\ny50 coin100 y150\ny100 coin50 y150\ny150 push sold\ny50 cancel y0\ny100 cancel y0\ny150 cancel y0',
    login: '# ' + T('a login screen: locked after two failures', 'ログイン画面：2 回失敗するとロック') + '\nstart idle\naccept home\nidle login try1\ntry1 ok home\ntry1 fail again\ntry1 timeout idle\nagain login try2\ntry2 ok home\ntry2 fail locked\ntry2 timeout idle\nhome logout idle'
  });
  tools.automata = function () {
    const p = toolPanel('automata', T('Finite automata (DFA, NFA)', '有限オートマトン（DFA・NFA）'), (p) => {
      const sv = kept('automata') || {};
      const [rT, inT] = field(T('Transitions (one a line)', '遷移（1 行に 1 つ）'), sv.text !== undefined ? sv.text : AUTO_EX().three, { multi: true, rows: 6 });
      const msg = msgEl();
      const out = el('div', { class: 'it-out' });
      const hint = el('div', { class: 'form-hint', text: T('A transition: “q0 0 q1”, “q0 -0-> q1” or “δ(q0, 0) = q1”; several next states or ε make an NFA (“q0 ε q1”). “start q0” and “accept q2 q3”; without “start”, the first state. A symbol is a character or a word (login, ok, timeout: an event; then the input is typed with spaces between). Up to 200 states and 64 symbols.',
        '遷移は「q0 0 q1」「q0 -0-> q1」「δ(q0, 0) = q1」のどれでも。次の状態が 2 つ以上や ε（「q0 ε q1」）があると NFA です。「start q0」と「accept q2 q3」。start がなければ最初の状態。記号は 1 文字か語（login、ok、timeout などのイベント。そのときは入力を空白で区切ります）。状態は 200 個、記号は 64 種類まで。') });
      let word = sv.word || '1011';
      const run = A.debounce(() => {
        keep('automata', { text: inT.value, word });
        msg.textContent = ''; out.textContent = '';
        let A0;
        try { A0 = autoParse(inT.value); } catch (e) { msg.textContent = errText(e); return; }
        out.append(autoView(p, A0, { word, onWord: (w) => { word = w; keep('automata', { text: inT.value, word }); } }));
      }, 250);
      inT.addEventListener('input', () => { p.autoPos = new Map(); run(); });
      p.body.append(el('div', { class: 'it-tool' }, exampleRow([
        [T('1s a multiple of 3', '1 の数が 3 の倍数'), { t: AUTO_EX().three, w: '1011' }], [T('ends with ab (NFA)', 'ab で終わる（NFA）'), { t: AUTO_EX().nfa, w: 'abab' }], ['a*b* (ε)', { t: AUTO_EX().eps, w: 'aab' }],
        [T('Vending machine', '自動販売機'), { t: AUTO_EX().vend, w: 'coin50 coin100 push' }], [T('Login screen', 'ログイン画面'), { t: AUTO_EX().login, w: 'login fail login ok logout' }]
      ], (v) => { inT.value = v.t; word = v.w; p.autoPos = new Map(); run(); }), rT, msg, out, hint));
      p.run = run;
    });
    p.run();
    return p;
  };
  // ================================================================ 5. conversions: regular expression → NFA → DFA → smallest DFA → regular expression
  // A regular expression: a symbol, ε, ∅, ( ), | (or), * (0 or more), + (1 or more), ? (0 or 1); a sign as a symbol after \ (\*).
  // The tree: { t: 'sym', a } { t: 'eps' } { t: 'empty' } { t: 'or', a, b } { t: 'cat', a, b } { t: 'star', a }.
  const RX_MAX = 300;
  function rxParse(src) {
    const s = Array.from(String(src).replace(/\s+/g, ''));
    if (!s.length) throw SetErr('Type a regular expression', '正規表現を入れてください');
    if (s.length > RX_MAX) throw SetErr('Up to {0} characters', '{0} 文字までです', RX_MAX);
    let i = 0;
    const peek = () => s[i];
    function alt() { let a = cat(); while (peek() === '|') { i++; a = { t: 'or', a, b: cat() }; } return a; }
    function cat() {
      let a = null;
      while (i < s.length && peek() !== '|' && peek() !== ')') { const b = post(); a = a ? { t: 'cat', a, b } : b; }
      return a || { t: 'eps' };
    }
    function post() {
      let a = atom();
      while (peek() === '*' || peek() === '+' || peek() === '?') {
        const o = s[i++];
        a = o === '*' ? { t: 'star', a } : o === '+' ? { t: 'cat', a, b: { t: 'star', a } } : { t: 'or', a, b: { t: 'eps' } };
      }
      return a;
    }
    function atom() {
      const c = peek();
      if (c === '(') { i++; const a = alt(); if (peek() !== ')') throw SetErr('A “(” is not closed', '「(」が閉じていません'); i++; return a; }
      if (c === ')' || c === '*' || c === '+' || c === '?' || c === '|') throw SetErr('Not understood here: {0}', 'ここでは読めません：{0}', c);
      i++;
      if (c === 'ε') return { t: 'eps' };
      if (c === '∅') return { t: 'empty' };
      if (c === '\\') { const d = s[i++]; if (d === undefined) throw SetErr('The expression ends too soon', '式が途中で終わっています'); return { t: 'sym', a: d }; }
      return { t: 'sym', a: c };
    }
    const tree = alt();
    if (i < s.length) throw SetErr('Not understood from here: {0}', 'ここから読めません：{0}', s[i]);
    return tree;
  }
  const RXP = { or: 1, cat: 2, star: 3, sym: 4, eps: 4, empty: 4 };
  function rxShow(n, parent) {
    let t;
    switch (n.t) {
      case 'sym': return /[|*+?()\\ε∅]/.test(n.a) ? '\\' + n.a : n.a;
      case 'eps': return 'ε'; case 'empty': return '∅';
      case 'or': t = rxShow(n.a, 'or') + '|' + rxShow(n.b, 'or'); break;
      case 'cat': t = rxShow(n.a, 'cat') + rxShow(n.b, 'cat'); break;
      case 'star': { const a = rxShow(n.a, 'star'); return (n.a.t === 'sym' || n.a.t === 'eps' || n.a.t === 'empty' || /^\(.*\)$/.test(a) && balancedInner(a) ? a : '(' + a + ')') + '*'; }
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
  // Thompson's construction: each part an NFA with one start and one end, joined by ε
  function rxToNFA(tree) {
    let k = 0;
    const K = [], d = new Map(), S = new Set();
    const st = () => { const q = 'q' + k++; K.push(q); d.set(q, new Map()); if (K.length > 400) throw SetErr('The NFA has more than {0} states', 'NFA の状態が {0} 個を超えます', 400); return q; };
    const add = (p, a, q) => { const m = d.get(p); const l = m.get(a) || []; l.push(q); m.set(a, l); if (a) S.add(a); };
    const go = (n) => {
      const i = st(), f = st();
      switch (n.t) {
        case 'sym': add(i, n.a, f); break;
        case 'eps': add(i, '', f); break;
        case 'empty': break;
        case 'cat': { const a = go(n.a), b = go(n.b); add(i, '', a[0]); add(a[1], '', b[0]); add(b[1], '', f); break; }
        case 'or': { const a = go(n.a), b = go(n.b); add(i, '', a[0]); add(i, '', b[0]); add(a[1], '', f); add(b[1], '', f); break; }
        case 'star': { const a = go(n.a); add(i, '', a[0]); add(i, '', f); add(a[1], '', a[0]); add(a[1], '', f); break; }
      }
      return [i, f];
    };
    const [q0, qf] = go(tree);
    return { K, S: Array.from(S).sort(), d, q0, F: new Set([qf]) };
  }
  // the subsets: from ε-closure({q₀}); each new set gets a name (A, B, …); ∅ is a state when needed (to make the DFA complete)
  function subsetDFA(N) {
    const name = (i) => (i < 26 ? String.fromCharCode(65 + i) : 'S' + i);
    const key = (set) => Array.from(set).sort((a, b) => N.K.indexOf(a) - N.K.indexOf(b)).join(',');
    const start = epsClose(N, [N.q0]);
    const sets = [start], keys = [key(start)], rows = [];
    for (let i = 0; i < sets.length; i++) {
      const row = { from: sets[i], to: {} };
      for (const a of N.S) {
        const n2 = new Set();
        for (const q of sets[i]) for (const r of N.d.get(q).get(a) || []) n2.add(r);
        const c = epsClose(N, n2), kk = key(c);
        let j = keys.indexOf(kk);
        if (j < 0) { if (sets.length >= 200) throw SetErr('The DFA has more than {0} states', 'DFA の状態が {0} 個を超えます', 200); sets.push(c); keys.push(kk); j = sets.length - 1; }
        row.to[a] = j;
      }
      rows.push(row);
    }
    const K = sets.map((x, i) => (x.size ? name(i) : '∅'));
    const d = new Map(K.map((q) => [q, new Map()]));
    rows.forEach((r, i) => { for (const a of N.S) d.get(K[i]).set(a, [K[r.to[a]]]); });
    const F = new Set(K.filter((q, i) => Array.from(sets[i]).some((x) => N.F.has(x))));
    return { A: { K, S: N.S.slice(), d, q0: K[0], F }, sets, rows, K, key };
  }
  // the smallest DFA: the states reached from q₀, made complete (a dead state), then split into groups until no group splits (Moore)
  function minimize(D0) {
    const to = (q, a) => (D0.d.get(q).get(a) || [])[0];
    const reach = [D0.q0];
    for (let i = 0; i < reach.length; i++) for (const a of D0.S) { const r = to(reach[i], a); if (r !== undefined && reach.indexOf(r) < 0) reach.push(r); }
    let dead = null;
    const T0 = (q, a) => { const r = to(q, a); if (r !== undefined && reach.indexOf(r) >= 0) return r; if (!dead) dead = '∅'; return dead; };
    const Q = reach.slice();
    const allTo = new Map(Q.map((q) => [q, D0.S.map((a) => T0(q, a))]));
    if (dead && Q.indexOf(dead) < 0) { Q.push(dead); allTo.set(dead, D0.S.map(() => dead)); }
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
    // the groups as states, named by their states
    const groups = new Map();
    for (const q of Q) { const b = block.get(q); if (!groups.has(b)) groups.set(b, []); groups.get(b).push(q); }
    const nm = (b) => (groups.get(b).length === 1 ? groups.get(b)[0] : '{' + groups.get(b).join(',') + '}');
    const K = Array.from(groups.keys()).map(nm);
    const d = new Map(K.map((q) => [q, new Map()]));
    for (const [b, qs] of groups) D0.S.forEach((a, j) => d.get(nm(b)).set(a, [nm(block.get(allTo.get(qs[0])[j]))]));
    const F = new Set(Array.from(groups.entries()).filter(([b, qs]) => D0.F.has(qs[0])).map(([b]) => nm(b)));
    return { A: { K, S: D0.S.slice(), d, q0: nm(block.get(D0.q0)), F }, rounds, Q, unreachable: D0.K.filter((q) => reach.indexOf(q) < 0) };
  }
  // the regular expression of an automaton: the states taken away one by one (a new start S and end E with ε), each label a regular expression
  function autoToRx(A0) {
    const R = new Map();
    const key = (p, q) => p + '\u0000' + q;
    const get = (p, q) => R.get(key(p, q)) || { t: 'empty' };
    const put = (p, q, r) => { const r2 = rxTidy(r); if (r2.t === 'empty') R.delete(key(p, q)); else R.set(key(p, q), r2); };
    const orr = (a, b) => rxTidy({ t: 'or', a, b });
    for (const p of A0.K) for (const [a, l] of A0.d.get(p)) for (const q of l) put(p, q, orr(get(p, q), a === '' ? { t: 'eps' } : { t: 'sym', a }));
    const SS = '\u0001S', EE = '\u0001E'; // (names no state has: a state may be called S or E)
    put(SS, A0.q0, { t: 'eps' });
    for (const f of A0.F) put(f, EE, orr(get(f, EE), { t: 'eps' }));
    const steps = [];
    let left = A0.K.slice();
    while (left.length) {
      // the state with the fewest arrows first (shorter expressions)
      left.sort((x, y) => cnt(x) - cnt(y));
      const k = left.shift();
      const loop = get(k, k), ins = [SS].concat(left).filter((p) => R.has(key(p, k))), outs = left.concat([EE]).filter((q) => R.has(key(k, q)));
      for (const p of ins) for (const q of outs) put(p, q, orr(get(p, q), { t: 'cat', a: get(p, k), b: { t: 'cat', a: { t: 'star', a: loop }, b: get(k, q) } }));
      for (const p of ins) R.delete(key(p, k));
      for (const q of outs) R.delete(key(k, q));
      R.delete(key(k, k));
      steps.push({ q: k, rx: rxShow(get(SS, EE)), n: R.size });
      if (rxShow(get(SS, EE)).length > 4000) throw SetErr('The expression is too long (more than {0} characters)', '式が長すぎます（{0} 文字を超えます）', 4000);
    }
    function cnt(x) { let c = 0; for (const k of R.keys()) { const [p, q] = k.split('\u0000'); if (p === x || q === x) c++; } return c; }
    return { rx: rxTidy(get(SS, EE)), steps };
  }
  // the same language: the two smallest DFAs walked together; the first string that one accepts and the other not (null: the same)
  function sameLang(A1, A2) {
    const S = Array.from(new Set(A1.S.concat(A2.S))).sort();
    const pad = (A0) => ({ K: A0.K, S, d: A0.d, q0: A0.q0, F: A0.F });
    const B1 = pad(A1), B2 = pad(A2);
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
        if (!seen.has(k)) { seen.add(k); queue.push({ s: nx, w: w + a }); }
      }
    }
    return null;
  }
  // a regular expression for programs: anchored, in the forms of JavaScript, Python, Java and POSIX ERE (grep -E)
  function rxCode(tree) {
    const body = (n, parent) => {
      let t;
      switch (n.t) {
        case 'sym': return n.a.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
        case 'eps': return '';
        case 'empty': return '(?!)';
        case 'or': t = body(n.a, 'or') + '|' + body(n.b, 'or'); break;
        case 'cat': t = body(n.a, 'cat') + body(n.b, 'cat'); break;
        case 'star': { const a = body(n.a, 'star'); return (n.a.t === 'sym' ? a : '(?:' + a + ')') + '*'; }
      }
      return parent && RXP[n.t] < RXP[parent] ? '(?:' + t + ')' : t;
    };
    const b = body(tree), posix = b.replace(/\(\?:/g, '(').replace(/\(\?!\)/g, '[^\\s\\S]');
    return [
      ['js', 'JavaScript', '// ' + T('the whole string: ^ and $', '文字列全体：^ と $') + '\nconst re = /^(?:' + b + ')$/;\nre.test("…");'],
      ['py', 'Python', '# ' + T('fullmatch: the whole string', 'fullmatch で文字列全体') + '\nimport re\nre.fullmatch(r"' + b.replace(/"/g, '\\"') + '", "…")'],
      ['java', 'Java', '// ' + T('matches(): the whole string; \\ is written \\\\ in a string', 'matches() は文字列全体。文字列の中では \\ を \\\\ と書く') + '\njava.util.regex.Pattern.matches("' + b.replace(/\\/g, '\\\\').replace(/"/g, '\\"') + '", s);'],
      ['posix', 'POSIX ERE (grep -E)', '# ' + T('no (?: ), so plain ( ); the whole line: ^ and $', '(?: ) がないので ( ) のまま。行全体：^ と $') + "\ngrep -E '^(" + posix.replace(/'/g, "'\\''") + ")$'"]
    ];
  }
  window.QIT._.conv = { rxParse, rxShow, rxTidy, rxToNFA, subsetDFA, minimize, autoToRx, sameLang, rxCode };
  // a text: a regular expression (one line, not a transition) or an automaton
  function readLang(t) {
    const x = String(t).trim();
    if (!x) throw SetErr('Type a regular expression or an automaton', '正規表現かオートマトンを入れてください');
    if (/\n/.test(x) || /^(start|accept|δ|delta)\b/i.test(x) || /^\S+\s+\S+\s+\S+/.test(x) || /->/.test(x)) return { kind: 'auto', A: autoParse(x) };
    const tree = rxParse(x);
    return { kind: 'rx', tree, A: rxToNFA(tree) };
  }
  const autoText = (A0) => ['start ' + A0.q0, 'accept ' + A0.K.filter((q) => A0.F.has(q)).join(' ')].concat(...A0.K.map((p) => [].concat(...Array.from(A0.d.get(p).entries()).map(([a, l]) => l.map((q) => p + ' ' + (a === '' ? 'ε' : a) + ' ' + q))))).join('\n');
  tools.regex = function () {
    const p = toolPanel('regex', T('Regular expressions and automata: conversions', '正規表現とオートマトンの変換'), (p) => {
      const sv = kept('regex') || {};
      const [rA, inA] = field(T('Regular expression or automaton', '正規表現またはオートマトン'), sv.a !== undefined ? sv.a : '(a|b)*abb', { multi: true, rows: 2, ph: '(a|b)*abb' });
      const signs = signRow(inA, [['|', T('or', 'または')], ['*', T('0 or more times', '0 回以上')], ['+', T('1 or more times', '1 回以上')], ['?', T('0 or 1 time', '0 回か 1 回')], ['( )', T('parentheses', 'かっこ')], ['ε', T('the empty string', '空文字列')]]);
      const [rB, inB] = field(T('Same language as (optional)', '同じ言語か調べる相手（任意）'), sv.b !== undefined ? sv.b : '', { multi: true, rows: 1, ph: '(a|b)*a(b|ε)b' });
      const steps = el('div', { class: 'it-ex', role: 'tablist' });
      const msg = msgEl();
      const out = el('div', { class: 'it-out' });
      const hint = el('div', { class: 'form-hint', text: T('A regular expression: a symbol, ( ), | (or), * (0 or more), + (1 or more), ? (0 or 1), ε; a sign as a symbol after \\. In textbooks a + b often means a | b: write it with |. An automaton is written as in “Finite automata”. Each step can be run on strings; the strings accepted up to length 10 are compared.',
        '正規表現：記号、( )、|（または）、*（0 回以上）、+（1 回以上）、?（0 回か 1 回）、ε。記号として使う符号は \\ の後に。教科書の a + b（または）は | で書いてください。オートマトンは「有限オートマトン」と同じ書き方です。どの段階も文字列で動かせます。長さ 10 までの受理する文字列で比べます。') });
      let mode = sv.mode || 'nfa';
      const MODES = [['nfa', T('→ NFA (Thompson)', '→ NFA（トンプソン法）')], ['dfa', T('NFA → DFA (subsets)', 'NFA → DFA（部分集合構成法）')], ['min', T('Smallest DFA', '最小の DFA')], ['rx', T('→ regular expression', '→ 正規表現')]];
      const chips = () => { steps.textContent = ''; for (const [k, label] of MODES) steps.append(A.tapButton({ class: 'chip it-mode' + (k === mode ? ' on' : ''), type: 'button', role: 'tab', 'aria-selected': String(k === mode), text: label }, () => { mode = k; chips(); run(); })); };
      const run = A.debounce(() => {
        keep('regex', { a: inA.value, b: inB.value, mode });
        msg.textContent = ''; out.textContent = '';
        let L;
        try { L = readLang(inA.value); } catch (e) { msg.textContent = errText(e); return; }
        try {
          if (L.kind === 'rx') out.append(block(T('Regular expression', '正規表現'), el('div', { class: 'it-ans' }, el('span', { class: 'it-ans-v', text: rxShow(L.tree) })),
            fold(T('In programs (JavaScript, Python, Java, grep)', 'プログラムで（JavaScript・Python・Java・grep）'), false, codeBlock(rxCode(L.tree)))));
          let A1 = L.A, title = L.kind === 'rx' ? T('NFA by Thompson’s construction', 'トンプソン法の NFA') : T('The automaton', 'オートマトン');
          const extra = [];
          if (mode === 'dfa' || mode === 'min') {
            const D = subsetDFA(A1);
            extra.push(fold(T('Subset construction: each set of NFA states a DFA state', '部分集合構成法：NFA の状態の集合を DFA の 1 つの状態に'), mode === 'dfa',
              table([T('DFA state', 'DFA の状態'), T('Set of NFA states (with ε)', 'NFA の状態の集合（ε を含む）')].concat(A1.S), D.rows.map((r, i) => [D.K[i], '{' + Array.from(r.from).join(', ') + '}'].concat(A1.S.map((a) => D.K[r.to[a]]))))));
            A1 = D.A; title = T('DFA by subsets', '部分集合構成法の DFA');
            if (mode === 'min') {
              const M = minimize(A1);
              const rr = M.rounds.map((b, i) => [String(i)].concat(M.Q.map((q) => String(b.get(q) + 1))));
              extra.push(fold(T('Smallest: the states split into groups until no group splits (the same number: the same group)', '最小化：グループが分かれなくなるまで分ける（同じ番号は同じグループ）'), true,
                table([T('Round', '回')].concat(M.Q), rr), M.unreachable.length ? el('div', { class: 'it-note', text: TF('Not reached from q₀, left out: {0}', 'q₀ から行けないので外した状態：{0}', M.unreachable.join(', ')) }) : null));
              A1 = M.A; title = TF('The smallest DFA ({0} states)', '最小の DFA（状態 {0} 個）', M.A.K.length);
            }
          }
          if (mode === 'rx') {
            const R = autoToRx(A1);
            out.append(block(T('Regular expression of the automaton', 'オートマトンの正規表現'), el('div', { class: 'it-ans' }, el('span', { class: 'it-ans-v', text: rxShow(R.rx) })),
              fold(T('Taking the states away one by one (S → … → E)', '状態を 1 つずつ消す（S → … → E）'), false, table([T('Taken away', '消した状態'), T('S to E now', 'いまの S から E')], R.steps.map((x) => [x.q, x.rx || 'ε']))),
              fold(T('In programs (JavaScript, Python, Java, grep)', 'プログラムで（JavaScript・Python・Java・grep）'), false, codeBlock(rxCode(R.rx)))));
          }
          out.append(...extra, block(title, autoView(p, A1, { word: sv.word || '', noCheck: true, layout: 'layers' })),
            A.tapButton({ class: 'btn', type: 'button', text: T('Open in “Finite automata”', '「有限オートマトン」で開く') }, () => { keep('automata', { text: autoText(A1), word: '' }); A.closePanel(); window.QIT.open('automata', null, A); }));
          // the same language
          if (inB.value.trim()) {
            const L2 = readLang(inB.value);
            const r = sameLang(L.A, L2.A);
            const w1 = autoWords(L.A, 10, 400), w2 = autoWords(L2.A, 10, 400);
            out.prepend(block(T('Same language?', '同じ言語か'), el('div', { class: 'it-ans' }, el('span', { class: 'it-ans-v', text: r === null ? T('Yes: the same language', '同じ言語です') : r.unknown ? T('Not decided (too many states)', '決められません（状態が多すぎます）') : TF('No: “{0}” is accepted by {1} only', '違います：「{0}」は {1} だけが受理します', r.w === '' ? 'ε' : r.w, r.a1 ? T('the first', '上') : T('the second', '下')) })),
              el('div', { class: 'it-note', text: TF('Strings up to length 10: {0} and {1} accepted, {2}', '長さ 10 までの文字列：上 {0} 個、下 {1} 個を受理、{2}', w1.length >= 400 ? '400+' : w1.length, w2.length >= 400 ? '400+' : w2.length, w1.join() === w2.join() ? T('the same', '同じ') : T('not the same', '違う')) })));
          }
        } catch (e) { msg.textContent = errText(e); }
      }, 300);
      inA.addEventListener('input', () => { p.autoPos = new Map(); run(); }); inB.addEventListener('input', run);
      chips();
      p.body.append(el('div', { class: 'it-tool' }, exampleRow([
        ['(a|b)*abb', { a: '(a|b)*abb', b: '' }], ['0(0|1)*1', { a: '0(0|1)*1', b: '' }], ['(ab)*', { a: '(ab)*', b: 'ε|a(ba)*b' }], ['a(b|c)*', { a: 'a(b|c)*', b: 'a(b*c*)*' }]
      ], (v) => { inA.value = v.a; inB.value = v.b; p.autoPos = new Map(); run(); }), rA, signs, steps, rB, msg, out, hint));
      p.run = run;
    });
    p.run();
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
      if (!MNAME.test(q)) throw SetErr('Not a state: {0}', '状態として読めません：{0}', q);
      if (K.indexOf(q) < 0) { if (K.length >= MACH_MAXQ) throw SetErr('Up to {0} states', '状態は {0} 個までです', MACH_MAXQ); K.push(q); d.set(q, new Map()); mo.set(q, new Map()); }
      return q;
    };
    const sym = (a, list, max) => {
      a = String(a).trim();
      if (!SYMW.test(a) || Array.from(a).length > 24) throw SetErr('Not an input or an output: {0} (a word without spaces, commas, / or brackets)', '入力・出力として読めません：{0}（空白・カンマ・/・かっこを含まない語）', a);
      if (list.indexOf(a) < 0) { if (list.length >= max) throw SetErr('Up to {0} kinds of inputs and {1} of outputs', '入力は {0} 種類、出力は {1} 種類までです', MACH_MAXS, MACH_MAXO); list.push(a); }
      return a;
    };
    const inp = (a) => sym(a, S, MACH_MAXS), outp = (o) => sym(o, O, MACH_MAXO);
    const setO = (q, o) => { if (so.has(q) && so.get(q) !== o) throw SetErr('Two outputs for the state {0}', '状態 {0} の出力が 2 つあります', q); so.set(q, o); };
    const setT = (p, a, q, o) => {
      const m = d.get(p);
      if (m.has(a) && m.get(a) !== q) throw SetErr('Two next states for {0} and the input {1}: a sequential machine has one', '{0} と入力 {1} の次の状態が 2 つあります（順序機械では 1 つ）', p, a);
      m.set(a, q);
      if (o !== undefined) { const mm = mo.get(p); if (mm.has(a) && mm.get(a) !== o) throw SetErr('Two outputs for {0} and the input {1}', '{0} と入力 {1} の出力が 2 つあります', p, a); mm.set(a, o); }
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
      if ((m = /^(?:λ|ω|lambda)\s*\(\s*([^,\s]+)\s*,\s*([^)\s]+)\s*\)\s*=\s*(\S+)$/iu.exec(l))) { const p = st(m[1]), a = inp(m[2]), mm = mo.get(p); const o = outp(m[3]); if (mm.has(a) && mm.get(a) !== o) throw SetErr('Two outputs for {0} and the input {1}', '{0} と入力 {1} の出力が 2 つあります', p, a); mm.set(a, o); continue; }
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
        if (!syms.length) throw SetErr('Write the inputs after “state”: state 0 1', '「state」のあとに入力を書いてください：state 0 1');
        head = { syms: syms.map(inp), outCol };
        continue;
      }
      if (head) { rows.push({ l, cells }); continue; }
      // a transition
      const tk = l.replace(/\s*(?:->|→)\s*/g, ' ').split(/[\s,]+/).filter(Boolean);
      if ((m = /^(\S+?)\s*-+\s*([^\s>-]+?)\s*-+>\s*(\S+)$/u.exec(l))) { const [a, o] = io(m[2]); const p = stO(m[1]), q = stO(m[3]); setT(p, a, q, o); continue; }
      if (tk.length === 3) { const p = stO(tk[0]); const [a, o] = io(tk[1]); setT(p, a, stO(tk[2]), o); continue; }
      if (tk.length === 4 && tk.every((x) => x.indexOf('/') < 0)) { setT(st(tk[0]), inp(tk[1]), st(tk[2]), outp(tk[3])); continue; }
      throw SetErr('Write a transition as “A 0/1 B” (Mealy) or “A 0 B” with “out A 1” (Moore): {0}', '遷移は「A 0/1 B」（ミーリー）、または「A 0 B」と「out A 1」（ムーア）の形で書いてください：{0}', l);
    }
    // the rows of the table (the states of the rows first, so that B1 can be read as B and 1)
    if (head) {
      for (const r of rows) st(r.cells[0]);
      for (const r of rows) {
        const p = r.cells[0], want = head.syms.length + (head.outCol ? 1 : 0);
        if (r.cells.length - 1 !== want) throw SetErr('{0} cells, not {1}: {2}', 'マスが {1} 個でなく {0} 個です：{2}', r.cells.length - 1, want, r.l);
        if (head.outCol) setO(p, outp(r.cells[want]));
        head.syms.forEach((a, i) => {
          const c = r.cells[i + 1];
          if (NONE.indexOf(c) >= 0) return;
          if (head.outCol) { setT(p, a, st(c)); return; }
          let mm = /^([^/,]+)[/,](.+)$/.exec(c);
          if (mm) { setT(p, a, st(mm[1]), outp(mm[2])); return; }
          // B1: a state of the table, then the output
          const ways = K.filter((q) => c.length > q.length && c.startsWith(q));
          if (ways.length !== 1) throw SetErr('Not understood as the next state and the output: {0} (write B/1)', '次の状態と出力として読めません：{0}（B/1 の形で書いてください）', c);
          setT(p, a, ways[0], outp(c.slice(ways[0].length)));
        });
      }
    }
    if (!K.length) throw SetErr('Write the transitions, one a line', '遷移を 1 行に 1 つ書いてください');
    if (q0 === null) q0 = K[0];
    const mealy = K.some((q) => mo.get(q).size > 0), moore = so.size > 0;
    if (mealy && moore) throw SetErr('Write the outputs either on the transitions (Mealy: A 0/1 B) or on the states (Moore: out A 1), not both', '出力は遷移（ミーリー：A 0/1 B）か状態（ムーア：out A 1）のどちらかに書いてください');
    if (!mealy && !moore) throw SetErr('Write the outputs: on the transitions (Mealy: A 0/1 B) or on the states (Moore: out A 1)', '出力を書いてください：遷移に（ミーリー：A 0/1 B）、または状態に（ムーア：out A 1）');
    for (const q of K) {
      if (mealy) {
        for (const a of d.get(q).keys()) if (!mo.get(q).has(a)) throw SetErr('No output for {0} and the input {1}', '{0} と入力 {1} の出力がありません', q, a);
        for (const a of mo.get(q).keys()) if (!d.get(q).has(a)) throw SetErr('No next state for {0} and the input {1}', '{0} と入力 {1} の次の状態がありません', q, a);
      } else if (!so.has(q)) throw SetErr('No output for the state {0}', '状態 {0} の出力がありません', q);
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
      head: [T('State', '状態')].concat(M.S, mealy ? [] : [T('Output λ', '出力 λ')]),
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
    let on = null, pic = null, lit = new Set();
    const dia = el('div', { class: 'it-dia' });
    const big = M.K.length > DIA_MAXQ;
    const draw = () => { if (big) return; pic = autoDiagram(model, pos, on, draw, pic, { lit }); if (!pic.parentNode) dia.append(pic); };
    if (big) dia.append(el('div', { class: 'it-note', text: TF('The diagram is drawn for up to {0} states; the table has them all.', '状態遷移図は状態 {0} 個までです。表にはすべてあります。', DIA_MAXQ) }));
    draw();
    const missing = M.K.some((q) => M.S.some((a) => !M.d.get(q).has(a)));
    wrap.append(el('div', { class: 'it-note it-kind', text: mealy ? T('A Mealy machine: the output on each transition (input/output)', 'ミーリー型：出力は遷移ごと（入力/出力）') : T('A Moore machine: the output of each state', 'ムーア型：出力は状態ごと') }),
      el('div', { class: 'it-def', text: def.line }), el('div', { class: 'it-def', text: def.fn }), dia,
      el('div', { class: 'it-note', text: mealy ? T('→: the start state. On each arrow, input/output (1/0: the input 1 gives the output 0). A state can be moved with a finger.', '→ が初期状態。矢印に「入力/出力」（1/0 は入力 1 で出力 0）。状態の円は指で動かせます。') : T('→: the start state. In each state, its output (/0). On each arrow, the input. A state can be moved with a finger.', '→ が初期状態。円の中に状態の出力（/0）、矢印に入力。状態の円は指で動かせます。') }));
    const join = machJoin(M);
    const ex = M.K.length && M.S.length && M.d.get(M.K[0]).size ? (() => { const a = M.S.find((x) => M.d.get(M.K[0]).has(x)); return mealy ? join(M.d.get(M.K[0]).get(a), M.mo.get(M.K[0]).get(a)) : ''; })() : '';
    wrap.append(block(T('State transition table', '状態遷移表'), table(def.head, def.rows.map((r) => r.map((c, i) => (i > 0 && c === '−' ? { text: '−', class: 'it-miss', title: T('No transition', '遷移なし') } : c)))),
      el('div', { class: 'it-note', text: mealy ? TF('Each cell: the next state and the output ({0}).', 'マスは次の状態と出力（{0}）。', ex) + (missing ? ' ' + T('−: no transition (the machine stops).', '−：遷移なし（そこで止まります）。') : '') : T('The cells: the next state; the last column: the output of the state.', 'マスは次の状態、最後の列は状態の出力。') + (missing ? ' ' + T('−: no transition (the machine stops).', '−：遷移なし（そこで止まります）。') : '') }),
      fold(T('Next states δ and outputs λ apart', '次の状態 δ と出力 λ を分けた表'), false, table(def.dHead, def.dRows), table(def.lHead, def.lRows))));
    // the run on an input string: the input tape, the output tape, the table of the states
    const [rw, inW] = field(T('Input string', '入力の文字列'), o.word !== undefined ? o.word : '', { ph: M.S.slice(0, 2).concat(M.S.slice(0, 2)).join(isWords(M.S) ? ' ' : '') });
    const tapeI = el('div', { class: 'it-tape', 'aria-label': T('Input', '入力') });
    const tapeO = el('div', { class: 'it-tape it-tape-o', 'aria-label': T('Output', '出力') });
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
      tapeI.append(el('span', { class: 'it-tape-l', text: T('in', '入力') }), ...xs.slice(0, 60).map((a, i) => el('span', { class: 'it-cell' + (i === k ? ' head' : '') + (i < k ? ' read' : ''), text: a })), xs.length > 60 ? el('span', { class: 'it-cell end', text: '…' }) : el('span', { class: 'it-cell end' + (k === xs.length ? ' head' : ''), text: '⊔' }));
      const shownO = mealy ? r.outs.slice(0, k) : r.outs.slice(0, k + 1);
      tapeO.append(el('span', { class: 'it-tape-l', text: T('out', '出力') }), ...shownO.slice(0, 61).map((x) => el('span', { class: 'it-cell', text: x })), shownO.length > 61 ? el('span', { class: 'it-cell end', text: '…' }) : null);
      on = new Set([r.states[k]]);
      draw();
      if (anim && lit.size) diaDots(pic, lit);
      res.textContent = '';
      res.append(el('div', { text: TF('Step {0} of {1}: state {2}', '{1} 手中 {0} 手目：状態 {2}', k, xs.length, r.states[k]) }),
        el('div', { class: 'it-ans-v', text: r.stop >= 0 && k === n ? (r.bad !== undefined ? TF('“{0}” is not an input of Σ: stopped', '「{0}」は Σ の入力ではないので止まります', r.bad) : TF('No transition from {0} with {1}: stopped', '{0} から入力 {1} の遷移がないので止まります', r.states[k], xs[r.stop])) : k < xs.length ? '…' : T('Done', '終わり') }));
      outV.textContent = '';
      outV.append(el('span', { class: 'it-ans-l', text: T('Output string', '出力の列') + ' ' }), el('span', { class: 'it-ans-v', text: r.outs.join(machSep(M)) || T('(none)', '（なし）') }));
      if (!mealy) outV.append(el('div', { class: 'it-note', text: T('A Moore machine gives the output of q₀ first, before any input: one more output than inputs.', 'ムーア型は入力の前に q₀ の出力を出すので、出力は入力より 1 つ多くなります。') }));
      if (over) outV.append(el('div', { class: 'it-note', text: TF('Up to {0} inputs: the rest is left out', '入力は {0} 個までです（残りは使いません）', MACH_RUN) }));
      // the table of the states: t, q(t), x(t), z(t), q(t+1)
      const rowsT = [];
      // (the rows up to the step now: the table grows while the tape plays)
      for (let t = 0; t <= Math.max(k, mealy ? 0 : 0) && t <= n && rowsT.length < MACH_ROWS; t++) {
        const last = t === n || t === k, cls = t === k - (mealy ? 1 : 0) ? 'on' : '';
        if (mealy) { if (t < k) rowsT.push({ cls, cells: [t, r.states[t], xs[t], r.outs[t], r.states[t + 1]] }); }
        else rowsT.push({ cls, cells: [t, r.states[t], r.outs[t], last ? '' : xs[t], last ? '' : r.states[t + 1]] });
      }
      trace.textContent = '';
      trace.append(table(mealy ? ['t', T('State q(t)', '状態 q(t)'), T('Input x(t)', '入力 x(t)'), T('Output z(t)', '出力 z(t)'), T('Next q(t+1)', '次 q(t+1)')] : ['t', T('State q(t)', '状態 q(t)'), T('Output z(t) = λ(q(t))', '出力 z(t) = λ(q(t))'), T('Input x(t)', '入力 x(t)'), T('Next q(t+1)', '次 q(t+1)')], rowsT, { cls: 'it-trace' }));
      if (n + 1 > MACH_ROWS) trace.append(el('div', { class: 'it-note', text: TF('The first {0} rows', '最初の {0} 行', MACH_ROWS) }));
    };
    const tc = tapeControls(wrap, (j, anim) => { k = j; show(anim); }, () => k, () => nSteps);
    const ctl = tc.row;
    inW.addEventListener('input', () => { tc.stop(); k = 1e9; show(); if (o.onWord) o.onWord(inW.value); });
    k = 1e9;
    show();
    wrap.append(block(T('Run on an input string', '入力の列で動かす'), rw, tapeI, tapeO, ctl, res, outV, el('h4', { class: 'it-h4', text: T('The states, one step a row', '状態の表（1 手 1 行）') }), trace));
    // the check of the specification and the tests passing every transition, with the outputs they should give
    const next1 = (q, a) => M.d.get(q).get(a);
    wrap.append(specBlock(specCheck(M.K, M.S, (q, a) => (M.d.get(q).has(a) ? [M.d.get(q).get(a)] : []), M.q0, null, false), M.q0, coverTests(M.K, M.S, next1, M.q0), machSep(M), (ev) => machRun(M, ev).outs.join(machSep(M) || ' ')));
    // the other kind of machine, with the same outputs
    const N = mealy ? mealyToMoore(M) : mooreToMealy(M);
    const nd = machDef(N);
    wrap.append(fold(mealy ? T('As a Moore machine', 'ムーア型にすると') : T('As a Mealy machine', 'ミーリー型にすると'), false,
      el('div', { class: 'it-note', text: mealy ? T('A state for each state and output arriving there (B with the output 1: B1). The outputs are the same, after the output of q₀ (not used).', '状態と、そこへ入るときの出力の組を 1 つの状態にします（出力 1 で入る B は B1）。出力は、最初の q₀ の出力（使いません）のあとが同じになります。') : T('The output of a transition is the output of the state it goes to. The outputs are the same, without the output of q₀ at the start.', '遷移の出力は、行き先の状態の出力です。出力は、最初の q₀ の出力を除いて同じになります。') }),
      N.K.length > 300 ? el('div', { class: 'it-note', text: TF('{0} states: too many to show', '状態が {0} 個で、表示しきれません', N.K.length) }) : table(nd.head, nd.rows),
      A.tapButton({ class: 'btn', type: 'button', text: T('Use this machine', 'この機械を使う') }, () => { if (o.onOpen) o.onOpen(machText(N)); })));
    wrap.append(fold(T('As code (Python, JavaScript, C, Java, Verilog)', 'コードで書く（Python・JavaScript・C・Java・Verilog）'), false, codeBlock(machCode(M))));
    return wrap;
  }
  const MACH_EX = () => ({
    mealy: '# ' + T('the output is 1 when the last two inputs are 1', '直前の 2 つの入力が 1 のとき出力 1') + '\nstart A\nA 0/0 A\nA 1/0 B\nB 0/0 A\nB 1/1 B',
    moore: '# ' + T('the output is 1 while the number of 1s is odd', '1 の数が奇数の間は出力 1') + '\nstart E\nout E 0\nout O 1\nE 0 E\nE 1 O\nO 0 O\nO 1 E',
    twos: '# ' + T('the two’s complement, the lowest bit first:', '2 の補数（下の桁から）：') + '\n# ' + T('the bits up to the first 1 as they are, then each bit turned over', '最初の 1 まではそのまま、そのあとは各ビットを反転') + '\nstate 0 1\nA A0 B1\nB B1 B0',
    light: '# ' + T('a traffic light with a button for walkers (Moore: the lamps of each state)', '歩行者ボタンつきの信号機（ムーア型：状態ごとの灯火）') + '\nstart green\nout green go\nout yellow slow\nout red stop\nout walk walk\ngreen button yellow\ngreen timer green\nyellow timer red\nred timer walk\nwalk timer green',
    screen: '# ' + T('a login screen (Mealy: what is shown on each event)', 'ログイン画面（ミーリー型：イベントごとの表示）') + '\nstart idle\nidle login/ask auth\nauth ok/show home\nauth fail/beep idle\nauth timeout/beep idle\nhome logout/bye idle'
  });
  tools.machines = function () {
    const p = toolPanel('machines', T('Sequential machines (Mealy, Moore)', '順序機械（ミーリー型・ムーア型）'), (p) => {
      const sv = kept('machines') || {};
      const [rT, inT] = field(T('The machine (one a line, or a table)', '機械（1 行に 1 つ、または表）'), sv.text !== undefined ? sv.text : MACH_EX().mealy, { multi: true, rows: 6 });
      const msg = msgEl();
      const out = el('div', { class: 'it-out' });
      const hint = el('div', { class: 'form-hint', text: T('Mealy: “A 0/1 B” (from A, the input 0 gives the output 1 and goes to B), or “A 0 B 1”. Moore: “A 0 B” with “out A 1” for the output of each state (or the states written A/1). Or a table: a first line “state 0 1” (Moore: “state 0 1 out”), then a row a state with the next state and the output in each cell (B/1 or B1). “start A”; without it, the first state. An input or an output is a character or a word (login, ok, timeout; then the inputs are typed with spaces between). Up to 200 states and 64 kinds of inputs.',
        'ミーリー型は「A 0/1 B」（A で入力 0 なら出力 1 で B へ）、または「A 0 B 1」。ムーア型は「A 0 B」と、状態ごとの出力「out A 1」（または状態を A/1 と書く）。表でも書けます：1 行目に「state 0 1」（ムーア型は「state 0 1 out」）、そのあと 1 行に 1 状態で、マスに次の状態と出力（B/1 か B1）。「start A」がなければ最初の状態。入力と出力は 1 文字か語（login、ok、timeout など。そのときは入力を空白で区切ります）。状態は 200 個、入力は 64 種類まで。') });
      let word = sv.word !== undefined ? sv.word : '0110111';
      const run = A.debounce(() => {
        keep('machines', { text: inT.value, word });
        msg.textContent = ''; out.textContent = '';
        let M;
        try { M = machParse(inT.value); } catch (e) { msg.textContent = errText(e); return; }
        out.append(machView(p, M, { word, onWord: (w) => { word = w; keep('machines', { text: inT.value, word }); }, onOpen: (t) => { inT.value = t; p.machPos = new Map(); run(); inT.scrollIntoView({ block: 'nearest' }); } }));
      }, 250);
      inT.addEventListener('input', () => { p.machPos = new Map(); run(); });
      p.body.append(el('div', { class: 'it-tool' }, exampleRow([
        [T('Mealy: two 1s in a row', 'ミーリー型：1 が 2 つ続く'), { t: MACH_EX().mealy, w: '0110111' }], [T('Moore: odd number of 1s', 'ムーア型：1 の数が奇数'), { t: MACH_EX().moore, w: '1101' }],
        [T('Table: two’s complement', '表：2 の補数'), { t: MACH_EX().twos, w: '01100' }], [T('Traffic light', '信号機'), { t: MACH_EX().light, w: 'timer button timer timer timer' }],
        [T('Login screen', 'ログイン画面'), { t: MACH_EX().screen, w: 'login fail login ok logout' }]
      ], (v) => { inT.value = v.t; word = v.w; p.machPos = new Map(); run(); }), rT, msg, out, hint));
      p.run = run;
    });
    p.run();
    return p;
  };
  // ================================================================ 7. PCM: the amount of data of sound
  // The sampling frequency, the bits a sample, the channels and the time give the amount of data (bit = fs × n × ch × t, ÷ 8 for bytes);
  // also the bit rate, the sampling period 1/fs, the levels 2ⁿ and the sampling theorem (fs > 2 fmax). Every number is worked out by the engine.
  const PCM_LIM = { f: 1e12, t: 1e9, n: 64, ch: 1024 };
  // the engine: a value as a decimal (internal), approx when it is not exact
  async function eng(expr) {
    const r = await A.Bridge.send('calc', { expr, opts: Object.assign(A.engineOpts(), { approx: 'auto', fraction: 'decimal', base: 10, grouping: false, notation: 'auto', precision: 30, units: 'none' }), timeout: 3000 });
    if (!r || !r.ok || r.timeout || !r.result || (r.messages || []).some((m) => m.type === 'error')) return null;
    const v = r.result.split(' ≈ ').pop().replace(/^[≈=]\s*/, '').replace(/−/g, '-').trim();
    if (!/^-?\d+(?:\.\d+)?(?:E[-+]?\d+)?$/i.test(v)) return null;
    return { v, approx: !!r.approx || / ≈ /.test(r.result) };
  }
  // a number typed (with a unit or not) as a number of the unit: "44.1 kHz" → 44100 (Hz)
  async function qty(text, unit) {
    const t = A.toInternal(String(text).trim());
    if (!t) return null;
    if (/^\d+(?:\.\d+)?(?:e[-+]?\d+)?$/i.test(t)) return { v: t, approx: false };
    if (t.length > 60 || /[;{}[\]]/.test(t)) throw SetErr('Not understood: {0}', '読めません：{0}', text);
    const r = await eng('(' + t + ') / (1 ' + unit + ')');
    if (!r) throw SetErr('Not understood: {0}', '読めません：{0}', text);
    return r;
  }
  // a decimal shown: whole and short as it is, else ≈ with 10 significant digits; the decimal sign and the groups of the settings
  function pcmNum(x) {
    let s = x.v, ap = x.approx;
    const [i, f] = s.replace('-', '').split(/E/i)[0].split('.');
    if (/E/i.test(s) || (f && f.length > 10) || (i.length > 15)) {
      const n = Number(s), r = n.toPrecision(10);
      ap = ap || Number(r) !== n || /E/i.test(s) && !/e/.test(r) && String(n) !== s.toLowerCase().replace('+', '');
      s = r.replace(/(\.\d*?)0+(e|$)/, '$1$2').replace(/\.(e|$)/, '$1');
      if (/e/.test(s)) s = s.replace(/e\+?(-?)(\d+)/, ' × 10^$1$2');
    }
    return (ap ? '≈ ' : '') + A.groupText(A.toDisplay(s));
  }
  const PCM_EX = { cd: { f: '44.1 kHz', n: '16', ch: '2', t: '1 min', fm: '20 kHz' }, tel: { f: '8 kHz', n: '8', ch: '1', t: '1 s', fm: '3.4 kHz' }, voice: { f: '16 kHz', n: '16', ch: '1', t: '10 min', fm: '' } };
  tools.pcm = function () {
    const p = toolPanel('pcm', T('PCM: the amount of data of sound', 'PCM（音のデータ量）'), (p) => {
      const sv = Object.assign({}, PCM_EX.cd, kept('pcm') || {});
      const [rF, inF] = field(T('Sampling frequency fs', '標本化周波数 fs'), sv.f, { ph: '44.1 kHz' });
      const [rN, inN] = field(T('Bits a sample (quantization)', '量子化ビット数'), sv.n, { mode: 'numeric', ph: '16' });
      const [rC, inC] = field(T('Channels (1 mono, 2 stereo)', 'チャンネル数（1 モノラル、2 ステレオ）'), sv.ch, { mode: 'numeric', ph: '2' });
      const [rT, inT] = field(T('Time', '時間'), sv.t, { ph: '1 min' });
      const [rM, inM] = field(T('Highest frequency of the sound (optional)', '音の最高周波数（なくてもよい）'), sv.fm, { ph: '20 kHz' });
      const msg = msgEl();
      const out = el('div', { class: 'it-out', 'aria-live': 'polite' });
      const hint = el('div', { class: 'form-hint', text: T('A frequency in Hz, or with its unit (44.1 kHz); a time in seconds, or with units (3 min 20 s). The amount of data = fs × bits × channels × time (bits), ÷ 8 for bytes. MB here is 1,000,000 bytes (as in the exams), MiB 1,048,576 bytes. Every number is worked out by the engine.',
        '周波数は Hz、または単位つき（44.1 kHz）。時間は秒、または単位つき（3 min 20 s）。データ量 = fs × ビット数 × チャンネル数 × 時間（ビット）、÷ 8 でバイト。ここでの MB は 1,000,000 バイト（試験と同じ）、MiB は 1,048,576 バイト。数はすべてエンジンで計算します。') });
      let seq = 0;
      const run = A.debounce(async () => {
        const my = ++seq;
        keep('pcm', { f: inF.value, n: inN.value, ch: inC.value, t: inT.value, fm: inM.value });
        msg.textContent = '';
        try {
          const n = Number(A.toInternal(inN.value.trim())), ch = Number(A.toInternal(inC.value.trim()));
          if (!Number.isInteger(n) || n < 1 || n > PCM_LIM.n) throw SetErr('Bits a sample: a whole number from 1 to {0}', '量子化ビット数は 1〜{0} の整数です', PCM_LIM.n);
          if (!Number.isInteger(ch) || ch < 1 || ch > PCM_LIM.ch) throw SetErr('Channels: a whole number from 1 to {0}', 'チャンネル数は 1〜{0} の整数です', PCM_LIM.ch);
          const f = await qty(inF.value, 'Hz'), t = await qty(inT.value, 's'), fm = inM.value.trim() ? await qty(inM.value, 'Hz') : null;
          if (my !== seq) return;
          if (!f || !(Number(f.v) > 0) || Number(f.v) > PCM_LIM.f) throw SetErr('The sampling frequency: more than 0 Hz, up to 10¹² Hz', '標本化周波数は 0 Hz より大きく 10¹² Hz までです');
          if (!t || !(Number(t.v) >= 0) || Number(t.v) > PCM_LIM.t) throw SetErr('The time: from 0 s to 10⁹ s', '時間は 0〜10⁹ 秒です');
          if (fm && !(Number(fm.v) > 0)) throw SetErr('The highest frequency: more than 0 Hz', '最高周波数は 0 Hz より大きくしてください');
          const F = f.v, Tt = t.v, per = n * ch;
          const bytesUnit = (b) => { const x = Number(b); return x >= 1e12 ? ['TB', '1e12', 'TiB', '1099511627776'] : x >= 1e9 ? ['GB', '1e9', 'GiB', '1073741824'] : x >= 1e6 ? ['MB', '1e6', 'MiB', '1048576'] : ['kB', '1e3', 'KiB', '1024']; };
          const [rate, total, bytes, lev, half] = await Promise.all([eng(F + ' * ' + per), eng(F + ' * ' + per + ' * ' + Tt), eng(F + ' * ' + per + ' * ' + Tt + ' / 8'), eng('2^' + n), eng(F + ' / 2')]);
          if (my !== seq) return;
          if (!rate || !total || !bytes || !lev || !half) throw SetErr('Not worked out (too large?)', '計算できません（大きすぎませんか）');
          const bu = bytesUnit(bytes.v);
          const pu = Number(F) >= 1e7 ? ['ns', '1e9'] : Number(F) >= 1e3 ? ['µs', '1e6'] : Number(F) >= 1 ? ['ms', '1e3'] : ['s', '1'];
          const [dec, bin, kbit, per1] = await Promise.all([eng(bytes.v + ' / ' + bu[1]), eng(bytes.v + ' / ' + bu[3]), eng(rate.v + ' / 1000'), eng(pu[1] + ' / ' + F)]);
          const twice = fm ? await eng('2 * ' + fm.v) : null;
          if (my !== seq) return;
          if (!dec || !bin || !kbit || !per1) throw SetErr('Not worked out (too large?)', '計算できません（大きすぎませんか）');
          const N = pcmNum, hz = (x) => (Number(x.v) >= 1000 ? N({ v: String(Number(x.v) / 1000), approx: x.approx }) + ' kHz' : N(x) + ' Hz');
          const fT = N(f), tT = N(t);
          out.textContent = '';
          const ans = el('div', { class: 'it-ans' }, el('span', { class: 'it-ans-v', text: N(bytes) + ' B' }), el('span', { class: 'it-ans-n', text: ' = ' + N(total) + ' bit' }),
            el('div', { class: 'it-note', text: N(dec) + ' ' + bu[0] + ' (' + N(bin) + ' ' + bu[2] + ')' }));
          const steps = [
            TF('One sample: {0} bit × {1} channel(s) = {2} bit', '1 回の標本化：{0} ビット × {1} チャンネル = {2} ビット', N({ v: String(n) }), N({ v: String(ch) }), N({ v: String(per) })),
            TF('One second: {0} bit × {1} times = {2} bit/s', '1 秒間：{0} ビット × {1} 回 = {2} ビット/秒', N({ v: String(per) }), fT, N(rate)),
            TF('{0} s: {1} bit/s × {0} s = {2} bit, ÷ 8 = {3} B', '{0} 秒間：{1} ビット/秒 × {0} 秒 = {2} ビット、÷ 8 = {3} バイト', tT, N(rate), N(total), N(bytes))
          ];
          const rows = [
            [T('Bit rate', 'ビットレート'), N(rate) + ' bit/s = ' + N(kbit) + ' kbit/s'],
            [T('Sampling period T = 1/fs', '標本化周期 T = 1/fs'), N(per1) + ' ' + pu[0]],
            [T('Levels of quantization 2ⁿ', '量子化の段階 2ⁿ'), '2^' + n + ' = ' + N(lev)],
            [T('Highest frequency taken (fs/2)', '再現できる最高周波数（fs/2）'), hz(half)]
          ];
          let thm = T('The sampling theorem: sample at more than twice the highest frequency of the sound (fs > 2 fmax).', '標本化定理：音の最高周波数の 2 倍より高い周波数で標本化します（fs > 2 fmax）。');
          let ok = null;
          if (fm && twice) {
            ok = Number(F) > Number(twice.v);
            thm += ' ' + (ok ? TF('{0} > 2 × {1} = {2}: the sound is kept.', '{0} > 2 × {1} = {2} なので、音は保たれます。', hz(f), hz(fm), hz(twice)) : TF('{0} ≤ 2 × {1} = {2}: too low, the high sounds turn into other sounds (aliasing).', '{0} ≤ 2 × {1} = {2} なので低すぎます。高い音は別の音になります（エイリアシング）。', hz(f), hz(fm), hz(twice)));
          }
          out.append(block(T('Amount of data', 'データ量'), ans),
            block(T('Steps', '途中式'), el('ol', { class: 'it-steps3' }, ...steps.map((x) => el('li', { text: x })))),
            block('', table(null, rows)),
            el('div', { class: 'it-note it-thm' + (ok === false ? ' it-bad-t' : ''), text: (ok === null ? '' : ok ? '✓ ' : '✗ ') + thm }),
            el('div', { class: 'it-note', text: T('MB: 1,000,000 bytes (as in the exams); MiB: 1,048,576 bytes.', 'MB は 1,000,000 バイト（試験と同じ）、MiB は 1,048,576 バイト。') }));
          out._last = { bytes: bytes.v, total: total.v, rate: rate.v, lev: lev.v, per1: per1.v, half: half.v, ok };
        } catch (e) { if (my !== seq) return; out.textContent = ''; msg.textContent = errText(e); out._last = null; }
      }, 300);
      for (const i of [inF, inN, inC, inT, inM]) i.addEventListener('input', run);
      p.body.append(el('div', { class: 'it-tool' }, exampleRow([
        [T('CD (1 min)', 'CD（1 分）'), PCM_EX.cd], [T('Telephone (1 s)', '電話（1 秒）'), PCM_EX.tel], [T('Voice (10 min)', '音声（10 分）'), PCM_EX.voice]
      ], (v) => { inF.value = v.f; inN.value = v.n; inC.value = v.ch; inT.value = v.t; inM.value = v.fm; run(); }), rF, rN, rC, rT, rM, msg, out, hint));
      p.run = run;
    });
    p.run();
    return p;
  };
})();
