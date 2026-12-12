// QCalc: the LaTeX of MathLive's math-field (the textbook input, 2.1.0 PoC-1, spike/mathlive) turned into an expression as the engine
// reads it (libqalculate's syntax), with parentheses wherever the layout groups (a fraction, a power, a root): what the layout shows is
// what is worked out. Not every LaTeX: the commands MathLive writes, and those of QMath.toTeX (mathview.js), which the textbook input is
// given for an expression typed before.
//   QalcLatex.toExpr(latex) -> { expr, unsure: [what was guessed] }   or throws an Error (a layout that has no expression)
(function () {
  'use strict';
  const FUNCS = {
    sin: 'sin', cos: 'cos', tan: 'tan', cot: 'cot', sec: 'sec', csc: 'csc', arcsin: 'arcsin', arccos: 'arccos', arctan: 'arctan',
    arccot: 'arccot', sinh: 'sinh', cosh: 'cosh', tanh: 'tanh', coth: 'coth', arsinh: 'arcsinh', arcosh: 'arccosh', artanh: 'arctanh',
    ln: 'ln', log: 'log', lg: 'log10', lb: 'log2', exp: 'exp', max: 'max', min: 'min', gcd: 'gcd', det: 'det', arg: 'arg', deg: 'deg',
    dim: 'dim', ker: 'ker', Pr: 'Pr', sgn: 'sgn', Re: 're', Im: 'im', operatorname: null
  };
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

  function convert(latex) {
    const T = tokenize(latex);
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
    const paren = (e) => '(' + e + ')';
    // the operand of a function written without parentheses (\sin 2x): the next factors up to an operator
    function bareOperand() {
      const e = seq(null, 0, true);
      if (!e.trim()) fail('a function without its argument');
      unsure.push('function argument without parentheses');
      return paren(e);
    }
    function powerOf(base) {
      const { sub, sup } = scripts();
      let s = base;
      if (sub !== null) s = s + '_' + sub.replace(/[()\s]/g, '');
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
      let a;
      if ((isCs(peek(), 'left') && isCh(peek(1), '(')) || isCh(peek(), '(')) {
        a = group();
        const after = scripts();
        if (after.sup !== null) { if (sup !== null) fail('two powers on ' + name); sup = after.sup; }
        if (after.sub !== null) fail('a subscript after ' + name + '(…)');
      } else a = bareOperand();
      if (name === 'log' && sub !== null) {
        const inner = a.replace(/^\(([\s\S]*)\)$/, '$1');
        a = '(' + inner + ', ' + sub + ')';
        sub = null;
      }
      let s = name + (a.startsWith('(') ? a : paren(a));
      if (sub !== null) fail('a subscript on ' + name);
      if (sup !== null) {
        const v = sup.replace(/[()\s]/g, '');
        if (v === '-1' && /^(sin|cos|tan|cot|sec|csc|sinh|cosh|tanh)$/.test(name)) s = 'arc' + name + (a.startsWith('(') ? a : paren(a));
        else s = paren(s) + '^' + paren(sup);
      }
      return s;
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
        if (/^[A-Za-z]$/.test(c)) {
          // f(x), g(x): a single letter followed by ( is a function of the user or the product with a bracket; kept as written
          return powerOf(c);
        }
        if (c === '%') return '%';
        if (c === '!') return powerOf('!');
        if (c === "'") return "'";
        if (c === '°') return '°';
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
      if (v === '%') return '%';
      if (v === '_') return '_';
      if (v === '\\') return ';';
      if (v === 'left') {
        const o = T[p++];
        const ov = o.t === 'cs' ? o.v : o.v;
        const map = { '(': ['(', ')'], '[': ['[', ']'], lbrack: ['[', ']'], '|': ['abs(', ')'], vert: ['abs(', ')'], lvert: ['abs(', ')'], lfloor: ['floor(', ')'], lceil: ['ceil(', ')'], '{': ['(', ')'], lbrace: ['(', ')'], '.': ['(', ')'], langle: ['(', ')'] };
        const m = map[ov];
        if (!m) fail('\\left' + ov);
        const e = seq((t) => isCs(t, 'right'));
        if (!isCs(peek(), 'right')) fail('a \\left is not closed');
        p += 2;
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
        const m = /^\s*([\p{L}_][\p{L}\p{N}_]*)\s*=\s*([\s\S]+)$/u.exec(sub);
        if (!m) fail('the index of a sum');
        const f = body();
        return (v === 'sum' ? 'sum(' : 'product(') + f + ', ' + m[2] + ', ' + sup + ', ' + m[1] + ')';
      }
      if (v === 'lim') {
        const { sub } = scripts();
        if (sub === null) fail('a limit without its variable');
        const m = /^\s*([\p{L}_][\p{L}\p{N}_]*)\s* to \s*([\s\S]+?)\s*$/u.exec(sub);
        if (!m) fail('the variable of a limit');
        let a = m[2], dir = '';
        const d = /^([\s\S]+)\^\((\+|-)\)$/.exec(a);
        if (d) { a = d[1]; dir = d[2] === '+' ? '1' : '-1'; }
        const f = body();
        return 'limit(' + f + ', ' + a + ', ' + m[1] + (dir ? ', ' + dir : '') + ')';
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
      if (v === 'text' || v === 'mathrm' || v === 'mathit' || v === 'textrm' || v === 'mathbf' || v === 'mathsf' || v === 'operatorname' || v === 'textit' || v === 'mbox') {
        const s = rawGroup().trim();
        if (v === 'operatorname' || (s.length > 1 && /^[A-Za-z]+$/.test(s) && (isCh(peek(), '(') || isCs(peek(), 'left')))) {
          if (s === 'd') return 'd';
          return func(s);
        }
        if (s === 'd') return 'd';
        return powerOf(s.length > 1 && v !== 'text' ? s : s);
      }
      if (Object.prototype.hasOwnProperty.call(FUNCS, v)) return func(FUNCS[v] || v);
      if (Object.prototype.hasOwnProperty.call(CONST, v)) return powerOf(CONST[v]);
      if (Object.prototype.hasOwnProperty.call(OPS, v)) return OPS[v];
      if (v === 'mathrm' || v === 'displaystyle' || v === 'textstyle' || v === 'mathstrut') return '';
      if (v === 'placeholder') fail('a box is still empty');
      fail('\\' + v);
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
      if (!v || !(v.t === 'ch' && /^[A-Za-z]$/.test(v.v))) return null;
      if (d.length > 2 && !(isCh(d[2], '^'))) return null;
      const f = body();
      return 'diff(' + f + ', ' + v.v + (order !== '1' ? ', ' + order : '') + ')';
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
        else if (isCh(t, 'd') && T[i + 1] && T[i + 1].t === 'ch' && /^[A-Za-z]$/.test(T[i + 1].v) && (i === p || !(T[i - 1].t === 'ch' && /^[A-Za-z]$/.test(T[i - 1].v)))) j = i + 1;
        else if (isCs(t, 'differentialD')) j = i + 1;
        if (j >= 0) {
          const vt = T[j];
          if (vt && vt.t === 'ch' && /^[A-Za-z]$/.test(vt.v)) { at = i; varName = vt.v; after = j + 1; }
        }
      }
      if (at < 0) fail('an integral without d x');
      const sub2 = T.slice(start, at);
      const save = T;
      const inner = convert0(sub2);
      p = after;
      const v = varName;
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
      while (p < T.length) {
        const t = peek();
        if (stop && stop(t)) break;
        if ((factorsOnly || termOnly) && t.t === 'ch' && /^[+\-−=<>,;&]$/.test(t.v) && n > 0) break;
        if ((factorsOnly || termOnly) && (isCh(t, ')') || isCh(t, ']') || isCh(t, '}') || isCs(t, 'right') || isCs(t, 'to') || isCs(t, 'rightarrow') || isCs(t, 'end') || isCs(t, '\\') || isCh(t, '|'))) break;
        if (factorsOnly && t.t === 'cs' && Object.prototype.hasOwnProperty.call(OPS, t.v) && /^(times|cdot|div|ast)$/.test(t.v) && n > 0) break;
        const a = atom();
        out = join(out, a);
        n++;
        if (one) break;
      }
      return out;
    }
    // two pieces side by side: a space where they would run into one name or number (x y, 2 3), none otherwise
    function join(a, b) {
      if (!a) return b;
      if (!b) return a;
      const l = a[a.length - 1], f = b[0];
      if (/[\p{L}\p{N}_.°']/u.test(l) && /[\p{L}\p{N}_.]/u.test(f)) return a + ' ' + b;
      return a + b;
    }
    const expr = seq(null);
    if (p < T.length) fail('left over: ' + T.slice(p).map((t) => t.v).join(''));
    // (°C, °F: the unit, as typed; 25^{\circ}\,C is drawn with a thin space)
    return { expr: expr.replace(/\s+/g, ' ').replace(/°\s+([CFK])(?![\p{L}\p{N}_])/gu, '°$1').trim(), unsure };
  }
  function convertTokens(tokens) {
    // (the integrand of ∫ worked out as an expression of its own)
    const s = tokens.map((t) => (t.t === 'cs' ? '\\' + t.v + (/^[A-Za-z]/.test(t.v) ? ' ' : '') : t.v)).join('');
    return convert(s);
  }
  window.QalcLatex = { toExpr: convert, tokenize };
})();
