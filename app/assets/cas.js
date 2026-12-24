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
  const CONST = { pi: 'pi', e: 'e', i: 'i', inf: 'inf', infinity: 'inf', 'π': 'pi', '∞': 'inf' };
  const MAX_EXP = 1000n, MAX_FACT = 1000n; // (1e1000 as a number, 1000!! worked out here; past them no request)
  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const zeros = (n) => ''.padEnd(String(n), '0'); // (n a BigInt)
  class NoRead extends Error { }
  const no = () => { throw new NoRead('not sure to mean the same for Giac'); };

  // the tree of the calculator (QalcCore.tree, read once: ((2.2.1, S4 of handoff/plan/one-parser-221.md) until then a second reader here, which had to
  // refuse what it was not sure to read as the engine: 1 / 2 x, 5²!) as the one written below:
  // { t: 'num', v } { t: 'sym', v } { t: 'bin', op, a, b } { t: 'neg', a } { t: 'fact', n, a } { t: 'call', f, a: […] }
  // { t: 'list', a: […] } { t: 'cmp', op, a, b }
  const SIGN = { '=': '=', '≠': '!=', '≤': '<=', '≥': '>=', '<': '<', '>': '>' };
  const INVERSE = { sin: 'asin', cos: 'acos', tan: 'atan', sec: 'asec', csc: 'acsc', cot: 'acot', sinh: 'asinh', cosh: 'acosh', tanh: 'atanh' };
  // ((2.2.1, NG-62) the user's functions and variables: Giac has neither, so what they stand for goes in their place, or there is no request (write.ts
  // opened). Until then f went as a letter, f·x, and q as the unknown 'q': integrate(q e^(−x), 0, ∞) with q := √2 was 'q', sum(k^n, 0, ∞, n) with
  // k := −3, which diverges, 1/(1 − 'k'))
  const MAX_OPEN = 200; // (h(x) := g(x) + g(x), g the same of another …: each one more than doubles the text; f of itself)
  let opens = 0;
  function own(n) {
    const o = window.QalcCore.write.opened(n);
    if (o === undefined) return null;
    if (!o || ++opens > MAX_OPEN) no();
    return Object.assign({}, of(o.tree), { from: o.letters });
  }
  // (v: the variable that the part of an expression stands under: x in the e^(−x) of integrate(e^(-x), 0, 1, x), also where x := 5)
  function read(s, v) {
    const t = window.QalcCore.tree.parse(s), n = v ? window.QalcCore.write.free(t, v) : t;
    opens = 0;
    return n.k === 'other' || n.k === 'refused' ? no() : of(n);
  }
  const bin = (op, a, b) => ({ t: 'bin', op, a, b });
  const num = (v) => ({ t: 'num', v });
  function of(n) {
    const its = own(n);
    if (its) return its;
    switch (n.k) {
      case 'num': return /^0[xbo]/i.test(n.text) ? no() : num(n.text.replace('−', '-').replace('E', 'e'));
      case 'name': {
        if (n.name === 'undefined') return { t: 'none' };
        if (n.as !== 'unknown' && has(CONST, n.name)) return { t: 'sym', v: CONST[n.name] };
        // (a letter: a symbol for Giac; a word: a unit, a variable, a function not given)
        return /^[A-Za-z]$/.test(n.name) && n.as !== 'const' && n.as !== 'ans' ? { t: 'sym', v: n.name } : no();
      }
      case 'group': return of(n.x);
      case 'neg': return { t: 'neg', a: of(n.x) };
      case 'pow': return bin('^', of(n.base), of(n.exp));
      case 'sum': {
        const a = of(n.x[0].v);
        return n.x.slice(1).reduce((q, t) => bin(t.sign === '−' ? '-' : '+', q, of(t.v)), n.x[0].sign === '−' ? { t: 'neg', a } : a);
      }
      case 'prod': return n.x.slice(1).reduce((q, m, i) => {
        // (2k, 3M: a thousand and a million right after a number, as the engine is given them)
        const p = n.x[i].v, thousand = (v) => (n.side && p.k === 'num' && v.k === 'name' && v.as === 'word' ? { k: '1000', M: '1000000' }[v.name] : undefined), big = thousand(m.v);
        if (m.v.k === 'pow' && thousand(m.v.base)) no(); // (2k² is (2·1000)² for the engine, not 2·k²)
        return bin(m.op === '×' ? '*' : m.op === '/' ? '/' : no(), q, big ? num(big) : of(m.v));
      }, of(n.x[0].v));
      case 'post': return /^!+$/.test(n.op) ? { t: 'fact', n: n.op.length, a: of(n.x) } : no();
      case 'rel': return has(SIGN, n.op) ? { t: 'cmp', op: SIGN[n.op], a: of(n.l), b: of(n.r) } : no();
      case 'matrix': {
        const row = (r) => (r.length ? { t: r.length === 1 && r[0].k !== 'matrix' ? 'one' : 'list', a: r.map(of) } : no());
        return n.rows.length === 1 ? row(n.rows[0]) : { t: 'list', a: n.rows.map((r) => (r.length > 1 ? row(r) : no())) };
      }
      case 'call': {
        const f = n.inverse ? INVERSE[n.name] || no() : n.name, a = window.QalcCore.write.variables(n.name, n.args).map(of);
        if (!has(FN, f) || (n.base !== undefined && f !== 'log')) no();
        return { t: 'call', f, a: n.base === undefined ? a : a.concat(num(n.base)) };
      }
      default: return no(); // (°, %, a text, #n, a unit to convert to, a logic, a list …)
    }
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
  function letters(q, got = new Set(), used = new Set(), from = new Set()) {
    if (isLetter(q)) got.add(q.v);
    for (const l of q.from || []) from.add(l);
    if (q.t === 'call' && has(NAMED, q.f)) {
      const l = q.a[NAMED[q.f](q.a.length)], v = l ? (isLetter(l) ? l.v : null) : q.f === 'limit' ? 'x' : freeLetter(q.a[0]);
      if (v) used.add(v);
    }
    for (const c of [].concat(q.a || [], q.b || [])) letters(c, got, used, from);
    return got;
  }
  function freeLetter(q) {
    const used = new Set(), from = new Set(), got = letters(q, new Set(), used, from);
    const first = (l) => ['x', 'y', 'z'].find((v) => l.includes(v)) || (l.length > 1 && (l.includes('n') || l.includes('C')) ? null : l.sort()[0] || 'x');
    const all = Array.from(got), v = first(all);
    if (from.size && first(all.filter((l) => !from.has(l))) !== v) return null; // ((NG-62) y only in what f stands for: not sure to be the engine's variable)
    return all.length < 2 || !used.size || first(all.filter((l) => !used.has(l))) === v ? v : null;
  }
  const free = (q) => freeLetter(q) || no();
  // the letters of an expression that need a value, not those that a function inside goes over (x of ∫₀¹ x·y dx)
  function openLetters(q, got = new Set()) {
    if (isLetter(q)) got.add(q.v);
    const l = q.t === 'call' && has(NAMED, q.f) && q.f !== 'solve' ? q.a[NAMED[q.f](q.a.length)] : undefined, own = new Set();
    for (const c of [].concat(q.a || [], q.b || [])) openLetters(c, own);
    if (q.t === 'call' && has(NAMED, q.f) && q.f !== 'diff') own.delete(l ? l.v : q.f === 'limit' ? 'x' : freeLetter(q.a[0]));
    own.forEach((x) => got.add(x));
    return got;
  }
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
    dsolve: { 1: (a, q) => alone('desolve(' + ode(q[0]) + ',x,y)'), 2: (a, q) => alone('desolve([' + ode(q[0]) + ',y(0)=' + isNum(a[1]).s + '],x,y)'),
      // ((2.2.1, NG-98) dsolve(…, 2, 1): y(1) = 2, as the engine has them. Until then no request)
      3: (a, q) => alone('desolve([' + ode(q[0]) + ',y(' + isNum(a[2]).s + ')=' + isNum(a[1]).s + '],x,y)') }
  };
  for (const f of 'sin cos tan sec csc cot asin acos atan asec acsc acot sinh cosh tanh asinh acosh atanh exp ln sqrt abs floor ceil erf erfc Si Ci Ei re im arg conj factorial'.split(' ')) FN[f] = { 1: call(f) };
  for (const [f, g, n] of [['arcsin', 'asin', 1], ['arccos', 'acos', 1], ['arctan', 'atan', 1],
    // (NG-204: written from the tree, the text had these names no more: ∫ arccosh(x) was not asked of Giac, as it was in 2.2.0)
    ['arcsinh', 'asinh', 1], ['arccosh', 'acosh', 1], ['arctanh', 'atanh', 1], ['arsinh', 'asinh', 1], ['arcosh', 'acosh', 1], ['artanh', 'atanh', 1], ['signum', 'sign', 1],
    ['gamma', 'Gamma', 1], ['zeta', 'Zeta', 1], ['digamma', 'Psi', 1], ['beta', 'Beta', 2], ['sgn', 'sign', 1], ['binomial', 'comb', 2]]) FN[f] = { [n]: call(g) };
  for (const f of ['gcd', 'lcm']) FN[f] = { 2: call(f), 3: call(f), 4: call(f) };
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
  const plain = (expr) => window.QalcCore.lex.matrixRows(String(expr || '')).trim();
  function toGiac(expr, v) {
    const s = plain(expr);
    // ((2.2.1 stage 4, K7) what Giac is not asked for, one rule with the page's casKind: QalcCore.lex.giacRefused (:=, a text in quotes,
    // also in '' as the engine reads it, #, to, °, %, ;, and "=>" and "=<", which store in Giac: RF-1 of the review of 12-21, K2)
    if (!s || s.length > 2000 || window.QalcCore.lex.giacRefused(s)) return null;
    try { return write(read(s, v)).s || null; } catch (e) { if (e instanceof NoRead) return null; throw e; }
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
    // (infinity without a sign: Giac's infinity of no direction, 1/x at 0, Σ (−3)ⁿ; +infinity and -infinity have one. The page looks for the sign: casSigned)
    if (/\bundef\b|\?/.test(s) || /(?:^|[^-+\w])infinity\b/.test(s)) return { none: 'undef' };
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
    s = s.replace(/\(\+infinity\)!/g, '+infinity').replace(/[+]?infinity\b/g, '∞').replace(/-∞/g, '−∞');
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
  // The checks of Giac's answers (moved here from the page in 2.2.1, NG-418, so that they can be tried without it): by the numbers of the engine
  // (calc(expression, options, the page's options): its reply) and by Giac (giac(text): its answer, or null)
  function checks({ calc, giac }) {
    const top = (rest) => { const a = args(rest, 0); return a && a.args; };
    // the two sides of a relation at the top level (f = g; f alone is f = 0), or null
    function topSplit(t, rel) {
      let d = 0;
      for (let i = 0; i < t.length; i++) {
        const c = t[i];
        if ('([{'.indexOf(c) >= 0) d++; else if (')]}'.indexOf(c) >= 0) d--;
        else if (d === 0 && c === rel && t[i + 1] !== '=' && t[i - 1] !== '=' && !/[<>!≤≥≠]/.test(t[i - 1] || '')) return [t.slice(0, i), t.slice(i + 1)];
      }
      return /[<>≤≥≠]/.test(t) ? null : [t, '0'];
    }
    // the engine's comparison of two values (no JavaScript number): true, false, or null when it cannot tell
    // ((2.2.1, stage 1, K2) the checks of Giac's answers and the forms of the integrals ask (Bridge.ask): with preview false, a definition ran
    async function same(a, b, opts) {
      const r = await calc('abs((' + a + ') − (' + b + ')) ≤ 10^(−10) × (1 + abs(' + b + '))', { approx: 'approx', precision: 30 }, opts);
      const t = r && r.ok ? String(r.result || '').trim() : '';
      return /^(true|1)$/.test(t) ? true : /^(false|0)$/.test(t) ? false : null;
    }
    // ((2.1.0, B-7, PoC-10, D-024; R-9 of the review of 12-13) the check of an answer that only Giac gave (the engine had none):
    // 'verified', 'contradicted' (not shown: CAS_FAIL check) or 'unknown' (shown as before, "Calculated with Giac"; D-024 leaves a mark
    // "checked" undecided, so none is shown). The engine does the numbers (30 digits, the decimals as text, no JavaScript number):
    //   integrate(f) (no limits)  F′ (a difference of F, 60 digits) = f at points; where f is a real number and F′ is another one, F is wrong there, and one such
    //                             point is enough ((2.2.1, NG-418) until then two, and none that agreed: F right for x > 0 only was shown). With no such points, Giac's
    //                             simplify(diff(F) − f) = 0 (the numbers first: what is shown is the engine's reading of F)
    //   integrate(f, a, b)        definite, below
    //   limit(f, p[, v[, side]])  f near p, from each side asked: it comes to the answer, or it settles on another value
    //   sum, product to ∞         the partial ones to 1024 terms, and what they come to (Richardson)
    //   solve(f = g, v)           each solution put in: f = g (one outside the domain, −2 of ln x + ln(x − 1) = ln 6, does not pass)
    //   dsolve(eq[, y0[, x0]])    the solution, its constants given values, put into the equation at 3 points; y(x0) = y0 (x0: 0)
    //                             (a list of solutions: each of them)
    //   eigenvalues(A)            as many as the rows of A, each with det(A − λI) = 0
    //   eigenvectors(A)           each column v: A·v is a multiple of v, and v is not 0
    //   partfrac(f[, v])          the same values as f at 5 points
    //   sum, product to a letter  the same values as the engine's sum (product) for the letter = the lower limit … 4 more
    // At points: 'contradicted' when 2 or more disagree and none agrees, 'verified' when 2 or more agree and none disagrees, else unknown. The other letters have
    // values (CK_LET). In an expression of several (1 + 2∫ f dx, NG-419) each is looked at by itself; one that is wrong is enough. Not found out: whether the
    // solutions are all of them (x² = 4 answered {2}; R-9)
    const CK_PTS = ['0.37', '1.23', '2.71', '−0.83', '0.59'], CK_CONST = ['0.7', '−1.3', '1.9', '−0.4', '2.3', '−2.1'], CK_MORE = ['5.3', '−3.7', '13.1', '0.07', '−14.3', '113.7'], CK_LET = ['1.4', '1.7', '2.3', '2.9', '3.1'];
    const CHECKED = ['integrate', 'limit', 'solve', 'dsolve', 'eigenvalues', 'eigenvectors', 'partfrac', 'sum', 'product'], bare = (v) => String(v || '').replace(/^\\/, '');
    const put = (t, by) => window.QalcCore.vars.putAll(t, by);
    // the values of the letters of f (as typed) and of its answer that are not the variable v: { a: '(1.4)' … }
    function letterValues(f, ans, v) {
      const by = {};
      try { openLetters(read(plain(f), bare(v))).forEach((l) => { by[l] = ''; }); } catch (e) { if (!(e instanceof NoRead)) throw e; }
      for (const m of String(ans).matchAll(/'([A-Za-z])'/g)) by[m[1]] = '';
      delete by[bare(v)];
      Object.keys(by).sort().forEach((k, i) => { by[k] = '(' + CK_LET[i % CK_LET.length] + ')'; });
      return by;
    }
    const inGiac = (g, by) => Object.keys(by).reduce((t, k) => t.replace(new RegExp('(?<![A-Za-z0-9_])' + k + '(?![A-Za-z0-9_])', 'g'), by[k]), g); // var-ok: Giac's own text, with every * written
    const isReal = (t) => !/i/.test(t);
    // the engine's value of expr as a decimal (30 digits, a real or a complex number, as text), or null
    // ((2.1.0, fix/approx-setting) the checks ask the engine for its approximate mode, approx: 'approx' (the engine knows 'exact',
    // 'approx' and 'dual'; the 'always' sent until then was taken as automatic: exact forms worked out too, then the decimal taken)
    async function num(expr, opts) {
      const r = await calc(expr, { approx: 'approx', precision: 60, grouping: false, fraction: 'decimal', units: 'none' }, opts);
      const k = window.QalcCore.answer.kindOf(r);
      if (k.kind !== 'value' && k.kind !== 'form') return null;
      const v = k.last;
      return /\d/.test(v) && /^[−+\-\d.Ei ]+$/.test(v) ? v : null;
    }
    // a and b (numbers as text, or expressions of them) the same within 10⁻¹² (10⁻⁸ for an answer with decimals) of their size, or of
    // size (the size of the terms that cancel in a and b: an equation put in, whose sides are 0 by cancelling terms of 10¹⁹ at x = 2.71)
    async function close(a, b, loose, size) {
      const r = await calc('abs((' + a + ') − (' + b + ')) ≤ 10^(−' + (loose ? 8 : 12) + ') × (1 + abs(' + a + ') + abs(' + b + ')' + (size ? ' + ' + size : '') + ')', { approx: 'approx', precision: 60, units: 'none' });
      return window.QalcCore.answer.truthOf(r);
    }
    const ckVerdict = (agree, disagree) => (disagree >= 2 && !agree ? 'contradicted' : agree >= 2 && !disagree ? 'verified' : 'unknown');
    const listOf = (t) => { const x = String(t).trim(); if (!/^\[/.test(x)) return [x]; const a = top(x.slice(1).replace(/\]$/, ')')); return a ? a.map((q) => q.trim()) : null; };
    // every one of them in an expression, by itself: its own answer of Giac's
    async function checkEach(expr, opts) {
      let all = true;
      for (const c of window.QalcCore.asks.calls(expr, ...CHECKED)) {
        const e = c.name + '(' + c.args.join(', ') + ')', g = toGiac(e), r = g && await giac(g), b = r ? fromGiac(r) : { none: 'unread' };
        const v = b.none ? 'unknown' : await check(e, b.expr, r, opts);
        if (v === 'contradicted') return v;
        if (v !== 'verified') all = false;
      }
      const t = await transforms(expr, giac);
      return t === 'contradicted' ? t : all && (t === null || t === 'verified') ? 'verified' : 'unknown';
    }
    async function check(expr, ans, giacAns, opts) {
      const L = window.QalcCore.asks.calls(expr, ...CHECKED), c = L.find((q) => q.whole), a = c ? c.args : [];
      if (!L.length) return (await transforms(expr, giac)) || 'unknown'; // ((2.2.1, CA-8) laplace, ilaplace
      if (!c) return checkEach(expr, opts);
      const f = c.name, loose = /\d\.\d/.test(ans);
      // values at the points: [agree, disagree]
      const atPoints = async (pts, one) => { let ok = 0, bad = 0; for (const p of pts) { const r = await one(p); if (r === true) ok++; else if (r === false) bad++; } return ckVerdict(ok, bad); };
      if (f === 'integrate' && a.length >= 3 && a[1] !== 'undefined') return definite(a, ans, opts, loose);
      if (f === 'integrate') {
        const v = a[3] || variable(a[0]) || 'x';
        if (!/^\\?[A-Za-z]$/.test(v)) return 'unknown';
        const by = letterValues(a[0], ans, v), n = await primitive(ans, a[0], v, by, CK_PTS, opts, loose);
        if (n !== 'unknown') return n;
        const more = await primitive(ans, a[0], v, by, CK_MORE, opts, loose);
        if (more !== 'unknown') return more;
        const fg = toGiac(a[0], bare(v));
        return fg && giacAns && await giac('simplify(diff(' + giacAns + ',' + bare(v) + ')-(' + fg + '))') === '0' ? 'verified' : 'unknown';
      }
      if (f === 'limit') return limitIs(a, ans, opts);
      if (f === 'eigenvectors') {
        const M = toGiac(a[0]);
        if (!M || !giacAns || !/^\[\[/.test(giacAns) || /[A-Za-df-hj-z]/.test(M.replace(/sqrt|pi/g, ''))) return 'unknown';
        // (A·v is a multiple of v when every (A·v)ᵢ·vⱼ − (A·v)ⱼ·vᵢ is 0: with the signs and evalf alone. Until then with l2norm, dot, col and coldim, which are none of
        // the functions Giac may be asked for (R18): the check never told anything, NG-900)
        const grid = async (g) => { const t = await giac('evalf(' + g + ')'); return t && /^\[\[[\d.e+\-*i,[\]]+\]\]$/.test(t) ? t.slice(2, -2).split('],[').map((r) => r.split(',').map((x) => '(' + x.replace(/e/g, 'E') + ')')) : null; };
        const V = await grid(giacAns), W = V && await grid('(' + M + ')*' + giacAns);
        if (!W || W.length !== V.length || V.concat(W).some((r) => r.length !== V[0].length)) return 'unknown';
        let told = true;
        for (let k = 0; k < V[0].length; k++) {
          const v = V.map((r) => r[k]), w = W.map((r) => r[k]), size = (l) => l.map((x) => 'abs(' + x + ')^2').join(' + '), off = ['0'];
          for (let m = 0; m < v.length; m++) for (let q = 0; q < m; q++) off.push('abs(' + w[m] + '*' + v[q] + ' − ' + w[q] + '*' + v[m] + ')');
          const ok = await bool('(' + size(v) + ') > 10^(−8) and (' + off.join(' + ') + ') < 10^(−8) × (' + size(v) + ' + ' + size(w) + ')');
          if (ok === false) return 'contradicted';
          if (ok === null) told = false;
        }
        return told ? 'verified' : 'unknown';
      }
      if (f === 'partfrac') {
        const v = a.length > 1 ? a[1].trim() : variable(a[0]), by = letterValues(a[0], ans, v);
        return atPoints(CK_PTS, async (p) => {
          const at = Object.assign({}, by, { [bare(v)]: '(' + p + ')' }), u = await num(put(ans, at), opts), y = u === null ? null : await num(put(a[0], at), opts);
          return u === null || y === null ? null : close(u, y, loose);
        });
      }
      if (f === 'solve') {
        const eq = topSplit(a[0], '='), v = a.length > 1 ? a[1].trim() : variable(a[0]), sols = listOf(ans);
        if (!eq || !sols || !sols.length || !/^\\?[A-Za-z]$/.test(v)) return 'unknown';
        let all = true;
        const by = letterValues(a[0], ans, v);
        for (const x of sols) {
          const at = Object.assign({}, by, { [bare(v)]: '(' + put(x, by) + ')' }), L = await num(put(eq[0], at), opts), R = L === null ? null : await num(put(eq[1], at), opts);
          const ok = L === null || R === null ? null : await close(L, R, loose || /\d\.\d/.test(x));
          if (ok === false) return 'contradicted';
          if (ok !== true) all = false;
        }
        return all ? 'verified' : 'unknown';
      }
      if (f === 'dsolve') {
        // ((NG-418) 2y and x y³ too: until then only y with a sign before it was found, and x·y³ was not looked at)
        const eq = a[0], D1 = window.QalcCore.asks.calls(eq, 'diff').filter((q) => q.args[0] === 'y'), by = letterValues(a[0], ans.replace(/'C[₀-₉]+'/g, '1'), 'x'), y0 = a.length > 1 ? a[1].trim() : null, x0 = a.length > 2 ? '(' + a[2].trim() + ')' : '0';
        const ks = Array.from(new Set(ans.match(/'C[₀-₉]+'/g) || []));
        if (ks.length > CK_CONST.length || !/=/.test(eq)) return 'unknown';
        const several = /^\[/.test(ans.trim()) ? listOf(ans) : null; // ((NG-418) [y₁, y₂]: until then not looked at)
        if (several) {
          let all = several.length > 0;
          for (const y of several) { const r = /^\[/.test(y) ? 'unknown' : await check(expr, y, giacAns, opts); if (r === 'contradicted') return r; if (r !== 'verified') all = false; }
          return all ? 'verified' : 'unknown';
        }
        delete by.y;
        let S = put(ans, by);
        ks.forEach((k, i) => { S = S.split(k).join('(' + CK_CONST[i] + ')'); });
        if (y0 !== null) { const v0 = await num('(' + S + ') where x = ' + x0, opts); if (v0 !== null && await close(v0, y0, loose) === false) return 'contradicted'; }
        return atPoints(CK_PTS.slice(0, 3), async (p) => {
          const Y = await num('(' + S + ') where x = ' + p, opts);
          if (Y === null) return null;
          let t = eq, bad = false;
          const size = ['abs(' + Y + ')'];
          for (const q of D1) {
            const n = q.args[2] || '1', D = q.args.length > 3 || !/^\d+$/.test(n) || (q.args[1] && q.args[1] !== 'x' && q.args.length > 1 && q.typed > 1) ? null : await num('diff(' + S + ', x, ' + n + ', ' + p + ')', opts);
            if (D === null) { bad = true; break; }
            t = t.split(q.text).join('(' + D + ')');
            size.push('abs(' + D + ')');
          }
          if (bad || /diff\(/.test(t)) return null;
          t = put(t, Object.assign({}, by, { y: '(' + Y + ')', x: '(' + p + ')' }));
          const e2 = topSplit(t, '=');
          return e2 ? close(e2[0], e2[1], loose, size.join(' + ')) : null;
        });
      }
      if (f === 'eigenvalues') {
        const M = a[0].trim(), n = /^\[\s*\[/.test(M) ? (top(M.slice(1).replace(/\]\s*$/, ')')) || []).length : M.split(';').length, ls = listOf(ans);
        if (!ls || n < 1 || ls.length !== n) return 'unknown';
        let all = true;
        for (const l of ls) {
          const r = await calc('abs(det((' + M + ') − (' + l + ') × identity(' + n + '))) ≤ 10^(−' + (loose ? 8 : 12) + ') × (1 + abs(det((' + M + ') − ((' + l + ') + 1) × identity(' + n + '))))', { approx: 'approx', precision: 30 });
          const t = window.QalcCore.answer.truthOf(r);
          if (t === false) return 'contradicted';
          if (t !== true) all = false;
        }
        // ((2.1.0, fix/cas-check-more, M03) and as many times as they are roots: det(A − xI) = (λ₁ − x)(λ₂ − x)…(λₙ − x) at n points x = 0 …
        // n − 1 (both are polynomials of degree n with the same first term (−x)ⁿ, so their difference, of degree n − 1 at most, is 0 when it
        // is 0 at n points). Each of 1, 1 is a root of det(A − λI) for [[2,1],[1,2]], whose roots are 1 and 3: [1, 1] passed. Not known at a
        // point (the engine had no answer): not checked
        if (all) {
          const P = (x) => ls.map((l) => '((' + l + ') − (' + x + '))').join(' × '), D = (x) => 'det((' + M + ') − (' + x + ') × identity(' + n + '))';
          for (let x = 0; x < n; x++) {
            const r = await calc('abs(' + D(x) + ' − ' + P(x) + ') ≤ 10^(−' + (loose ? 8 : 12) + ') × (1 + abs(' + D(x) + ') + abs(' + P(x) + '))', { approx: 'approx', precision: 30 });
            const t = window.QalcCore.answer.truthOf(r);
            if (t === false) return 'contradicted';
            if (t !== true) all = false;
          }
        }
        return all ? 'verified' : 'unknown';
      }
      if (f === 'sum' || f === 'product') {
        const lo = (a[1] || '').trim(), hi = (a[2] || '').trim(), k = a.length > 3 ? a[3].trim() : variable(a[0]);
        if (/^\+?(?:∞|inf|infinity)$/.test(hi)) return toInfinity(f, a[0], lo, k, ans, opts);
        const L = /^\\?([A-Za-z])$/.exec(hi);
        if (!L || !/^[−-]?\d+$/.test(lo) || /∞|inf/.test(hi)) return 'unknown';
        // ((2.1.0, fix/cas-check-more, M05) the points as whole numbers of any size (BigInt: start + 1 as a JavaScript number was start again
        // from 2⁵³ on, the five points 2⁵³, 2⁵³, 2⁵³ + 2, 2⁵³ + 4, 2⁵³ + 4); two values that are both whole numbers are compared exactly (within
        // 10⁻¹² of their size, an answer 1 off passed at 4.5 × 10¹⁶)
        const q = /^[xyz]$/.test(L[1]) ? L[1] : "'" + L[1] + "'", start = BigInt(lo.replace('−', '-'));
        const whole = (t) => /^[−-]?\d+$/.test(t) ? BigInt(t.replace('−', '-')) : null;
        return atPoints([0n, 1n, 2n, 3n, 4n].map((d) => String(start + d)), async (mm) => {
          const u = await num('(' + ans + ') where ' + q + ' = ' + mm, opts), w = u === null ? null : await num(f + '(' + a[0] + ', ' + lo + ', ' + mm + ', ' + k + ')', opts);
          if (u === null || w === null) return null;
          const U = whole(u), W = whole(w);
          return U !== null && W !== null ? U === W : close(u, w, loose);
        });
      }
      return 'unknown';
    }
    // whether F is an antiderivative of f at the points: 'contradicted' at the first one where f is a real number and F′ is another one
    async function primitive(F, f, v, by, pts, opts, loose) {
      let ok = 0;
      for (const p of pts) {
        const at = (q) => Object.assign({}, by, { [bare(v)]: '(' + q + ')' }), y = await num(put(f, at(p)), opts);
        if (y === null) continue;
        const d = await num('((' + put(F, at(p + ' + 10^(−12)')) + ') − (' + put(F, at(p + ' − 10^(−12)')) + ')) × 5 × 10^11', opts);
        const same = d === null ? null : await close(d, y, true);
        if (same === true) ok++; else if (same === false && isReal(y)) return 'contradicted';
      }
      return ok >= 2 ? 'verified' : 'unknown';
    }
    // a limit: the values of f nearer and nearer to p (60 digits), from the side asked or from both. 'contradicted' when they settle on another value than the answer;
    // 'verified' when they come to it. A slow one (1/ln x at 0) is neither
    async function limitIs(a, ans, opts) {
      const v = a[2] || variable(a[0]) || 'x', p = String(a[1] || '').trim(), dir = a[3] ? a[3].trim().replace('−', '-') : '', inf = /^([+−-]?)(?:∞|inf|infinity)$/.exec(p);
      if (!/^\\?[A-Za-z]$/.test(v) || (dir && !/^[+-]?1$/.test(dir)) || /^\[/.test(ans)) return 'unknown';
      const by = letterValues(a[0] + ' + 0 × (' + (inf ? '0' : p) + ')', ans, v), L = put(ans, by), Li = /^\s*([+−-]?)\s*(?:∞|\(\+?∞\))\s*$/.exec(ans), sides = inf ? [inf[1] && inf[1] !== '+' ? '−' : '+'] : dir ? [/^-/.test(dir) ? '−' : '+'] : ['+', '−'];
      const near = inf ? ['10', '20', '50', '10^2', '10^3', '10^4', '10^6', '10^8', '10^12'] : ['0.1', '0.05', '0.02', '10^(−2)', '10^(−4)', '10^(−7)', '10^(−10)', '10^(−13)', '10^(−16)'], got = [];
      for (const s of sides) {
        const V = [];
        for (const h of near) { const y = await num(put(a[0], Object.assign({}, by, { [bare(v)]: inf ? '(' + s + h + ')' : '((' + p + ') ' + s + ' ' + h + ')' })), opts); if (y !== null) V.push('(' + y + ')'); }
        if (V.length < 4) { got.push('unknown'); continue; }
        const [w, x, y, z] = V.slice(-4), gap = (q, r) => 'abs(' + q + ' − ' + r + ')', still = gap(z, y) + ' ≤ 10^(−3) × (T) and ' + gap(y, x) + ' ≤ 10^(−2) × (T)';
        if (Li) {
          const g = Li[1] && Li[1] !== '+' ? '−' : '', up = isReal(z + y + x);
          if (up && await bool(g + z + ' > 100 and ' + g + z + ' > 1.5 × (' + g + y + ') and ' + g + y + ' > 1.5 × (' + g + x + ')')) got.push('verified');
          else got.push(await bool(gap(z, y) + ' ≤ 10^(−6) × (1 + abs(' + z + ')) and ' + gap(y, x) + ' ≤ 10^(−4) × (1 + abs(' + z + '))') || (up && await bool(g + z + ' < −100 and ' + g + z + ' < 1.5 × (' + g + y + ')')) ? 'contradicted' : 'unknown');
          continue;
        }
        const d = gap(z, '(' + L + ')'), one = '(1 + abs(' + L + '))';
        // (settled: how far the last two are apart says how near the last one is)
        if (await bool(gap(z, y) + ' ≤ 10^(−6) × (1 + abs(' + z + '))')) { got.push(await bool(d + ' ≤ 100 × ' + gap(z, y) + ' + 10^(−9) × ' + one) ? 'verified' : await bool(d + ' > 1000 × ' + gap(z, y) + ' + 10^(−6) × ' + one) ? 'contradicted' : 'unknown'); continue; }
        if (isReal(z + y + x) && await bool('abs' + z + ' > 100 × ' + one + ' and abs' + z + ' > 1.5 × abs' + y + ' and abs' + y + ' > 1.5 × abs' + x)) { got.push('contradicted'); continue; } // (it goes to ±∞)
        if (await bool(d + ' ≤ 10^(−3) × ' + one + ' and ' + d + ' ≤ ' + gap(w, '(' + L + ')') + ' + 10^(−20)')) got.push('verified');
        else got.push(await bool(d + ' > 10^(−2) × ' + one + ' and ' + still.split('(T)').join('(' + d + ')')) ? 'contradicted' : 'unknown');
      }
      return got.includes('contradicted') ? 'contradicted' : got.every((g) => g === 'verified') ? 'verified' : 'unknown';
    }
    // Σ or Π to ∞: those to 32, 64 … 1024 terms (Giac's decimals), and what they come to, the terms of 1/n, 1/n² … taken out (Richardson). When the last two such
    // values agree, they are the sum; else (it converges slowly in another way, or not at all) nothing is said
    async function toInfinity(f, t, lo, k, ans, opts) {
      if (!/^\\?[A-Za-z]$/.test(k || '')) return 'unknown';
      const by = letterValues(t, ans, k), g = toGiac(t, bare(k));
      if (!g) return 'unknown';
      const term = 'evalf(' + inGiac(g, Object.assign({}, by, { [bare(k)]: '(qck)' })) + ')', from = toGiac(lo);
      const S = [];
      for (const n of ['32', '64', '128', '256', '512', '1024']) { const r = await giac((f === 'sum' ? 'sum' : 'product') + '(seq(' + term + ',qck,' + from + ',' + from + '+' + n + '-1))'); if (r === null || !/^-?\d+(?:\.\d*)?(?:e[-+]?\d+)?$/.test(r)) return 'unknown'; S.push(r); }
      const rich = (l) => { for (const c of ['2', '4', '8', '16']) l = l.slice(1).map((x, i) => '((' + c + '*(' + x + ')-(' + l[i] + '))/(' + c + '-1))'); return l; };
      const [u, w] = rich(S), last = S[5], E = await giac('evalf([' + u + ',' + w + '])'), q = E && /^\[(-?[\d.e+-]+),(-?[\d.e+-]+)\]$/.exec(E);
      if (!q) return 'unknown';
      const [x, y] = [q[1], q[2]].map((z) => '(' + z.replace(/e/, 'E') + ')'), z = '(' + last.replace(/e/, 'E') + ')';
      if (await bool('abs(' + x + ' − ' + y + ') ≤ 10^(−7) × (1 + abs(' + y + ')) and abs(' + y + ' − ' + z + ') ≤ 0.1 × (1 + abs(' + y + '))') !== true) return 'unknown';
      if (/∞/.test(ans)) return 'contradicted';
      const ok = await bool('abs((' + put(ans, by) + ') − ' + y + ') ≤ 10^(−5) × (1 + abs(' + y + '))');
      return ok === null ? 'unknown' : ok ? 'verified' : 'contradicted';
    }
    // the integral of f from lo to hi by its values alone (the double exponential rule: ends where f is ∞ but its integral is not, and intervals without an end, too),
    // with two steps: { v, size } (size: of |f|) when the two agree, else null (a jump, a pole inside, a slow end)
    async function byNumbers(fg, v, lo, hi, by) {
      const inf = (t) => /inf/.test(t), H = '1.5707963267949*sinh(qck*qch)', C = '1.5707963267949*cosh(qck*qch)', L = '(' + inGiac(lo, by) + ')', U = '(' + inGiac(hi, by) + ')';
      const [X, W] = inf(lo) && inf(hi) ? ['sinh(' + H + ')', C + '*cosh(' + H + ')'] : inf(hi) ? [L + '+exp(' + H + ')', C + '*exp(' + H + ')'] : inf(lo) ? [U + '-exp(' + H + ')', C + '*exp(' + H + ')']
        : ['((' + L + '+' + U + ')/2+(' + U + '-' + L + ')/2*tanh(' + H + '))', '(' + U + '-' + L + ')/2*' + C + '/cosh(' + H + ')^2'];
      const one = '(' + inGiac(fg, Object.assign({}, by, { [v]: 'evalf(' + X + ')' })) + ')*evalf(' + W + ')*qch', sum = (e, h, a, b) => 'sum(seq(evalf(' + e.split('qch').join(h) + '),qck,' + a + ',' + b + '))';
      for (const [a, b] of [[-34, 34], [-34, 18]]) { // (so far that e^x is too large for a number of Giac's: nearer)
        const r = await giac('[' + sum(one, '0.1', a, b) + ',' + sum(one, '0.05', 2 * a, 2 * b) + ',' + sum('abs(' + one + ')', '0.1', a, b) + ']'), q = r && /^\[(-?[\d.]+(?:e[-+]?\d+)?),(-?[\d.]+(?:e[-+]?\d+)?),([\d.]+(?:e[-+]?\d+)?)\]$/.exec(r);
        if (!q) continue;
        const [x, y, z] = [q[1], q[2], q[3]].map((t) => '(' + t.replace(/e/, 'E') + ')');
        return await bool('abs(' + x + ' − ' + y + ') ≤ 10^(−7) × ' + z) === true ? { v: y, size: z } : null;
      }
      return null;
    }
    // the engine's true or false for a condition of numbers (60 digits), or null
    async function bool(expr) {
      const r = await calc(expr, { approx: 'approx', precision: 60, units: 'none' });
      return window.QalcCore.answer.truthOf(r);
    }
    // a definite integral that Giac answered and the engine has no value of (R-9: the ordinary integral, not its principal value): Giac's
    // antiderivative F, the real singular points of f inside (a, b) and F's one-sided limits there and at a and b. F going to ±∞ (or having
    // no limit) at one of them: the integral does not exist, and a finite answer is contradicted (∫₀¹ 1/(x − ½) dx = 0 is the principal
    // value). Else the sum of F's changes on the pieces between them is compared with the answer. A singular point Giac does not list
    // (tan x lists ±π/2 only) leaves it unknown only when the pieces do not give the answer
    // ((2.2.1, NG-420) F is Giac's own, and a wrong F gave the wrong answer back: ∫₁² ³√x·sinh x dx "verified". So the values of f decide first (byNumbers), but where F
    // goes to ±∞; and without them an answer is right only when F′ = f inside the interval)
    async function definite(a, ans, opts, loose) {
      const v = a.length > 3 ? a[3].trim() : variable(a[0]);
      if (!v || !/^\\?[A-Za-z]$/.test(v)) return 'unknown';
      const g = [toGiac(a[0], bare(v)), toGiac(a[1]), toGiac(a[2])], by = letterValues('(' + a[0] + ') + 0 × (' + a.slice(1, 3).filter((t) => !/∞|inf/.test(t)).map((t) => '(' + t + ')').join(' + ') + ')', ans, v), p = await byPieces(a, ans, opts, loose);
      if (p === 'diverges') return /∞/.test(ans) ? 'unknown' : 'contradicted';
      const N = g.every(Boolean) ? await byNumbers(g[0], bare(v), g[1], g[2], by) : null;
      if (N) {
        const ok = /∞/.test(ans) ? false : await bool('abs((' + put(ans, by) + ') − ' + N.v + ') ≤ 10^(−6) × ' + N.size);
        if (ok !== null) return ok ? 'verified' : 'contradicted';
      }
      // (a jump, ⌊3x⌋: F has jumps of its own, that Giac does not list, and the pieces do not give the answer; the mean of 1,000 values says whether it is near)
      if (p === 'contradicted' && g.every(Boolean) && !/∞|inf/.test(a[1] + a[2])) {
        const [L, U] = [inGiac(g[1], by), inGiac(g[2], by)], w = '((' + U + ')-(' + L + '))', x = '(' + inGiac(g[0], Object.assign({}, by, { [bare(v)]: 'evalf((' + L + ')+' + w + '*(qck-1/2)/1000)' })) + ')*' + w + '/1000';
        const r = await giac('[sum(seq(evalf(' + x + '),qck,1,1000)),sum(seq(evalf(abs(' + x + ')),qck,1,1000))]'), q = r && /^\[(-?[\d.]+(?:e[-+]?\d+)?),([\d.]+(?:e[-+]?\d+)?)\]$/.exec(r);
        return q && await bool('abs((' + put(ans, by) + ') − (' + q[1].replace(/e/, 'E') + ')) ≤ 0.005 × (' + q[2].replace(/e/, 'E') + ')') === true ? 'unknown' : p;
      }
      if (p !== 'verified') return p;
      const ends = /∞|inf/.test(a[1]) || /∞|inf/.test(a[2]), at = ends ? ['0.31', '1.7', '4.3'].map((t) => (/∞|inf/.test(a[1]) ? (/∞|inf/.test(a[2]) ? t : '(' + a[2] + ') − ' + t) : '(' + a[1] + ') + ' + t)) : ['0.13', '0.39', '0.62', '0.87'].map((t) => '(' + a[1] + ') + ((' + a[2] + ') − (' + a[1] + ')) × ' + t);
      const F = await giac('integrate(' + g[0] + ',' + bare(v) + ')'), b = F ? fromGiac(F) : { none: 'unread' };
      return b.none ? 'unknown' : (await primitive(b.expr, a[0], v, by, at, opts, loose)) === 'verified' ? p : 'unknown';
    }
    async function byPieces(a, ans, opts, loose) {
      const v = ((a.length > 3 ? a[3] : variable(a[0])) || '').trim().replace(/^\\/, ''), fg = toGiac(a[0], v), lo = toGiac(a[1]), hi = toGiac(a[2]);
      if (!fg || !lo || !hi || !/^[A-Za-z]$/.test(v)) return 'unknown';
      const g = giac;
      // ((2.1.0, fix/cas-wrong) an interval the other way (∫₁⁻¹): its pieces from the smaller end, and ∫ₐᵇ = −∫ᵇₐ (until then the points
      // inside were looked for between a and b in that order, none was found, and ∫₁⁻¹ 1/x dx = 0 passed its check)
      const rev = /inf|∞/.test(a[1] + a[2]) ? false : await bool('(' + a[1] + ') > (' + a[2] + ')');
      if (rev === null) return 'unknown';
      const [aLo, aHi, gLo, gHi] = rev ? [a[2], a[1], hi, lo] : [a[1], a[2], lo, hi];
      const F = await g('integrate(' + fg + ',' + v + ')');
      if (!F || /\b(integrate|int)\(/.test(F)) return 'unknown';
      const sing = await g('singular(' + fg + ',' + v + ')');
      if (!sing || !/^\[.*\]$/.test(sing)) return 'unknown';
      const inner = [];
      for (const s0 of (sing.length > 2 ? top(sing.slice(1, -1) + ')') || [] : [])) {
        const sg = s0.trim();
        if (/(^|[^A-Za-z])i([^A-Za-z]|$)/.test(sg)) continue; // (not real)
        const e = fromGiac(sg);
        if (e.none || e.letters.length) return 'unknown';
        const inside = await bool('((' + e.expr + ') > (' + aLo + ')) and ((' + e.expr + ') < (' + aHi + '))');
        if (inside === null) return 'unknown';
        if (inside) inner.push({ g: sg, e: e.expr });
      }
      for (let i = 1; i < inner.length; i++) for (let j = i; j > 0; j--) { const lt = await bool('(' + inner[j].e + ') < (' + inner[j - 1].e + ')'); if (lt === null) return 'unknown'; if (lt) [inner[j], inner[j - 1]] = [inner[j - 1], inner[j]]; else break; }
      // F's limit at p from the side dir (+1 from the right, −1 from the left; none at ±∞): { e } or { inf } or null
      const lim = async (p, dir) => {
        const r = await g('limit(' + F + ',' + v + ',' + p + (/inf/.test(p) ? '' : ',' + dir) + ')');
        if (!r) return null;
        if (/infinity|\bundef\b|bounded_function/.test(r)) return { inf: true };
        const e = fromGiac(r);
        return e.none || e.letters.length ? null : { e: e.expr };
      };
      const ends = [gLo].concat(inner.map((q) => q.g)).concat([gHi]), parts = [];
      let inf = false, gone = false;
      for (let i = 0; i + 1 < ends.length; i++) {
        const L = await lim(ends[i], 1), R = await lim(ends[i + 1], -1);
        if (!L || !R) { gone = true; continue; }
        if (L.inf || R.inf) { inf = true; continue; }
        parts.push('(' + R.e + ') − (' + L.e + ')');
      }
      if (inf) return 'diverges';
      if (gone || !parts.length || /∞/.test(ans)) return 'unknown';
      const ok = await close(ans, rev ? '−(' + parts.join(' + ') + ')' : parts.join(' + '), loose);
      return ok === true ? 'verified' : ok === false ? 'contradicted' : 'unknown';
    }
    return { same, num, close, bool, check };
  }

  window.QCAS = { toGiac, fromGiac, rulesDefs, rulesCall, transforms, variable, picks, checks };
})();
