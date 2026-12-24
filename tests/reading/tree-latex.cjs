// A tree of an expression as the textbook input (MathLive) writes it, in LaTeX (tests/reading/tree-oracle.cjs --door textbook, 2.2.1). What a layout shows is
// what is worked out: a fraction, a power, a root and bars hold what is in them, so more trees have a form here than on one line.
'use strict';
const { Undecided } = require('./tree-write.cjs');
const NAMED = { sin: 1, cos: 1, tan: 1, sec: 1, csc: 1, cot: 1, sinh: 1, cosh: 1, tanh: 1, coth: 1, ln: 1, exp: 1, gcd: 1, max: 1, min: 1, arcsin: 1, arccos: 1, arctan: 1 }; // (those with a command of their own; another is \operatorname{…})
function texOf(root) {
  const comma = root.way && root.way.comma;
  const paren = (n) => ({ t: '\\left(' + W(n).t + '\\right)', c: 'par' });
  const as = (n, kinds) => { const w = W(n); return kinds.includes(w.c) ? w : paren(n); };
  const box = (t) => (/^[\da-z]$/.test(t) ? t : '{' + t + '}'); // (MathLive leaves the braces out of one digit or letter: x^2, \frac12, \sqrt2)
  const cmd = (name, t) => '\\' + name + (/^[a-z]$/.test(box(t)) ? ' ' : '') + box(t);
  const FACTOR = ['num', 'name', 'par', 'frac', 'pow', 'root', 'call', 'bars', 'fact'];
  function name(n) {
    if (/^log[₂₃₅₁]/.test(n)) return '\\log_' + box(n.slice(3).replace(/./g, (c) => '₀₁₂₃₄₅₆₇₈₉'.indexOf(c)));
    if (/_/.test(n) || /^(?:Γ|nCr|nPr)$/.test(n)) throw new Undecided();
    return NAMED[n] ? '\\' + n : n === 'log' ? '\\log' : '\\operatorname{' + n + '}';
  }
  function W(n) {
    const at = (i, l) => l[n.s[i] % l.length];
    switch (n.k) {
      case 'num': {
        if (/^0x/i.test(n.v)) throw new Undecided();
        const m = /^(\d)e(-?\d)$/i.exec(n.v);
        return m ? { t: m[1] + '\\times10^' + box(m[2]), c: 'mul' } : { t: comma ? n.v.replace('.', '{,}') : n.v, c: 'num' };
      }
      case 'var': return { t: n.v, c: 'name' };
      case 'const': return { t: n.v === 'pi' ? '\\pi' : at(0, ['e', '\\exponentialE']), c: 'name' };
      case 'add': case 'sub': { if (pct(n.a[1])) throw new Undecided(); const a = W(n.a[0]), b = as(n.a[1], FACTOR.concat(['mul', 'side', 'bare', 'mod', 'big'])); return { t: (a.c === 'big' ? paren(n.a[0]).t : a.t) + (n.k === 'add' ? '+' : '-') + b.t, c: 'sum', first: a.first || a.c === 'pct' }; }
      case 'addpct': { const a = as(n.a[0], FACTOR.concat(['sum', 'mul', 'side'])); if (pct(n.a[0]) || a.first) throw new Undecided(); return { t: a.t + (n.by > 0 ? '+' : '-') + W(n.a[1]).t + '\\%', c: 'sum' }; }
      case 'neg': { const a = as(n.a[0], FACTOR.concat(['side', 'bare', 'pct'])); return { t: '-' + a.t, c: 'neg', first: a.c === 'pct' }; }
      case 'mul': {
        const a = as(n.a[0], FACTOR.concat(['mul', 'side', 'pct'])), b = as(n.a[1], FACTOR);
        if (n.s[0] % 2 && a.c !== 'pct' && a.c !== 'mul' && !/^[\d.]/.test(b.t) && !(b.c === 'frac' && /[\d.}]$/.test(a.t) && a.c === 'num')) return { t: a.t + (/\\[a-z]+$/i.test(a.t) && /^[a-z]/i.test(b.t) ? ' ' : '') + b.t, c: 'side' }; // (3 and a fraction side by side is a mixed number for some)
        return { t: a.t + at(1, ['\\times ', '\\cdot ']) + b.t, c: 'mul', first: a.c === 'pct' || a.first };
      }
      case 'div': {
        if (n.s[0] % 4 === 3) { const a = as(n.a[0], FACTOR.concat(['mul'])), b = as(n.a[1], ['num', 'name', 'par', 'frac', 'pow', 'root', 'call']); return { t: a.t + '\\div ' + b.t, c: 'mul' }; }
        const p = W(n.a[0]).t, q = W(n.a[1]).t;
        return { t: '\\frac' + (/^[a-z]$/.test(p) ? ' ' : '') + box(p) + box(q), c: 'frac' };
      }
      case 'pow': {
        const [x, y] = n.a, e = W(y).t;
        if (x.k === 'fn' && y.k === 'num' && /^[2-9]$/.test(y.v) && /^(?:sin|cos|tan|ln)$/.test(x.n) && n.s[0] % 2) return { t: name(x.n) + '^' + y.v + paren(x.a[0]).t, c: 'call' };
        return { t: as(x, ['num', 'name', 'par', 'bars']).t + '^' + box(e), c: 'pow' };
      }
      case 'abs': return { t: '\\left|' + W(n.a[0]).t + '\\right|', c: 'bars' };
      case 'fact': return { t: as(n.a[0], ['num', 'name', 'par', 'bars']).t + '!', c: 'fact' };
      case 'pct': return { t: as(n.a[0], ['num', 'name', 'par']).t + '\\%', c: 'pct' };
      case 'mod': return { t: as(n.a[0], ['num', 'name', 'par', 'call', 'bars', 'frac', 'pow', 'root', 'fact']).t + '\\bmod ' + as(n.a[1], ['num', 'name', 'par']).t, c: 'mod' };
      case 'fn': {
        const one = n.a[0];
        if (/^(?:√|sqrt)$/.test(n.n)) return { t: cmd('sqrt', W(one).t), c: 'root' };
        if (/^(?:∛|cbrt|∜)$/.test(n.n)) return { t: '\\sqrt[' + (n.n === '∜' ? 4 : 3) + ']{' + W(one).t + '}', c: 'root' };
        if (n.f === 'floor' || n.f === 'ceil') { const s = n.f === 'floor' ? 'floor' : 'ceil'; return { t: '\\left\\l' + s + ' ' + W(one).t + '\\right\\r' + s, c: 'par' }; }
        if (n.a.length === 1 && n.s[0] % 3 === 1 && /^(?:sin|cos|tan|ln|log|log[₂₁].*)$/.test(n.n) && (['num', 'var', 'const'].includes(one.k)) && W(one).c !== 'mul') return { t: name(n.n) + (/^[a-z]/i.test(W(one).t) || /_[^{]$/.test(name(n.n)) ? ' ' : '') + W(one).t, c: 'bare' };
        return { t: name(n.n) + '\\left(' + n.a.map((x) => W(x).t).join(comma ? ';' : ',') + '\\right)', c: 'call' };
      }
      case 'sum': case 'product': return { t: '\\' + (n.k === 'sum' ? 'sum' : 'prod') + '_{' + n.v + '=' + W(n.lo).t + '}^' + box(W(n.hi).t) + paren(n.a[0]).t, c: 'big' };
      case 'integral': return { t: '\\int_' + box(W(n.lo).t) + '^' + box(W(n.hi).t) + ' ' + as(n.a[0], FACTOR.concat(['mul', 'side'])).t + '\\,d' + n.v, c: 'big' };
      case 'limit': return { t: '\\lim_{' + n.v + '\\to ' + W(n.at).t + '}' + paren(n.a[0]).t, c: 'big' };
      default: throw new Undecided();
    }
  }
  return W(root).t;
}
// (4878 - 7 - 2 is made the text 4878-7-2, a date for the engine: NG-23)
const pct = (n) => n.k === 'pct' || (n.k === 'neg' && pct(n.a[0]));
module.exports = { texOf };
