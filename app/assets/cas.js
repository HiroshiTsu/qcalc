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
  // ((2.1.0, fix/cas-wrong, B-10 H09) an argument that is not what it must be, or one more than the function takes, makes no request
  // (null): until then laplace(t, 5, s) went as laplace(t, t, s), sum(x, 1, n, x, 22) as sum(x, x, 1, n), limit(x, 0, x, 7) as
  // limit(x, x, 0) — another expression than the one typed. VAR: the variable at k (a letter), d when there is none, null when it is
  // something else
  const VAR = (a, k, d) => (a[k] === undefined ? d : /^[a-zA-Z]$/.test(a[k].trim()) ? a[k].trim() : null);
  const SIDE = (a, k) => (a[k] === undefined ? '' : /^[+-]?1$/.test(a[k].trim()) ? ',' + a[k].trim() : null);
  const SPECIAL = {
    integrate: (a) => {
      if (a.length === 1) return 'integrate(' + a[0] + ',x)';
      if (a.length === 2) return /^[a-zA-Z]$/.test(a[1].trim()) ? 'integrate(' + a[0] + ',' + a[1].trim() + ')' : null;
      if (a.length > 4) return null;
      const v = VAR(a, 3, 'x');
      if (v === null) return null;
      // (the page's antiderivative in a variable: integrate(f, undefined, undefined, v))
      if (a[1].trim() === 'undefined' && a[2].trim() === 'undefined') return 'integrate(' + a[0] + ',' + v + ')';
      return /\bundefined\b/.test(a[1] + a[2]) ? null : 'integrate(' + a[0] + ',' + v + ',' + a[1] + ',' + a[2] + ')';
    },
    limit: (a) => (a.length < 2 || a.length > 4 || VAR(a, 2, 'x') === null || SIDE(a, 3) === null ? null : 'limit(' + a[0] + ',' + VAR(a, 2, 'x') + ',' + a[1] + SIDE(a, 3) + ')'),
    sum: (a) => (a.length < 3 || a.length > 4 || VAR(a, 3, 'x') === null ? null : 'sum(' + a[0] + ',' + VAR(a, 3, 'x') + ',' + a[1] + ',' + a[2] + ')'),
    product: (a) => (a.length < 3 || a.length > 4 || VAR(a, 3, 'x') === null ? null : 'product(' + a[0] + ',' + VAR(a, 3, 'x') + ',' + a[1] + ',' + a[2] + ')'),
    solve: (a) => (a.length === 1 ? 'solve(' + a[0] + ',x)' : a.length === 2 && /^[a-zA-Z]$/.test(a[1].trim()) ? 'solve(' + a[0] + ',' + a[1].trim() + ')' : null),
    log: (a) => (a.length === 1 ? 'ln(' + a[0] + ')' : a.length === 2 ? 'logb(' + a[0] + ',' + a[1] + ')' : null),
    log2: (a) => (a.length === 1 ? '(ln(' + a[0] + ')/ln(2))' : null),
    cbrt: (a) => (a.length === 1 ? 'surd(' + a[0] + ',3)' : null),
    root: (a) => (a.length === 2 ? 'surd(' + a[0] + ',' + a[1] + ')' : null),
    eigenvalues: (a) => (a.length === 1 ? 'eigenvals(' + a[0] + ')' : null),
    eigenvectors: (a) => (a.length === 1 ? 'eigenvects(' + a[0] + ')' : null),
    laplace: (a) => (a.length >= 1 && a.length <= 3 && VAR(a, 1, 't') !== null && VAR(a, 2, 's') !== null ? 'laplace(' + a[0] + ',' + VAR(a, 1, 't') + ',' + VAR(a, 2, 's') + ')' : null),
    ilaplace: (a) => (a.length >= 1 && a.length <= 3 && VAR(a, 1, 's') !== null && VAR(a, 2, 't') !== null ? 'invlaplace(' + a[0] + ',' + VAR(a, 1, 's') + ',' + VAR(a, 2, 't') + ')' : null),
    partfrac: (a) => (a.length <= 2 && VAR(a, 1, 'x') !== null ? 'partfrac(' + a[0] + ',' + VAR(a, 1, 'x') + ')' : null),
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
        // ((2.1.0, fix/cas-wrong, B-10 M01, H09) a "." that is no number (partfrac(., x)) made an exception here, and = stayed busy; a
        // number after a number and a space ("1 2") is no request: the spaces were taken out and "1 2" was sent as 12
        if (!m || (prev === '0' && /\s$/.test(out))) return null;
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
        // ((2.1.0, fix/cas-wrong, B-10 A10) a whole name after it: √pi was read √p · i (laplace(√pi·t) → i·√p/s²). A constant (π, e) or one
        // letter is taken; a longer name (a function, a unit) makes no request
        else if (s[k] === 'π') { body = 'pi'; k++; }
        else {
          const m = /^(?:[A-Za-z_][A-Za-z0-9_]*|\d+\.?\d*)/.exec(s.slice(k));
          if (!m || (/^[A-Za-z_]/.test(m[0]) && m[0].length > 1 && !Object.prototype.hasOwnProperty.call(CONST, m[0]))) return null;
          if (s[k + m[0].length] === '(' && /^[A-Za-z]/.test(m[0])) return null; // (√f(x): which is under the root is not sure)
          body = tr(m[0]); k += m[0].length;
        }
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
    // ((2.2.1 stage 4, K7) what Giac is not asked for, one rule with the page's casKind: QalcCore.lex.giacRefused (:=, a text in quotes,
    // also in '' as the engine reads it, #, to, °, %, ;, and "=>" and "=<", which store in Giac: RF-1 of the review of 12-21, K2)
    if (!s || s.length > 2000 || window.QalcCore.lex.giacRefused(s)) return null;
    const t = tr(s);
    // ((RF-1) looked at in the text Giac would get too (no spaces: x = > 2))
    const g = t ? t.replace(/\s+/g, '') : '';
    return /[A-Za-z0-9]/.test(g) && !/=>|=</.test(g) ? g : null;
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
  window.QCAS = { toGiac, fromGiac, rulesDefs, rulesCall };
})();
