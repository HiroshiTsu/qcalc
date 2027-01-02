'use strict';
/* QCalc 2.0.0 (group 3, item 13) — predicate logic and logic circuits: ∀ and ∃ over finite ranges with the counterexample or the witness
 * and the negation, the gates with their symbols and truth tables (and with NAND only), a circuit drawn from an expression with switches to
 * tap, the half and full adders and an n-bit addition with its carries, the flip-flops SR, D, JK and T with a timing chart. Read by it.js. */
(function () {
  const Q = window.QIT, H = Q.h;
  const A = new Proxy({}, { get: (o, k) => H.A()[k] });
  const { T, TC, TF, el, svg, block, table, SetErr, clipT, exam } = H;
  const L = () => Q._.logic;

  // ------------------------------------------------------------ predicate logic over finite ranges
  const PR_EVAL = 1000000, PR_DOM = 10000, PR_TIME = 1500;
  // a range: {1..10}, {−3..3}, {1, 2, 5}, 1..10
  function domParse(t) {
    const s = H.toEng(String(t).trim()).replace(/[−–]/g, '-').replace(/^\{|\}$/g, '').trim();
    if (!s) throw SetErr('t.a-range-is-needed-1-10.92fa22', 'A range is needed: {1..10}', '範囲を入れてください：{1..10}');
    const r = /^(-?\d+)\s*(?:\.\.|…)\s*(-?\d+)$/.exec(s);
    if (r) {
      const a = Number(r[1]), b = Number(r[2]);
      if (b < a) throw SetErr('t.the-range-is-empty.bf7b88', 'The range {0} is empty', '範囲 {0} は空です', t);
      if (b - a + 1 > PR_DOM) throw SetErr('t.a-range-has-up-to-values.66bc24', 'A range has up to {0} values', '範囲は {0} 個までです', PR_DOM);
      const out = []; for (let x = a; x <= b; x++) out.push(x); return out;
    }
    // ((2.2.1, KY-1) read as every list of numbers is: 1,000, 2,000 was 1, 0, 2, 0, and with the decimal comma 1; 2 was not read)
    const parts = Q.h.numParts(String(t).trim().replace(/[−–]/g, '-').replace(/^\{|\}$/g, '').trim(), A.commaMode() ? /[;\s]+|,(?=\s)/ : /[,;\s]+/);
    if (parts.length > PR_DOM) throw SetErr('t.a-range-has-up-to-values.66bc24', 'A range has up to {0} values', '範囲は {0} 個までです', PR_DOM);
    return Array.from(new Set(parts.map((x0) => { const x = H.toEng(x0); if (!/^-?\d+(\.\d+)?$/.test(x)) throw SetErr('t.not-a-number-of-a-range.410d0a', 'Not a number of a range: {0}', '範囲の数として読めません：{0}', x); return Number(x); })));
  }
  // tokens of a formula
  function prTokens(src) {
    const s = H.toEng(String(src)), out = [];
    let i = 0;
    const W = { forall: '∀', all: '∀', exists: '∃', some: '∃', and: '∧', or: '∨', not: '¬', mod: 'mod', div: 'div', in: '∈', true: 'T', false: 'F', xor: '⊕', implies: '→', iff: '↔' };
    while (i < s.length) {
      const c = s[i];
      if (/\s/.test(c)) { i++; continue; }
      const three = s.slice(i, i + 3);
      const multi = ['<->', '<=>', '->', '=>', '<=', '>=', '!=', '==', '&&', '||', '..'].find((x) => three.startsWith(x));
      if (multi) { out.push({ t: { '<->': '↔', '<=>': '↔', '->': '→', '=>': '→', '<=': '≤', '>=': '≥', '!=': '≠', '==': '=', '&&': '∧', '||': '∨', '..': '..' }[multi] }); i += multi.length; continue; }
      if ('∀∃∧∨¬→↔⇒⇔⊕=≠<>≤≥+−-*×÷/^()∈,.:{}%|'.indexOf(c) >= 0 || c === '・' || c === '＋' || c === '~' || c === '!' || c === '²' || c === '³') {
        const m = { '⇒': '→', '⇔': '↔', '−': '-', '×': '*', '÷': '/', '・': '∧', '＋': '∨', '~': '¬', '!': '¬', '%': 'mod' }[c] || c;
        if (c === '²' || c === '³') { out.push({ t: '^' }); out.push({ t: 'n', v: c === '²' ? 2 : 3 }); } else out.push({ t: m });
        i++; continue;
      }
      const n = /^\d+(\.\d+)?/.exec(s.slice(i));
      if (n) { out.push({ t: 'n', v: Number(n[0]) }); i += n[0].length; continue; }
      const w = /^[\p{L}_][\p{L}\p{N}_]*/u.exec(s.slice(i));
      if (w) { const lw = w[0].toLowerCase(); if (W[lw]) out.push({ t: W[lw] }); else out.push({ t: 'id', v: w[0] }); i += w[0].length; continue; }
      throw SetErr('t.not-understood.769f20', 'Not understood: {0}', '読めない文字：{0}', c);
    }
    return out;
  }
  const PR_FN = { even: 1, odd: 1, prime: 1, abs: 1, gcd: 2, sqrt: 1, square: 1 };
  function prParse(src) {
    const tk = prTokens(src);
    if (!tk.length) return null;
    let i = 0;
    const peek = (k) => tk[i + (k || 0)];
    const is = (t) => peek() && peek().t === t;
    const want = (t) => { if (!is(t)) throw SetErr('t.is-missing.4ed5bc', '“{0}” is missing', '「{0}」がありません', t); i++; };
    function iff() { let a = imp(); while (is('↔')) { i++; a = { op: 'iff', a, b: imp() }; } return a; }
    function imp() { const a = or(); if (is('→')) { i++; return { op: 'imp', a, b: imp() }; } return a; }
    function or() { let a = xor(); while (is('∨')) { i++; a = { op: 'or', a, b: xor() }; } return a; }
    function xor() { let a = and(); while (is('⊕')) { i++; a = { op: 'xor', a, b: and() }; } return a; }
    function and() { let a = un(); while (is('∧')) { i++; a = { op: 'and', a, b: un() }; } return a; }
    function un() {
      if (is('¬')) { i++; return { op: 'not', a: un() }; }
      if (is('∀') || is('∃')) {
        const q = tk[i++].t, vars = [];
        while (peek() && peek().t === 'id') { vars.push(tk[i++].v); if (is(',') && peek(1) && peek(1).t === 'id' && !(peek(2) && peek(2).t === '(')) i++; else break; }
        if (!vars.length) throw SetErr('t.a-name-is-needed-after.539b42', 'A name is needed after {0}', '{0} のあとに変数の名前が必要です', q);
        let dom = null;
        if (is('∈')) { i++; const st = i; if (is('{')) { while (peek() && !is('}')) i++; want('}'); } else { while (peek() && (peek().t === 'n' || peek().t === '..' || peek().t === '-')) i++; } dom = tk.slice(st, i); }
        if (is(',') || is('.') || is(':')) i++;
        let body = un();
        for (let k = vars.length - 1; k >= 0; k--) body = { op: q === '∀' ? 'all' : 'ex', v: vars[k], dom, a: body };
        return body;
      }
      return cmp();
    }
    function cmp() {
      const a = arith();
      if (a.bool) return a.e;
      const ops = ['=', '≠', '<', '>', '≤', '≥', '|'];
      if (peek() && ops.indexOf(peek().t) >= 0) {
        const o = tk[i++].t;
        const b = arith();
        if (b.bool) throw SetErr('t.a-comparison-of-two-numbers.99fa17', 'A comparison of two numbers is needed', '数どうしの比較が必要です');
        let node = { op: 'cmp', c: o, a: a.e, b: b.e };
        // a chain: 1 ≤ x < 5
        while (peek() && ops.indexOf(peek().t) >= 0 && peek().t !== '|') { const o2 = tk[i++].t, c2 = arith(); node = { op: 'and', a: node, b: { op: 'cmp', c: o2, a: b.e, b: c2.e } }; }
        return node;
      }
      if (a.e.op === 'id') return { op: 'pred', name: a.e.v, args: [] };
      throw SetErr('t.a-comparison-or-a-predicate.4f0768', 'A comparison (= < ≤ …) or a predicate is needed after {0}', '{0} のあとに比較（= < ≤ など）か述語が必要です', showA(a.e));
    }
    // arithmetic (or a formula in parentheses: then bool)
    function arith() { let e = term(); if (e.bool) return e; e = e.e; while (is('+') || is('-')) { const o = tk[i++].t; e = { op: o, a: e, b: req(term()) }; } return { e }; }
    function req(x) { if (x.bool) throw SetErr('t.a-number-is-needed-here.3f31e1', 'A number is needed here', 'ここには数が必要です'); return x.e; }
    function term() { let e = fac(); if (e.bool) return e; e = e.e; while (is('*') || is('/') || is('mod') || is('div')) { const o = tk[i++].t; e = { op: o, a: e, b: req(fac()) }; } return { e }; }
    function fac() { if (is('-')) { i++; const x = fac(); return { e: { op: 'neg', a: req(x) } }; } let e = pw(); if (e.bool) return e; return e; }
    function pw() { const b = prim(); if (b.bool) return b; if (is('^')) { i++; const x = fac(); return { e: { op: '^', a: b.e, b: req(x) } }; } return b; }
    function prim() {
      const t = peek();
      if (!t) throw SetErr('t.the-formula-ends-too-soon.b7692e', 'The formula ends too soon', '式が途中で終わっています');
      if (t.t === 'n') { i++; return { e: { op: 'n', v: t.v } }; }
      if (t.t === 'T' || t.t === 'F') { i++; return { bool: true, e: { op: 'k', v: t.t === 'T' } }; }
      if (t.t === '|') { i++; const a = arith(); want('|'); return { e: { op: 'abs', a: req(a) } }; }
      if (t.t === '(') {
        // a number in parentheses, or a formula
        const save = i;
        i++;
        try { const a = arith(); if (!a.bool && is(')')) { i++; return a; } } catch (e) { }
        i = save + 1;
        const f = iff(); want(')');
        return { bool: true, e: f };
      }
      if (t.t === 'id') {
        i++;
        const lw = t.v.toLowerCase();
        if (is('(')) {
          i++;
          const args = [];
          if (!is(')')) { args.push(req(arith())); while (is(',')) { i++; args.push(req(arith())); } }
          want(')');
          if (PR_FN[lw] !== undefined) {
            if (args.length !== PR_FN[lw]) throw SetErr('t.takes-number-s.d527c7', '{0} takes {1} number(s)', '{0} の引数は {1} 個です', lw, PR_FN[lw]);
            if (lw === 'even' || lw === 'odd' || lw === 'prime') return { bool: true, e: { op: 'pred', name: lw, args } };
            return { e: { op: 'fn', f: lw, args } };
          }
          throw SetErr('t.not-known-even-odd-prime-abs.74aba0', 'Not known: {0}( ) (even, odd, prime, abs, gcd)', '知らない関数：{0}( )（even・odd・prime・abs・gcd）', t.v);
        }
        return { e: { op: 'id', v: t.v } };
      }
      throw SetErr('t.not-understood-here.1985e9', 'Not understood here: {0}', 'ここでは読めません：{0}', t.t);
    }
    const f = iff();
    if (i < tk.length) throw SetErr('t.not-understood-from-here.016b20', 'Not understood from here: {0}', 'ここから読めません：{0}', tk[i].v !== undefined ? tk[i].v : tk[i].t);
    return f;
  }
  const isPrime = (n) => { if (!Number.isInteger(n) || n < 2) return false; if (n < 4) return true; if (n % 2 === 0) return false; for (let d = 3; d * d <= n; d += 2) if (n % d === 0) return false; return true; };
  // a number, or REAL.NONE (6/x for x = 0, √(−1), gcd(2.5, 2)): core/src/real.ts, D-146
  const REAL = window.QalcCore.real, sqrtR = REAL.lift(Math.sqrt), absR = REAL.lift(Math.abs), modR = REAL.lift((a, b) => ((a % b) + b) % b), floorR = REAL.lift(Math.floor);
  function numEval(e, env) {
    const of = (x) => numEval(x, env);
    switch (e.op) {
      case 'n': return e.v;
      case 'id': if (!(e.v in env)) throw SetErr('t.is-not-bound-by-or.2ecbbf', '{0} is not bound by ∀ or ∃', '{0} は ∀ か ∃ で決まっていません', e.v); return env[e.v];
      case 'neg': return REAL.neg(of(e.a));
      case 'abs': return absR(of(e.a));
      case '+': return REAL.add(of(e.a), of(e.b));
      case '-': return REAL.sub(of(e.a), of(e.b));
      case '*': return REAL.mul(of(e.a), of(e.b));
      case '/': return REAL.div(of(e.a), of(e.b));
      case 'mod': return modR(of(e.a), of(e.b));
      case 'div': return floorR(REAL.div(of(e.a), of(e.b)));
      case '^': return REAL.pow(of(e.a), of(e.b));
      case 'fn': { const a = e.args.map(of); return e.f === 'abs' ? absR(a[0]) : e.f === 'gcd' ? REAL.gcd(a[0], a[1]) : e.f === 'sqrt' ? sqrtR(a[0]) : REAL.mul(a[0], a[0]); }
      default: throw SetErr('t.x.5bab61', '?', '?');
    }
  }
  const near = (a, b) => a === b || Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));
  // the truth of a formula; ctx: { n (evaluations), t0, doms (name → values), dflt (values) }
  function prEval(f, env, ctx) {
    if (++ctx.n > PR_EVAL || (ctx.n % 4096 === 0 && Date.now() - ctx.t0 > PR_TIME)) throw SetErr('t.too-many-cases-over-or-s.4139d7', 'Too many cases (over {0} or {1} s): make the ranges smaller', '場合が多すぎます（{0} 回か {1} 秒を超える）：範囲を小さくしてください', PR_EVAL.toLocaleString('en'), PR_TIME / 1000);
    switch (f.op) {
      case 'k': return f.v;
      case 'not': return REAL.not(prEval(f.a, env, ctx));
      case 'and': return REAL.all([() => prEval(f.a, env, ctx), () => prEval(f.b, env, ctx)]);
      case 'or': return REAL.some([() => prEval(f.a, env, ctx), () => prEval(f.b, env, ctx)]);
      case 'xor': return REAL.not(REAL.alike(prEval(f.a, env, ctx), prEval(f.b, env, ctx)));
      case 'imp': return REAL.some([() => REAL.not(prEval(f.a, env, ctx)), () => prEval(f.b, env, ctx)]);
      case 'iff': return REAL.alike(prEval(f.a, env, ctx), prEval(f.b, env, ctx));
      case 'cmp': {
        const a = numEval(f.a, env), b = numEval(f.b, env);
        if (REAL.isNone(a) || REAL.isNone(b)) return REAL.NONE;
        switch (f.c) { case '=': return near(a, b); case '≠': return !near(a, b); case '<': return a < b && !near(a, b); case '>': return a > b && !near(a, b); case '≤': return a < b || near(a, b); case '≥': return a > b || near(a, b); case '|': {
          // ((2.0.0, the review of 12-07 16:14, 31) a | b: b = a×k for some integer k, so 0 | 0 is true (and x | 0 for every x); a divisor 0 is
          // said once under the answer)
          if (near(a, 0)) { const z = near(b, 0); if (!ctx.zero || (z && !ctx.zero.z)) ctx.zero = { b, z }; return z; }
          return Number.isInteger(b / a);
        } }
        return false;
      }
      case 'pred': {
        if (!f.args.length) throw SetErr('t.not-known-write-a-comparison.824d69', 'Not known: {0} (write a comparison, or even(x), odd(x), prime(x))', '使えない述語です：{0}（比較か even(x)・odd(x)・prime(x) で書いてください）', f.name);
        const x = numEval(f.args[0], env);
        if (REAL.isNone(x)) return REAL.NONE;
        return f.name === 'even' ? Number.isInteger(x) && x % 2 === 0 : f.name === 'odd' ? Number.isInteger(x) && Math.abs(x % 2) === 1 : isPrime(x);
      }
      case 'all': case 'ex': {
        const D = domOf(f, ctx);
        // (ctx.none: the first value for which what is after it is neither true nor false)
        const at = (x) => () => { const r = prEval(f.a, Object.assign({}, env, { [f.v]: x }), ctx); if (REAL.isNone(r) && !ctx.none) ctx.none = [f.v, x]; return r; };
        return f.op === 'all' ? REAL.all(D.map(at)) : REAL.some(D.map(at));
      }
      default: throw SetErr('t.x.5bab61', '?', '?');
    }
  }
  function domOf(f, ctx) {
    if (f.dom) { const key = f.dom.map((t) => t.v !== undefined ? t.v : t.t).join(' '); if (!ctx.cache[key]) ctx.cache[key] = domParse(f.dom.map((t) => (t.t === 'n' ? String(t.v) : t.t === '-' ? '-' : t.t === ',' ? ',' : t.t)).join(' ').replace(/- /g, '-').replace(/ \.\. /g, '..')); return ctx.cache[key]; }
    return ctx.doms[f.v] || ctx.dflt;
  }
  // why: the witness or the counterexample of the quantifiers from the outside in
  function prWhy(f, env, ctx, out, depth) {
    if (depth > 4 || (f.op !== 'all' && f.op !== 'ex')) return;
    const D = domOf(f, ctx), want = f.op === 'all' ? false : true;
    for (const x of D) {
      const e2 = Object.assign({}, env, { [f.v]: x });
      if (prEval(f.a, e2, ctx) === want) { out.push({ q: f.op, v: f.v, x, found: true, inner: f.a }); prWhy(f.a, e2, ctx, out, depth + 1); return; }
    }
    out.push({ q: f.op, v: f.v, found: false, n: D.length });
  }
  // shown with the signs
  const PRS = { and: ' ∧ ', or: ' ∨ ', xor: ' ⊕ ', imp: ' → ', iff: ' ↔ ' };
  const PRP = { iff: 1, imp: 2, or: 3, xor: 4, and: 5 };
  function showA(e, p) {
    switch (e.op) {
      case 'n': return String(e.v).replace('-', '−');
      case 'id': return e.v;
      case 'neg': return '−' + showA(e.a, 9);
      case 'abs': return '|' + showA(e.a) + '|';
      case 'fn': return e.f + '(' + e.args.map((x) => showA(x)).join(', ') + ')';
      default: {
        const pr = { '+': 1, '-': 1, '*': 2, '/': 2, mod: 2, div: 2, '^': 3 }[e.op], o = { '+': ' + ', '-': ' − ', '*': '×', '/': '÷', mod: ' mod ', div: ' div ', '^': '^' }[e.op];
        const t = showA(e.a, pr) + o + showA(e.b, pr + (e.op === '^' ? 0 : 0.5));
        return p !== undefined && p > pr ? '(' + t + ')' : t;
      }
    }
  }
  function showF(f, p) {
    switch (f.op) {
      case 'k': return f.v ? 'T' : 'F';
      case 'not': return '¬' + (f.a.op === 'pred' || f.a.op === 'k' || f.a.op === 'not' ? showF(f.a, 9) : '(' + showF(f.a) + ')');
      case 'cmp': return showA(f.a) + ' ' + f.c + ' ' + showA(f.b);
      case 'pred': return f.name + '(' + f.args.map((x) => showA(x)).join(', ') + ')';
      case 'all': case 'ex': { const b = f.a.op === 'all' || f.a.op === 'ex' || f.a.op === 'pred' || f.a.op === 'k' ? showF(f.a, 8) : '(' + showF(f.a) + ')'; const t = (f.op === 'all' ? '∀' : '∃') + f.v + (f.dom ? ' ∈ {…}' : '') + ' ' + b; return p !== undefined && p > 0 && p < 8 ? '(' + t + ')' : t; }
      default: { const pr = PRP[f.op], t = showF(f.a, pr + (f.op === 'imp' ? 0.5 : 0)) + PRS[f.op] + showF(f.b, pr + (f.op === 'imp' ? 0 : 0.5)); return p !== undefined && p > pr ? '(' + t + ')' : t; }
    }
  }
  // ¬ moved inwards (De Morgan for ∀ ∃ ∧ ∨, ¬(p → q) = p ∧ ¬q, the comparisons turned)
  const CNEG = { '=': '≠', '≠': '=', '<': '≥', '>': '≤', '≤': '>', '≥': '<' };
  function prNeg(f) {
    switch (f.op) {
      case 'k': return { op: 'k', v: !f.v };
      case 'not': return f.a;
      case 'and': return { op: 'or', a: prNeg(f.a), b: prNeg(f.b) };
      case 'or': return { op: 'and', a: prNeg(f.a), b: prNeg(f.b) };
      case 'imp': return { op: 'and', a: f.a, b: prNeg(f.b) };
      case 'iff': return { op: 'xor', a: f.a, b: f.b };
      case 'xor': return { op: 'iff', a: f.a, b: f.b };
      case 'all': return { op: 'ex', v: f.v, dom: f.dom, a: prNeg(f.a) };
      case 'ex': return { op: 'all', v: f.v, dom: f.dom, a: prNeg(f.a) };
      case 'cmp': return CNEG[f.c] ? { op: 'cmp', c: CNEG[f.c], a: f.a, b: f.b } : { op: 'not', a: f };
      default: return { op: 'not', a: f };
    }
  }
  Q._.circ = Q._.circ || {};
  Object.assign(Q._.circ, { prParse, prEval, prNeg, showF, domParse, prWhy });

  // ------------------------------------------------------------ gates drawn (the symbols of MIL / ANSI, as in the exams)
  const GW = 46, GH = 34;
  // a gate at (x, y) (top left); n inputs; returns { g, ins: [[x, y]], out: [x, y] }
  function gateShape(kind, x, y, n, cls) {
    const g = svg('g', { class: 'it-gate ' + (cls || '') });
    const h = Math.max(GH, n * 14), w = GW, bub = /^(nand|nor|xnor|not)$/.test(kind);
    const ins = [];
    const pin = (k) => y + h * (k + 1) / (n + 1);
    if (kind === 'not' || kind === 'buf') {
      g.append(svg('path', { d: `M${x} ${y + 4} L${x + w - 10} ${y + h / 2} L${x} ${y + h - 4} Z`, class: 'it-gate-b' }));
      ins.push([x, y + h / 2]);
    } else if (kind === 'and' || kind === 'nand') {
      g.append(svg('path', { d: `M${x} ${y} H${x + w / 2 - 4} A${h / 2} ${h / 2} 0 0 1 ${x + w / 2 - 4} ${y + h} H${x} Z`, class: 'it-gate-b' }));
      for (let k = 0; k < n; k++) ins.push([x, pin(k)]);
    } else {
      const xo = kind === 'xor' || kind === 'xnor' ? 6 : 0;
      g.append(svg('path', { d: `M${x + xo} ${y} Q${x + xo + w * 0.55} ${y} ${x + w - 8} ${y + h / 2} Q${x + xo + w * 0.55} ${y + h} ${x + xo} ${y + h} Q${x + xo + 10} ${y + h / 2} ${x + xo} ${y} Z`, class: 'it-gate-b' }));
      if (xo) g.append(svg('path', { d: `M${x} ${y} Q${x + 10} ${y + h / 2} ${x} ${y + h}`, class: 'it-gate-l' }));
      for (let k = 0; k < n; k++) ins.push([x + (xo ? 2 : 4), pin(k)]);
    }
    let ox = x + w - 8;
    if (kind === 'and' || kind === 'nand') ox = x + w / 2 - 4 + h / 2;
    if (kind === 'not') ox = x + w - 10;
    if (bub) { g.append(svg('circle', { cx: ox + 4, cy: y + h / 2, r: 4, class: 'it-gate-b' })); ox += 8; }
    return { g, ins, out: [ox, y + h / 2], h };
  }
  const GNAME = () => ({ and: 'AND', or: 'OR', not: 'NOT', nand: 'NAND', nor: 'NOR', xor: 'XOR', xnor: 'XNOR' });
  const GFN = { and: (a) => a.every(Boolean), or: (a) => a.some(Boolean), not: (a) => !a[0], nand: (a) => !a.every(Boolean), nor: (a) => !a.some(Boolean), xor: (a) => a.filter(Boolean).length % 2 === 1, xnor: (a) => a.filter(Boolean).length % 2 === 0 };

  // ------------------------------------------------------------ a circuit from an expression of logic (it.js parses it)
  const CI_MAXG = 40;
  // the tree into gates: and/or chains as one gate of up to 4 inputs; → as ¬a ∨ b, ↔ as XNOR
  function toGates(n) {
    if (n.op === 'v') return { kind: 'in', v: n.v };
    if (n.op === 'k') return { kind: 'k', v: n.v };
    if (n.op === 'not') return { kind: 'not', kids: [toGates(n.a)] };
    if (n.op === 'imp') return { kind: 'or', kids: [{ kind: 'not', kids: [toGates(n.a)] }, toGates(n.b)], imp: true };
    if (n.op === 'iff') return { kind: 'xnor', kids: [toGates(n.a), toGates(n.b)] };
    const kids = [];
    const flat = (m) => { if ((n.op === 'and' || n.op === 'or') && m.op === n.op && kids.length < 4) { flat(m.a); flat(m.b); } else kids.push(toGates(m)); };
    if (n.op === 'and' || n.op === 'or') { flat(n.a); flat(n.b); } else { kids.push(toGates(n.a), toGates(n.b)); }
    if (kids.length > 4) throw SetErr('t.up-to-4-inputs-a-gate.86dd47', 'Up to 4 inputs per gate', '1 つのゲートの入力は 4 つまでです');
    return { kind: n.op, kids };
  }
  // the layout: columns by depth, rows by the leaves; the gates numbered X1, X2 … from the inputs
  function circLayout(root) {
    const gates = [];
    let leaf = 0;
    const walk = (g) => {
      if (g.kind === 'in' || g.kind === 'k') { g.col = 0; g.row = leaf++; return; }
      for (const k of g.kids) walk(k);
      g.col = 1 + Math.max(...g.kids.map((k) => k.col));
      g.row = g.kids.reduce((s, k) => s + k.row, 0) / g.kids.length;
      gates.push(g);
    };
    walk(root);
    if (gates.length > CI_MAXG) throw SetErr('t.up-to-gates.696ca1', 'Up to {0} gates', 'ゲートは {0} 個までです', CI_MAXG);
    gates.forEach((g, i) => { g.id = 'X' + (i + 1); });
    return { gates, leaves: leaf };
  }
  function circValue(g, env) {
    if (g.kind === 'in') return !!env[g.v];
    if (g.kind === 'k') return !!g.v;
    return GFN[g.kind](g.kids.map((k) => circValue(k, env)));
  }
  // the drawing: inputs as switches (tap: 0 ↔ 1), wires lit when 1, the output as a lamp
  // ((2.2.1, fix/random-walk-221, RW-2) the layout is made here, of the tree drawn: it was given beside it, and the half adder got that of another
  // copy of its tree: every place NaN, and nothing was drawn)
  function circDraw(root, env, onTap) {
    const lay = circLayout(root);
    const cw = 92, rh = 44, y0 = 16;
    const labs = [];
    const lw0 = (g) => { if (g.kind === 'in') labs.push(g.v + '=0'); (g.kids || []).forEach(lw0); };
    lw0(root);
    const swW = Math.max(32, ...labs.map((t) => H.txtW(t, 12) + 12)), x0 = swW + 14;
    const maxCol = root.col || 0;
    const W = x0 + (maxCol + 1) * cw + 40, Hh = y0 + Math.max(1, lay.leaves) * rh + 10;
    const s = svg('svg', { viewBox: `0 0 ${W} ${Hh}`, width: W, height: Hh, class: 'it-circ', role: 'img', 'aria-label': T('t.circuit.a13e1f', 'Circuit', '回路') });
    const wires = svg('g'), parts = svg('g');
    s.append(wires, parts);
    const place = (g) => {
      const v = circValue(g, env);
      if (g.kind === 'in' || g.kind === 'k') {
        const cx = x0 - 6 - swW / 2, cy = y0 + g.row * rh + rh / 2;
        const t = svg('g', { class: 'it-sw' + (v ? ' on' : '') + (g.kind === 'in' ? ' it-sw-t' : ''), tabindex: g.kind === 'in' ? '0' : undefined, role: g.kind === 'in' ? 'switch' : undefined, 'aria-checked': g.kind === 'in' ? String(v) : undefined, 'aria-label': g.kind === 'in' ? g.v + ' = ' + (v ? 1 : 0) : undefined, 'data-v': g.v });
        t.append(svg('rect', { x: cx - swW / 2, y: cy - 12, width: swW, height: 24, rx: 6, class: 'it-sw-b' }), svg('text', { x: cx, y: cy + 4, 'text-anchor': 'middle', class: 'it-sw-t' }, (g.kind === 'in' ? g.v + '=' : '') + (v ? 1 : 0)));
        if (g.kind === 'in') { t.addEventListener('click', () => onTap(g.v)); t.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onTap(g.v); } }); }
        parts.append(t);
        g.out = [cx + swW / 2, cy]; g.lit = v;
        return;
      }
      for (const k of g.kids) place(k);
      const x = x0 + (g.col - 1) * cw + 26, yc = y0 + g.row * rh + rh / 2;
      const sh = gateShape(g.kind, x, 0, g.kids.length, v ? 'on' : '');
      sh.g.setAttribute('transform', `translate(0 ${yc - sh.h / 2})`);
      parts.append(sh.g, svg('text', { x: x + GW / 2 - 6, y: yc - sh.h / 2 - 3, 'text-anchor': 'middle', class: 'it-gate-id' }, g.id));
      g.kids.forEach((k, j) => {
        const [px, py0] = sh.ins[j], py = py0 + yc - sh.h / 2, [qx, qy] = k.out;
        const mx = Math.max(qx + 8, px - 14 - j * 3);
        wires.append(svg('path', { d: `M${qx} ${qy} H${mx} V${py} H${px}`, class: 'it-wire' + (k.lit ? ' on' : '') }));
      });
      g.out = [sh.out[0], sh.out[1] + yc - sh.h / 2]; g.lit = v;
    };
    place(root);
    const [ox, oy] = root.out;
    wires.append(svg('path', { d: `M${ox} ${oy} H${ox + 16}`, class: 'it-wire' + (root.lit ? ' on' : '') }));
    parts.append(svg('circle', { cx: ox + 26, cy: oy, r: 10, class: 'it-lamp' + (root.lit ? ' on' : '') }), svg('text', { x: ox + 26, y: oy + 4, 'text-anchor': 'middle', class: 'it-sw-t' }, root.lit ? '1' : '0'));
    return s;
  }
  function circShow(g) {
    if (g.kind === 'in') return g.v;
    if (g.kind === 'k') return g.v ? '1' : '0';
    return GNAME()[g.kind] + '(' + g.kids.map((k) => (k.id || circShow(k))).join(', ') + ')';
  }
  Object.assign(Q._.circ, { toGates, circLayout, circValue });

  // ------------------------------------------------------------ adders
  function addBits(a, b) {
    const n = Math.max(a.length, b.length), A2 = a.padStart(n, '0'), B2 = b.padStart(n, '0');
    let c = 0;
    const rows = [];
    let s = '';
    for (let i = n - 1; i >= 0; i--) {
      const x = Number(A2[i]), y = Number(B2[i]), t = x + y + c, si = t & 1, co = t >> 1;
      rows.push({ i: n - 1 - i, a: x, b: y, cin: c, s: si, cout: co });
      s = si + s; c = co;
    }
    return { n, rows, sum: s, carry: c, A2, B2 };
  }
  Object.assign(Q._.circ, { addBits });

  // ------------------------------------------------------------ flip-flops
  const FF = {
    sr: { ins: ['S', 'R'], next: (q, [s, r]) => (s && r ? null : s ? 1 : r ? 0 : q), eq: 'Q⁺ = S + R̄·Q  (S·R = 0)' },
    d: { ins: ['D'], next: (q, [d]) => d, eq: 'Q⁺ = D' },
    jk: { ins: ['J', 'K'], next: (q, [j, k]) => (j && k ? 1 - q : j ? 1 : k ? 0 : q), eq: 'Q⁺ = J·Q̄ + K̄·Q' },
    t: { ins: ['T'], next: (q, [t]) => (t ? 1 - q : q), eq: 'Q⁺ = T ⊕ Q' }
  };
  // the inputs typed (A=1 B=0; the ones not named are 0). ((2.2.1, IN-1) A=2, A=10 and a name that is not there were passed over without a word)
  function inputsIn(t, vars) {
    const env = {}, bad = [];
    for (const w of String(t || '').replace(/\s*=\s*/g, '=').split(/[\s,;]+/).filter(Boolean)) { const m = /^([\p{L}_][\p{L}\p{N}_]*)=([01])$/u.exec(w); if (m && vars.includes(m[1])) env[m[1]] = m[2] === '1' ? 1 : 0; else bad.push(w); }
    if (bad.length) throw SetErr('t.not-understood.769f20', 'Not understood: {0}', '読めない文字：{0}', bad.slice(0, 3).join(' '));
    for (const x of vars) if (!(x in env)) env[x] = 0;
    return env;
  }
  // a number to add: bits (in groups too), or a whole number in base 10. ((2.2.1, NT-1) 1 2 was 12)
  function bitsIn(t, nm, base) {
    const s = String(t).trim();
    if (!s) return null;
    if (base === '10') return BigInt(Q.h.numIn(s, nm, { int: true, min: 0, max: 999999999999999 })).toString(2);
    const b = s.replace(/^0b/i, '').replace(/[\s_]/g, '');
    if (!/^[01]{1,64}$/.test(b)) throw SetErr('t.up-to-64-bits-of-0-and-1.77b4de', '{0}: up to 64 bits of 0 and 1', '{0}：0 と 1 で 64 ビットまでです', nm);
    return b;
  }
  Object.assign(Q._.circ, { inputsIn, bitsIn });
  const FF_MAX = 64;
  function ffRun(kind, seq, q0) {
    const F = FF[kind], n = F.ins.length;
    const toks = String(seq).trim().split(/[\s,;/|]+/).filter(Boolean);
    if (toks.length > FF_MAX) throw SetErr('t.up-to-clock-pulses.61dd4e', 'Up to {0} clock pulses', 'クロックは {0} 回までです', FF_MAX);
    const steps = [];
    let q = q0;
    for (const t of toks) {
      if (!new RegExp('^[01]{' + n + '}$').test(t)) throw SetErr('t.each-pulse-bits-as.bb27df', 'Each pulse: {0} bits ({1}), as “{2}”', '1 回ごとに {0} ビット（{1}）、「{2}」のように', n, F.ins.join(''), n === 2 ? '10' : '1');
      const v = t.split('').map(Number);
      const nq = F.next(q, v);
      const act = nq === null ? 'bad' : kind === 'd' ? (v[0] ? 'set' : 'reset') : nq === q ? (kind === 't' || kind === 'jk' ? 'hold' : 'hold') : kind === 't' || (kind === 'jk' && v[0] && v[1]) ? 'toggle' : nq ? 'set' : 'reset';
      steps.push({ v, q, nq: nq === null ? q : nq, act, bad: nq === null });
      if (nq !== null) q = nq;
    }
    return steps;
  }
  Object.assign(Q._.circ, { ffRun, FF });
  // the timing chart: the clock, the inputs, Q (a bad pulse in red)
  function timing(kind, steps) {
    const F = FF[kind], n = steps.length, cw = 34, lw = 30, rh = 30;
    const W = lw + (n + 1) * cw + 6, rowsN = F.ins.length + 2, Hh = rowsN * rh + 18;
    const s = svg('svg', { viewBox: `0 0 ${W} ${Hh}`, width: W, height: Hh, class: 'it-timing', role: 'img', 'aria-label': T('t.timing-chart.e2b173', 'Timing chart', 'タイミングチャート') });
    const yOf = (r, v) => (v ? 8 + r * rh + 4 : 8 + r * rh + rh - 10);
    const line = (r, nm, d, q) => { s.append(svg('text', { x: 2, y: 8 + r * rh + rh / 2, class: 'it-tm-l' }, nm), svg('path', { d, class: 'it-tm-w' + (q ? ' q' : '') })); };
    // the clock: low, then high from the middle of each pulse (the rising edge)
    let d = `M${lw} ${yOf(0, 0)}`;
    for (let k = 0; k < n; k++) { const x = lw + k * cw; d += ` H${x + cw / 2} V${yOf(0, 1)} H${x + cw} V${yOf(0, 0)}`; }
    d += ` H${lw + (n + 1) * cw}`;
    line(0, 'CLK', d);
    // the inputs, held during each pulse
    F.ins.forEach((nm, j) => {
      let dd = '';
      steps.forEach((st, k) => { const x = lw + k * cw, yy = yOf(j + 1, st.v[j]); dd += k ? ` V${yy} H${x + cw}` : `M${x} ${yy} H${x + cw}`; });
      if (n) dd += ` H${lw + (n + 1) * cw}`;
      line(j + 1, nm, dd || `M${lw} ${yOf(j + 1, 0)}`);
    });
    // Q: changes at each rising edge
    const r = F.ins.length + 1, q0 = n ? steps[0].q : 0;
    let dq = `M${lw} ${yOf(r, q0)} H${lw + cw / 2}`;
    steps.forEach((st, k) => { const x = lw + k * cw + cw / 2; dq += ` V${yOf(r, st.nq)} H${k === n - 1 ? lw + (n + 1) * cw : x + cw}`; });
    line(r, 'Q', dq, true);
    steps.forEach((st, k) => { const x = lw + k * cw + cw / 2; s.append(svg('line', { x1: x, x2: x, y1: 4, y2: Hh - 12, class: 'it-tm-edge' + (st.bad ? ' bad' : '') }), svg('text', { x, y: Hh - 2, 'text-anchor': 'middle', class: 'it-tm-n' }, String(k + 1))); });
    return el('div', { class: 'it-tw it-scroll' }, s);
  }

  // ------------------------------------------------------------ the modes
  const bit = (b) => (b ? '1' : '0');
  const sym = () => exam();
  const MODES = () => [
    { k: 'pred', label: T('t.and.bb6396', '∀ and ∃', '∀ と ∃（述語論理）'),
      fields: [['f', TC('logic', 't.formula.720f58', 'Formula', '論理式'), '∀x (x^2 ≥ x)', { ph: '∀x ∃y (x + y = 10)', signs: [['∀', T('t.for-all.878a10', 'for all', 'すべての')], ['∃', T('t.there-is.aa37b7', 'there is', 'ある')], ['¬', T('t.not.557f25', 'not', '否定')], ['∧', TC('logic', 't.and.cffa50', 'and', 'かつ')], ['∨', T('t.or.175835', 'or', 'または')], ['→', T('t.implies.470cec', 'implies', 'ならば')], ['≤'], ['≥'], ['≠'], ['( )']], keys: 'pred' }],
        ['d', T('t.range-of-the-names.526e3a', 'Range of the names', '変数の範囲'), '{1..10}', { ph: '{1..10}, {−3..3}, {2, 3, 5}', keys: 'within' }]],
      ex: [['∀x (x² ≥ x)', { f: '∀x (x^2 ≥ x)', d: '{1..10}' }], ['∃x (x mod 7 = 0 ∧ x > 10)', { f: '∃x (x mod 7 = 0 ∧ x > 10)', d: '{1..20}' }], ['∀x ∃y (x + y = 10)', { f: '∀x ∃y (x + y = 10)', d: '{0..10}' }],
        ['∃y ∀x (x + y = 10)', { f: '∃y ∀x (x + y = 10)', d: '{0..10}' }], ['∀x (prime(x) → odd(x))', { f: '∀x (prime(x) → odd(x))', d: '{1..30}' }], ['∀x ∀y (x < y → x² < y²)', { f: '∀x ∀y (x < y → x^2 < y^2)', d: '{−3..3}' }]],
      hint: T('t.x-for-every-x-in-the-range-x.a1363e', '∀x: for every x in the range; ∃x: for at least one x. A range for one name: ∀x ∈ {1..5} (…). Comparisons = ≠ < > ≤ ≥, a | b (a divides b: b = a×k for some integer k, so 0 | 0 is true), + − × ÷ ^ mod div, |x|, even(x), odd(x), prime(x), gcd(a, b). ∀ and ∃ take the part after them (use parentheses). The order of ∀ and ∃ matters: ∀x ∃y is not ∃y ∀x.',
        '∀x：範囲のすべての x について、∃x：少なくとも 1 つの x について。1 つの変数だけの範囲：∀x ∈ {1..5} (…)。比較 = ≠ < > ≤ ≥、a | b（a は b を割り切る：b = a×k となる整数 k がある。0 | 0 は真）、+ − × ÷ ^ mod div、|x|、even(x)・odd(x)・prime(x)・gcd(a, b)。∀ と ∃ は直後の部分にかかります（かっこを使ってください）。∀ と ∃ の順番で意味が変わります：∀x ∃y と ∃y ∀x は違います。'),
      input: (v) => v.f + ' (' + v.d + ')',
      compute: async (v) => {
        const f = prParse(v.f);
        if (!f) return null;
        const ctx = { n: 0, t0: Date.now(), doms: {}, dflt: domParse(v.d), cache: {} };
        const val = prEval(f, {}, ctx);
        if (REAL.isNone(val)) throw ctx.none ? SetErr('t.for-the-condition-has-no.0cbd6e', 'For {0} = {1} the condition has no value (a division by 0, for example): it is neither true nor false', '{0} = {1} では条件に値がありません（0 で割るなど）。真でも偽でもありません', ctx.none[0], String(ctx.none[1]).replace('-', '−')) : REAL.noValue();
        const why = [];
        // ¬∀x P is read as ∃x ¬P (and ¬∃x P as ∀x ¬P) for the witness
        const negTop = f.op === 'not' && (f.a.op === 'all' || f.a.op === 'ex');
        prWhy(negTop ? prNeg(f.a) : f, {}, ctx, why, 0);
        const neg = prNeg(f);
        const steps = [];
        const qn = (q) => (q === 'all' ? '∀' : '∃');
        for (const w of why) {
          if (w.found) steps.push(w.q === 'all' ? TF('t.a-counterexample-the-part.d6c806', '{0}{1}: a counterexample {1} = {2} (the part after it is false)', '{0}{1}：反例 {1} = {2}（後ろの部分が偽）', qn(w.q), w.v, String(w.x).replace('-', '−'))
            : TF('t.for-the-part-after-it-is.2eb1fe', '{0}{1}: for {1} = {2} the part after it is true', '{0}{1}：{1} = {2} のとき後ろの部分が真', qn(w.q), w.v, String(w.x).replace('-', '−')));
          else steps.push(w.q === 'all' ? TF('t.true-for-all-values.ce8940', '{0}{1}: true for all {2} values', '{0}{1}：{2} 個すべての値で真', qn(w.q), w.v, w.n) : TF('t.true-for-none-of-the-values.f56353', '{0}{1}: true for none of the {2} values', '{0}{1}：{2} 個のどの値でも偽', qn(w.q), w.v, w.n));
        }
        if (negTop) steps.unshift(TF('t.is-the-same-as.0f2c52', '{0} is the same as {1}', '{0} は {1} と同じ', showF(f), showF(prNeg(f.a))));
        steps.push(TF('t.cases-checked.2d043a', '{0} cases checked', '{0} 通りを調べました', A.groupText(String(ctx.n))));
        const blocks = [table(null, [[T('t.negation-moved-inside.c72cb1', 'Negation (¬ moved inside)', '否定（¬ を内側へ）'), showF(neg)]])];
        // one name: the table of the values
        if ((f.op === 'all' || f.op === 'ex') && f.a.op !== 'all' && f.a.op !== 'ex') {
          const D = domOf(f, ctx).slice(0, 60);
          const rows = D.map((x) => { const r = prEval(f.a, { [f.v]: x }, ctx); return { cells: [String(x).replace('-', '−'), REAL.isNone(r) ? '—' : r ? T('t.true.5ffe53', 'true', '真') : T('t.false.7cb6ef', 'false', '偽')], cls: r === true ? '' : 'it-bad-r' }; });
          blocks.push(block(TF('t.for-each.6b0d8b', '{0} for each {1}', '{1} ごとの {0}', showF(f.a), f.v), table([f.v, showF(f.a)], rows)));
        }
        const ans = val ? T('t.true.88b33e', 'True', '真') : T('t.false.97cdbd', 'False', '偽');
        const note = ctx.zero ? (ctx.zero.z ? T('t.0-0-is-true-a-b-b-a-k-for.13ad61', '0 | 0 is true (a | b: b = a×k for some integer k)', '0 | 0 は真（a | b は b = a×k となる整数 k がある、という定義）') : TF('t.0-is-false-a-b-b-a-k-for.bd1c11', '0 | {0} is false (a | b: b = a×k for some integer k)', '0 | {0} は偽（a | b は b = a×k となる整数 k がある、という定義）', String(ctx.zero.b).replace('-', '−'))) : '';
        const w0 = why[0];
        const sub = w0 && w0.found ? (w0.q === 'all' ? TF('t.counterexample.b8ee19', '(counterexample {0} = {1})', '（反例 {0} = {1}）', w0.v, String(w0.x).replace('-', '−')) : TF('t.for-example.ed20c4', '(for example {0} = {1})', '（例：{0} = {1}）', w0.v, String(w0.x).replace('-', '−'))) : '';
        return { ans, sub, note, steps, blocks, answer: showF(f) + ' : ' + ans + (sub ? ' ' + sub : '') };
      } },
    { k: 'gates', label: T('t.gates.c63ff6', 'Gates', 'ゲート'),
      fields: [['g', T('t.gate.5701b5', 'Gate', 'ゲート'), 'and', { pick: [['and', 'AND'], ['or', 'OR'], ['not', 'NOT'], ['nand', 'NAND'], ['nor', 'NOR'], ['xor', 'XOR'], ['xnor', 'XNOR']] }],
        ['n', T('t.inputs.bbcf64', 'Inputs', '入力の数'), '2', { pick: [['2', '2'], ['3', '3'], ['4', '4']] }]],
      hint: T('t.the-symbols-of-mil-ansi-as.d39745', 'The symbols of MIL (ANSI), as in the exams. A small circle at the output inverts the value (NOT). NAND alone can make every gate.', 'MIL 記号（試験と同じ）。出力の小さな丸は値を反転（NOT）します。NAND だけですべてのゲートを作れます。'),
      input: (v) => GNAME()[v.g] + (v.g === 'not' ? '' : ' ' + v.n),
      compute: async (v) => {
        const n = v.g === 'not' ? 1 : Number(v.n);
        const names = ['A', 'B', 'C', 'D'].slice(0, n);
        const sh = gateShape(v.g, 24, 6, n, '');
        const Wd = 24 + GW + 40, Hd = sh.h + 12;
        const pic = svg('svg', { viewBox: `0 0 ${Wd} ${Hd}`, width: Wd * 1.6, height: Hd * 1.6, class: 'it-circ it-gate1', role: 'img', 'aria-label': GNAME()[v.g] });
        sh.ins.forEach(([x, y], k) => pic.append(svg('path', { d: `M13 ${y} H${x}`, class: 'it-wire' }), svg('text', { x: 3, y: y + 3.5, class: 'it-gate-id' }, names[k]))); // (the name before its wire: over it, A and B lay on the wires, 9 px apart)
        pic.append(sh.g, svg('path', { d: `M${sh.out[0]} ${sh.out[1]} H${Wd - 4}`, class: 'it-wire' }), svg('text', { x: Wd - 10, y: sh.out[1] - 4, class: 'it-gate-id' }, 'Y'));
        const rows = [];
        for (let m = 0; m < 1 << n; m++) { const ins = names.map((x, k) => (m >> (n - 1 - k)) & 1); rows.push(ins.concat([GFN[v.g](ins.map(Boolean)) ? 1 : 0])); }
        const e = sym();
        const join = { and: e ? '・' : ' ∧ ', or: e ? ' ＋ ' : ' ∨ ', xor: ' ⊕ ', xnor: ' ⊕ ' }[v.g === 'nand' ? 'and' : v.g === 'nor' ? 'or' : v.g];
        const inner = v.g === 'not' ? 'A' : names.join(join || '');
        const expr = v.g === 'not' ? (e ? 'Ā' : '¬A') : /^(nand|nor|xnor)$/.test(v.g) ? '¬(' + inner + ')' : inner;
        const nandOnly = [['NOT A', 'A NAND A'], ['A AND B', '(A NAND B) NAND (A NAND B)'], ['A OR B', '(A NAND A) NAND (B NAND B)']];
        const ones = rows.filter((r) => r[n]).length;
        return { ans: 'Y = ' + expr, sub: TF('t.1-in-of-rows.3d6e15', '(1 in {0} of {1} rows)', '（{1} 行のうち {0} 行で 1）', ones, rows.length),
          blocks: [el('div', { class: 'it-tw it-scroll' }, pic), table(names.concat(['Y']), rows.map((r) => ({ cells: r.map(String), cls: r[n] ? 'it-one' : '' }))), H.fold(T('t.with-nand-only.e6a79b', 'With NAND only', 'NAND だけで作る'), false, table([T('t.gate.5701b5', 'Gate', 'ゲート'), 'NAND'], nandOnly))],
          answer: GNAME()[v.g] + ': Y = ' + expr, table: { head: names.concat(['Y']), rows: rows.map((r) => r.map(String)), title: GNAME()[v.g] } };
      } },
    { k: 'circuit', label: T('t.circuit-from-an-expression.95ee32', 'Circuit from an expression', '論理式から回路'),
      fields: [['x', T('t.expression.97b695', 'Expression', '式'), '(A ∧ B) ∨ ¬C', { ph: 'A・B ＋ C̄', signs: [['¬'], ['∧'], ['∨'], ['⊕'], ['↑', 'NAND'], ['↓', 'NOR'], ['( )']], keys: 'logic' }], ['in', T('t.inputs-tap-the-switches-too.2bd069', 'Inputs (tap the switches too)', '入力（スイッチをタップしても）'), '', { ph: 'A=1 B=0 C=1', keys: 'vals' }]],
      ex: [['A・B ＋ C̄', { x: 'A・B ＋ C̄', in: '' }], [T('t.majority-of-3.8371f1', 'Majority of 3', '3 入力の多数決'), { x: 'AB + BC + CA', in: '' }], ['A ⊕ B', { x: 'A ⊕ B', in: '' }], ['(A ↑ B) ↑ C', { x: '(A ↑ B) ↑ C', in: '' }], [T('t.multiplexer.c807c9', 'Multiplexer', 'マルチプレクサ'), { x: '(¬S ∧ A) ∨ (S ∧ B)', in: '' }]],
      hint: T('t.the-gates-are-drawn-from-the.e8074d', 'The gates are drawn from the expression (the inputs on the left, the output on the right; X1, X2 … are the gates’ outputs, also in the table). Tap a switch to change an input: the wires that are 1 light up. → is drawn as ¬a ∨ b, ↔ as XNOR.',
        '式からゲートの回路を描きます（左が入力、右が出力。X1・X2 … は各ゲートの出力で、表にもあります）。スイッチをタップすると入力が反転し、1 の線が光ります。→ は ¬a ∨ b、↔ は XNOR として描きます。'),
      input: (v) => v.x,
      compute: async (v, ctx) => {
        if (!String(v.x).trim()) return null;
        const tree = L().logTree(v.x);
        const vars = L().sortVars(L().logVars(tree));
        if (vars.length > 6) throw SetErr('t.up-to-inputs.eb244b', 'Up to {0} inputs', '入力は {0} 個までです', 6);
        const root = toGates(tree), lay = circLayout(root);
        // the inputs typed (A=1 B=0) or tapped
        const env = inputsIn(v.in, vars);
        const holder = el('div', { class: 'it-tw it-scroll it-circbox' });
        const out = el('div', { class: 'it-note', 'aria-live': 'polite' });
        const paint = () => {
          holder.textContent = '';
          holder.append(circDraw(root, env, (name) => { env[name] = 1 - env[name]; const f = ctx.out.closest('.it-form'); const inp = f && f.querySelector('.it-in[data-k="in"]'); if (inp) inp.value = vars.map((x) => x + '=' + env[x]).join(' '); paint(); }));
          out.textContent = vars.map((x) => x + ' = ' + env[x]).join(', ') + ' → Y = ' + (circValue(root, env) ? 1 : 0);
        };
        paint();
        // the truth table with the gates' outputs
        const head = vars.concat(lay.gates.slice(0, -1).map((g) => g.id), ['Y']);
        const rows = [];
        for (let m = 0; m < 1 << vars.length; m++) {
          const e2 = {}; vars.forEach((x, k) => { e2[x] = (m >> (vars.length - 1 - k)) & 1; });
          const vals = vars.map((x) => e2[x]).concat(lay.gates.slice(0, -1).map((g) => (circValue(g, e2) ? 1 : 0)), [circValue(root, e2) ? 1 : 0]);
          rows.push(vals);
        }
        const legend = lay.gates.map((g) => g.id + (g === root ? ' = Y' : '') + ' = ' + circShow(g)).join('; ');
        const ones = rows.filter((r) => r[r.length - 1]).length;
        return { ans: 'Y = ' + L().logShow(tree), sub: TF('t.gates-1-in-of-rows.15220b', '({0} gates, 1 in {1} of {2} rows)', '（ゲート {0} 個、{2} 行のうち {1} 行で 1）', lay.gates.length, ones, rows.length),
          blocks: [holder, out, el('div', { class: 'it-note', text: legend }), table(head, rows.map((r) => ({ cells: r.map(String), cls: r[r.length - 1] ? 'it-one' : '' })))],
          answer: 'Y = ' + L().logShow(tree) + ' (' + lay.gates.length + ' ' + T('t.gates.742998', 'gates', 'ゲート') + ')', table: { head, rows: rows.map((r) => r.map(String)), title: L().logShow(tree) } };
      } },
    { k: 'adder', label: T('t.adders.c41f09', 'Adders', '加算器'),
      fields: [['a', 'A', '1011', { ph: '1011 (0b) / 11', keys: 'base', baseIn: 'base' }], ['b', 'B', '0110', { ph: '0110', keys: 'base', baseIn: 'base' }], ['base', T('t.written-in.1d73e9', 'Written in', '入力の形'), '2', { pick: [['2', T('t.binary.66639f', 'Binary', '2 進数')], ['10', TC('base', 't.decimal.e4c3a2', 'Decimal', '10 進数')]] }]],
      ex: [['1 + 1', { a: '1', b: '1', base: '2' }], ['1011 + 0110', { a: '1011', b: '0110', base: '2' }], ['1111 + 0001', { a: '1111', b: '0001', base: '2' }], ['200 + 100', { a: '200', b: '100', base: '10' }]],
      hint: T('t.half-adder-s-a-b-c-a-b-full.abfae2', 'Half adder: S = A ⊕ B, C = A·B. Full adder: S = A ⊕ B ⊕ Cin, Cout = A·B + Cin·(A ⊕ B). n full adders in a row add n bits (a ripple-carry adder); a carry out of the top bit is an overflow of n bits (unsigned).',
        '半加算器：S = A ⊕ B、C = A・B。全加算器：S = A ⊕ B ⊕ Cin、Cout = A・B ＋ Cin・(A ⊕ B)。全加算器を n 個つなぐと n ビットの加算（リプルキャリー加算器）。最上位からの桁上がりは、n ビット（符号なし）のあふれです。'),
      input: (v) => v.a + ' + ' + v.b + ' (' + v.base + ')',
      compute: async (v) => {
        const a = bitsIn(v.a, 'A', v.base), b = bitsIn(v.b, 'B', v.base);
        if (!a || !b) return null;
        const r = addBits(a, b);
        const rows = r.rows.slice().reverse().map((x) => ({ cells: [String(x.i), String(x.a), String(x.b), String(x.cin), String(x.s), String(x.cout)], cls: x.cout ? 'it-one' : '' }));
        const dec = (t) => BigInt('0b' + t).toString();
        const steps = r.rows.map((x) => TF('t.bit-carry-s-carry.9ea957', 'Bit {0}: {1} + {2} + {3} (carry) = {4} → S = {5}, carry {6}', '{0} ビット目：{1} + {2} + {3}（桁上がり）= {4} → S = {5}、桁上がり {6}', x.i, x.a, x.b, x.cin, x.a + x.b + x.cin, x.s, x.cout));
        // the half and full adders drawn (as circuits of their expressions)
        const half = circDraw(toGates(L().logParse('A ⊕ B')), { A: 1, B: 1 }, () => { });
        const fa = toGates(L().logParse('(A ∧ B) ∨ (C ∧ (A ⊕ B))'));
        const full = circDraw(fa, { A: 1, B: 0, C: 1 }, () => { });
        return { ans: (r.carry ? '1' : '') + r.sum, sub: '= ' + A.groupText(dec((r.carry ? '1' : '') + r.sum)) + ' (' + A.groupText(dec(a)) + ' + ' + A.groupText(dec(b)) + ')',
          note: r.carry ? TF('t.a-carry-out-of-bit-in-bits.dd27bb', 'A carry out of bit {0}: in {1} bits (unsigned) it overflows and {2} is left', '{0} ビット目から桁上がり：{1} ビット（符号なし）ではあふれて {2} が残ります', r.n - 1, r.n, r.sum) : '',
          steps, blocks: [table([T('t.bit.e8835c', 'Bit', 'ビット'), 'A', 'B', 'Cin', 'S', 'Cout'], rows),
            H.fold(T('t.half-adder-and-full-adder.e4748a', 'Half adder and full adder', '半加算器と全加算器'), false, el('div', { class: 'it-note', text: T('t.half-adder-sum-s-a-b-and-the.7898fd', 'Half adder, sum S = A ⊕ B (and the carry C = A·B):', '半加算器、和 S = A ⊕ B（桁上がり C = A・B）：') }), el('div', { class: 'it-tw it-scroll' }, half),
              el('div', { class: 'it-note', text: T('t.full-adder-the-carry-cout-a.2a90f6', 'Full adder, the carry Cout = A·B + C·(A ⊕ B) (C: the carry in; the sum S = A ⊕ B ⊕ C):', '全加算器、桁上がり Cout = A・B ＋ C・(A ⊕ B)（C は下からの桁上がり、和 S = A ⊕ B ⊕ C）：') }), el('div', { class: 'it-tw it-scroll' }, full),
              table(['A', 'B', 'Cin', 'S', 'Cout'], [0, 1, 2, 3, 4, 5, 6, 7].map((m) => { const x = m >> 2 & 1, y = m >> 1 & 1, c = m & 1, t = x + y + c; return [x, y, c, t & 1, t >> 1].map(String); })))],
          answer: r.A2 + ' + ' + r.B2 + ' = ' + (r.carry ? '1' : '') + r.sum, table: { head: [T('t.bit.e8835c', 'Bit', 'ビット'), 'A', 'B', 'Cin', 'S', 'Cout'], rows: rows.map((x) => x.cells), title: r.A2 + ' + ' + r.B2 } };
      } },
    { k: 'ff', label: T('t.flip-flops.0316ed', 'Flip-flops', 'フリップフロップ'),
      fields: [['t', T('t.kind.e00ac2', 'Kind', '種類'), 'jk', { pick: [['sr', 'SR'], ['d', 'D'], ['jk', 'JK'], ['t', 'T']] }], ['s', T('t.inputs-at-each-clock-pulse.1fbd55', 'Inputs at each clock pulse', 'クロックごとの入力'), '10 00 11 11 01 00', { ph: 'JK: 10 00 11 01', keys: 'bits' }],
        ['q', T('t.q-at-the-start.e3bb8a', 'Q at the start', '最初の Q'), '0', { pick: [['0', '0'], ['1', '1']] }]],
      ex: [['SR', { t: 'sr', s: '10 00 01 00 11', q: '0' }], ['D', { t: 'd', s: '1 0 0 1 1 0', q: '0' }], ['JK', { t: 'jk', s: '10 00 11 11 01 00', q: '0' }], ['T', { t: 't', s: '1 1 0 1 0 1', q: '0' }]],
      hint: T('t.at-each-rising-edge-of-the.ca01b8', 'At each rising edge of the clock Q takes its next value. SR: S sets, R resets, S = R = 1 is not allowed. D: Q takes D. JK: like SR, J = K = 1 toggles Q. T: T = 1 toggles Q (a counter halves the frequency).',
        'クロックの立ち上がりごとに Q が次の値になります。SR：S でセット、R でリセット、S = R = 1 は禁止。D：Q は D になる。JK：SR と同じで、J = K = 1 で Q が反転。T：T = 1 で Q が反転（カウンタは周波数を半分に）。'),
      input: (v) => v.t.toUpperCase() + ': ' + v.s,
      compute: async (v) => {
        if (!String(v.s).trim()) return null;
        const F = FF[v.t], steps = ffRun(v.t, v.s, Number(v.q));
        const actT = { set: T('t.set.65c10d', 'set', 'セット'), reset: T('t.reset.91ef0c', 'reset', 'リセット'), hold: T('t.hold.43c88f', 'hold', '保持'), toggle: T('t.turn-over.f2b227', 'toggle', '反転'), bad: T('t.not-allowed.574b28', 'not allowed', '禁止') };
        const rows = steps.map((s, k) => ({ cells: [String(k + 1)].concat(s.v.map(String), [String(s.q), s.bad ? '—' : String(s.nq), actT[s.act]]), cls: s.bad ? 'it-bad-r' : '' }));
        const charRows = v.t === 'sr' ? [['0 0', 'Q', actT.hold], ['0 1', '0', actT.reset], ['1 0', '1', actT.set], ['1 1', '—', actT.bad]] : v.t === 'd' ? [['0', '0', actT.reset], ['1', '1', actT.set]]
          : v.t === 'jk' ? [['0 0', 'Q', actT.hold], ['0 1', '0', actT.reset], ['1 0', '1', actT.set], ['1 1', 'Q̄', actT.toggle]] : [['0', 'Q', actT.hold], ['1', 'Q̄', actT.toggle]];
        const qs = [steps[0] ? steps[0].q : Number(v.q)].concat(steps.map((s) => s.nq)).join('');
        return { ans: 'Q: ' + qs, sub: '(' + F.eq + ')', note: steps.some((s) => s.bad) ? T('t.s-r-1-is-not-allowed-for-an.b81b9d', 'S = R = 1 is not allowed for an SR flip-flop (Q is not defined): shown in red, Q kept', 'SR フリップフロップの S = R = 1 は禁止です（Q が決まらない）。赤で示し、Q はそのまま') : '',
          blocks: [timing(v.t, steps), table(['#'].concat(F.ins, ['Q', 'Q⁺', T('t.action.97c89a', 'Action', '動作')]), rows), H.fold(T('t.characteristic-table.fe8cde', 'Characteristic table', '特性表'), false, table([F.ins.join(' '), 'Q⁺', T('t.action.97c89a', 'Action', '動作')], charRows))],
          answer: v.t.toUpperCase() + ' ' + v.s + ' → Q ' + qs, table: { head: ['#'].concat(F.ins, ['Q', 'Q⁺', T('t.action.97c89a', 'Action', '動作')]), rows: rows.map((r) => r.cells), title: v.t.toUpperCase() + ' flip-flop' } };
      } }
  ];
  Q.add('circuit', (arg) => H.modeTool('circuit', T('t.predicate-logic-and-logic.a3fed2', 'Predicate logic and logic circuits', '述語論理と論理回路'), MODES(), arg));
})();
