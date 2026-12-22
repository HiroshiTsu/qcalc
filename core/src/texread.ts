// QCalc core: the LaTeX of the textbook input (MathLive's, and what QMath draws) read into the tree of an expression (2.2.1, S3 of handoff/plan/one-parser-221.md).
// Until then mltex.js wrote a text with brackets by guess, which was read again: a space lost (0xF e), a date made of three numbers, a divisor grown.
// The layout says what belongs together ({ }, the bar of a fraction, a root), so the tree is made straight from it. The levels, from the outside:
//   to, where · or · and · = < > · + − · × ÷ mod rem %, from the left · a sign · factors side by side · ^ ! % ° · one thing
// What follows ÷ is its divisor up to the next sign or space (7 ÷ 2π is 7 ÷ (2π); C7, the owner, 12-22). A box that is still empty is a hole.
import { BARE_NAMES, isPowered } from './functions.ts';
import type { Node, Term } from './node.ts';

type Tok = { readonly t: 'cs' | 'ch' | 'num'; readonly v: string; readonly unk?: boolean };
const NAMES: ReadonlyMap<string, string> = new Map(BARE_NAMES.map((n) => [n, n] as [string, string]).concat([['lg', 'log10'], ['lb', 'log2'], ['Re', 're'], ['Im', 'im']],
  ['max', 'min', 'gcd', 'det', 'arg', 'deg', 'dim', 'ker', 'Pr', 'sgn'].map((n) => [n, n] as [string, string])));
const LETTERS: ReadonlyMap<string, string> = new Map(('pi π infty ∞ infin ∞ exponentialE e imaginaryI i imaginaryJ i ell ℓ alpha α beta β gamma γ delta δ epsilon ε varepsilon ε zeta ζ eta η theta θ vartheta θ iota ι ' +
  'kappa κ lambda λ mu μ nu ν xi ξ rho ρ sigma σ tau τ upsilon υ phi φ varphi φ chi χ psi ψ omega ω Gamma Γ Delta Δ Theta Θ Lambda Λ Xi Ξ Pi Π Sigma Σ Phi Φ Psi Ψ Omega Ω')
  .split(' ').reduce((l: [string, string][], w, i, all) => { if (i % 2) l.push([all[i - 1], w]); return l; }, []));
const SPACE = new Set([',', ';', ':', '!', ' ', 'quad', 'qquad', 'enspace', 'thinspace', 'medspace', 'thickspace', 'negthinspace', 'nobreakspace', 'displaystyle', 'textstyle', 'mathstrut', 'limits', 'nolimits']);
const COMPARE: ReadonlyMap<string, string> = new Map([['=', '='], ['<', '<'], ['>', '>'], ['lt', '<'], ['gt', '>'], ['le', '≤'], ['leq', '≤'], ['ge', '≥'], ['geq', '≥'], ['ne', '≠'], ['neq', '≠'], ['approx', '≈'], ['equiv', '='], ['≤', '≤'], ['≥', '≥'], ['≠', '≠'], ['≈', '≈']]);
const PRODUCT: ReadonlyMap<string, string> = new Map([['times', '×'], ['cdot', '×'], ['ast', '×'], ['*', '×'], ['×', '×'], ['·', '×'], ['div', '÷'], ['÷', '÷'], ['/', '/'], ['bmod', 'mod'], ['mod', 'mod']]);
const LOGIC: ReadonlyMap<string, string> = new Map([['land', 'and'], ['wedge', 'and'], ['and', 'and'], ['lor', 'or'], ['vee', 'or'], ['or', 'or']]);
const TO = new Set(['to', 'rightarrow', 'longrightarrow', 'mapsto']);
const TEXT = new Set(['text', 'mathrm', 'mathit', 'textrm', 'mathbf', 'mathsf', 'operatorname', 'textit', 'mbox', 'mathnormal', 'mathup']);
const LETTER = /^\p{L}$/u, NOWHERE = { a: -1, b: -1 } as const;

function tokens(s: string): Tok[] {
  const out: Tok[] = [];
  for (const m of s.matchAll(/\\([A-Za-z]+) *|\\([\s\S])|(\d+(?:\.\d+)?|\.\d+)(?:\{,\}(\d+))?|\s+|(\\$)|([\s\S])/gu)) {
    if (m[1] !== undefined || m[2] !== undefined) out.push({ t: 'cs', v: m[1] !== undefined ? m[1] : m[2] });
    // (MathLive writes a decimal comma as {,}: 1{,}5)
    else if (m[3] !== undefined) { if (m[4] === undefined || !m[3].includes('.')) out.push({ t: 'num', v: m[3] + (m[4] === undefined ? '' : '.' + m[4]) }); else out.push({ t: 'num', v: m[3] }, { t: 'ch', v: ',' }, { t: 'num', v: m[4] }); } else if (m[5] !== undefined) throw new Error('a lone \\');
    else if (m[6] !== undefined) out.push({ t: 'ch', v: m[6] });
  }
  // (the groups of the digits of one number, 1\,000\,000 and 0.583\,333: two numbers side by side are drawn with a dot)
  for (let i = 0; i < out.length; i++) {
    if (out[i].t !== 'num') continue;
    const whole = !out[i].v.includes('.') && out[i].v.length < 4;
    while (whole || out[i].v.includes('.')) {
      const s = out[i + 1], n = out[i + 2], dec = out[i].v.includes('.');
      if (!s || !n || s.t !== 'cs' || s.v !== ',' || n.t !== 'num' || !(dec ? /^\d{1,3}$/ : /^\d{3}(?:\.\d*)?$/).test(n.v)) break;
      out.splice(i, 3, { t: 'num', v: out[i].v + n.v });
    }
  }
  return out;
}

/** Reads the LaTeX; throws an Error for a layout that is no expression. isFunction: is this letter before a bracket a function (else a factor)? */
export function readTeX(latex: string, isFunction: (letter: string) => boolean = (l) => 'fghO'.includes(l)): Node {
  const T = tokens(latex);
  let p = 0, inBars = 0; // (inBars: a | here closes the one that is open)
  const fail = (why: string): never => { throw new Error(why); };
  const ch = (v: string, k = 0): boolean => { const t = T[p + k]; return !!t && t.t === 'ch' && t.v === v; };
  const cs = (v: string, k = 0): boolean => { const t = T[p + k]; return !!t && t.t === 'cs' && t.v === v; };
  const need = (v: string): void => { if (!ch(v)) fail('a ' + (v === '}' ? '{' : v === ')' ? '(' : v === ']' ? '[' : v) + ' is not closed'); p++; };
  const spaces = (): boolean => { const from = p; while (T[p] && T[p].t === 'cs' && SPACE.has(T[p].v)) p++; return p !== from; };
  const mk = <X extends object>(x: X): X & typeof NOWHERE => Object.assign({}, NOWHERE, x);
  const hole = (): Node => mk({ k: 'hole' as const });
  const name = (n: string, unk?: boolean): Node => mk({ k: 'name' as const, name: n, as: unk ? 'unknown' as const : 'var' as const });
  const num = (text: string): Node => mk({ k: 'num' as const, text });
  const call = (n: string, args: readonly Node[], inv?: boolean): Node => mk(inv ? { k: 'call' as const, name: n, args, bare: false, inv } : { k: 'call' as const, name: n, args, bare: false });
  // the word of a \mathrm{…}, \text{…}: its characters
  function word(): string {
    if (!ch('{')) { const t = T[p++]; return t ? LETTERS.get(t.v) || t.v : ''; }
    let s = '', deep = 0;
    for (p++; T[p]; p++) {
      const t = T[p];
      if (ch('}') && deep === 0) { p++; return s; }
      if (ch('{')) deep++; else if (ch('}')) deep--;
      s += t.t === 'cs' ? (t.v === '_' || t.v === ' ' ? t.v : SPACE.has(t.v) ? ' ' : LETTERS.get(t.v) || '') : t.v;
    }
    return fail('a { is not closed');
  }
  // {…} as an expression, or without braces one character, as TeX takes it (\frac14 is 1/4, \sqrt23 is √2 · 3)
  function box(): Node {
    spaces();
    if (ch('{')) { p++; const e = ch('}') ? hole() : whole(); need('}'); return e; }
    const t = T[p] || fail('something is missing at the end');
    if (t.t === 'num') { if (t.v.length > 1) T.splice(p, 1, { t: 'num', v: t.v[0] }, { t: 'num', v: t.v.slice(1) }); return num(T[p++].v); }
    return one();
  }
  // values between "," up to the end (not taken)
  function list(end: () => boolean): Node[] {
    const out: Node[] = [];
    for (;;) {
      spaces();
      out.push(end() || ch(',') || ch(';') ? hole() : whole());
      if (ch(',') || ch(';')) { p++; continue; }
      if (end()) return out;
      fail(T[p] ? 'left over: ' + T[p].v : 'a bracket is not closed');
    }
  }
  // (…) or \left(…\right), its values; null: none here
  function brackets(): Node[] | null {
    if (ch('(')) { p++; const l = list(() => ch(')')); p++; return l; }
    if (cs('left') && ch('(', 1)) { p += 2; const l = list(() => cs('right')); p += 2; return l; }
    return null;
  }
  // a function: its powers before the argument, then (…) or the factors after it (\sin 2x is sin(2x)), up to the next function
  function func(n: string): Node {
    let sub: Node | null = null, sup: Node | null = null;
    for (;;) { if (ch('_') && !sub) { p++; sub = box(); } else if (ch('^') && !sup) { p++; sup = box(); } else if (!spaces()) break; }
    const args = brackets() || [side(false, true) || fail('a function without its argument')];
    if (sub && n !== 'log') fail('a subscript on ' + n);
    const base = sub && sub.k === 'num' && (sub.text === '10' || sub.text === '2') ? sub.text : '';
    const inverse = !!sup && sup.k === 'neg' && sup.x.k === 'num' && sup.x.text === '1' && isPowered(n);
    const f = base ? call('log' + base, args) : call((inverse ? 'arc' : '') + n, sub ? args.concat(sub) : args, inverse);
    return sup && !inverse ? mk({ k: 'pow' as const, base: f, exp: sup }) : f;
  }
  // the expression after ∑, ∏, lim, d/dx: the factors after it
  const body = (): Node => side(false, false) || fail('a big operator without its expression');
  const variable = (): Node => { const e = one(); return e.k === 'name' ? e : fail('the variable'); };
  // the values below and above ∫, ∑, ∏, lim
  function limits(): { sub: Node | null; sup: Node | null } {
    let sub: Node | null = null, sup: Node | null = null;
    for (;;) { if (ch('_') && !sub) { p++; sub = box(); } else if (ch('^') && !sup) { p++; sup = box(); } else if (!spaces()) return { sub, sup }; }
  }
  // is it the d of dx, at place k: its length, or 0
  const dAt = (k: number): number => (T[k] && T[k].t === 'cs' && (T[k].v === 'mathrm' || T[k].v === 'operatorname') && T[k + 1] && T[k + 1].v === '{' && T[k + 2] && T[k + 2].v === 'd' && T[k + 3] && T[k + 3].v === '}' ? 4
    : T[k] && ((T[k].t === 'ch' && T[k].v === 'd') || (T[k].t === 'cs' && T[k].v === 'differentialD')) ? 1 : 0);
  // a letter at place k: a variable (\mathit{t} too)
  const letterAt = (k: number): boolean => !!T[k] && ((T[k].t === 'ch' && LETTER.test(T[k].v)) || (T[k].t === 'cs' && (T[k].v === 'mathit' || (LETTER.test(LETTERS.get(T[k].v) || '') && T[k].v !== 'pi'))));
  function integral(): Node {
    const { sub, sup } = limits();
    // (the last d and a letter at this level ends it)
    let deep = 0, at = -1, inner = 0; // (inner: the ∫ inside, each with a d of its own)
    for (let k = p; k < T.length && deep >= 0; k++) {
      const v = T[k].v, c = T[k].t;
      if ((c === 'ch' && '{(['.includes(v)) || (c === 'cs' && v === 'left')) deep++; else if ((c === 'ch' && '})]'.includes(v)) || (c === 'cs' && v === 'right')) deep--;
      else if (deep === 0 && c === 'cs' && /^int(?:op)?$/.test(v)) inner++;
      else if (deep === 0 && dAt(k) && letterAt(k + dAt(k))) { if (inner) { inner--; k += dAt(k); } else { at = k; if (dAt(k) === 4) break; } }
    }
    if (at === -1) fail('an integral without d x');
    // (what is before it, an expression of its own: ∫ dx is ∫ 1 dx)
    const rest = T.splice(at);
    spaces();
    const f = p === T.length ? num('1') : whole();
    if (p !== T.length) fail('left over: ' + T[p].v);
    T.push(...rest);
    p += dAt(p);
    const v = variable();
    if (!sub && !sup) return call('integrate', [f, v]);
    return call('integrate', [f, sub || fail('an integral with one limit'), sup || fail('an integral with one limit'), v]);
  }
  // \frac{d}{dx} f, \frac{d^{2}}{dx^{2}} f; null: an ordinary fraction (p as it was)
  function derivative(): Node | null {
    const from = p;
    const no = (): null => { p = from; return null; };
    if (!ch('{') || !dAt(p + 1)) return no();
    p += 1 + dAt(p + 1);
    let order: Node | null = null;
    if (ch('^')) { p++; order = box(); }
    if (!ch('}') || !ch('{', 1) || !dAt(p + 2)) return no();
    p += 2 + dAt(p + 2);
    if (!letterAt(p)) return no();
    const v = variable();
    if (ch('^')) { p++; box(); }
    if (!ch('}')) return no();
    p++;
    const f = body();
    return call('diff', order ? [f, v, order] : [f, v]);
  }
  // \left. f \right|_{x=a}: the derivative at a, else f where x = a
  function valueAt(e: Node, from: number): Node {
    if (!ch('_')) return mk({ k: 'group' as const, x: [e] });
    p++;
    const c = box();
    if (c.k !== 'compare' || c.op !== '=' || c.l.k !== 'name') return fail('a value at a point without x = a');
    const v = c.l.name;
    if (e.k === 'call' && e.name === 'diff' && e.args.length < 4 && e.args[1].k === 'name' && e.args[1].name === v) return call('diff', [e.args[0], e.args[1], e.args[2] || num('1'), c.r]);
    // ("where" is of the whole expression: beside something else there is no place for it)
    if (from > 0 || p < T.length) fail('a value at a point beside something else');
    return mk({ k: 'where' as const, x: e, by: c });
  }
  function matrix(): Node {
    const env = word(), rows: Node[][] = [];
    if (!/^(?:[bpBv]?matrix|array|smallmatrix)$/.test(env)) fail('\\begin{' + env + '}');
    if (env === 'array' && ch('{')) word();
    for (let row: Node[] = []; ;) {
      spaces();
      row.push(ch('&') || cs('\\') || cs('end') ? hole() : whole());
      if (ch('&')) { p++; continue; }
      if (row.length > 1 || row[0].k !== 'hole' || !cs('end')) rows.push(row);
      if (cs('\\')) { p++; row = []; continue; }
      if (!cs('end')) fail('a matrix is not closed');
      p++; word();
      const m = mk({ k: 'matrix' as const, rows });
      return env === 'vmatrix' ? call('det', [m]) : m;
    }
  }
  // one thing, without what stands after it (^, !, %)
  function one(): Node {
    const t = T[p++] || fail('something is missing at the end'), v = t.v;
    if (t.t === 'num') return num(v);
    if (t.t === 'ch') {
      if (v === '{') { p--; return box(); }
      if (v === '(') { p--; return mk({ k: 'group' as const, x: brackets() as Node[] }); }
      if (v === '[') { const l = list(() => ch(']')); p++; return mk({ k: 'matrix' as const, rows: [l] }); }
      if (v === '|') { inBars++; const e = whole(); inBars--; need('|'); return mk({ k: 'abs' as const, x: e }); }
      if (v === '∞' || LETTER.test(v)) { const f = LETTER.test(v) && isFunction(v) && brackets(); return f ? call(v, f) : name(v); }
      if (v === '□') return hole();
      return fail(v === '^' || v === '_' ? 'a script without a base' : 'left over: ' + v);
    }
    if (v === 'left') {
      const from = p - 1, o = T[p++], b = o ? o.v : '';
      if (b === '(') { p -= 2; return mk({ k: 'group' as const, x: brackets() as Node[] }); }
      if (b === '[' || b === 'lbrack') { const l = list(() => cs('right')); p += 2; return mk({ k: 'matrix' as const, rows: [l] }); }
      if (!/^(?:\.|\||l?vert|\{|lbrace|langle|lfloor|lceil|Vert|lVert)$/.test(b)) fail('\\left' + b);
      spaces();
      const e = cs('right') ? hole() : whole();
      if (!cs('right')) fail('a \\left is not closed');
      p += 2;
      if (b === '.') return valueAt(e, from);
      if (b === 'Vert' || b === 'lVert' || (o.t === 'cs' && b === '|')) return mk({ k: 'norm' as const, x: e });
      return b === '|' || b === 'vert' || b === 'lvert' ? mk({ k: 'abs' as const, x: e }) : b === 'lfloor' ? call('floor', [e]) : b === 'lceil' ? call('ceil', [e]) : mk({ k: 'group' as const, x: [e] });
    }
    if (v === 'vert' || v === 'lvert' || v === 'lfloor' || v === 'lceil') {
      const e = whole(), c = T[p] ? T[p].v : '';
      if (c !== { vert: 'vert', lvert: 'rvert', lfloor: 'rfloor', lceil: 'rceil' }[v]) fail('a \\' + v + ' is not closed');
      p++;
      return v === 'lfloor' ? call('floor', [e]) : v === 'lceil' ? call('ceil', [e]) : mk({ k: 'abs' as const, x: e });
    }
    if (/^[dtc]?frac$/.test(v)) { const d = derivative(); if (d) return d; const l = box(); return mk({ k: 'div' as const, op: '/' as const, l, r: box() }); }
    if (v === 'sqrt') {
      let n: Node | null = null;
      if (ch('[')) { p++; n = ch(']') ? hole() : whole(); need(']'); }
      const e = box();
      return n === null ? call('sqrt', [e]) : n.k === 'num' && n.text === '3' ? call('cbrt', [e]) : call('root', [e, n]);
    }
    if (v === 'int' || v === 'intop') return integral();
    if (v === 'sum' || v === 'prod') {
      const { sub, sup } = limits();
      if (!sub || !sup) return fail('a sum without its limits');
      if (sub.k !== 'compare' || sub.op !== '=' || sub.l.k !== 'name') return fail('the index of a sum');
      return call(v === 'sum' ? 'sum' : 'product', [body(), sub.r, sup, sub.l]);
    }
    if (v === 'lim') {
      spaces();
      if (!ch('_') || !ch('{', 1)) fail('a limit without its variable');
      p += 2;
      spaces();
      const x = variable();
      spaces();
      if (!T[p] || !TO.has(T[p].v)) fail('the variable of a limit');
      p++;
      // (x → 2⁺: from the right)
      let dir: Node | null = null;
      const end = ((): number => { let deep = 0, k = p; for (; T[k]; k++) { if (T[k].t === 'ch' && T[k].v === '{') deep++; else if (T[k].t === 'ch' && T[k].v === '}' && deep-- === 0) break; } return k; })();
      const braced = !!T[end - 1] && T[end - 1].v === '}', at = end - (braced ? 2 : 1), s = T[at], from = at - (braced ? 2 : 1);
      if (s && s.t === 'ch' && (s.v === '+' || s.v === '-') && T[from] && T[from].v === '^' && (!braced || T[from + 1].v === '{')) { dir = s.v === '+' ? num('1') : mk({ k: 'neg' as const, op: '−', x: num('1') }); T.splice(from, end - from); }
      const a = whole();
      need('}');
      const f = body();
      return call('limit', dir ? [f, a, x, dir] : [f, a, x]);
    }
    if (v === 'begin') return matrix();
    if (TEXT.has(v)) {
      const s = word().trim();
      if (v === 'mathnormal' || v === 'mathup') return /^[\d.]+$/.test(s) ? num(s) : name(s);
      if (/^(?:0[xX][\dA-Fa-f ]+|0[bB][01 ]+|0[oO][0-7 ]+)$/.test(s)) return num(s.replace(/ /g, ''));
      if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(s)) return mk({ k: 'date' as const, text: s });
      if (/^“[^”]*”$/.test(s)) return mk({ k: 'text' as const, text: s.slice(1, -1) });
      if (v === 'mathit') return name(s, true);
      if (v === 'operatorname' || (s.length > 1 && /^[A-Za-z]+$/.test(s) && (ch('(') || cs('left')))) return func(s);
      return s ? name(s) : fail('\\' + v + ' without a word');
    }
    if (v === 'placeholder' || v === 'square') { if (v === 'placeholder' && ch('{')) word(); return hole(); }
    if (NAMES.has(v)) return func(NAMES.get(v) as string);
    if (LETTERS.has(v)) return name(LETTERS.get(v) as string);
    return fail(v === 'right' ? 'a \\right without \\left' : '\\' + v);
  }
  // one thing with its powers, !, %, °, ′ (each on all before it: 3!² is (3!)²)
  function factor(): Node {
    let e = one();
    for (;;) {
      if (ch('^')) {
        p++;
        if (cs('circ') || cs('degree') || (ch('{') && (cs('circ', 1) || cs('degree', 1)) && ch('}', 2))) { p += ch('{') ? 3 : 1; e = mk({ k: 'post' as const, op: '°', x: e }); continue; }
        if (ch('{') && cs('prime', 1) && ch('}', 2)) { p += 3; e = mk({ k: 'post' as const, op: '′', x: e }); continue; }
        e = mk({ k: 'pow' as const, base: e, exp: box() });
        continue;
      }
      // ({^{\circ}}: the degree sign that takes a power after it)
      if (ch('{') && ch('^', 1) && ch('{', 2) && cs('circ', 3) && ch('}', 4) && ch('}', 5)) { p += 6; e = mk({ k: 'post' as const, op: '°', x: e }); continue; }
      const t = T[p], op = !t ? '' : t.t === 'cs' ? ({ '%': '%', degree: '°' } as Record<string, string>)[t.v] || '' : '!%°‰'.includes(t.v) ? t.v : t.v === "'" || t.v === '′' ? '′' : '';
      if (!op) return e;
      p++;
      e = mk({ k: 'post' as const, op, x: e });
    }
  }
  // may a factor begin here?
  function starts(): boolean {
    const t = T[p];
    if (!t) return false;
    if (t.t === 'num') return true;
    if (t.t === 'ch') return '{([□∞'.includes(t.v) || (t.v === '|' && !inBars) || LETTER.test(t.v);
    return !(PRODUCT.has(t.v) || COMPARE.has(t.v) || LOGIC.has(t.v) || TO.has(t.v) || /^(?:right|rvert|vert|rfloor|rceil|end|\\|pm|mp|mathbin|%|colon)$/.test(t.v) || (t.v === 'mathrm' && T[p + 2] && T[p + 1].v === '{' && isWord('rem')) || (t.v === 'text' && (isWord('and') || isWord('or'))));
  }
  // \mathrm{rem}, \text{and}: is the word at p this one?
  const isWord = (w: string): boolean => ch('{', 1) && T.slice(p + 2, p + 2 + w.length).map((x) => x.v).join('') === w && ch('}', 2 + w.length);
  // factors side by side; toSpace: up to a space (the divisor of ÷); arg: the argument of a function without brackets, up to the next function. null: none
  function side(toSpace: boolean, arg: boolean): Node | null {
    const x: Node[] = [];
    let minus = '';
    spaces();
    if (ch('-') || ch('−')) { p++; minus = '−'; spaces(); }
    while (starts() && !(arg && x.length > 0 && T[p].t === 'cs' && (NAMES.has(T[p].v) || T[p].v === 'operatorname'))) { x.push(factor()); if (spaces() && toSpace) break; }
    if (!x.length) return minus ? fail('something is missing after −') : null;
    const e: Node = x.length === 1 ? x[0] : mk({ k: 'mul' as const, how: 'tight' as const, x });
    return minus ? mk({ k: 'neg' as const, op: minus, x: e }) : e;
  }
  function product(toSpace: boolean): Node {
    spaces();
    if (ch('+') || ch('-') || ch('−')) { const op = T[p++].v === '+' ? '+' : '−'; return mk({ k: 'neg' as const, op, x: product(toSpace) }); }
    return side(toSpace, false) || hole();
  }
  function products(): Node {
    let l = product(false);
    for (;;) {
      spaces();
      const t = T[p];
      if (!t) return l;
      let op = PRODUCT.get(t.v) || '';
      if (op) p++;
      else if (t.v === 'mathbin' && ch('{', 1) && cs('%', 2) && ch('}', 3)) { op = '%'; p += 4; } else if (t.v === 'mathrm' && isWord('rem')) { op = 'rem'; p += 6; }
      // (3 ÷ 2 x: a factor after the space, on all before it)
      else if (starts()) { const r = side(false, false) as Node; l = mk({ k: 'mul' as const, how: 'space' as const, x: [l, r] }); continue; } else return l;
      const r = product(op === '÷' || op === '/');
      l = op === '×' ? mk({ k: 'mul' as const, how: '×' as const, x: [l, r] }) : op === '÷' || op === '/' ? mk({ k: 'div' as const, op: '÷' as const, l, r }) : op === 'mod' ? mk({ k: 'mod' as const, op, l, r }) : mk({ k: 'rem' as const, op, l, r });
    }
  }
  function sum(): Node {
    const from = p, x: Term[] = [{ sign: '+', pct: false, v: products() }];
    for (;;) {
      spaces();
      const sign = ch('+') ? '+' as const : ch('-') || ch('−') ? '−' as const : cs('pm') || ch('±') ? '±' as const : cs('mp') || ch('∓') ? '∓' as const : null;
      if (!sign) {
        // (a date, with two digits for the month and the day: 2026-12-23. 4878 − 7 − 2 is a subtraction: the reviewer, 12-23, NG-26)
        const d = x.length === 3 && p - from === 5 ? T.slice(from, p).map((t) => t.v).join('') : '';
        if (/^\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\d|3[01])$/.test(d)) return mk({ k: 'date' as const, text: d });
        return x.length === 1 ? x[0].v : mk({ k: 'add' as const, x });
      }
      p++;
      const v = products();
      x.push({ sign, pct: v.k === 'post' && v.op === '%', v });
    }
  }
  const between = (inner: () => Node, ops: (t: Tok) => string | undefined, k: 'compare' | 'logic') => (): Node => {
    let l = inner();
    for (;;) {
      spaces();
      const op = T[p] && ops(T[p]);
      if (!op) return l;
      p += T[p].v === 'text' ? 3 + op.length : 1;
      l = mk({ k, op, l, r: inner() });
    }
  };
  const compare = between(sum, (t) => COMPARE.get(t.v), 'compare');
  const and = between(compare, (t) => (LOGIC.get(t.v) === 'and' || (t.v === 'text' && isWord('and')) ? 'and' : undefined), 'logic');
  const or = between(and, (t) => (LOGIC.get(t.v) === 'or' || (t.v === 'text' && isWord('or')) ? 'or' : undefined), 'logic');
  function whole(): Node {
    let l = or();
    while (T[p] && T[p].t === 'cs' && TO.has(T[p].v)) { p++; l = mk({ k: 'to' as const, x: l, by: or() }); }
    return l;
  }
  spaces();
  const e = whole();
  if (p < T.length) fail('left over: ' + T.slice(p).map((t) => t.v).join(''));
  return e;
}
