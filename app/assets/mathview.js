// QCalc math view: an expression as it is typed (integrate(x^2, 0, 1), diff(x^3), √(2)/3 …) turned
// into TeX for KaTeX (assets/katex), so that it can be seen in the usual mathematical notation.
// QMath.toTeX(text) returns { tex, rich } or null when the text cannot be read (it is then shown as
// text). rich is true when the notation shows more than the text (fractions, powers, roots,
// integrals …). An expression that is still being typed works too: missing ")" are added at the
// end, and a missing operand (x^, an empty function argument, a □ to fill in) is shown as □.
(function () {
  'use strict';
  const { BARE_NAMES, INFIX_NAMES, beforeNumber, isBare, isOther, isPowered } = window.QalcCore.functions; // ((2.2.1, refactor/function-names-221) the one list of names)
  const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '+' };
  const SUP_RE = /^[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/;
  const OPS = '+-−×*·÷/^!%=≠<>≤≥±(),;[]√∛∜°→∞□≈|';

  // is the end of the tokens t inside the brackets of a matrix?
  const inMatrix = (t) => t.reduce((n, x) => n + (x.k !== 'op' ? 0 : x.v === '[' ? 1 : x.v === ']' ? -1 : 0), 0) > 0;
  // do the tokens t end with √ or a function without brackets? (its argument ends at a space: ln 0xF e is ln(0xF) × e)
  const afterBare = (t) => { const x = t.filter((y) => y.k !== 'sup').pop(); return !!x && (x.k === 'op' ? '√∛∜'.includes(x.v) : x.k === 'id' && isBare(x.v)); };
  // do they end with the ^ (and its sign) of a function: sin^2 300 is (sin 300)², not a power 2300
  const fnPower = (t) => { const n = t.length - (t.length && t[t.length - 1].v === '−' ? 2 : 1), f = t[n - 1]; return n > 0 && t[n].v === '^' && f.k === 'id' && isBare(f.v); };
  // a number in another base, as it is typed
  const isBased = (v) => /^0[xbo]/.test(v);
  // ((2.2.1, MV-A of handoff/reviews/qcalc-impl2-221c-impl4.md) letters typed on without a space, as the engine takes them apart: xx, xe and exy are
  // products of x y z e i; so is what stands before the name of a function (xsin is x · sin), of x, e and i alone (ysin is a unit for the
  // engine: ys·in), before cos of z too; in an exponent x2 is x · 2. A power then ends after the first letter: e^xsin(x) is eˣ · sin(x). Until then
  // they were one name, drawn in the exponent, and read back as another value. Not a name of the user's own (useNames, given by the page)
  let ownName = () => false;
  const GLUED = new RegExp('^([xei]+|z(?=cos))(' + BARE_NAMES.join('|') + '|gcd|lcm|max|min|root|sum|product|integrate|diff|limit)$');
  function pieces(v, t) {
    const l = t[t.length - 1], k = l && l.k === 'op' && l.v === '−' ? t[t.length - 2] : l;
    if (v.length < 2 || ownName(v)) return [v];
    const g = GLUED.exec(v), d = k && k.k === 'op' && k.v === '^' ? /^([xyzei]+)(\d+)$/.exec(v) : null;
    return g ? [...g[1], g[2]] : d ? [...d[1], d[2]] : /^[xyzei]+$/.test(v) ? [...v] : [v];
  }
  // ((2.2.1) which bars are the two of an absolute value: core/src/symbols.ts (barsOf), for the calculation, the drawing and the textbook input alike;
  // a formula with other bars (5|3, "or"; ‖x‖) is not drawn)
  function barSides(s) {
    const at = new Map();
    if (!s.includes('|')) return at;
    const { pairs, plain } = window.QalcCore.symbols.barsOf(window.QalcCore.lex.scan(s).map((k) => (k.k === 'text' ? 'x'.repeat(k.b - k.a) : s.slice(k.a, k.b))).join('')); // (no bar of a text in quotes)
    if (!plain) throw new Error('bars');
    for (const p of pairs) { at.set(p.a, 1); if (p.b >= 0) at.set(p.b, -1); }
    return at;
  }
  // ln2|x| and xln2.5x, the number of the argument run into the name: ln(2|x|) and x · ln(2.5x), as the engine reads them (they were drawn as a name ln2, read
  // back with a space after it: ln(2) · |x|)
  function numbered(v, on, t) {
    const n = on && !ownName(v) ? beforeNumber(v) : '', l = n ? pieces(n, t) : [];
    return n && isBare(l[l.length - 1]) ? l : null; // (the number is the next token)
  }
  function tokenize(s) {
    const t = [], bars = barSides(s);
    let i = 0, sp = false, last = null;
    // ((1.16.3, ②) each token knows whether a space was before it: for the elements of a matrix written with spaces)
    // ((1.20.0, the natural display) and where it is in the text: i its first character, j after its last)
    const push = (x) => { x.sp = sp; sp = false; x.i = i; t.push(x); last = x; };
    while (i < s.length) {
      if (last) { last.j = i; last = null; }
      const c = s[i], rest = s.slice(i);
      if (/\s/.test(c)) { i++; sp = true; continue; }
      let m;
      // (1.15.0) a number of a result may have its digits in groups (a narrow space between them, as the engine writes
      // them): one number, not numbers multiplied (that was drawn 0.583 · 333 · 333)
      // ((2.1.0, fix/mathview-reading) 2e3 and 1.5e−2 too, as the engine reads them (2 × 10³): they were drawn 2 × e3)
      // ((2.2.1, MV-3) a number in another base (0xFF, 0b101, 0o17) is one number (its groups too: 0xF e is 0xFE), and so are the groups of a number typed with spaces
      // (1 000 000, outside a matrix), as the engine reads them: they were drawn 0 · xFF and 1 · 000 · 000
      // ((2.2.1, MV-C) with a name run on after it (0x1Fx is 0x1F · x: it was drawn 0 · x1Fx); 0xF e, with a space, is one number too, 0xFe)
      // ((RD-6) 0xF e² is 0xF · e² for the engine: a letter with a ² is no digit)
      // (its groups end at a space after √ or a function without brackets, and in a matrix)
      if ((m = /^0(?:x[\dA-Fa-f]+(?: +(?:[\dA-Fa-f]*\d|[\dA-Fa-f]+(?![⁰¹²³⁴⁵⁶⁷⁸⁹⁻]))(?![\p{L}\d_.]))*(?![\dA-Fa-f_.])|b[01]+(?: +[01]+(?![\p{L}\d_.]))*(?![\d_.]|E[\d+−-])|o[0-7]+(?: +[0-7]+(?![\p{L}\d_.]))*(?![\d_.]|E[\d+−-]))/u.exec(rest))) { const v = m[0].includes(' ') && (inMatrix(t) || afterBare(t)) ? m[0].split(' ')[0] : m[0]; push({ k: 'num', v: v.replace(/ +/g, '\u202f') }); i += v.length; continue; }
      if ((m = /^\d{1,3}(?: \d{3})+(?:\.\d+)?(?! *[\d.])/.exec(rest)) && !inMatrix(t) && !fnPower(t)) { push({ k: 'num', v: m[0].replace(/ /g, '\u202f') }); i += m[0].length; continue; }
      if ((m = /^(?:\d+(?:[\u202f\u2009]\d+)*(?:\.(?:\d+(?:[\u202f\u2009]\d+)*)?)?|\.\d+(?:[\u202f\u2009]\d+)*)(?:[Ee][−+-]?\d+)?/.exec(rest))) { push({ k: 'num', v: m[0] }); i += m[0].length; continue; }
      if ((m = SUP_RE.exec(rest))) { push({ k: 'sup', v: Array.from(m[0]).map((x) => SUP[x]).join('') }); i += m[0].length; continue; }
      // an unknown written \t or 't' (a letter that would otherwise be a unit or a constant)
      // ((2.1.0, feature/mathlive) marked unk: the textbook input draws it \mathit{t} (toTeX's opts.unk), and reads it back as \t)
      if ((m = /^(?:\\([\p{L}_][\p{L}\p{Nd}_]*)|'([\p{L}_][\p{L}\p{Nd}_]*)')/u.exec(rest))) { push({ k: 'id', v: m[1] || m[2], unk: true }); i += m[0].length; continue; }
      // a name (π stands alone: iπ is i × π; ² after a name is a power, not part of it)
      if (c === 'π') { push({ k: 'id', v: 'π' }); i++; continue; }
      if ((m = /^[\p{L}_][\p{L}\p{Nd}_]*/u.exec(rest))) { const v = m[0].split('π')[0]; for (const w of numbered(v, bars.get(i + v.length) === 1 || (rest[v.length] === '.' && rest[v.length + 1] >= '0' && rest[v.length + 1] <= '9'), t) || pieces(v, t)) { if (last) last.j = i; push({ k: /^\d/.test(w) ? 'num' : 'id', v: w }); i += w.length; } continue; }
      if ((m = /^"[^"]*"/.exec(rest))) { push({ k: 'str', v: m[0].slice(1, -1) }); i += m[0].length; continue; }
      if (rest.startsWith('->')) { push({ k: 'op', v: '→' }); i += 2; continue; }
      if (rest.startsWith('<=')) { push({ k: 'op', v: '≤' }); i += 2; continue; }
      if (rest.startsWith('>=')) { push({ k: 'op', v: '≥' }); i += 2; continue; }
      if (rest.startsWith('!=')) { push({ k: 'op', v: '≠' }); i += 2; continue; }
      if (rest.startsWith('**')) { push({ k: 'op', v: '^' }); i += 2; continue; }
      if (c === '|') { push({ k: 'op', v: '|', opens: bars.get(i) === 1 }); i++; continue; }
      if (OPS.indexOf(c) >= 0) { push({ k: 'op', v: c === '-' ? '−' : c === '*' || c === '·' ? '×' : c }); i++; continue; }
      if (c === '′' || c === "'") { push({ k: 'op', v: '′' }); i++; continue; }
      throw new Error('char');
    }
    if (last) last.j = i;
    return matrixSpaces(t);
  }
  // ((1.16.3, ②, the review of 11-25 07:03; M1 of 07:40) a matrix written with spaces, [1 2 3; 4 5 6] as the engine writes it: a
  // space between two elements of a row (not inside brackets of their own) separates them as a comma does, as the engine reads
  // it; until then they were drawn multiplied, 1 · 2 · 3, as one column. As the engine: a unit after a number stays with it
  // ([5 m 3 m]: 5 m and 3 m; [3 m/s 2 m/s]); "-2" and "+2" after a space (none after the sign) begin an element ([1 +2]: 1 and
  // 2), "1 - 2" is a subtraction; a row with a comma of its own is not split at its spaces ([1, 2 3] is 1 and 23 for the engine,
  // drawn as written)
  const NOUNIT = /^(?:[cefijknpqrvwxyzEGIMOQXYZπ]|pi|phi)$/;
  function matrixSpaces(t) {
    // (first: the row of [ ] each token is in, and whether that row has a comma of its own)
    const rowOf = new Array(t.length).fill(-1), rowComma = [], st = [];
    for (let j = 0; j < t.length; j++) {
      const x = t[j], top = st[st.length - 1];
      if (x.k === 'op' && x.v === '[') { if (top && top.k === '[') rowOf[j] = top.row; st.push({ k: '[', row: rowComma.push(false) - 1 }); continue; }
      if (x.k === 'op' && x.v === '(') { if (top && top.k === '[') rowOf[j] = top.row; st.push({ k: '(' }); continue; } // (MV-8: [2 (3)] has two elements)
      if (x.k === 'op' && (x.v === ']' || x.v === ')')) { st.pop(); continue; }
      if (!top || top.k !== '[') continue;
      if (x.k === 'op' && x.v === ';') { top.row = rowComma.push(false) - 1; continue; }
      if (x.k === 'op' && x.v === ',') rowComma[top.row] = true;
      rowOf[j] = top.row;
    }
    const out = [], stack = [];
    let afterUnit = false;
    const ends = (x) => x && (x.k === 'num' || x.k === 'id' || x.k === 'str' || x.k === 'sup' || (x.k === 'op' && ')]!%°′∞□'.indexOf(x.v) >= 0));
    const starts = (x) => x && (x.k === 'num' || x.k === 'id' || x.k === 'str' || (x.k === 'op' && '([√∛∜∞□'.indexOf(x.v) >= 0));
    for (let j = 0; j < t.length; j++) {
      const x = t[j], prev = out[out.length - 1];
      const inRow = x.sp && stack[stack.length - 1] === '[' && rowOf[j] >= 0 && !rowComma[rowOf[j]] && ends(prev);
      // (5 m: a unit with its number; (2.2.1, MV-8) not what is no unit for the engine: [2 π], [2 x; 3 y], [2 sin(x)] have two elements in a row)
      const unit = prev && (prev.k === 'num' || afterUnit) && x.k === 'id' && !x.unk && !NOUNIT.test(x.v) && !ownName(x.v) && !isBare(x.v) && !(t[j + 1] && t[j + 1].k === 'op' && t[j + 1].v === '(' && !t[j + 1].sp);
      // (sin 3, ln x: the argument after the name of the function)
      const arg = prev && prev.k === 'id' && !prev.unk && isBare(prev.v);
      const signed = x.k === 'op' && (x.v === '−' || x.v === '+') && t[j + 1] && !t[j + 1].sp && starts(t[j + 1]);
      afterUnit = !!unit; // (2 kg m: one element)
      if (inRow && !arg && ((starts(x) && !unit) || signed)) out.push({ k: 'op', v: ',' });
      out.push(x);
      if (x.k === 'op' && (x.v === '[' || x.v === '(')) stack.push(x.v);
      else if (x.k === 'op' && (x.v === ']' || x.v === ')')) stack.pop();
    }
    return out;
  }

  // ---------------------------------------------------------------- parser (precedence climbing)
  // the functions read without brackets, a power before the argument on their value (sin² x, ln²(x): core/src/forms.ts), and those with ⁻¹ for the inverse: isBare and isPowered of core/src/functions.ts
  const FUNCS_1 = new Set(['f', 'g', 'h', 'O']); // single letters that are written as functions: f(x); O(x⁶), the remainder of a Taylor series (1.15.0)
  function parse(tokens) {
    let p = 0;
    const peek = () => tokens[p];
    const isOp = (v) => tokens[p] && tokens[p].k === 'op' && tokens[p].v === v;
    const isId = (v) => tokens[p] && tokens[p].k === 'id' && tokens[p].v === v;
    const next = () => tokens[p++];
    const startsOperand = (tk) => tk && (tk.k === 'num' || tk.k === 'id' || tk.k === 'str' ||
      (tk.k === 'op' && ('([√∛∜∞□'.indexOf(tk.v) >= 0 || !!tk.opens)));
    const KEYWORDS = new Set(['to', 'where', 'mod', 'and', 'or']);
    // is the token k "rem" between two operands?
    const isRem = (k) => {
      const tk = tokens[k], n = tokens[k + 1], m = n && n.k === 'op' && n.v === '−' ? tokens[k + 2] : n;
      return !!tk && tk.k === 'id' && tk.v === 'rem' && !!startsOperand(m) && !(n.k === 'op' && n.v === '(' && !n.sp && several(k + 1));
    };
    // ((2.2.1, NG-13) are there several values in the brackets that open at k? (7)rem(5) is 7 rem 5, as the calculation reads it (forms.ts, apart); rem(7, 5) the function)
    const several = (k) => {
      for (let d = 0; k < tokens.length; k++) {
        const x = tokens[k], v = x.k === 'op' ? x.v : '';
        if (d === 1 && (v === ',' || v === ';')) return true;
        if (v && '([{'.indexOf(v) >= 0) d++; else if (v && ')]}'.indexOf(v) >= 0 && --d === 0) return false;
      }
      return false;
    };

    // (the "," between the arguments and the closing bracket are kept on the list: a.seps, a.close)
    function args(close) {
      const a = [];
      a.seps = [];
      if (isOp(close)) { a.close = next(); a.push({ t: 'hole' }); return a; }
      for (;;) {
        a.push(isOp(',') || isOp(close) || !peek() ? { t: 'hole' } : expr(0));
        if (isOp(',')) { a.seps.push(next()); continue; }
        if (isOp(close)) { a.close = next(); return a; }
        if (!peek()) return a;
        throw new Error('args');
      }
    }
    function matrix(o) {
      const rows = [[]];
      if (isOp(']')) return { t: 'mat', rows: [[{ t: 'hole' }]], o, c: next() };
      for (;;) {
        rows[rows.length - 1].push(isOp(',') || isOp(';') || isOp(']') ? { t: 'hole' } : expr(0));
        if (isOp(',')) { next(); continue; }
        if (isOp(';')) { next(); rows.push([]); continue; }
        if (isOp(']') || !peek()) return { t: 'mat', rows, o, c: peek() ? next() : null };
        throw new Error('matrix');
      }
    }
    const callOf = (name, nt) => { const o = next(), a = args(')'); return { t: 'call', name, args: a, nt, o, c: a.close || null }; };
    function primary(rbp, tight, root) {
      const tk = next();
      if (!tk) return { t: 'hole' };
      if (tk.k === 'num') return { t: 'num', v: tk.v, tk };
      if (tk.k === 'str') return { t: 'str', v: tk.v, tk };
      if (tk.k === 'id') {
        if (KEYWORDS.has(tk.v)) throw new Error('keyword');
        // ((2.2.1, RD-6) pi is no function, and a space ends the argument of one without brackets: ln pi (2) is ln(π) · 2; it was drawn ln(pi(2)))
        if (isRem(p - 1) && (tokens[p].sp || !isOp('('))) throw new Error('rem'); // (- rem (x): nothing to divide; the engine leaves the sign out)
        if (isOp('(') && !(root && peek().sp) && tk.v !== 'pi' && (tk.v.length > 1 || FUNCS_1.has(tk.v))) return callOf(tk.v, tk);
        return bare(tk) || { t: 'id', v: tk.v, tk };
      }
      switch (tk.v) {
        case '(': {
          const e = isOp(')') ? { t: 'hole' } : expr(0);
          let c = null;
          if (isOp(')')) c = next(); else if (peek()) throw new Error('paren');
          return { t: 'paren', e, o: tk, c };
        }
        case '[': return matrix(tk);
        // (|x|: the function abs, with its bars where abs( ) has its brackets; the second one missing while it is typed)
        case '|': {
          if (!tk.opens) { p--; return { t: 'hole' }; }
          const e = isOp('|') && !peek().opens ? { t: 'hole' } : expr(0), c = isOp('|') ? next() : null;
          if (!c && peek()) throw new Error('bar');
          return { t: 'call', name: 'abs', args: [e], o: tk, c };
        }
        case '√': case '∛': case '∜': {
          const name = { '√': 'sqrt', '∛': 'cbrt', '∜': 'root4' }[tk.v];
          // (√²(x), as sin²(x))
          const x = tk.v !== '∜' && peek() && peek().k === 'sup' && !/^-/.test(peek().v) ? next() : null, up = (f) => (x ? { t: 'pow', a: f, b: { t: 'num', v: x.v }, sup: true, tk: x } : f);
          if (isOp('(')) return up(callOf(name, tk));
          // ((2.2.1, fix/nested-log-221, SY-2 and SY-4) without brackets, what follows with no space is under the root, as the engine reads it: its
          // powers (√16² is √(16²)) and its factors (√2x is √(2x), √2 x is √2 · x; ∜ too since SY-3, fix/log-product-221). ! is on the root. Until then √2x was drawn √2 x,
          // and worked out as √(2x)
          return up({ t: 'call', name, args: [expr(24, false, true)], nt: tk });
        }
        case '∞': return { t: 'inf', tk };
        case '□': return { t: 'hole', tk };
        // ((2.2.1, MV-2) in an exponent the sign takes no factor after it: 10^-3 m is 10⁻³ · m for the engine; it was drawn 10^(−3 m))
        // (wide: that of what the sign is before, as without it: -2 x/3 x is (-2 x)/(3 x) for the engine; it was drawn (-2x/3) · x (2.2.1, RD-3))
        case '−': case '+': { const e = expr(Math.max(22, rbp), tight, root && 'signed'); return over({ t: tk.v === '+' ? 'pos' : 'neg', e, tk }, e.spaced, e.lone); }
        case ')': case ',': case ';': case ']': p--; return { t: 'hole' };
      }
      throw new Error('primary');
    }
    // ((2.2.1, RC-3) a function without brackets, as the engine reads it: what follows with no space is its argument, with its sign (ln 2x is
    // ln(2x), ln 2 x is ln(2) · x; ! is on the function), a function too (ln sin x), and a power before the argument is on the function (ln²x, sin^2(x)).
    // Drawn as a name and a product until then: sin²(x) was read back as another expression)
    // (the owner, 12-22 16:15) the power after the ^ of sin^2 x, sin^n(1), sin^(n+1) x: a number, a letter or simple brackets that nothing goes on
    // (core/src/symbols.ts POWER)
    function powerOf() {
      const minus = isOp('−') ? next() : null, x = next();
      if (!x) return null;
      let b = null;
      if (x.k === 'num' && !/[eE]/.test(x.v)) b = { t: 'num', v: x.v, tk: x };
      else if (!minus && x.k === 'id' && Array.from(x.v).length === 1) b = { t: 'id', v: x.v, tk: x, unk: x.unk };
      else if (!minus && x.k === 'op' && x.v === '(') {
        const from = p;
        while (peek() && !isOp(')')) { const y = next(); if (!(y.k === 'num' || (y.k === 'id' && Array.from(y.v).length === 1) || (y.k === 'op' && '+−×·÷/'.includes(y.v)))) return null; }
        if (!isOp(')') || p === from) return null;
        const to = p; p = from; b = expr(0); if (p !== to) return null;
        next();
        if (to === from + 2 && tokens[from].v === '−' && tokens[from + 1].v === '1') b = Object.assign({}, b, { neg1: true });
      }
      if (!b || (peek() && (peek().k === 'sup' || (peek().k === 'op' && '^!%'.includes(peek().v))))) return null;
      return minus ? { t: 'neg', e: b, tk: minus, neg1: x.v === '1' } : b;
    }
    function bare(tk) {
      const v = tk.v, at = p;
      const other = !isBare(v) && isOther(v) && !INFIX_NAMES.includes(v);
      if (!isBare(v) && !other) return null;
      let pw = null;
      if (peek() && peek().k === 'sup' && (peek().v !== '-1' || isPowered(v))) { const x = next(); pw = { b: { t: 'num', v: x.v }, sup: true, tk: x, inv: x.v === '-1' }; }
      else if (isOp('^')) { const x = next(), b = powerOf(); if (!b || (b.neg1 && !isPowered(v)) || !startsOperand(peek())) { p = at; return null; } pw = { b, tk: x }; }
      const n = peek();
      // (another function, with a power: gamma²(5), gamma²|x|; without: gamma|x|, and after a space all that is an operand, gamma 9 + 1: it was drawn γ · 9)
      if (other && !(pw ? isOp('(') || isOp('|') : isOp('|') || (n && n.sp && !isOp('(')))) { p = at; return null; }
      if (!startsOperand(n) && !(n && n.k === 'op' && n.v === '−' && startsOperand(tokens[p + 1]) && !tokens[p + 1].sp)) { p = at; return null; }
      const f = n.k === 'op' && n.v === '(' ? callOf(v, tk) : { t: 'call', name: v, args: [expr(24, false, true)], nt: tk };
      if (!pw) return f;
      // (sin⁻¹: the inverse)
      return pw.inv || pw.b.neg1 ? Object.assign(f, { inv: pw.tk }) : { t: 'pow', a: f, b: pw.b, sup: pw.sup, tk: pw.tk };
    }
    // What a divisor after n takes in (n.wide): with a space between two factors of n, all up to the next sign: 2 x/3 π is (2 x)/(3 π) for the engine, 2x/3 π is
    // (2x/3) · π. Not when the last factor is a whole number right after a space: x 9/x y is (x 9/x) · y, but x 9z/x y, x 9²/x y and x 1.5/x y are wide
    // ((2.2.1, MV-11) until then a number there took the width of all before it: (x) 9x/x x was drawn (9x²/x) · x)
    // (a quotient before the space is none of the two factors: 1/2 x/2 π, 1÷2 x÷2 π are ((1/2) x/2) · π; the one with ÷ was drawn (1÷2 x)/(2π): DR-2)
    const quotient = (n) => n.t === 'frac' || (n.t === 'bin' && n.op === '÷');
    const over = (n, spaced, lone) => Object.assign(n, { spaced: !!spaced, lone: !!lone, wide: !!spaced && !lone });
    const WHOLE = /^\d[\d\u202f\u2009]*(?:[eE][+\-−]?\d+)?$/;
    const chain = (op, a, b, tk) => over({ t: 'bin', op, a, b, tk }, a.spaced || b.spaced, b.lone);
    // binding powers: relations 5, ± 9, + − 10, × ÷ / mod 20, implicit multiplication 25, ^ 30, postfix 40
    // ((2.1.0, fix/mathview-reading) tight: the divisor of a / or ÷ with no space on either side, as the engine reads it: a factor after a
    // space is not in it (1/2 π is (1/2)·π, 6/2 (1+2) is (6/2)·(1 + 2); 1/2π, 1 / 2 π and 6/2(1+2) as before). It was drawn 1/(2π))
    function expr(rbp, tight, root) {
      // (an absolute value as the operand of a root or a name takes its powers only, as brackets do: ln|x|y is ln(|x|) · y)
      const barred = root === true && isOp('|');
      let left = primary(rbp, tight, root && !barred);
      for (;;) {
        const tk = peek();
        if (!tk) break;
        if (barred && tk.k !== 'sup' && !(tk.k === 'op' && tk.v === '^')) break;
        if (root && (tk.sp || (tk.k === 'op' && tk.v === '!'))) break;
        if (tk.k === 'op') {
          const v = tk.v;
          // ((2.2.1, RC-4) % with an operand after it is the remainder for the engine, as × and ÷: ln 2%(x) is ln(2) % x)
          if (v === '%' && isRem(p + 1)) throw new Error('% rem'); // (2% rem x is 2 mod x for the engine, as 2% mod x: not drawn)
          // (3!%2 is 3!% · 2, 3! %2 the remainder)
          if (v === '%' && startsOperand(tokens[p + 1]) && !(left.t === 'post' && left.op === '!' && !tk.sp)) { if (rbp >= 20) break; next(); left = chain('%', left, expr(20), tk); continue; }
          if ('=≠<>≤≥≈'.indexOf(v) >= 0) { if (rbp >= 5) break; next(); left = { t: 'rel', op: v, a: left, b: expr(5), tk }; continue; }
          if (v === '±') { if (rbp >= 9) break; next(); left = { t: 'bin', op: '±', a: left, b: expr(9), tk }; continue; }
          if (v === '+' || v === '−') { if (rbp >= 10) break; next(); left = { t: 'bin', op: v, a: left, b: expr(10), tk }; continue; }
          if (v === '×' || v === '÷' || v === '/') { if (rbp >= 20) break; next(); const nt = peek(); left = { t: v === '/' ? 'frac' : 'bin', op: v, a: left, b: expr(20, v !== '×' && !tk.sp && nt && !nt.sp && !left.wide), tk }; over(left, left.a.spaced || (v === '×' && left.b.spaced), v === '×' && left.b.lone); continue; }
          if (v === '^') { if (rbp >= 30) break; next(); left = { t: 'pow', a: left, b: expr(29, false, root), tk }; continue; }
          if (v === '!' || v === '%' || v === '°' || v === '′') { if (rbp >= (v === '!' ? 40 : 29) || (v === '%' && tight && tk.sp)) break; next(); left = { t: 'post', op: v, a: left, tk }; continue; } // (2^3% is (2³)%, as the engine; 2^3! is 2^(3!): PP-1)
          if (v === '→') break;
        }
        if (tk.k === 'sup') { if (rbp >= 40) break; next(); left = { t: 'pow', a: left, b: { t: 'num', v: tk.v }, sup: true, tk }; continue; }
        if (tk.k === 'id' && tk.v === 'mod') { if (rbp >= 20) break; next(); left = chain('mod', left, expr(20), tk); continue; } // ((2.2.1, RC-1) as × and ÷, from the left: 7 mod 4/2 is (7 mod 4)/2; it was drawn 7 mod (4/2))
        // ((2.2.1, MV-B) rem between two operands, as mod: 17 / 5 rem 3 is (17/5) rem 3; it was drawn 17/(5 rem 3). (3 rem alone is the unit; rem(7, 3) the function))
        if (isRem(p)) { if (rbp >= 20) break; next(); left = chain('rem', left, expr(20), tk); continue; }
        if (tk.k === 'id' && KEYWORDS.has(tk.v)) break;
        if (startsOperand(tk)) { if (rbp >= 25 || (tight && tk.sp)) break; const a = left, b = expr(25, false, root); left = over({ t: 'imul', a, b }, a.spaced || (tk.sp && !quotient(a)), tk.sp && b.t === 'num' && WHOLE.test(b.v)); continue; }
        break;
      }
      return left;
    }
    // top level: an expression, "to" a unit, or "where" a condition
    let e = expr(0);
    for (;;) {
      if (isId('to') || isOp('→')) { const tk = next(); e = { t: 'conv', a: e, b: peek() ? expr(0) : { t: 'hole' }, tk }; continue; }
      if (isId('where')) { const tk = next(); e = { t: 'where', a: e, b: peek() ? expr(0) : { t: 'hole' }, tk }; continue; }
      if (isId('and') || isId('or')) { const tk = next(), op = tk.v; e = { t: 'bin', op, a: e, b: expr(0), tk }; continue; }
      break;
    }
    if (p < tokens.length) throw new Error('rest');
    return e;
  }

  // ---------------------------------------------------------------- TeX
  const GREEK = { alpha: 1, beta: 1, gamma: 1, delta: 1, epsilon: 1, theta: 1, lambda: 1, mu: 1, sigma: 1, tau: 1, phi: 1, omega: 1 };
  const NAMED = {
    O: '\\operatorname{O}', // (1.15.0: the remainder of a Taylor series)
    sin: '\\sin', cos: '\\cos', tan: '\\tan', sec: '\\sec', csc: '\\csc', cot: '\\cot',
    sinh: '\\sinh', cosh: '\\cosh', tanh: '\\tanh', coth: '\\coth',
    asin: '\\arcsin', acos: '\\arccos', atan: '\\arctan', arcsin: '\\arcsin', arccos: '\\arccos', arctan: '\\arctan',
    ln: '\\ln', exp: null, det: '\\det', gcd: '\\gcd', max: '\\max', min: '\\min', arg: '\\arg', lg: '\\lg'
  };
  const esc = (s) => s.replace(/[\\{}_^#$%&~]/g, (c) => ({ '\\': '\\backslash{}', '~': '\\sim{}', '^': '\\hat{}' }[c] || '\\' + c));
  const word = (s) => /^[A-Za-z0-9_]+$/.test(s) ? '\\mathrm{' + esc(s) + '}' : '\\text{' + esc(s) + '}';
  const strip = (n) => (n && n.t === 'paren' ? n.e : n);

  // ((2.2.1, answer-text) the constants that an answer gives by their own names, drawn as people write them; not in the textbook input (UNK), where γ is a letter)
  const SHOWN = Object.assign(Object.create(null), { euler: '\\gamma', fine_structure: '\\alpha', solar_radius: 'R_{\\odot}', solar_mass: 'M_{\\odot}', solar_luminosity: 'L_{\\odot}' });
  // ((2.1.0, feature/mathlive) an unknown written \t drawn \mathit{t} while UNK is set (toTeX's opts.unk, for the textbook input, which
  // reads it back as \t): drawn t, the letter t was read back as the tonne, and 2\t + 1 changed its meaning)
  let UNK = false;
  function texId(v, unk) {
    if (unk && UNK) return '\\mathit{' + (GREEK[v] ? '\\' + v : /^[\p{L}]+$/u.test(v) ? v : esc(v)) + '}';
    if (v === 'pi' || v === 'π') return '\\pi';
    if (v === 'e' || v === 'i') return v;
    if (GREEK[v]) return '\\' + v;
    if (Array.from(v).length === 1) return /[A-Za-z\u0370-\u03ff]/.test(v) ? v : '\\text{' + esc(v) + '}';
    return word(v);
  }
  // does the node need parentheses as the base of a power or the argument of a postfix operator?
  // ((2.2.1, MV-1) and a sum, a product, an integral, a derivative, a limit and eˣ, drawn without brackets of their own: sum(k, 1, 3, k)^2 was
  // drawn Σ k², another value, and exp(x)^2 could not be drawn (two exponents); 2e3 too)
  const BIG = { sum: 1, product: 1, integrate: 1, integral: 1, diff: 1, derivative: 1, limit: 1 };
  const complexBase = (n) => ['bin', 'imul', 'neg', 'pos', 'frac', 'rel', 'pow', 'conv', 'where'].indexOf(n.t) >= 0 ||
    (n.t === 'call' && (!!BIG[n.name] || n.name === 'exp')) || (n.t === 'post' && n.op === '%') || (n.t === 'num' && !isBased(n.v) && /[Ee]|^\d+\.\d|[−-]/.test(n.v));
  // a number drawn as a product (2e3: 2 × 10³)
  const isSci = (n) => n.t === 'num' && !isBased(n.v) && /[Ee]/.test(n.v);
  const hasSci = (n) => (n.t === 'imul' ? hasSci(n.a) || hasSci(n.b) : isSci(n));
  // does the drawing of n end with the expression of a ∑, ∏, lim or d/dx, which would take in a factor written right after it?
  const REST = { mod: 1, rem: 1, '%': 1, div: 1, cross: 1, dot: 1, hadamard: 1 }; // (the remainders, and the others in words)
  function openEnd(n) {
    if (n.t === 'call') return !!BIG[n.name] && !/^integra/.test(n.name) && !(/^d/.test(n.name) && n.args[3] && n.args[3].t !== 'hole');
    if (n.t === 'imul' || (n.t === 'bin' && (n.op === '×' || n.op === '÷' || REST[n.op]))) return openEnd(n.b);
    return (n.t === 'neg' || n.t === 'pos') && openEnd(n.e);
  }
  // ((2.2.1, MV-F) a product divided with ÷ before one more factor: e(x)÷e x and 2x÷3 x are (e(x)÷e) · x and (2x÷3) · x for the engine, but e (x) ÷ e x
  // and 2 x ÷ 3 x, with the space a product is drawn or read back with, are (e x)/(e x) and (2 x)/(3 x): in brackets, for the eye and for the
  // textbook input, which gave another value)
  const product = (n) => n.t === 'imul' || ((n.t === 'neg' || n.t === 'pos') && product(n.e)) || (n.t === 'bin' && (n.op === '×' || n.op === '÷' || REST[n.op]) && (product(n.a) || product(n.b)));
  const divided = (n) => n.t === 'bin' && n.op === '÷' && product(n.a);
  // a function's argument that is shown without parentheses when it is simple (∫ x² dx, d/dx sin(x))
  const simpleArg = (n) => ['num', 'id', 'call', 'paren', 'inf', 'hole', 'mat'].indexOf(n.t) >= 0 ||
    (n.t === 'pow' && ['num', 'id', 'paren', 'call'].indexOf(n.a.t) >= 0) || n.t === 'frac' || n.t === 'post';
  // ---- which parts are drawn in brackets of their own (2.2.1, refactor/draw-brackets-221): shut[the place of n](n, the sign beside it). The
  // drawing (tex) and the words (say) ask here, and decide nowhere else: brackets left out where the layout does not group are another value for the eye and
  // for the textbook input (Σk squared, 7 ÷ 2π, (2x ÷ 3) x). tests/refactor/draw-brackets-221.cjs fails when another place decides
  // (by what the parts are, not by how they are drawn: with the marks of the caret in the text, the natural display had other brackets than the answer)
  const endsNum = (n) => (n.t === 'num' ? !isBased(n.v) && !isSci(n) && /\d$/.test(n.v) : (n.t === 'neg' || n.t === 'pos') ? endsNum(n.e) : n.t === 'imul' ? endsNum(n.b) && !shut.next(n.b) : n.t === 'bin' && endsNum(n.b) && !shut.right(n.b, n.op));
  const head = (n) => (n.t === 'imul' && !shut.factor(n.a) ? head(n.a) : (n.t === 'pow' || n.t === 'post') && !shut.base(n.a) ? head(n.a) : n); // (what the drawing of n begins with)
  const based = (n) => n.t === 'num' && isBased(n.v);
  // is a product drawn with a dot between its two factors: 2 · 3, x · 0x1E³? and is there one in the chain of n?
  const dotted = (n) => !shut.next(n.b) && (based(head(n.b)) || (head(n.b).t === 'num' && !shut.factor(n.a) && endsNum(n.a)));
  const dots = (n) => n.t === 'imul' && (dotted(n) || dots(n.a) || dots(n.b));
  const shut = {
    left: (n, op) => ((!!REST[op] || op === '±') && openEnd(n)) || (op === '±' && isSci(n)),
    right: (n, op) => (op === '±' && isSci(n)) || (op === '÷' && n.t === 'imul') || ((op === '÷' || !!REST[op]) && (hasSci(n) || dots(n))),
    factor: (n) => openEnd(n) || divided(n), // (a factor before another one)
    next: (n) => based(n), // (a factor after another one: 2 · (0x1F))
    base: complexBase, // (of a power, of ! %)
    fact: (n) => complexBase(n) || (n.t === 'call' && n.name === 'factorial') || (n.t === 'post' && n.op[0] === '!'), // (of !: (5!)! is not 5!!)
    raised: (n) => complexBase(n) || (n.t === 'post' && '°′″'.includes(n.op)), // (of ° and ′, which are drawn as powers: one at a time)
    arg: (n) => !simpleArg(n) || isSci(n) // (of ∫, ∑, lim, d/dx)
  };
  const paren = (s) => '\\left(' + s + '\\right)';
  const BIN = { '%': '\\mathbin{\\%}', '+': '+', '−': '-', '×': '\\times', '÷': '\\div', '±': '\\pm', '…': '\\ldots', '.*': '\\mathbin{.\\times}', './': '\\mathbin{.\\div}', '.^': '\\mathbin{.\\wedge}', mod: '\\bmod', rem: '\\,\\mathrm{rem}\\,', and: '\\;\\text{and}\\;', or: '\\;\\text{or}\\;' };
  for (const w of ['xor', 'nand', 'nor']) BIN[w] = '\\;\\text{' + w + '}\\;';
  for (const w of ['div', 'cross', 'dot', 'hadamard']) BIN[w] = '\\,\\mathrm{' + w + '}\\,';
  const REL = { '=': '=', '≠': '\\ne', '<': '<', '>': '>', '≤': '\\le', '≥': '\\ge', '≈': '\\approx' };

  // (1.15.0) the signs of a number as shown (opts.nf of render: the decimal sign and the sign between groups of
  // digits of the app's number format); the groups of the decimals are always narrow spaces (0.583 333 333)
  let SEP = { dec: '.', group: '\\,' };
  // ((1.17.1, found in 1.16.5) a decimal comma as an ordinary character, \char"2C: written {,} it stayed a punctuation sign (.mpunct,
  // <mo separator>), and commaMath (app.js) made it the ";" between arguments: the sum of the lines selected was "8;25" in German)
  const COMMA_TEX = '{\\char"2C}';
  const SEP_TEX = { '.': '{.}', ',': COMMA_TEX, '\u202f': '\\,', '\u2009': '\\,', ' ': '\\,', '': '' };
  function setSep(nf) {
    SEP = nf ? { dec: nf.dec === ',' ? COMMA_TEX : '.', group: Object.prototype.hasOwnProperty.call(SEP_TEX, nf.group) ? SEP_TEX[nf.group] : '\\,' } : { dec: '.', group: '\\,' };
  }
  function numTeX(v) {
    if (isBased(v)) return '\\mathrm{' + v + '}';
    const k = v.indexOf('.'), i = k < 0 ? v : v.slice(0, k), f = k < 0 ? null : v.slice(k + 1);
    const g = (s, j) => s.split(/[\u202f\u2009]/).join(j);
    return g(i, UNK ? '\\,' : SEP.group) + (f === null ? '' : SEP.dec + g(f, '\\,'));
  }

  // ---------------------------------------------------------------- the natural display (1.20.0)
  // The caret of the input field drawn in the notation, and the box it is in (a part of a fraction, an exponent, what is under a
  // root) framed, as on a calculator with natural display. K is set only while such a drawing is made (render with opts.sel): the
  // other drawings stay as they were. A token gets the caret before it (cb) or after it (ca), or inside a number (cm, a digit
  // offset); the nodes draw it where it is.
  let K = null;
  // ((the review of 12-03 11:10) no width of its own and no atom for KaTeX's spacing: the notation does not move with the caret; the
  // line is drawn over it by style.css (.q-caret::after). \\mathstrut made the text move up to 11 px: the thin space after \\right))
  const CARET = '\\htmlClass{q-caret}{\\kern0pt}';
  const cb = (tk) => (K && tk && tk.cb ? CARET : '');
  const ca = (tk) => (K && tk && tk.ca ? CARET : '');
  const boxIn = (node, t) => (K && K.box === node ? '\\htmlClass{q-box}{' + t + '}' : t);
  // (and each operand knows its place in the text (data-qi, data-qj), so that a tap on the notation can put the caret there)
  const at = (tk, t) => (K && tk && tk.i !== undefined ? '\\htmlData{qi=' + tk.i + ', qj=' + tk.j + '}{' + t + '}' : t);
  // the functions drawn around a box of their own (√, ∛, ⁿ√, |x|, eˣ): their name and brackets are not drawn
  const RADICAL = { sqrt: 1, cbrt: 1, root4: 1, root: 1, abs: 1, exp: 1 };
  const kids = (n) => {
    const out = [];
    for (const k of ['e', 'a', 'b']) if (n[k] && typeof n[k] === 'object') out.push(n[k]);
    if (n.args) out.push(...n.args);
    if (n.rows) for (const r of n.rows) out.push(...r);
    return out;
  };
  const toks = (n) => [n.tk, n.o, n.c, n.nt].concat(n.args && n.args.seps ? n.args.seps : []).filter((x) => x && x.i !== undefined);
  // the place of a node in the text: [first character, after the last], or null for a node of no token (an empty box added)
  function range(n) {
    if (n._r !== undefined) return n._r;
    let a = Infinity, b = -Infinity;
    for (const t of toks(n)) { a = Math.min(a, t.i); b = Math.max(b, t.j); }
    for (const x of kids(n)) { const r = range(x); if (r) { a = Math.min(a, r[0]); b = Math.max(b, r[1]); } }
    n._r = a <= b ? [a, b] : null;
    return n._r;
  }
  // the boxes: { node, r: the place of what is inside it } (a fraction's parts, an exponent, the arguments of the functions above)
  function boxesOf(root) {
    const out = [];
    const inner = (x) => (x.t === 'paren' && x.o ? [x.o.j, x.c ? x.c.i : Infinity] : range(x));
    (function walk(n) {
      if (n.t === 'frac') out.push({ node: n.a, r: inner(n.a) }, { node: n.b, r: inner(n.b) });
      if (n.t === 'pow' && !n.sup) out.push({ node: n.b, r: inner(n.b) });
      if (n.t === 'call' && RADICAL[n.name]) {
        const a = n.args, last = a.length - 1;
        a.forEach((x, k) => {
          let r = inner(x);
          if (n.o) r = [k === 0 ? n.o.j : a.seps[k - 1].j, k === last ? (n.c ? n.c.i : Infinity) : a.seps[k].i];
          out.push({ node: x, r });
        });
      }
      for (const x of kids(n)) walk(x);
    })(root);
    return out.filter((b) => b.r);
  }
  // the tokens drawn as structure, not as signs: the "/" of a fraction, the "^" of a power, the brackets of their parts, the name
  // and brackets of √ ∛ |x| eˣ (the caret never stops between two of them)
  function hiddenOf(root) {
    const h = new Set();
    const add = (...xs) => { for (const x of xs) if (x) h.add(x); };
    const part = (x) => { if (x.t === 'paren') add(x.o, x.c); };
    (function walk(n) {
      if (n.t === 'frac') { add(n.tk); part(n.a); part(n.b); }
      if (n.t === 'pow' && !n.sup) { add(n.tk); part(n.b); }
      if (n.t === 'call' && RADICAL[n.name] && n.o) { add(n.nt, n.o, n.c); if (n.args.seps) add(...n.args.seps); }
      for (const x of kids(n)) walk(x);
    })(root);
    return h;
  }
  // ((1.20.0) ⌫ right after a token drawn as structure (the "(" of a box, the "/" or "^", the name of √): what to do instead of
  // taking that one character away, which would break the fraction or the power: { del: [a, b] } the whole structure when its boxes
  // are empty (only □ or nothing; for a power its exponent, not the base), else { move: true } (the caret to the place before, as ◀).
  // null: an ordinary character, ⌫ as before
  function backspace(text, p) {
    let rd;
    try { rd = read(text); } catch (e) { return null; }
    if (!rd || p <= 0) return null;
    const owner = new Map();
    (function walk(n) {
      const own = (...xs) => { for (const x of xs) if (x) owner.set(x, n); };
      const part = (x) => { if (x.t === 'paren') own(x.o, x.c); };
      if (n.t === 'frac') { own(n.tk); part(n.a); part(n.b); }
      if (n.t === 'pow' && !n.sup) { own(n.tk); part(n.b); }
      if (n.t === 'call' && RADICAL[n.name] && n.o) { own(n.nt, n.o, n.c); if (n.args.seps) own(...n.args.seps); }
      for (const x of kids(n)) walk(x);
    })(rd.root);
    const t = rd.tokens.find((x) => x.i !== undefined && x.i <= p - 1 && p - 1 < x.j);
    const n = t && owner.get(t);
    if (!n) return null;
    const empty = (x) => !x || x.t === 'hole' || (x.t === 'paren' && (x.e.t === 'hole'));
    let parts, a, b;
    if (n.t === 'frac') { parts = [n.a, n.b]; [a, b] = range(n); }
    else if (n.t === 'pow') { parts = [n.b]; a = n.tk.i; b = range(n)[1]; }
    else { parts = n.args; [a, b] = range(n); }
    if (parts.every(empty)) return { del: [a, Math.min(b, text.length)] };
    return { move: true };
  }
  // the text read for the natural display: tokens and tree, with the ")" that are still missing added (as toTeX does)
  const read = (text) => (text.trim() ? readText(text) : null);
  // The places where ◀ ▶ stop in the field: [start, end] of the selection to make; a □ is selected as a whole. Not between two
  // tokens drawn as structure ("(1)|/(2)" and "(1)/|(2)" are the same place in the notation as "(1)/(|2)"), nor inside a name.
  // null when the text cannot be read (the arrows then go one character at a time).
  function stops(text) {
    let rd;
    try { rd = read(text); } catch (e) { return null; }
    if (!rd) return [[0, 0]];
    const hid = hiddenOf(rd.root), len = text.length;
    const at = new Array(len).fill(null);
    for (const t of rd.tokens) if (t.i !== undefined) for (let k = t.i; k < Math.min(t.j, len); k++) at[k] = t;
    const out = [];
    const put = (a, b) => { const l = out[out.length - 1]; if (!l || l[0] !== a || l[1] !== b) out.push([a, b]); };
    for (let p = 0; p <= len; p++) {
      const L = p > 0 ? at[p - 1] : null, R = p < len ? at[p] : null;
      if (L && L === R && L.k === 'id' && Array.from(L.v).length > 1) continue;
      if (L && R && hid.has(L) && hid.has(R)) continue;
      if (R && R.k === 'op' && R.v === '□') put(p, p + 1);
      else if (L && L.k === 'op' && L.v === '□') put(p - 1, p);
      else put(p, p);
    }
    return out;
  }
  // where the caret of the field may be drawn, best first: inside a number, after the token before it when that one ends an
  // operand, before the token after it, after the token before it; then after the nearest operand before it, before the nearest
  // one after it (a "," of a matrix or of a function drawn in its own way, ∫ d/dx lim Σ, has no place of its own). [token, side]
  function caretPlaces(tokens, c) {
    let L = null, R = null, M = null;
    const real = tokens.filter((t) => t.i !== undefined);
    for (const t of real) {
      if (t.j === c && t.i < c) L = t;
      if (t.i === c && !R) R = t;
      if (t.i < c && c < t.j) M = t;
    }
    const ends = (x) => x && (x.k === 'num' || x.k === 'id' || x.k === 'str' || x.k === 'sup' || (x.k === 'op' && '□∞)]!%°′'.indexOf(x.v) >= 0));
    const leaf = (x) => x.k === 'num' || x.k === 'id' || x.k === 'str' || (x.k === 'op' && (x.v === '□' || x.v === '∞'));
    const out = [];
    if (M) out.push(M.k === 'num' && !/E/.test(M.v) ? [M, 'cm', c - M.i] : [M, 'ca']);
    if (ends(L)) out.push([L, 'ca']);
    if (R) out.push([R, 'cb']);
    if (L) out.push([L, 'ca']);
    // (then every operand, the nearest first)
    const near = real.filter(leaf).map((t) => [t, t.j <= c ? c - t.j : t.i >= c ? t.i - c : 0]).sort((x, y) => x[1] - y[1]);
    for (const [t] of near.slice(0, 24)) out.push([t, t.j <= c ? 'ca' : 'cb']);
    return out;
  }

  function tex(n, rich) {
    const T = (x) => tex(x, rich);
    // (the part n at its place, in brackets when shut says so)
    const P = (place, x, op) => (shut[place](x, op) ? paren(T(x)) : T(x));
    const arg = (x) => (shut.arg(x) ? paren(T(strip(x))) : T(x));
    switch (n.t) {
      case 'num': {
        const m = isBased(n.v) ? null : /^(.*)[Ee]([−+-]?\d+)$/.exec(n.v);
        if (m) { rich.v = true; return cb(n.tk) + at(n.tk, numTeX(m[1]) + '\\times 10^{' + m[2].replace('−', '-').replace('+', '') + '}') + ca(n.tk); }
        if (K && n.tk && n.tk.cm) return at(n.tk, numTeX(n.v.slice(0, n.tk.cm)) + CARET + numTeX(n.v.slice(n.tk.cm)));
        return cb(n.tk) + at(n.tk, numTeX(n.v)) + ca(n.tk);
      }
      case 'id': return cb(n.tk) + at(n.tk, (!UNK && !(n.tk && n.tk.unk) && SHOWN[n.v]) || texId(n.v, n.tk && n.tk.unk)) + ca(n.tk);
      case 'list': return n.open ? n.args.map(T).join(',\\, ') : cb(n.o) + paren(ca(n.o) + n.args.map(T).join(',\\, ') + cb(n.c)) + ca(n.c);
      case 'date': return '\\text{' + n.v + '}';
      case 'str': return cb(n.tk) + at(n.tk, '\\text{“' + esc(n.v) + '”}') + ca(n.tk);
      case 'inf': return cb(n.tk) + at(n.tk, '\\infty') + ca(n.tk);
      case 'hole': return cb(n.tk) + at(n.tk, K && n.tk && K.hole === n.tk ? '\\htmlClass{q-hole}{\\square}' : '\\square') + ca(n.tk);
      case 'paren': return cb(n.o) + paren(ca(n.o) + T(n.e) + cb(n.c)) + ca(n.c);
      case 'neg': return cb(n.tk) + '-' + ca(n.tk) + T(n.e);
      case 'pos': return cb(n.tk) + '+' + ca(n.tk) + T(n.e);
      // ((2.2.1, RC-2) what the engine divides by, in brackets where the drawing would not show it: 7÷2π is 7 ÷ (2π), 2÷2e3 is 2 ÷ (2 × 10³))
      case 'bin': return P('left', n.a, n.op) + ' ' + cb(n.tk) + BIN[n.op] + ca(n.tk) + ' ' + P('right', n.b, n.op);
      case 'imul': {
        // (2/3)x³: the fraction needs no parentheses in front of what it multiplies
        const a = n.a.t === 'paren' && n.a.e.t === 'frac' ? T(n.a.e) : P('factor', n.a), b = P('next', n.b); // (MV-1)
        const sep = shut.next(n.b) || based(n.a) ? '\\,' : dotted(n) ? '\\cdot ' : (n.a.t === 'num' && (n.b.t === 'id' && n.b.v.length === 1 || n.b.t === 'paren' || n.b.t === 'pow')) ? '' : '\\,';
        return a + sep + b;
      }
      case 'frac': {
        rich.v = true;
        // (the brackets of the parts are not drawn: a caret right inside them is inside the part, one right outside before or
        // after the fraction; one between ")" and "/" at the end of the numerator, between "/" and "(" at the start of the denominator)
        const A = n.a, B = n.b, pa = A.t === 'paren', pb = B.t === 'paren';
        const num = boxIn(A, (pa ? ca(A.o) + T(A.e) + cb(A.c) + ca(A.c) : T(A)) + cb(n.tk));
        const den = boxIn(B, ca(n.tk) + (pb ? cb(B.o) + ca(B.o) + T(B.e) + cb(B.c) : T(B)));
        return (pa ? cb(A.o) : '') + '\\frac{' + num + '}{' + den + '}' + (pb ? ca(B.c) : '');
      }
      case 'pow': {
        rich.v = true;
        // ((2.2.1, MV-D) a power after °: on the sign alone, as the engine reads it (30°^2 is 30 · °²); ^{\circ}^{2} could not be drawn)
        const deg = n.a.t === 'post' && n.a.op === '°' ? n.a : null, D = deg && deg.a;
        const b = deg ? P('base', D) + cb(deg.tk) + '{^{\\circ}}' + ca(deg.tk) : P('base', n.a);
        if (n.sup) return b + cb(n.tk) + '^{' + T(n.b).replace('−', '-') + '}' + ca(n.tk);
        const B = n.b, pb = B.t === 'paren';
        const ex = boxIn(B, ca(n.tk) + (pb ? cb(B.o) + ca(B.o) + T(B.e) + cb(B.c) : T(B)));
        return b + cb(n.tk) + '^{' + ex.replace('−', '-') + '}' + (pb ? ca(B.c) : '');
      }
      case 'post': {
        return P('°′″'.includes(n.op) ? 'raised' : n.op[0] === '!' ? 'fact' : 'base', n.a) + cb(n.tk) + { '!': '!', '!!': '!!', '%': '\\%', '‰': '\\text{‰}', '‱': '\\text{‱}', '°': '^{\\circ}', '′': "'", '″': "''" }[n.op] + ca(n.tk);
      }
      case 'rel': return T(n.a) + ' ' + cb(n.tk) + REL[n.op] + ca(n.tk) + ' ' + T(n.b);
      case 'conv': return T(n.a) + ' \\;' + cb(n.tk) + '\\rightarrow' + ca(n.tk) + '\\; ' + T(n.b);
      case 'where': rich.v = true; return '\\left.' + T(n.a) + cb(n.tk) + '\\right|_{' + ca(n.tk) + T(n.b) + '}';
      case 'mat': {
        rich.v = true;
        // ((1.22.0) [[1, 2], [3, 4]], the rows each in brackets, is one matrix for the engine: drawn as one (it was drawn as a row of
        // matrices); not while the caret is drawn (the natural display keeps a place at each bracket)
        const r0 = n.rows[0];
        if (!K && n.rows.length === 1 && r0.every((m) => m.t === 'mat' && m.rows.length === 1 && m.rows[0].length === r0[0].rows[0].length))
          return '\\begin{bmatrix}' + r0.map((m) => m.rows[0].map(T).join(' & ')).join(' \\\\ ') + '\\end{bmatrix}';
        return cb(n.o) + '\\begin{bmatrix}' + ca(n.o) + n.rows.map((r) => r.map(T).join(' & ')).join(' \\\\ ') + cb(n.c) + '\\end{bmatrix}' + ca(n.c);
      }
      case 'call': return call(n, rich, T, arg);
    }
    throw new Error('node');
  }

  // ((2.1.0, feature/math-display) diff(y, x) in a differential equation: how many primes it is written with (y′, y″, y‴), or 0 (drawn as
  // a derivative): the order 1 to 3, as a number
  function primes(x) {
    if (!x || x.t !== 'call' || (x.name !== 'diff' && x.name !== 'derivative') || !x.args[0] || x.args[0].t !== 'id') return 0;
    if (x.args[1] && !(x.args[1].t === 'id' && Array.from(x.args[1].v).length === 1)) return 0;
    if (!x.args[2] || x.args[2].t === 'hole') return 1;
    const o = strip(x.args[2]);
    return o.t === 'num' && /^[123]$/.test(o.v) && !x.args[3] ? Number(o.v) : 0;
  }
  // a node that uses the name v (an id of it anywhere inside)
  function usesId(n, v) {
    if (!n || typeof n !== 'object') return false;
    if (Array.isArray(n)) return n.some((x) => usesId(x, v));
    if (n.t === 'id' && n.v === v) return true;
    for (const k of Object.keys(n)) { const x = n[k]; if (x && typeof x === 'object' && (Array.isArray(x) || x.t)) { if (usesId(x, v)) return true; } }
    return false;
  }
  // ((2.1.0, fix/mathview-reading) the variable second, as the page reads it before the engine (G6 of app.js: when the second argument
  // is a one-letter name used in the expression): integrate(f, t) the indefinite integral in t, integrate(f, t, a, b), sum(f, k, a, b),
  // product(…) and limit(f, x, a). They were drawn in the engine's order: sum(1/k^2, k, 1, 100) as the sum from 100 = k to 1. Which
  // argument is which: { v, lo, hi } or { v, at }, or null
  function varSecond(name, a) {
    const v1 = a[1] && strip(a[1]);
    if (!v1 || v1.t !== 'id' || !/^[a-zA-Z]$/.test(v1.v) || v1.v === 'e' || v1.v === 'i' || !usesId(a[0], v1.v)) return null;
    if (name === 'integrate' && a.length === 2) return { v: 1, lo: -1, hi: -1 };
    if ((name === 'integrate' || name === 'sum' || name === 'product') && a.length === 4) return { v: 1, lo: 2, hi: 3 };
    if (name === 'limit' && a.length === 3) return { v: 1, at: 2 };
    return null;
  }

  function call(n, rich, T, arg) {
    const a = n.args, name = n.name;
    const vs = n.sure ? null : varSecond(name, a);
    const A = (i) => (a[i] ? T(strip(a[i])) : '\\square');
    const has = (i) => a[i] && a[i].t !== 'hole';
    const isVar = (x) => x && x.t === 'id' && Array.from(x.v).length === 1;
    const d = '\\mathrm{d}';
    // ((1.20.0) the argument k of √ ∛ ⁿ√ |x| eˣ as a box: a caret after the name or "(", before ")" or around a "," inside it)
    const last = a.length - 1, seps = a.seps || [];
    const X = (k) => {
      const x = a[k];
      if (!x) return '\\square';
      const t = (k === 0 ? ca(n.nt) + ca(n.o) : ca(seps[k - 1])) + (x.t === 'paren' ? cb(x.o) + ca(x.o) + T(x.e) + cb(x.c) + ca(x.c) : T(x)) + (k === last ? cb(n.c) : cb(seps[k]));
      return boxIn(x, t);
    };
    const around = (t) => cb(n.nt) + t + ca(n.c);
    switch (name) {
      case 'sqrt': rich.v = true; return around('\\sqrt{' + X(0) + '}');
      case 'cbrt': rich.v = true; return around('\\sqrt[3]{' + X(0) + '}');
      case 'root4': rich.v = true; return around('\\sqrt[4]{' + X(0) + '}');
      case 'root': rich.v = true; { const k = X(1); return around('\\sqrt[' + (k.includes(']') ? '{' + k + '}' : k) + ']{' + X(0) + '}'); }
      case 'norm': rich.v = true; return cb(n.o) + '\\left\\|' + X(0) + '\\right\\|' + ca(n.c);
      case 'abs': rich.v = true; return around('\\left|' + X(0) + '\\right|');
      case 'exp': rich.v = true; return around('e^{' + X(0) + '}');
      case 'floor': return '\\left\\lfloor ' + A(0) + '\\right\\rfloor';
      case 'ceil': return '\\left\\lceil ' + A(0) + '\\right\\rceil';
      case 'factorial': return (shut.fact(strip(a[0]) || { t: 'hole' }) ? paren(A(0)) : A(0)) + '!';
      case 'log10': rich.v = true; return '\\log_{10}' + paren(A(0));
      case 'log2': rich.v = true; return '\\log_{2}' + paren(A(0));
      case 'log': if (a.length > 1) { rich.v = true; return '\\log_{' + A(1) + '}' + paren(A(0)); } return '\\log' + paren(A(0));
      case 'integrate': case 'integral': {
        rich.v = true;
        // integrate(f, lower, upper, variable); "undefined" limits make an indefinite integral
        const lo = vs ? vs.lo : 1, hi = vs ? vs.hi : 2, v = vs ? vs.v : 3;
        const undef = (i) => a[i] && a[i].t === 'id' && a[i].v === 'undefined';
        const lim = lo < 0 ? '' : !undef(lo) && (has(lo) || has(hi) || a.length > hi) ? '_{' + A(lo) + '}^{' + A(hi) + '}' : '';
        return '\\int' + lim + ' ' + arg(a[0] || { t: 'hole' }) + '\\,' + d + (has(v) ? A(v) : 'x');
      }
      case 'diff': case 'derivative': {
        rich.v = true;
        const v = has(1) ? A(1) : 'x', order = has(2) ? A(2) : '1';
        const op = order === '1' ? '\\frac{' + d + '}{' + d + v + '}' : '\\frac{' + d + '^{' + order + '}}{' + d + v + '^{' + order + '}}';
        const body = op + arg(a[0] || { t: 'hole' });
        return has(3) ? '\\left.' + body + '\\right|_{' + v + '=' + A(3) + '}' : body;
      }
      case 'limit': {
        rich.v = true;
        const v = vs ? A(vs.v) : has(2) ? A(2) : 'x';
        const dir = !vs && has(3) ? ({ '1': '^{+}', '-1': '^{-}', '−1': '^{-}' }[T(strip(a[3])).replace(/\s/g, '')] || '') : '';
        const to = A(vs ? vs.at : 1);
        return '\\lim_{' + v + ' \\to ' + (dir && to.includes('^') ? '{' + to + '}' : to) + dir + '} ' + arg(a[0] || { t: 'hole' });
      }
      case 'sum': case 'product': {
        rich.v = true;
        const v = vs ? A(vs.v) : has(3) ? A(3) : 'x';
        return (name === 'sum' ? '\\sum' : '\\prod') + '_{' + v + '=' + A(vs ? vs.lo : 1) + '}^{' + A(vs ? vs.hi : 2) + '} ' + arg(a[0] || { t: 'hole' });
      }
      case 'dsolve': {
        rich.v = true;
        // diff(y, x) is shown as y′; the second argument is the value of y at x = 0
        // ((2.1.0, feature/math-display) diff(y, x, 2) as y″ and diff(y, x, 3) as y‴: they were drawn y′, the equation of the first order)
        const show = (x) => { const k = primes(x); return k ? texId(x.args[0].v) + "'".repeat(k) : null; };
        const eq = (x) => {
          if (!x) return '\\square';
          const s = show(x);
          if (s) return s;
          if (x.t === 'rel') return eq(x.a) + ' ' + REL[x.op] + ' ' + eq(x.b);
          if (x.t === 'bin') return eq(x.a) + ' ' + BIN[x.op] + ' ' + eq(x.b);
          return T(x);
        };
        let s = eq(strip(a[0]));
        if (has(1)) s += ',\\quad y(' + (has(2) ? A(2) : '0') + ') = ' + A(1); // ((2.2.1, NG-98) y(1) = 2 for dsolve(…, 2, 1): it was drawn y(0) = 2)
        return '\\operatorname{dsolve}' + paren(s);
      }
    }
    const fn = NAMED[name];
    if (name === 'O') return fn + '(' + a.map((x) => T(strip(x))).join(',\\, ') + ')'; // (O(x⁸) close to its parentheses)
    const head = n.shown ? n.shown : fn ? fn : Array.from(name).length === 1 ? texId(name) : '\\operatorname{' + esc(name) + '}';
    if (n.inv) return cb(n.nt) + head + ca(n.nt) + cb(n.inv) + '^{-1}' + ca(n.inv) + paren(a.map((x) => T(strip(x))).join(',\\, '));
    if (K) return cb(n.nt) + head + ca(n.nt) + cb(n.o) + paren(ca(n.o) + a.map((x, k) => (k ? ca(seps[k - 1]) : '') + T(strip(x)) + (k < last ? cb(seps[k]) : '')).join(',\\, ') + cb(n.c)) + ca(n.c);
    return head + paren(a.map((x) => T(strip(x))).join(',\\, '));
  }

  // ---------------------------------------------------------------- the tree of the one parser (core/src/tree.ts) drawn (2.2.1, S3 of handoff/plan/one-parser-221.md)
  // The nodes of the drawing made from those of the tree: what belongs together is not decided here again. A bracket is added only where a part binds less than its
  // place asks (a tree read from a layout, (a + b) under the bar of a fraction and then beside x, has no group of its own).
  // s: the text it was read from (none: a tree made from a layout); the signs in it, for the caret of the natural display, are found between the places of the parts.
  const BINDS = { to: 0, where: 0, define: 0, logic: 1, bits: 1, not: 1, rel: 2, sum: 3, neg: 4, range: 4.5 }; // (the rest, 7: one thing)
  const REMAINS = { mod: 1, rem: 1, div: 1, cross: 1, dot: 1, hadamard: 1 }; // (words between two values, from the left as × and ÷)
  const last = (n) => n.x[n.x.length - 1];
  const isFrac = (n) => n.k === 'prod' && !n.side && last(n).op === '/' && !last(n).typed; // (drawn as one fraction, all before the last / above it)
  const binds = (n) => (n.plus ? 4 : n.k === 'prod' ? (n.side ? (binds(n.x[0].v) === 5 ? 5 : 6) : isFrac(n) ? 7 : 5) : n.k in BINDS ? BINDS[n.k] : 7);
  // does the drawing of n begin with a remainder? −(5 mod 3) is not −5 mod 3; and does it end with one: (5 mod 3) x
  const leads = (n) => n.k === 'prod' && !isFrac(n) && (n.side ? leads(n.x[0].v) : n.x.slice(n.x.reduce((k, q, i) => (q.op === '/' && !q.typed ? i + 1 : k), 1)).some((q) => REMAINS[q.op]) || (!n.x.some((q) => q.op === '/' && !q.typed) && leads(n.x[0].v)));
  // does it end with a percentage? (5%) x, as 5% x is a remainder
  const cents = (n) => (n.k === 'post' ? n.op === '%' : n.k === 'prod' && !isFrac(n) && cents(last(n).v));
  function fromTree(root, s) {
    const tokens = [], text = s === undefined ? '' : s;
    const tok = (i, j, k, v, more) => { if (s === undefined || i < 0) return more; const t = Object.assign({ k, v, i, j }, more); tokens.push(t); return t; };
    // the sign that stands between a and b, without the spaces
    const sign = (a, b) => { if (s === undefined) return undefined; while (a < b && /\s/.test(text[a])) a++; while (b > a && /\s/.test(text[b - 1])) b--; return a < b ? word(a, b) : undefined; };
    const letter = (v) => v[0].toLowerCase() !== v[0].toUpperCase();
    // (mod, rem, and: a name for the caret, which does not stop within it)
    const word = (a, b) => { const v = text.slice(a, b); return tok(a, b, letter(v) ? 'id' : 'op', { '-': '−', '*': '×', '·': '×', '⋅': '×', '**': '^' }[v] || v); };
    // (the ) still missing at the end while it is typed: a place after the text, the inner one first)
    let miss = 0;
    const missing = (v) => (s === undefined ? undefined : tok(text.length + miss, text.length + ++miss, 'op', v));
    const at = (least) => (c) => (binds(c) < least ? { t: 'paren', e: go(c) } : go(c));
    const first = (c) => (c.k === 'neg' ? go(c) : at(5)(c)); // (−7 mod 3 is (−7) mod 3)
    const two = (t, op, l, r, tk) => ({ t, op, a: l, b: r, tk });
    function go(n) {
      if (!n.plus) return part(n, n.a);
      let a = n.a;
      while (s !== undefined && /[+﹢\s]/.test(text[a] || '')) a++;
      const e = part(n, a);
      return { t: 'pos', e: n.k in BINDS && BINDS[n.k] < 4 ? { t: 'paren', e } : e, tk: tok(n.a, n.a + 1, 'op', '+') };
    }
    // the brackets at a and at the end of n (the closing one may be missing yet)
    const ends = (n, a, shut, last) => ({ o: tok(a, a + 1, 'op', text[a]), c: text[n.b - 1] === shut && n.b - 1 > a && last.b < n.b ? tok(n.b - 1, n.b, 'op', shut) : shut === ')' ? missing(shut) : undefined });
    function part(n, a) {
      switch (n.k) {
        case 'num': { const typed = text.slice(a, n.b), v = typed.replace(/[ \u00a0\u202f\u2009]/g, '') === n.text ? typed.replace(/[ \u00a0]/g, '\u202f') : n.text; return { t: 'num', v, tk: tok(a, n.b, 'num', v) }; }
        case 'name': return n.name === '∞' ? { t: 'inf', tk: tok(a, n.b, 'op', '∞') } : { t: 'id', v: n.name, tk: tok(a, n.b, 'id', n.name, { unk: n.as === 'unknown' }) };
        case 'text': return { t: 'str', v: n.text.replace(/^["']|["']$/g, ''), tk: tok(a, n.b, 'str', n.text) };
        case 'date': case 'time': return { t: 'date', v: n.text.replace(/"/g, ''), tk: tok(a, n.b, 'num', n.text) };
        case 'hole': return { t: 'hole', tk: n.b > a ? tok(a, n.b, 'op', '□') : undefined };
        case 'group':
          if (inParts(n)) return n.x.x.map((t) => go(t.v)).reduce((l, r) => ({ t: 'imul', a: l, b: r })); // (30°15′20″: one value)
          if (!UNK && n.b - n.a === 1 && n.x.k === 'prod') return go(n.x); // (½)
          return Object.assign({ t: 'paren', e: go(n.x) }, ends(n, a, text[a] === '{' ? '}' : ')', n.x));
        case 'list': return n.open ? { t: 'list', open: true, args: n.x.map(go) } : Object.assign({ t: 'list', args: n.x.map(go) }, ends(n, a, ')', n.x[n.x.length - 1]));
        case 'matrix': return Object.assign({ t: 'mat', rows: n.rows.map((r) => r.map(go)) }, ends(n, a, text[a] === '{' ? '}' : ']', n.rows[n.rows.length - 1].slice(-1)[0]));
        case 'call': return called(n, a);
        case 'pow': return power(n);
        case 'post': return { t: 'post', op: { arcmin: '′', arcsec: '″' }[n.op] || n.op, a: at(7)(n.x), tk: sign(n.x.b, n.b) };
        case 'not': { if (UNK) break; const w = text.slice(a, a + 3) === 'not' ? 'not' : text[a]; return { t: 'imul', a: { t: 'id', v: w, tk: tok(a, a + w.length, 'id', w) }, b: at(2)(n.x) }; } // (as typed; the textbook input has no not)
        case 'neg': return { t: 'neg', e: at(leads(n.x) ? 6 : 4)(n.x), tk: tok(a, a + 1, 'op', '−') };
        case 'range': { const l = at(7)(n.l), tk = sign(n.l.b, n.r.a), r = at(7)(n.r); return two('bin', n.op === '…' ? '…' : '±', l, n.op === '±%' ? { t: 'post', op: '%', a: r, tk: sign(n.r.b, n.b) } : r, tk); }
        case 'prod': return product(n);
        case 'sum': {
          // (2026 − 12 − 23 for the textbook input, which reads 2026-12-23 as a day: (2026) − 12 − 23)
          const is = (t, d) => !!t && t.v.k === 'num' && t.v.text.length === d && t.v.text >= '0', year = n.x.findIndex((t, i) => UNK && is(t, 4) && is(n.x[i + 1], 2) && is(n.x[i + 2], 2) && n.x[i + 1].sign === '−' && n.x[i + 2].sign === '−');
          if (year >= 0 && !n.year) return part({ ...n, year: true, x: n.x.map((t, i) => (i === year ? { sign: t.sign, v: { k: 'group', x: t.v, a: t.v.a, b: t.v.b } } : t)) }, a);
          const first = at(n.x[0].sign === '−' ? (leads(n.x[0].v) ? 6 : 4) : 3)(n.x[0].v);
          return n.x.slice(1).reduce((l, t, i) => two('bin', t.sign, l, at(4)(t.v), sign(n.x[i].v.b, t.v.a)), n.x[0].sign === '−' ? { t: 'neg', e: first } : first);
        }
        case 'rel': if (!(n.op in REL)) break; return two('rel', n.op, at(3)(n.l), at(3)(n.r), sign(n.l.b, n.r.a));
        case 'logic': return n.x.slice(1).reduce((l, r, i) => {
          const q = n.x[i];
          // (1 < 2 < 3, read as 1 < 2 and 2 < 3)
          if (n.op === 'and' && q.k === 'rel' && r.k === 'rel' && (q.r === r.l || (q.r.a === r.l.a && r.l.b > r.l.a)) && r.op in REL) return two('rel', r.op, l, at(3)(r.r), sign(r.l.b, r.r.a));
          if (!(n.op in BIN)) throw new Error('no drawing of ' + n.op);
          return two('bin', n.op, l, at(2)(r), sign(q.b, r.a));
        }, at(2)(n.x[0]));
        case 'to': {
          const u = window.QalcCore.tree.parse(n.to, true), m = /^\s*(?:to|→)\s*/.exec(text.slice(n.x.b)), i = m ? n.x.b + m[0].length : text.length - n.to.length, x = at(1)(n.x);
          return { t: 'conv', a: x, b: n.to === '' ? { t: 'hole' } : /^[°′″'"]$/.test(n.to) ? { t: 'id', v: n.to, tk: tok(i, i + 1, 'id', n.to) } : u.k === 'other' || u.k === 'refused' ? { t: 'str', v: n.to } : within(u, i), tk: sign(n.x.b, i) };
        }
        case 'where': return { t: 'where', a: at(n.x.k === 'to' ? 0 : 1)(n.x), b: n.by.map(at(1)).reduce((l, r) => two('bin', 'and', l, r)), tk: sign(n.x.b, n.by[0].a) };
        case 'define': {
          const h = /^(.*[^\s:=])\s*=$/.exec(n.head), u = h ? window.QalcCore.tree.parse(h[1]) : null, d = text.indexOf('=') + 1;
          if (!u || u.k === 'other' || u.k === 'refused') break;
          const f = u.k === 'prod' && u.side && u.x.length === 2 && u.x[0].v.k === 'name' && (u.x[1].v.k === 'group' || u.x[1].v.k === 'list') ? { t: 'call', sure: true, name: u.x[0].v.name, args: [].concat(u.x[1].v.x).map(go) } : go(u); // (f(x) = …)
          return two('rel', '=', f, within(n.x, d), d ? tok(d - 1, d, 'op', '=') : undefined);
        }
      }
      throw new Error('no drawing of ' + n.k);
    }
    // a tree read from the part of the text that begins at d
    function within(n, d) { const r = fromTree(s === undefined ? n : moved(n, d), s); tokens.push(...r.tokens); return r.root; }
    function product(n) {
      const x = n.x, one = x[0].v, over = !n.side && x[1].op === '/' && !x[1].typed;
      // (a quotient with ÷ before a space, 3 ÷ 2 x, stands as it is; a remainder there does not)
      const quot = !n.side || (binds(one) === 5 && one.k === 'prod' && last(one).op === '/' && !one.x.some((q) => REMAINS[q.op]) && !leads(one));
      let l = !n.side && !over ? first(one) : at(over ? 0 : quot ? 5 : 7)(one);
      // (O(x⁶), the rest of a series, f(x): drawn as functions, whatever the letter is)
      if (n.side && x.length === 2 && one.k === 'name' && FUNCS_1.has(one.name) && x[1].v.k === 'group' && s !== undefined && one.b === x[1].v.a) {
        const g = go(x[1].v);
        return { t: 'call', sure: true, name: one.name, args: [g.e], nt: l.tk, o: g.o, c: g.c };
      }
      if (n.side && cents(one)) l = { t: 'paren', e: l };
      x.slice(1).forEach((q, i) => {
        const tk = n.side ? undefined : sign(x[i].v.b, q.v.a), op = q.typed === '%' ? '%' : q.op;
        if (n.side) l = { t: 'imul', a: l, b: i + 2 < x.length && cents(q.v) ? { t: 'paren', e: go(q.v) } : at(7)(q.v) };
        else if (op === '/') l = q.typed ? two('bin', '÷', l, at(6)(q.v), tk) : two('frac', '/', l, go(q.v), tk);
        else if (op in BIN) l = two('bin', op, i || op !== '.^' ? l : at(7)(one), at(op === '.^' ? 7 : 6)(q.v), tk);
        else throw new Error('no drawing of ' + op);
      });
      return l;
    }
    function power(n) {
      const e = n.exp, sup = s !== undefined && e.b > e.a && '⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺'.includes(text[e.a]), base = at(7)(n.base);
      if (sup) return { t: 'pow', a: base, b: { t: 'num', v: e.k === 'neg' ? '-' + e.x.text : e.k === 'sum' ? e.x.map((q, i) => (q.sign === '−' ? '-' : i ? '+' : '') + q.v.text).join('') : e.text }, sup: true, tk: tok(e.a, e.b, 'sup', text.slice(e.a, e.b)) };
      let i = e.a - 1;
      while (i > 0 && /\s/.test(text[i])) i--;
      const two2 = text[i] === '*' && text[i - 1] === '*';
      return { t: 'pow', a: base, b: go(e), tk: tok(two2 ? i - 1 : i, i + 1, 'op', '^') };
    }
    function called(n, a) {
      // ([1, 2; 3, 4]^T)
      if (n.name === 'transpose' && n.args[0].k === 'matrix' && (s === undefined || text[n.b - 1] === 'T')) return { t: 'pow', a: go(n.args[0]), b: { t: 'id', v: 'T', tk: tok(n.b - 1, n.b, 'id', 'T') }, tk: sign(n.args[0].b, n.b - 1) };
      const f = n.base === '2' || n.base === '10' ? n.name + n.base : n.name, by = window.QalcCore.write.ordered(n.name, n.args, n.sure), order = by.length < n.args.length ? n.args : by, // (∫ x² dx: its x with its place in the text)
        out = { t: 'call', sure: true, name: f, args: drawnArgs(f, order, go) };
      if (n.base !== undefined && f === n.name) out.args = out.args.concat({ t: 'num', v: n.base });
      if (n.inverse) out.inv = {};
      const w = s === undefined ? '' : (/^(?:[Α-Ωα-ω]|Re|Im)(?=[ (])/u.exec(text.slice(a, a + 3)) || [''])[0];
      if (w.length > 1) out.said = w;
      if (w) out.shown = w.length > 1 ? '\\operatorname{' + w + '}' : { 'Γ': '\\Gamma ' }[w] || texId(w); // (Γ(5), ζ(2), Re(z): as they are typed)
      if (s === undefined) return out;
      const end = n.args.reduce((k, x) => Math.max(k, x.b), a);
      if (/[|‖⌊⌈]/.test(text[a])) { // (|x|, ⌊x⌋: the signs are the brackets)
        const w = n.name === 'norm' && text[a] === '|' ? 2 : 1, shut = /[|‖⌋⌉]/.test(text[n.b - 1]) && n.b - w > a && end < n.b;
        out.o = tok(a, a + w, 'op', text[a]);
        out.c = shut ? tok(n.b - w, n.b, 'op', text[n.b - 1]) : undefined;
        return out;
      }
      let z = a + 1; // (the end of the name)
      if (letter(text[a])) while (z < n.b && (letter(text[z]) || (text[z] >= '0' && text[z] <= '9') || text[z] === '_')) z++;
      const m = !/[\d(]/.test(text[a]), first = n.args.reduce((k, x) => (x.a > a && x.a < k ? x.a : k), n.b);
      if (m) out.nt = tok(a, Math.min(z, Math.max(a + 1, first)), letter(text[a]) ? 'id' : 'op', text.slice(a, z));
      let i = first - 1;
      while (i > a && /\s/.test(text[i])) i--;
      if (n.inverse && m) { // (sin⁻¹, sin^-1, sin^(-1))
        const k = z, w = text.slice(k, k + 2) === '⁻¹';
        if (w) out.inv = tok(k, k + 2, 'sup', '-1');
        else if (text[k] === '^') for (let j = k; j < first && j < k + (text[k + 1] === '(' ? 5 : 3); j++) { const t = tok(j, j + 1, text[j] === '1' ? 'num' : 'op', text[j] === '-' ? '−' : text[j]); if (j === k) out.inv = t; }
      }
      if (n.bare || text[i] !== '(') return out;
      out.o = tok(i, i + 1, 'op', '(');
      out.c = text[n.b - 1] === ')' && n.b - 1 > i && end < n.b ? tok(n.b - 1, n.b, 'op', ')') : missing(')');
      out.args.seps = n.args.slice(1).map((x, k) => sign(n.args[k].b, x.a)).filter(Boolean);
      return out;
    }
    const e = go(root);
    return { root: e, tokens: tokens.sort((x, y) => x.i - y.i) };
  }
  // 30°15′20″ and 5′3″ (tree.ts, minutes)
  const inParts = (n) => n.x.k === 'sum' && n.x.x.length > 1 && n.x.x.slice(1).every((t) => t.sign === '+' && t.v.k === 'post' && (t.v.op === 'arcmin' || t.v.op === 'arcsec' || (t.v.op === '″' && n.x.x[0].v.k === 'post' && n.x.x[0].v.op === '′')) && t.v.x.k === 'num');
  function moved(n, d) {
    if (Array.isArray(n)) return n.map((x) => moved(x, d));
    if (!n || typeof n !== 'object') return n;
    const o = {};
    for (const k of Object.keys(n)) o[k] = (k === 'a' || k === 'b') && typeof n[k] === 'number' ? n[k] + d : moved(n[k], d);
    return o;
  }
  // the arguments of a call as the drawing takes them (sure: in the order of the tree, the variable last; not guessed): ∫ without limits, and x = a below ∑ or at a
  // bar, where another = or "or" would be read as part of it
  function drawnArgs(name, args, go) {
    const none = { t: 'id', v: 'undefined' }, a = args.map(go), eq = name === 'sum' || name === 'product' ? 1 : name === 'diff' ? 3 : -1;
    if (name === 'integrate' && a.length === 2) return [a[0], none, none, a[1]];
    if (a[eq] && binds(args[eq]) < 3) a[eq] = { t: 'paren', e: { t: 'paren', e: a[eq] } }; // (call takes one pair away)
    return a;
  }
  // The TeX of a tree, for the textbook input (opts.unk) and for reading; null when it has no drawing
  function treeTeX(node, opts) {
    setSep(opts && opts.nf);
    UNK = !!(opts && opts.unk);
    K = null;
    const rich = { v: false };
    try { const t = tex(fromTree(node).root, rich); return { tex: t, rich: rich.v }; } catch (e) { return null; } finally { UNK = false; }
  }
  // ((2.2.1, S3) how a text is read for the drawing, the caret and the words: 'tree', the one parser, with what is not typed yet as a box; a form that it does not
  // read, and 'old', by tokenize and parse above. The page has one switch for the calculation and the drawing (Bridge.READ, 0030))
  // (a letter typed draws the field twice, with the caret and without: the text is read once for one event, within which no definition changes)
  let way = () => 'tree', read1 = null;
  function readText(s) {
    if (read1 && read1.s === s && read1.unk === UNK) return read1.r;
    const r = readNow(s);
    if (!read1) Promise.resolve().then(() => { read1 = null; }); // await-ok: only forgets
    read1 = { s, r, unk: UNK };
    return r;
  }
  function readNow(s) {
    if (way() === 'tree') {
      const n = window.QalcCore.tree.parse(s, true);
      if (n.k !== 'other' && n.k !== 'refused') return fromTree(n, s);
    }
    let depth = 0;
    for (const c of s) { if (c === '(') depth++; else if (c === ')') depth = Math.max(0, depth - 1); }
    const tokens = tokenize(s + ')'.repeat(Math.min(depth, 20))); // (missing ")" at the end: the expression is still being typed)
    return tokens.length ? { tokens, root: parse(tokens) } : null;
  }

  function toTeX(text, opts) {
    if (!text || !text.trim() || text.length > 2000) return null;
    setSep(opts && opts.nf);
    UNK = !!(opts && opts.unk);
    try {
      let s = text, lead = '';
      // a result begins with "= " or "≈ "
      const m0 = /^\s*([=≈])\s*/.exec(s);
      if (m0) { lead = m0[1] === '=' ? '= ' : '\\approx '; s = s.slice(m0[0].length); }
      const rd = readText(s);
      if (!rd) return null;
      const { tokens, root } = rd, rich = { v: false };
      // ((1.20.0) the natural display: opts.sel, the selection of the field [start, end] in the text: the caret, or a □ selected,
      // and the box they are in)
      K = null;
      const sel = opts && opts.sel;
      if (sel && !lead) {
        const [a, b] = sel;
        K = { box: null, hole: null };
        if (b === a + 1 && text[a] === '□') K.hole = tokens.find((t) => t.i === a && t.k === 'op' && t.v === '□') || null;
        let best = null;
        for (const bx of boxesOf(root)) if (bx.r[0] <= a && b <= bx.r[1] && (!best || bx.r[1] - bx.r[0] < best.r[1] - best.r[0])) best = bx;
        K.box = best && best.node;
        if (a === b) {
          // (the first place where the drawing shows the caret once)
          for (const [t, side, v] of caretPlaces(tokens, a)) {
            t[side] = v === undefined ? true : v;
            const r = { v: false }, out = tex(root, r);
            delete t[side];
            if ((out.match(/q-caret/g) || []).length === 1) { K = null; UNK = false; return { tex: lead + out, rich: r.v }; }
          }
        }
      }
      const out = tex(root, rich);
      K = null;
      UNK = false;
      return { tex: lead + out, rich: rich.v };
    } catch (e) {
      K = null;
      UNK = false;
      return null;
    }
  }

  // ---------------------------------------------------------------- the words for a screen reader (2.1.0, feature/math-display)
  // ((the owner's choice of 12-13) QCalc's own words for a formula, in its 10 languages, instead of KaTeX's MathML, which a screen
  // reader read as "1 2" for ½ and "2" for √2. The text is read as for the drawing (tokenize, parse: the same formula), and said with
  // W, the words of the page's language made by app.js (mathWords). Brackets are said where the drawing shows them. The words, or null
  // when the text cannot be read.
  function speak(text, W) {
    if (!text || !text.trim() || text.length > 2000 || !W) return null;
    try {
      let s = text, lead = '';
      const m0 = /^\s*([=≈])\s*/.exec(s);
      if (m0) { lead = m0[1]; s = s.slice(m0[0].length); }
      const rd = readText(s);
      if (!rd) return null;
      K = null;
      const out = say(rd.root, W);
      return (lead ? W.lead(lead, out) : out).replace(/\s+/g, ' ').trim();
    } catch (e) {
      return null;
    }
  }
  // (a part said within brackets where the drawing has none, so that it is heard where it ends: the sum under a root, the numerator of a
  // fraction, the argument of a function: "the square root of open bracket x plus 1 close bracket")
  // (−t alone is heard where it ends: "e to the power of minus t")
  const compound = (x) => !!x && (['bin', 'rel', 'conv', 'where'].indexOf(x.t) >= 0 || ((x.t === 'neg' || x.t === 'pos') && compound(strip(x.e))));
  function say(n, W) {
    const S = (x) => say(x, W);
    // (the base of a power or of !, %, °: in brackets when the drawing puts it in brackets, and a function (cos(x)³ is not cos(x³)))
    const grp = (x) => (shut.base(x) || (x.t === 'call' && !RADICAL[x.name]) ? W.paren(S(x)) : S(x));
    const G = (x) => (compound(strip(x)) ? W.paren(S(strip(x))) : S(strip(x)));
    switch (n.t) {
      case 'num': {
        const m = isBased(n.v) ? null : /^(.*)[Ee]([−+-]?\d+)$/.exec(n.v);
        return m ? W.sci(W.num(m[1]), W.num(m[2].replace('+', ''))) : isBased(n.v) ? n.v : W.num(n.v);
      }
      case 'id': return W.id(n.v);
      case 'str': case 'date': return n.v;
      case 'list': return (n.open ? (s) => s : W.paren)(n.args.map(S).join(', '));
      case 'inf': return W.inf;
      case 'hole': return W.hole;
      case 'paren': return W.paren(S(n.e));
      case 'neg': return W.neg(S(n.e));
      case 'pos': return W.pos(S(n.e));
      // (in brackets where the drawing has them: 7 ÷ (2π); 5%3 is a remainder, as rem: it was said "5 percent 3")
      case 'bin': {
        const w = (place, x) => (shut[place](x, n.op) ? W.paren(S(x)) : S(x)), a = w('left', n.a), b = w('right', n.b);
        return n.op === '%' || n.op === 'rem' ? a + ' ' + W.id('rem') + ' ' + b : W.bin(n.op, a, b);
      }
      case 'imul': return (shut.factor(n.a) ? W.paren(S(n.a)) : S(n.a.t === 'paren' && n.a.e.t === 'frac' ? n.a.e : n.a)) + ' ' + S(n.b);
      // (a function in a fraction too: "open bracket sine of x close bracket over x" is not the sine of x over x)
      case 'frac': { const P = (x) => (strip(x).t === 'call' && !RADICAL[strip(x).name] && !/^(integrate|integral|sum|product|limit|diff|derivative)$/.test(strip(x).name) ? W.paren(S(strip(x))) : G(x)); return W.frac(P(n.a), P(n.b)); }
      case 'pow': return W.pow(grp(n.a), G(n.b), strip(n.b).t === 'num' ? strip(n.b).v : null);
      case 'post': return W.post(n.op, grp(n.a));
      case 'rel': return W.rel(n.op, S(n.a), S(n.b));
      case 'conv': return W.conv(S(n.a), S(n.b));
      case 'where': return W.where(S(n.a), S(n.b));
      case 'mat': {
        // (as drawn: [[1, 2], [3, 4]] is one matrix of two rows)
        const r0 = n.rows[0];
        const rows = n.rows.length === 1 && r0.every((m) => m.t === 'mat' && m.rows.length === 1 && m.rows[0].length === r0[0].rows[0].length) ? r0.map((m) => m.rows[0]) : n.rows;
        return W.mat(rows.map((r) => r.map(S)));
      }
      case 'call': return sayCall(n, W, S);
    }
    throw new Error('node');
  }
  function sayCall(n, W, S) {
    const a = n.args, name = n.name;
    const vs = n.sure ? null : varSecond(name, a);
    const A = (i) => (a[i] ? S(strip(a[i])) : W.hole);
    // (the argument a function acts on: within brackets when it is a sum or more, as explained at compound)
    const F = (i) => (a[i] ? (compound(strip(a[i])) ? W.paren(S(strip(a[i]))) : S(strip(a[i]))) : W.hole);
    const has = (i) => a[i] && a[i].t !== 'hole';
    switch (name) {
      case 'sqrt': return W.root(F(0), 2);
      case 'cbrt': return W.root(F(0), 3);
      case 'root4': return W.root(F(0), 4);
      case 'root': return W.root(F(0), F(1));
      case 'abs': return W.abs(F(0));
      case 'exp': return W.exp(F(0));
      case 'floor': return W.floor(F(0));
      case 'ceil': return W.ceil(F(0));
      case 'factorial': return W.post('!', shut.base(strip(a[0]) || { t: 'hole' }) ? W.paren(A(0)) : A(0));
      case 'log10': return W.logb(F(0), W.num('10'));
      case 'log2': return W.logb(F(0), W.num('2'));
      case 'log': return a.length > 1 ? W.logb(F(0), F(1)) : W.fn('log', [F(0)]);
      case 'integrate': case 'integral': {
        const lo = vs ? vs.lo : 1, hi = vs ? vs.hi : 2, v = vs ? vs.v : 3;
        const undef = (i) => a[i] && a[i].t === 'id' && a[i].v === 'undefined';
        const f = F(0), dv = has(v) ? A(v) : W.id('x');
        return lo >= 0 && !undef(lo) && (has(lo) || has(hi) || a.length > hi) ? W.intDef(f, dv, A(lo), A(hi)) : W.int(f, dv);
      }
      case 'diff': case 'derivative':
        return W.diff(F(0), has(1) ? A(1) : W.id('x'), has(2) ? A(2) : null, has(3) ? A(3) : null);
      case 'limit': {
        const dir = !vs && has(3) ? ({ '1': 1, '-1': -1, '−1': -1 }[S(strip(a[3])).replace(/\s/g, '')] || 0) : 0;
        return W.lim(F(0), vs ? A(vs.v) : has(2) ? A(2) : W.id('x'), A(vs ? vs.at : 1), dir);
      }
      case 'sum': case 'product':
        return W.sum(name, F(0), vs ? A(vs.v) : has(3) ? A(3) : W.id('x'), A(vs ? vs.lo : 1), A(vs ? vs.hi : 2));
      case 'dsolve': {
        // (as drawn: diff(y, x) is y′; the second argument is the value of y at x = 0)
        const eq = (x) => {
          if (!x) return W.hole;
          const k = primes(x);
          if (k) { let t = W.id(x.args[0].v); for (let j = 0; j < k; j++) t = W.post('′', t); return t; }
          if (x.t === 'rel') return W.rel(x.op, eq(x.a), eq(x.b));
          if (x.t === 'bin') return W.bin(x.op, eq(x.a), eq(x.b));
          return S(x);
        };
        return W.dsolve(eq(strip(a[0])), has(1) ? A(1) : null, has(2) ? A(2) : null);
      }
    }
    return W.fn(n.said || (n.inv ? 'arc' + name : name), a.length === 1 ? [F(0)] : a.map((x) => S(strip(x))));
  }

  // Renders text into el with KaTeX; false (and nothing changed) when it cannot be read or KaTeX is missing.
  function render(el, text, opts) {
    const r = toTeX(text, opts);
    if (!r || !window.katex || (opts && opts.richOnly && !r.rich)) return false;
    try {
      window.katex.render('\\displaystyle ' + r.tex, el, { throwOnError: false, strict: 'ignore', output: opts && opts.mathml ? 'htmlAndMathml' : 'html', trust: (c) => c.command === '\\htmlClass' || c.command === '\\htmlData' });
      // ((2.1.0, feature/math-display) the TeX drawn, kept on the drawing: KaTeX's MathML, which held it, is no longer made for the answers
      // (tests/refcheck/app-shown.js reads it))
      const k = el.querySelector('.katex');
      if (k) k.setAttribute('data-tex', '\\displaystyle ' + r.tex);
      return true;
    } catch (e) {
      return false;
    }
  }

  window.QMath = { toTeX, treeTeX, render, stops, backspace, speak, useNames: (f) => { ownName = f; read1 = null; }, useWay: (f) => { way = f; read1 = null; } };
})();
