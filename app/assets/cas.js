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
 * The translation is strict: a name the engine may read as a unit (more than one letter, not a function known to both), a unit, a line
 * reference, a definition or a conversion makes no request (null), and the engine's answer stands. */
(function () {
  // the functions known to both, and Giac's name for them
  const SAME = 'sin cos tan sec csc cot asin acos atan sinh cosh tanh asinh acosh atanh exp ln sqrt abs floor ceil round erf erfc Si Ci Ei re im arg conj det transpose factorial max min diff'.split(' ');
  const MAP = { arcsin: 'asin', arccos: 'acos', arctan: 'atan', arcsinh: 'asinh', arccosh: 'acosh', arctanh: 'atanh', asec: 'asec', acsc: 'acsc', acot: 'acot',
    gamma: 'Gamma', zeta: 'Zeta', digamma: 'Psi', beta: 'Beta', sgn: 'sign', signum: 'sign', binomial: 'comb', inverse: 'inv', log10: 'log10' };
  for (const f of SAME) MAP[f] = f;
  const CONST = { pi: 'pi', e: 'e', i: 'i', inf: 'inf', infinity: 'inf' };
  // the functions given to Giac by the order of their arguments (the page sends the engine's order)
  const VAR = (a, k, d) => (a[k] !== undefined && /^[a-zA-Z]$/.test(a[k].trim()) ? a[k].trim() : d);
  const SPECIAL = {
    integrate: (a) => (a.length === 1 ? 'integrate(' + a[0] + ',x)' : a.length === 2 ? (/^[a-zA-Z]$/.test(a[1].trim()) ? 'integrate(' + a[0] + ',' + a[1] + ')' : null)
      : a.length >= 3 ? 'integrate(' + a[0] + ',' + VAR(a, 3, 'x') + ',' + a[1] + ',' + a[2] + ')' : null),
    limit: (a) => (a.length < 2 ? null : 'limit(' + a[0] + ',' + VAR(a, 2, 'x') + ',' + a[1] + (a[3] !== undefined && /^[+-]?1$/.test(a[3].trim()) ? ',' + a[3].trim() : '') + ')'),
    sum: (a) => (a.length < 3 ? null : 'sum(' + a[0] + ',' + VAR(a, 3, 'x') + ',' + a[1] + ',' + a[2] + ')'),
    product: (a) => (a.length < 3 ? null : 'product(' + a[0] + ',' + VAR(a, 3, 'x') + ',' + a[1] + ',' + a[2] + ')'),
    solve: (a) => (a.length === 1 ? 'solve(' + a[0] + ',x)' : a.length === 2 && /^[a-zA-Z]$/.test(a[1].trim()) ? 'solve(' + a[0] + ',' + a[1].trim() + ')' : null),
    log: (a) => (a.length === 1 ? 'ln(' + a[0] + ')' : a.length === 2 ? 'logb(' + a[0] + ',' + a[1] + ')' : null),
    log2: (a) => (a.length === 1 ? '(ln(' + a[0] + ')/ln(2))' : null),
    cbrt: (a) => (a.length === 1 ? 'surd(' + a[0] + ',3)' : null),
    root: (a) => (a.length === 2 ? 'surd(' + a[0] + ',' + a[1] + ')' : null),
    eigenvalues: (a) => (a.length === 1 ? 'eigenvals(' + a[0] + ')' : null),
    eigenvectors: (a) => (a.length === 1 ? 'eigenvects(' + a[0] + ')' : null),
    laplace: (a) => (a.length >= 1 && a.length <= 3 ? 'laplace(' + a[0] + ',' + VAR(a, 1, 't') + ',' + VAR(a, 2, 's') + ')' : null),
    ilaplace: (a) => (a.length >= 1 && a.length <= 3 ? 'invlaplace(' + a[0] + ',' + VAR(a, 1, 's') + ',' + VAR(a, 2, 't') + ')' : null),
    partfrac: (a) => (a.length <= 2 ? 'partfrac(' + a[0] + ',' + VAR(a, 1, 'x') + ')' : null),
    // ((2.1.0, D-018) a differential equation in y and x, as the page's form writes it: dsolve(diff(y, x, 2) = −y) or with y(0):
    // dsolve(…, 5). Giac's: desolve(diff(y(x),x,2)=-y(x),x,y), with the value at 0 desolve([…, y(0)=5],x,y))
    dsolve: (a) => {
      if (a.length < 1 || a.length > 2) return null;
      const d = [];
      let eq = a[0].replace(/\s+/g, '').replace(/diff\(y,x(?:,(\d+))?\)/g, (m, n) => { d.push(n || '1'); return '\u0001' + (d.length - 1) + '\u0001'; });
      if (!d.length || /diff\(/.test(eq)) return null; // (no derivative of y in x, or a derivative of something else)
      eq = eq.replace(/(^|[^A-Za-z0-9_])y(?![A-Za-z0-9_(])/g, '$1y(x)').replace(/\u0001(\d+)\u0001/g, (m, k) => 'diff(y(x),x' + (d[k] === '1' ? '' : ',' + d[k]) + ')');
      return a.length === 2 ? 'desolve([' + eq + ',y(0)=' + a[1].trim() + '],x,y)' : 'desolve(' + eq + ',x,y)';
    }
  };
  SPECIAL.invlaplace = SPECIAL.ilaplace;
  const SUP = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '+' };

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
  // the expression (the engine's form) in Giac's words, or null
  function tr(s) {
    let out = '', i = 0, prev = '';
    while (i < s.length) {
      const c = s[i];
      if (/[A-Za-z_]/.test(c)) {
        let j = i;
        while (j < s.length && /[A-Za-z0-9_]/.test(s[j])) j++;
        const name = s.slice(i, j);
        let k = j;
        while (s[k] === ' ') k++;
        if (s[k] === '(' && (Object.prototype.hasOwnProperty.call(MAP, name) || Object.prototype.hasOwnProperty.call(SPECIAL, name))) {
          const A = args(s, k + 1);
          if (!A) return null;
          const parts = [];
          for (const a of A.args) { const t = tr(a); if (t === null) return null; parts.push(t); }
          const call = Object.prototype.hasOwnProperty.call(SPECIAL, name) ? SPECIAL[name](parts) : MAP[name] + '(' + parts.join(',') + ')';
          if (call === null) return null;
          if (/[0-9A-Za-z_)\]]$/.test(prev)) out += '*';
          out += call; prev = ')'; i = A.end;
          continue;
        }
        let w;
        if (Object.prototype.hasOwnProperty.call(CONST, name)) w = CONST[name];
        else if (/^[a-zA-Z]$/.test(name)) w = name; // (a letter: a symbol for Giac; the engine's own answer stands for a unit)
        else return null; // (a word: a unit, a variable of the user, a function Giac is not asked)
        if (/[0-9A-Za-z_)\]]$/.test(prev)) out += '*';
        out += w; prev = 'a'; i = j;
        // (a letter before "(" is a product in the engine: x(x + 1))
        continue;
      }
      if (/[0-9.]/.test(c)) {
        const m = /^(?:\d+\.?\d*|\.\d+)(?:[eE][-+−]?\d+)?/.exec(s.slice(i));
        if (/[A-Za-z_)\]]$/.test(prev)) out += '*';
        out += m[0].replace('−', '-'); prev = '0'; i += m[0].length;
        continue;
      }
      if (SUP[c] !== undefined) {
        let j = i, t = '';
        while (j < s.length && SUP[s[j]] !== undefined) { t += SUP[s[j]]; j++; }
        out += '^(' + t + ')'; prev = ')'; i = j;
        continue;
      }
      if (c === '(' && /[0-9A-Za-z_)\]]$/.test(prev)) out += '*';
      if (c === '√' || c === '∛') {
        // √x, √(…), √2: the root of what follows
        let k = i + 1, body;
        if (s[k] === '(') { const A = args(s, k + 1); if (!A || A.args.length !== 1) return null; body = tr(A.args[0]); k = A.end; }
        else { const m = /^(?:[A-Za-z]|\d+\.?\d*)/.exec(s.slice(k)); if (!m) return null; body = tr(m[0]); k += m[0].length; }
        if (body === null) return null;
        if (/[0-9A-Za-z_)\]]$/.test(prev)) out += '*';
        out += c === '√' ? 'sqrt(' + body + ')' : 'surd(' + body + ',3)'; prev = ')'; i = k;
        continue;
      }
      const ops = { '×': '*', '·': '*', '⋅': '*', '∙': '*', '÷': '/', '∕': '/', '−': '-', '–': '-', '∞': 'inf', 'π': 'pi', '≤': '<=', '≥': '>=', '≠': '!=' };
      if (ops[c] !== undefined) {
        const w = ops[c];
        if ((w === 'inf' || w === 'pi') && /[0-9A-Za-z_)\]]$/.test(prev)) out += '*';
        out += w; prev = /^[a-z]+$/.test(w) ? 'a' : w.slice(-1); i++;
        continue;
      }
      if ('+-*/^()[],=<>! '.indexOf(c) >= 0) { out += c; if (c !== ' ') prev = c; i++; continue; }
      return null; // (°, %, #, ", :, ;, units' signs, anything else)
    }
    return out;
  }
  function toGiac(expr) {
    // (the page writes a letter the engine would read as a unit with a backslash, \k: a symbol, as for Giac)
    const s = String(expr || '').trim().replace(/\\([A-Za-z])(?![A-Za-z0-9_])/g, '$1');
    if (!s || s.length > 2000 || /:=|#|"|\bto\b|→|°|%|‰|;|\\/.test(s)) return null;
    const t = tr(s);
    return t && /[A-Za-z0-9]/.test(t) ? t.replace(/\s+/g, '') : null;
  }

  // Giac's answer as an expression for the engine: { expr, letters } (letters: the free letters, quoted for the engine: 's' is a symbol,
  // not the second), or { none: why } ('unsolved': still an integral, a limit…; 'nolimit': the limit does not exist; 'undef'; 'empty':
  // no solution; 'unread': a form not made into the engine's)
  function fromGiac(res) {
    let s = String(res || '').trim();
    if (!s) return { none: 'unread' };
    if (/\b(integrate|limit|sum|product|solve|desolve|laplace|invlaplace|eigenvals|eigenvects|partfrac)\s*\(/.test(s)) return { none: 'unsolved' };
    if (/\bbounded_function\b/.test(s)) return { none: 'nolimit' };
    if (/\bundef\b|\?/.test(s)) return { none: 'undef' };
    if (/^list\[\s*\]$|^\[\s*\]$|^\{\s*\}$/.test(s)) return { none: 'empty' };
    s = s.replace(/^list\[/, '[');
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
      .replace(/\bsurd\(/g, 'root(').replace(/\blog\(/g, 'ln(').replace(/\bHeaviside\(/g, 'heaviside(').replace(/\bDirac\(/g, 'dirac(');
    // (the names Giac may write that the engine does not read as the same: none of them is passed on)
    // (the constants of a differential equation's solution, c_0, c_1 …: C₁, C₂ … for the engine, quoted, as the free letters below)
    // (numbered in their order: c_1 alone, after y(0) took c_0, is C₁)
    const ks = Array.from(new Set((s.match(/\bc_\d+\b/g) || []).map((m) => Number(m.slice(2))))).sort((p, q) => p - q), consts = [];
    s = s.replace(/\bc_(\d+)\b/g, (m, k) => { const n = String(ks.indexOf(Number(k)) + 1).replace(/[0-9]/g, (q) => '₀₁₂₃₄₅₆₇₈₉'[q]); if (consts.indexOf('C' + n) < 0) consts.push('C' + n); return '\u0002' + n + '\u0002'; });
    const names = (s.match(/[A-Za-z_][A-Za-z0-9_]*/g) || []);
    const known = new Set(['pi', 'e', 'i', 'sqrt', 'exp', 'ln', 'sin', 'cos', 'tan', 'sec', 'csc', 'cot', 'asin', 'acos', 'atan', 'asec', 'acsc', 'acot', 'sinh', 'cosh', 'tanh', 'asinh', 'acosh', 'atanh',
      'abs', 'floor', 'ceil', 'round', 'erf', 'erfc', 'Si', 'Ci', 'Ei', 'gamma', 'zeta', 'digamma', 'beta', 'sgn', 'root', 'heaviside', 'dirac', 're', 'im', 'arg', 'conj', 'factorial']);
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
  window.QCAS = { toGiac, fromGiac };
})();
