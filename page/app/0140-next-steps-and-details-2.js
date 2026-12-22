  const STEPS = (() => {
    const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) { const t = a % b; a = b; b = t; } return a; };
    const lcm = (a, b) => a / gcd(a, b) * b;
    // exact rationals [numerator, denominator] (the denominator > 0, in lowest terms); too large: no steps
    function Q(n, d) {
      if (d === undefined) d = 1;
      if (!Number.isSafeInteger(n) || !Number.isSafeInteger(d) || d === 0) throw STEPX;
      if (d < 0) { n = -n; d = -d; }
      const g = gcd(n, d) || 1;
      n /= g; d /= g;
      if (Math.abs(n) > 1e7 || d > 1e7) throw STEPX;
      return [n, d];
    }
    const qa = (a, b) => Q(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
    const qm = (a, b) => Q(a[0] * b[0], a[1] * b[1]);
    const qd = (a, b) => Q(a[0] * b[1], a[1] * b[0]);
    const qn = (a) => [-a[0], a[1]];
    const qz = (a) => a[0] === 0;
    const qone = (a) => a[0] === 1 && a[1] === 1;
    const qabs = (a) => [Math.abs(a[0]), a[1]];
    // ---- expressions: { t: 'n', q } a number (s: as typed, 1.5), 'x', 'pi', 'e', 'u' (in the rules), add, mul (lists),
    // neg, div, pow, fn (sin cos tan ln sqrt), D (the derivative of its argument, "(…)′")
    const N = (q, s) => ({ t: 'n', q: Array.isArray(q) ? q : Q(q), s });
    const X = () => ({ t: 'x' });
    const U = { t: 'u' };
    const Add = (a) => { const o = []; for (const t of a) if (t.t === 'add') o.push(...t.a); else o.push(t); return o.length === 1 ? o[0] : { t: 'add', a: o }; };
    const Mul = (a) => { const o = []; for (const t of a) if (t.t === 'mul') o.push(...t.a); else o.push(t); return o.length === 1 ? o[0] : o.length ? { t: 'mul', a: o } : N(1); };
    const Neg = (a) => ({ t: 'neg', a });
    const Div = (a, b) => ({ t: 'div', a, b });
    const Pow = (a, b) => ({ t: 'pow', a, b: b.t === 'neg' && b.a.t === 'n' ? N(qn(b.a.q)) : b });
    const Fn = (f, a) => ({ t: 'fn', f, a });
    const Dv = (a) => ({ t: 'D', a });
    // ((1.22.0, 8) a product written out with its dot (x · (−2), in the steps of expanding), an integral in x (I: "∫ … dx") and in u
    // (Iu: "∫ … du", with u = g))
    const Dot = (a) => ({ t: 'dot', a });
    const Ig = (a) => ({ t: 'I', a });
    const Iu = (a, g) => ({ t: 'Iu', a, g });
    const kids = (n) => (n.t === 'add' || n.t === 'mul' || n.t === 'dot' ? n.a : n.t === 'div' || n.t === 'pow' ? [n.a, n.b] : n.t === 'neg' || n.t === 'fn' || n.t === 'D' || n.t === 'I' ? [n.a] : n.t === 'Iu' ? [n.a, n.g] : []);
    const hasX = (n) => n.t === 'x' || kids(n).some(hasX);
    const hasU = (n) => n.t === 'u' || kids(n).some(hasU);
    const hasI = (n) => n.t === 'I' || n.t === 'Iu' || kids(n).some(hasI);
    const hasD = (n) => n.t === 'D' || kids(n).some(hasD);
    const size = (n) => 1 + kids(n).reduce((s, k) => s + size(k), 0);
    // ---- reading: the engine's reading ("(3 × (x − 2)) = (x + 4)", "diff(sin(((3 × x²) + 1) radians))") or the text typed
    const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
    const FNS = { sin: 1, cos: 1, tan: 1, ln: 1, sqrt: 1, exp: 1, abs: 1 };
    function lex(s) {
      s = String(s).replace(/\s+(?:radians?|degrees?|gradians?)(?=\s*\))/g, '').replace(/[−–]/g, '-').replace(/[×·⋅∙]/g, '*').replace(/÷/g, '/').replace(/ℯ/g, 'e').replace(/\*\*/g, '^');
      const out = [];
      let i = 0;
      let sp = false; // ((2.0.0) a space before the token: "1/2 x" is (1/2)x, "1/2x" is 1/(2x), as the engine reads them)
      const push0 = out.push.bind(out);
      out.push = (t) => { t.sp = sp; sp = false; return push0(t); };
      while (i < s.length) {
        const c = s[i], rest = s.slice(i);
        let m;
        if (/\s/.test(c)) { sp = true; i++; continue; }
        if ((m = /^(?:\d+(?:\.\d+)?|\.\d+)/.exec(rest))) { if (m[0].replace('.', '').length > 7) throw STEPX; out.push({ k: 'n', v: m[0] }); i += m[0].length; continue; }
        if ((m = /^[A-Za-z_][A-Za-z_0-9]*/.exec(rest))) { out.push({ k: 'id', v: m[0] }); i += m[0].length; continue; }
        if (c === '⁻' || SUP.indexOf(c) >= 0) {
          let j = i, t = '';
          if (s[j] === '⁻') { t = '-'; j++; }
          while (j < s.length && SUP.indexOf(s[j]) >= 0) t += SUP.indexOf(s[j++]);
          if (t === '' || t === '-') throw STEPX;
          out.push({ k: 'sup', v: Number(t) });
          i = j;
          continue;
        }
        if ('+-*/^()=,√π'.indexOf(c) >= 0) { out.push({ k: c }); i++; continue; }
        throw STEPX;
      }
      return out;
    }
    function numOf(v) { const p = v.split('.'); const d = p[1] ? Math.pow(10, p[1].length) : 1; return N(Q(Number(p[0] + (p[1] || '')), d), p[1] ? v : undefined); }
    function parse(tk) {
      let i = 0;
      const peek = () => tk[i], eat = (k) => (tk[i] && tk[i].k === k ? tk[i++] : null);
      const starts = (t) => !!t && (t.k === 'n' || t.k === 'id' || t.k === '(' || t.k === '√' || t.k === 'π');
      const close = (e) => { if (!eat(')')) throw STEPX; return e; };
      function sum() {
        const a = [prod()];
        for (;;) { if (eat('+')) a.push(prod()); else if (eat('-')) a.push(Neg(prod())); else break; }
        return Add(a);
      }
      function prod() {
        let f = [unary()];
        for (;;) {
          if (eat('*')) f.push(unary());
          // ((2.0.0, found with the review's (x+3)(1/2x−3)^3) what follows the divisor without a space belongs to it, as the engine reads
          // it: 1/2x = 1/(2x), 6/2(1+2) = 6/(2(1+2)); with a space it is a factor of its own: 1/2 x = (1/2)x
          else if (eat('/')) { let b = unary(); while (starts(peek()) && !peek().sp) b = Mul([b, power()]); f = [Div(Mul(f), b)]; }
          else if (starts(peek())) f.push(power());
          else break;
        }
        return Mul(f);
      }
      function unary() {
        if (eat('-')) { const a = unary(); return a.t === 'n' ? N(qn(a.q), a.s ? '−' + a.s : undefined) : Neg(a); }
        if (eat('+')) return unary();
        return power();
      }
      function power() { const b = postfix(); return eat('^') ? Pow(b, unary()) : b; }
      function postfix() { let a = atom(); while (peek() && peek().k === 'sup') a = Pow(a, N(tk[i++].v)); return a; }
      function atom() {
        const t = tk[i++];
        if (!t) throw STEPX;
        if (t.k === 'n') return numOf(t.v);
        if (t.k === 'π') return { t: 'pi' };
        if (t.k === '(') return close(sum());
        if (t.k === '√') { if (eat('(')) return Fn('sqrt', close(sum())); return Fn('sqrt', postfix()); }
        if (t.k === 'id') {
          if (t.v === 'x') return X();
          if (t.v === 'pi') return { t: 'pi' };
          if (t.v === 'e') return { t: 'e' };
          if (FNS[t.v]) { if (!eat('(')) throw STEPX; const a = close(sum()); return t.v === 'exp' ? Pow({ t: 'e' }, a) : Fn(t.v, a); }
        }
        throw STEPX;
      }
      const e = sum();
      if (i !== tk.length) throw STEPX;
      return e;
    }
    function splitTop(tk, k) {
      const parts = [[]];
      let d = 0;
      for (const t of tk) { if (t.k === '(') d++; else if (t.k === ')') d--; if (d === 0 && t.k === k) parts.push([]); else parts[parts.length - 1].push(t); }
      return parts;
    }
    // what the steps are for: { kind: 'eq', L, R }, { kind: 'diff', F }, ((1.22.0, 8)) { kind: 'int', F, a, b }, { kind: 'factor', F },
    // { kind: 'expand', F }, { kind: 'frac', F }, or null. want: 'factor' when the answer of the line was factored
    function command(text, want) {
      try {
        // ("Factor" in the row under an answer: "(x² − 5x + 6) to factors")
        const tf = /\s+(?:to|→)\s+factors?\s*$/i;
        if (tf.test(String(text))) { text = String(text).replace(tf, ''); want = 'factor'; }
        let tk = lex(text), kind = 'eq';
        // ((1.22.0, 8) integrate(f), integrate(f, a, b) and integrate(f, a, b, x); factor(p))
        if (tk.length > 3 && tk[0].k === 'id' && (tk[0].v === 'integrate' || tk[0].v === 'factor') && tk[1].k === '(' && tk[tk.length - 1].k === ')') {
          let d = 0, end = -1;
          for (let j = 1; j < tk.length; j++) { if (tk[j].k === '(') d++; else if (tk[j].k === ')' && --d === 0) { end = j; break; } }
          if (end !== tk.length - 1) return null;
          const args = splitTop(tk.slice(2, -1), ',');
          if (args.some((x) => !x.length || x.some((t) => t.k === '='))) return null;
          const F = parse(args[0]);
          if (!hasX(F) || size(F) > 40) return null;
          if (tk[0].v === 'factor') return args.length === 1 && poly(F) ? { kind: 'factor', F } : null;
          if (args.length === 1) return { kind: 'int', F };
          if ((args.length === 3 || (args.length === 4 && args[3].length === 1 && args[3][0].k === 'id' && args[3][0].v === 'x'))) {
            const a = parse(args[1]), b = parse(args[2]);
            return hasX(a) || hasX(b) ? null : { kind: 'int', F, a, b };
          }
          return null;
        }
        const wrapped = tk.length > 3 && tk[0].k === 'id' && (tk[0].v === 'solve' || tk[0].v === 'diff') && tk[1].k === '('; // (diff(f) and solve(…): below)
        if (!wrapped && !tk.some((t) => t.k === '=' || t.k === ',')) {
          if (tk.some((t) => t.k === 'id' && t.v !== 'x')) return null;
          const F = parse(tk);
          if (!hasX(F)) return fracOk(F) && hasDiv(F) && size(F) <= 30 ? { kind: 'frac', F } : null;
          const p = poly(F);
          if (!p || p.length > 7 || size(F) > 40) return null;
          if (want === 'factor') return p.length >= 3 && p.length <= 4 ? { kind: 'factor', F } : null;
          return needsExpand(F) ? { kind: 'expand', F } : null;
        }
        if (tk.length > 3 && tk[0].k === 'id' && (tk[0].v === 'solve' || tk[0].v === 'diff') && tk[1].k === '(' && tk[tk.length - 1].k === ')') {
          let d = 0, end = -1;
          for (let j = 1; j < tk.length; j++) { if (tk[j].k === '(') d++; else if (tk[j].k === ')' && --d === 0) { end = j; break; } }
          if (end !== tk.length - 1) return null;
          kind = tk[0].v === 'diff' ? 'diff' : 'eq';
          const args = splitTop(tk.slice(2, -1), ',');
          if (args.length > 2 || (args.length === 2 && !(args[1].length === 1 && args[1][0].k === 'id' && args[1][0].v === 'x'))) return null;
          tk = args[0];
        }
        if (kind === 'diff') {
          if (tk.some((t) => t.k === '=' || t.k === ',')) return null;
          const F = parse(tk);
          return hasX(F) && size(F) <= 40 ? { kind, F } : null;
        }
        const sides = splitTop(tk, '=');
        if (sides.length !== 2 || !sides[0].length || !sides[1].length) return null;
        const L = parse(sides[0]), R = parse(sides[1]);
        return hasX(L) || hasX(R) ? { kind, L, R } : null;
      } catch (e) { if (e === STEPX) return null; throw e; }
    }
    // ---- polynomials in x: [c0, c1, c2, …] (exact), or null
    const ptrim = (p) => { while (p.length > 1 && qz(p[p.length - 1])) p.pop(); return p; };
    const padd = (p, q) => ptrim(Array.from({ length: Math.max(p.length, q.length) }, (_, k) => qa(p[k] || [0, 1], q[k] || [0, 1])));
    const pneg = (p) => p.map(qn);
    const pmul = (p, q) => { const r = Array.from({ length: p.length + q.length - 1 }, () => [0, 1]); p.forEach((a, j) => q.forEach((b, k) => { r[j + k] = qa(r[j + k], qm(a, b)); })); return ptrim(r); };
    const pscale = (p, c) => ptrim(p.map((a) => qm(a, c)));
    const pdiff = (p) => (p.length < 2 ? [[0, 1]] : ptrim(p.slice(1).map((c, k) => qm(c, [k + 1, 1]))));
    function poly(n) {
      switch (n.t) {
        case 'n': return [n.q];
        case 'x': return [[0, 1], [1, 1]];
        case 'add': { let p = [[0, 1]]; for (const t of n.a) { const q = poly(t); if (!q) return null; p = padd(p, q); } return p; }
        case 'neg': { const p = poly(n.a); return p && pneg(p); }
        case 'mul': case 'dot': { let p = [[1, 1]]; for (const t of n.a) { const q = poly(t); if (!q) return null; p = pmul(p, q); if (p.length > 7) return null; } return p; }
        case 'div': { const p = poly(n.a), q = poly(n.b); if (!p || !q || q.length !== 1 || qz(q[0])) return null; return pscale(p, qd([1, 1], q[0])); }
        case 'pow': {
          const p = poly(n.a);
          if (!p || n.b.t !== 'n' || n.b.q[1] !== 1 || Math.abs(n.b.q[0]) > 30) return null;
          const e = n.b.q[0];
          if (p.length === 1) { if (e < 0 && qz(p[0])) return null; let r = [1, 1]; for (let k = 0; k < Math.abs(e); k++) r = qm(r, p[0]); return [e < 0 ? qd([1, 1], r) : r]; }
          if (e < 0 || e > 6) return null;
          let r = [[1, 1]];
          for (let k = 0; k < e; k++) { r = pmul(r, p); if (r.length > 7) return null; }
          return r;
        }
        default: return null;
      }
    }
    // c xᵏ (c ≠ 0) with its sign in front: −x², −(5/2)x, 3
    function mono(c, k) {
      const xk = k === 0 ? null : k === 1 ? X() : Pow(X(), N(k));
      if (!xk) return N(c);
      if (qone(c)) return xk;
      if (c[0] === -1 && c[1] === 1) return Neg(xk);
      return c[0] < 0 ? Neg(Mul([N(qn(c)), xk])) : Mul([N(c), xk]);
    }
    function polyNode(p) {
      if (!p) throw STEPX; // ((2.0.0, 0-A-1) not a polynomial: no steps, never an error)
      const t = [];
      for (let k = p.length - 1; k >= 0; k--) if (!qz(p[k])) t.push(mono(p[k], k));
      return t.length ? Add(t) : N(0);
    }
    // ---- showing: as on the screen (show(n)) and as the history keeps it (show(n, true): typed again, it is worked out)
    const supOf = (k) => String(k).replace(/-/g, '⁻').replace(/\d/g, (d) => SUP[d]);
    const qtext = (q) => (q[0] < 0 ? '−' : '') + Math.abs(q[0]) + (q[1] === 1 ? '' : '/' + q[1]);
    const isEpow = (n) => n.t === 'pow' && (n.a.t === 'e' || (n.a.t === 'n' && hasX(n.b)));
    const fnLike = (n) => (n.t === 'fn' && n.f !== 'sqrt') || isEpow(n) || (n.t === 'pow' && n.a.t === 'fn');
    const PREC = { add: 1, neg: 2, mul: 3, div: 3, pow: 5 };
    const prec = (n) => PREC[n.t] || 9;
    // a term shown after " − " in a sum (its positive part), or null
    function negTerm(t) {
      if (t.t === 'neg') return t.a;
      if (t.t === 'n' && t.q[0] < 0) return N(qn(t.q));
      if (t.t === 'mul' && t.a[0].t === 'n' && t.a[0].q[0] < 0) { const f = t.a.slice(); f[0] = N(qn(f[0].q)); return qone(f[0].q) ? Mul(f.slice(1)) : Mul(f); }
      if (t.t === 'div') { const p = negTerm(t.a); return p ? Div(p, t.b) : null; }
      return null;
    }
    function sep(a, b, h) {
      const dot = h ? ' × ' : ' · ';
      if (b.t === 'I' || b.t === 'Iu') return ' ';
      if ((a.t === 'div' && !hasX(a)) || (b.t === 'div' && !hasX(b) && a.t !== 'x')) return ' × '; // ((1.22.0, 8) (2 / 3) × (9 / 4))
      if (a.t === 'D' || b.t === 'D') return dot;
      if (a.t === 'n') return b.t === 'n' || (b.t === 'pow' && b.a.t === 'n' && !hasX(b.b)) ? ' × ' : fnLike(b) && !isEpow(b) ? ' ' : '';
      if (fnLike(a)) return b.t === 'add' || b.t === 'neg' || (b.t === 'pow' && b.a.t === 'add') ? dot : ' ';
      if (fnLike(b)) return ' ';
      if (b.t === 'n') return ' × ';
      return '';
    }
    const simpleProd = (m) => m.a.length === 2 && m.a[0].t === 'n' && m.a[0].q[1] === 1 && (m.a[1].t === 'x' || (m.a[1].t === 'pow' && m.a[1].a.t === 'x'));
    function show(n, h) {
      const S = (m) => show(m, h), par = (m) => '(' + S(m) + ')';
      switch (n.t) {
        case 'n': return n.s || qtext(n.q);
        case 'x': return 'x';
        case 'u': return 'u';
        case 'pi': return 'π';
        case 'e': return 'e';
        case 'add': return n.a.map((t, k) => { if (k === 0) return S(t); const p = negTerm(t); return p ? ' − ' + (prec(p) <= 1 || p.t === 'neg' ? par(p) : S(p)) : ' + ' + S(t); }).join('');
        case 'neg': return '−' + (prec(n.a) <= 2 || (n.a.t === 'n' && n.a.q[0] < 0) ? par(n.a) : S(n.a));
        case 'mul': return n.a.map((f, k) => {
          const frac = f.t === 'n' && f.q[1] !== 1 && !f.s;
          const s = prec(f) <= 2 || f.t === 'div' || (f.t === 'n' && (k > 0 ? f.q[0] < 0 || frac : frac)) ? par(f) : S(f);
          return (k ? sep(n.a[k - 1], f, h) : '') + s;
        }).join('');
        case 'div': {
          const a = n.a, b = n.b;
          const sa = a.t === 'add' || a.t === 'neg' || a.t === 'div' || (a.t === 'mul' && (h || !simpleProd(a))) ? par(a) : S(a);
          const sb = b.t === 'add' || b.t === 'neg' || b.t === 'mul' || b.t === 'div' || (b.t === 'n' && (b.q[1] !== 1 || b.q[0] < 0)) ? par(b) : S(b);
          return sa + ' / ' + sb;
        }
        case 'pow': {
          const a = n.a, b = n.b;
          const sa = a.t === 'x' || a.t === 'u' || a.t === 'e' || a.t === 'pi' || (a.t === 'fn' && a.f !== 'sqrt') || (a.t === 'n' && a.q[0] >= 0 && a.q[1] === 1 && !a.s) ? S(a) : par(a);
          if (b.t === 'n' && b.q[1] === 1 && Math.abs(b.q[0]) < 10 && b.q[0] !== 1 && !(h && b.q[0] < 0)) return sa + supOf(b.q[0]);
          return sa + '^' + (b.t === 'x' || b.t === 'u' || (b.t === 'n' && b.q[1] === 1 && b.q[0] >= 0) ? S(b) : par(b));
        }
        case 'fn': return n.f === 'sqrt' ? '√' + (n.a.t === 'x' || n.a.t === 'u' || (n.a.t === 'n' && n.a.q[1] === 1 && n.a.q[0] >= 0) ? S(n.a) : par(n.a)) : n.f === 'abs' ? (h ? 'abs' + par(n.a) : '|' + S(n.a) + '|') : !h && n.a.t === 'fn' && n.a.f === 'abs' ? n.f + S(n.a) : n.f + par(n.a);
        case 'D': return h ? 'diff(' + S(n.a) + ')' : '(' + S(n.a) + ')′';
        case 'dot': return n.a.map((f) => (prec(f) <= 3 || f.t === 'dot' || (f.t === 'n' && (f.q[0] < 0 || (f.q[1] !== 1 && !f.s))) ? par(f) : S(f))).join(h ? ' × ' : ' · ');
        case 'I': case 'Iu': return '∫ ' + (n.a.t === 'add' || n.a.t === 'neg' || n.a.t === 'div' ? par(n.a) : S(n.a)) + (n.t === 'I' ? ' dx' : ' du');
      }
      throw STEPX;
    }
    // the engine's form, every operation in parentheses; x as a value (xv), and (…)′ as diff(…, x, 1, xv)
    function ev(n, xv) {
      const E = (m) => ev(m, xv);
      switch (n.t) {
        case 'n': return '(' + n.q[0] + (n.q[1] === 1 ? '' : '/' + n.q[1]) + ')';
        case 'x': return xv === null ? 'x' : '(' + xv + ')';
        case 'pi': return 'pi';
        case 'e': return 'e';
        case 'add': return '(' + n.a.map(E).join('+') + ')';
        case 'neg': return '(-' + E(n.a) + ')';
        case 'mul': case 'dot': return '(' + n.a.map(E).join('*') + ')';
        case 'div': return '(' + E(n.a) + '/' + E(n.b) + ')';
        case 'pow': return '(' + E(n.a) + '^' + E(n.b) + ')';
        case 'fn': return n.f + '(' + E(n.a) + ')';
        case 'D': return 'diff(' + ev(n.a, null) + ',x' + (xv === null ? '' : ',1,' + xv) + ')';
      }
      throw STEPX;
    }
    // ---- a line: { why, L, R } (an equation), { why, n } (an expression), or { why, text }; chk: how it is checked
    const eqLine = (why, L, R, more) => Object.assign({ why, L, R, chk: { k: 'eq' } }, more || {});
    const PROBLEM = () => tr('t.the-equation.09704d', 'The equation', '問題の式');
    const xIs = (list) => (list.length === 1 ? 'x = ' + list[0] : trf('t.x-or-x.a2318d', 'x = {0} or x = {1}', 'x = {0}, {1}', list[0], list[1]));
    // the terms c xᵏ of a side written as numbers, x, c x and x / c only (else null)
    function monoOf(t) {
      if (t.t === 'n') return { c: t.q, k: 0 };
      if (t.t === 'x') return { c: [1, 1], k: 1 };
      if (t.t === 'neg') { const m = monoOf(t.a); return m && { c: qn(m.c), k: m.k }; }
      if (t.t === 'mul' && t.a.length === 2 && t.a[0].t === 'n' && t.a[1].t === 'x') return { c: t.a[0].q, k: 1 };
      if (t.t === 'mul' && t.a.length === 2 && t.a[0].t === 'n' && t.a[1].t === 'pow' && t.a[1].a.t === 'x' && t.a[1].b.t === 'n' && t.a[1].b.q[1] === 1 && t.a[1].b.q[0] > 1) return { c: t.a[0].q, k: t.a[1].b.q[0] };
      if (t.t === 'pow' && t.a.t === 'x' && t.b.t === 'n' && t.b.q[1] === 1 && t.b.q[0] > 1) return { c: [1, 1], k: t.b.q[0] };
      if (t.t === 'div' && t.b.t === 'n' && !qz(t.b.q)) { const m = monoOf(t.a); return m && { c: qd(m.c, t.b.q), k: m.k }; }
      return null;
    }
    function flatSide(n) { const out = []; for (const t of (n.t === 'add' ? n.a : [n])) { const m = monoOf(t); if (!m) return null; out.push(m); } return out; }
    const termsOf = (p) => { const o = []; for (let k = p.length - 1; k >= 0; k--) if (!qz(p[k])) o.push({ c: p[k], k }); return o; };
    const sideNode = (ts) => (ts.length ? Add(ts.map((m) => mono(m.c, m.k))) : N(0));
    const sameTerms = (a, b) => a.length === b.length && a.every((m, j) => m.k === b[j].k && m.c[0] === b[j].c[0] && m.c[1] === b[j].c[1]);
    function linear(L, R) {
      const pL = poly(L), pR = poly(R), out = [eqLine(PROBLEM(), L, R)];
      let sl = flatSide(L), sr = flatSide(R), den = 1;
      for (const c of pL.concat(pR)) den = lcm(den, c[1]);
      if (den > 1) {
        sl = termsOf(pscale(pL, [den, 1])); sr = termsOf(pscale(pR, [den, 1]));
        out.push(eqLine(trf('t.multiply-both-sides-by-to.37abf6', 'Multiply both sides by {0} to clear the fractions', '両辺に {0} を掛けて分母をはらう', den), sideNode(sl), sideNode(sr)));
      } else if (!sl || !sr) {
        sl = termsOf(pL); sr = termsOf(pR);
        out.push(eqLine(tr('t.remove-the-parentheses-the.72d751', 'Remove the parentheses (the distributive law)', 'かっこを外す（分配法則）'), sideNode(sl), sideNode(sr)));
      }
      if (!sl.some((m) => m.k === 1) && sr.some((m) => m.k === 1)) {
        [sl, sr] = [sr, sl];
        out.push(eqLine(tr('t.swap-the-two-sides.d04360', 'Swap the two sides', '左辺と右辺を入れかえる'), sideNode(sl), sideNode(sr)));
      }
      const nl = sl.filter((m) => m.k === 1).concat(sr.filter((m) => m.k === 1).map((m) => ({ c: qn(m.c), k: 1 })));
      const nr = sr.filter((m) => m.k === 0).concat(sl.filter((m) => m.k === 0).map((m) => ({ c: qn(m.c), k: 0 })));
      if (!(sameTerms(nl, sl) && sameTerms(nr, sr))) out.push(eqLine(tr('t.move-the-x-terms-to-the-left.0063e4', 'Move the x terms to the left side and the numbers to the right side (a term that moves changes its sign)', '移項：x の項を左辺に、数を右辺に（移すと符号が変わる）'), sideNode(nl), sideNode(nr)));
      const a = nl.reduce((s, m) => qa(s, m.c), [0, 1]), b = nr.reduce((s, m) => qa(s, m.c), [0, 1]);
      if (nl.length > 1 || nr.length > 1) out.push(eqLine(tr('t.collect-the-terms.e7fd1f', 'Collect the terms', 'まとめる'), qz(a) ? N(0) : mono(a, 1), N(b)));
      if (qz(a)) {
        out.push(qz(b) ? { why: tr('t.x-is-gone-and-0-0-always.1f9ef2', 'x is gone and 0 = 0 always holds: every number is a solution', 'x が消えて 0 = 0 はいつも成り立つ：どんな数も解'), text: tr('t.every-number-x-is-a-solution.2f9ef3', 'Every number x is a solution', 'x はすべての数'), chk: { k: 'all' }, ans: true }
          : { why: trf('t.x-is-gone-and-0-never-holds.3f9e16', 'x is gone and 0 = {0} never holds', 'x が消えて 0 = {0} は成り立たない', qtext(b)), text: tr('t.no-solution.629ede', 'No solution', '解なし'), chk: { k: 'none' }, ans: true });
        return out;
      }
      const r = qd(b, a);
      if (!qone(a)) out.push(eqLine(a[0] === -1 && a[1] === 1 ? tr('t.multiply-both-sides-by-1.835ad8', 'Multiply both sides by −1', '両辺に −1 を掛ける') : trf('t.divide-both-sides-by.e98a83', 'Divide both sides by {0}', '両辺を {0} で割る', qtext(a)), X(), N(r)));
      out[out.length - 1].ans = true;
      out.push({ why: trf('t.check-put-x-into-the.fe413f', 'Check: put x = {0} into the equation', '確かめ：元の式に x = {0} を入れる', qtext(r)), text: '', chk: { k: 'check', x: ev(N(r), null) } });
      return out;
    }
    // ---- quadratic equations
    const isqrt = (n) => { const r = Math.round(Math.sqrt(n)); return r * r === n ? r : -1; };
    function sqfree(n) { let k = 1, m = n; for (let f = 2; f * f <= m; f++) while (m % (f * f) === 0) { m /= f * f; k *= f; } return [k, m]; }
    // √q of a rational q > 0 as shown and as the engine reads it: { text, e, rat } (rat: when it is rational)
    function rootOf(q) {
      const [k, m] = sqfree(q[0] * q[1]), c = Q(k, q[1]);
      if (m === 1) return { text: qtext(c), e: ev(N(c), null), rat: c };
      const s = '√' + m;
      return { text: (c[0] === 1 ? s : c[0] + s) + (c[1] === 1 ? '' : ' / ' + c[1]), e: '(' + c[0] + '*sqrt(' + m + ')/' + c[1] + ')', c, m };
    }
    function quadratic(L, R) {
      const P = padd(poly(L), pneg(poly(R)));
      const head = [eqLine(PROBLEM(), L, R)];
      const fl = flatSide(L);
      const std = R.t === 'n' && qz(R.q) && fl && fl.every((m, j) => j === 0 || m.k < fl[j - 1].k);
      if (!std) head.push(eqLine(tr('t.make-the-right-side-0-and.66d314', 'Make the right side 0 and collect the terms', '右辺を 0 にして整理する（展開・移項）'), polyNode(P), N(0)));
      let den = 1, g = 0;
      for (const c of P) den = lcm(den, c[1]);
      for (const c of pscale(P, [den, 1])) g = gcd(g, c[0]);
      let k = Q(den, g);
      if (P[2][0] < 0) k = qn(k);
      const Pn = pscale(P, k);
      if (!qone(k)) head.push(eqLine(k[1] === 1 ? (k[0] === -1 ? tr('t.multiply-both-sides-by-1.835ad8', 'Multiply both sides by −1', '両辺に −1 を掛ける') : trf('t.multiply-both-sides-by.f32910', 'Multiply both sides by {0}', '両辺に {0} を掛ける', qtext(k))) : k[0] === 1 ? trf('t.divide-both-sides-by.e98a83', 'Divide both sides by {0}', '両辺を {0} で割る', k[1]) : trf('t.multiply-both-sides-by.f32910', 'Multiply both sides by {0}', '両辺に {0} を掛ける', qtext(k)), polyNode(Pn), N(0)));
      const [c, b, a] = Pn.map((q) => q[0]);
      const D = qa(qm([b, 1], [b, 1]), qn(qm([4 * a, 1], [c, 1])))[0];
      const sD = D >= 0 ? isqrt(D) : -1;
      const methods = {};
      // factoring (when the solutions are rational)
      if (sD >= 0) {
        const r1 = Q(-b - sD, 2 * a), r2 = Q(-b + sD, 2 * a);
        const fac = (r) => (qz(r) ? X() : Add([r[1] === 1 ? X() : Mul([N(r[1]), X()]), N(-r[0])]));
        const lead = r1[1] * r2[1];
        if (a % lead === 0) {
          let f, why;
          const kf = a / lead > 1 ? [N(a / lead)] : [];
          if (D === 0) { f = Mul(kf.concat([Pow(fac(r1), N(2))])); why = tr('t.a-perfect-square-a-2ab-b-a-b.c4fbc4', 'A perfect square: a² ± 2ab + b² = (a ± b)²', '平方の形：a² ± 2ab + b² = (a ± b)²'); }
          else {
            const zero = qz(r1) ? r1 : qz(r2) ? r2 : null, other = zero === r1 ? r2 : r1;
            f = Mul(kf.concat(zero ? [X(), fac(other)] : [fac(r1), fac(r2)]));
            why = zero ? tr('t.take-out-the-common-factor-x.2e8f5b', 'Take out the common factor x', '共通因数 x でくくる')
              : b === 0 ? tr('t.a-difference-of-squares-a-b.cc31c8', 'A difference of squares: a² − b² = (a + b)(a − b)', '2 乗の差：a² − b² = (a + b)(a − b)')
                : a === 1 ? trf('t.two-numbers-that-multiply-to.1dc867', 'Two numbers that multiply to {0} and add up to {1}: {2} and {3}', 'かけて {0}、たして {1} になる 2 つの数は {2} と {3}', qtext([c, 1]), qtext([b, 1]), qtext(qn(r1)), qtext(qn(r2)))
                  : tr('t.factor-cross-multiplication.0e04e0', 'Factor (cross multiplication)', 'たすき掛けで因数分解する');
          }
          const ftext = (r) => show(qz(r) ? X() : fac(r)) + ' = 0';
          const rs = D === 0 ? [r1] : [r1, r2];
          methods.factor = [eqLine(why, f, N(0)),
            { why: D === 0 ? tr('t.a-square-is-0-only-when-its.490b2a', 'A square is 0 only when its base is 0', '2 乗して 0 になるのは 0 だけ') : tr('t.a-product-is-0-when-one-of.f833c0', 'A product is 0 when one of its factors is 0', 'かけて 0 なら、どちらかが 0'),
              text: D === 0 ? ftext(r1) : trf('t.or.d96658', '{0} or {1}', '{0} または {1}', ftext(r1), ftext(r2)), chk: { k: 'roots', r: rs.map((r) => ev(N(r), null)) } },
            { why: D === 0 ? tr('t.the-answer-a-double-root.1317e6', 'The answer (a double root)', '答え（重解）') : tr('t.the-answer.7011b1', 'The answer', '答え'), text: xIs(rs.map(qtext)), chk: { k: 'roots', r: rs.map((r) => ev(N(r), null)) }, ans: true }];
        }
      }
      // the quadratic formula, with the discriminant
      const F = [{ why: tr('t.the-coefficients-of-ax-bx-c.fadaab', 'The coefficients of ax² + bx + c = 0', 'ax² + bx + c = 0 の係数'), text: trf('t.a-b-c.6e0cf4', 'a = {0}, b = {1}, c = {2}', 'a = {0}, b = {1}, c = {2}', a, qtext([b, 1]), qtext([c, 1])), L: polyNode(Pn), R: N(0), chk: { k: 'eq' } }];
      const pb = (v) => (v < 0 ? '(' + qtext([v, 1]) + ')' : String(v));
      F.push({ why: tr('t.the-discriminant-d-b-4ac.b70227', 'The discriminant D = b² − 4ac', '判別式 D = b² − 4ac'), text: 'D = b² − 4ac = ' + pb(b) + '² − 4 × ' + a + ' × ' + pb(c) + ' = ' + qtext([D, 1]), chk: { k: 'val', e: '(' + b + ')^2-4*(' + a + ')*(' + c + ')', v: D } });
      F.push({ why: D > 0 ? tr('t.two-different-real-solutions.862bab', 'Two different real solutions', '異なる 2 つの実数解がある') : D === 0 ? tr('t.one-real-solution-a-double.a06775', 'One real solution (a double root)', '実数解は 1 つ（重解）') : tr('t.no-real-solution-two.99851d', 'No real solution (two solutions in the complex numbers)', '実数の解はない（複素数の範囲では 2 つの虚数解）'), text: D > 0 ? 'D > 0' : D === 0 ? 'D = 0' : 'D < 0', chk: { k: 'dep' } });
      const mb = -b, A2 = 2 * a;
      const rootE = (sg) => '((' + mb + ')' + sg + 'sqrt(' + D + '))/(' + A2 + ')';
      const both = { k: 'roots', r: [rootE('-'), rootE('+')] };
      const top = (rt) => (mb === 0 ? '±' + rt : qtext([mb, 1]) + ' ± ' + rt);
      if (D === 0) {
        F.push({ why: tr('t.the-quadratic-formula-x-b-2a.f822e6', 'The quadratic formula: x = −b / (2a) when D = 0', '解の公式：D = 0 なので x = −b / (2a)'), text: 'x = ' + qtext([mb, 1]) + ' / ' + A2, chk: { k: 'roots', r: [rootE('+')] } });
        const r = Q(mb, A2);
        if (r[1] !== A2 || r[0] !== mb) F.push({ why: tr('t.the-answer-a-double-root.1317e6', 'The answer (a double root)', '答え（重解）'), text: 'x = ' + qtext(r), chk: { k: 'roots', r: [ev(N(r), null)] } });
        else F[F.length - 1].why = tr('t.the-answer-a-double-root-x-b.71d05d', 'The answer (a double root): x = −b / (2a)', '答え（重解）：x = −b / (2a)');
      } else {
        const neg = D < 0, [kk, m] = sqfree(Math.abs(D));
        F.push({ why: tr('t.the-quadratic-formula-x-b-b.a14cb1', 'The quadratic formula x = (−b ± √(b² − 4ac)) / (2a)', '解の公式 x = (−b ± √(b² − 4ac)) / (2a) に入れる'), text: 'x = (' + top(neg ? '√(' + qtext([D, 1]) + ')' : '√' + D) + ') / ' + A2, chk: both });
        // k√m, as k√m i in the complex numbers (√(−8) = 2√2 i, √(−16) = 4i)
        const im = (co, mm) => { const s = mm === 1 ? (co === 1 && neg ? '' : String(co)) : (co === 1 ? '' : co) + '√' + mm; return neg ? s + (mm === 1 ? 'i' : ' i') : s; };
        const rt = im(kk, m);
        if (neg || kk > 1 || m === 1) F.push({ why: neg ? trf('t.in-the-complex-numbers.a48cd0', 'In the complex numbers: √({0}) = {1}', '複素数の範囲では √({0}) = {1}', qtext([D, 1]), rt) : m === 1 ? trf('t.work-out-the-square-root.1b34bd', 'Work out the square root: √{0} = {1}', '√ を計算する：√{0} = {1}', D, kk) : trf('t.simplify-the-square-root.beb271', 'Simplify the square root: √{0} = {1}', '√ を簡単にする：√{0} = {1}', D, rt), text: 'x = (' + top(rt) + ') / ' + A2, chk: both });
        if (m === 1 && !neg) {
          const r1 = Q(mb - kk, A2), r2 = Q(mb + kk, A2);
          F.push({ why: tr('t.work-out-each-solution.9ad5e3', 'Work out each solution', 'それぞれ計算する'), text: xIs([qtext(r1), qtext(r2)]), chk: { k: 'roots', r: [ev(N(r1), null), ev(N(r2), null)] } });
        } else {
          const gg = gcd(gcd(Math.abs(mb), kk), A2);
          if (gg > 1) {
            const P0 = mb / gg, K = kk / gg, A = A2 / gg, ir = im(K, m), t = P0 === 0 ? '±' + ir : qtext([P0, 1]) + ' ± ' + ir;
            F.push({ why: tr('t.reduce-the-fraction.98d561', 'Reduce the fraction', '約分する'), text: 'x = ' + (A === 1 ? t : '(' + t + ') / ' + A), chk: { k: 'roots', r: ['-', '+'].map((sg) => '((' + P0 + ')' + sg + '(' + K + ')*sqrt(' + (neg ? -m : m) + '))/(' + A + ')') } });
          }
        }
      }
      F[F.length - 1].ans = true;
      methods.formula = F;
      // completing the square
      const p = Q(b, a), q = Q(c, a), C = [];
      if (a !== 1) C.push(eqLine(trf('t.divide-both-sides-by.e98a83', 'Divide both sides by {0}', '両辺を {0} で割る', a), polyNode([q, p, [1, 1]]), N(0)));
      if (!qz(q)) C.push(eqLine(tr('t.move-the-number-term-to-the.583793', 'Move the number term to the right side', '数の項を右辺に移す'), polyNode([[0, 1], p, [1, 1]]), N(qn(q))));
      const hq = qd(p, [2, 1]), s = qa(qm(hq, hq), qn(q));
      if (!qz(p)) {
        const sq = Pow(N(qabs(hq)), N(2));
        C.push(eqLine(trf('t.add-half-of-the-coefficient.5ddfb7', 'Add (half of the coefficient of x)² = {0} to both sides', '両辺に（x の係数の半分）² = {0} を足す', show(sq)), Add([polyNode([[0, 1], p, [1, 1]]), sq]), qz(q) ? sq : Add([N(qn(q)), sq])));
        C.push(eqLine(tr('t.the-left-side-is-a-square.0fa7bf', 'The left side is a square', '左辺を (x + p)² の形にまとめる'), Pow(Add([X(), N(hq)]), N(2)), N(s)));
      }
      const xh = qz(hq) ? X() : Add([X(), N(hq)]), mh = qn(hq);
      const xhE = (sg, e) => '(' + ev(N(mh), null) + sg + e + ')';
      if (qz(s)) {
        C.push({ why: tr('t.a-square-is-0-only-when-its.490b2a', 'A square is 0 only when its base is 0', '2 乗して 0 になるのは 0 だけ'), text: show(xh) + ' = 0', chk: { k: 'roots', r: [ev(N(mh), null)] } });
        if (!qz(hq)) C.push({ why: tr('t.the-answer-a-double-root.1317e6', 'The answer (a double root)', '答え（重解）'), text: 'x = ' + qtext(mh), chk: { k: 'roots', r: [ev(N(mh), null)] } });
      } else {
        const neg = s[0] < 0, rt = rootOf(qabs(s));
        const rtText = !neg ? rt.text : rt.rat ? (rt.rat[1] === 1 ? (rt.rat[0] === 1 ? '' : rt.rat[0]) + 'i' : (rt.rat[0] === 1 ? '' : rt.rat[0]) + 'i / ' + rt.rat[1]) : rt.text.replace(/√(\d+)/, '√$1 i');
        const rtE = neg ? '(' + rt.e + '*i)' : rt.e;
        if (neg) C.push({ why: tr('t.no-real-number-has-a.de8626', 'No real number has a negative square: no real solution (in the complex numbers, i² = −1)', '2 乗して負になる実数はない：実数の解はない（複素数の範囲では i² = −1）'), text: show(Pow(xh, N(2))) + ' = ' + qtext(s) + ' < 0', chk: { k: 'dep' } });
        C.push({ why: trf('t.the-numbers-whose-square-is.6931ad', 'The numbers whose square is {0} are ±{1}', '2 乗して {0} になる数は ±{1}', qtext(s), rtText), text: show(xh) + ' = ±' + rtText, chk: { k: 'roots', r: [xhE('-', rtE), xhE('+', rtE)] } });
        if (!qz(hq)) C.push({ why: tr('t.move-the-number-to-the-right.f9a58f', 'Move the number to the right side', '数を右辺に移す'), text: 'x = ' + qtext(mh) + ' ± ' + rtText, chk: { k: 'roots', r: [xhE('-', rtE), xhE('+', rtE)] } });
        if (rt.rat && !neg) {
          const r1 = qa(mh, qn(rt.rat)), r2 = qa(mh, rt.rat);
          C.push({ why: tr('t.work-out-each-solution.9ad5e3', 'Work out each solution', 'それぞれ計算する'), text: xIs([qtext(r1), qtext(r2)]), chk: { k: 'roots', r: [ev(N(r1), null), ev(N(r2), null)] } });
        } else if (!qz(hq) && (mh[1] !== 1 || (rt.c && rt.c[1] !== 1))) {
          // over one denominator: −1/2 ± √5 / 2 = (−1 ± √5) / 2
          const dd = lcm(mh[1], rt.rat ? rt.rat[1] : rt.c[1]), P0 = mh[0] * dd / mh[1];
          const co = rt.rat ? rt.rat[0] * dd / rt.rat[1] : rt.c[0] * dd / rt.c[1];
          const g2 = gcd(gcd(Math.abs(P0), co), dd), P1 = P0 / g2, K = co / g2, A = dd / g2;
          const ir = (rt.rat ? (K === 1 ? '' : K) : (K === 1 ? '' : K) + '√' + rt.m) + (neg ? 'i' : '') || '1';
          const t = (P1 === 0 ? '±' : qtext([P1, 1]) + ' ± ') + (neg && !rt.rat ? ir.replace(/√(\d+)i/, '√$1 i') : ir);
          C.push({ why: tr('t.write-it-over-one.5bd096', 'Write it over one denominator', '分母をそろえる'), text: 'x = ' + (A === 1 ? t : '(' + t + ') / ' + A), chk: { k: 'roots', r: ['-', '+'].map((sg) => '((' + P1 + ')' + sg + '(' + K + ')' + (rt.rat ? '' : '*sqrt(' + rt.m + ')') + (neg ? '*i' : '') + ')/(' + A + ')') } });
        }
      }
      C[C.length - 1].ans = true;
      methods.complete = C;
      return { head, methods, order: ['factor', 'formula', 'complete'].filter((m) => methods[m]) };
    }
    // ---- derivatives
    const isConst = (n) => !hasX(n);
    // a function whose derivative is in the table: x, xⁿ, sin x, cos x, tan x, ln x, √x, eˣ, aˣ, a constant times one of them,
    // and (inside another rule) a polynomial
    function basicOf(u, top) {
      if (isConst(u)) return true;
      if (u.t === 'x') return true;
      if (u.t === 'pow' && u.a.t === 'x' && isConst(u.b)) return true;
      if (u.t === 'pow' && isConst(u.a) && u.b.t === 'x') return true;
      if (u.t === 'fn' && u.a.t === 'x') return true;
      if (u.t === 'neg') return basicOf(u.a, top);
      if (u.t === 'mul') { const v = u.a.filter((f) => !isConst(f)); return v.length === 1 && basicOf(v[0], top) && !(top && v[0].t === 'add'); }
      if (u.t === 'div' && isConst(u.b)) return basicOf(u.a, top);
      if (!top) { const p = poly(u); if (p) return true; }
      return false;
    }
    // the derivative of such a function
    function basic(u) {
      if (isConst(u)) return N(0);
      if (u.t === 'x') return N(1);
      if (u.t === 'pow' && u.a.t === 'x') { const n = u.b; if (n.t === 'n') return qz(qa(n.q, [-1, 1])) ? N(n.q) : Mul([N(n.q), Pow(X(), N(qa(n.q, [-1, 1])))]); return Mul([n, Pow(X(), Add([n, N(-1)]))]); }
      if (u.t === 'pow') return u.a.t === 'e' ? u : Mul([u, Fn('ln', u.a)]);
      if (u.t === 'fn') return { sin: () => Fn('cos', X()), cos: () => Neg(Fn('sin', X())), tan: () => Div(N(1), Pow(Fn('cos', X()), N(2))), ln: () => Div(N(1), X()), sqrt: () => Div(N(1), Mul([N(2), Fn('sqrt', X())])) }[u.f]();
      if (u.t === 'neg') return Neg(basic(u.a));
      if (u.t === 'mul') return Mul(u.a.map((f) => (isConst(f) ? f : basic(f))));
      if (u.t === 'div') return Div(basic(u.a), u.b);
      const p = poly(u);
      if (p) return polyNode(pdiff(p));
      throw STEPX;
    }
    const CHAIN = { sin: ['sin u', 'cos u'], cos: ['cos u', '−sin u'], tan: ['tan u', '1 / cos(u)²'], ln: ['ln u', '1 / u'], sqrt: ['√u', '1 / (2√u)'] };
    const chainWhy = (o, v) => trf('t.the-chain-rule-u-with-u.ad0b80', 'The chain rule: ({0})′ = {1} · u′, with u = {2}', '合成関数の微分：({0})′ = {1} · u′（u = {2}）', o[0], o[1], show(v));
    function rule(u) {
      if (u.t === 'add') return [Add(u.a.map((t) => { const p = negTerm(t); return p ? Neg(Dv(p)) : Dv(t); })), tr('t.sum-and-difference-f-g-f-g.b9a429', 'Sum and difference: (f ± g)′ = f′ ± g′', '和・差の微分：(f ± g)′ = f′ ± g′')];
      if (u.t === 'neg') return [Neg(Dv(u.a)), tr('t.a-constant-factor-c-f-c-f.d3ab6d', 'A constant factor: (c f)′ = c f′', '定数倍：(c f)′ = c f′')];
      if (u.t === 'mul') {
        const c = u.a.filter(isConst), v = u.a.filter((f) => !isConst(f));
        if (c.length) return [Mul(c.concat([Dv(Mul(v))])), tr('t.a-constant-factor-c-f-c-f.d3ab6d', 'A constant factor: (c f)′ = c f′', '定数倍：(c f)′ = c f′')];
        const f = v[0], g = Mul(v.slice(1));
        return [Add([Mul([Dv(f), g]), Mul([f, Dv(g)])]), tr('t.the-product-rule-f-g-f-g-f-g.6b0f4a', 'The product rule: (f g)′ = f′ g + f g′', '積の微分：(f g)′ = f′ g + f g′')];
      }
      if (u.t === 'div') {
        if (isConst(u.b)) return [Div(Dv(u.a), u.b), tr('t.a-constant-factor-f-c-f-c.85845b', 'A constant factor: (f / c)′ = f′ / c', '定数倍：(f / c)′ = f′ / c')];
        if (isConst(u.a)) return [Neg(Div(u.a.t === 'n' && qone(u.a.q) ? Dv(u.b) : Mul([u.a, Dv(u.b)]), Pow(u.b, N(2)))), tr('t.the-reciprocal-1-g-g-g.9cfd41', 'The reciprocal: (1 / g)′ = −g′ / g²', '逆数の微分：(1 / g)′ = −g′ / g²')];
        return [Div(Add([Mul([Dv(u.a), u.b]), Neg(Mul([u.a, Dv(u.b)]))]), Pow(u.b, N(2))), tr('t.the-quotient-rule-f-g-f-g-f.d90e7a', 'The quotient rule: (f / g)′ = (f′ g − f g′) / g²', '商の微分：(f / g)′ = (f′ g − f g′) / g²')];
      }
      if (u.t === 'pow') {
        if (!isConst(u.a) && isConst(u.b)) {
          const n = u.b, n1 = n.t === 'n' ? N(qa(n.q, [-1, 1])) : Add([n, N(-1)]);
          const pw = n1.t === 'n' && qone(n1.q) ? u.a : Pow(u.a, n1);
          return [Mul([n, pw, Dv(u.a)]), chainWhy([show(Pow(U, n)), show(Mul([n, n1.t === 'n' && qone(n1.q) ? U : Pow(U, n1)]))], u.a)];
        }
        if (isConst(u.a) && !isConst(u.b)) {
          if (u.a.t === 'e') return [Mul([u, Dv(u.b)]), chainWhy(['e^u', 'e^u'], u.b)];
          return [Mul([u, Fn('ln', u.a), Dv(u.b)]), chainWhy([show(Pow(u.a, U)), show(Mul([Pow(u.a, U), Fn('ln', u.a)]))], u.b)];
        }
        throw STEPX;
      }
      if (u.t === 'fn' && CHAIN[u.f]) {
        const v = u.a;
        const r = { sin: () => Mul([Fn('cos', v), Dv(v)]), cos: () => Neg(Mul([Fn('sin', v), Dv(v)])), tan: () => Div(Dv(v), Pow(Fn('cos', v), N(2))), ln: () => Div(Dv(v), v), sqrt: () => Div(Dv(v), Mul([N(2), Fn('sqrt', v)])) }[u.f]();
        return [r, chainWhy(CHAIN[u.f], v)];
      }
      throw STEPX;
    }
    function mapKids(m, g) {
      switch (m.t) {
        case 'add': return Add(m.a.map(g));
        case 'mul': return Mul(m.a.map(g));
        case 'neg': return Neg(g(m.a));
        case 'div': return Div(g(m.a), g(m.b));
        case 'pow': return Pow(g(m.a), g(m.b));
        case 'fn': return Fn(m.f, g(m.a));
        case 'dot': return Dot(m.a.map(g));
        case 'I': return Ig(g(m.a));
        case 'Iu': return Iu(g(m.a), m.g);
        default: return m;
      }
    }
    // the first (…)′ that needs a rule, with the rule applied
    function stepRule(n) {
      let why = null;
      const go = (m, root) => {
        if (why) return m;
        if (m.t === 'D') { if (basicOf(m.a, root)) return m; const [r, w] = rule(m.a); why = w; return r; }
        return mapKids(m, (k) => go(k, false));
      };
      const out = go(n, true);
      return why ? [out, why] : null;
    }
    function stepBasic(n) {
      const used = [];
      const go = (m) => {
        if (m.t === 'D') { const r = tidy(basic(m.a)); const f = show(m) + ' = ' + show(r); if (used.indexOf(f) < 0) used.push(f); return r; }
        return mapKids(m, go);
      };
      return [go(n), used];
    }
    // ---- tidying: 1 × and + 0 left out, the numbers of a product together in front, x · x² = x³, the number of a fraction
    // in front (2x / (2√u) = x / √u); and (tidy(n, true)) the sums that are polynomials written out (x − 1 − (x + 1) = −2)
    const ORDER = (f) => (f.t === 'n' ? 0 : f.t === 'pi' || f.t === 'e' ? 0.5 : f.t === 'x' || (f.t === 'pow' && f.a.t === 'x') ? 1 : f.t === 'add' || (f.t === 'pow' && f.a.t === 'add') ? 2 : isEpow(f) ? 3 : f.t === 'fn' || f.t === 'pow' ? 4 : 5);
    function coefOf(n) { // [number, rest or null]
      if (n.t === 'n') return [n.q, null];
      if (n.t === 'neg') { const [c, r] = coefOf(n.a); return [qn(c), r]; }
      if (n.t === 'mul' && n.a[0].t === 'n') return [n.a[0].q, Mul(n.a.slice(1))];
      return [[1, 1], n];
    }
    const withCoef = (c, r) => (!r ? N(c) : qone(c) ? r : c[0] === -1 && c[1] === 1 ? Neg(r) : c[0] < 0 ? Neg(Mul([N(qn(c)), r])) : Mul([N(c), r]));
    function tidy(n, full) {
      const T = (m) => tidy(m, full);
      switch (n.t) {
        case 'neg': { const a = T(n.a); if (a.t === 'neg') return a.a; if (a.t === 'n') return N(qn(a.q)); return Neg(a); }
        case 'add': {
          let ts = Add(n.a.map(T));
          ts = ts.t === 'add' ? ts.a : [ts];
          // (+ 0 left out; the numbers added up only when the sum is tidied in full, x − 1 − (x + 1) stays as it is)
          let rest = ts.filter((t) => !(t.t === 'n' && qz(t.q)));
          if (full) {
            let k = [0, 1];
            const o = [];
            for (const t of rest) { if (t.t === 'n') k = qa(k, t.q); else o.push(t); }
            if (!qz(k)) o.push(N(k));
            rest = o;
            // (the terms that are polynomials, added up and written out, in front)
            const pi = rest.map(poly), idx = pi.map((p, j) => (p ? j : -1)).filter((j) => j >= 0);
            if (idx.length >= 2) {
              let s = [[0, 1]];
              for (const j of idx) s = padd(s, pi[j]);
              const pn = polyNode(s), out = (pn.t === 'n' && qz(pn.q) ? [] : [pn]).concat(rest.filter((t, j) => idx.indexOf(j) < 0));
              return out.length === 0 ? N(0) : out.length === 1 ? out[0] : Add(out);
            }
          }
          return rest.length === 0 ? N(0) : rest.length === 1 ? rest[0] : Add(rest);
        }
        case 'mul': {
          let fs = Mul(n.a.map(T));
          fs = fs.t === 'mul' ? fs.a : [fs];
          let c = [1, 1], xp = null;
          const rest = [];
          for (let j = 0; j < fs.length; j++) {
            let f = fs[j];
            while (f.t === 'neg') { c = qn(c); f = f.a; }
            if (f.t === 'mul') { fs.splice(j + 1, 0, ...f.a); continue; }
            if (f.t === 'n') { c = qm(c, f.q); continue; }
            if (f.t === 'x' || (f.t === 'pow' && f.a.t === 'x' && f.b.t === 'n')) { const e = f.t === 'x' ? [1, 1] : f.b.q; xp = xp ? qa(xp, e) : e; continue; }
            rest.push(f);
          }
          if (qz(c)) return N(0);
          if (xp && !qz(xp)) rest.push(qone(xp) ? X() : Pow(X(), N(xp)));
          rest.sort((p, q) => ORDER(p) - ORDER(q));
          return withCoef(c, rest.length ? (rest.length === 1 ? rest[0] : Mul(rest)) : null);
        }
        case 'div': {
          let a = T(n.a), b = T(n.b);
          if (a.t === 'n' && qz(a.q)) return N(0);
          if (b.t === 'n') return T(Mul([N(qd([1, 1], b.q)), a]));
          const [ca, ra] = coefOf(a), [cb, rb] = coefOf(b), c = qd(ca, cb);
          const num = ra ? (Math.abs(c[0]) === 1 ? ra : Mul([N(Math.abs(c[0])), ra])) : N(Math.abs(c[0]));
          const den = c[1] === 1 ? rb : Mul([N(c[1]), rb]);
          const d = Div(T(num), T(den));
          return c[0] < 0 ? Neg(d) : d;
        }
        case 'pow': {
          const a = T(n.a), b = T(n.b);
          if (b.t === 'n' && qone(b.q)) return a;
          if (b.t === 'n' && qz(b.q)) return N(1);
          if (a.t === 'n' && b.t === 'n' && b.q[1] === 1 && Math.abs(b.q[0]) < 12) { const p = poly(Pow(a, b)); if (p) return N(p[0]); }
          return Pow(a, b);
        }
        case 'fn': return Fn(n.f, T(n.a));
        case 'dot': return T(Mul(n.a));
        default: return n;
      }
    }
    function deriv(F) {
      let cur = Dv(F);
      const out = [{ why: tr('t.the-derivative-to-find.1d7543', 'The derivative to find', '求める導関数'), n: cur, chk: { k: 'd' } }];
      for (let guard = 0; hasD(cur); guard++) {
        if (guard > 14) throw STEPX;
        const r = stepRule(cur);
        if (r) { cur = r[0]; out.push({ why: r[1], n: cur, chk: { k: 'd' } }); continue; }
        const [b, used] = stepBasic(cur);
        cur = tidy(b);
        out.push({ why: trf('t.the-table-of-derivatives.25259d', 'The table of derivatives: {0}', '基本の微分：{0}', used.join(tr('t.x.d2d586', '; ', '、'))), n: cur, chk: { k: 'd' } });
      }
      const fin = tidy(tidy(cur, true), true);
      if (show(fin) !== show(cur)) out.push({ why: tr('t.simplify.965a00', 'Simplify', '整理する'), n: fin, chk: { k: 'd' } });
      out[out.length - 1].ans = true;
      return out;
    }
    // ---- (1.22.0, 8, the owner's request of 12-05) more steps: fractions (a common denominator, reducing), expanding and factoring
    // polynomials, and simple integrals (polynomials, the basic functions, a substitution u = ax + b, integration by parts). Every line
    // is checked with the engine as before (a fraction: its value; a polynomial: its values at five x; an integral: the derivative of
    // the line at three x against the function under ∫); what cannot be written is not written.
    // a subtree put in the place of another (found by identity)
    function swapIn(root, target, by) { if (root === target) return by; return mapKids(root, (k) => swapIn(k, target, by)); }
    const subNode = (n, t, by) => (n.t === t ? by : mapKids(n, (k) => subNode(k, t, by)));
    // the lines of the working of one part of an expression: each step shown in the whole expression (base: the expression before)
    function inWhole(out, base, target, steps, chk) {
      let last = base;
      for (const [why, by] of steps) { last = swapIn(base, target, by); out.push({ why, n: last, chk: Object.assign({}, chk) }); }
      return last;
    }
    // -- fractions: numbers, + − × ÷ and parentheses, with a fraction in them
    const isInt = (n) => n.t === 'n' && n.q[1] === 1 && !n.s;
    const fracLit = (n) => isInt(n) || (n.t === 'div' && isInt(n.a) && isInt(n.b) && n.b.q[0] > 0 && n.a.q[0] >= 0) || (n.t === 'neg' && fracLit(n.a));
    function numDen(n) { if (isInt(n)) return [n.q[0], 1]; if (n.t === 'neg') { const [a, b] = numDen(n.a); return [-a, b]; } return [n.a.q[0], n.b.q[0]]; }
    function frac(a, b) { if (b < 0) { a = -a; b = -b; } if (b === 1) return N(a); const d = Div(N(Math.abs(a)), N(b)); return a < 0 ? Neg(d) : d; }
    function fracOk(n) {
      if (n.t === 'n') return isInt(n);
      if (n.t === 'add' || n.t === 'mul' || n.t === 'neg' || n.t === 'div') return kids(n).every(fracOk);
      return false;
    }
    const hasDiv = (n) => n.t === 'div' || kids(n).some(hasDiv);
    // ((2 / 3) × 9) / 4, as the engine reads 2/3 × 9/4, written (2 / 3) × (9 / 4) (the same value)
    function fracNorm(n) {
      const m = mapKids(n, fracNorm);
      if (m.t === 'div' && isInt(m.b) && m.a.t === 'mul' && isInt(m.a.a[m.a.a.length - 1])) return Mul(m.a.a.slice(0, -1).concat([Div(m.a.a[m.a.a.length - 1], m.b)]));
      return m;
    }
    function fracSteps(E0) {
      const E = fracNorm(E0);
      const out = [{ why: tr('t.the-expression.682f2a', 'The expression', '問題の式'), n: E, chk: { k: 'same' } }];
      let cur = E;
      for (let guard = 0; !fracLit(cur); guard++) {
        if (guard > 12) throw STEPX;
        let t = null;
        const find = (n) => { if (t) return; for (const k of kids(n)) find(k); if (!t && !fracLit(n) && kids(n).every(fracLit)) t = n; };
        find(cur);
        if (!t) throw STEPX;
        const steps = [];
        if (t.t === 'add') {
          const nd = t.a.map(numDen), L = nd.reduce((m, [, d]) => lcm(m, d), 1);
          if (L === 1) steps.push([tr('t.work-out-the-sum.e1b504', 'Work out the sum', '計算する'), N(nd.reduce((s0, [a]) => s0 + a, 0))]);
          else {
            if (!nd.every(([, d]) => d === L)) steps.push([trf('t.write-the-fractions-over-the.67a4d2', 'Write the fractions over the common denominator {0}', '通分する：分母を {0} にそろえる', L), Add(nd.map(([a, d]) => frac(a * (L / d), L)))]);
            const top = nd.reduce((s0, [a, d]) => s0 + a * (L / d), 0);
            steps.push([nd.some(([a]) => a < 0) ? tr('t.add-and-subtract-the.fbf38a', 'Add and subtract the numerators', '分子どうしを計算する') : tr('t.add-the-numerators.1da3b2', 'Add the numerators', '分子どうしを足す'), frac(top, L)]);
            const g = gcd(Math.abs(top), L);
            if (g > 1) steps.push([trf('t.reduce-divide-the-numerator.6bdc9c', 'Reduce: divide the numerator and the denominator by {0}', '約分：分子と分母を {0} で割る', g), frac(top / g, L / g)]);
          }
        } else if (t.t === 'mul') {
          const nd = t.a.map(numDen), a = nd.reduce((m, [x]) => m * x, 1), b = nd.reduce((m, [, y]) => m * y, 1);
          if (!Number.isSafeInteger(a) || !Number.isSafeInteger(b) || Math.abs(a) > 1e7 || b > 1e7) throw STEPX;
          if (b === 1) steps.push([tr('t.work-out-the-product.5164b4', 'Work out the product', '計算する'), N(a)]);
          else {
            const tops = nd.map(([x]) => N(Math.abs(x))), bots = nd.filter(([, y]) => y !== 1).map(([, y]) => N(y));
            const f = Div(tops.length > 1 ? Mul(tops) : tops[0], bots.length > 1 ? Mul(bots) : bots[0]);
            steps.push([tr('t.multiply-the-numerators.c30380', 'Multiply the numerators together and the denominators together', '分子どうし、分母どうしを掛ける'), a < 0 ? Neg(f) : f]);
            steps.push([tr('t.work-out-the-products.049a50', 'Work out the products', '計算する'), frac(a, b)]);
            const g = gcd(Math.abs(a), b);
            if (g > 1) steps.push([trf('t.reduce-divide-the-numerator.6bdc9c', 'Reduce: divide the numerator and the denominator by {0}', '約分：分子と分母を {0} で割る', g), frac(a / g, b / g)]);
          }
        } else if (t.t === 'div') {
          const [c, d] = numDen(t.b);
          if (c === 0) throw STEPX;
          if (isInt(t.a) && isInt(t.b)) steps.push([tr('t.a-division-as-a-fraction.497c77', 'A division as a fraction', '割り算を分数にする'), frac(t.a.q[0], t.b.q[0])]);
          else steps.push([tr('t.dividing-by-a-fraction-is.e03326', 'Dividing by a fraction is multiplying by its reciprocal', '分数で割るのは、逆数を掛けること'), Mul([t.a, frac(d, c)])]);
        } else throw STEPX;
        cur = inWhole(out, cur, t, steps, { k: 'same' });
      }
      const [a, b] = numDen(cur), g = gcd(Math.abs(a), b);
      if (g > 1) { cur = frac(a / g, b / g); out.push({ why: trf('t.reduce-divide-the-numerator.6bdc9c', 'Reduce: divide the numerator and the denominator by {0}', '約分：分子と分母を {0} で割る', g), n: cur, chk: { k: 'same' } }); }
      if (out.length < 2) return null;
      out[out.length - 1].ans = true;
      return out;
    }
    // -- expanding: products and powers of sums opened, one at a time, then the like terms collected
    const openable = (n) => (n.t === 'mul' && n.a.some((f) => f.t === 'add' || (f.t === 'pow' && f.a.t === 'add'))) || (n.t === 'pow' && n.a.t === 'add' && n.b.t === 'n' && n.b.q[1] === 1 && n.b.q[0] >= 2);
    function needsExpand(F) { let o = false; const go = (n) => { if (openable(n)) o = true; kids(n).forEach(go); }; go(F); return o; }
    const termList = (S0) => (S0.t === 'add' ? S0.a : [S0]);
    function openOne(t) {
      const tidyOne = (x) => { const p = poly(x); return p ? polyNode(p) : tidy(x); };
      const tidyAdd = (A) => Add(termList(A).map(tidyOne));
      const collect = (n) => polyNode(poly(n));
      const steps = [];
      if (t.t === 'pow') {
        const k = t.b.q[0], S0 = t.a, ts = termList(S0);
        if (k === 2 && ts.length === 2) {
          const p = ts[0], q = ts[1], r = negTerm(q);
          steps.push(r ? [tr('t.a-b-a-2ab-b.32102f', '(a − b)² = a² − 2ab + b²', '(a − b)² = a² − 2ab + b²'), Add([Pow(p, N(2)), Neg(Dot([N(2), p, r])), Pow(r, N(2))])]
            : [tr('t.a-b-a-2ab-b.53f3e2', '(a + b)² = a² + 2ab + b²', '(a + b)² = a² + 2ab + b²'), Add([Pow(p, N(2)), Dot([N(2), p, q]), Pow(q, N(2))])]);
          steps.push([tr('t.work-out-each-term.0919d6', 'Work out each term', 'それぞれの項を計算する'), tidyAdd(steps[0][1])]);
        } else if (k === 2) steps.push([tr('t.a-square-is-the-sum-times.31349d', 'A square is the sum times itself', '2 乗は同じ式を 2 回掛けること'), Mul([S0, S0])]);
        else steps.push([trf('t.write-the-power-as-a-square.04073e', 'Write the power {0} as a square times the rest', '{0} 乗を、2 乗と残りの積にする', k), Mul([Pow(S0, N(2)), k === 3 ? S0 : Pow(S0, N(k - 2))])]);
        const last = steps[steps.length - 1][1];
        if (last.t !== 'mul' && show(collect(t)) !== show(last)) steps.push([tr('t.collect-like-terms.a98a0e', 'Collect like terms', '同類項をまとめる'), collect(t)]);
        return steps;
      }
      // a product: the first factor that is a sum with the factor beside it (a power of a sum is opened first)
      const fs = t.a, pi = fs.findIndex((f) => f.t === 'pow' && f.a.t === 'add');
      if (pi >= 0) return openOne(fs[pi]).map(([w, by]) => [w, Mul(fs.map((f, j) => (j === pi ? by : f)))]);
      const i = fs.findIndex((f) => f.t === 'add');
      const j = fs.findIndex((f, m) => m !== i && f.t === 'add');
      // ((2.0.0, 0-A-1, the review of 12-06) a third sum and more are not a monomial: they stay as they are while the first two are
      // multiplied, (x − 1)(x + 1)(x + 2) = (x² − 1)(x + 2), and are opened in the next steps; until then they went into "others", and
      // poly(c × A) was null, so that the steps threw a TypeError, at every start too when that line was the last one)
      const isSum = (f) => f.t === 'add';
      const consts = fs.filter((f, m) => m !== i && m !== j && !isSum(f) && !hasX(f)), others = fs.filter((f, m) => m !== i && m !== j && !isSum(f) && hasX(f));
      const rest = fs.filter((f, m) => m !== i && m !== j && isSum(f));
      const keep = (core) => Mul(consts.concat([core], others, rest));
      if (j < 0) {
        // a number or a monomial times one sum: each term of the sum
        const c = Mul(fs.filter((f, m) => m !== i)), A = fs[i];
        steps.push([tr('t.multiply-each-term-in-the.3ce74b', 'Multiply each term in the parentheses (the distributive law)', 'かっこの中の各項に掛ける（分配法則）'), Add(termList(A).map((x) => { const r = negTerm(x); return r ? Neg(Dot([c, r])) : Dot([c, x]); }))]);
        steps.push([tr('t.work-out-each-term.0919d6', 'Work out each term', 'それぞれの項を計算する'), tidyAdd(steps[0][1])]);
        if (show(collect(t)) !== show(steps[1][1])) steps.push([tr('t.collect-like-terms.a98a0e', 'Collect like terms', '同類項をまとめる'), collect(t)]);
        return steps;
      }
      if (consts.length || others.length) {
        // (a number or a monomial with two sums: multiplied into the first sum first, x(x + 2)(x − 1) = (x² + 2x)(x − 1))
        const c = Mul(consts.concat(others)), A = fs[i], B = fs[j];
        const with2 = (core) => Mul([core, B].concat(rest));
        steps.push([tr('t.multiply-into-the-first.254647', 'Multiply into the first parentheses (the distributive law)', '最初のかっこに掛ける（分配法則）'), with2(Add(termList(A).map((x) => { const r = negTerm(x); return r ? Neg(Dot([c, r])) : Dot([c, x]); })))]);
        steps.push([tr('t.work-out-each-term.0919d6', 'Work out each term', 'それぞれの項を計算する'), with2(polyNode(poly(Mul([c, A]))))]);
        return steps;
      }
      const A = fs[i], B = fs[j], ta = termList(A), tb = termList(B);
      const AB = Mul([A, B]);
      if (ta.length === 2 && tb.length === 2 && show(ta[0]) === show(tb[0]) && ((negTerm(ta[1]) && show(negTerm(ta[1])) === show(tb[1])) || (negTerm(tb[1]) && show(negTerm(tb[1])) === show(ta[1])))) {
        const b = negTerm(ta[1]) || ta[1];
        steps.push([tr('t.a-b-a-b-a-b.f361b4', '(a + b)(a − b) = a² − b²', '(a + b)(a − b) = a² − b²'), keep(Add([Pow(ta[0], N(2)), Neg(Pow(b, N(2)))]))]);
        steps.push([tr('t.work-out-each-term.0919d6', 'Work out each term', 'それぞれの項を計算する'), keep(tidyAdd(Add([Pow(ta[0], N(2)), Neg(Pow(b, N(2)))])))]);
      } else {
        const prods = [];
        for (const x of ta) for (const y of tb) {
          const rx = negTerm(x), ry = negTerm(y), sg = !!rx !== !!ry;
          prods.push({ d: Dot([x, y]), m: sg ? Neg(Mul([rx || x, ry || y])) : Mul([rx || x, ry || y]) });
        }
        steps.push([tr('t.multiply-each-term-by-each.9be164', 'Multiply each term by each term (the distributive law)', '各項を、それぞれの項に掛ける（分配法則）'), keep(Add(prods.map((q) => q.d)))]);
        steps.push([tr('t.work-out-each-product.7cacb4', 'Work out each product', 'それぞれの積を計算する'), keep(Add(prods.map((q) => tidyOne(q.m))))]);
      }
      const coll = keep(collect(AB));
      if (show(coll) !== show(steps[steps.length - 1][1])) steps.push([tr('t.collect-like-terms.a98a0e', 'Collect like terms', '同類項をまとめる'), coll]);
      return steps;
    }
    function expandSteps(F) {
      const P = poly(F);
      if (!P || P.length < 2 || P.length > 7) throw STEPX;
      const out = [{ why: tr('t.the-expression.682f2a', 'The expression', '問題の式'), n: F, chk: { k: 'f' } }];
      let cur = F;
      for (let guard = 0; guard < 12; guard++) {
        let t = null;
        const find = (n) => { if (t) return; for (const k of kids(n)) find(k); if (!t && openable(n)) t = n; };
        find(cur);
        if (!t) break;
        cur = inWhole(out, cur, t, openOne(t), { k: 'f' });
      }
      const fin = polyNode(P);
      if (show(fin) !== show(cur)) out.push({ why: tr('t.remove-the-parentheses-and.d02dfb', 'Remove the parentheses and collect like terms', 'かっこを外して同類項をまとめる'), n: fin, chk: { k: 'f' } });
      if (out.length < 2) return null;
      out[out.length - 1].ans = true;
      return out;
    }
    // -- factoring: a common factor, then a quadratic (the forms and the two numbers) or a cubic (the sum or difference of two cubes,
    // or a root found by the factor theorem); integer coefficients, degree 2 or 3
    const linFac = (r) => (qz(r) ? X() : Add([r[1] === 1 ? X() : Mul([N(r[1]), X()]), N(-r[0])]));
    function quadFactors(c, b, a) { // [{ why, f: [factors] }] of a x² + b x + c with integers, or null
      const D = b * b - 4 * a * c, sD = D >= 0 ? isqrt(D) : -1;
      if (sD < 0) return null;
      const r1 = Q(-b - sD, 2 * a), r2 = Q(-b + sD, 2 * a), lead = r1[1] * r2[1];
      if (a % lead !== 0) return null;
      const k = a / lead, kf = k !== 1 ? [N(k)] : [];
      if (D === 0) return { why: tr('t.a-perfect-square-a-2ab-b-a-b.c4fbc4', 'A perfect square: a² ± 2ab + b² = (a ± b)²', '平方の形：a² ± 2ab + b² = (a ± b)²'), f: kf.concat([Pow(linFac(r1), N(2))]) };
      const why = b === 0 ? tr('t.a-difference-of-squares-a-b.cc31c8', 'A difference of squares: a² − b² = (a + b)(a − b)', '2 乗の差：a² − b² = (a + b)(a − b)')
        : a === 1 ? trf('t.two-numbers-that-multiply-to.1dc867', 'Two numbers that multiply to {0} and add up to {1}: {2} and {3}', 'かけて {0}、たして {1} になる 2 つの数は {2} と {3}', qtext([c, 1]), qtext([b, 1]), qtext(qn(r1)), qtext(qn(r2)))
          : tr('t.factor-cross-multiplication.0e04e0', 'Factor (cross multiplication)', 'たすき掛けで因数分解する');
      return { why, f: kf.concat([linFac(r1), linFac(r2)]) };
    }
    function pdivlin(P0, r) { // P0 / (q x − p) for a root r = p/q (exact), the coefficients from the constant
      const d = [qn([r[0], 1]), [r[1], 1]];
      const p = P0.slice(), out = Array.from({ length: p.length - 1 }, () => [0, 1]);
      for (let k = p.length - 1; k >= 1; k--) { const c = qd(p[k], d[1]); out[k - 1] = c; p[k] = [0, 1]; p[k - 1] = qa(p[k - 1], qn(qm(c, d[0]))); }
      if (!qz(p[0])) throw STEPX;
      return out;
    }
    function factorSteps(F) {
      const P = poly(F);
      if (!P || P.length < 3 || P.length > 4 || P.some((c) => c[1] !== 1)) throw STEPX;
      const out = [{ why: tr('t.the-expression.682f2a', 'The expression', '問題の式'), n: F, chk: { k: 'f' } }];
      if (show(polyNode(P)) !== show(F)) out.push({ why: tr('t.expand-and-collect-the-terms.78dd38', 'Expand and collect the terms', '展開して整理する'), n: polyNode(P), chk: { k: 'f' } });
      const ints = P.map((c) => c[0]);
      let g = ints.reduce((m, c) => gcd(m, c), 0), k = ints.findIndex((c) => c !== 0);
      if (ints[ints.length - 1] < 0) g = -g;
      const Qp = ints.slice(k).map((c) => [c / g, 1]);
      const head = g !== 1 || k > 0 ? (g < 0 ? Neg(mono([-g, 1], k)) : mono([g, 1], k)) : null;
      const whole = (fs) => (!head ? (fs.length === 1 ? fs[0] : Mul(fs)) : head.t === 'neg' ? Neg(Mul([head.a].concat(fs))) : Mul([head].concat(fs)));
      if (head) out.push({ why: trf('t.take-out-the-common-factor.ee6b03', 'Take out the common factor {0}', '共通因数 {0} でくくる', show(head)), n: whole([polyNode(Qp)]), chk: { k: 'f' } });
      const deg = Qp.length - 1, qi = Qp.map((c) => c[0]);
      if (deg === 2) {
        const f = quadFactors(qi[0], qi[1], qi[2]);
        if (f) out.push({ why: f.why, n: whole(f.f), chk: { k: 'f' } });
      } else if (deg === 3) {
        const cube = (v) => { const r = Math.round(Math.cbrt(v)); return r * r * r === v ? r : null; };
        const ca = cube(qi[3]), cd = cube(Math.abs(qi[0]));
        if (qi[1] === 0 && qi[2] === 0 && ca && cd && qi[0] !== 0) {
          const plus = qi[0] > 0, A = ca === 1 ? X() : Mul([N(ca), X()]), B = N(cd);
          const f1 = Add([A, plus ? B : Neg(B)]), f2 = Add([Pow(A, N(2)), plus ? Neg(Mul([N(cd), A])) : Mul([N(cd), A]), Pow(B, N(2))]);
          out.push({ why: plus ? tr('t.a-sum-of-two-cubes-a-b-a-b-a.19681d', 'A sum of two cubes: a³ + b³ = (a + b)(a² − ab + b²)', '3 乗の和：a³ + b³ = (a + b)(a² − ab + b²)') : tr('t.a-difference-of-two-cubes-a.90ede7', 'A difference of two cubes: a³ − b³ = (a − b)(a² + ab + b²)', '3 乗の差：a³ − b³ = (a − b)(a² + ab + b²)'),
            n: whole([f1, Add(termList(f2).map((x) => tidy(x)))]), chk: { k: 'f' } });
        } else {
          // the factor theorem: a root p/q among the divisors (p of the constant, q of the leading coefficient)
          const divs = (v) => { const o = []; for (let d = 1; d <= Math.abs(v) && d <= 1000; d++) if (v % d === 0) o.push(d); return o; };
          let root = null;
          if (qi[0] === 0) root = [0, 1];
          else for (const q of divs(qi[3])) { for (const pp of divs(qi[0])) for (const sg of [1, -1]) { const r = Q(sg * pp, q); const v = Qp.reduceRight((acc, c) => qa(qm(acc, r), c), [0, 1]); if (qz(v) && !root) root = r; } if (root) break; }
          if (!root) return out.length > 1 && head ? (out[out.length - 1].ans = true, out) : null;
          const Pn = polyNode(Qp), lf = linFac(root);
          out.push({ why: trf('t.the-factor-theorem-p-0-so-is.b0aa6a', 'The factor theorem: P({0}) = 0, so {1} is a factor', '因数定理：P({0}) = 0 なので {1} が因数', qtext(root), show(lf)), text: 'P(' + qtext(root) + ') = 0', chk: { k: 'val', e: ev(Pn, ev(N(root), null)), v: 0 } });
          const Q2 = pdivlin(Qp, root);
          out.push({ why: trf('t.divide-by.a6c94a', 'Divide by {0}', '{0} で割る', show(lf)), n: whole([lf, polyNode(Q2)]), chk: { k: 'f' } });
          if (Q2.every((c) => c[1] === 1)) {
            const f = quadFactors(Q2[0][0], Q2[1][0], Q2[2][0]);
            if (f) out.push({ why: f.why, n: whole([lf].concat(f.f)), chk: { k: 'f' } });
          }
        }
      }
      if (out.length < 2 || show(out[out.length - 1].n || N(0)) === show(F)) return null;
      out[out.length - 1].ans = true;
      return out;
    }
    // -- integrals: the sum and the constant factor, the table (with f(ax + b) = F(ax + b) / a), expanding first, integration by
    // parts (xⁿ times eᵏˣ, sin, cos; ln x and xⁿ ln x) and, for f(ax + b) alone, the substitution u = ax + b
    const isC = (n) => !hasX(n) && !hasU(n) && !hasI(n);
    const linOf = (g) => { if (g.t === 'x') return null; const p = poly(g); return p && p.length === 2 && !qz(p[1]) ? p[1] : null; };
    // f(ax + b) of the table: { f: the same function of x, g: ax + b, a }
    function linComp(u) {
      let g = null, f = null;
      if (u.t === 'fn' && u.f !== 'abs') { g = u.a; f = Fn(u.f, X()); }
      else if (u.t === 'pow' && u.a.t === 'e') { g = u.b; f = Pow({ t: 'e' }, X()); }
      else if (u.t === 'pow' && u.a.t === 'add' && isC(u.b)) { g = u.a; f = Pow(X(), u.b); }
      else if (u.t === 'div' && u.a.t === 'n' && qone(u.a.q) && u.b.t === 'add') { g = u.b; f = Div(N(1), X()); }
      else if (u.t === 'div' && u.a.t === 'n' && qone(u.a.q) && u.b.t === 'pow' && u.b.a.t === 'fn' && u.b.a.f === 'cos' && u.b.b.t === 'n' && u.b.b.q[0] === 2 && u.b.b.q[1] === 1) { g = u.b.a.a; f = Div(N(1), Pow(Fn('cos', X()), N(2))); }
      const a = g && linOf(g);
      return a && antider(f, true) ? { f, g, a } : null;
    }
    function antider(u, plain) {
      if (isC(u)) return u.t === 'n' && qone(u.q) ? X() : Mul([u, X()]);
      if (u.t === 'x') return Div(Pow(X(), N(2)), N(2));
      if (u.t === 'pow' && u.a.t === 'x' && u.b.t === 'n') { const n1 = qa(u.b.q, [1, 1]); if (qz(n1)) return Fn('ln', Fn('abs', X())); return n1[1] === 1 && n1[0] > 0 ? Div(Pow(X(), N(n1)), N(n1)) : Mul([N(qd([1, 1], n1)), Pow(X(), N(n1))]); }
      if (u.t === 'div' && u.a.t === 'n' && qone(u.a.q) && u.b.t === 'x') return Fn('ln', Fn('abs', X()));
      if (u.t === 'fn' && u.a.t === 'x') { const T = { sin: () => Neg(Fn('cos', X())), cos: () => Fn('sin', X()), sqrt: () => Mul([N([2, 3]), Pow(X(), N([3, 2]))]) }[u.f]; if (T) return T(); }
      if (u.t === 'pow' && u.a.t === 'e' && u.b.t === 'x') return u;
      if (u.t === 'pow' && isC(u.a) && u.b.t === 'x') return Div(u, Fn('ln', u.a));
      if (u.t === 'div' && u.a.t === 'n' && qone(u.a.q) && u.b.t === 'pow' && u.b.a.t === 'fn' && u.b.a.f === 'cos' && u.b.a.a.t === 'x' && u.b.b.t === 'n' && u.b.b.q[0] === 2 && u.b.b.q[1] === 1) return Fn('tan', X());
      if (plain) return null;
      const lc = linComp(u);
      if (lc) return Mul([N(qd([1, 1], lc.a)), subNode(antider(lc.f, true), 'x', lc.g)]);
      return null;
    }
    function partsOf(u) {
      const isXn = (f) => f.t === 'x' || (f.t === 'pow' && f.a.t === 'x' && f.b.t === 'n' && f.b.q[1] === 1 && f.b.q[0] >= 2 && f.b.q[0] <= 3);
      const dXn = (f) => (f.t === 'x' ? N(1) : f.b.q[0] === 2 ? Mul([N(2), X()]) : Mul([N(f.b.q[0]), Pow(X(), N(f.b.q[0] - 1))]));
      const lnx = (f) => f.t === 'fn' && f.f === 'ln' && f.a.t === 'x';
      const why = (f, gd) => trf('t.integration-by-parts-f-g-dx.296fb0', 'Integration by parts: ∫ f g′ dx = f g − ∫ f′ g dx, with f = {0} and g′ = {1}', '部分積分：∫ f g′ dx = f g − ∫ f′ g dx（f = {0}、g′ = {1}）', show(f), show(gd));
      if (lnx(u)) return [Add([Mul([X(), Fn('ln', X())]), Neg(Ig(N(1)))]), why(u, N(1)) + tr('t.x-1-x-1.9fe7ff', ' (x · 1/x = 1)', '（x · 1/x = 1）')];
      if (u.t !== 'mul' || u.a.length !== 2) return null;
      let [p, e] = u.a;
      if (!isXn(p)) [p, e] = [e, p];
      if (!isXn(p)) return null;
      if (lnx(e)) {
        const n = p.t === 'x' ? 1 : p.b.q[0], gx = Div(Pow(X(), N(n + 1)), N(n + 1));
        return [Add([Mul([gx, Fn('ln', X())]), Neg(Ig(n === 1 ? Mul([N([1, 2]), X()]) : Mul([N([1, n + 1]), Pow(X(), N(n))])))]), why(e, p)];
      }
      const ok = (e.t === 'pow' && e.a.t === 'e' && (e.b.t === 'x' || linOf(e.b))) || (e.t === 'fn' && (e.f === 'sin' || e.f === 'cos') && (e.a.t === 'x' || linOf(e.a)));
      const g = ok && antider(e);
      if (!g) return null;
      const inner = tidy(Mul([dXn(p), g])), r = negTerm(inner);
      return [Add([tidy(Mul([p, g])), r ? Ig(r) : Neg(Ig(inner))]), why(p, e)];
    }
    // the first ∫ that needs a rule, with the rule applied: [node, why] or null (every ∫ is in the table)
    const noNeg2 = (n) => (n.t === 'neg' && n.a.t === 'neg' ? noNeg2(n.a.a) : mapKids(n, noNeg2));
    function intRule(n) {
      let why = null;
      const rule = (u) => {
        if (u.t === 'add') return [Add(u.a.map((t) => { const p = negTerm(t); return p ? Neg(Ig(p)) : Ig(t); })), tr('t.sum-and-difference-f-g-dx-f.f3b762', 'Sum and difference: ∫ (f ± g) dx = ∫ f dx ± ∫ g dx', '和・差：∫ (f ± g) dx = ∫ f dx ± ∫ g dx')];
        if (u.t === 'neg') return [Neg(Ig(u.a)), tr('t.a-constant-factor-c-f-dx-c-f.0ad9c8', 'A constant factor: ∫ c f dx = c ∫ f dx', '定数倍：∫ c f dx = c ∫ f dx')];
        if (u.t === 'mul' && u.a.some(isC) && u.a.some((f) => !isC(f))) return [Mul(u.a.filter(isC).concat([Ig(Mul(u.a.filter((f) => !isC(f))))])), tr('t.a-constant-factor-c-f-dx-c-f.0ad9c8', 'A constant factor: ∫ c f dx = c ∫ f dx', '定数倍：∫ c f dx = c ∫ f dx')];
        if (u.t === 'div' && isC(u.b) && !isC(u.a) && !(u.a.t === 'n')) return [Mul([Div(N(1), u.b), Ig(u.a)]), tr('t.a-constant-factor-c-f-dx-c-f.0ad9c8', 'A constant factor: ∫ c f dx = c ∫ f dx', '定数倍：∫ c f dx = c ∫ f dx')];
        if (u.t === 'div' && u.a.t === 'n' && !qone(u.a.q) && !hasX(u.a)) return [Mul([u.a, Ig(Div(N(1), u.b))]), tr('t.a-constant-factor-c-f-dx-c-f.0ad9c8', 'A constant factor: ∫ c f dx = c ∫ f dx', '定数倍：∫ c f dx = c ∫ f dx')];
        const p = poly(u);
        if (p && needsExpand(u)) return [Ig(polyNode(p)), tr('t.expand-the-function-first.1fe324', 'Expand the function first', '先に展開する')];
        const pt = partsOf(u);
        if (pt) return [pt[0], pt[1]];
        throw STEPX;
      };
      const CF = tr('t.a-constant-factor-c-f-dx-c-f.0ad9c8', 'A constant factor: ∫ c f dx = c ∫ f dx', '定数倍：∫ c f dx = c ∫ f dx');
      const go = (m) => {
        if (why && why !== CF) return m;
        if (m.t === 'I') {
          if (antider(m.a)) return m;
          if (why === CF) { try { const [r, w] = rule(m.a); return w === CF ? r : m; } catch (e) { if (e === STEPX) return m; throw e; } }
          const [r, w] = rule(m.a); why = w; return r;
        }
        return mapKids(m, go);
      };
      const out = go(n);
      return why ? [noNeg2(out), why] : null;
    }
    function intTable(n) {
      const used = [];
      const go = (m) => {
        if (m.t === 'I') { const r = tidy(antider(m.a)); const f = show(m) + ' = ' + show(r); if (used.indexOf(f) < 0) used.push(f); return r; }
        return mapKids(m, go);
      };
      return [go(n), used];
    }
    function intSteps(F, a, b) {
      if (!hasX(F) || size(F) > 30) throw STEPX;
      const def = a !== undefined;
      const out = [{ why: def ? trf('t.the-integral-to-find-from-x.a39c77', 'The integral to find, from x = {0} to x = {1}', '求める定積分（x = {0} から {1} まで）', show(a), show(b)) : tr('t.the-integral-to-find.9eb04f', 'The integral to find', '求める積分'), n: Ig(F), chk: { k: 'I' } }];
      let fin;
      // f(ax + b) alone (or a number times it): the substitution u = ax + b, written out
      const cf = F.t === 'mul' && F.a.length === 2 && isC(F.a[0]) ? [F.a[0], F.a[1]] : F.t === 'neg' ? [N(-1), F.a] : [N(1), F];
      const lc = cf[0].t === 'n' ? linComp(cf[1]) : null;
      if (lc) {
        const k = qd(cf[0].q, lc.a), fu = subNode(lc.f, 'x', U), Fx = antider(lc.f, true);
        out.push({ why: qone(lc.a) ? trf('t.substitution-u-so-du-dx.e43853', 'Substitution: u = {0}, so du = dx', '置換積分：u = {0} とおくと du = dx', show(lc.g)) : trf('t.substitution-u-so-du-dx-dx.9b9e06', 'Substitution: u = {0}, so du = {1} dx, dx = du / {1}', '置換積分：u = {0} とおくと du = {1} dx、dx = du / {1}', show(lc.g), qtext(lc.a)), text: 'u = ' + show(lc.g), chk: { k: 'dep' } });
        out.push({ why: tr('t.the-integral-in-u.ee4d0f', 'The integral in u', 'u の積分に書きかえる'), n: tidy(Mul([N(k), Iu(fu, lc.g)])), chk: { k: 'I' } });
        out.push({ why: trf('t.the-table-of-integrals.41f813', 'The table of integrals: {0}', '基本の積分：{0}', show(Iu(fu, lc.g)) + ' = ' + show(tidy(subNode(Fx, 'x', U)))), n: tidy(Mul([N(k), subNode(Fx, 'x', U)])), g: lc.g, chk: { k: 'I' } });
        fin = tidy(Mul([N(k), subNode(Fx, 'x', lc.g)]));
        out.push({ why: trf('t.put-u-back.4dfdfb', 'Put u = {0} back', 'u = {0} を戻す', show(lc.g)), n: fin, chk: { k: 'I' } });
      } else {
        let cur = Ig(F);
        for (let guard = 0; hasI(cur); guard++) {
          if (guard > 12) throw STEPX;
          const r = intRule(cur);
          if (r) { cur = r[0]; out.push({ why: r[1], n: cur, chk: { k: 'I' } }); continue; }
          const [t, used] = intTable(cur);
          cur = tidy(t);
          out.push({ why: trf('t.the-table-of-integrals.41f813', 'The table of integrals: {0}', '基本の積分：{0}', used.join(tr('t.x.d2d586', '; ', '、'))), n: cur, chk: { k: 'I' } });
        }
        fin = tidy(tidy(cur, true), true);
        if (show(fin) !== show(cur)) out.push({ why: tr('t.simplify.965a00', 'Simplify', '整理する'), n: fin, chk: { k: 'I' } });
      }
      if (!def) { out[out.length - 1].plusC = true; out[out.length - 1].ans = true; return out; }
      const lim = Add([subNode(fin, 'x', b), Neg(subNode(fin, 'x', a))]);
      out.push({ why: trf('t.put-in-the-limits-f-f-with-f.a570f0', 'Put in the limits: F({1}) − F({0}), with F = {2}', '上端と下端を入れる：F({1}) − F({0})（F = {2}）', show(a), show(b), show(fin)), n: lim, chk: { k: 'v', e: ev(lim, null) } });
      out.push({ why: tr('t.the-value.e44649', 'The value', '値'), text: '', chk: { k: 'vexact', e: ev(lim, null) }, ans: true });
      return out;
    }
    // the derivative of a line of an integral at x = xv, as the engine reads it: a ∫ gives its function; u is put back as g
    function dval(n, xv, g) {
      const D = (m) => dval(m, xv, g);
      if (!hasI(n)) { const m = g ? subNode(n, 'u', g) : n; return hasX(m) ? 'diff(' + ev(m, null) + ',x,1,' + xv + ')' : '(0)'; }
      switch (n.t) {
        case 'I': return ev(n.a, xv);
        case 'Iu': return '(' + ev(subNode(n.a, 'u', n.g), xv) + '*diff(' + ev(n.g, null) + ',x,1,' + xv + '))';
        case 'add': return '(' + n.a.map(D).join('+') + ')';
        case 'neg': return '(-' + D(n.a) + ')';
        case 'mul': { const c = n.a.filter((f) => !hasI(f)), v = n.a.filter(hasI); if (v.length !== 1 || c.some((f) => hasX(f) || hasU(f))) throw STEPX; return '(' + c.map((f) => ev(f, xv)).concat([D(v[0])]).join('*') + ')'; }
        case 'div': if (hasI(n.b) || hasX(n.b)) throw STEPX; return '(' + D(n.a) + '/' + ev(n.b, xv) + ')';
      }
      throw STEPX;
    }
    // ---- what to show: { kind: 'lin' | 'quad' | 'diff' | 'frac' | 'expand' | 'factor' | 'int', cmd, head, methods: { name: lines }, order }
    // ((2.0.0, 0-C, the review of 12-06) a line that shows the same as the line before it is left out (−1/3 + 1/4: "A division as a
    // fraction" gave −1/3 again); a way of working left with one line is none
    function build(cmd) {
      const r = buildAll(cmd);
      if (!r || !r.methods) return r;
      for (const k of Object.keys(r.methods)) {
        const ls = r.methods[k];
        if (!Array.isArray(ls)) continue;
        const out = [];
        for (const L of ls) {
          const prev = out[out.length - 1];
          let same = false;
          try { same = !!prev && L.text === undefined && prev.text === undefined && lineText(L) === lineText(prev); } catch (e) { same = false; }
          if (same) { if (L.ans) prev.ans = true; continue; }
          out.push(L);
        }
        r.methods[k] = out;
      }
      const order = (r.order || []).filter((k) => !Array.isArray(r.methods[k]) || r.methods[k].length >= 2);
      return order.length ? Object.assign(r, { order }) : null;
    }
    function buildAll(cmd) {
      try {
        if (cmd.kind === 'diff') { if (!fnOk(cmd.F)) return null; return { kind: 'diff', cmd, methods: { diff: deriv(cmd.F) }, order: ['diff'], head: [] }; }
        const one = (lines) => (lines ? { kind: cmd.kind, cmd, methods: { main: lines }, order: ['main'], head: [] } : null);
        if (cmd.kind === 'frac') return one(fracSteps(cmd.F));
        if (cmd.kind === 'expand') return one(expandSteps(cmd.F));
        if (cmd.kind === 'factor') return one(factorSteps(cmd.F));
        if (cmd.kind === 'int') return fnOk(cmd.F) ? one(intSteps(cmd.F, cmd.a, cmd.b)) : null;
        const pL = poly(cmd.L), pR = poly(cmd.R);
        if (!pL || !pR) return null;
        const d = padd(pL, pneg(pR)).length - 1;
        if (d <= 1) return { kind: 'lin', cmd, methods: { lin: linear(cmd.L, cmd.R) }, order: ['lin'], head: [] };
        if (d === 2) { const q = quadratic(cmd.L, cmd.R); return Object.assign({ kind: 'quad', cmd }, q); }
        return null;
      } catch (e) {
        // ((2.0.0, 0-A-1) any error is "no steps" (noted in the console): the steps never stop a calculation, nor the start)
        if (e !== STEPX) { try { console.warn('steps: no steps for this line', e && e.message); } catch (e2) { } }
        return null;
      }
    }
    // (x^x and the like: no steps; and π and e are numbers here)
    function fnOk(n) { if (n.t === 'pow' && hasX(n.a) && hasX(n.b)) return false; return kids(n).every(fnOk); }
    // the text of a line, as shown and as kept
    function lineText(L) {
      if (L.text !== undefined) return L.text;
      if (L.n) return show(L.n) + (L.plusC ? ' + C' : '');
      return show(L.L) + ' = ' + show(L.R);
    }
    // (x = 5 is not kept: typed, it defines x; ((1.22.0, 8)) a line with ∫ or u in it neither)
    function lineHist(L) {
      if (L.n && (hasI(L.n) || hasU(L.n))) return null;
      if (L.n) return show(L.n, true);
      if (L.L && L.text === undefined && L.L.t !== 'x') return show(L.L, true) + ' = ' + show(L.R, true);
      return null;
    }
    return { command, build, lineText, lineHist, ev, show, qtext, dv: (L, xv) => dval(L.n, xv, L.g) };
  })();
  // the expression typed, cut where the engine reads it: { L, R } (the two sides of the equation) or { F } (the function)
  function stepSplit(s, ch) {
    const out = [];
    let d = 0, from = 0;
    for (let i = 0; i < s.length; i++) {
      const c = s[i];
      if (c === '(' || c === '[' || c === '{') d++;
      else if (c === ')' || c === ']' || c === '}') d--;
      else if (d === 0 && c === ch && !(ch === '=' && (s[i + 1] === '=' || /[<>!≤≥=]/.test(s[i - 1] || '')))) { out.push(s.slice(from, i)); from = i + 1; }
    }
    out.push(s.slice(from));
    return out.map((t) => t.trim());
  }
  function stepRaw(expr) {
    let s = String(expr || '').trim(), kind = 'eq';
    // ((1.22.0, 8) integrate(f[, a, b]) and factor(p); an expression without "=": fractions, expanding, factoring; "… to factors")
    const tf = /\s+(?:to|→)\s+factors?\s*$/i;
    if (tf.test(s)) { s = s.replace(tf, '').trim(); if (s[0] === '(') { let d = 0, end = -1; for (let i = 0; i < s.length; i++) { if (s[i] === '(') d++; else if (s[i] === ')' && --d === 0) { end = i; break; } } if (end === s.length - 1) s = s.slice(1, -1); } return s ? { kind: 'factor', F: s } : null; }
    const mi = /^(integrate|factor)\s*\(/.exec(s);
    if (mi && s[s.length - 1] === ')') {
      const a = stepSplit(s.slice(mi[0].length, -1), ',');
      if (mi[1] === 'factor') return a.length === 1 && a[0] ? { kind: 'factor', F: a[0] } : null;
      return a[0] && (a.length === 1 || a.length >= 3) ? Object.assign({ kind: 'int', F: a[0] }, a.length >= 3 ? { a: a[1], b: a[2] } : {}) : null;
    }
    if (!/^(solve|diff)\s*\(/.test(s) && stepSplit(s, '=').length === 1) return s ? { kind: 'expr', F: s } : null;
    const m = /^(solve|diff)\s*\(/.exec(s);
    if (m && s[s.length - 1] === ')') {
      let d = 0, end = -1;
      for (let i = m[0].length - 1; i < s.length; i++) { const c = s[i]; if (c === '(' || c === '[' || c === '{') d++; else if ((c === ')' || c === ']' || c === '}') && --d === 0) { end = i; break; } }
      if (end === s.length - 1) { kind = m[1] === 'diff' ? 'diff' : 'eq'; s = stepSplit(s.slice(m[0].length, -1), ',')[0]; }
    }
    if (kind === 'diff') return s ? { kind: 'diff', F: s } : null;
    const p = stepSplit(s, '=');
    return p.length === 2 && p[0] && p[1] ? { kind: 'eq', L: p[0], R: p[1] } : null;
  }
  // ((1.22.0, 8) the kind of the steps and the kind of the expression typed go together)
  const stepFits = (cmd, raw) => !!raw && (cmd.kind === 'eq' ? raw.kind === 'eq' : cmd.kind === 'diff' || cmd.kind === 'int' ? raw.kind === cmd.kind
    : cmd.kind === 'factor' ? raw.kind === 'factor' || raw.kind === 'expr' : raw.kind === 'expr');
  // an answer written as a product (factored): (x − 2)(x − 3), x(x + 2), 3(x − 1)²
  const factoredAnswer = (r) => /\)\s*[(x√]|[x\d]\s*\(|\)\s*[²³]/.test(String(r || '').split(/ [=≈] /)[0]);
  // a line of the history the steps can be written for: { kind, raw } (from the expression as typed; the sheet reads the
  // expression again as the engine reads it)
  const stepJobs = new WeakMap();
  // ((2.2.1, S4 of handoff/plan/one-parser-221.md) what is typed is given to the steps as the tree writes it for the engine: read by the steps themselves, √2x was √2 · x
  // and sin²x not read at all)
  const stepCommand = (e, want) => STEPS.command((Bridge.treeForm(e) || { expr: e }).expr, want);
  function stepJob(h) {
    if (!h || typeof h !== 'object') return null;
    if (stepJobs.has(h) && stepJobs.get(h).expr === h.expr) return stepJobs.get(h).job;
    let job = null;
    if (!h.cut && !h.big && typeof h.result === 'string' && h.result && Number(h.base) === 10 && h.expr && String(h.expr).length <= 200 && !(h.msgs || []).some((m) => m && m.type === 'error')) {
      // ((2.0.0, 0-A-1) any error here is "no steps", noted in the console)
      try {
        const want = factoredAnswer(h.result) && !/^\s*factor\s*\(/.test(h.expr) ? 'factor' : undefined;
        const cmd = stepCommand(h.expr, want), raw = cmd && stepRaw(h.expr);
        const b = raw && stepFits(cmd, raw) ? STEPS.build(cmd) : null;
        if (b) job = { kind: b.kind, raw, want };
      } catch (e) { job = null; try { console.warn('steps: no steps for this line', e && e.message); } catch (e2) { } }
    }
    stepJobs.set(h, { expr: h.expr, job });
    return job;
  }
  // the engine's values of several expressions (worked out as one vector): [{ re, im } or null]
  const STEP_OPTS = () => engineOpts.value({ approx: 'approx', precision: 20, grouping: false, fraction: 'decimal', angle: 'rad', complex: 'rect' });
  // ((2.2.1, fix/steps-angle-221, ST-1) the settings the lines of the steps are kept in the history with: those of a derivative and of an integral
  // are written, and checked, in radians. Until then an integral's were worked out in degrees when degrees are set: ∫ sin(x) dx from 0 to π, whose
  // step says 2, was kept as −cos(π) − (−cos(0)) ≈ 0.0015
  const stepKeepOpts = (job) => engineOpts.shown(job.kind === 'diff' || job.kind === 'int' ? { angle: 'rad' } : {});
  function stepNum(s) {
    s = String(s || '').replace(/[−–]/g, '-').replace(/\s+/g, '');
    if (/^\(.*\)$/.test(s)) s = s.slice(1, -1);
    const R = '(?:\\d+\\.?\\d*|\\.\\d+)(?:E[-+]?\\d+)?';
    let m = new RegExp('^([-+]?' + R + ')$').exec(s);
    if (m) return { re: Number(m[1]), im: 0 };
    m = new RegExp('^([-+]?(?:' + R + ')?)i$').exec(s);
    if (m) return { re: 0, im: m[1] === '' || m[1] === '+' ? 1 : m[1] === '-' ? -1 : Number(m[1]) };
    m = new RegExp('^([-+]?' + R + ')([-+])(' + R + ')?i$').exec(s);
    if (m) { const c = m[3] === undefined ? 1 : Number(m[3]); return { re: Number(m[1]), im: m[2] === '-' ? -c : c }; }
    return null;
  }
  async function stepValues(exprs) {
    const none = exprs.map(() => null);
    const r = await Bridge.send('calc', { expr: '[' + exprs.join(', ') + ']', opts: STEP_OPTS(), timeout: 5000 });
    if (!r || !r.ok || !r.result || r.timeout) return none;
    const t = String(r.result).trim();
    if (t[0] !== '[' || t[t.length - 1] !== ']') return exprs.length === 1 ? [stepNum(t)] : none;
    const parts = t.slice(1, -1).trim().split(/\s{2,}/);
    return parts.length === exprs.length ? parts.map((p) => { const v = stepNum(p); return v && isFinite(v.re) && isFinite(v.im) ? v : null; }) : none;
  }
  // which lines agree with the expression typed (see STEPS): [true/false, …], or null when it cannot be checked
  const STEP_PTS = ['0.37', '1.29', '-0.71', '2.63', '-1.43', '0.83', '1.91', '-2.17'];
  async function stepCheck(job, lines, live) {
    const raw = job.raw, diff = job.kind === 'diff';
    if (job.kind === 'frac' || job.kind === 'expand' || job.kind === 'factor' || job.kind === 'int') return stepCheck2(job, lines, live);
    const at = (e) => (diff ? null : `replace((${raw.L}) - (${raw.R}), x, ${e})`);
    let pts = [], ref = [];
    if (diff) {
      const vs = await stepValues(STEP_PTS.map((p) => `diff(${raw.F}, x, 1, ${p})`));
      vs.forEach((v, j) => { if (v && v.im === 0 && pts.length < 3) { pts.push(STEP_PTS[j]); ref.push(v); } });
      if (pts.length < 2) return null;
    } else {
      pts = STEP_PTS.slice(0, 5);
      ref = await stepValues(pts.map(at));
      if (ref.some((v) => !v || v.im !== 0)) return null;
    }
    const scale = Math.max(1, ...ref.map((v) => Math.abs(v.re)));
    const zero = ref.every((v) => Math.abs(v.re) <= 1e-12 * scale);
    const ok = [];
    for (let j = 0; j < lines.length; j++) {
      if (!live()) return null;
      const L = lines[j], c = L.chk;
      let good = false;
      try {
        if (c.k === 'eq') {
          const vs = await stepValues(pts.map((p) => '(' + STEPS.ev(L.L, p) + ')-(' + STEPS.ev(L.R, p) + ')'));
          if (vs.every((v) => v && v.im === 0)) {
            const big = Math.max(1, ...vs.map((v) => Math.abs(v.re)));
            if (zero) good = vs.every((v) => Math.abs(v.re) <= 1e-12 * big);
            else {
              const ks = [];
              let bad = false;
              vs.forEach((v, t) => { if (Math.abs(ref[t].re) > 1e-9 * scale) ks.push(v.re / ref[t].re); else if (Math.abs(v.re) > 1e-9 * big) bad = true; });
              good = !bad && ks.length >= 3 && ks[0] !== 0 && ks.every((k) => Math.abs(k - ks[0]) <= 1e-9 * Math.abs(ks[0]));
            }
          }
        } else if (c.k === 'd') {
          const vs = await stepValues(pts.map((p) => STEPS.ev(L.n, p)));
          good = vs.every((v, t) => v && Math.abs(v.re - ref[t].re) + Math.abs(v.im) <= 1e-9 * Math.max(1, Math.abs(ref[t].re)));
        } else if (c.k === 'roots') {
          const vs = await stepValues(c.r.map(at));
          good = !zero && vs.every((v) => v && Math.hypot(v.re, v.im) <= 1e-9 * scale);
        } else if (c.k === 'val') {
          const [v] = await stepValues([c.e]);
          good = !!v && v.im === 0 && Math.abs(v.re - c.v) <= 1e-9 * Math.max(1, Math.abs(c.v));
        } else if (c.k === 'dep') good = j > 0 && ok[j - 1];
        else if (c.k === 'all') good = zero;
        else if (c.k === 'none') good = !zero && ref.every((v) => Math.abs(v.re - ref[0].re) <= 1e-9 * scale);
        else if (c.k === 'check') {
          // (the two sides with the solution put in, exactly as the engine works them out)
          const ex = [`replace(${raw.L}, x, ${c.x})`, `replace(${raw.R}, x, ${c.x})`];
          const [a, b] = await stepValues(ex);
          const r = await Bridge.send('calc', { expr: '[' + ex.join(', ') + ']', opts: engineOpts.value({ approx: 'exact', fraction: 'fraction', grouping: false, base: 10, angle: 'rad', notation: 'auto' }), timeout: 4000 });
          const parts = r && r.ok && r.result && /^\[.*\]$/.test(r.result.trim()) ? r.result.trim().slice(1, -1).trim().split(/\s{2,}/).map((p) => p.replace(/^\((.*)\)$/, '$1')) : null;
          good = !!(a && b && parts && parts.length === 2 && Math.abs(a.re - b.re) + Math.abs(a.im - b.im) <= 1e-9 * Math.max(1, Math.abs(a.re)));
          if (good) L.text = trf('t.left-side-right-side.9ff0cc', 'left side = {0}, right side = {1}', '左辺 = {0}、右辺 = {1}', parts[0], parts[1]);
        }
      } catch (e) { good = false; }
      ok.push(good);
    }
    return ok;
  }
  // ((1.22.0, 8) the lines of a fraction (its value), of expanding and factoring (the values at five x), of an integral (the derivative
  // of each line at three x against the function under ∫; for a definite integral, the value against the engine's)
  async function stepCheck2(job, lines, live) {
    const raw = job.raw, close = (v, w) => !!v && !!w && Math.abs(v.re - w.re) + Math.abs(v.im - w.im) <= 1e-9 * Math.max(1, Math.abs(w.re));
    let pts = [], ref = [], refV = null;
    if (job.kind === 'frac') { [refV] = await stepValues([raw.F]); if (!refV) return null; }
    else if (job.kind === 'int') {
      const vs = await stepValues(STEP_PTS.map((p) => `replace(${raw.F}, x, ${p})`));
      vs.forEach((v, j) => { if (v && v.im === 0 && pts.length < 3) { pts.push(STEP_PTS[j]); ref.push(v); } });
      if (pts.length < 3) return null;
      if (raw.a !== undefined) { [refV] = await stepValues([`integrate(${raw.F}, ${raw.a}, ${raw.b})`]); if (!refV) return null; }
    } else {
      pts = STEP_PTS.slice(0, 5);
      ref = await stepValues(pts.map((p) => `replace(${raw.F}, x, ${p})`));
      if (ref.some((v) => !v)) return null;
    }
    const ok = [];
    for (let j = 0; j < lines.length; j++) {
      if (!live()) return null;
      const L = lines[j], c = L.chk;
      let good = false;
      try {
        if (c.k === 'same') { const [v] = await stepValues([STEPS.ev(L.n, null)]); good = close(v, refV); }
        else if (c.k === 'f') { const vs = await stepValues(pts.map((p) => STEPS.ev(L.n, p))); good = vs.every((v, t) => close(v, ref[t])); }
        else if (c.k === 'I') { const vs = await stepValues(pts.map((p) => STEPS.dv(L, p))); good = vs.every((v, t) => close(v, ref[t])); }
        else if (c.k === 'v') { const [v] = await stepValues([c.e]); good = close(v, refV); }
        else if (c.k === 'val') { const [v] = await stepValues([c.e]); good = !!v && Math.abs(v.re - c.v) + Math.abs(v.im) <= 1e-9; }
        else if (c.k === 'dep') good = j > 0 && ok[j - 1];
        else if (c.k === 'vexact') {
          const [v] = await stepValues([c.e]);
          const r = await Bridge.send('calc', { expr: c.e, opts: engineOpts.value({ approx: 'auto', fraction: 'auto', grouping: false, base: 10, angle: 'rad', notation: 'auto' }), timeout: 4000 });
          good = close(v, refV) && !!(r && r.ok && r.result && !r.timeout);
          if (good) L.text = String(r.result).replace(/ \+ C$/, '');
        }
      } catch (e) { good = false; }
      ok.push(good);
    }
    return ok;
  }
  // ---- the sheet of the steps: the lines one at a time; for a quadratic equation, its three ways
  const stepGen = QalcCore.async.latest('steps');
  async function openSteps(h) {
    const job = stepJob(h);
    if (!job) { toast(tr('t.no-steps-for-this-line.f864f7', 'No steps for this line', 'この行の途中式はありません'), 2000); return; }
    if (sheetResolve) closeSheet(null);
    if (kept) releaseKept('clear');
    const seq = stepGen.next(), live = () => stepGen.current(seq);
    const sh = $('#sheet');
    sh.textContent = '';
    const tabs = el('div', { class: 'st-tabs', role: 'group', 'aria-label': tr('t.way-of-solving.66dd83', 'Way of solving', '解き方'), hidden: true });
    const list = el('ol', { class: 'st-list', 'aria-live': 'polite' });
    const msg = el('div', { class: 'st-msg', text: tr('t.checking-each-line-with-the.e304bf', 'Checking each line with the engine…', '1 行ずつエンジンで確かめています…') });
    const bNext = tapButton({ class: 'st-next', text: tr('t.next-line.56b522', 'Next line', '次の 1 行'), disabled: true }, () => reveal(1));
    const bAll = tapButton({ class: 'st-all', text: tr('t.show-all.50a279', 'Show all', '全部見る'), disabled: true }, () => reveal(1e9));
    const bKeep = tapButton({ class: 'st-keep', text: tr('t.keep-in-the-history.6677fd', 'Keep in the history', '履歴に残す'), disabled: true }, () => keepSteps());
    const bNotes = tapButton({ class: 'st-notes', text: tr('t.send-to-the-notes.94496c', 'Send to the notes', '計算メモに送る'), disabled: true }, () => notesSteps());
    const row1 = el('div', { class: 'st-acts' }, bNext, bAll), row2 = el('div', { class: 'st-acts' }, bKeep, bNotes);
    sh.append(el('div', { class: 'stitle', text: tr('t.steps.cdde4f', 'Steps', '途中式') }), tabs, list, msg, row1, row2, el('button', { class: 'st-close', text: tr('t.close.bbfa77', 'Close', '閉じる'), onclick: () => closeSheet(null) }));
    // (the sheet as high as the keys at least: it hides them while it is open)
    const kp = $('#keypad'), kt = kp && kp.offsetParent ? kp.getBoundingClientRect().top : 0;
    if (kt > 0) sh.style.minHeight = Math.round(Math.min(window.innerHeight - kt, window.innerHeight * 0.8)) + 'px';
    const done = new Promise((resolve) => { sheetResolve = resolve; $('#scrim').classList.add('show', 'over-panels'); sh.classList.add('open'); sh.inert = false; });
    done.then(() => { stepGen.end(seq); sh.style.minHeight = ''; }); // await-ok: the sheet's own height, let go when its steps have ended
    // the engine's reading ("parsed": × and the parentheses written out), read again here
    const inUnit = (angle) => Bridge.send('calc', { expr: h.expr, opts: engineOpts.value({ angle, approx: 'approx', precision: 20 }), timeout: 4000 });
    const r0 = await inUnit('rad');
    if (!live()) return;
    const cmd = (r0 && r0.ok && r0.parsed && STEPS.command(r0.parsed, job.want)) || stepCommand(h.expr, job.want);
    const built = cmd && STEPS.build(cmd);
    if (!built) { msg.textContent = tr('t.the-steps-could-not-be.7d9971', 'The steps could not be written for this expression', 'この式の途中式は出せませんでした'); return; }
    // ((1.18.0, 11-30 06:43) the same calculation at once: solve(…) or diff(…), its key and the card of its math)
    const R = job.raw;
    const how = R.kind === 'diff' ? ['diff(' + R.F + ')', 'd/dx'] : R.kind === 'eq' ? ['solve(' + R.L + ' = ' + R.R + ')', 'solve']
      : R.kind === 'int' ? [R.a !== undefined ? 'integrate(' + R.F + ', ' + R.a + ', ' + R.b + ')' : 'integrate(' + R.F + ')', R.a !== undefined ? '∫ₐᵇ' : '∫'] : [R.F, built.kind === 'frac' ? 'a/b' : ''];
    sh.insertBefore(howRow(how[0], how[1] ? keyWhere(how[1]) : '', ({ lin: 'eqlin', quad: 'quad', diff: 'diff', int: 'int', frac: 'frac', expand: 'expand', factor: 'expand' })[built.kind]), row1);
    const NAMES = { factor: tr('t.factoring.9642a1', 'Factoring', '因数分解'), formula: tr('t.quadratic-formula.f4977e', 'Quadratic formula', '解の公式'), complete: tr('t.completing-the-square.76a371', 'Completing the square', '平方完成') };
    const cache = {}; // cache-ok: work (the steps of each way, while the sheet of this expression is open)
    let way = built.order[0], vis = [], shown = 0;
    const deg = (job.kind === 'diff' || job.kind === 'int') && h.angle && h.angle !== 'rad' && /\b(?:sin|cos|tan)\b/.test(h.expr);
    // whether the line in its own unit has another value than in radians (not known: yes)
    const turned = QalcCore.async.once(async () => {
      const v = (r) => (r && r.ok && !r.timeout ? String(r.result) : ''), a = v(r0), b = a && v(await inUnit(h.angle));
      return !a || !b || a !== b;
    });
    function render() {
      list.textContent = '';
      for (let j = 0; j < shown; j++) list.append(item(vis[j]));
      row1.hidden = shown >= vis.length;
    }
    function item(L) {
      return el('li', { class: 'st-line' + (L.ans ? ' st-ans' : '') }, el('div', { class: 'st-why', text: L.why }), el('div', { class: 'st-math', text: toDisplay(STEPS.lineText(L)) }));
    }
    function reveal(k) {
      const from = shown;
      shown = Math.min(vis.length, shown + k);
      for (let j = from; j < shown; j++) list.append(item(vis[j]));
      row1.hidden = shown >= vis.length;
      if (list.lastChild) list.lastChild.scrollIntoView({ block: 'nearest' });
    }
    async function show(w) { // busy-ok: the buttons stay off when there are no steps to show; on again with the steps
      way = w;
      for (const b of tabs.children) b.setAttribute('aria-pressed', String(b.dataset.way === w));
      list.textContent = '';
      for (const b of [bNext, bAll, bKeep, bNotes]) b.disabled = true;
      msg.textContent = tr('t.checking-each-line-with-the.e304bf', 'Checking each line with the engine…', '1 行ずつエンジンで確かめています…');
      const lines = built.head.concat(built.methods[w]);
      // ((2.2.1, fix/failed-not-kept-221, PG-2) kept only when every line was gone through: stopped on the way (another way chosen) or without an
      // answer, it is checked again when this way is chosen again; until then "could not be checked" stayed while the sheet was open
      const got = cache[w] || { lines, ok: await stepCheck(job, lines, () => live() && way === w) };
      if (got.ok) cache[w] = got; // await-ok: under the name of the way they were checked for
      if (!live() || way !== w) return;
      const { ok } = got, ans = lines.findIndex((L) => L.ans);
      if (!ok || !ok[ans]) { vis = []; shown = 0; render(); msg.textContent = tr('t.the-steps-could-not-be.bc0e43', 'The steps could not be checked with the engine, so they are not shown', '途中式をエンジンで確かめられなかったので、出していません'); return; }
      vis = lines.filter((L, j) => ok[j]);
      const left = lines.length - vis.length;
      shown = 1;
      render();
      // ((2.2.1, ST-2, the owner's decision of 12-22) an integral has words of its own; until then those of the derivative, and nothing said why its
      // steps give 2 and the line 0.0861)
      // ((2.2.1, ST-3) said only when the two differ: ∫ sin(x) dx from −1 to 1 is 0 in both
      const differs = deg && job.kind === 'int' ? await turned() : false; // await-ok: the way is looked at again below
      if (!live() || way !== w) return;
      msg.textContent = (differs ? trf('t.integrals-are-worked-out.4e7887', 'Integrals are worked out in radians, so the answer of these steps is not the answer worked out with the angle set to {0}. ', '積分は角度をラジアンで考えます。そのため、この途中式の答えは、{0}の設定で計算した答えと違います。', h.angle === 'gra' ? tr('t.gradians.252ace', 'gradians', 'グラード') : tr('t.degrees.a63788', 'degrees', '度')) : deg && job.kind !== 'int' ? tr('t.derivatives-are-worked-out.d654d2', 'Derivatives are worked out in radians (in degrees each derivative of sin, cos and tan has a factor π/180). ', '微分は角度をラジアンで考えます（度のままだと sin・cos・tan の微分に π/180 が付きます）。') : '')
        + (job.kind === 'frac' ? tr('t.each-line-was-checked-with.da1b58', 'Each line was checked with the engine: it has the value of the expression typed', '各行は、元の式と同じ値になることをエンジンで確かめてあります')
          : job.kind === 'int' ? tr('t.each-line-was-checked-with.235abc', 'Each line was checked with the engine: its derivative, with values put in for x, is the function under ∫', '各行は、x に値を入れて、その導関数が ∫ の中の関数になることをエンジンで確かめてあります')
            : tr('t.each-line-was-checked-with.668f23', 'Each line was checked with the engine, with values put in for x', '各行は、x に値を入れてエンジンで確かめてあります'))
        + (left ? trf('t.lines-that-could-not-be.0cbbcb', ' ({0} lines that could not be checked are left out)', '（確かめられなかった {0} 行は出していません）', left) : '');
      for (const b of [bNext, bAll, bKeep, bNotes]) b.disabled = false;
    }
    if (built.order.length > 1) {
      tabs.hidden = false;
      for (const w of built.order) tabs.append(tapButton({ 'data-way': w, 'aria-pressed': 'false', text: NAMES[w] }, () => { if (w !== way || !cache[w]) show(w); }));
    }
    // (the lines kept: each worked out by the engine, the reason as its note)
    async function keepSteps() {
      const lines = vis.slice(), opts = stepKeepOpts(job);
      const add = [];
      for (let j = 0; j < lines.length; j++) {
        const e = STEPS.lineHist(lines[j]);
        if (!e) continue;
        const r = await Bridge.send('calc', { expr: e, opts, timeout: timeLimit() * 1000 });
        const err = r && r.ok ? (r.messages || []).find((m) => m.type === 'error') : null;
        if (!r || !r.ok || !r.result || r.timeout || err || r.truncated) continue;
        add.push({ expr: e, result: r.result, approx: r.approx, cmp: r.comparison, base: 10, angle: opts.angle, msgs: [], t: clock.now(), noans: true, // (B-10 A02)
          note: clip(j === 0 ? trf('t.steps.d9fdb0', 'Steps: {0}', '途中式：{0}', NAMES[way] || lines[j].why) : lines[j].why, 120) });
      }
      if (!add.length) { toast(tr('t.could-not-calculate.87fa13', 'Could not calculate', '計算できませんでした'), 2000); return; }
      // ((2.2.0, ChatGPT's 2nd review, QRF-69, QRF-70) room and numbers for the lines of the steps
      if (!histStore.room(add.length)) return;
      if (live()) closeSheet(null);
      if (kept) releaseKept('clear');
      histStore.add(...add);
      histStore.keep(history);
      historyChanged();
      histEl.scrollTop = histEl.scrollHeight;
      histPinned = true;
      toast(trf('t.lines-kept-in-the-history.b60748', '{0} lines kept in the history', '{0} 行を履歴に残しました', add.length), 2000);
      reviewMoment('tool');
    }
    async function notesSteps() {
      const lines = vis.map((L) => '# ' + trf('t.x.4d3c41', '{0}: {1}', '{0}：{1}', L.why, toDisplay(STEPS.lineText(L))));
      lines.push(toDisplay(h.expr));
      closeSheet(null);
      const p = openNotesTool();
      if (p.importLines) await p.importLines({ lines: lines.slice(0, NOTE_MAX), csv: '', rows: null, title: tr('t.steps.cdde4f', 'Steps', '途中式'), name: '' });
      reviewMoment('tool');
    }
    await show(way);
  }
  if (window.QalcDev && !window.QalcNative) window.QalcSteps = { command: (s) => STEPS.command(s), build: (s) => { const c = STEPS.command(s); return c && STEPS.build(c); }, text: (L) => STEPS.lineText(L), hist: (L) => STEPS.lineHist(L), ev: (n, x) => STEPS.ev(n, x), job: (h) => stepJob(h), check: (job, lines) => stepCheck(job, lines, () => true), values: (exprs) => stepValues(exprs) };
  function historyChanged() {
    if (fromBand && history.indexOf(fromBand.h) < 0) hideFromBand(); // (1.16.2, M1: the line deleted)
    fitHistory();
    saveHistory();
    renderHistory(false);
    try { rpnPaint(); } catch (e) { } // ((2.0.0, 0-A-2) "#n" beside a value of the RPN stack only while its line is there)
  }
