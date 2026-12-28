// The words of the languages against the value they mean (2.3.1, after 100の半分の2乗 was 25 and not 2500). Expressions are made at random of the words of each table (app/assets/words-*.js): what goes
// before a value (the root of, half of, 15% of), what goes after it (squared, factorial, の半分, 3倍), the four operations and "to the power", with numbers, typed powers, brackets, names of the user's and ans.
// Each is worked out here from the words alone, in every way in which it can be meant (la mitad de 10 al cuadrado: 50, or 25), and what the page reads - spoken.ts behind its gate, localwords.ts, the
// tree - is worked out too: another value is a fault. What is refused is counted (nothing is said silently).
//   node tests/reading/words-signs.cjs [--n 40000 (for each language)] [--seed 1] [--lang es] [--refused 20 (show some)] [--old DIR]     Exit code 1 when a value is another one
'use strict';
const fs = require('node:fs'), path = require('node:path'), { pages } = require('./tree-doors.cjs'), ROOT = path.resolve(process.env.TREE || path.join(__dirname, '../..')), V = pages(ROOT).dot, C = V.core;
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i < 0 ? d : process.argv[i + 1]; }, N = Number(arg('n', 40000)), ONLY = arg('lang', ''), SHOW = Number(arg('refused', 0));
let seed = Number(arg('seed', 1)) >>> 0;
const rnd = () => { seed = (seed + 0x6D2B79F5) >>> 0; let t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }, pick = (a) => a[Math.floor(rnd() * a.length)];
const G = [676.5203681218851, -1259.1392167224028, 771.3234287776531, -176.6150291621406, 12.507343278686905, -0.13857109526572012, 9.984369578019572e-6, 1.5056327351493116e-7];
const gamma = (z) => { if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * gamma(1 - z)); z -= 1; let x = 0.9999999999998099; G.forEach((g, i) => { x += g / (z + i + 1); }); const t = z + 7.5; return Math.sqrt(2 * Math.PI) * t ** (z + 0.5) * Math.exp(-t) * x; };
const fact = (x) => (Number.isInteger(x) && x >= 0 && x < 171 ? Array.from({ length: x }, (_, i) => i + 1).reduce((a, b) => a * b, 1) : gamma(x + 1));
const OWN = { a: 7, rent: 5, k: 3, o: 4, l: 6 }, ANS = 9, UNIT = { km: 1000, m: 1, cm: 0.01, h: 3600, min: 60, s: 1 }, LONG = { thousand: 1000, million: 1e6, percent: 0.01, minutes: 60, hours: 3600, meters: 1, kilometers: 1000 }; // (a and o are articles and prepositions too. 100÷2 min, without spaces, is 50 min in signs too, so ÷ has its spaces here)
// ---- what the engine is sent, worked out
function value(e) {
  const T = e.match(/\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|[A-Za-z_]\w*|\S/g) || []; let i = 0;
  const no = () => { throw new Error('not read here: ' + e); };
  const sum = () => { let v = prod(); while (T[i] === '+' || T[i] === '-') v = T[i++] === '+' ? v + prod() : v - prod(); return v; };
  const prod = () => { let v = neg(); while (T[i] === '*' || T[i] === '/') v = T[i++] === '*' ? v * neg() : v / neg(); return v; };
  const neg = () => (T[i] === '-' ? (i++, -neg()) : pow());
  const pow = () => { let v = atom(); while (T[i] === '!') { i++; v = fact(v); } if (T[i] === '^') { i++; v = v ** neg(); } return v; };
  const atom = () => {
    const t = T[i++];
    if (t === '(') { const v = sum(); if (T[i++] !== ')') no(); return v; }
    if (/^[\d.]/.test(t)) return Number(t);
    const f = { sqrt: Math.sqrt, cbrt: Math.cbrt, factorial: fact, ln: Math.log }[t];
    if (f && T[i] === '(') return f(atom());
    const n = String(t).replace(/__v$/, '');
    if (n === 'ans') return ANS; if (n in OWN && (t !== n || !(n in UNIT))) return OWN[n]; if (n in UNIT) return UNIT[n]; if (n in LONG) return LONG[n]; if (/^(?:km|m|cm)[23]$/.test(n)) return UNIT[n.slice(0, -1)] ** Number(n.slice(-1));
    return no();
  };
  const v = sum(); if (i < T.length) no(); return v;
}
// ---- the words
const PRE = { '√(': Math.sqrt, 'cbrt(': Math.cbrt, 'factorial(': fact, '(1/2)×': (x) => x / 2, '2×': (x) => 2 * x, '3×': (x) => 3 * x, '(1/3)×': (x) => x / 3, '(1/4)×': (x) => x / 4 };
const AFTER = { '√(': Math.sqrt, 'cbrt(': Math.cbrt, '^2': (x) => x * x, '^3': (x) => x ** 3, '!': fact, '×(1/2)': (x) => x / 2 };
const by = (l) => { const m = new Map(); for (const p of l.split('|')) { const i = p.lastIndexOf('='); m.set(p.slice(i + 1), (m.get(p.slice(i + 1)) || []).concat(p.slice(0, i).split(','))); } return m; };
// (English is read by the tree and by spoken.ts: no table of its own)
const EN = { ops: 'plus=+|minus=−|times,multiplied by=×|divided by,over=÷|of=of|to the power of,raised to=^', lead: 'square root of,the square root of=√(|cube root of=cbrt(|half of=(1/2)×', post: 'percent,per cent=%|squared=^2|cubed=^3', units: 'km,kilometers=km|hours,h=h|minutes=min|meters=m' };
function tableOf(lang) {
  if (lang === 'en') return { t: null, ops: by(EN.ops), lead: by(EN.lead), post: by(EN.post), unit: by(EN.units), glued: false };
  const w = {}; new Function('window', fs.readFileSync(path.join(ROOT, 'app/assets', 'words-' + lang + '.js'), 'utf8'))(w); const t = w.QCALC_WORDS[lang];
  return { t, ops: by(t.ops), unit: by(t.units), lead: by(t.lead), post: by(t.post), glued: t.digits !== undefined };
}
// (a typed ! after the root word is of the root, as √4! in signs; two powers one after the other go from the right too, as 2^3^2 in signs, but not after a word that stands after its value: 3 al cubo elevado a 2)
// the ways in which leads, a value and what is after it can be meant: the outermost is the first lead or the last of what is after
const ways = (L, v, P) => { if (!L.length && !P.length) return [v]; const o = []; if (L.length) for (const x of ways(L.slice(1), v, P)) o.push(L[0](x)); if (P.length) for (const x of ways(L, v, P.slice(0, -1))) o.push(P[P.length - 1](x));
  for (let i = 0; i + 1 < P.length; i++) if (P[i].to !== undefined) { const to = P[i + 1](P[i].to), f = (x) => x ** to; f.to = to; o.push(...ways(L, v, P.slice(0, i).concat(f, P.slice(i + 2)))); }
  return o; };
const cross = (A, B, f) => { const s = new Set(); for (const a of A) for (const b of B) s.add(f(a, b)); return Array.from(s).slice(0, 1500); };
function maker(W) {
  const gap = W.glued ? '' : ' ', signs = [['+', '+'], ['−', '−'], ['×', '×'], ['÷', '÷']], opWords = (o) => (W.ops.get(o) || []).concat(o === '×' ? W.ops.get('per') || [] : []);
  const bare = (w) => w.filter((x) => !(x.split(' ')[0] in OWN)); // (5 a hora, 3 o mil: a and o are names of the user's here, and a name after a number is the name, 5a: of the articles these two are left out)
  const atom = (d) => {
    const r = rnd();
    if (r < 0.12 && ['km', 'm', 'h'].some((x) => W.unit.get(x))) { const u = pick(Object.keys(UNIT).filter((x) => W.unit.get(x))) || 'm', n = pick([2, 3, 5, 10]); return [n + gap + pick(bare(W.unit.get(u))), [n * UNIT[u]], [n, UNIT[u]]]; }
    if (r < 0.2) { // (2 millones, 3 mil; 3만, 2千; 3 horas y 30 minutos)
      const big = ['thousand', 'million'].filter((x) => W.unit.get(x)), digits = (W.t && W.t.digits ? W.t.digits.split('|').map((x) => x.split('=')) : []), n = pick([2, 3, 5]), and = W.ops.get('and');
      if (and && W.unit.get('h') && W.unit.get('min') && rnd() < 0.4) return [n + ' ' + pick(bare(W.unit.get('h'))) + ' ' + pick(and) + ' 30 ' + pick(bare(W.unit.get('min'))), [n * 3600 + 1800], null, true];
      if (digits.length) { const [w, k] = pick(digits.filter((x) => '万千百'.includes(x[1]))); return [n + w, [n * { 万: 1e4, 千: 1e3, 百: 100 }[k]]]; }
      if (big.length) { const u = pick(big); return [n + ' ' + pick(bare(W.unit.get(u))), [n * (u === 'million' ? 1e6 : 1e3)]]; }
    }
    if (r < 0.62) { const n = pick([2, 3, 4, 5, 6, 10, 16, 100, 2.5, 200]); return [String(n), [n]]; }
    if (r < 0.7) { const [n, v] = pick([['2^3', 8], ['3²', 9], ['3^2', 9], ['4!', 24], ['√(16)', 4], ['5^(2)', 25]]); return [n, [v]]; }
    if (r < 0.8) { const n = pick(['ans', ...Object.keys(OWN)]); return [n, [n === 'ans' ? ANS : OWN[n]]]; }
    if (d <= 0) return ['7', [7]];
    const [s, v] = expr(d - 1, 2); return ['(' + s + ')', v];
  };
  const factor = (d) => {
    const [s, v, u, amount] = atom(d), L = [], P = []; let t = s;
    const wordy = !amount && rnd() < 0.8, nl = wordy ? pick([0, 0, 0, 1, 1, 2]) : 0, np = wordy ? pick([0, 0, 1, 1, 2, 3]) : 0;
    for (let i = 0; i < np; i++) {
      const r = rnd(), of = W.ops.get('ofr'), pc = W.post.get('%');
      if (of && r < 0.2) { const n = pick([2, 3, 10]), k = rnd() < 0.5 || !pc; P.push(k ? (x) => x * n : (x) => (x * n) / 100); t += of[0] + n + pick(k ? W.ops.get('fold') || ['倍'] : pc.concat('%')); }
      else if (r < 0.35 && W.ops.get('^') && !W.glued) { const n = pick([2, 3]); const f = (x) => x ** n; f.to = n; P.push(f); t += ' ' + pick(W.ops.get('^')) + ' ' + n; }
      else { const m = pick(Array.from(W.post.keys()).filter((q) => AFTER[q] && !(u && /^[!√c]/.test(q)))); if (!m) continue; P.push(AFTER[m]); t += gap + pick(W.post.get(m)); }
    }
    for (let i = 0; i < nl; i++) {
      const r = rnd(), of = W.ops.get('of'), pc = W.post.get('%');
      if (of && r < 0.25) { const n = pick([10, 15, 20]); L.unshift((x) => (x * n) / 100); t = n + pick(['%', ' ' + pick(pc)]) + ' ' + pick(of) + ' ' + t; }
      else { const m = pick(Array.from(W.lead.keys()).filter((q) => PRE[q] && !(u && /^[√cf]/.test(q)))); if (!m) continue; L.unshift(PRE[m]); t = pick(W.lead.get(m)) + gap + t; }
    }
    const o = new Set(); for (const x of v) for (const y of ways(L, x, P)) o.add(y);
    const m = /^(\d)(?:\^\(?(\d)\)?|²)$/.exec(s); if (m && P[0]) { const to = Number(m[2] || 2), f = (x) => x ** to; f.to = to; for (const y of ways(L, Number(m[1]), [f].concat(P))) o.add(y); }
    if (u && P.length) for (let i = 1; i <= P.length; i++) for (const z of ways([], u[1], P.slice(0, i))) for (const y of ways(L, u[0] * z, P.slice(i))) o.add(y); // (5 metros cuadrados: 5 m²)
    if (s === '4!' && L.length) for (const y of ways(L, 4, [fact].concat(P))) o.add(y);
    return [t, Array.from(o).slice(0, 1500)];
  };
  const F = { '+': (a, b) => a + b, '−': (a, b) => a - b, '×': (a, b) => a * b, '÷': (a, b) => a / b };
  function expr(d, most) {
    const n = 1 + Math.floor(rnd() * most); let [t, v] = factor(d); const terms = [], ops = [];
    for (let i = 1; i < n; i++) {
      const [sign, m] = pick(signs), w = opWords(m), [t2, v2] = factor(d), word = w.length && rnd() < 0.75;
      t += (word ? (W.glued ? '' : ' ') + pick(w) + (W.glued ? '' : ' ') : m === '÷' ? ' ÷ ' : pick([sign, ' ' + sign + ' '])) + t2;
      if (m === '×' || m === '÷') v = cross(v, v2, F[m]); else { terms.push(v); ops.push(m); v = v2; }
    }
    terms.push(v); let r = terms[0]; for (let i = 1; i < terms.length; i++) r = cross(r, terms[i], F[ops[i - 1]]);
    return [t, r];
  }
  return expr;
}
const OLD = arg('old', '') ? pages(path.resolve(arg('old', ''))).dot.core : null, lost = []; // (--old DIR: the files of 2.3.0; what it answered rightly and is refused now)
let bad = 0;
for (const f of fs.readdirSync(path.join(ROOT, 'app/assets')).filter((x) => /^words-.*\.js$/.test(x)).sort().concat('words-en.js')) {
  const lang = f.slice(6, -3); if (ONLY && ONLY !== lang) continue;
  const W = tableOf(lang), expr = maker(W), n = { asked: 0, right: 0, refused: 0, wrong: 0, large: 0, other: 0 }, wrong = [], seen = new Set(), ref = [];
  C.localwords.useWords(W.t); C.symbols.useDefined(() => Object.keys(OWN), () => false, () => null);
  for (let i = 0; i < N; i++) {
    if (lang === 'en' && i === 0) { delete OWN.o; delete OWN.l; }
    const [t, want] = expr(1, pick([1, 2, 2, 3])); if (t.length > 150 || seen.has(t) || /\d分の\d/.test(t)) continue; // (3分の2: two thirds)
    seen.add(t); n.asked++;
    if (want.some((x) => !Number.isFinite(x) || Math.abs(x) > 1e60 || (x !== 0 && Math.abs(x) < 1e-40))) { n.large++; continue; }
    const j = V.toInternal(V.normalizeJa(t)).trim(), said = C.spoken.spokenExpr(j, []), gate = said && C.evidence.ofVoice(j, said), e = (gate && typeof gate === 'string' ? gate : C.localwords.localExpr(j)) || j, q = C.tree.parse(e);
    if (q.k === 'refused' || q.k === 'other') { n.refused++; if (ref.length < SHOW && t.length < 40) ref.push(t); if (OLD && t.length < 60) { try { const w = OLD.spoken.spokenExpr(j, []) || j, o = OLD.tree.parse(w), x = o.k === 'refused' || o.k === 'other' ? NaN : value(String(OLD.write.forEngine(o))); if (want.some((y) => Math.abs(y - x) <= 1e-7 * Math.abs(y))) lost.push(t); } catch (x) { /* (not read there) */ } } continue; }
    let got; const sent = String(C.write.forEngine(q)); try { got = value(sent); } catch (x) { if (/\bo__v\*f\b/.test(sent)) { n.wrong++; wrong.push([t, '?', '?', sent]); } n.other++; if (ref.length < SHOW) ref.push('OTHER ' + t + '  ' + sent); continue; }
    // (200 + 10%, a percent added, is of what is before it, as in signs)
    if (want.some((x) => Math.abs(x - got) <= Math.max(1e-12, 1e-7 * Math.abs(x)))) n.right++; else { n.wrong++; wrong.push([t, want.slice(0, 4).map((x) => Number(x.toPrecision(8))).join(' or '), Number(got.toPrecision(8)), e]); }
  }
  wrong.sort((a, b) => a[0].length - b[0].length); bad += n.wrong;
  for (const w of wrong.slice(0, Number(arg('show', 25)))) console.log('WRONG ' + lang + '  ' + w[0] + '   means ' + w[1] + '   read ' + w[2] + '   ' + w[3]);
  for (const r of ref) console.log('refused ' + lang + '  ' + r);
  console.log(JSON.stringify({ lang, ...n }));
}
for (const t of lost.sort((a, b) => a.length - b.length).slice(0, 60)) console.log('LOST  ' + t);
process.exit(bad ? 1 : 0);
