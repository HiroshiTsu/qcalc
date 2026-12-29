// What the engine reads is what is written for it (R19, handoff/quality/root-causes-221.md): the text that the core writes (core/src/write.ts) has one form, every × and
// every bracket in it, and the engine's own words for what it read ("parsed") are the same tree. Two readers here, neither of them the app's:
//   strict  the text for the engine: numbers, names, calls, brackets, and in one pair of brackets one kind of sign (+ −, × ÷, or one of the others). Nothing side by side, no %, no
//           "4 h 7 min", no 2k for 2000: what it cannot read, the engine would have to guess
//   loose   the engine's words: "9 meters", "2 × x", ² and the usual order of the signs
// The names (m: meter, meters; asin: arcsin) are asked of the engine one by one.
//   node tests/reading/engine-read.cjs [--n 1500] [--seed 1] [--show 40] [--list FILE]      Exit code 0: every text is strict, and read by the engine as it stands.
'use strict';
const fs = require('node:fs'), path = require('node:path');
const argv = process.argv.slice(2), opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
const { engineOf, Engine, OPTS } = require('./engine.cjs'), { pages } = require('./tree-doors.cjs'), { GROUPS } = require('./shadow-texts.cjs');
const { maker, write, Undecided } = require('./tree-write.cjs'), { KINDS } = require('./tree-kinds.cjs');
const N = Number(opt('n', 1500)), SEED = Number(opt('seed', 1)), SHOW = Number(opt('show', 40)), ROOT = path.join(__dirname, '../..');

// ---- trees: ['num', '3/2'], ['name', n], ['call', n, args], ['mul', [[tree, 1 or -1]…]], ['add', [[tree, 1 or -1]…]], ['pow', a, b], ['op', sign, x…], ['mat', rows]
const NUM = /0[xX][\dA-Fa-f]+(?:\.[\dA-Fa-f]+)?|0[bB][01]+(?:\.[01]+)?|0[oO][0-7]+(?:\.[0-7]+)?|(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+\-−]?\d+)?/y, NAME = /[\p{L}_°€$£¥₩₹Ω℃℉ℏ℃ℓ][\p{L}\p{Nd}_°☉⊙₀-₉ₐ-ₜ]*|∞|%|‰/uy;
// (the functions whose last argument is the letter that they run over: the engine leaves it out when it is the only one)
const OF = new Set(['taylor', 'sum', 'product', 'integrate', 'diff', 'limit', 'solve', 'multisolve', 'dsolve', 'plot', 'extremum', 'romberg', 'montecarlo', 'genvector', 'replace', 'newtonsolve', 'secantsolve', 'solve2']);
const DIGITS = new Set(['hex', 'bin', 'oct', 'dec', 'base', 'bijective', 'roman', 'float', 'floatBits']);
const SUPS = '⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺', WORDS = ['and', 'or', 'xor', 'nand', 'nor', '⊕', '⊻'], RELS = ['!=', '<=', '>=', '=', '<', '>', '≠', '≤', '≥', '∈', '∉', '≈'];
class NoRead extends Error {}
function lex(s) {
  const out = []; let i = 0, sp = 0;
  while (i < s.length) {
    const c = s[i], at = (re) => { re.lastIndex = i; const m = re.exec(s); return m && m[0]; };
    if (/\s/u.test(c)) { sp++; i++; continue; }
    let k = 'op', v = null;
    if (c === '"' || c === "'") { const e = s.indexOf(c, i + 1); if (e < 0) throw new NoRead('quotes'); k = 'name'; v = s.slice(i, e + 1); } else if (c === '\\') { const m = /^\\[\p{L}_][\p{L}\p{N}_]*/u.exec(s.slice(i)); if (!m) throw new NoRead('\\'); k = 'name'; v = m[0]; } else if ((v = /[\d.]/.test(c) ? at(NUM) : null)) k = 'num'; else if (SUPS.includes(c)) { v = /^[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/u.exec(s.slice(i))[0]; k = 'sup'; } else if ((v = at(NAME))) k = 'name'; else v = ['!=', '<=', '>=', '<<', '>>', '!!!', '!!', '.*', './', '.^', '//'].find((w) => s.startsWith(w, i)) || c;
    out.push({ k, v, sp, a: i }); sp = 0; i += v.length;
  }
  return out;
}
const plainName = (v) => (/^["'\\]/.test(v) ? '?' + v.replace(/^\\|^["']|["']$/g, '') : v);
class Read {
  constructor(s, strict) { this.t = lex(s); this.p = 0; this.strict = strict; }
  is(v) { const x = this.t[this.p]; return !!x && x.k !== 'num' && x.v === v; }
  any(l) { const x = this.t[this.p]; return x && x.k !== 'num' && l.includes(x.v) ? x.v : null; }
  need(v) { if (!this.is(v)) this.no(v + ' expected'); this.p++; }
  no(w) { const x = this.t[this.p]; throw new NoRead(w + (x ? ' at ' + x.v : ' at the end')); }
  all() { const e = this.logic(); if (this.p < this.t.length) this.no('left over'); return e; }
  logic() {
    let l = this.rel();
    for (let w, one = null; (w = this.any(WORDS));) { if (this.strict && one && one !== w) this.no('two words in one bracket'); one = w; this.p++; const r = this.rel(); l = l[0] === 'op' && l[1] === w ? [...l, r] : ['op', w, l, r]; }
    return l;
  }
  rel() {
    const l = this.chain(); const o = this.any(RELS);
    if (!o) return l;
    this.p++; const r = this.chain(), op = { '!=': '≠', '<=': '≤', '>=': '≥' }[o] || o, first = ['op', op, l, r];
    if (!this.strict && this.any(RELS)) { const o2 = this.any(RELS); this.p++; return ['op', 'and', first, ['op', o2, r, this.chain()]]; }
    return first;
  }
  // strict: one kind of sign; loose: + − after × ÷ after what stands side by side
  chain() { return this.strict ? this.level() : this.bits(); }
  level() {
    const minus = this.any(['-', '−']); if (minus) this.p++;
    let l = this.post(); if (minus) l = ['add', [[l, -1]]];
    let kind = minus ? '+' : '';
    for (;;) {
      const o = this.any(['+', '-', '−', '*', '/', '^', '±', '<<', '>>', '&', '|', '∩', '∖', '∠', '.*', './', '.^', '⊻']);
      if (!o) return l;
      const g = /^[+\-−]$/.test(o) ? '+' : /^[*/]$/.test(o) ? '*' : o;
      if (kind && !(kind === g && /^[+*&|]$/.test(g))) this.no('two kinds of sign in one bracket');
      kind = g; this.p++; const r = this.post();
      l = this.join(l, o, r);
    }
  }
  join(l, o, r) {
    if (o === '+' || o === '-' || o === '−') return ['add', [...(l[0] === 'add' ? l[1] : [[l, 1]]), [r, o === '+' ? 1 : -1]]];
    if (o === '*' || o === '×' || o === '/' || o === '·' || o === '⋅') return ['mul', [...(l[0] === 'mul' ? l[1] : [[l, 1]]), [r, o === '/' ? -1 : 1]]];
    if (o === '^') return ['pow', l, r];
    if (o === '∠') return ['mul', [[l, 1], [['call', 'cis', [r]], 1]]];
    if (o === '<<' || o === '>>') return ['call', 'shift', [l, o === '<<' ? r : ['add', [[r, -1]]]]];
    const f = { '.^': 'pow', '.*': 'multiply', './': 'divide', '∖': 'setdiff', '∩': 'intersect' }[o]; if (f) return ['call', f, [l, r]];
    return ['op', o, l, r];
  }
  bits() { let l = this.sum(); for (let o; (o = this.any(['<<', '>>', '&', '|', '∩', '∖']));) { this.p++; l = this.join(l, o, this.sum()); } return l; }
  sum() {
    let l = this.product();
    for (let o; (o = this.any(['+', '-', '−'])) && !(this.t[this.p].sp > 1);) { this.p++; l = this.join(l, o, this.product()); }
    return l;
  }
  product() {
    const minus = this.any(['-', '−']); if (minus) this.p++;
    let l = this.beside();
    for (let o; (o = this.any(['*', '×', '/', '·', '⋅', '.*', './', '.^']));) { this.p++; const m = this.any(['-', '−']); if (m) this.p++; let r = this.beside(); if (m) r = ['add', [[r, -1]]]; l = this.join(l, o, r); }
    return minus ? ['add', [[l, -1]]] : l;
  }
  starts() { const x = this.t[this.p]; return !!x && (x.k === 'num' || (x.k === 'name' && !WORDS.includes(x.v)) || (x.k === 'op' && '(['.includes(x.v))); }
  beside() { let l = this.power(); while (this.starts() && !(!this.strict && this.t[this.p].sp > 1)) l = this.join(l, '*', this.power()); return l; }
  power() {
    let l = this.post();
    for (;;) {
      if (this.is('±')) { this.p++; const m = this.any(['-', '−']); if (m) this.p++; const r = this.power(); l = ['op', '±', l, m ? ['add', [[r, -1]]] : r]; continue; }
      if (this.t[this.p] && this.t[this.p].k === 'sup') { const v = this.t[this.p++].v, d = Array.from(v, (c) => '0123456789-+'[SUPS.indexOf(c)]).join(''); l = ['pow', l, d[0] === '-' ? ['add', [[['num', d.slice(1)], -1]]] : ['num', d]]; continue; }
      if (!this.is('^')) return l;
      this.p++; const m = this.any(['-', '−']); if (m) this.p++;
      const r = this.power(); l = ['pow', l, m ? ['add', [[r, -1]]] : r];
    }
  }
  post() {
    let l = this.atom();
    for (;;) {
      const o = this.any(['!!!', '!!', '!']);
      if (o && !this.strict && this.t[this.p].sp > 1) return l; // ([(9 + 1)  !(a and b)]: two elements)
      if (o) { this.p++; l = ['call', ...(o === '!' ? ['factorial', [l]] : o === '!!' ? ['factorial2', [l]] : ['multifactorial', [l, ['num', '3']]])]; continue; }
      if (!this.strict && this.t[this.p] && this.t[this.p].k === 'name' && /^[%‰]$/.test(this.t[this.p].v)) { const v = this.t[this.p++].v; l = ['mul', [[l, 1], [['num', v === '%' ? '100' : '1000'], -1]]]; continue; }
      return l;
    }
  }
  args(end) {
    const out = [[]], raws = []; this.raws = raws;
    if (this.is(end)) { this.p++; return []; }
    for (;;) {
      const from = this.p; out[out.length - 1].push(this.any([',', ';', end]) ? ['name', ''] : this.logic());
      raws.push(this.t.slice(from, this.p).map((x) => x.v).join('')); this.raws = raws;
      if (this.is(end)) { this.p++; return out; }
      if (this.is(';')) { this.p++; out.push([]); continue; }
      if (this.is(',')) { this.p++; continue; }
      if (!this.strict && end === ']' && this.starts0()) continue; // ([1  2; 3  4])
      this.no(end + ' expected');
    }
  }
  starts0() { return this.starts() || !!this.any(['-', '−', '!', '~']); }
  atom() {
    if (!this.strict && this.is('+') && this.t[this.p + 1] && this.t[this.p + 1].v === '∞') this.p++; // (+∞)
    const x = this.t[this.p];
    if (!x) this.no('a value');
    if (x.k === 'num') { this.p++; return ['num', x.v]; }
    if (x.k === 'name') {
      if (x.v === '%' || x.v === '‰') this.no('a value');
      this.p++;
      const y = this.t[this.p];
      if (y && y.v === '(' && !y.sp && !/^["'\\]/.test(x.v)) { this.p++;
        // (the digits of another base are a text: hex(1F), base(1F, 16))
        if (DIGITS.has(x.v)) { let q = this.p; while (this.t[q] && !/^[,)]$/.test(this.t[q].v)) q++; const v = this.t.slice(this.p, q).map((z) => z.v).join(''); if (/^"?[\dA-Za-z.]+"?$/.test(v)) { this.t.splice(this.p, q - this.p, { k: 'name', v: '"' + v.replace(/"/g, '') + '"', sp: 0, a: 0 }); } }
        const a = this.args(')');
        // (kilometer(hour^−1): a unit beside a bracket is a product, as the engine writes km × (h⁻¹))
        if (/^(?:kilo|centi|milli)?(?:meter|gram)s?$|^(?:hour|second|newton|joule|watt)s?$/.test(x.v) && a.flat().length === 1) return ['mul', [[['name', x.v], 1], [a.flat()[0], 1]]];
        return ['call', x.v, a.flat(), this.raws]; }
      return ['name', plainName(x.v)];
    }
    if (x.v === '(') { this.p++; const a = this.args(')'); if (a.length === 1 && a[0].length === 1) return a[0][0]; return ['mat', a.length ? a : [[]]]; }
    if (x.v === '[') { this.p++; return ['mat', this.args(']')]; }
    if (x.v === '!' || x.v === '~') { this.p++; return ['op', x.v, this.post()]; }
    if (!this.strict && x.k === 'op' && '−-'.includes(x.v)) { this.p++; return ['add', [[this.power(), -1]]]; }
    return this.no('a value');
  }
}
// ---- the normal form, a text: numbers as fractions, factors and terms in one order; names as the engine calls them (of(name): a tree, fn(name): a name)
const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a < 0n ? -a : a; };
function ratio(v) {
  const b = /^0([xbo])([^.]*)(?:\.(.*))?$/i.exec(v);
  if (b) { const r = { x: 16, b: 2, o: 8 }[b[1].toLowerCase()], f = b[3] || ''; return cut(BigInt('0' + b[1].toLowerCase() + (b[2] + f || '0')), BigInt(r) ** BigInt(f.length)); }
  const m = /^(\d*)\.?(\d*)(?:e([+\-−]?\d+))?$/i.exec(v), e = Number((m[3] || '0').replace('−', '-')) - m[2].length;
  if (Math.abs(e) > 5000) return ['e' + v, 1n]; // (left as it is written)
  const d = BigInt(m[1] + m[2] || '0');
  return e >= 0 ? [d * 10n ** BigInt(e), 1n] : cut(d, 10n ** BigInt(-e));
}
function cut(p, q) { const g = gcd(p, q) || 1n; return q < 0n ? [-p / g, -q / g] : [p / g, q / g]; }
function normal(t, w) {
  const text = (r) => (r[1] === 1n ? String(r[0]) : r[0] + '/' + r[1]);
  const go = (n) => normal(n, w);
  // the factors of n: a number and the rest
  const factors = (n, sign, f) => {
    if (n[0] === 'mul') { for (const [x, s] of n[1]) factors(x, s * sign, f); return; }
    if (n[0] === 'add' && n[1].length === 1) { if (n[1][0][1] < 0) f.n = [-f.n[0], f.n[1]]; factors(n[1][0][0], sign, f); return; }
    if (n[0] === 'name') { const m = w.of(n[1]); if (m && !(m[0] === 'name' && m[1] === n[1])) { factors(m, sign, f); return; } }
    let r = n[0] === 'num' ? ratio(n[1]) : null;
    if (n[0] === 'pow') { const e = go(n[2]); if (/^10$/.test(go(n[1])) && /^-?\d{1,4}$/.test(e)) { const k = BigInt(e); r = k >= 0n ? [10n ** k, 1n] : [1n, 10n ** -k]; } }
    if (r && typeof r[0] === 'bigint' && !(r[0] === 0n && sign < 0)) { f.n = sign > 0 ? cut(f.n[0] * r[0], f.n[1] * r[1]) : cut(f.n[0] * r[1], f.n[1] * r[0]); return; }
    f.x.push((sign < 0 ? '1/' : '') + own(n));
  };
  const own1 = (n) => { if (n[0] !== 'name') return ''; const m = w.of(n[1]); return m && m[0] === 'name' ? m[1] : n[1]; };
  const rows = (n) => (n[0] === 'mat' && n[1].flat().length > 1 && (n[1].length === 1 || n[1].every((r) => r.length === 1)) && n[1].flat().some((x) => x[0] === 'mat') ? ['mat', n[1].flat().map((x) => (x[0] === 'mat' ? x[1].flat() : [x]))] : n);
  // an angle without its radians
  const bare = (x) => (/^radians?$/.test(own1(x)) ? ['num', '1'] : x[0] === 'mul' ? ['mul', x[1].map(([y, q]) => (q > 0 ? [bare(y), q] : [y, q]))] : x[0] === 'add' && x[1].length === 1 ? ['add', [[bare(x[1][0][0]), x[1][0][1]]]] : x);
  const own = (n) => {
    if (n[0] === 'num') return n[1];
    if (n[0] === 'name') return n[1];
    if (n[0] === 'pow') return '(' + go(n[1]) + ')^(' + go(n[2]) + ')';
    // ([[1, 2], [3, 4]] and ([1  2], [3  4]) are the matrix [1, 2; 3, 4])
    if (n[0] === 'mat' && rows(n) !== n) return own(rows(n));
    if (n[0] === 'mat' && n[1].length === 1 && n[1][0].length === 1) return go(n[1][0][0]); // (the engine's [1] is 1)
    if (n[0] === 'mat') return '[' + n[1].map((r) => r.map(go).join(',')).join(';') + ']';
    if (n[0] === 'op' && '∈∉'.includes(n[1])) { const m = ['call', 'isMember', n.slice(2)]; return own(n[1] === '∈' ? m : ['op', '!', m]); }
    if (n[0] === 'op' && /^n(and|or)$/.test(n[1])) return own(['op', '!', ['op', n[1].slice(1), ...n.slice(2)]]);
    if (n[0] === 'op' && /^(?:and|or|xor|⊻|⊕)$/.test(n[1])) { const same = (x) => (x[0] === 'op' && (x[1] === n[1] || /xor.*xor/.test((x[1] + n[1]).replace(/[⊻⊕]/g, 'xor'))) ? x.slice(2).flatMap(same) : [go(x)]); return '(' + n[1].replace(/[⊻⊕]/, 'xor') + ' ' + same(n).join(' ') + ')'; }
    if (n[0] === 'op') return '(' + n[1] + ' ' + n.slice(2).map(go).join(' ') + ')';
    if (n[0] === 'call') {
      const f = w.fn(n[1], n[2].length), of = n[2].length !== 1 || rows(n[2][0])[0] !== 'mat' ? n[2] : rows(n[2][0]) !== n[2][0] ? [rows(n[2][0])] : n[2][0][1].length === 1 ? n[2][0][1][0] : f === 'multiply' ? n[2][0][1].map((q) => ['mat', [q]]) : n[2]; // (max([3  7]): max(3, 7))
      const a = of.map((x, i) => (w.angle(f, i) ? go(bare(x)) : w.text(f, i) && n[3] && !/^["']/.test(n[3][i]) ? '?' + n[3][i].replace(/["']/g, '') : go(x)));
      while (a.length > 1 && w.left(f, a.length - 1, a[a.length - 1])) a.pop();
      return f + '(' + a.join(',') + ')';
    }
    // a sum: its terms, each with its number
    const terms = [], add = (m, s) => { if (m[0] === 'add') { for (const [x, q] of m[1]) add(x, q * s); return; } terms.push(go(s < 0 ? ['add', [[m, -1]]] : m)); };
    add(n, 1);
    return '{' + terms.sort().join(' + ') + '}';
  };
  if (n1(t)) return go(t[1][0][0]);
  const f = { n: [1n, 1n], x: [] };
  factors(t, 1, f);
  if (f.x.length === 1 && f.n[0] === 1n && f.n[1] === 1n) return f.x[0];
  return [...(f.x.length && f.n[0] === 1n && f.n[1] === 1n ? [] : [text(f.n)]), ...f.x.sort()].join('·');
}
const n1 = (t) => (t[0] === 'mul' && t[1].length === 1 && t[1][0][1] > 0) || (t[0] === 'add' && t[1].length === 1 && t[1][0][1] > 0);
const each = (t, f) => { f(t); if (t[0] === 'mul' || t[0] === 'add') t[1].forEach((x) => each(x[0], f)); else if (t[0] === 'pow') { each(t[1], f); each(t[2], f); } else if (t[0] === 'call') t[2].forEach((x) => each(x, f)); else if (t[0] === 'op') t.slice(2).forEach((x) => each(x, f)); else if (t[0] === 'mat') t[1].flat().forEach((x) => each(x, f)); };
module.exports = { Read, normal, NoRead };
if (require.main === module) main().catch((e) => { console.error(e); process.exit(2); });

async function main() {
  const ps = pages(ROOT), at = engineOf(ROOT), texts = [], add = (t, comma) => texts.push({ t, comma });
  if (opt('list', '')) for (const t of fs.readFileSync(opt('list', ''), 'utf8').split('\n').filter(Boolean)) add(t, false);
  else {
    for (const l of fs.readFileSync(path.join(__dirname, 'accepted.tsv'), 'utf8').split('\n').filter(Boolean)) { const t = l.split('\t')[0].replace(/\\(.)/g, '$1'); if (!/^TEX /.test(t)) add(t.replace(/^COMMA /, ''), /^COMMA /.test(t)); }
    for (const g of Object.keys(GROUPS)) for (const q of GROUPS[g](Math.min(N, 500), SEED)) if (!q.loose) add(q.t, !!q.comma);
    for (const k of ['trees'].concat(Object.keys(KINDS))) { const K = KINDS[k], next = K ? K.maker(SEED) : maker(SEED); for (let i = 0; i < N; i++) { const t = next(); try { add((K ? K.write : write)(t), !!(t.way && t.way.comma)); } catch (e) { if (!(e instanceof Undecided)) throw e; } } }
  }
  const E = new Engine(at); if (!await E.send({ cmd: 'init' })) throw new Error('the engine did not start');
  const parsed = async (expr) => { const r = await E.ask({ cmd: 'calc', expr, opts: Object.assign({}, OPTS), store: false, timeout: 1500, max_chars: 100000 }); return r && typeof r.parsed === 'string' && r.parsed && !(r.messages || []).some((m) => m.type === 'error') ? r.parsed : null; };
  // the names, asked one by one: name → what the engine calls it (a tree)
  const names = new Map(), fns = new Map(), called = (s) => { try { return new Read(s, false).all(); } catch (e) { return null; } };
  const learn = async (n) => {
    if (names.has(n) || n[0] === '?' || n === '') return;
    names.set(n, null);
    const one = await parsed(n), two = await parsed('2*' + n), a = one && called(one), b = two && called(two);
    if (a) names.set(n, a);
    // (2 meters: the same as meter)
    if (a && a[0] === 'name' && b && b[0] === 'mul' && b[1].length === 2 && b[1][1][0][0] === 'name') { names.set(b[1][1][0][1], a); names.set(a[1], a); }
  };
  // the functions, asked with x for every argument: the engine's name, the arguments that are angles, the ones that it adds
  const angle = new Set(), textArg = new Set(['atom 0', 'element 0', 'planet 0']), added = new Map();
  const learnFn = async (n, k) => {
    const key = n + ' ' + k; if (fns.has(key)) return;
    fns.set(key, n); const ask = (x) => parsed(n + '(' + Array.from({ length: k }, () => x).join(', ') + ')'), s = await ask('x') || await ask('2'), t = s && called(s);
    if (!t || t[0] !== 'call') return;
    fns.set(key, t[1]); if (!fns.has(t[1] + ' ' + k)) fns.set(t[1] + ' ' + k, t[1]);
    t[2].forEach((x, i) => { if (x[0] === 'mul' && /^radians?$/.test((x[1][1] || [[]])[0][1])) angle.add(t[1] + ' ' + i); if (x[0] === 'name' && /^\?[x2]$/.test(x[1])) textArg.add(t[1] + ' ' + i); if (i >= k) added.set(t[1] + ' ' + i, normal(x, w)); });
  };
  const w = { of: (n) => names.get(n) || null, fn: (n, k) => { const v = fns.get(n + ' ' + k); return v || n; }, text: (f, i) => textArg.has(f + ' ' + i), angle: (f, i) => angle.has(f + ' ' + i), left: (f, i, a) => added.get(f + ' ' + i) === a || /^(\?info|undefined|[01])$/.test(a) || (OF.has(f) && /^\??\p{L}[\p{L}\p{N}_₀-₉]*$/u.test(a)) || (f === 'taylor' && a === '5') };

  const F1 = ps.dot.core.functions, known = new Set([...F1.CALL_NAMES, ...F1.INFIX_NAMES, 'ln', 'multisolve', 'arsinh', 'arcosh', 'artanh', 'arcoth', 'arsech', 'arcsch', 'factorial2', 'multifactorial', 'colon', 'cis', 'shift', 'intersect', 'setdiff', 'multiply', 'divide', 'isMember']);
  const seen = new Set(), count = { texts: texts.length, asked: 0, strict: 0, same: 0, silent: 0, unnamed: 0, unread: 0, words: 0, given: 0, differ: 0, guess: 0 }, bad = [];
  for (const q of texts) {
    const P = q.comma ? ps.comma : ps.dot; let e;
    try { const n = P.core.tree.parse(P.normalizeExpr(P.normalizeJa(q.t))); if (n.k === 'other' || n.k === 'refused' || n.k === 'define') continue; e = P.core.write.forEngine(n); } catch (x) { continue; }
    if (typeof e !== 'string' || seen.has(e) || /#\d/.test(e)) continue;
    seen.add(e); count.asked++;
    const main = /^"[^"]*"$/.test(e) ? e : e.replace(/ where [^]*$/, '').replace(/ to [^]*$/, '').replace(/^expand /, '');
    let S; try { S = new Read(main, true).all(); count.strict++; } catch (x) { if (!(x instanceof NoRead)) throw x; count.guess++; bad.push(['GUESS', q.t, e, x.message]); continue; }
    // (runden(2.5), laplace(…): no function of the engine's; the page says so of the name and gives no answer, or asks Giac. inputNotes, page/app/0090-elements-2.js)
    let named = true; each(S, (n) => { if (n[0] === 'call' && !known.has(n[1]) && !F1.isBare(n[1]) && !F1.isOther(n[1])) named = false; });
    if (!named) { count.unnamed++; continue; }
    const p = await parsed(e);
    if (p === null) { count.silent++; continue; }
    let L; try { L = new Read(p, false).all(); } catch (x) { if (!(x instanceof NoRead)) throw x; count.unread++; bad.push(['UNREAD', q.t, e, p + '   (' + x.message + ')']); continue; }
    const N1 = [], F = []; each(S, (n) => { if (n[0] === 'name') { N1.push(n[1]);  } if (n[0] === 'call') F.push([n[1], n[2].length]); });
    each(L, (n) => { if (n[0] === 'name') N1.push(n[1]); });
    for (const n of N1) await learn(n); for (const [f, k] of F) await learnFn(f, k);
    const a = normal(S, w), b = normal(L, w);
    if (a === b) { count.same++; continue; }
    // (9 to cm: the engine gives a number the unit of what it is converted to, 9 m)
    if (/ to /.test(e) && (/^[01]$/.test(a) || a.split('·').every((u) => b.split('·').includes(u)))) { count.given++; continue; }
    // (a word that is no name: the engine alone divides it, and it is said; D-145, words.ts)
    if (N1.some((n) => n[0] !== '?' && n !== '' && (!names.get(n) || !/^(?:name|num)$/.test(names.get(n)[0])))) { count.words++; continue; }
    count.differ++; bad.push(['DIFFER', q.t, e, p, a.slice(0, 160), b.slice(0, 160)]);
  }
  for (const k of ['GUESS', 'DIFFER', 'UNREAD']) for (const b of bad.filter((x) => x[0] === k).sort((x, y) => x[1].length - y[1].length).slice(0, SHOW)) console.log(b[0].padEnd(7) + b[1] + '\n        sent ' + b[2] + '\n        read ' + b[3] + (b[4] ? '\n        ' + b[4] + '\n        ' + b[5] : ''));
  console.log(JSON.stringify(count));
  E.p.kill(); process.exit(count.guess + count.differ + count.unread || count.same < count.asked * 0.9 ? 1 : 0);
}
