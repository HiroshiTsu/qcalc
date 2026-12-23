// Trees of expressions made at random, and the ways a person writes each of them (tests/reading/tree-oracle.cjs, 2.2.1). The rules of what a text means
// are those of the manual (manual/src, "reading") and of decided.cjs; a form that no rule decides is not written: the tree is then put in brackets.
// A node: { k: its kind, a: [its parts], s: [numbers that choose the way of writing it] }; all of s 0: the plainest way.
'use strict';
const T = (k, a, more) => Object.assign({ k, a, s: [0, 0, 0, 0, 0] }, more);
const num = (v) => T('num', [], { v });

// ---------------------------------------------------------------- the functions: [the function of tree-oracle.py, its names, its arguments, …]
// the arguments: r any, u between 0 and 1, i a whole number, l two to four of any, L of whole numbers. bare: read without brackets too
const FNS = [];
const fn = (f, names, args, bare) => { for (const n of names.split(' ')) FNS.push({ f, n, args, bare: !!bare }); };
for (const c of ['sin', 'cos', 'tan', 'sec', 'csc', 'cot']) {
  fn(c, c, 'r', 1); fn(c, c, 'r', 1); fn(c + 'h', c + 'h', 's', 1);
  fn('a' + c, c === 'sec' ? 'a' + c : 'a' + c + ' arc' + c, c === 'sin' || c === 'cos' ? 'u' : 'r', 1); // (arcsec without brackets is the arcsecond: brackets only)
  fn('a' + c + 'h', 'a' + c + 'h ar' + c + 'h arc' + c + 'h', c === 'tan' || c === 'sec' ? 'u' : 'r', 1);
}
fn('asec', 'arcsec', 'r'); fn('csc', 'cosec', 'r', 1); fn('csch', 'cosech', 's', 1);
fn('ln', 'ln ln ln log log', 'r', 1); fn('log2', 'log2 log₂ log₂', 'r', 1); fn('log10', 'log10 log₁₀ lg', 'r', 1); fn('log2', 'lb log_2', 'r'); fn('log10', 'log_10', 'r'); fn('log3', 'log₃', 'r', 1); fn('log5', 'log₅', 'r', 1); fn('log', 'log log', 'rb');
fn('exp', 'exp', 's', 1); fn('exp2', 'exp2', 's', 1); fn('exp10', 'exp10', 's', 1);
fn('sqrt', '√ √ √ sqrt', 'r', 1); fn('cbrt', '∛ cbrt', 'r', 1); fn('root4', '∜', 'r', 1); fn('root', 'root', 'rn'); fn('sqrtpi', 'sqrtpi', 'r');
fn('abs', 'abs magnitude', 'r'); fn('floor', 'floor', 'r', 1); fn('ceil', 'ceil', 'r', 1); fn('round', 'round', 'r', 1); fn('round2', 'round', 'rn'); fn('trunc', 'trunc int', 'r'); fn('frac', 'frac', 'r'); fn('sgn', 'sgn', 'r', 1); fn('heaviside', 'heaviside', 'r');
fn('sq', 'sq', 'r'); fn('neg', 'neg', 'r'); fn('ramp', 'ramp', 'r'); fn('triangular', 'triangular', 'r'); fn('even', 'even', 'i'); fn('odd', 'odd', 'i');
fn('factorial', 'factorial', 'i'); fn('factorial2', 'factorial2', 'i'); fn('multifactorial', 'multifactorial', 'in'); fn('hyperfactorial', 'hyperfactorial', 'i'); fn('superfactorial', 'superfactorial', 'i'); fn('derangements', 'derangements', 'i');
fn('gamma', 'gamma Γ', 's'); fn('digamma', 'digamma psi', 'r'); fn('beta', 'beta', 'rr'); fn('betainc', 'betainc', 'urr'); fn('erf', 'erf', 's'); fn('erfc', 'erfc', 's'); fn('erfi', 'erfi', 's'); fn('erfinv', 'erfinv', 'u'); fn('igamma', 'igamma', 'ss'); fn('gammainc', 'gammainc', 'ss');
fn('zeta', 'zeta', 'i', 1); fn('polylog', 'polylog Li', 'nu'); fn('lambertw', 'lambertw productlog', 'r', 1); fn('besselj', 'besselj', 'nr'); fn('bessely', 'bessely', 'nr'); fn('airy', 'airy', 's');
fn('li', 'li logint', 'r'); fn('ei', 'Ei expint', 's'); fn('si', 'Si sinint', 'r'); fn('ci', 'Ci cosint', 'r'); fn('shi', 'Shi sinhint', 's'); fn('chi', 'Chi coshint', 's'); fn('fresnels', 'fresnels', 's'); fn('fresnelc', 'fresnelc', 's');
fn('logit', 'logit', 'u'); fn('probit', 'probit', 'u'); fn('sigmoid', 'sigmoid', 's');
fn('gcd', 'gcd gcd GCD gcf GCF hcf HCF', 'L'); fn('lcm', 'lcm lcm', 'L'); fn('max', 'max max', 'l'); fn('min', 'min min', 'l'); fn('total', 'total add', 'l'); fn('mean', 'mean average', 'l'); fn('median', 'median', 'l'); fn('range', 'range', 'l'); fn('number', 'number', 'l');
fn('geomean', 'geomean', 'l'); fn('harmmean', 'harmmean', 'l'); fn('rms', 'rms', 'l'); fn('varp', 'varp', 'l'); fn('var', 'var', 'l'); fn('stdevp', 'stdevp', 'l'); fn('stdev', 'stdev', 'l');
fn('atan2', 'atan2 arctan2', 'rr'); fn('mod', 'mod', 'rr'); fn('rem', 'rem', 'rr'); fn('div', 'div', 'rr'); fn('power', 'power pow raise', 'sn'); fn('multiply', 'multiply times', 'rr'); fn('divide', 'divide rdivide', 'rr'); fn('subtract', 'subtract', 'rr');
fn('comb', 'comb nCr', 'in'); fn('comb', 'binomial', 'in'); fn('perm', 'perm nPr variations', 'in'); fn('powmod', 'powmod power_mod', 'iii'); fn('clip', 'clip', 'rrr');
fn('fibonacci', 'fibonacci', 'i'); fn('nthprime', 'nthprime', 'i'); fn('primepi', 'primePi prime_pi', 'i'); fn('nextprime', 'nextprime', 'i'); fn('prevprime', 'prevprime', 'i'); fn('isprime', 'isprime', 'i'); fn('totient', 'totient', 'i'); fn('digitsum', 'digitSum', 'i', 1); fn('digitalroot', 'digitalRoot', 'i', 1); fn('popcount', 'popCount', 'i');
fn('xor', 'xor', 'ii'); fn('shift', 'shift', 'in'); fn('kronecker', 'kronecker', 'ii'); fn('binomdist', 'binomdist', 'niu'); fn('poisson', 'poisson', 'nr'); fn('normdist', 'normdist', 'r', 1); fn('normdist', 'normdist', 'rrn'); fn('expinv', 'expinv', 'ur'); fn('expondist', 'expondist', 'rr');
const COMMON = FNS.filter((x) => /^(sin|cos|tan|ln|log2|log10|log|exp|sqrt|cbrt|abs|gcd|lcm|max|min|round|round2|atan2|root|floor|mod|asin|atan|comb)$/.test(x.f));
const INVERSE = /^a(?:sin|cos|tan|sec|csc|cot)h?$/;

// is the variable v in the tree, not as the one that a sum or an integral counts with?
const free = (n, v) => (n.k === 'var' && n.v === v) || (!(BOUND.includes(n.k) && n.v === v) && n.a.some((c) => free(c, v))) || ['lo', 'hi', 'at'].some((k) => n[k] && free(n[k], v));
const BOUND = ['sum', 'product', 'integral', 'deriv', 'limit', 'solve', 'anti', 'derivx'];
const binds = (n, v) => (BOUND.includes(n.k) && n.v === v) || n.a.some((c) => binds(c, v)) || ['lo', 'hi', 'at'].some((k) => n[k] && binds(n[k], v));
// ---------------------------------------------------------------- a tree at random
// (only: the functions and kinds a way into the app knows, a reader of JavaScript that refuses all the others)
function maker(seed0, only) {
  const fns = only ? FNS.filter((x) => only.fns.test(x.n)) : null;
  let seed = seed0 * 7919 + 13;
  const rnd = (n) => { seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff; return Math.floor(seed / 256) % n; };
  const pick = (a) => a[rnd(a.length)];
  const st = (n) => { n.s = n.s.map(() => rnd(720)); return n; };
  const N = (k, a, more) => st(T(k, a, more));
  const digit = () => String(1 + rnd(9));
  const number = () => N('num', [], { v: pick([digit, digit, digit, digit, () => digit() + rnd(10), () => digit() + '.' + digit(), () => '0.' + digit(), () => digit() + 'e' + pick(['', '', '-']) + (1 + rnd(3)), () => '0x' + pick(['F', '1E', 'A2', '1b']), () => String(1000 + rnd(9000)), () => rnd(10) + '.' + rnd(10) + digit()])() });
  const small = () => N('num', [], { v: String(1 + rnd(4)) });
  const whole = () => N('num', [], { v: String(1 + rnd(24)) });
  const inside = () => N('num', [], { v: '0.' + digit() });
  function leaf(vars) { return rnd(3) && vars.length ? N('var', [], { v: pick(vars) }) : rnd(6) === 0 ? N('const', [], { v: pick(['pi', 'pi', 'e']) }) : number(); }
  function call(d, vars) {
    const F = pick(fns || (rnd(2) ? COMMON : FNS)), e = () => tree(d - 1, vars), args = [];
    const one = { r: e, b: small, s: () => (rnd(3) ? N('num', [], { v: pick(['0.5', '1.5', '2', '1', '3', '0.3']) }) : e()), u: () => (rnd(4) ? inside() : e()), i: () => (rnd(5) ? whole() : e()), n: small };
    if (F.args === 'l' || F.args === 'L') for (let n = pick([2, 2, 2, 3, 4]); n > 0; n--) args.push(F.args === 'l' ? e() : (rnd(6) ? whole() : e()));
    else for (const c of F.args) args.push(one[c]());
    return N('fn', args, { f: F.f, n: F.n, bare: F.bare });
  }
  function counted(d, vars) { // (the functions that take a variable)
    const v = pick(['k', 'n', 't', 'y', 'x']);
    let body = tree(d - 1, [v, v]);
    for (let i = 0; i < 5 && !free(body, v); i++) body = tree(d - 1, [v, v]);
    return pick([() => N(pick(['sum', 'sum', 'product']), [body], { v, lo: small(), hi: N('num', [], { v: String(3 + rnd(4)) }) }), () => N('integral', [body], { v, lo: pick([small, () => num('0'), inside])(), hi: N('num', [], { v: String(2 + rnd(4)) }) }),
      () => N('deriv', [body], { v, at: small() }), () => N('limit', [body], { v, at: small() }), () => N('solve', [small(), whole(), whole()], { v })])();
  }
  // bars in bars: |−3| − |x|, |2|x||
  function nested(d, vars) {
    const b = () => N('abs', [rnd(2) ? N('neg', [leaf(vars)]) : leaf(vars)]);
    return pick([() => N(pick(['add', 'sub']), [b(), rnd(2) ? b() : leaf(vars)]), () => N(pick(['add', 'sub']), [leaf(vars), b()]), () => N('mul', [leaf(vars), b()]), () => N('mul', [b(), b()])])();
  }
  function tree(d, vars) {
    if (d <= 0) return leaf(vars);
    const e = () => tree(d - 1, vars), l = () => tree(d - 1 - rnd(2), vars);
    if (only) return pick([() => N('add', [e(), l()]), () => N('sub', [e(), l()]), () => N('mul', [e(), l()]), () => N('mul', [l(), e()]), () => N('div', [e(), l()]), () => N('div', [l(), e()]), () => N('pow', [l(), pick([small, small, () => N('neg', [small()]), () => leaf(vars)])()]), () => N('neg', [e()]), () => call(d, vars), () => call(d, vars), () => call(d, vars), () => leaf(vars)])();
    return pick([() => N('add', [e(), l()]), () => N('sub', [e(), l()]), () => N('add', [e(), l()]), () => N('mul', [e(), l()]), () => N('mul', [l(), e()]), () => N('mul', [l(), l()]), () => N('mul', [e(), l()]), () => N('div', [e(), l()]), () => N('div', [l(), e()]),
      () => N('pow', [l(), pick([small, small, () => N('neg', [small()]), () => leaf(vars)])()]), () => N('pow', [e(), small()]), () => N('neg', [e()]), () => N('abs', [e()]), () => N('abs', [N('neg', [e()])]), () => N('mul', [l(), N('abs', [nested(d, vars)])]), () => N(pick(['abs', 'abs', 'fact']), [N('abs', [nested(d, vars)])]), () => N('abs', [nested(d, vars)]), () => N('fact', [pick([small, small, e, inside])()]), () => N('dfact', [small()]),
      () => N('pct', [pick([number, number, e])()]), () => N('addpct', [e(), small()], { by: pick([1, -1]) }), () => N('mod', [e(), pick([small, small, e])()]), () => N('rem', [e(), pick([small, small, e])()]), () => leaf(vars),
      () => call(d, vars), () => call(d, vars), () => call(d, vars), () => call(d, vars), () => call(d, vars), () => (rnd(3) ? call(d, vars) : counted(d, vars))])();
  }
  const next = () => {
    const LONE = rnd(2) ? ['x', 'x'] : Array(2).fill(pick(['t', 'y', 'k', 'n', 'a', 'm'])), vars = rnd(2) || only ? ['x'] : [], d = 1 + rnd(3), root = !only && rnd(60) === 0 ? N(pick(['anti', 'derivx']), [tree(Math.min(d, 2), LONE)], { v: LONE[0] }) : tree(d, vars);
    // (how the whole is typed: with the decimal comma, with ";" between the arguments, in full-width characters)
    root.way = only ? { comma: rnd(4) === 0 } : { comma: rnd(4) === 0, semi: rnd(6) === 0, wide: rnd(12) === 0 };
    return root;
  };
  next.rnd = rnd;
  return next;
}

// ---------------------------------------------------------------- the writer
const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', SUB = '₀₁₂₃₄₅₆₇₈₉';
const sup = (t) => t.replace(/./g, (c) => (c === '-' ? '⁻' : SUP[Number(c)]));
// A tree that no rule of the manual says how to write: thrown, and the tree is left out
class Undecided extends Error {}
// is it a percent, in brackets too? What 3% is of in (2%) + 3% no rule says
const percent = (n) => n.k === 'pct' || (n.k === 'neg' && percent(n.a[0]));
// A text written: { t, c: its kind, neg: begins with a sign, bare: ends with a function without brackets, first: begins with a percent, mod: its first factor is a mod }
// c: sum | mul | side (a product with no sign, no space) | far (with a space) | neg | pow | num | name | par | call | callsp (a space before its bracket) | rootp | bare | bars | fact | pct | mod
// (D-137: diff(2t) is 2 and integrate(2t) t² + C: a variable that is the only letter may be left out)
const lone0 = (n) => n.s[2] % 2 === 1 && free(n.a[0], n.v) && !BOUND.some((k) => has(n.a[0], k));
const has = (n, k) => n.k === k || n.a.some((c) => has(c, k));
function write(root) {
  const way = root.way || {};
  // (way.names: the letters of the tree written with other names, x₁, α, rate, tree-forms.cjs, letters; beside such a name only a number stands without a sign)
  const named = (v) => (way.names && way.names[v]) || v, other = (n) => !!way.names && n.k === 'var' && !!way.names[n.v], lone = (n) => !(way.names && way.names[n.v]) && lone0(n);
  const sep = (n, i) => (way.comma || way.semi ? ';' : ',') + (n.s[i] % 3 === 1 ? '' : ' ');
  const at = (n, i, list) => list[n.s[i] % list.length];
  const par = (n) => { const w = W(n); return { t: n.s[4] % 9 === 8 ? '( ' + w.t + ' )' : '(' + w.t + ')', c: 'par' }; };
  const as = (n, kinds, test) => { const w = W(n); return KINDS(kinds).includes(w.c) && !(test && !test(w)) ? w : par(n); };
  const KINDS = (l) => (l.includes('call') ? l.concat('ref') : l); // (#1 and ans stand where the call of a function does)
  const TIGHT = ['num', 'name', 'par', 'call', 'bars'];
  const args = (n) => n.a.map((x) => W(x).t).join(sep(n, 3));
  const op = (n, i, o) => at(n, i, [' ' + o + ' ', o, o, ' ' + o + ' ', o, o + ' ', ' ' + o]);
  function bareArg(n, root) { // what a function without brackets takes, and nothing that a rule does not give it
    const w = W(n);
    // (D-137, the owner 12-23 05:35: ln 5! is ln(5!), sin 0.5! sin(0.5!); of √5! and sqrt 5! nothing is said there)
    if ((n.k === 'fact' || n.k === 'dfact') && !root && ['num', 'var', 'const'].includes(n.a[0].k) && !/^0x/i.test(n.a[0].v)) return { t: w.t };
    if (n.k === 'num' && !/^0x/i.test(n.v)) return { t: w.t };
    if (n.k === 'var' || n.k === 'const') return { t: w.t };
    if (n.k === 'mul' && w.c === 'side' && n.a[0].k === 'num' && !/^0x/i.test(n.a[0].v) && ['var', 'const'].includes(n.a[1].k)) return { t: w.t };
    if (n.k === 'pow' && n.a[0].k === 'var' && n.a[1].k === 'num' && /^\d$/.test(n.a[1].v)) return { t: W(n.a[0]).t + (n.s[0] % 2 ? '^' + n.a[1].v : sup(n.a[1].v)) };
    if (n.k === 'abs' || n.k === 'degree') return { t: w.t };
    if (n.k === 'pow' && n.a[0].k === 'abs' && n.a[1].k === 'num' && /^\d$/.test(n.a[1].v)) return { t: W(n.a[0]).t + (n.s[0] % 2 ? '^' + n.a[1].v : sup(n.a[1].v)) };
    if (n.k === 'fn' && (w.c === 'bare' || w.c === 'call')) return { t: w.t };
    return null;
  }
  function call(n, power) {
    const root = /^[√∛∜]$/.test(n.n), log = /^log[₂₃₅₁]/.test(n.n), one = n.a.length === 1, name = n.n;
    if (!power && INVERSE.test(n.f) && n.s[1] % 5 === 4) return call(Object.assign({}, n, { f: n.f.slice(1), n: n.f.slice(1), s: [n.s[0], 0, n.s[2], n.s[3], n.s[4]] }), n.s[2] % 2 ? '^-1' : '⁻¹');
    if (n.bare && one && n.s[0] % 2) {
      const b = bareArg(n.a[0], root || /^(?:sqrt|cbrt)$/.test(name));
      if (b && !(power && /^(?:lg|sgn|zeta|lambertw|productlog|digitSum|digitalRoot|normdist)$/.test(name)) && !(root && power && !/^²/.test(power))) {
        const gap = root ? (n.s[2] % 6 === 5 ? ' ' : '') : /^\|/.test(b.t) ? (n.s[2] % 2 ? ' ' : '') : log && /^\d/.test(b.t) ? (n.s[2] % 2 ? ' ' : '') : b.t === 'x' && !power && /^(?:sin|cos|tan|ln|log)$/.test(name) && n.s[2] % 7 === 6 ? '' : ' ';
        return { t: name + (power || '') + gap + b.t, c: 'bare', bare: true };
      }
    }
    const space = !root && n.s[2] % 8 === 7;
    let inside = args(n);
    if (/^(?:max|min|total|mean|median|rms|geomean)$/.test(n.f) && !way.comma && !way.semi && n.s[1] % 6 === 5) inside = '[' + inside.replace(/,\s*/g, ', ') + ']';
    if (!one && /^\[/.test(inside) && !n.a.every((x) => ['num', 'var'].includes(x.k))) inside = args(n);
    return { t: name + (power || '') + (space ? ' ' : '') + '(' + inside + ')', c: space ? 'callsp' : root ? 'rootp' : 'call' };
  }
  function W(n) {
    switch (n.k) {
      case 'num': {
        let t = n.v;
        if (/^0\.\d/.test(t) && n.s[0] % 4 === 3) t = t.slice(1);
        if (/^\d{4}$/.test(t) && n.s[0] % 4 === 3) t = t[0] + ' ' + t.slice(1);
        if (/^\de/.test(t) && n.s[0] % 4 === 3) t = t.replace('e', 'E');
        return { t: way.comma ? t.replace('.', ',') : t, c: 'num' };
      }
      case 'var': return { t: named(n.v), c: 'name' };
      case 'const': return { t: n.v === 'pi' ? at(n, 0, ['π', 'π', 'pi']) : at(n, 0, ['e', 'e', 'ℯ']), c: 'name' };
      case 'add': case 'sub': {
        // (D-137: a percent in brackets is a number alone, 2 − (3%) is 1.97 and 100 + (10%) 100.1; without them it is of what is before it, addpct)
        const a = W(n.a[0]), b = percent(n.a[1]) ? par(n.a[1]) : as(n.a[1], ['mul', 'side', 'far', 'pow', 'num', 'name', 'par', 'call', 'callsp', 'rootp', 'bare', 'bars', 'fact', 'mod'], (w) => !w.neg && !w.first);
        return { t: a.t + op(n, 0, n.k === 'add' ? '+' : at(n, 1, ['-', '−'])) + b.t, c: 'sum', neg: a.neg, bare: b.bare, first: a.first || a.c === 'pct' };
      }
      // (x + 10% is x · 1.1, also where x is a sum; what the percent is of when it begins with a sign is not decided)
      case 'addpct': { if (percent(n.a[0])) throw new Undecided(); const a = as(n.a[0], ['sum', 'mul', 'side', 'pow', 'num', 'name', 'par', 'call', 'bars', 'fact'], (w) => !w.neg); if (a.first) throw new Undecided(); return { t: a.t + op(n, 0, n.by > 0 ? '+' : at(n, 1, ['-', '−'])) + W(n.a[1]).t + '%', c: 'sum', neg: a.neg, after: true }; }
      case 'neg': { const a = as(n.a[0], ['mul', 'side', 'pow', 'num', 'name', 'par', 'call', 'callsp', 'rootp', 'bare', 'bars', 'fact', 'pct'], (w) => !w.neg && !w.mod); return { t: at(n, 0, ['-', '-', '−']) + a.t, c: 'neg', neg: true, bare: a.bare, first: a.c === 'pct' }; }
      case 'mul': {
        const [x, y] = n.a;
        const lead = (q) => (['mul', 'pow', 'div'].includes(q.k) ? lead(q.a[0]) : q), tail = (q) => (['mul', 'pow', 'neg'].includes(q.k) ? tail(q.a[q.a.length - 1]) : q.k === 'fn' && q.a.length === 1 ? tail(q.a[0]) : q);
        const apart = way.names && ((other(tail(x)) && !(tail(x).k === 'var' && /^[α-ω]$/u.test(named(tail(x).v)) && y.k === 'var' && y.v === 'x')) || (other(lead(y)) && !(x.k === 'num' && !/^0x/i.test(x.v))));
        if (n.s[0] % 2 && !apart) { // side by side, where the rules read one product and the two do not run into one name or number
          const a = W(x), b = W(y);
          // (3sin 9 and x after it would be 3 sin(9x))
          const left = !a.bare && TIGHT.concat(['side', 'rootp']).includes(a.c) || (a.c === 'pow' && (/[²³⁴⁵⁶⁷⁸⁹⁰¹]$/.test(a.t) ? true : /^[\p{L}(]/u.test(b.t)));
          const right = ['name', 'par', 'call', 'rootp', 'bars', 'pow', 'bare'].includes(b.c) && !b.neg && !/^[\d.,]/.test(b.t);
          const joins = /\p{L}$/u.test(a.t) && /^\p{L}/u.test(b.t), number = /[\d.]$/.test(a.t);
          if (left && right && !a.neg) {
            if (n.s[1] % 3 === 1 && !(joins && !(/(?:^|[^\p{L}])[xπ]$/u.test(a.t) && /^(?:[xπ]$|(?:sin|cos|tan|ln|exp|sqrt|log)(?:\(|²))/.test(b.t))) && !(/^0x[\da-f]*$/i.test(a.t) && !/^[(|√]/.test(b.t)) && !(number && /^[eℯE](?![\p{L}])/u.test(b.t)) && !(number && /^ex?p?i?\d/.test(b.t)))
              return { t: a.t + b.t, c: 'side', bare: b.bare };
            return { t: a.t + ' ' + b.t, c: 'far', bare: b.bare };
          }
          if (y.k === 'pct' && y.a[0].k === 'num' && (a.c === 'name' || a.c === 'par') && !/\p{L}{2}$/u.test(a.t)) return { t: a.t + ' ' + b.t, c: 'far', after: true }; // (x 10%)
        }
        const a = as(x, ['mul', 'side', 'far', 'pow', 'num', 'name', 'par', 'call', 'callsp', 'rootp', 'bare', 'bars', 'fact', 'pct', 'mod', 'neg'], (w) => !(w.neg && w.first));
        const sign = y.k === 'neg' && y.a[0].k === 'num' && n.s[2] % 2;
        const b = sign ? { t: W(y).t } : as(y, ['pow', 'side', 'num', 'name', 'par', 'call', 'callsp', 'rootp', 'bare', 'bars', 'fact', 'pct']);
        return { t: a.t + op(n, 2, at(n, 3, ['×', '×', '*', '·', '⋅'])) + b.t, c: 'mul', neg: a.neg, bare: b.bare, mod: a.c === 'mod' || a.mod, first: a.c === 'pct' || a.first, after: b.c === 'pct' };
      }
      case 'div': {
        // (a function without brackets before "/": sin x/2 is not decided. A product with a space right after a division neither, but for the one below)
        const a = as(n.a[0], ['mul', 'side', 'pow', 'num', 'name', 'par', 'call', 'callsp', 'rootp', 'bars', 'fact', 'pct', 'mod', 'neg'], (w) => !w.bare && !(w.neg && w.first)), b = as(n.a[1], ['side', 'pow', 'num', 'name', 'par', 'call', 'rootp', 'bars', 'fact', 'pct', 'bare']);
        return { t: a.t + op(n, 0, at(n, 1, ['/', '/', '÷', '÷', '∕'].slice(0, 4))) + b.t, c: 'mul', neg: a.neg, bare: b.bare, mod: a.c === 'mod' || a.mod, first: a.c === 'pct' || a.first, after: b.c === 'pct' };
      }
      case 'pow': {
        const [x, y] = n.a, small = y.k === 'num' && /^\d$/.test(y.v) ? y.v : y.k === 'neg' && y.a[0].k === 'num' && /^\d$/.test(y.a[0].v) ? '-' + y.a[0].v : null;
        // (min² is the minute, rem², lb², li², Ci² units: core/src/functions.ts, OTHER_NAMES)
        if (x.k === 'fn' && small !== null && Number(small) >= 2 && !/^(?:∛|∜|log[2₂₁₃₅_]?.*|exp\d+|root|abs|min|rem|mod|lb|li|Ci)$/.test(x.n) && n.s[0] % 2) return call(x, n.s[1] % 2 ? '^' + small : sup(small));
        const b = as(x, ['num', 'name', 'par', 'call', 'bars', 'pct'], () => !(x.k === 'const' && x.v === 'pi' && false));
        if (small !== null && n.s[1] % 3 === 1) return { t: b.t + sup(small), c: 'pow' };
        const p = small !== null ? { t: small } : ['num', 'var', 'const'].includes(y.k) ? W(y) : (y.k === 'fact' || y.k === 'pow') && n.s[3] % 2 ? as(y, ['fact', 'pow']) : par(y);
        return { t: b.t + (n.s[2] % 8 === 7 ? ' ^ ' : '^') + p.t, c: 'pow' };
      }
      case 'abs': { const i = W(n.a[0]); return n.s[0] % 8 === 7 ? { t: 'abs(' + i.t + ')', c: 'call' } : { t: '|' + i.t + '|', c: 'bars' }; }
      case 'fact': { const a = as(n.a[0], ['num', 'name', 'par', 'call', 'bars', 'rootp']); return { t: a.t + '!', c: 'fact' }; }
      case 'dfact': return { t: W(n.a[0]).t + (n.s[0] % 3 === 2 ? '‼' : '!!'), c: 'fact' };
      case 'pct': return { t: as(n.a[0], ['num', 'name', 'par']).t + '%', c: 'pct' };
      case 'mod': case 'rem': {
        const [x, y] = n.a;
        const a = as(x, ['num', 'name', 'par', 'call', 'pct', 'bars', 'fact', 'neg'], (w) => !w.neg || (x.k === 'neg' && x.a[0].k === 'num')), b = as(y, ['num', 'name', 'par', 'call', 'pct']);
        if (n.k === 'mod' && x.k === 'num' && y.k === 'num' && /^\d+$/.test(x.v + y.v) && n.s[0] % 3 === 2) return { t: x.v + '%' + y.v, c: 'mod' };
        const near = /[)|!%]$/.test(a.t) && n.s[1] % 6 === 5 ? '' : ' ';
        return { t: a.t + near + n.k + ' ' + b.t, c: 'mod', neg: a.neg };
      }
      case 'fn': return call(n);
      case 'degree': return { t: W(n.a[0]).t + '°', c: 'par' };
      case 'ref': return { t: n.how, c: 'ref' };
      case 'sum': case 'product': {
        const name = n.k === 'sum' ? at(n, 0, ['sum', 'sum', '∑', 'Σ']) : at(n, 0, ['product', 'product', '∏', 'Π']), p = [W(n.a[0]).t, W(n.lo).t, W(n.hi).t], s = sep(n, 3);
        return { t: name + '(' + (n.s[1] % 4 === 3 ? [p[0], named(n.v), p[1], p[2]] : p.concat(named(n.v))).join(s) + ')', c: 'call' };
      }
      case 'integral': return { t: at(n, 0, ['integrate', 'integrate', '∫', 'integral']) + '(' + [W(n.a[0]).t, W(n.lo).t, W(n.hi).t, named(n.v)].join(sep(n, 3)) + ')', c: 'call' };
      case 'deriv': return { t: at(n, 0, ['diff', 'diff', 'derivative']) + '(' + [W(n.a[0]).t, named(n.v), '1', W(n.at).t].join(sep(n, 3)) + ')', c: 'call' };
      case 'limit': return { t: at(n, 0, ['limit', 'limit', 'lim']) + '(' + [W(n.a[0]).t, W(n.at).t, named(n.v)].join(sep(n, 3)) + ')', c: 'call' };
      case 'solve': return { t: 'solve(' + W(n.a[0]).t + (other({ k: 'var', v: n.v }) && /^0x/i.test(n.a[0].v || '') ? ' × ' : '') + named(n.v) + op(n, 0, '+') + W(n.a[1]).t + op(n, 1, '=') + W(n.a[2]).t + sep(n, 3) + named(n.v) + ')', c: 'call' };
      case 'anti': if (n.s[2] % 4 === 2 && !/..|[α-ω]/u.test(named(n.v))) return { t: '∫ ' + W(n.a[0]).t + ' d' + named(n.v), c: 'call' }; // (∫ 2x + 1 dx)
        return { t: at(n, 0, ['integrate', 'integrate', '∫', 'integral']) + (n.s[1] % 6 === 5 ? ' ' : '') + '(' + W(n.a[0]).t + (lone(n) ? '' : sep(n, 3) + named(n.v)) + ')', c: 'call' };
      case 'derivx': return { t: at(n, 0, ['diff', 'diff', 'derivative']) + (n.s[1] % 6 === 5 ? ' ' : '') + '(' + W(n.a[0]).t + (lone(n) ? '' : sep(n, 3) + named(n.v)) + ')', c: 'call' };
      case 'form': { const list = way.comma || way.semi ? ';' : ',', t = n.t.replace(/\u0001/g, way.comma ? ',' : '.').replace(/\u0002/g, list + (n.s[0] % 3 ? ' ' : '')); if (way.comma && /\d\.(?!\d)/.test(t)) throw new Undecided(); return { t: way.comma ? t.replace(/(\d), (?=\p{L})/gu, '$1; ') : t, c: n.c, first: n.first }; } // (tree-forms.cjs)
      default: throw new Error('a kind of tree not known: ' + n.k);
    }
  }
  const t = W(root).t;
  // (2026-12-23 is a date for the engine: 8281-9-2 is not two subtractions; decided)
  if (/(?<![\d.,])\d{4}\s*[-−]\s*\d{1,2}\s*[-−]\s*\d{1,2}(?![\d.,])/.test(t)) throw new Undecided();
  return way.wide ? t.replace(/[!-~]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0xFEE0)) : t;
}

// ---------------------------------------------------------------- may the bars of a text be paired in one way only?
// (|2|-3|+1| is |2| − 3 · |+1| and |2 · |−3| + 1|: no rule decides it, so it is not a form to test.) Every way to take each bar as an opening or a closing one
// is tried: an opening one stands before the beginning of a value, a closing one after the end of one, brackets do not cross; no function of the app is used
function barsClear(typed) {
  const t = typed.replace(/[！-～]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0));
  if (!t.includes('|')) return true;
  if (/(^|[^\p{L}\d.,])\d+\s*\|\s*\d+(?![\d.,]|\p{L})/u.test(t)) return false; // (5|3 is the OR of the bits)
  let ways = 0;
  const go = (i, stack, closed) => { // (stack: the places of the open brackets and bars; closed: the last bar was a closing one)
    if (ways > 1) return;
    const top = () => (stack.length ? t[stack[stack.length - 1]] : '');
    for (; i < t.length; i++) {
      const c = t[i];
      if (c === '(' || c === '[') stack = stack.concat(i);
      else if (c === ')' || c === ']') { if (top() === '|') return; stack = stack.slice(0, -1); }
      else if ((c === ';' || (c === ',' && !/\d/.test(t[i + 1] || ''))) && top() === '|') return;
      else if (c === '|') {
        const before = t.slice(0, i).trimEnd(), after = t.slice(i + 1).trimStart();
        const ended = before.endsWith('|') ? closed : /[\p{L}\d)\]!‼%²³¹⁰⁴-⁹]$/u.test(before) && !/(?<!\p{L})(?:mod|rem|sin|cos|tan|ln|log)$/u.test(before);
        if (top() === '|' && ended) go(i + 1, stack.slice(0, -1), true);
        if (/^[\p{L}\d.,([√∛∜∑∏∫|+\-−]/u.test(after)) go(i + 1, stack.concat(i), false);
        return;
      }
    }
    if (!stack.length) ways++;
  };
  go(0, [], false);
  return ways === 1;
}

module.exports = { Undecided, free, binds, T, num, maker, write, barsClear, FNS };
