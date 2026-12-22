'use strict';
/* QCalc 2.1.0 (feature/cas-giac, D-018 to D-020) — the symbolic calculations with Giac: the request to Giac for an expression as the page
 * sends it to the engine, and Giac's answer made into an expression for the engine again (which works it out with the digits of now and
 * keeps it as ans: the numbers stay text, never a JavaScript Number). Read by app.js the first time an expression is for Giac (casLoad).
 *
 * What goes to Giac (D-018; app.js casKind decides, this file only translates):
 *   only      functions libqalculate does not have: eigenvalues, eigenvectors, laplace, ilaplace (invlaplace), partfrac
 *   first     a definite integral with a limit at ±∞, a sum with an upper limit that is a letter or ∞: Giac first, checked with the engine
 *   fallback  integrate, limit, sum, product, solve, dsolve that the engine leaves as they are (dsolve: a differential equation of the
 *             second order or more, which libqalculate cannot work out)
 * The translation is strict: only what is sure to mean the same for both is sent (below); anything else makes no request (null), and the
 * engine's answer stands. */
(function () {
  // ---- ((2.2.1, CA-1 to CA-7 of handoff/reviews/qcalc-impl-all.md, the owner's decision of 12-22 10:15) the text for Giac.
  // The expression is read into a tree as the calculation engine reads it, and the tree is written for Giac with every × and the parentheses
  // of every operand, so that nothing is left for Giac to read its own way. Until then the text went nearly as typed, and Giac read x! = 6
  // (without its spaces) as x ≠ 6, 5!! as (5!)!, t/2pi as (t/2)·pi, √3x as √3·x, and rounded a decimal to about 12 digits.
  //   the engine's reading (asked of it 12-22; compared by tests/cas-text/engines.cjs): factors written without a space or a sign between them belong
  //   together before × and / (1/2x = 1/(2·x), 1/2 x = (1/2)·x); a power takes one factor and is read from the right (2^3x = 2³·x);
  //   −2^2 = −(2²); √ without "(" takes the whole run after it (√3x = √(3·x), √x^2 = √(x²)); a single "!" with "=" right after it is ≠
  //   (x!=6; x! = 6 and x!!=6 are factorials); "2 3" is 23 there: not sent
  // What is not sure to mean the same makes no request (null), and the engine's answer stands: a function (or a number of arguments) not in
  // the table FN, a word, 1..2, 2//3, a chain of comparisons, a vector times a vector, a vector or matrix where a number belongs.
  // A decimal goes as a fraction (1.25 → 125/100): exact, as the engine reads it; the digits shown are the engine's.
  const OPS = { '×': '*', '·': '*', '⋅': '*', '∙': '*', '÷': '/', '∕': '/', '−': '-', '–': '-', '≤': '<=', '≥': '>=', '≠': '!=' };
  const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '+' };
  const CONST = { pi: 'pi', e: 'e', i: 'i', inf: 'inf', infinity: 'inf', 'π': 'pi', '∞': 'inf' };
  const MAX_EXP = 1000n, MAX_FACT = 1000n; // (1e1000 as a number, 1000!! worked out here; past them no request)
  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const zeros = (n) => ''.padEnd(String(n), '0'); // (n a BigInt)
  class NoRead extends Error { }
  const no = () => { throw new NoRead('not sure to mean the same for Giac'); };

  // the tokens: { t: 'num' | 'name' | 'sup' | 'fact' | 'op', v, sp: a space before it }
  function tokens(s) {
    const out = [];
    let i = 0, sp = false;
    const push = (t, v, n) => { out.push({ t, v, sp }); sp = false; i += n; };
    while (i < s.length) {
      const c = s[i], rest = s.slice(i);
      let m;
      if (/\s/.test(c)) { sp = true; i++; continue; }
      if ((m = /^(?:\d+\.?\d*|\.\d+)(?:[eE][-+−]?\d+)?/.exec(rest))) {
        const p = out[out.length - 1];
        if (/^[.\d]/.test(rest.slice(m[0].length)) || (p && p.t === 'num') || (/e/i.test(m[0]) && /^e/i.test(rest.slice(m[0].length)))) no(); // (1.5.2; "2 3"; 1e2e-1)
        push('num', m[0].replace('−', '-').replace('E', 'e'), m[0].length);
      } else if ((m = /^[A-Za-z_][A-Za-z0-9_]*/.exec(rest))) push('name', m[0], m[0].length);
      else if (c === 'π' || c === '∞') push('name', c, 1);
      else if (has(SUP, c)) { let v = ''; while (has(SUP, s[i + v.length] || '')) v += s[i + v.length]; push('sup', Array.from(v, (q) => SUP[q]).join(''), v.length); }
      else if ((m = /^!+/.exec(rest))) { if (m[0].length === 1 && s[i + 1] === '=') push('op', '!=', 2); else push('fact', m[0].length, m[0].length); }
      else if ((m = /^(?:\*\*|<>|[<>]\s*=)/.exec(rest))) push('op', m[0] === '**' ? '^' : m[0] === '<>' ? '!=' : m[0][0] + '=', m[0].length);
      else if (has(OPS, c)) push('op', OPS[c], 1);
      else if ('+-*/^()[],=<>√∛'.indexOf(c) >= 0) push('op', c, 1);
      else no(); // (°, %, #, ", :, ;, units' signs, anything else)
    }
    return out;
  }

  // the tree: { t: 'num', v } { t: 'sym', v } { t: 'bin', op, a, b } { t: 'neg', a } { t: 'fact', n, a } { t: 'call', f, a: […] }
  // { t: 'list', a: […] } { t: 'cmp', op, a, b }
  function read(s) {
    const T = tokens(s);
    let p = 0;
    const is = (v) => p < T.length && T[p].t === 'op' && T[p].v === v;
    const eat = (v) => (is(v) ? (p++, true) : false);
    const need = (v) => { if (!eat(v)) no(); };
    const starts = () => p < T.length && (T[p].t === 'num' || T[p].t === 'name' || is('(') || is('[') || is('√') || is('∛'));
    const bin = (op, a, b) => ({ t: 'bin', op, a, b });
    function list(end) {
      const a = [];
      if (eat(end)) return a;
      do a.push(cmp()); while (eat(','));
      need(end);
      return a;
    }
    function cmp() {
      const a = sum();
      const rel = () => p < T.length && T[p].t === 'op' && /^(?:=|<|>|<=|>=|!=)$/.test(T[p].v);
      if (!rel()) return a;
      const op = T[p++].v, b = sum();
      if (rel()) no(); // (1 < x < 3, x == 2)
      return { t: 'cmp', op, a, b };
    }
    function sum() {
      let a = term();
      while (is('+') || is('-')) { const op = T[p++].v; a = bin(op, a, term()); }
      return a;
    }
    function term() {
      let a = run(), gap = false; // (gap: a product by a space so far)
      for (;;) {
        if (is('*') || is('/')) {
          const op = T[p].v, wide = T[p++].sp || (p < T.length && T[p].sp);
          a = bin(op, a, run());
          if (op === '/' && (wide || gap) && starts()) no(); // (1 / 2 x is 1/(2·x) for the engine, 1/2 x is (1/2)·x; 3 y/2 x is (3·y)/(2·x))
        } else if (starts()) { gap = true; a = bin('*', a, run()); } // (a space between: a product as any other)
        else return a;
      }
    }
    // factors written together: before × and /
    function run() {
      let a = signed();
      while (starts() && !T[p].sp) a = bin('*', a, power());
      return a;
    }
    function signed() {
      if (eat('+')) return signed();
      if (eat('-')) return { t: 'neg', a: signed() };
      return power();
    }
    function power() {
      let a = base();
      for (;;) {
        if (p < T.length && T[p].t === 'sup') {
          if (!/^[-+]?\d+$/.test(T[p].v)) no();
          const v = T[p++].v, n = { t: 'num', v: v.replace(/^[-+]/, '') };
          if ((p < T.length && T[p].t === 'fact') || (a.t === 'num' && /e/.test(a.v))) no(); // (5²! is 5^(2!) for the engine, 1e2³ is 1·10^(2³))
          a = bin('^', a, v[0] === '-' ? { t: 'neg', a: n } : n);
        } else if (p < T.length && T[p].t === 'fact') a = { t: 'fact', n: T[p++].v, a };
        else break;
      }
      return eat('^') ? bin('^', a, signed()) : a;
    }
    function base() {
      const k = T[p++];
      if (!k) no();
      if (k.t === 'num') return { t: 'num', v: k.v };
      if (k.t === 'name') {
        if (is('(') && has(FN, k.v)) { p++; return { t: 'call', f: k.v, a: list(')') }; }
        if (k.v === 'undefined') return { t: 'none' };
        if (has(CONST, k.v)) return { t: 'sym', v: CONST[k.v] };
        // (a letter: a symbol for Giac, before "(" a product as in the engine: x(x + 1); a word: a unit, a variable, a function not given)
        return /^[A-Za-z]$/.test(k.v) ? { t: 'sym', v: k.v } : no();
      }
      if (k.t !== 'op') no();
      if (k.v === '(') { const a = cmp(); need(')'); return a; }
      if (k.v === '[') { const a = list(']'); return a.length ? { t: a.length === 1 && a[0].t !== 'list' ? 'one' : 'list', a } : no(); }
      if (k.v !== '√' && k.v !== '∛') no();
      const f = k.v === '√' ? 'sqrt' : 'cbrt';
      if (eat('(')) { const a = cmp(); need(')'); return { t: 'call', f, a: [a] }; }
      const from = p, a = run();
      // (√x! is (√x)! for the engine, √x ^2 is (√x)²: a space ends what √ takes)
      if (T[p - 1].t === 'fact' || T.slice(from + 1, p).some((q) => q.sp)) no();
      return { t: 'call', f, a: [a] };
    }
    const a = cmp();
    return p === T.length ? a : no();
  }

  // a decimal as a whole number or a fraction, in text: 1.25 → 125/100, 2e3 → 2000
  function exactNum(v) {
    const m = /^(\d*)\.?(\d*)(?:e([-+]?)(\d+))?$/.exec(v);
    if (!m || (m[4] && m[4].length > 4)) no();
    const digits = (m[1] + m[2]).replace(/^0+(?=\d)/, ''), e = m[4] ? BigInt((m[3] === '-' ? '-' : '') + m[4]) : 0n, ex = e - BigInt(m[2].length);
    if (e > MAX_EXP || e < -MAX_EXP) no();
    return ex >= 0n ? long(digits + (digits === '0' ? '' : zeros(ex))) : long(digits) + '/' + (-ex > 15n ? '10^' + String(-ex) : '1' + zeros(-ex));
  }
  // a whole number for Giac: one of more than about 20 digits written out is a decimal there (12-22: 123456789012345678901 is "real", with a
  // double's digits in laplace), so 15 digits at a time: (123456*10^15+789012345678901)
  function long(d) {
    if (d.length <= 18) return d;
    const lo = d.slice(-15).replace(/^0+(?=\d)/, '');
    return '(' + long(d.slice(0, -15)) + '*10^15' + (lo === '0' ? '' : '+' + lo) + ')';
  }
  // a whole number typed as such (3, −3), as a BigInt; else null
  const whole = (n) => (n.t === 'num' && /^\d+$/.test(n.v) ? BigInt(n.v) : n.t === 'neg' && n.a.t === 'num' && /^\d+$/.test(n.a.v) ? -BigInt(n.a.v) : null);
  function multiFactorial(n, k) {
    const x = whole(n);
    if (x === null || x < 0n || x > MAX_FACT) no();
    let r = 1n;
    for (let q = x; q > 0n; q -= BigInt(k)) r *= q;
    return String(r);
  }

  // The tree written for Giac: { s: the text, atom: no parentheses needed as an operand, k: 'num' a number or an expression of numbers and
  // letters, 'vec', 'mat' (r × c), 'cmp' a comparison, 'any' an answer that is not sure to be one of these (used alone only) }
  const N = (s, atom) => ({ s, atom: !!atom, k: 'num' });
  const par = (x) => (x.atom ? x.s : '(' + x.s + ')');
  const isNum = (x) => (x.k === 'num' ? x : no());
  function write(n) {
    if (n.t === 'num') { const s = exactNum(n.v); return N(s, /^(?:\d+|\([^/]*\))$/.test(s)); }
    if (n.t === 'sym') return N(n.v, true);
    if (n.t === 'raw') return N(n.s, true); // (ode)
    if (n.t === 'none') return { s: '', atom: true, k: 'none' };
    if (n.t === 'call') { const f = FN[n.f][n.a.length] || FN[n.f].n; return f ? f(n.a.map(write), n.a) : no(); }
    if (n.t === 'neg') { const a = write(n.a); return /cmp|any|none/.test(a.k) ? no() : Object.assign({}, a, { s: '-' + par(a), atom: false }); }
    if (n.t === 'fact') return n.n > 1 ? N(long(multiFactorial(n.a, n.n)), true) : N('factorial(' + isNum(write(n.a)).s + ')', true);
    if (n.t === 'cmp') return { s: isNum(write(n.a)).s + n.op + isNum(write(n.b)).s, atom: false, k: 'cmp' };
    if (n.t === 'one') return write(n.a[0]); // ([x] is x for the engine; [[1], [2]] a matrix, not written here)
    if (n.t === 'list') {
      if (n.a.some((x) => x.t === 'one')) no();
      const a = n.a.map(write), s = '[' + a.map((x) => x.s).join(',') + ']';
      if (a.every((x) => x.k === 'num')) return { s, atom: true, k: 'vec', c: a.length };
      return a.length > 1 && a.every((x) => x.k === 'vec' && x.c === a[0].c) ? { s, atom: true, k: 'mat', r: a.length, c: a[0].c } : no();
    }
    const a = write(n.a), b = write(n.b), kinds = a.k + ' ' + b.k;
    if (/cmp|any|none/.test(kinds)) no();
    const out = (s, x) => Object.assign({}, x, { s, atom: false });
    if (n.op === '+' || n.op === '-') {
      if (a.k !== b.k || a.r !== b.r || a.c !== b.c) no();
      return out((n.a.t === 'bin' && (n.a.op === '+' || n.a.op === '-') ? a.s : par(a)) + n.op + par(b), a); // (a + b + c: from the left for both)
    }
    if (n.op === '*') {
      if (a.k === 'num') return out(par(a) + '*' + par(b), b);
      if (b.k === 'num') return out(par(a) + '*' + par(b), a);
      return kinds === 'mat mat' && a.c === b.r ? out(par(a) + '*' + par(b), { k: 'mat', r: a.r, c: b.c }) : no();
    }
    if (n.op === '/') {
      if (b.k === 'num') return out(par(a) + '/' + par(b), a);
      return kinds === 'num mat' && b.r === b.c ? out(par(a) + '*inv(' + b.s + ')', b) : no();
    }
    if (b.k !== 'num') no();
    if (a.k === 'num') return out(par(a) + '^' + par(b), a);
    const e = whole(n.b);
    if (a.k !== 'mat' || a.r !== a.c || e === null || e === 0n) no();
    return e > 0n ? out(par(a) + '^' + par(b), a) : out('inv(' + a.s + ')^' + String(-e), a);
  }

  // (not arcsinh, arccosh, arctanh, signum: the engine has none, and reads arcsinh(2) as arcsin(2 h))
  // The functions given to Giac, by name and number of arguments (n: any number): what is written, from the arguments written (a) and their
  // trees (q). The same for both, looked at with numbers (tests/cas-text/engines.cjs). The arguments in the engine's order.
  // ((2.1.0, fix/cas-wrong, B-10 H09) an argument that is not what it must be makes no request: until then laplace(t, 5, s) went as
  // laplace(t, t, s))
  const call = (g) => (a) => N(g + '(' + a.map((x) => isNum(x).s).join(',') + ')', true);
  const letter = (q) => (isLetter(q) ? q.v : no());
  // ((2.2.1, GT-a of handoff/reviews/qcalc-impl2-221e.md) the variable when none is written: the one the engine takes (MathStructure::
  // find_x_var, and asked of it 12-22): x, else y, else z, else the first in the alphabet; x when there is no letter. Until then always x:
  // sum(1/y^2, 1, ∞) was +∞, and the check of the answer, with x too, saw nothing. Not sure, and null: n and C beside another letter (as
  // unknowns of the engine they come last, written \n they are letters as the others), and a letter that a function inside may have used
  // up (integrate(sum(x*y, 1, 3), 0, 1): the engine takes y there, a in the same with a and k), unless it is the same without it.
  // (limit is not one of these: its variable is x for the engine whatever the letters)
  const isLetter = (q) => q.t === 'sym' && /^[A-Za-z]$/.test(q.v) && q.v !== 'e' && q.v !== 'i';
  // (where each function has its variable among its arguments)
  const NAMED = { diff: () => 1, integrate: (n) => (n === 2 ? 1 : 3), sum: () => 3, product: () => 3, limit: () => 2, solve: () => 1, laplace: () => 1, ilaplace: () => 1 };
  function letters(q, got = new Set(), used = new Set()) {
    if (isLetter(q)) got.add(q.v);
    if (q.t === 'call' && has(NAMED, q.f)) {
      const l = q.a[NAMED[q.f](q.a.length)], v = l ? (isLetter(l) ? l.v : null) : q.f === 'limit' ? 'x' : freeLetter(q.a[0]);
      if (v) used.add(v);
    }
    for (const c of [].concat(q.a || [], q.b || [])) letters(c, got, used);
    return got;
  }
  function freeLetter(q) {
    const used = new Set(), got = letters(q, new Set(), used);
    const first = (l) => ['x', 'y', 'z'].find((v) => l.includes(v)) || (l.length > 1 && (l.includes('n') || l.includes('C')) ? null : l.sort()[0] || 'x');
    const all = Array.from(got), v = first(all);
    return all.length < 2 || !used.size || first(all.filter((l) => !used.has(l))) === v ? v : null;
  }
  const free = (q) => freeLetter(q) || no();
  // (the transforms are not functions of the engine: t and s; a function of other letters only is not sure to be meant as a constant)
  const freeIs = (q, v) => { const l = letters(q); return !l.size || l.has(v) ? v : no(); };
  const both = (a, i) => (a[i].k === 'num' || a[i].k === 'vec' ? a[i] : no()); // (worked out for each element by both)
  const FN = {
    // (Giac's round takes −2.5 to −2, the engine's to −3: away from zero, written out)
    round: { 1: (a) => N('sign(' + isNum(a[0]).s + ')*floor(abs(' + a[0].s + ')+1/2)'), 2: (a, q) => {
      const d = whole(q[1]);
      if (d === null || d < 0n || d > 100n) no();
      const t = '1' + zeros(d);
      return N('sign(' + isNum(a[0]).s + ')*floor(abs(' + a[0].s + ')*' + t + '+1/2)/' + t);
    } },
    log: { 1: call('ln'), 2: (a) => N('ln(' + isNum(a[0]).s + ')/ln(' + isNum(a[1]).s + ')') },
    log2: { 1: (a) => N('ln(' + isNum(a[0]).s + ')/ln(2)') },
    log10: { 1: (a) => N('ln(' + isNum(a[0]).s + ')/ln(10)') },
    cbrt: { 1: (a) => N('surd(' + isNum(a[0]).s + ',3)', true) },
    root: { 2: (a, q) => (whole(q[1]) !== null && whole(q[1]) > 0n ? N('surd(' + isNum(a[0]).s + ',' + a[1].s + ')', true) : no()) },
    max: { 1: (a) => (a[0].k === 'vec' ? N('max(' + a[0].s + ')', true) : no()), n: call('max') },
    min: { 1: (a) => (a[0].k === 'vec' ? N('min(' + a[0].s + ')', true) : no()), n: call('min') },
    det: { 1: (a) => (a[0].k === 'mat' && a[0].r === a[0].c ? N('det(' + a[0].s + ')', true) : no()) },
    transpose: { 1: (a) => (a[0].k === 'mat' ? { s: 'transpose(' + a[0].s + ')', atom: true, k: 'mat', r: a[0].c, c: a[0].r } : no()) },
    inverse: { 1: (a) => (a[0].k === 'mat' && a[0].r === a[0].c ? Object.assign({}, a[0], { s: 'inv(' + a[0].s + ')' }) : no()) },
    diff: {
      1: (a, q) => Object.assign({}, both(a, 0), { s: 'diff(' + a[0].s + ',' + free(q[0]) + ')', atom: true }),
      2: (a, q) => Object.assign({}, both(a, 0), { s: 'diff(' + a[0].s + ',' + letter(q[1]) + ')', atom: true }),
      3: (a, q) => { const d = whole(q[2]); return d === null || d < 1n || d > 100n ? no() : Object.assign({}, both(a, 0), { s: 'diff(' + a[0].s + ',' + letter(q[1]) + ',' + String(d) + ')', atom: true }); }
    },
    integrate: {
      1: (a, q) => integral(a[0], free(q[0])), 2: (a, q) => integral(a[0], letter(q[1])),
      3: (a, q) => integral(a[0], free(q[0]), a[1], a[2]), 4: (a, q) => integral(a[0], letter(q[3]), a[1], a[2])
    },
    limit: {
      2: (a) => N('limit(' + isNum(a[0]).s + ',x,' + isNum(a[1]).s + ')', true), 3: (a, q) => N('limit(' + isNum(a[0]).s + ',' + letter(q[2]) + ',' + isNum(a[1]).s + ')', true),
      4: (a, q) => { const d = whole(q[3]); return d === 1n || d === -1n ? N('limit(' + isNum(a[0]).s + ',' + letter(q[2]) + ',' + isNum(a[1]).s + ',' + String(d) + ')', true) : no(); }
    },
    sum: { 3: (a, q) => series('sum', a, free(q[0])), 4: (a, q) => series('sum', a, letter(q[3])) },
    product: { 3: (a, q) => series('product', a, free(q[0])), 4: (a, q) => series('product', a, letter(q[3])) },
    solve: { 1: (a, q) => alone('solve(' + eqn(a[0]) + ',' + free(q[0]) + ')'), 2: (a, q) => alone('solve(' + eqn(a[0]) + ',' + letter(q[1]) + ')') },
    eigenvalues: { 1: (a) => (a[0].k === 'mat' && a[0].r === a[0].c ? alone('eigenvals(' + a[0].s + ')') : no()) },
    eigenvectors: { 1: (a) => (a[0].k === 'mat' && a[0].r === a[0].c ? alone('eigenvects(' + a[0].s + ')') : no()) },
    laplace: { 1: (a, q) => trans('laplace', a, freeIs(q[0], 't'), 's'), 2: (a, q) => trans('laplace', a, letter(q[1]), 's'), 3: (a, q) => trans('laplace', a, letter(q[1]), letter(q[2])) },
    ilaplace: { 1: (a, q) => trans('invlaplace', a, freeIs(q[0], 's'), 't'), 2: (a, q) => trans('invlaplace', a, letter(q[1]), 't'), 3: (a, q) => trans('invlaplace', a, letter(q[1]), letter(q[2])) },
    partfrac: { 1: (a, q) => N('partfrac(' + isNum(a[0]).s + ',' + free(q[0]) + ')', true), 2: (a, q) => N('partfrac(' + isNum(a[0]).s + ',' + letter(q[1]) + ')', true) },
    // ((2.1.0, D-018) a differential equation in y and x, as the page's form writes it: dsolve(diff(y, x, 2) = −y) or with y(0):
    // dsolve(…, 5). Giac's: desolve(diff(y(x),x,2)=-y(x),x,y), with the value at 0 desolve([…, y(0)=5],x,y))
    dsolve: { 1: (a, q) => alone('desolve(' + ode(q[0]) + ',x,y)'), 2: (a, q) => alone('desolve([' + ode(q[0]) + ',y(0)=' + isNum(a[1]).s + '],x,y)') }
  };
  for (const f of 'sin cos tan sec csc cot asin acos atan asec acsc acot sinh cosh tanh asinh acosh atanh exp ln sqrt abs floor ceil erf erfc Si Ci Ei re im arg conj factorial'.split(' ')) FN[f] = { 1: call(f) };
  for (const [f, g, n] of [['arcsin', 'asin', 1], ['arccos', 'acos', 1], ['arctan', 'atan', 1],
    ['gamma', 'Gamma', 1], ['zeta', 'Zeta', 1], ['digamma', 'Psi', 1], ['beta', 'Beta', 2], ['sgn', 'sign', 1], ['binomial', 'comb', 2]]) FN[f] = { [n]: call(g) };
  FN.invlaplace = FN.ilaplace;
  function alone(s) { return { s, atom: true, k: 'any' }; }
  const eqn = (x) => (x.k === 'cmp' || x.k === 'num' ? x.s : no());
  const trans = (g, a, v, w) => Object.assign({}, both(a, 0), { s: g + '(' + a[0].s + ',' + v + ',' + w + ')', atom: true });
  const series = (g, a, v) => N(g + '(' + isNum(a[0]).s + ',' + v + ',' + isNum(a[1]).s + ',' + isNum(a[2]).s + ')', true);
  function integral(f, v, lo, hi) {
    if (f.k !== 'num' && f.k !== 'vec' && f.k !== 'cmp') no();
    // (the page's antiderivative in a variable: integrate(f, undefined, undefined, v))
    const none = lo && lo.k === 'none' && hi.k === 'none';
    return Object.assign({}, f, { k: f.k === 'cmp' ? 'num' : f.k, atom: true, s: 'integrate(' + f.s + ',' + v + (lo && !none ? ',' + isNum(lo).s + ',' + isNum(hi).s : '') + ')' });
  }
  function ode(q) {
    let d = 0;
    const sub = (n) => {
      if (n.t === 'call' && n.f === 'diff') {
        const k = n.a.length === 3 ? whole(n.a[2]) : 1n;
        if (n.a.length < 2 || n.a[0].t !== 'sym' || n.a[0].v !== 'y' || letter(n.a[1]) !== 'x' || k === null || k < 1n || k > 20n) no(); // (a derivative of something else)
        d++;
        return { t: 'raw', s: 'diff(y(x),x' + (k === 1n ? '' : ',' + String(k)) + ')' };
      }
      if (n.t === 'sym' && n.v === 'y') return { t: 'raw', s: 'y(x)' };
      const out = Object.assign({}, n);
      if (Array.isArray(n.a)) out.a = n.a.map(sub); else if (n.a) out.a = sub(n.a);
      if (n.b) out.b = sub(n.b);
      return out;
    };
    const t = sub(q);
    return d ? eqn(write(t)) : no();
  }

  // the top-level arguments of the text after "(" at i, and the index after the ")" that closes it; null when it does not close
  function args(s, i) {
    const out = [];
    let d = 0, start = i;
    for (let k = i; k < s.length; k++) {
      const c = s[k];
      if (c === '(' || c === '[' || c === '{') d++;
      else if (c === ')' || c === ']' || c === '}') {
        if (d === 0) { if (c !== ')') return null; out.push(s.slice(start, k)); return { args: out, end: k + 1 }; }
        d--;
      } else if (c === ',' && d === 0) { out.push(s.slice(start, k)); start = k + 1; }
    }
    return null;
  }
  // the variable of a function written without one (integrate(f, 0, 1), sum(f, 1, n), solve(f = 0) …), as f writes it (\t with its
  // backslash), or null when it is not sure: for the checks of the page, the same one as the text for Giac has
  const written = (v, f) => (v && f.includes('\\' + v) ? '\\' + v : v); // ((2.2.1) also the \t of \tx, t times x)
  function variable(f) {
    try { return written(freeLetter(read(plain(f))), f); } catch (e) { if (!(e instanceof NoRead)) throw e; }
    return null;
  }
  // the variables taken so in an expression, as it writes them. A letter that has a value (y := 3) is no variable for the engine, which then
  // takes another one or none: casTry makes no request (sum(1/(y*z^2), 1, ∞) with y = 3 was worked out over y, +∞)
  function picks(expr) {
    const got = [];
    try {
      (function walk(q) {
        if (q.t === 'call' && (q.f === 'partfrac' || (has(NAMED, q.f) && !/^(?:limit|i?laplace)$/.test(q.f))) && !q.a[q.f === 'partfrac' ? 1 : NAMED[q.f](q.a.length)]) got.push(written(freeLetter(q.a[0]), expr));
        for (const c of [].concat(q.a || [], q.b || [])) walk(c);
      })(read(plain(expr)));
    } catch (e) { if (!(e instanceof NoRead)) throw e; }
    return got;
  }
  // (a matrix with ";" between the rows as the rows it has: until 2.2.1 eigenvalues([2 1; 1 3]) was not asked of Giac)
  const plain = (expr) => window.QalcCore.lex.matrixRows(String(expr || '')).trim().replace(/\\([A-Za-z])(?![A-Za-z0-9_])/g, '$1');
  function toGiac(expr) {
    // (the page writes a letter the engine would read as a unit with a backslash, \k: a symbol, as for Giac)
    const s = plain(expr);
    // ((2.2.1 stage 4, K7) what Giac is not asked for, one rule with the page's casKind: QalcCore.lex.giacRefused (:=, a text in quotes,
    // also in '' as the engine reads it, #, to, °, %, ;, and "=>" and "=<", which store in Giac: RF-1 of the review of 12-21, K2)
    if (!s || s.length > 2000 || window.QalcCore.lex.giacRefused(s)) return null;
    try { return write(read(s)).s || null; } catch (e) { if (e instanceof NoRead) return null; throw e; }
  }

  // ((2.1.0, feature/cas-rules, D-024, D-028; PoC-11; R-9 of the review of 12-13) definite integrals Giac leaves as they are, worked out
  // by general rules with the conditions under which they hold (no answer of a problem is written in): Giac's own language, defined in its
  // session and called as qcalc_defint(f, x, a, b) for each term of f (a term no rule takes and Giac cannot integrate: no answer,
  // qcalc_norule). The same forms go to Giac first (app.js casKind "rule", D-028).
  //   log1p   ∫₀ᵇ k·ln(1 + c·x)/x dx, k, c, b numbers, b > 0, z = c·b ≥ −1 (the real logarithm): the series of ln(1 + z·t) integrated term by
  //           term (absolutely integrable: Fubini) is −k·Li₂(−z) for |z| ≤ 1; for z > 1 the inversion Li₂(−z) + Li₂(−1/z) = −π²/6 − ln²z/2.
  //           Li₂ at 0, 1, −1, 1/2 has its known values (DLMF 25.12); else Li₂ stays (the engine's Li(2, z), any number of digits).
  //           z < −1: no rule (the logarithm of a negative number on the interval)
  //   jp      ∫₀ᵇ k·x^(p−1)·ln(1 + c·x) dx, k, p, c, b numbers, p > −1, p ≠ 0 (p = 0 is log1p), b > 0, z = c·b = 1 or −1 (R-9 A, the weighted
  //           form): b^p·Σ (−1)ⁿ⁺¹zⁿ/(n(n + p)) (the same series; Σ 1/(n|n + p|) converges), = (b^p/p)·(ln 2 − (ψ((p + 2)/2) − ψ((p + 1)/2))/2)
  //           for z = 1 (DLMF 5.15: β(a) = Σ (−1)ᵏ/(k + a)) and −b^p·(ψ(p + 1) + γ)/p for z = −1. Other z: no rule (the sum is no function of
  //           the engine). Giac works out a rational p itself; this takes the others (p = √2)
  //   beta    ∫₀^(π/2) k·sinᵖx·cosᵠx·L dx, L = ln(sin x), ln(cos x), ln²(sin x), ln²(cos x) or ln(sin x)·ln(cos x), k, p, q numbers,
  //           p, q > −1 (R-9 C): the derivatives of ∫₀^(π/2) sinᵖx·cosᵠx dx = B(A, Q)/2 (A = (p+1)/2, Q = (q+1)/2) in its exponents (at the
  //           ends x^(p−ε)·|ln x|² is integrable: the derivatives and the integral may be exchanged), with S = A + Q:
  //             ln sin  B/4·(ψ(A) − ψ(S))                    ln² sin  B/8·((ψ(A) − ψ(S))² + ψ₁(A) − ψ₁(S))
  //             ln cos  B/4·(ψ(Q) − ψ(S))                    ln² cos  B/8·((ψ(Q) − ψ(S))² + ψ₁(Q) − ψ₁(S))
  //             ln sin·ln cos  B/8·((ψ(A) − ψ(S))·(ψ(Q) − ψ(S)) − ψ₁(S))
  //           p = q = 0: −π·ln 2/2, (π/2)·(ln²2 + π²/12), (π/2)·ln²2 − π³/48. ψ₁ (trigamma) at whole and half numbers from ψ₁(1) = π²/6,
  //           ψ₁(1/2) = π²/2 and ψ₁(x + 1) = ψ₁(x) − 1/x² (DLMF 5.15); elsewhere it stays, and the engine having none, there is no answer
  //   scale   ∫₀ᵇ f(x) dx with b a number > 0: x = u·b/(π/2), when the beta rule takes the integral that comes of it (∫₀^(π/(2k)) ln(sin kx) dx)
  // The answer is checked as any answer only Giac gave, and against Giac's numerical integral (app.js casTry).
  const RULES = [
    "qr_hasint(qrE):={ local qrJ,qrO; if (type(qrE)!=DOM_SYMBOLIC) return false; if (sommet(qrE)=='integrate') return true; qrO:=op(qrE); if (type(qrO)!=DOM_LIST) qrO:=[qrO]; for (qrJ:=0;qrJ<size(qrO);qrJ++) { if (qr_hasint(qrO[qrJ])) return true; } return false; }",
    "qr_num(qrE):={ if (lname(qrE)!=[]) return false; return type(evalf(qrE))==DOM_FLOAT || type(evalf(qrE))==DOM_INT; }",
    "qr_li2(qrW):={ if (qrW==0) return 0; if (qrW==1) return pi^2/6; if (qrW==-1) return -pi^2/12; if (qrW==1/2) return pi^2/12-ln(2)^2/2; return polylog(2,qrW); }",
    "qr_psi1(qrW):={ local qrN,qrJ,qrR; qrN:=normal(2*qrW); if (type(qrN)!=DOM_INT || qrN<1 || qrN>400) return Psi(qrW,1); if (irem(qrN,2)==0) { qrR:=pi^2/6; for (qrJ:=1;qrJ<qrN/2;qrJ++) { qrR:=qrR-1/qrJ^2; } return qrR; } qrR:=pi^2/2; for (qrJ:=0;qrJ<(qrN-1)/2;qrJ++) { qrR:=qrR-1/(qrJ+1/2)^2; } return qrR; }",
    "qr_log1p(qrF,qrX,qrA,qrB):={ local qrG,qrV,qrL,qrU,qrK,qrC1,qrZ,qrJ,qrT; if (normal(qrA)!=0 || !qr_num(qrB) || evalf(qrB)<=0) return qcalc_norule; qrG:=normal(qrF*qrX); qrV:=[]; qrT:=lvar(qrG); for (qrJ:=0;qrJ<size(qrT);qrJ++) { if (has(qrT[qrJ],qrX)) qrV:=append(qrV,qrT[qrJ]); } if (size(qrV)!=1) return qcalc_norule; qrL:=qrV[0]; if (sommet(qrL)!='ln') return qcalc_norule; qrU:=op(qrL); if (normal(diff(qrU,qrX,2))!=0 || normal(subst(qrU,qrX,0)-1)!=0) return qcalc_norule; qrK:=normal(qrG/qrL); if (has(qrK,qrX) || !qr_num(qrK)) return qcalc_norule; qrC1:=normal(diff(qrU,qrX)); if (!qr_num(qrC1)) return qcalc_norule; qrZ:=normal(qrC1*qrB); if (evalf(qrZ)<-1) return qcalc_norule; if (evalf(qrZ)<=1) return normal(-qrK*qr_li2(-qrZ)); return normal(qrK*(pi^2/6+ln(qrZ)^2/2+qr_li2(-1/qrZ))); }",
    "qr_jp(qrF,qrX,qrA,qrB):={ local qrV,qrT,qrJ,qrL,qrU,qrG,qrP1,qrP,qrK,qrC1,qrZ,qrR; if (normal(qrA)!=0 || !qr_num(qrB) || evalf(qrB)<=0) return qcalc_norule; qrV:=[]; qrT:=lvar(qrF); for (qrJ:=0;qrJ<size(qrT);qrJ++) { if (has(qrT[qrJ],qrX) && sommet(qrT[qrJ])=='ln') qrV:=append(qrV,qrT[qrJ]); } if (size(qrV)!=1) return qcalc_norule; qrL:=qrV[0]; qrU:=op(qrL); if (normal(diff(qrU,qrX,2))!=0 || normal(subst(qrU,qrX,0)-1)!=0) return qcalc_norule; qrG:=normal(qrF/qrL); qrT:=lvar(qrG); for (qrJ:=0;qrJ<size(qrT);qrJ++) { if (has(qrT[qrJ],qrX) && sommet(qrT[qrJ])=='ln') return qcalc_norule; } qrP1:=simplify(qrX*diff(qrG,qrX)/qrG); if (!qr_num(qrP1)) return qcalc_norule; qrK:=simplify(qrG/qrX^qrP1); if (has(qrK,qrX) || !qr_num(qrK)) return qcalc_norule; qrP:=normal(qrP1+1); if (evalf(qrP)<=-1 || normal(qrP)==0) return qcalc_norule; qrC1:=normal(diff(qrU,qrX)); if (!qr_num(qrC1)) return qcalc_norule; qrZ:=normal(qrC1*qrB); qrR:=qcalc_norule; if (normal(qrZ-1)==0) { qrR:=qrB^qrP/qrP*(ln(2)-(Psi((qrP+2)/2)-Psi((qrP+1)/2))/2); } if (normal(qrZ+1)==0) { qrR:=-qrB^qrP*(Psi(qrP+1)+euler_gamma)/qrP; } if (qrR==qcalc_norule) return qcalc_norule; return simplify(qrK*qrR); }",
    "qr_beta(qrF,qrX,qrA,qrB):={ local qrG,qrT,qrJ,qrI,qrJ2,qrH,qrH2,qrP,qrQ,qrK,qrAp,qrAq,qrSm,qrD1,qrD2,qrBe,qrR; if (normal(qrA)!=0 || normal(qrB-pi/2)!=0) return qcalc_norule; qrG:=subst(qrF,[ln(sin(qrX)),ln(cos(qrX))],[qrLs,qrLc]); qrT:=lvar(qrG); for (qrJ:=0;qrJ<size(qrT);qrJ++) { if (has(qrT[qrJ],qrX) && sommet(qrT[qrJ])=='ln') return qcalc_norule; } if (!has(qrG,qrLs) && !has(qrG,qrLc)) return qcalc_norule; qrI:=normal(qrLs*diff(qrG,qrLs)/qrG); qrJ2:=normal(qrLc*diff(qrG,qrLc)/qrG); if (type(qrI)!=DOM_INT || type(qrJ2)!=DOM_INT || qrI<0 || qrJ2<0 || qrI+qrJ2<1 || qrI+qrJ2>2) return qcalc_norule; qrH:=normal(qrG/(qrLs^qrI*qrLc^qrJ2)); if (has(qrH,qrLs) || has(qrH,qrLc)) return qcalc_norule; qrH2:=subst(qrH,[sin(qrX),cos(qrX)],[qrS,qrC]); if (has(qrH2,qrX)) return qcalc_norule; qrP:=normal(qrS*diff(qrH2,qrS)/qrH2); qrQ:=normal(qrC*diff(qrH2,qrC)/qrH2); if (!qr_num(qrP) || !qr_num(qrQ)) return qcalc_norule; qrK:=normal(qrH2/(qrS^qrP*qrC^qrQ)); if (!qr_num(qrK)) return qcalc_norule; if (evalf(qrP)<=-1 || evalf(qrQ)<=-1) return qcalc_norule; qrAp:=(qrP+1)/2; qrAq:=(qrQ+1)/2; qrSm:=qrAp+qrAq; qrD1:=Psi(qrAp)-Psi(qrSm); qrD2:=Psi(qrAq)-Psi(qrSm); qrBe:=Beta(qrAp,qrAq); qrR:=qrBe/8*(qrD1*qrD2-qr_psi1(qrSm)); if (qrI==1 && qrJ2==0) { qrR:=qrBe/4*qrD1; } if (qrI==0 && qrJ2==1) { qrR:=qrBe/4*qrD2; } if (qrI==2) { qrR:=qrBe/8*(qrD1^2+qr_psi1(qrAp)-qr_psi1(qrSm)); } if (qrJ2==2) { qrR:=qrBe/8*(qrD2^2+qr_psi1(qrAq)-qr_psi1(qrSm)); } return simplify(qrK*qrR); }",
    "qr_scale(qrF,qrX,qrA,qrB):={ local qrM,qrG; if (normal(qrA)!=0 || !qr_num(qrB) || evalf(qrB)<=0 || normal(qrB-pi/2)==0) return qcalc_norule; qrM:=normal((pi/2)/qrB); qrG:=normal(subst(qrF,qrX,qrU/qrM)/qrM); return qr_beta(qrG,qrU,0,pi/2); }",
    "qr_one(qrF,qrX,qrA,qrB):={ local qrR; qrR:=qr_log1p(qrF,qrX,qrA,qrB); if (qrR!=qcalc_norule) return qrR; qrR:=qr_jp(qrF,qrX,qrA,qrB); if (qrR!=qcalc_norule) return qrR; qrR:=qr_beta(qrF,qrX,qrA,qrB); if (qrR!=qcalc_norule) return qrR; qrR:=qr_scale(qrF,qrX,qrA,qrB); if (qrR!=qcalc_norule) return qrR; qrR:=integrate(subst(qrF,qrX,qrVar),qrVar,qrA,qrB); if (qr_hasint(qrR) || has(qrR,qrVar)) return qcalc_norule; return qrR; }",
    "qcalc_defint(qrF,qrX,qrA,qrB):={ local qrT,qrJ,qrR,qrSum; qrT:=when(sommet(qrF)=='+',op(qrF),[qrF]); if (type(qrT)!=DOM_LIST) qrT:=[qrT]; qrSum:=0; for (qrJ:=0;qrJ<size(qrT);qrJ++) { qrR:=qr_one(qrT[qrJ],qrX,qrA,qrB); if (qrR==qcalc_norule) return qcalc_norule; qrSum:=qrSum+qrR; } return simplify(qrSum); } "];
  // the definitions, for a request to Giac before the call (a Giac started again has none)
  const rulesDefs = () => RULES.join(';');
  // the call for the definite integrals of an expression as the page writes it (integrate(f, a, b[, x])): each one, as Giac writes it
  // with its 4 arguments, made qcalc_defint(…), the rest of the expression as it is; or null (none). ((2.1.0, fix/cas-wrong) until then the
  // first integral only, the rest of the expression lost: integrate(ln(1+x)/x, 0, 1) + sin(y) was π²/12, and + 1 or 2 × had no answer)
  function rulesCall(expr) {
    const g = toGiac(expr);
    if (!g) return null;
    const re = /(^|[^A-Za-z0-9_])integrate\(/g;
    let out = '', i = 0, n = 0, m;
    while ((m = re.exec(g))) {
      const at = m.index + m[1].length, a = args(g, at + 'integrate('.length);
      if (!a) return null;
      if (a.args.length !== 4) continue; // (an antiderivative: as it is)
      out += g.slice(i, at) + 'qcalc_defint(' + a.args.join(',') + ')';
      i = a.end; re.lastIndex = a.end; n++;
    }
    return n ? out + g.slice(i) : null;
  }

  // ((2.2.1, CA-8) Giac's transforms are often wrong, with no sign of it: laplace(√t) = 0, laplace(1/(t² + 1)), e^(−t²), erf(t), √(t + 1),
  // |t² − 4|, floor(t) = 0 (the app's Giac, 12-22), and they were shown unchecked. Each laplace( ) and ilaplace( ) of the expression is
  // looked at with a numerical integral: F(p) = ∫₀^∞ f(t)·e^(−p·t) dt at two p for which it converges (t = u⁴, for the roots at 0; other
  // letters given values; to p·t = 40). ask: a request to Giac, its answer or null. The numbers stay text, compared by Giac.
  // null: no transform in it; 'contradicted': one that is not its integral; 'verified': the expression is one transform and it is right
  async function transforms(expr, ask) {
    const g = toGiac(expr), re = /(^|[^A-Za-z0-9_])((?:inv)?laplace)\(/g;
    if (!g || !re.test(g)) return null;
    let all = true, m;
    for (re.lastIndex = 0; (m = re.exec(g));) {
      const at = m.index + m[1].length, a = args(g, at + m[2].length + 1);
      if (!a || a.args.length !== 3) return 'unknown';
      const got = await ask(g.slice(at, a.end)), inv = m[2] !== 'laplace';
      const v = got === null || /laplace\(|undef|Dirac/.test(got) ? 'unknown' : await (inv ? transformIs(got, a.args[2], a.args[0], a.args[1], ask) : transformIs(a.args[0], a.args[1], got, a.args[2], ask));
      if (v === 'contradicted') return v;
      if (v !== 'verified' || at !== 0 || a.end !== g.length) all = false;
    }
    return all ? 'verified' : 'unknown';
  }
  async function transformIs(f, t, F, s, ask) {
    const put = (text, x, v) => text.replace(new RegExp('(?<![A-Za-z0-9_])' + x + '(?![A-Za-z0-9_])', 'g'), '(' + v + ')'); // var-ok: Giac's own text, with every * written
    let k = 0;
    for (const c of new Set((f + ' ' + F).match(/(?<![A-Za-z0-9_])[A-Za-z](?![A-Za-z0-9_])/g) || [])) {
      if (c === t || c === s || c === 'e' || c === 'i') continue;
      const val = String(14 + 3 * k++) + '/10';
      f = put(f, c, val); F = put(F, c, val);
    }
    const near = async (x, y, tol) => (await ask('evalf(abs((' + x + ')-(' + y + ')))<' + tol + '*(evalf(abs(' + y + '))+10^(-9))')) === 'true';
    let ok = 0, bad = 0;
    for (const p of ['3/5', '1', '2', '3', '6', '12']) {
      if (!await near('(' + put(f, t, '40/(' + p + ')') + ')*exp(-40)', '0', '10')) continue; // (it does not go to 0: no integral)
      const q = await ask('evalf(romberg((' + put(f, t, 'qcu^4') + ')*exp(-(' + p + ')*qcu^4)*4*qcu^3,qcu,1/1000,evalf((40/(' + p + '))^(1/4))))');
      const L = q === null ? [] : q.replace(/^\[|\]$/g, '').split(','), num = (x) => /^-?\d+(?:\.\d*)?(?:e[-+]?\d+)?$/.test(x);
      // (a jump or a corner: Giac gives its last estimates, [a, b, …]; used when they agree)
      if (!L.length || !L.every(num)) continue;
      const loose = L.length > 1;
      if ((loose && !await near(L[0], L[1], '1/1000')) || await near(L[0], '0', '10^6')) continue; // (or less than 1/1000: Giac's estimate is good to a size, not to a share of it)
      const same = await near(put(F, s, p), L[loose ? 1 : 0], loose ? '1/100' : '1/10000');
      if (same) ok++; else if (await near(put(F, s, p) + '-(' + put(F, s, p) + ')', '0', '1')) bad++; // (a value there, another one)
      if (ok + bad === 2) break;
    }
    return bad ? 'contradicted' : ok ? 'verified' : 'unknown';
  }

  // Giac's answer as an expression for the engine: { expr, letters } (letters: the free letters, quoted for the engine: 's' is a symbol,
  // not the second), or { none: why } ('unsolved': still an integral, a limit…; 'nolimit': the limit does not exist; 'undef'; 'empty':
  // no solution; 'unread': a form not made into the engine's)
  function fromGiac(res) {
    let s = String(res || '').trim();
    if (!s) return { none: 'unread' };
    if (/\b(integrate|limit|sum|product|solve|desolve|laplace|invlaplace|eigenvals|eigenvects|partfrac)\s*\(/.test(s)) return { none: 'unsolved' };
    if (/\bqcalc_norule\b|\bqcalc_defint\b|\bqr_\w+/.test(s)) return { none: 'norule' }; // ((2.1.0, feature/cas-rules) no rule took it
    // ((feature/cas-rules) a derivative of ψ (Psi(x, n): trigamma …) the engine has no function for: not passed on
    if (/\bPsi\([^()]*(\([^()]*\)[^()]*)*,/.test(s)) return { none: 'unread' };
    if (/\bbounded_function\b/.test(s)) return { none: 'nolimit' };
    if (/\bundef\b|\?/.test(s)) return { none: 'undef' };
    if (/^list\[\s*\]$|^\[\s*\]$|^\{\s*\}$/.test(s)) return { none: 'empty' };
    s = s.replace(/^list\[/, '[');
    s = s.replace(/(\d\.?)[eE]([-+]?)(\d+)(?![\w.])/g, (m, d, g, k) => d + '*10^(' + (g === '-' ? '-' : '') + k + ')'); // ((CA-6) 1.2e10: e10 was read as a name, and the answer lost)
    // a sequence (eigenvalues: 3,1) as a list
    const top = args(s + ')', 0);
    if (top && top.args.length > 1) {
      // (the values in increasing order when they are plain numbers: eigenvalues 3,1 → [1, 3]; the order of numbers only, their text kept)
      const vals = top.args.map((x) => x.trim());
      if (vals.every((x) => /^-?\d+(?:\.\d+)?$/.test(x))) vals.sort((p, q) => parseFloat(p) - parseFloat(q));
      s = '[' + vals.join(',') + ']';
    }
    s = s.replace(/[+]?infinity\b/g, (m, o, all) => '∞').replace(/-∞/g, '−∞');
    s = s.replace(/\bGamma\(/g, 'gamma(').replace(/\bZeta\(/g, 'zeta(').replace(/\bPsi\(/g, 'digamma(').replace(/\bBeta\(/g, 'beta(').replace(/\bsign\(/g, 'sgn(')
      .replace(/\bsurd\(/g, 'root(').replace(/\blog\(/g, 'ln(').replace(/\bHeaviside\(/g, 'heaviside(').replace(/\bDirac\(/g, 'dirac(')
      // ((2.1.0, feature/cas-rules) the dilogarithm and Euler's constant of the rules: the engine's Li(2, z) and euler
      .replace(/\bpolylog\(\s*2\s*,/g, 'Li(2,').replace(/\beuler_gamma\b/g, 'euler');
    // (the names Giac may write that the engine does not read as the same: none of them is passed on)
    // (the constants of a differential equation's solution, c_0, c_1 …: C₁, C₂ … for the engine, quoted, as the free letters below)
    // (numbered in their order: c_1 alone, after y(0) took c_0, is C₁)
    const ks = Array.from(new Set((s.match(/\bc_\d+\b/g) || []).map((m) => Number(m.slice(2))))).sort((p, q) => p - q), consts = [];
    s = s.replace(/\bc_(\d+)\b/g, (m, k) => { const n = String(ks.indexOf(Number(k)) + 1).replace(/[0-9]/g, (q) => '₀₁₂₃₄₅₆₇₈₉'[q]); if (consts.indexOf('C' + n) < 0) consts.push('C' + n); return '\u0002' + n + '\u0002'; });
    const names = (s.match(/[A-Za-z_][A-Za-z0-9_]*/g) || []);
    const known = new Set(['pi', 'e', 'i', 'sqrt', 'exp', 'ln', 'sin', 'cos', 'tan', 'sec', 'csc', 'cot', 'asin', 'acos', 'atan', 'asec', 'acsc', 'acot', 'sinh', 'cosh', 'tanh', 'asinh', 'acosh', 'atanh',
      'abs', 'floor', 'ceil', 'round', 'erf', 'erfc', 'Si', 'Ci', 'Ei', 'gamma', 'zeta', 'digamma', 'beta', 'sgn', 'root', 'heaviside', 'dirac', 're', 'im', 'arg', 'conj', 'factorial',
      'Li', 'euler', 'catalan']);
    const letters = new Set();
    for (const n of names) {
      if (known.has(n)) continue;
      if (/^[a-zA-Z]$/.test(n)) { letters.add(n); continue; }
      return { none: 'unread' };
    }
    // the free letters: x, y, z are the engine's unknowns; any other letter quoted ('s', 'n', 't': else a unit or a prefix)
    s = s.replace(/[A-Za-z_][A-Za-z0-9_]*/g, (n) => (/^[a-zA-Z]$/.test(n) && !/^[xyzei]$/.test(n) ? "'" + n + "'" : n));
    s = s.replace(/\u0002([₀-₉]+)\u0002/g, "'C$1'");
    for (const c of consts) letters.add(c);
    return { expr: s, letters: Array.from(letters) };
  }
  window.QCAS = { toGiac, fromGiac, rulesDefs, rulesCall, transforms, variable, picks };
})();
