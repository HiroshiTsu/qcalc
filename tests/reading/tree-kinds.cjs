// Trees of other values than real numbers (tests/reading/tree-oracle.cjs --kind …, 2.2.1): each kind has its maker, its writer and the reading of an answer of
// the engine, all without the app's code; tree-oracle.py works out the values (the kind is at the root of the tree).
//   deg      the trees of tree-write.cjs with the angle in degrees: sin 30, asin 0.5; and with ° in radians; integrals, derivatives and limits
//   gra      the same in gradians (100 to a right angle)
//   base     whole numbers in hexadecimal, binary and octal, & | xor << >>, and "to hex", "to bin", "to oct"
//   complex  i, 2i, 3 + 4i: + − × ÷, powers, |z|, conj, Re, Im, arg, √ of a negative number, e^(iπ)
//   matrix   [1, 2; 3, 4]: + − ×, powers, the inverse, det, transpose, dot, cross, the norm; [1,5 2; 3 4] with the decimal comma
//   forms    the rarer ways of writing, tree-forms.cjs
//   names    the plain trees with variables of the user's named as functions begin (ab, co, ma)
//   letters  the variable of an integral, a sum …, and where, with other names: x₁, α, rate, day
//   unit     lengths, masses, times, areas, volumes, speeds, forces: + − × ÷ and the conversion
'use strict';
const { maker, write, Undecided } = require('./tree-write.cjs');
const P = { sum: 1, mul: 2, neg: 2, side: 3, pow: 4, atom: 5 };
const rounds = (seed0) => { let seed = seed0 * 7919 + 13; return (n) => { seed = (Math.imul(seed, 1103515245) + 12345) & 0x7fffffff; return Math.floor(seed / 256) % n; }; };
const kit = (seed) => { const rnd = rounds(seed), pick = (a) => a[rnd(a.length)], N = (k, a, m) => Object.assign({ k, a: a || [], s: [0, 0, 0].map(() => rnd(720)) }, m); return { rnd, pick, N, num: (v) => N('num', [], { v: String(v) }) }; };
const at = (n, i, l) => l[n.s[i] % l.length];
const wide = (t) => t.replace(/[!-~]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0xFEE0));
const num = (t) => { const v = Number(String(t).replace(/[\s\u202f\u2009]/g, '').replace(/−/g, '-').replace(/[×·]10\^?\(?(-?\d+)\)?/, 'E$1')); return Number.isFinite(v) ? v : null; };
// a writer: the texts of the parts by their kind, brackets where a part binds less than its place asks
function writer(F) {
  return (root) => {
    const dec = (t) => (root.way && root.way.comma ? String(t).replace('.', ',') : String(t)), sep = () => (root.way && root.way.comma ? '; ' : ', ');
    const W = (n) => { const w = (F[n.k] || BASIC[n.k])(n, { W, as, dec, sep, args: () => n.a.map((x) => W(x).t).join(sep()) }); return Array.isArray(w) ? { t: w[0], p: w[1], neg: !!w[2] } : w; };
    const as = (n, p, strict) => { const w = W(n); return w.p < p || (strict && w.p === p) || (w.neg && p > 1) ? '(' + w.t + ')' : w.t; };
    const t = W(root).t;
    return root.way && root.way.wide ? wide(t) : t;
  };
}
const right = (w) => (n) => { const b = w.W(n); return b.neg ? '(' + b.t + ')' : b.p <= P.sum ? '(' + b.t + ')' : b.t; };
const BASIC = {
  num: (n, w) => [w.dec(n.v), P.atom],
  add: (n, w) => { const a = w.W(n.a[0]); return [a.t + at(n, 0, [' + ', '+']) + right(w)(n.a[1]), P.sum, a.neg]; },
  sub: (n, w) => { const a = w.W(n.a[0]); return [a.t + at(n, 0, [' - ', '-', ' − ', '−']) + right(w)(n.a[1]), P.sum, a.neg]; },
  mul: (n, w) => [w.as(n.a[0], P.mul) + at(n, 0, [' × ', '×', '*', ' * ', '·']) + w.as(n.a[1], P.mul, true), P.mul],
  div: (n, w) => [w.as(n.a[0], P.mul) + at(n, 0, [' / ', '/', ' ÷ ', '÷']) + w.as(n.a[1], P.pow), P.mul],
  neg: (n, w) => [at(n, 0, ['-', '−']) + w.as(n.a[0], P.mul), P.neg, true],
  pow: (n, w) => [w.as(n.a[0], P.atom) + (/^\d$/.test(n.e) && n.s[0] % 2 ? '⁰¹²³⁴⁵⁶⁷⁸⁹'[n.e] : '^' + n.e), P.pow],
  fn: (n, w) => [n.f + '(' + w.args() + ')', P.atom]
};

// ---------------------------------------------------------------- degrees
const angled = (kind) => ({
  opts: (t) => (t.way.rad ? {} : { angle: kind }),
  maker(seed) {
    const { rnd, pick, N, num: nu } = kit(seed), next0 = maker(seed, { fns: /^(?:sin|cos|tan|sec|csc|cot|asin|acos|atan|arcsin|arccos|arctan|atan2|√|sqrt|ln|exp|abs|sinh|tanh|max|round)$/ });
    const fn = (f, a, bare) => N('fn', a, { f, n: f, bare: bare !== false, s: [0, 0, 0, 0, 0].map(() => rnd(720)) });
    // (what asks for the sign or the size of an angle: |2 − atan(2)|, max(2, atan(2)), then used in a sum, so that the history has a part of it)
    const Z = (k, a, m) => N(k, a, Object.assign({ s: [0, 0, 0, 0, 0].map(() => rnd(720)) }, m)), plain = (v) => Object.assign(nu(v), { s: [0, 0, 0, 0, 0] });
    const inv = () => pick([() => fn('atan', [plain(1 + rnd(9))]), () => fn(pick(['asin', 'acos']), [plain('0.' + (1 + rnd(9)))])])();
    const sized = () => { const d = Z('sub', rnd(2) ? [inv(), plain(1 + rnd(90))] : [plain(1 + rnd(90)), inv()]); return pick([() => Z('abs', [d]), () => Z('abs', [d]), () => fn(pick(['max', 'min']), [inv(), plain(1 + rnd(90))]), () => fn('sqrt', [Z('pow', [d, plain(2)])]), () => fn('round', [inv()])])(); };
    // integrals, derivatives and limits with an angle or without one inside (the engine works in radians there since NG-60, whatever the unit is): one letter, bounds
    // where nothing of it is without a value (|v| < 1 for asin, acos, √(1 − v²))
    const v0 = () => Z('var', [], { v: 'x' }), sq = () => Z('pow', [v0(), plain(2)]), f1 = (f, e) => fn(f, [e], false);
    const wave = () => f1(pick(['sin', 'cos']), pick([v0, v0, () => Z('mul', [plain(2 + rnd(4)), v0()]), () => Z('add', [v0(), plain(pick([30, 45, 1, 10]))]), sq])());
    const inside = () => pick([() => f1(pick(['asin', 'acos']), v0()), () => Z('div', [plain(1 + rnd(3)), f1('sqrt', Z('sub', [plain(1), sq()]))])])();
    const open = () => pick([wave, wave, () => f1('atan', v0()), () => f1('atan', Z('mul', [plain(2 + rnd(3)), v0()])), () => Z('div', [plain(1 + rnd(4)), Z('add', [plain(1 + rnd(4)), sq()])]), () => Z('div', [v0(), Z('add', [plain(1 + rnd(4)), sq()])]), () => f1('exp', Z('neg', [v0()])), sq])();
    const calculus = () => {
      const tight = rnd(4) === 0, one = tight ? inside : open, body = pick([one, () => Z('add', [one(), one()]), () => Z('mul', [plain(1 + rnd(5)), one()]), () => Z('mul', [v0(), one()]), () => Z('sub', [one(), v0()])])(), end = (l) => plain(tight ? pick(['0', '0.1', '0.2', '0.3', '0.5', '0.8'].slice(l, l + 3)) : pick([['0', '1', '0.5'], ['2', '3', '5', '1.5']][l / 3]));
      const c = pick([() => Z('integral', [body], { v: 'x', lo: end(0), hi: end(3) }), () => Z('integral', [body], { v: 'x', lo: end(0), hi: end(3) }), () => Z('deriv', [body], { v: 'x', at: end(3 * rnd(2)) }), () => Z('limit', [body], { v: 'x', at: end(3) })])();
      return rnd(3) ? c : Z(pick(['add', 'mul', 'sub']), [c, plain(2 + rnd(5))]);
    };
    return () => {
      const t = rnd(4) === 0 ? calculus() : rnd(5) === 0 ? Z(pick(['add', 'mul', 'sub', 'div']), rnd(2) ? [sized(), plain(1 + rnd(9))] : [plain(1 + rnd(9)), sized()]) : rnd(2) ? next0() : (() => { const ang = nu(pick(['30', '45', '60', '90', '120', '180', '15', '22.5', '10', '270'])), f = pick(['sin', 'cos', 'tan']); ang.s = [0, 0, 0, 0, 0]; const u = fn(f, [ang]); return rnd(3) ? u : N(pick(['add', 'mul', 'sub']), [u, fn(pick(['sin', 'cos', 'atan']), [nu(pick(['60', '1', '2', '30']))])], { s: [0, 0, 0, 0, 0].map(() => rnd(720)) }); })();
      t.kind = kind; t.way = { comma: rnd(4) === 0, rad: rnd(3) === 0 };
      if (t.way.rad) (function mark(n) { if (n.k === 'fn' && /^(?:sin|cos|tan|sec|csc|cot)$/.test(n.f) && n.a[0].k === 'num') n.a[0] = { k: 'degree', a: [n.a[0]], s: n.a[0].s }; n.a.forEach(mark); })(t);
      return t;
    };
  },
  write
});
const deg = angled('deg'), gra = angled('gra');

// ---------------------------------------------------------------- hexadecimal, binary, octal
const base = {
  maker(seed) {
    const { rnd, pick, N } = kit(seed), leaf = () => N('whole', [], { v: 1 + rnd(pick([15, 255, 1023])), in: pick(['0x', '0x', '0b', '0o', '']) });
    const tree = (d) => { const e = () => tree(d - 1); return d <= 0 ? leaf() : pick([() => N('add', [e(), e()]), () => N('mul', [e(), leaf()]), () => N('sub', [e(), e()]), () => N('band', [e(), e()]), () => N('bor', [e(), e()]), () => N('bxor', [e(), e()]), () => N('shl', [e()], { by: 1 + rnd(5) }), () => N('shr', [e()], { by: 1 + rnd(5) }), leaf])(); };
    return () => { const t = N('to', [tree(1 + rnd(3))], { to: pick(['', 'hex', 'bin', 'oct', 'hex']) }); t.kind = 'base'; t.way = { wide: rnd(12) === 0 }; return t; };
  },
  write: writer({
    whole: (n) => { const v = n.v; return [n.in + (n.in === '0x' ? (n.s[0] % 2 ? v.toString(16) : v.toString(16).toUpperCase()) : n.in === '0b' ? v.toString(2) : n.in === '0o' ? v.toString(8) : v), P.atom]; },
    // (which of & | xor << and + binds more is not in the manual: brackets)
    band: (n, w) => [w.as(n.a[0], P.atom) + at(n, 0, [' & ', '&']) + w.as(n.a[1], P.atom), 0.5], bor: (n, w) => [w.as(n.a[0], P.atom) + ' | ' + w.as(n.a[1], P.atom), 0.5], bxor: (n, w) => [w.as(n.a[0], P.atom) + ' xor ' + w.as(n.a[1], P.atom), 0.5],
    shl: (n, w) => [w.as(n.a[0], P.atom) + at(n, 0, [' << ', '<<']) + n.by, 0.5], shr: (n, w) => [w.as(n.a[0], P.atom) + at(n, 0, [' >> ', '>>']) + n.by, 0.5],
    add: (n, w) => [w.as(n.a[0], P.sum) + at(n, 0, [' + ', '+']) + w.as(n.a[1], P.mul), P.sum], sub: (n, w) => [w.as(n.a[0], P.sum) + at(n, 0, [' - ', '−']) + w.as(n.a[1], P.mul), P.sum],
    to: (n, w) => [w.W(n.a[0]).t + (n.to ? ' to ' + n.to : ''), 0]
  }),
  read(r, t) {
    const s = String(r.result).split(/ [≈=] /)[0].replace(/[\s\u202f]/g, '').replace(/−/g, '-'), R = { hex: [/^(-?)0x([\dA-F]+)$/i, 16], bin: [/^(-?)(?:0b)?([01]+)$/, 2], oct: [/^(-?)0o?([0-7]+)$/, 8] }[t.to];
    if (!R) return num(s) === null ? null : [num(s)];
    const m = R[0].exec(s);
    return m ? [(m[1] ? -1 : 1) * parseInt(m[2], R[1])] : null;
  }
};

// ---------------------------------------------------------------- complex numbers
const complex = {
  maker(seed) {
    const { rnd, pick, N, num: nu } = kit(seed), n1 = () => nu(pick([1 + rnd(9), 1 + rnd(9), (1 + rnd(9)) + '.' + (1 + rnd(9))]));
    const leaf = () => pick([n1, () => N('i'), () => N('im', [n1()]), () => N('im', [n1()]), () => N('add', [n1(), N('im', [n1()])]), () => N('sub', [n1(), N('im', [n1()])])])();
    const tree = (d) => { const e = () => tree(d - 1); return d <= 0 ? leaf() : pick([() => N('add', [e(), e()]), () => N('sub', [e(), e()]), () => N('mul', [e(), e()]), () => N('side', [N('add', [n1(), N('im', [n1()])]), N('sub', [n1(), N('im', [n1()])])]), () => N('div', [e(), e()]), () => N('neg', [e()]), () => N('pow', [e()], { e: pick(['2', '3', '2']) }), () => N('abs', [e()]), () => N('fn', [e()], { f: pick(['conj', 'Re', 'Im', 'arg', 're', 'im', 'exp', 'abs']) }), () => N('root', [nu(pick([4, 9, 2, 5, 16]))]), () => N('polar', [n1()]), leaf])(); };
    return () => { const t = tree(1 + rnd(3)); t.kind = 'complex'; t.way = { comma: rnd(4) === 0, wide: rnd(12) === 0 }; return t; };
  },
  write: writer({
    i: () => ['i', P.atom], im: (n, w) => [w.W(n.a[0]).t + at(n, 0, ['i', 'i', ' i']), P.side],
    side: (n, w) => ['(' + w.W(n.a[0]).t + ')(' + w.W(n.a[1]).t + ')', P.side],
    abs: (n, w) => { const t = w.W(n.a[0]).t; if (t.includes('|')) return ['abs(' + t + ')', P.atom]; return ['|' + t + '|', P.atom]; },
    root: (n, w) => [at(n, 0, ['√(-', 'sqrt(-', '√(−']) + w.W(n.a[0]).t + ')', P.atom],
    polar: (n, w) => ['e^(' + at(n, 0, ['i' + 'π/', 'iπ/', 'π i/', 'i × π/']) + w.W(n.a[0]).t + ')', P.pow]
  }),
  read(r, t, valueOf) { return valueOf(r); }
};

// ---------------------------------------------------------------- matrices and vectors
const matrix = {
  maker(seed) {
    const { rnd, pick, N } = kit(seed), v1 = () => pick([String(rnd(10)), String(1 + rnd(9)), '-' + (1 + rnd(9)), (rnd(9)) + '.' + (1 + rnd(9))]);
    const M = (r, c) => N('m', [], { rows: Array.from({ length: r }, () => Array.from({ length: c }, v1)) }), nu = () => N('num', [], { v: String(2 + rnd(8)) });
    const sq = (d, k) => { const e = () => sq(d - 1, k); return d <= 0 ? M(k, k) : pick([() => N('add', [e(), e()]), () => N('sub', [e(), e()]), () => N('mul', [e(), e()]), () => N('mul', [nu(), e()]), () => N('side', [nu(), M(k, k)]), () => N('mul', [e(), nu()]), () => N('div', [e(), nu()]), () => N('neg', [e()]), () => N('pow', [e()], { e: pick(['2', '3', '-1', '2']) }), () => N('fn', [e()], { f: pick(['transpose', 'inverse', 'inv', 'transpose']) }), () => M(k, k)])(); };
    const vec = (d, k) => (d <= 0 ? M(1, k) : pick([() => N('add', [vec(d - 1, k), vec(d - 1, k)]), () => N('mul', [vec(d - 1, k), nu()]), () => N('sub', [vec(d - 1, k), vec(d - 1, k)]), () => (k === 3 ? N('fn', [vec(d - 1, k), vec(d - 1, k)], { f: 'cross' }) : M(1, k))])());
    return () => {
      const k = 2 + rnd(2), d = 1 + rnd(2), t = pick([() => sq(d, k), () => sq(d, k), () => N('fn', [sq(d, k)], { f: 'det' }), () => N('mul', [sq(d - 1, k), M(k, 1)]), () => vec(d, k), () => N('fn', [vec(d - 1, k), vec(d - 1, k)], { f: 'dot' }), () => N('norm', [vec(d - 1, k)]), () => N('add', [N('fn', [sq(d - 1, k)], { f: 'det' }), nu()])])();
      t.kind = 'matrix'; t.way = { comma: rnd(3) === 0, wide: rnd(12) === 0 }; return t;
    };
  },
  write(root) {
    const comma = root.way && root.way.comma;
    return writer({
      m: (n, w) => ['[' + n.rows.map((r) => r.map(w.dec).join(comma || n.s[0] % 3 === 1 ? ' ' : at(n, 1, [', ', ',']))).join(at(n, 2, ['; ', ';'])) + ']', P.atom],
      side: (n, w) => [w.W(n.a[0]).t + w.W(n.a[1]).t, P.side], norm: (n, w) => [at(n, 0, ['‖' + w.W(n.a[0]).t + '‖', 'norm(' + w.W(n.a[0]).t + ')']), P.atom]
    })(root);
  },
  read(r) {
    const s = String(r.result).split(/ [≈=] /).pop().replace(/−/g, '-').trim();
    if (s[0] !== '[') return num(s) === null ? null : [num(s)];
    const rows = s.replace(/^\[|\]$/g, '').split(';').map((x) => x.trim().split(/\s{2,}/).map((c) => { const m = /^(-?\d+)\/(\d+)$/.exec(c); return m ? m[1] / m[2] : num(c); }));
    const f = rows.flat();
    return f.includes(null) ? null : [rows.length, rows[0].length].concat(f);
  }
};

// ---------------------------------------------------------------- units
const UNITS = { L: ['m', 'cm', 'km', 'mm', 'in', 'ft', 'yd', 'mi'], M: ['kg', 'g', 'mg', 'lb', 'oz', 't'], T: ['s', 'min', 'h', 'd', 'ms'], A: ['m²', 'cm²', 'km²', 'm^2', 'ha'], V: ['L', 'mL', 'm³', 'cm³'], S: ['m/s', 'km/h', 'm/s', 'km/h'], F: ['N', 'kN'], E: ['J', 'kJ', 'kWh', 'Wh'], P: ['W', 'kW'] };
const unit = {
  maker(seed) {
    const { rnd, pick, N, num: nu } = kit(seed), v = () => pick([() => String(1 + rnd(9)), () => String(1 + rnd(9)), () => String(10 + rnd(90)), () => rnd(10) + '.' + (1 + rnd(9)), () => (1 + rnd(9)) + '.' + rnd(10) + (1 + rnd(9)), () => (1 + rnd(9)) + 'e' + (1 + rnd(3))])();
    const q = (D) => N('q', [], { v: v(), u: pick(UNITS[D]) });
    const Q = (D, d) => {
      const e = () => Q(D, d - 1);
      return d <= 0 ? q(D) : pick([() => N('add', [e(), e()]), () => N('add', [e(), e()]), () => N('sub', [e(), e()]), () => N('mul', [nu(v()), e()]), () => N('mul', [e(), nu(v())]), () => N('div', [e(), nu(String(2 + rnd(8)))]), () => N('abs', [N('sub', [e(), e()])]), () => N('fn', [e(), e()], { f: pick(['max', 'min']) }),
        () => (D === 'T' ? N('mixed', [N('q', [], { v: String(1 + rnd(9)), u: 'h' }), N('q', [], { v: String(1 + rnd(59)), u: 'min' })]) : D === 'L' ? N('mixed', [N('q', [], { v: String(1 + rnd(9)), u: 'ft' }), N('q', [], { v: String(1 + rnd(11)), u: 'in' })]) : e()),
        () => ({ A: () => N('mul', [Q('L', d - 1), Q('L', d - 1)]), V: () => N('mul', [Q('A', d - 1), Q('L', d - 1)]), S: () => N('div', [Q('L', d - 1), Q('T', d - 1)]), L: () => N('mul', [Q('S', d - 1), Q('T', d - 1)]), T: () => N('div', [Q('L', d - 1), Q('S', d - 1)]), E: () => N('mul', [Q('P', d - 1), Q('T', d - 1)]), P: () => N('div', [Q('E', d - 1), Q('T', d - 1)]) }[D] || e)(),
        () => (D === 'A' ? N('pow', [Q('L', d - 1)], { e: '2' }) : e())])();
    };
    return () => { const D = pick(Object.keys(UNITS)), d = 1 + rnd(2), t = rnd(8) === 0 ? N('div', [Q(D, d - 1), Q(D, d - 1)]) : N('to', [Q(D, rnd(5) ? d : 0)], { to: pick(UNITS[D]) }); t.kind = 'unit'; t.way = { comma: rnd(4) === 0, wide: false }; return t; };
  },
  write: writer({
    q: (n, w) => [w.dec(n.v) + at(n, 0, [' ', ' ', '']) + n.u, P.side],
    abs: (n, w) => ['abs(' + w.W(n.a[0]).t + ')', P.atom], mixed: (n, w) => [w.W(n.a[0]).t + ' ' + w.W(n.a[1]).t, P.sum],
    // (10 m/2 s, and 32 ft / 8 m/s/(3 h): what is divided is not decided without brackets; 100 km / 50 km/h to h is as it is written)
    div: (n, w) => { const b = w.W(n.a[1]); if (/\/\S$/.test(b.t) && !n.alone) b.p = 0; return [w.as(n.a[0], P.mul) + (b.p === P.side && n.s[0] % 2 ? ' / ' + b.t : at(n, 1, [' / ', '/', ' ÷ ', '÷']) + (b.p < P.pow ? '(' + b.t + ')' : b.t)), P.mul]; },
    to: (n, w) => [w.W(Object.assign({}, n.a[0], { alone: true })).t + at(n, 0, [' to ', ' to ', ' → ']) + n.to, 0]
  }),
  read(r, t, valueOf) {
    if (t.k !== 'to') { const v = valueOf(r); return v && v[1] === 0 ? [v[0]] : null; }
    // (9 h + 57 min, 13 lb + 3.6 oz: the engine's mixed units, as parts of the unit asked for; W·h is Wh)
    const PART = { 'lb oz': 1 / 16, 'mi yd': 1 / 1760, 'mi ft': 1 / 5280, 'mi in': 1 / 63360, 'yd ft': 1 / 3, 'yd in': 1 / 36, 'ft in': 1 / 12, 'd h': 1 / 24, 'd min': 1 / 1440, 'd s': 1 / 86400, 'h min': 1 / 60, 'h s': 1 / 3600, 'min s': 1 / 60 };
    const s = String(r.result).split(/ [≈=] /).pop().trim().replace(/·h$/, 'h'), u = t.to.replace('^2', '²');
    if (/^0$/.test(s)) return [0];
    // (−9 d − 9 h: every part below 0)
    const minus = /^[−-]/.test(s) ? -1 : 1;
    let sum = 0;
    for (const x of s.replace(/^[−-]/, '').split(/ [+−] /)) {
      const m = /^([\d.\s\u202f]+(?:[E×]\S+)?) (\S+)$/.exec(x), k = m && (m[2] === u ? 1 : PART[u + ' ' + m[2]]);
      if (!k || num(m[1]) === null) return null;
      sum += num(m[1]) * k;
    }
    return [minus * sum];
  }
};
const { forms, names, letters } = require('./tree-forms.cjs');
const KINDS = { deg, gra, base, complex, matrix, unit, forms, names, letters };
for (const k of Object.values(KINDS)) { const make = k.maker; k.maker = (seed) => Object.assign(make(seed), { rnd: rounds(seed + 1) }); } // (rnd: for what a door changes in a tree)
module.exports = { KINDS, Undecided };
