// QCalc: the LaTeX of MathLive's math-field (the textbook input, 2.1.0 PoC-1, spike/mathlive) turned into an expression as the engine
// reads it (libqalculate's syntax), with parentheses wherever the layout groups (a fraction, a power, a root): what the layout shows is
// what is worked out. Not every LaTeX: the commands MathLive writes, and those of QMath.toTeX (mathview.js), which the textbook input is
// given for an expression typed before.
//   QalcLatex.toExpr(latex) -> { expr, unsure: [what was guessed] }   or throws an Error (a layout that has no expression)
(function () {
  'use strict';
  // the functions of LaTeX: those of the engine by their own names (core/src/functions.ts, the one list), and LaTeX's other names
  const { BARE_NAMES, isPowered } = window.QalcCore.functions;
  const FUNCS = Object.assign(Object.fromEntries(BARE_NAMES.map((n) => [n, n])), {
    lg: 'log10', lb: 'log2', max: 'max', min: 'min', gcd: 'gcd', det: 'det', arg: 'arg', deg: 'deg',
    dim: 'dim', ker: 'ker', Pr: 'Pr', sgn: 'sgn', Re: 're', Im: 'im', operatorname: null
  });
  const CONST = { pi: 'π', infty: '∞', infin: '∞', exponentialE: 'e', imaginaryI: 'i', imaginaryJ: 'i', degree: '°', circ: '°', ell: 'ℓ',
    alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', varepsilon: 'ε', zeta: 'ζ', eta: 'η', theta: 'θ', vartheta: 'θ', iota: 'ι',
    kappa: 'κ', lambda: 'λ', mu: 'μ', nu: 'ν', xi: 'ξ', rho: 'ρ', sigma: 'σ', tau: 'τ', upsilon: 'υ', phi: 'φ', varphi: 'φ', chi: 'χ',
    psi: 'ψ', omega: 'ω', Gamma: 'Γ', Delta: 'Δ', Theta: 'Θ', Lambda: 'Λ', Xi: 'Ξ', Pi: 'Π', Sigma: 'Σ', Phi: 'Φ', Psi: 'Ψ', Omega: 'Ω' };
  const OPS = { times: '*', cdot: '*', ast: '*', div: '/', pm: '±', mp: '∓', le: '<=', leq: '<=', ge: '>=', geq: '>=', ne: '!=', neq: '!=',
    lt: '<', gt: '>', approx: '≈', to: ' to ', rightarrow: ' to ', longrightarrow: ' to ', mapsto: ' to ', land: ' and ', wedge: ' and ',
    lor: ' or ', vee: ' or ', lnot: ' not ', neg: ' not ', equiv: '==', colon: ':', bmod: ' mod ', mod: ' mod ' };
  const SPACE = new Set([',', ';', ':', '!', ' ', 'quad', 'qquad', 'enspace', 'thinspace', 'medspace', 'thickspace', 'negthinspace', 'nobreakspace']);

  // ---- tokens: { t: 'cs' (\name), 'ch' (one character), 'num' (digits and a point) }
  function tokenize(s) {
    const out = [];
    let i = 0;
    while (i < s.length) {
      const c = s[i];
      if (c === '\\') {
        const m = /^\\([A-Za-z]+|.)/.exec(s.slice(i));
        if (!m) throw new Error('a lone \\');
        out.push({ t: 'cs', v: m[1] });
        i += m[0].length;
        if (/^[A-Za-z]/.test(m[1])) while (s[i] === ' ') i++;
        continue;
      }
      if (/\s/.test(c)) { i++; continue; }
      const n = /^(\d+(?:\.\d+)?|\.\d+)/.exec(s.slice(i));
      if (n) {
        // (MathLive writes a decimal comma as {,}: 1{,}5)
        let v = n[1], j = i + n[0].length;
        const dc = /^\{,\}(\d+)/.exec(s.slice(j));
        if (dc && !v.includes('.')) { v += '.' + dc[1]; j += dc[0].length; }
        out.push({ t: 'num', v });
        i = j;
        continue;
      }
      const cp = s.codePointAt(i), ch = String.fromCodePoint(cp);
      out.push({ t: 'ch', v: ch });
      i += ch.length;
    }
    return out;
  }

  // ((2.1.0, feature/mathlive) an unknown: \mathit{t} (QMath.toTeX's opts.unk draws \t so) is one letter token marked unk, read back
  // as \t (an unknown; t alone is the tonne). The variable of ∫ ∑ ∏ lim d/dx, a letter other than x y z n (libqalculate's unknowns),
  // is made an unknown too, in its expression as well (Σ_{k=1}^{10} k, ∫ t² dt: k the Boltzmann constant, t the tonne, i the imaginary
  // unit for the engine)
  function unknowns(T) {
    for (let i = 0; i < T.length; i++) {
      const t = T[i], a = T[i + 1], x = T[i + 2], b = T[i + 3];
      if (!(t.t === 'cs' && t.v === 'mathit' && a && a.t === 'ch' && a.v === '{' && x && b && b.t === 'ch' && b.v === '}')) continue;
      const l = x.t === 'ch' && /^\p{L}$/u.test(x.v) ? x.v : x.t === 'cs' && CONST[x.v] && /^\p{L}$/u.test(CONST[x.v]) && !/^(pi|exponentialE|imaginaryI|imaginaryJ|ell)$/.test(x.v) ? CONST[x.v] : null;
      if (l) T.splice(i, 4, { t: 'ch', v: l, unk: true });
    }
    return T;
  }
  // ---- the brackets (2.2.1, refactor/brackets-221). What is read gets brackets wherever the layout groups (paren); every place that takes some away
  // asks here, and nowhere else: a bracket dropped where it held something is another value without a word (MV-F, x^(2)3, (f)(2)).
  const paren = (e) => '(' + e + ')';
  const LETTER = /\p{L}/u, DIGIT = /\p{N}/u, joins = (c) => LETTER.test(c) || DIGIT.test(c) || c === '_'; // (what runs on into a name or a number beside it)
  const chars = (e) => Array.from(e[0] === '\\' ? e.slice(1) : e); // (\t, an unknown: its letters)
  // are the characters cs (a \ before them: esc) one thing: one number, or one letter?
  const single = (cs, esc) => (cs.length === 1 && LETTER.test(cs[0])) || (!esc && cs.length > 0 && cs.every((c) => c === '.' || DIGIT.test(c)));
  // may the brackets around a single thing go, with the characters before and after them? Not after a name, a number, ")" or "]" (a function, a
  // product), nor after a root (√(2)^2 is not √2^2, √(2²)); nor before what would run on into it (x^(2)3 is x²·3, not x^23; (f)(2) is not f(2))
  const mayDrop = (before, after) => !(joins(before) || (before !== '' && ')]√∛∜'.includes(before))) && !(joins(after) || after === '.' || after === '(');
  // and across a space (l: what is before it, r: after it; none: ''): the engine joins digits, and takes e into a number of base 16 (2 2^x is 22^x, 0x1F e
  // 0x1Fe), so a bracket after a name or a number stays, and that of a number before another number
  const apart = (l, cs, r) => !joins(l) && !((DIGIT.test(r) || r === '.') && !LETTER.test(cs[0]));
  // is e one word, \foo or 12.5 or abc: what a power after it takes whole?
  const oneWord = (e) => chars(e).length > 0 && chars(e).every((c) => LETTER.test(c) || (e[0] !== '\\' && (c === '.' || DIGIT.test(c))));
  // e without the one pair of brackets around all of it (as paren made it)
  const inside = (e) => (e.startsWith('(') && e.endsWith(')') ? e.slice(1, -1) : e);
  // the letters and digits of e alone, to compare it (an exponent −1) or to make a name of it (x_{1})
  const plain = (e) => e.replace(/[()\s]/g, '');
  // the character after the spaces at one side of t[i] (d: −1 or 1), '' when there is no space
  const beyond = (t, i, d) => { let k = i + d; while (t[k] === ' ') k += d; return k === i + d ? '' : t[k] || ''; };
  // the expression read (toExpr) as the field shows it: × for *, √( for sqrt( (as the key √ types it), and no brackets around a single thing where
  // they hold nothing more (((1)/(4)) is (1/4), x^(2) is x^2)
  function tidy(e) {
    let t = Array.from(String(e).replace(/\*/g, '×').replace(/(^|[^\p{L}\p{N}_\\])sqrt\(/gu, '$1√(')), changed = true;
    while (changed) {
      changed = false;
      const out = [];
      for (let i = 0; i < t.length;) {
        let j = i + 1;
        if (t[i] === '(') while (j < t.length && t[j] !== '(' && t[j] !== ')') j++;
        const esc = t[i + 1] === '\\', cs = t[i] === '(' && t[j] === ')' ? t.slice(i + (esc ? 2 : 1), j) : [];
        // (what is before it as written out: a bracket dropped just before leaves its digit there, x^(2) (3))
        const drop = single(cs, esc) && mayDrop(out[out.length - 1] || '', t[j + 1] || '') && apart(beyond(out, out.length, -1), cs, beyond(t, j, 1));
        if (drop) { for (let k = i + 1; k < j; k++) out.push(t[k]); i = j + 1; changed = true; } else out.push(t[i++]);
      }
      t = out;
    }
    return t.join('');
  }

  const VAR_IS = /^\s*(\\?[\p{L}_][\p{L}\p{N}_]*)\s*=\s*([\s\S]+)$/u; // (k = 1 under a ∑, x = a at a bar)
  const letter = (t) => t && t.t === 'ch' && (/^[A-Za-z]$/.test(t.v) || (t.unk && /^\p{L}$/u.test(t.v)));
  const nameOf = (t) => (t.unk ? '\\' + t.v : t.v);
  // the variable v of a big operator and its expression e: as the engine reads them (\k for k, and k in e as \k)
  function asVar(v, e) {
    const l = v.replace(/^\\/, '');
    if (!/^\p{L}$/u.test(l) || /^[xyzn]$/.test(l)) return { v, e };
    // ((2.2.1, refactor/calculus-sweep-221) where l is the variable is read by QalcCore.vars: also in 2k, k², πk)
    return { v: '\\' + l, e: window.QalcCore.vars.put(e, l, '\\' + l) };
  }
  function convert(latex) {
    const T = unknowns(tokenize(latex));
    const unsure = [];
    let p = 0;
    const peek = (k = 0) => T[p + k];
    const isCh = (tok, v) => tok && tok.t === 'ch' && tok.v === v;
    const isCs = (tok, v) => tok && tok.t === 'cs' && tok.v === v;
    const fail = (why) => { throw new Error(why); };
    // a braced group {…} or one token, as an expression
    function arg() {
      const tok = peek();
      if (!tok) fail('something is missing at the end');
      if (isCh(tok, '{')) { p++; const e = seq((t) => isCh(t, '}')); if (!isCh(peek(), '}')) fail('a { is not closed'); p++; return e; }
      // ((2.1.0, feature/mathlive) without braces TeX takes one character: \frac14 is 1/4 and \sqrt23 is √2·3, as MathLive writes them;
      // the number 14 was taken whole, and \frac14+\sqrt2 became 14/(+…))
      if (tok.t === 'num' && tok.v.length > 1) T.splice(p, 1, { t: 'num', v: tok.v[0] }, { t: 'num', v: tok.v.slice(1) });
      // (the one token alone, without the scripts after it: \int_0^3 is from 0 to 3, \frac14^2 is (1/4)², as in TeX; a digit or a letter
      // took the ^3 as its power, and ∫ had one limit)
      const t = peek();
      if (t.t === 'num') { p++; return t.v; }
      if (t.t === 'ch' && (/^[A-Za-z]$/.test(t.v) || t.unk)) { p++; return nameOf(t); }
      if (t.t === 'cs' && Object.prototype.hasOwnProperty.call(CONST, t.v)) { p++; return CONST[t.v]; }
      return seq(null, 1);
    }
    // the raw text of a braced group (for \text, \mathrm, \operatorname)
    function rawGroup() {
      if (!isCh(peek(), '{')) { const t = T[p++]; return t ? (t.t === 'cs' ? (CONST[t.v] || t.v) : t.v) : ''; }
      p++;
      let s = '', d = 0;
      while (p < T.length) {
        const t = T[p++];
        if (isCh(t, '{')) d++;
        else if (isCh(t, '}')) { if (d === 0) return s; d--; }
        s += t.t === 'cs' ? (t.v === '_' ? '_' : t.v === ' ' ? ' ' : CONST[t.v] || '') : t.v;
      }
      fail('a { is not closed');
    }
    const optArg = () => {
      if (!isCh(peek(), '[')) return null;
      p++;
      const e = seq((t) => isCh(t, ']'));
      if (!isCh(peek(), ']')) fail('a [ is not closed');
      p++;
      return e;
    };
    // sub- and superscripts after something: { sub, sup } (sources of text)
    function scripts() {
      let sub = null, sup = null;
      for (;;) {
        if (isCh(peek(), '_') && sub === null) { p++; sub = arg(); continue; }
        if (isCh(peek(), '^') && sup === null) { p++; sup = arg(); continue; }
        if (isCs(peek(), 'limits') || isCs(peek(), 'nolimits')) { p++; continue; }
        return { sub, sup };
      }
    }
    // the operand of a function written without parentheses (\sin 2x): the next factors up to an operator
    function bareOperand() {
      const e = seq(null, 0, true);
      if (!e.trim()) fail('a function without its argument');
      unsure.push('function argument without parentheses');
      return paren(e.trim());
    }
    function powerOf(base) {
      const { sub, sup } = scripts();
      let s = base;
      if (sub !== null) s = s + '_' + plain(sub);
      if (sup !== null) s = sup.trim() === '°' ? s + '°' : sup.trim() === "'" ? s + "'" : s + '^' + paren(sup);
      return s;
    }
    // a function call: name, then (…) or a bare operand; \log_b, f^{-1} etc.
    // a bracket (…) or \left(…\right) without the scripts after it: the scripts of f(x)^2 belong to f(x)
    function group() {
      if (isCh(peek(), '(')) {
        p++;
        const e = seq((t) => isCh(t, ')') || isCs(t, 'right'));
        if (isCs(peek(), 'right')) p += 2; else if (isCh(peek(), ')')) p++; else fail('a ( is not closed');
        return paren(e);
      }
      p++;
      const o = T[p++];
      if (!(o && o.v === '(')) fail('\\left' + (o ? o.v : ''));
      const e = seq((t) => isCs(t, 'right'));
      if (!isCs(peek(), 'right')) fail('a \\left is not closed');
      p += 2;
      return paren(e);
    }
    function func(name) {
      let { sub, sup } = scripts();
      let a, more = null; // (more: a second power, after the brackets: sin²(x)³ is (sin²(x))³, sin⁻¹(x)² is arcsin(x)² (MV-E))
      const own = sup !== null;
      if ((isCs(peek(), 'left') && isCh(peek(1), '(')) || isCh(peek(), '(')) {
        a = group();
        const after = scripts();
        if (sup === null) sup = after.sup; else more = after.sup;
        if (after.sub !== null) fail('a subscript after ' + name + '(…)');
      } else a = bareOperand();
      if (name === 'log' && sub !== null) {
        a = paren(inside(a) + ', ' + sub);
        sub = null;
      }
      let s = name + (a.startsWith('(') ? a : paren(a));
      if (sub !== null) fail('a subscript on ' + name);
      if (sup !== null) {
        const v = plain(sup);
        // ((2.2.1, RC-5) the inverse only with −1 on the name: \sin(x)^{-1} is 1/sin(x))
        if (own && v === '-1' && isPowered(name)) s = 'arc' + name + (a.startsWith('(') ? a : paren(a));
        else s = paren(s) + '^' + paren(sup);
      }
      return more === null ? s : paren(s) + '^' + paren(more);
    }
    // the body of a big operator (∑, ∏, lim, d/dx): the next term, up to + − at this level
    function body() {
      const e = seq(null, 0, true, true);
      if (!e.trim()) fail('a big operator without its expression');
      return e;
    }
    function atom() {
      const tok = T[p++];
      if (!tok) fail('something is missing at the end');
      if (tok.t === 'num') return powerOf(tok.v);
      if (tok.t === 'ch') {
        const c = tok.v;
        // (MV-D: {^{\circ}}, the degree sign that takes a power, as mathview.js draws it)
        if (c === '{' && isCh(peek(), '^') && isCh(peek(1), '{') && isCs(peek(2), 'circ') && isCh(peek(3), '}') && isCh(peek(4), '}')) { p += 5; return powerOf('°'); }
        if (c === '{') { const e = seq((t) => isCh(t, '}')); if (!isCh(peek(), '}')) fail('a { is not closed'); p++; return powerOf(paren(e)); }
        if (c === '(' || c === '[') {
          const close = c === '(' ? ')' : ']';
          const e = seq((t) => isCh(t, close) || isCs(t, 'right'));
          if (isCs(peek(), 'right')) { p++; p++; } else if (isCh(peek(), close)) p++; else fail('a ' + c + ' is not closed');
          return powerOf(c === '(' ? paren(e) : '[' + e + ']');
        }
        if (c === '|') {
          const e = seq((t) => isCh(t, '|'));
          if (!isCh(peek(), '|')) fail('a | is not closed');
          p++;
          return powerOf('abs' + paren(e));
        }
        if (/^[A-Za-z]$/.test(c) || tok.unk) {
          // f(x), g(x): a single letter followed by ( is a function of the user or the product with a bracket; kept as written
          return powerOf(nameOf(tok));
        }
        // ((2.2.1, MV-D of handoff/reviews/qcalc-impl2-221c-impl4.md) a power on them, as they are typed: 5%^2, 30°^2)
        if (c === '%' || c === '!' || c === "'" || c === '°') return powerOf(c);
        if (c === '×' || c === '·') return '*';
        if (c === '÷') return '/';
        if (c === '−') return '-';
        if (c === '+' || c === '-' || c === '*' || c === '/' || c === '=' || c === '<' || c === '>' || c === ',' || c === ';' || c === '&') return c;
        if (c === '^' || c === '_') fail('a script without a base');
        return powerOf(c);
      }
      // control sequences
      const v = tok.v;
      if (SPACE.has(v)) return ' ';
      if (v === '{' || v === '}') return v === '{' ? '{' : '}';
      if (v === '%') return powerOf('%');
      if (v === '_') return '_';
      if (v === '\\') return ';';
      if (v === 'left') {
        const from = p - 1;
        const o = T[p++];
        const ov = o.t === 'cs' ? o.v : o.v;
        const map = { '(': ['(', ')'], '[': ['[', ']'], lbrack: ['[', ']'], '|': ['abs(', ')'], vert: ['abs(', ')'], lvert: ['abs(', ')'], lfloor: ['floor(', ')'], lceil: ['ceil(', ')'], '{': ['(', ')'], lbrace: ['(', ')'], '.': ['(', ')'], langle: ['(', ')'] };
        const m = map[ov];
        if (!m) fail('\\left' + ov);
        const e = seq((t) => isCs(t, 'right'));
        if (!isCs(peek(), 'right')) fail('a \\left is not closed');
        p += 2;
        if (ov === '.') return valueAt(e, from);
        return powerOf(m[0] + e + m[1]);
      }
      if (v === 'right') fail('a \\right without \\left');
      if (v === 'lvert' || v === 'vert' || v === 'rvert' || v === '|') { const e = seq((t) => t && t.t === 'cs' && /^(rvert|vert|\|)$/.test(t.v)); p++; return powerOf('abs' + paren(e)); }
      if (v === 'lfloor') { const e = seq((t) => isCs(t, 'rfloor')); p++; return powerOf('floor' + paren(e)); }
      if (v === 'lceil') { const e = seq((t) => isCs(t, 'rceil')); p++; return powerOf('ceil' + paren(e)); }
      if (v === 'frac' || v === 'dfrac' || v === 'tfrac' || v === 'cfrac') {
        // d/dx f (a derivative): \frac{\mathrm{d}}{\mathrm{d}x} or \frac{d^{n}}{dx^{n}}
        const save = p;
        const a = rawFrac();
        if (a) return a;
        p = save;
        const num = arg(), den = arg();
        return powerOf(paren(paren(num) + '/' + paren(den)));
      }
      if (v === 'sqrt') { const n = optArg(); const a = arg(); return powerOf(n === null ? 'sqrt' + paren(a) : 'root(' + a + ', ' + n + ')'); }
      if (v === 'int' || v === 'intop') return integral();
      if (v === 'sum' || v === 'prod') {
        const { sub, sup } = scripts();
        if (sub === null || sup === null) fail('a sum without its limits');
        const m = VAR_IS.exec(sub);
        if (!m) fail('the index of a sum');
        const k = asVar(m[1], body());
        return (v === 'sum' ? 'sum(' : 'product(') + k.e + ', ' + m[2] + ', ' + sup + ', ' + k.v + ')';
      }
      if (v === 'lim') {
        const { sub } = scripts();
        if (sub === null) fail('a limit without its variable');
        const m = /^\s*(\\?[\p{L}_][\p{L}\p{N}_]*)\s* to \s*([\s\S]+?)\s*$/u.exec(sub);
        if (!m) fail('the variable of a limit');
        let a = m[2], dir = '';
        const d = /^([\s\S]+)\^\((\+|-)\)$/.exec(a);
        if (d) { a = d[1]; dir = d[2] === '+' ? '1' : '-1'; }
        const k = asVar(m[1], body());
        return 'limit(' + k.e + ', ' + a + ', ' + k.v + (dir ? ', ' + dir : '') + ')';
      }
      if (v === 'begin') {
        const env = rawGroup();
        if (!/^(bmatrix|pmatrix|matrix|Bmatrix|vmatrix|array|smallmatrix)$/.test(env)) fail('\\begin{' + env + '}');
        if (env === 'array' && isCh(peek(), '{')) rawGroup();
        const rows = [];
        let row = [];
        for (;;) {
          const e = seq((t) => isCh(t, '&') || isCs(t, '\\') || isCs(t, 'end'));
          const t = T[p++];
          if (!t) fail('a matrix is not closed');
          row.push(e.trim());
          if (isCs(t, 'end')) { rawGroup(); break; }
          if (isCs(t, '\\')) { rows.push(row); row = []; }
        }
        if (row.length && !(row.length === 1 && row[0] === '')) rows.push(row);
        const m = '[' + rows.map((r) => r.join(', ')).join('; ') + ']';
        return powerOf(env === 'vmatrix' ? 'det(' + m + ')' : m);
      }
      // ((2.1.0, feature/mathlive) what is typed right after an unknown \mathit{t}: MathLive writes it \mathnormal{s}, \mathnormal{2}
      // (the style set back); an expression like any other)
      if (v === 'mathbin') { const s = arg().trim(); return s === '%' ? ' % ' : s; } // (5 % 3, the remainder)
      if (v === 'mathnormal' || v === 'mathup') { const e = arg().trim(); return powerOf(oneWord(e) ? e : paren(e)); }
      if (v === 'text' || v === 'mathrm' || v === 'mathit' || v === 'textrm' || v === 'mathbf' || v === 'mathsf' || v === 'operatorname' || v === 'textit' || v === 'mbox') {
        const s = rawGroup().trim();
        if (v === 'mathrm' && s === 'rem') return ' rem '; // ((2.2.1, MV-B) between two operands, also before a bracket; the function is \operatorname{rem})
        if (v === 'operatorname' || (s.length > 1 && /^[A-Za-z]+$/.test(s) && (isCh(peek(), '(') || isCs(peek(), 'left')))) {
          if (s === 'd') return 'd';
          return func(s);
        }
        if (s === 'd') return 'd';
        if (v === 'mathit' && /^\p{L}[\p{L}\p{N}_]*$/u.test(s)) return powerOf('\\' + s); // (an unknown of more letters, \foo: see unknowns)
        return powerOf(s);
      }
      if (Object.prototype.hasOwnProperty.call(FUNCS, v)) return func(FUNCS[v] || v);
      if (Object.prototype.hasOwnProperty.call(CONST, v)) return powerOf(CONST[v]);
      if (Object.prototype.hasOwnProperty.call(OPS, v)) return OPS[v];
      if (v === 'mathrm' || v === 'displaystyle' || v === 'textstyle' || v === 'mathstrut') return '';
      if (v === 'placeholder') fail('a box is still empty');
      fail('\\' + v);
    }
    // ((2.2.1, MV-4) \left. f \right|_{x=a}, the value at a, as mathview.js draws it: diff(f, x, n, a) for a derivative, else f where x = a.
    // It was read (f)_x=a, an equation. "where" acts on all that is before it: with a factor or a term beside the bar there is no
    // expression for it)
    let lastDiff = null;
    function valueAt(e, from) {
      if (!isCh(peek(), '_')) return powerOf(paren(e));
      const { sub, sup } = scripts();
      const m = sup === null && VAR_IS.exec(sub || '');
      if (!m) fail('a value at a point without x = a');
      const d = lastDiff;
      if (d && d.s === e.trim() && d.v.replace('\\', '') === m[1].replace('\\', '')) return powerOf(d.at + m[2] + ')');
      if (from > 0 || p < T.length) fail('a value at a point beside something else');
      return e + ' where ' + m[1] + ' = ' + m[2];
    }
    // \frac{d}{dx} f, \frac{\mathrm{d}^{2}}{\mathrm{d}x^{2}} f: diff(f, x, n); null when it is not a derivative
    function rawFrac() {
      const grab = () => { if (!isCh(peek(), '{')) return null; const a = p; rawGroup(); return T.slice(a + 1, p - 1); };
      const num = grab(), den = grab();
      if (!num || !den) return null;
      const isD = (t) => (t.t === 'ch' && t.v === 'd');
      const strip = (ts) => {
        const out = [];
        for (let i = 0; i < ts.length; i++) {
          const t = ts[i];
          if ((isCs(t, 'mathrm') || isCs(t, 'operatorname')) && isCh(ts[i + 1], '{') && isD(ts[i + 2] || {}) && isCh(ts[i + 3], '}')) { out.push({ t: 'ch', v: 'd' }); i += 3; continue; }
          if (t.t === 'cs' && SPACE.has(t.v)) continue;
          out.push(t);
        }
        return out;
      };
      const n = strip(num), d = strip(den);
      if (!n.length || !isD(n[0]) || d.length < 2 || !isD(d[0])) return null;
      let order = '1';
      if (n.length > 1) { if (!isCh(n[1], '^')) return null; order = n.slice(2).map((t) => t.v).join('').replace(/[{}]/g, ''); }
      const v = d[1];
      if (!letter(v)) return null;
      if (d.length > 2 && !(isCh(d[2], '^'))) return null;
      const k = asVar(nameOf(v), body());
      const s = 'diff(' + k.e + ', ' + k.v + (order !== '1' ? ', ' + order : '') + ')';
      lastDiff = { s, v: k.v, at: 'diff(' + k.e + ', ' + k.v + ', ' + order + ', ' };
      return s;
    }
    // ∫ (limits) integrand d<var>
    function integral() {
      const { sub, sup } = scripts();
      // the integrand: up to "d x" (\mathrm{d}x, dx) at this level
      const start = p;
      let depth = 0, at = -1, varName = null, after = -1;
      for (let i = p; i < T.length; i++) {
        const t = T[i];
        if (isCh(t, '{') || isCh(t, '(') || isCh(t, '[') || isCs(t, 'left')) depth++;
        else if (isCh(t, '}') || isCh(t, ')') || isCh(t, ']') || isCs(t, 'right')) { if (depth === 0) break; depth--; }
        if (depth !== 0) continue;
        let j = -1;
        if ((isCs(t, 'mathrm') || isCs(t, 'operatorname')) && isCh(T[i + 1], '{') && isCh(T[i + 2], 'd') && isCh(T[i + 3], '}')) j = i + 4;
        else if (isCh(t, 'd') && T[i + 1] && T[i + 1].t === 'ch' && /^[A-Za-z]$/.test(T[i + 1].v)) j = i + 1; // ((2.2.1, MV-6) also right after a letter: ∫ xdx could not be read)
        else if (isCs(t, 'differentialD')) j = i + 1;
        if (j >= 0) {
          const vt = T[j];
          if (letter(vt)) { at = i; varName = nameOf(vt); after = j + 1; }
        }
      }
      if (at < 0) fail('an integral without d x');
      const sub2 = T.slice(start, at);
      const save = T;
      const k = asVar(varName, sub2.some((t) => !(t.t === 'cs' && SPACE.has(t.v))) ? convert0(sub2) : '1'); // (∫ dx is ∫ 1 dx)
      const inner = k.e;
      p = after;
      const v = k.v;
      if (sub === null && sup === null) return v === 'x' ? 'integrate(' + inner + ')' : 'integrate(' + inner + ', undefined, undefined, ' + v + ')';
      if (sub === null || sup === null) fail('an integral with one limit');
      void save;
      return 'integrate(' + inner + ', ' + sub + ', ' + sup + (v === 'x' ? '' : ', ' + v) + ')';
    }
    function convert0(tokens) {
      const r = convertTokens(tokens);
      unsure.push(...r.unsure);
      return r.expr;
    }
    // a sequence of atoms up to stop(token) (not taken) or the end; one = one atom; factorsOnly: up to + − (and relations) at this
    // level (the operand of a function written without parentheses); termOnly: the same, for the body of ∑ and lim
    function seq(stop, one, factorsOnly, termOnly) {
      let out = '', n = 0;
      // ((2.2.1, C7, the owner's decision of 12-22) what follows ÷ up to the next sign or space is the divisor, as in the field: 7÷2π is 7 ÷ (2π); it was (7 ÷ 2)π)
      let div = -1, parts = 0;
      const shut = () => { if (div >= 0 && parts > 1) out = out.slice(0, div) + paren(out.slice(div)); div = -1; parts = 0; };
      while (p < T.length) {
        const t = peek();
        if (stop && stop(t)) break;
        if ((factorsOnly || termOnly) && t.t === 'ch' && /^[+\-−=<>,;&]$/.test(t.v) && n > 0) break;
        if ((factorsOnly || termOnly) && (isCh(t, ')') || isCh(t, ']') || isCh(t, '}') || isCs(t, 'right') || isCs(t, 'to') || isCs(t, 'rightarrow') || isCs(t, 'end') || isCs(t, '\\') || isCh(t, '|'))) break;
        if (factorsOnly && t.t === 'cs' && Object.prototype.hasOwnProperty.call(OPS, t.v) && /^(times|cdot|div|ast)$/.test(t.v) && n > 0) break;
        // ((2.2.1, MV-5) the operand of a function without brackets ends at the next function: \sin x\cos x is sin(x)·cos(x); it was read sin(x·cos(x)))
        if (factorsOnly && !termOnly && t.t === 'cs' && Object.prototype.hasOwnProperty.call(FUNCS, t.v) && n > 0) break;
        const isDiv = (t.t === 'cs' && t.v === 'div') || isCh(t, '÷'), sign = t.t === 'ch' ? /^[-+−]$/.test(t.v) && !parts : false;
        const breaks = (t.t === 'ch' && /^[-+−*×·=<>,;&]$/.test(t.v)) || (t.t === 'cs' && (SPACE.has(t.v) || t.v === 'mathbin' || Object.prototype.hasOwnProperty.call(OPS, t.v)));
        if (div >= 0 && breaks && !sign) shut();
        const a = atom();
        out = join(out, a);
        if (div >= 0 && !sign && !isCh(t, '!') && !isCh(t, '%') && !isCs(t, '%')) parts++;
        if (isDiv) { div = out.length; parts = 0; }
        n++;
        if (one) break;
      }
      shut();
      return out;
    }
    // two pieces side by side: a space where they would run into one name or number (x y, 2 3), none otherwise
    function join(a, b) {
      if (!a) return b;
      if (!b) return a;
      const l = a[a.length - 1], f = b[0];
      if (/\d/.test(l) && f === 'π') return a + b; // (2π÷2 π: a space in 2 π would make 2 π the divisor's too)
      const x = a.lastIndexOf('0x');
      if (x >= 0 && '0123456789abcdefABCDEF'.includes(f) && isFinite(a.slice(x))) return a.slice(0, x) + paren(a.slice(x).trim()) + ' ' + b; // (0xF e is the number 0xFE; MV-C. In brackets, not with *: 7 mod 0xF e² is 7 mod (0xF · e²))
      if ((joins(l) || ".°'".includes(l)) && (joins(f) || f === '.')) return a + ' ' + b;
      if ((LETTER.test(l) || l === '_') && f === '\\') return a + ' ' + b; // (x \t, not the name x\t)
      return a + b;
    }
    const expr = seq(null);
    if (p < T.length) fail('left over: ' + T.slice(p).map((t) => t.v).join(''));
    // (°C, °F: the unit, as typed; 25^{\circ}\,C is drawn with a thin space)
    return { expr: expr.replace(/\s+/g, ' ').replace(/°\s+([CFK])(?![\p{L}\p{N}_])/gu, '°$1').trim(), unsure };
  }
  function convertTokens(tokens) {
    // (the integrand of ∫ worked out as an expression of its own)
    const s = tokens.map((t) => (t.t === 'cs' ? '\\' + t.v + (/^[A-Za-z]/.test(t.v) ? ' ' : '') : t.unk ? '\\mathit{' + t.v + '}' : t.v)).join('');
    return convert(s);
  }
  window.QalcLatex = { toExpr: convert, tidy, tokenize };
})();
