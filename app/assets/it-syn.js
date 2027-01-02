'use strict';
/* QCalc 2.0.0 (group 3, item 15) — formal languages and syntax: infix ↔ reverse Polish (RPN) ↔ Polish with the table of the stack, the value
 * of an RPN step by step (and how to type it on the RPN keys), the syntax tree with the preorder, inorder and postorder, BNF: a derivation and
 * its tree (or why a string cannot be derived), and the test of a regular expression on lines. Read by it.js. */
(function () {
  const Q = window.QIT, H = Q.h;
  const A = new Proxy({}, { get: (o, k) => H.A()[k] });
  const { T, TC, TF, el, svg, block, table, SetErr, clipT, eng, show } = H;
  Q._.syn = Q._.syn || {};

  // ------------------------------------------------------------ expressions: tokens, the tree, the orders
  // (a minus sign binds less than ^: −A^2 = −(A^2), as the engine reads it)
  const OPS = { '+': [1, 'L'], '-': [1, 'L'], '*': [2, 'L'], '/': [2, 'L'], '^': [3, 'R'], 'neg': [2.5, 'R'] };
  // (in RPN and Polish the minus sign is written ~, not to be read as a subtraction)
  const SHOWOP = { '+': '+', '-': '−', '*': '×', '/': '÷', '^': '^', neg: '~' };
  const TOK_MAX = 200;
  function infixTokens(src) {
    const s = H.toEng(String(src)).replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/[−–]/g, '-');
    const out = [];
    let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      const n = /^\d+(\.\d+)?/.exec(s.slice(i));
      if (n) { out.push({ t: 'n', v: n[0] }); i += n[0].length; continue; }
      const w = /^[\p{L}_][\p{L}\p{N}_]*/u.exec(s.slice(i));
      // ((2.0.0, the review of 12-07 16:02, 23) a name before "(" is a function: f(x, y) + 1 → x y f 1 +; its arguments between commas)
      if (w) { i += w[0].length; out.push(/^\s*\(/.test(s.slice(i)) ? { t: 'fn', v: w[0], n: 0 } : { t: 'n', v: w[0] }); continue; }
      if (c === ',' || c === ';') { out.push({ t: 'sep', v: c }); i++; continue; }
      if ('+-*/^()'.indexOf(c) >= 0) {
        // a minus at the start, after ( or after an operator is a sign
        const prev = out[out.length - 1];
        if (c === '-' && (!prev || prev.t === 'op' || prev.v === '(')) out.push({ t: 'op', v: 'neg' });
        else if (c === '+' && (!prev || prev.t === 'op' || prev.v === '(')) { /* a plus sign: nothing */ }
        else out.push({ t: c === '(' || c === ')' ? 'p' : 'op', v: c });
        i++; continue;
      }
      throw SetErr('t.not-understood.769f20', 'Not understood: {0}', '読めない文字：{0}', c);
    }
    if (out.length > TOK_MAX) throw SetErr('t.up-to-tokens.2b7b07', 'Up to {0} tokens', '要素は {0} 個までです', TOK_MAX);
    return out;
  }
  // the shunting-yard method: infix → RPN, with a row for each token (token, what is done, the stack, the output)
  function toRPN(src) {
    const tk = infixTokens(src);
    if (!tk.length) return null;
    const st = [], out = [], rows = [];
    const sh = (x) => (x.t === 'op' ? SHOWOP[x.v] : x.v);
    let prevOperand = false, fnNext = null;
    const calls = []; // (the "(" of a function: its token, to count its arguments)
    for (const x of tk) {
      let act;
      if (fnNext && x.v !== '(') throw SetErr('t.is-missing-after.60606f', '“(” is missing after {0}', '{0} のあとに「(」がありません', fnNext.v);
      if (x.t === 'fn') { if (prevOperand) throw SetErr('t.an-operator-is-missing.62fe73', 'An operator is missing before {0}', '{0} の前に演算子がありません', x.v); st.push(x); fnNext = x; act = T('t.a-function-push.2bef75', 'a function: push', '関数：スタックへ積む'); rows.push([x.v, act, st.map(sh).join(' '), out.map(sh).join(' ')]); continue; }
      if (x.t === 'sep') {
        const moved = [];
        while (st.length && st[st.length - 1].v !== '(') moved.push(st.pop());
        const call = calls[calls.length - 1];
        if (!st.length || !call || st[st.length - 1] !== call.paren) throw SetErr('t.outside-the-brackets-of-a.bfa39e', '“{0}” outside the brackets of a function', '関数のかっこの外に「{0}」があります', x.v);
        if (!prevOperand) throw SetErr('t.an-argument-is-missing.72b1ff', 'An argument is missing before “{0}”', '「{0}」の前に引数がありません', x.v);
        out.push(...moved);
        call.fn.n++;
        prevOperand = false;
        act = (moved.length ? TF('t.pop-to-the-output-until.359d95', 'pop {0} to the output until “(”', '「(」まで {0} を出力へ', moved.map(sh).join(' ')) + ', ' : '') + T('t.the-next-argument.9dd1d2', 'the next argument', '次の引数');
        rows.push([x.v, act, st.map(sh).join(' '), out.map(sh).join(' ')]);
        continue;
      }
      if (x.t === 'n') { if (prevOperand) throw SetErr('t.an-operator-is-missing.62fe73', 'An operator is missing before {0}', '{0} の前に演算子がありません', x.v); out.push(x); act = T('t.to-the-output.5028d1', 'to the output', '出力へ'); prevOperand = true; }
      else if (x.v === '(') { st.push(x); if (fnNext) { calls.push({ fn: fnNext, paren: x }); fnNext = null; } act = T('t.push.dc867c', 'push', 'スタックへ積む'); prevOperand = false; }
      else if (x.v === ')') {
        const moved = [];
        while (st.length && st[st.length - 1].v !== '(') moved.push(st.pop());
        if (!st.length) throw SetErr('t.a-is-missing.90a772', 'A “(” is missing', '「(」がありません');
        const par = st.pop();
        const call = calls.length && calls[calls.length - 1].paren === par ? calls.pop() : null;
        if (!call && !prevOperand) throw SetErr('t.nothing-between-and.d52e1e', 'Nothing between “(” and “)”', '「(」と「)」の間に何もありません');
        out.push(...moved);
        if (call) { if (prevOperand) call.fn.n++; st.pop(); out.push(call.fn); }
        act = (moved.length ? TF('t.pop-to-the-output-until.359d95', 'pop {0} to the output until “(”', '「(」まで {0} を出力へ', moved.map(sh).join(' ')) : T('t.remove.3548f7', 'remove “(”', '「(」を取り除く')) + (call ? ', ' + TF('t.the-function-arguments-to.f9496c', 'the function {0} ({1} arguments) to the output', '関数 {0}（引数 {1} 個）を出力へ', call.fn.v, call.fn.n) : '');
        prevOperand = true;
      } else {
        const [p, as] = OPS[x.v], moved = [];
        if (x.v !== 'neg' && !prevOperand) throw SetErr('t.a-number-is-missing-before.30960d', 'A number is missing before {0}', '{0} の前に数がありません', SHOWOP[x.v]);
        while (x.v !== 'neg' && st.length && st[st.length - 1].t === 'op') {
          const [q] = OPS[st[st.length - 1].v];
          if (q > p || (q === p && as === 'L')) moved.push(st.pop()); else break;
        }
        out.push(...moved);
        st.push(x);
        act = (moved.length ? TF('t.pop-stronger-or-equal.8fc664', 'pop {0} (stronger or equal), ', '{0} を出す（強いか同じ）、', moved.map(sh).join(' ')) : '') + T('t.push.dc867c', 'push', 'スタックへ積む');
        prevOperand = false;
      }
      rows.push([sh(x), act, st.map(sh).join(' '), out.map(sh).join(' ')]);
    }
    if (!prevOperand) throw SetErr('t.the-expression-ends-with-an.46a59c', 'The expression ends with an operator', '式が演算子で終わっています');
    const rest = [];
    while (st.length) { const y = st.pop(); if (y.v === '(' || y.t === 'fn') throw SetErr('t.a-is-not-closed.302918', 'A “(” is not closed', '「(」が閉じていません'); rest.push(y); }
    if (rest.length) { out.push(...rest); rows.push(['', TF('t.the-end-pop.5e7ffb', 'the end: pop {0}', '最後：{0} を出す', rest.map(sh).join(' ')), '', out.map(sh).join(' ')]); }
    return { out, rows, text: out.map(sh).join(' ') };
  }
  // RPN (tokens) → a tree; neg takes one
  function rpnTree(out) {
    const st = [];
    for (const x of out) {
      if (x.t === 'n') st.push({ v: x.v });
      else if (x.t === 'fn') { if (st.length < x.n) throw SetErr('t.not-enough-numbers-for.2a13c7', 'Not enough numbers for {0}', '{0} に使う数が足りません', x.v); st.push({ op: 'fn', name: x.v, args: x.n ? st.splice(st.length - x.n, x.n) : [] }); }
      else if (x.v === 'neg') { if (!st.length) throw SetErr('t.not-enough-numbers-for.2a13c7', 'Not enough numbers for {0}', '{0} に使う数が足りません', '−'); st.push({ op: 'neg', a: st.pop() }); }
      else { if (st.length < 2) throw SetErr('t.not-enough-numbers-for.2a13c7', 'Not enough numbers for {0}', '{0} に使う数が足りません', SHOWOP[x.v]); const b = st.pop(), a = st.pop(); st.push({ op: x.v, a, b }); }
    }
    if (st.length !== 1) throw SetErr('t.values-are-left-an-operator.58d1b9', '{0} values are left: an operator is missing', '値が {0} 個残りました：演算子が足りません', st.length);
    return st[0];
  }
  // RPN or Polish typed (tokens with spaces) → tokens
  function postTokens(src) {
    const toks = H.toEng(String(src)).replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/[−–]/g, '-').trim().split(/\s+/).filter(Boolean);
    if (toks.length > TOK_MAX) throw SetErr('t.up-to-tokens.2b7b07', 'Up to {0} tokens', '要素は {0} 個までです', TOK_MAX);
    return toks.map((t) => {
      if (OPS[t] && t !== 'neg') return { t: 'op', v: t };
      if (t === '~' || t === 'neg' || t === 'u-') return { t: 'op', v: 'neg' };
      if (/^-?\d+(\.\d+)?$/.test(t) || /^[\p{L}_][\p{L}\p{N}_]*$/u.test(t)) return { t: 'n', v: t };
      throw SetErr('t.not-a-number-or-an-operator.92ea4c', 'Not a number or an operator: {0}', '数でも演算子でもありません：{0}', clipT(t, 10));
    });
  }
  function polishTree(tk) {
    let i = 0;
    const go = () => {
      const x = tk[i++];
      if (!x) throw SetErr('t.not-enough-numbers.483747', 'Not enough numbers', '数が足りません');
      if (x.t === 'n') return { v: x.v };
      if (x.v === 'neg') return { op: 'neg', a: go() };
      const a = go(), b = go();
      return { op: x.v, a, b };
    };
    const t = go();
    if (i < tk.length) throw SetErr('t.values-are-left-an-operator.58d1b9', '{0} values are left: an operator is missing', '値が {0} 個残りました：演算子が足りません', tk.length - i);
    return t;
  }
  function infixOf(n, parentP, right) {
    if (!n.op) return String(n.v).replace(/^-/, '−');
    if (n.op === 'fn') return n.name + '(' + n.args.map((a) => infixOf(a)).join(A.commaMode() ? '; ' : ', ') + ')';
    if (n.op === 'neg') { const t = '−' + infixOf(n.a, 3); return parentP !== undefined && parentP > 2.5 ? '(' + t + ')' : t; }
    const p = OPS[n.op][0], as = OPS[n.op][1];
    const t = infixOf(n.a, p + (as === 'R' ? 0.5 : 0)) + ' ' + SHOWOP[n.op] + ' ' + infixOf(n.b, p + (as === 'L' ? 0.5 : 0));
    return parentP !== undefined && parentP > p ? '(' + t + ')' : t;
  }
  const lab = (n) => (n.op === 'fn' ? n.name : n.op === 'neg' ? '−' : n.op ? SHOWOP[n.op] : String(n.v).replace(/^-/, '−'));
  const labP = (n) => (n.op === 'neg' ? '~' : lab(n));
  function orders(t) {
    const pre = [], ino = [], post = [];
    // (in order: left, the node, right; for −x the sign first)
    // (a function: its name, then its arguments, in every order but postorder, as it is written)
    const goIn = (n) => { if (n.op === 'fn') { ino.push(n); n.args.forEach(goIn); return; } if (n.op === 'neg') { ino.push(n); goIn(n.a); return; } if (n.a) goIn(n.a); ino.push(n); if (n.b) goIn(n.b); };
    const goPre = (n) => { pre.push(n); if (n.op === 'fn') { n.args.forEach(goPre); return; } if (n.a) goPre(n.a); if (n.b) goPre(n.b); };
    const goPost = (n) => { if (n.op === 'fn') { n.args.forEach(goPost); post.push(n); return; } if (n.a) goPost(n.a); if (n.b) goPost(n.b); post.push(n); };
    goPre(t); goIn(t); goPost(t);
    return { pre, ino, post };
  }
  // the engine's form of a tree (for the value)
  const ENG_FN = { max: 1, min: 1, abs: 1, sqrt: 1, sin: 1, cos: 1, tan: 1, ln: 1, log: 1, exp: 1, gcd: 1, lcm: 1 };
  function engOf(n) { if (!n.op) return /^-?\d/.test(n.v) ? '(' + n.v + ')' : null; if (n.op === 'fn') { if (!ENG_FN[n.name] || !n.args.length) return null; const a = n.args.map(engOf); return a.every(Boolean) ? n.name + '(' + a.join(';') + ')' : null; } if (n.op === 'neg') { const a = engOf(n.a); return a && '(-' + a + ')'; } const a = engOf(n.a), b = engOf(n.b); return a && b && '(' + a + n.op + b + ')'; }
  // the value of an RPN step by step (JS numbers, the engine checks the whole)
  function rpnEval(out) {
    const st = [], rows = [];
    const f = (x) => H.showN(x, 10);
    for (const x of out) {
      let act;
      if (x.t === 'n') { if (!/^-?\d/.test(x.v)) return null; st.push(Number(x.v)); act = T('t.push.dc867c', 'push', '積む'); }
      else if (x.v === 'neg') { const a = st.pop(); st.push(-a); act = '−' + f(a); }
      else {
        const b = st.pop(), a = st.pop();
        // ((2.0.0, the review of 12-07 14:38, 5) no infinite values: a division by 0, or a value too large, stops with the reason)
        if (x.v === '/' && b === 0) throw SetErr('t.division-by-0-0.b65736', 'Division by 0: {0} ÷ 0', '0 では割れません：{0} ÷ 0', f(a));
        const r = x.v === '+' ? a + b : x.v === '-' ? a - b : x.v === '*' ? a * b : x.v === '/' ? a / b : Math.pow(a, b);
        if (!Number.isFinite(r)) throw SetErr('t.no-number-as-the-answer.46a185', 'No number as the answer: {0}', '答えが数になりません：{0}', f(a) + ' ' + SHOWOP[x.v] + ' ' + f(b));
        st.push(r); act = f(a) + ' ' + SHOWOP[x.v] + ' ' + f(b) + ' = ' + f(r);
      }
      rows.push([x.t === 'op' ? SHOWOP[x.v] : x.v, act, st.map(f).join('  ')]);
    }
    return rows;
  }
  Object.assign(Q._.syn, { toRPN, rpnTree, postTokens, polishTree, infixOf, orders });

  // ------------------------------------------------------------ a tree drawn (leaves in order at the bottom; numbers of an order)
  function drawTree(root, kids, label, o) {
    o = o || {};
    const leaves = [], all = [];
    const walk = (n, d) => { n._d = d; all.push(n); const k = kids(n); if (!k.length) { n._x = leaves.length; leaves.push(n); } else { k.forEach((c) => walk(c, d + 1)); n._x = k.reduce((s, c) => s + c._x, 0) / k.length; } };
    walk(root, 0);
    const maxD = Math.max(...all.map((n) => n._d));
    const nw = Math.max(30, ...all.map((n) => H.txtW(label(n), 13) + 14)), kw = o.num ? Math.max(0, ...Array.from(o.num.values()).map((x) => H.txtW(String(x), 11))) + 3 : 0, cw = nw + 8 + kw, rh = o.rh || 54; // (kw: room for the number beside each node)
    const W = Math.max(1, leaves.length) * cw + 12, Hh = (maxD + 1) * rh + 16;
    const s = svg('svg', { viewBox: `0 0 ${W} ${Hh}`, width: W, height: Hh, class: 'it-stree', role: 'img', 'aria-label': o.aria || T('t.tree.99f5ff', 'Tree', '木') });
    const pos = (n) => [6 + n._x * cw + (cw - kw) / 2, 20 + n._d * rh];
    for (const n of all) for (const c of kids(n)) { const [x1, y1] = pos(n), [x2, y2] = pos(c); s.append(svg('line', { x1, y1: y1 + 12, x2, y2: y2 - 12, class: 'it-st-e' })); }
    for (const n of all) {
      const [x, y] = pos(n), lb = label(n), w = H.txtW(lb, 13) + 14, leaf = !kids(n).length;
      const g = svg('g', { class: 'it-st-n' + (leaf ? ' leaf' : '') + (o.cls ? ' ' + o.cls(n) : '') });
      g.append(svg('rect', { x: x - Math.max(13, w / 2), y: y - 12, width: Math.max(26, w), height: 24, rx: leaf ? 6 : 12 }), svg('text', { x, y: y + 4, 'text-anchor': 'middle' }, lb));
      if (o.num && o.num.has(n)) g.append(svg('text', { x: x + Math.max(13, w / 2) + 3, y: y + 4, class: 'it-st-k' }, String(o.num.get(n))));
      s.append(g);
    }
    return el('div', { class: 'it-tw it-scroll' }, s);
  }

  // ------------------------------------------------------------ BNF: rules, Earley's parser, a derivation and its tree
  const G_RULES = 80, G_ALTS = 300, G_LEN = 60, G_ITEMS = 300000;
  function bnfParse(src) {
    let lines = String(src).split(/\r?\n/).map((x) => x.trim()).filter((x) => x && !x.startsWith('#'));
    if (!lines.length) return null;
    // ((2.6.0, D-278) the rules of a textbook, S → aSb | ε: each name one capital letter at the head of a rule; the other letters are themselves)
    if (lines.every((l) => /^[A-Z]\s*(?:::=|:=|→|->|=)/.test(l))) {
      const heads = new Set(lines.map((l) => l[0]));
      lines = lines.map((l) => l.replace(/"[^"]*"|'[^']*'|[A-Z]/g, (x) => (heads.has(x) ? '<' + x + '>' : x)));
    }
    const rules = [], order = [];
    for (const ln of lines) {
      const m = /^<([^<>]+)>\s*(?:::=|:=|→|->|=)\s*(.*)$/.exec(ln);
      if (!m) throw SetErr('t.a-rule-is.83b376', 'A rule is <name> ::= …: {0}', '規則は <名前> ::= … の形です：{0}', clipT(ln, 20));
      const lhs = m[1].trim();
      if (order.indexOf(lhs) < 0) order.push(lhs);
      // the alternatives (| outside quotes), each a list of symbols
      const alts = [[]];
      const s = m[2];
      let i = 0;
      while (i < s.length) {
        const c = s[i];
        if (/\s/.test(c)) { i++; continue; }
        if (c === '|') { alts.push([]); i++; continue; }
        if (c === '<') { const j = s.indexOf('>', i); if (j < 0) throw SetErr('t.a-is-missing-in.3e3e99', 'A “>” is missing in: {0}', '「>」がありません：{0}', clipT(ln, 20)); alts[alts.length - 1].push({ nt: s.slice(i + 1, j).trim() }); i = j + 1; continue; }
        if (c === '"' || c === "'") { const j = s.indexOf(c, i + 1); if (j < 0) throw SetErr('t.a-quote-is-not-closed-in.0bf0c0', 'A quote is not closed in: {0}', '引用符が閉じていません：{0}', clipT(ln, 20)); for (const ch of Array.from(s.slice(i + 1, j))) alts[alts.length - 1].push({ t: ch }); i = j + 1; continue; }
        if (c === 'ε') { i++; continue; }
        alts[alts.length - 1].push({ t: c }); i++;
      }
      for (const a of alts) rules.push({ lhs, rhs: a });
      if (rules.length > G_ALTS) throw SetErr('t.up-to-alternatives.c05de9', 'Up to {0} alternatives', '選択肢は {0} 個までです', G_ALTS);
    }
    if (order.length > G_RULES) throw SetErr('t.up-to-rules.87f7bc', 'Up to {0} rules', '規則は {0} 個までです', G_RULES);
    for (const r of rules) for (const x of r.rhs) if (x.nt && order.indexOf(x.nt) < 0) throw SetErr('t.has-no-rule.e316e9', '<{0}> has no rule', '<{0}> の規則がありません', x.nt);
    return { rules, start: order[0], order };
  }
  // Earley: sets of items [rule, dot, origin]; the furthest position reached (for the message)
  function earley(G, input) {
    const n = input.length, S = [];
    for (let i = 0; i <= n; i++) S.push({ list: [], seen: new Set() });
    const add = (i, r, d, o) => { const k = r + ',' + d + ',' + o; if (!S[i].seen.has(k)) { S[i].seen.add(k); S[i].list.push([r, d, o]); } };
    G.rules.forEach((r, ri) => { if (r.lhs === G.start) add(0, ri, 0, 0); });
    let count = 0, far = 0;
    const nullable = new Set();
    // the nullable names (for the completion of empty rules)
    for (let ch = true; ch;) { ch = false; for (const r of G.rules) if (!nullable.has(r.lhs) && r.rhs.every((x) => x.nt && nullable.has(x.nt))) { nullable.add(r.lhs); ch = true; } }
    for (let i = 0; i <= n; i++) {
      const L = S[i].list;
      for (let k = 0; k < L.length; k++) {
        if (++count > G_ITEMS) throw SetErr('t.the-grammar-is-too-large-for.d94bb7', 'The grammar is too large for this string', 'この文字列には文法が大きすぎます');
        const [ri, d, o] = L[k], r = G.rules[ri];
        if (L.length) far = i;
        if (d < r.rhs.length) {
          const x = r.rhs[d];
          if (x.nt) { G.rules.forEach((r2, r2i) => { if (r2.lhs === x.nt) add(i, r2i, 0, i); }); if (nullable.has(x.nt)) add(i, ri, d + 1, o); }
          else if (i < n && input[i] === x.t) add(i + 1, ri, d + 1, o);
        } else for (const [rj, dj, oj] of S[o].list) { const rr = G.rules[rj]; if (dj < rr.rhs.length && rr.rhs[dj].nt === r.lhs) add(i, rj, dj + 1, oj); }
      }
    }
    const ok = S[n].list.some(([ri, d, o]) => o === 0 && G.rules[ri].lhs === G.start && d === G.rules[ri].rhs.length);
    // the terminals expected at the furthest position
    const exp = new Set();
    for (const [ri, d] of S[far].list) { const r = G.rules[ri]; if (d < r.rhs.length && r.rhs[d].t) exp.add(r.rhs[d].t); }
    return { ok, S, far, expected: Array.from(exp) };
  }
  // a tree from the completed items: done(A, i, j) when [A → α •, i] is in S[j]
  function bnfTree(G, input, E) {
    const done = new Map();
    E.S.forEach((set, j) => { for (const [ri, d, o] of set.list) { const r = G.rules[ri]; if (d === r.rhs.length) { const k = r.lhs + '|' + o + '|' + j; if (!done.has(k)) done.set(k, []); done.get(k).push(ri); } } });
    const visiting = new Set();
    let budget = 200000;
    function build(Asym, i, j) {
      const key = Asym + '|' + i + '|' + j;
      if (!done.has(key) || visiting.has(key)) return null;
      visiting.add(key);
      try {
        for (const ri of done.get(key)) {
          const kids = split(G.rules[ri].rhs, 0, i, j);
          if (kids) return { nt: Asym, kids: kids.length ? kids : [{ t: 'ε' }] };
        }
        return null;
      } finally { visiting.delete(key); }
    }
    function split(rhs, k, i, j) {
      if (--budget < 0) throw SetErr('t.the-grammar-is-too-large-for.d94bb7', 'The grammar is too large for this string', 'この文字列には文法が大きすぎます');
      if (k === rhs.length) return i === j ? [] : null;
      const x = rhs[k];
      if (x.t) { if (i < j && input[i] === x.t) { const rest = split(rhs, k + 1, i + 1, j); return rest ? [{ t: x.t }].concat(rest) : null; } return null; }
      for (let m = j; m >= i; m--) {
        if (!done.has(x.nt + '|' + i + '|' + m)) continue;
        const sub = build(x.nt, i, m);
        if (!sub) continue;
        const rest = split(rhs, k + 1, m, j);
        if (rest) return [sub].concat(rest);
      }
      return null;
    }
    return build(G.start, 0, input.length);
  }
  // the leftmost derivation from the tree (each step expands the leftmost name)
  function derivation(tree, max) {
    let form = [tree];
    const steps = [];
    const show = (f) => f.map((n) => (n.nt ? '<' + n.nt + '>' : n.t === 'ε' ? '' : n.t)).join(' ').replace(/\s+/g, ' ').trim() || 'ε';
    steps.push(show(form));
    for (let s = 0; s < max; s++) {
      const i = form.findIndex((n) => n.nt);
      if (i < 0) break;
      form = form.slice(0, i).concat(form[i].kids.filter((k) => k.t !== 'ε' || form[i].kids.length === 1).filter((k) => k.t !== 'ε'), form.slice(i + 1));
      steps.push(show(form));
    }
    return steps;
  }
  Object.assign(Q._.syn, { bnfParse, earley, bnfTree, derivation });

  // ------------------------------------------------------------ the modes
  const BNF_EX = '<expr> ::= <expr> + <term> | <term>\n<term> ::= <term> * <factor> | <factor>\n<factor> ::= ( <expr> ) | <digit>\n<digit> ::= 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9';
  const MODES = () => [
    { k: 'rpn', label: T('t.reverse-polish-rpn.ac8351', 'Reverse Polish (RPN)', '逆ポーランド記法'),
      fields: [['x', T('t.expression.97b695', 'Expression', '式'), '(A + B) * (C - D)', { ph: '(A + B) * (C − D)', keys: 'arith' }], ['dir', TC('source', 't.from.3f6605', 'From', '変換元'), 'in', { pick: [['in', T('t.infix.fe77bd', 'Infix', '中置記法')], ['post', T('t.rpn-postfix.e56852', 'RPN (postfix)', '逆ポーランド（後置）')], ['pre', T('t.polish-prefix.e32420', 'Polish (prefix)', 'ポーランド（前置）')]] }]],
      ex: [['(A + B) × (C − D)', { x: '(A + B) * (C - D)', dir: 'in' }], ['A + B × C', { x: 'A + B * C', dir: 'in' }], ['2 ^ 3 ^ 2', { x: '2 ^ 3 ^ 2', dir: 'in' }], ['(3 + 4) × 2 − 5', { x: '(3 + 4) * 2 - 5', dir: 'in' }],
        [T('t.functions-max-a-b-c.de7f29', 'Functions: max(a, b) × c', '関数：max(a, b) × c'), { x: 'max(a, b) * c', dir: 'in' }], ['RPN: 3 4 + 2 ×', { x: '3 4 + 2 *', dir: 'post' }], [T('t.polish-3-4-2.1bd9fc', 'Polish: × + 3 4 2', 'ポーランド：× + 3 4 2'), { x: '* + 3 4 2', dir: 'pre' }]],
      hint: T('t.infix-to-rpn-by-the-stack.f13376', 'Infix to RPN by the stack (the shunting-yard method): numbers go straight to the output; an operator first sends out the operators on the stack that are as strong or stronger (^ is taken from the right), then waits on the stack; “)” sends out everything down to “(”. RPN and Polish: one space between the parts (~ for a minus sign).',
        '中置記法から逆ポーランド記法へはスタックで変換します（操車場アルゴリズム）：数はそのまま出力へ。演算子は、スタックにある同じか強い演算子を先に出してから積みます（^ は右から）。「)」は「(」までを全部出します。逆ポーランド・ポーランドは要素の間に空白を 1 つ（符号のマイナスは ~）。'),
      input: (v) => v.x,
      compute: async (v, ctx) => {
        if (!String(v.x).trim()) return null;
        let tree, rows = null, rpnText;
        if (v.dir === 'in') { const r = toRPN(v.x); if (!r) return null; rows = r.rows; tree = rpnTree(r.out); rpnText = r.text; }
        else { const tk = postTokens(v.x); tree = v.dir === 'post' ? rpnTree(tk) : polishTree(tk); }
        const O = orders(tree);
        const post = O.post.map(labP).join(' '), pre = O.pre.map(labP).join(' '), inf = infixOf(tree);
        rpnText = rpnText || post;
        const blocks = [table([T('t.notation.9f3163', 'Notation', '記法'), T('t.expression.97b695', 'Expression', '式')], [[T('t.infix.fe77bd', 'Infix', '中置記法'), inf], [T('t.rpn-postfix.e56852', 'RPN (postfix)', '逆ポーランド（後置）'), post], [T('t.polish-prefix.e32420', 'Polish (prefix)', 'ポーランド（前置）'), pre]])];
        if (rows) blocks.push(block(T('t.the-stack-token-by-token.c88242', 'The stack, token by token', 'スタックの動き（1 つずつ）'), table([T('t.token.a1141e', 'Token', '要素'), T('t.action.97c89a', 'Action', '動作'), T('t.stack.83e5a0', 'Stack', 'スタック'), T('t.output.4bed33', 'Output', '出力')], rows)));
        const eExpr = engOf(tree);
        let val = null;
        if (eExpr) {
          const ev = O.post.some((n) => n.op === 'fn') ? null : rpnEval(O.post.map((n) => (n.op ? { t: 'op', v: n.op } : { t: 'n', v: n.v })));
          val = await eng(eExpr);
          if (ctx.stale()) return null;
          // (how to type it on QCalc's RPN keys: a number, ENTER; an operation works on the last two)
          const keys = O.post.some((n) => n.op === 'neg' || n.op === 'fn') ? '' : O.post.map((n) => (n.op ? (n.op === '^' ? 'xʸ' : SHOWOP[n.op]) : String(n.v) + ' ENTER')).join(' ').replace(/ ENTER (?=[+−×÷]|xʸ)/g, ' ');
          if (ev) blocks.push(block(T('t.the-value-of-the-rpn-with-a.38cdf6', 'The value of the RPN with a stack', 'スタックで逆ポーランド記法を計算'), table([T('t.token.a1141e', 'Token', '要素'), T('t.action.97c89a', 'Action', '動作'), T('t.stack.83e5a0', 'Stack', 'スタック')], ev),
            keys ? el('div', { class: 'it-note', text: TF('t.on-the-rpn-keys-settings.d4ffda', 'On the RPN keys (Settings): {0}', 'RPN のキー（設定）では：{0}', keys) }) : ''));
        }
        return { ans: v.dir === 'in' ? post : inf, sub: v.dir === 'in' ? T('t.rpn.c228b1', '(RPN)', '（逆ポーランド記法）') : T('t.infix.98b65e', '(infix)', '（中置記法）'), note: val ? TF('t.value-the-engine.687034', 'Value: {0} (the engine)', '値：{0}（エンジン）', show(val.v, val.approx)) : '',
          blocks, answer: inf + ' → ' + post + (val ? ' = ' + show(val.v, val.approx) : ''), copy: v.dir === 'in' ? post : inf, table: rows ? { head: [T('t.token.a1141e', 'Token', '要素'), T('t.action.97c89a', 'Action', '動作'), T('t.stack.83e5a0', 'Stack', 'スタック'), T('t.output.4bed33', 'Output', '出力')], rows, title: inf } : undefined };
      } },
    { k: 'tree', label: T('t.syntax-tree-and-orders.4bf806', 'Syntax tree and orders', '構文木となぞる順'),
      fields: [['x', T('t.expression.97b695', 'Expression', '式'), 'A * (B + C) - D / E', { ph: 'A × (B + C)', keys: 'arith' }], ['ord', T('t.numbers-on-the-tree.e89c22', 'Numbers on the tree', '木に付ける番号'), 'post', { pick: [['pre', T('t.preorder.d41018', 'Preorder', '前順（行きがけ）')], ['in', T('t.inorder.fa5c71', 'Inorder', '間順（通りがけ）')], ['post', T('t.postorder.bccab8', 'Postorder', '後順（帰りがけ）')]] }]],
      ex: [['A × (B + C) − D ÷ E', { x: 'A * (B + C) - D / E' }], ['(1 + 2) × (3 + 4)', { x: '(1 + 2) * (3 + 4)' }], ['−A ^ 2', { x: '-A ^ 2' }]],
      hint: T('t.preorder-the-node-then-the.c3b8cf', 'Preorder: the node, then the left and the right (Polish notation). Inorder: the left, the node, the right (as written, without parentheses). Postorder: the left, the right, then the node (reverse Polish). The numbers on the tree show the order chosen.', '前順（行きがけ順）：節、左、右（ポーランド記法）。間順（通りがけ順）：左、節、右（かっこのない中置記法）。後順（帰りがけ順）：左、右、節（逆ポーランド記法）。木の番号は選んだ順です。'),
      input: (v) => v.x,
      compute: async (v) => {
        const r = toRPN(v.x);
        if (!r) return null;
        const tree = rpnTree(r.out), O = orders(tree);
        const pick = v.ord === 'pre' ? O.pre : v.ord === 'in' ? O.ino : O.post;
        const num = new Map(pick.map((n, i) => [n, i + 1]));
        const kids = (n) => (n.op === 'fn' ? n.args : n.op === 'neg' ? [n.a] : n.op ? [n.a, n.b] : []);
        const rows = [[T('t.preorder.d41018', 'Preorder', '前順（行きがけ）'), O.pre.map(labP).join(' ')], [T('t.inorder.fa5c71', 'Inorder', '間順（通りがけ）'), O.ino.map(lab).join(' ')], [T('t.postorder.bccab8', 'Postorder', '後順（帰りがけ）'), O.post.map(labP).join(' ')]];
        return { ans: pick.map(v.ord === 'in' ? lab : labP).join(' '), sub: '(' + { pre: T('t.preorder.ecdac1', 'preorder', '前順'), in: T('t.inorder.0667af', 'inorder', '間順'), post: T('t.postorder.24c778', 'postorder', '後順') }[v.ord] + ')',
          blocks: [drawTree(tree, kids, lab, { num, aria: T('t.syntax-tree.6bbab5', 'Syntax tree', '構文木') }), table([T('t.order.1d7577', 'Order', '順'), T('t.nodes.9e3254', 'Nodes', '節')], rows)], answer: infixOf(tree) + ': ' + rows.map((x) => x[0] + ' ' + x[1]).join('; '), table: { head: [T('t.order.1d7577', 'Order', '順'), T('t.nodes.9e3254', 'Nodes', '節')], rows, title: infixOf(tree) } };
      } },
    { k: 'bnf', label: 'BNF',
      fields: [['g', T('t.rules-bnf.4706ce', 'Rules (BNF)', '規則（BNF）'), BNF_EX, { multi: true, rows: 5, keys: 'bnf' }], ['s', T('t.string.3df63b', 'String', '文字列'), '2*(3+4)', { ph: '2*(3+4)', keys: 'arith' }]],
      ex: [[T('t.expressions.ae5fcc', 'Expressions', '式'), { g: BNF_EX, s: '2*(3+4)' }], [T('t.not-derivable.a0ec4b', 'Not derivable', '導出できない'), { g: BNF_EX, s: '2+*3' }],
        [T('t.numbers-of-digits.52e23d', 'Numbers of digits', '数字の並び'), { g: '<num> ::= <digit> | <digit> <num>\n<digit> ::= 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9', s: '2026' }],
        [T('t.names.2b7c08', 'Names', '名前'), { g: '<id> ::= <letter> | <id> <letter> | <id> <digit>\n<letter> ::= a | b | c | x | y | z\n<digit> ::= 0 | 1 | 2', s: 'xy2' }],
        ['aⁿbⁿ', { g: '<s> ::= a <s> b | ε', s: 'aaabbb' }]],
      hint: T('t.a-rule-alternatives.29e768', 'A rule: <name> ::= alternatives separated by |. Names in < >; other characters are themselves (quotes for | < > or a space; ε for nothing). The first rule is the start. The derivation always replaces the leftmost name (a leftmost derivation); the tree shows the same.', '規則：<名前> ::= 選択肢を | で区切る。名前は < > で囲みます。ほかの文字はその文字そのもの（| < > や空白は引用符で、何もないは ε）。最初の規則が開始記号です。導出は一番左の名前から置き換えます（最左導出）。木も同じものを表します。'),
      input: (v) => v.s + ' (' + H.oneLine(v.g).slice(0, 60) + ')',
      compute: async (v) => {
        const G = bnfParse(v.g);
        if (!G) return null;
        const raw = String(v.s || '');
        const space = G.rules.some((r) => r.rhs.some((x) => x.t === ' '));
        const input = Array.from(space ? raw : raw.replace(/\s+/g, ''));
        if (input.length > G_LEN) throw SetErr('t.up-to-characters.8d9770', 'Up to {0} characters', '{0} 文字までです', G_LEN);
        const E = earley(G, input);
        if (!E.ok) {
          const at = E.far < input.length ? TF('t.at-character.d3697f', 'at character {0} “{1}”', '{0} 文字目「{1}」で', E.far + 1, input[E.far]) : T('t.at-the-end.c13882', 'at the end', '最後で');
          return { ans: T('t.cannot-be-derived.089c6a', 'Cannot be derived', '導出できません'), sub: '(<' + G.start + '>)', note: TF('t.stuck-expected-here.ee2977', 'Stuck {0}; expected here: {1}', '{0}止まりました。ここに来られるのは：{1}', at, E.expected.length ? E.expected.map((x) => '“' + x + '”').join(' ') : T('t.the-end.689132', '(the end)', '（終わり）')),
            answer: raw + ': ' + T('t.cannot-be-derived.491e6c', 'cannot be derived', '導出できない') };
        }
        const tree = bnfTree(G, input, E);
        const steps = tree ? derivation(tree, 80) : [];
        const kids = (n) => n.kids || [];
        const label = (n) => (n.nt ? '<' + n.nt + '>' : n.t === ' ' ? '␣' : n.t);
        return { ans: T('t.can-be-derived.c7fc2f', 'Can be derived', '導出できます'), sub: TF('t.steps-from.f761d9', '({0} steps from <{1}>)', '（<{1}> から {0} 段階）', steps.length - 1, G.start), stepsTitle: T('t.leftmost-derivation.b84647', 'Leftmost derivation', '最左導出'),
          steps: steps.map((x, i) => (i ? '⇒ ' : '') + x), blocks: tree ? [block(T('t.derivation-tree.b21312', 'Derivation tree', '導出木（構文木）'), drawTree(tree, kids, label, { cls: (n) => (n.nt ? 'nt' : ''), aria: T('t.derivation-tree.b21312', 'Derivation tree', '導出木'), rh: 46 }))] : [],
          answer: raw + ': ' + T('t.can-be-derived.506622', 'can be derived', '導出できる') + ' (' + (steps.length - 1) + ')' };
      } },
    { k: 'rx', label: T('t.regular-expression-test.fea031', 'Regular expression test', '正規表現の一致テスト'),
      fields: [['a', T('t.regular-expression.cdfc76', 'Regular expression', '正規表現'), '(0|1)*01', { ph: '(a|b)*abb', keys: 'regex' }], ['t', T('t.strings-one-a-line.88d277', 'Strings (one per line)', '文字列（1 行に 1 つ）'), '1101\n0110\n01\n', { multi: true, rows: 4, keys: 'word' }]],
      ex: [['(0|1)*01', { a: '(0|1)*01', t: '1101\n0110\n01\n' }], ['a(b|c)*d', { a: 'a(b|c)*d', t: 'ad\nabcbd\nabca\n' }], ['[0-9]{3}-[0-9]{4}', { a: '[0-9]{3}-[0-9]{4}', t: '123-4567\n12-34567\n' }]],
      hint: T('t.each-line-against-the-whole.daad05', 'Each line against the whole expression (✓ matches, ✗ does not). The tool “Regular expressions” shows the parts in colors, the diagram, the automata and the matches in a text.', '各行を式全体と比べます（✓ 一致、✗ 不一致）。道具「正規表現」では、部分の色分け、構文図、オートマトン、文章の中の一致も見られます。'),
      input: (v) => v.a,
      compute: async (v) => {
        if (!String(v.a).trim()) return null;
        const C = Q._.conv, tree = C.rxParse(v.a);
        const ls = String(v.t || '').split(/\r?\n/).slice(0, 200);
        while (ls.length && ls[ls.length - 1] === '') ls.pop();
        // ((2.0.0, 25) look-around and back references: by the RegExp of the page, with a time limit)
        const res = (await C.rxMatchJobs(tree, [{ texts: ls, whole: true, lim: 1 }]))[0];
        const rows = ls.map((l, k) => { const ok = res[k].list.length > 0; return { cells: [ok ? '✓' : '✗', l === '' ? 'ε' : l], cls: ok ? 'it-one' : 'it-bad-r' }; });
        const n = rows.filter((r) => r.cells[0] === '✓').length;
        return { ans: TF('t.of-lines-match.5d13f7', '{0} of {1} lines match', '{1} 行のうち {0} 行が一致', n, rows.length), blocks: [table(null, rows), el('div', { class: 'it-abar' }, A.tapButton({ class: 'chip it-abtn', type: 'button', text: T('t.regular-expressions.3172c4', 'Regular expressions', '正規表現') + ' ›' }, () => Q.open('regex', { state: { a: v.a, t: v.t } }, H.A())))],
          answer: v.a + ': ' + n + '/' + rows.length };
      } }
  ];
  Q.add('syntax', (arg) => H.modeTool('syntax', T('t.formal-languages-and-syntax.593009', 'Formal languages and syntax', '形式言語と構文'), MODES(), arg));
})();
