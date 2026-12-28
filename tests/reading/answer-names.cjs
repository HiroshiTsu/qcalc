// The names that the engine writes in its answers, read again by the next line (#1, ans): −γ is Euler's constant and ℑ(z)^2 the square of an imaginary part, not
// the letter γ and ℑ × z² (2.2.1, NG-113, NG-123, NG-127: 2.2.0 was right, both were wrong with no word, and the search tests ask for few functions as a line).
// Every function of the engine with values that are kept exact, alone and in two small expressions, in three forms of a complex number: the line, and then #1 × 1.
//   node tests/reading/answer-names.cjs [--show N] [--every K: one function in K]      Exit code 1: #1 × 1 is another value than the line, not in KNOWN; or too few lines compared
'use strict';
const { eachOf } = require('../lib/part.cjs');
const path = require('node:path');
const { engineOf, Engine, OPTS } = require('./engine.cjs');
const { pages } = require('./tree-doors.cjs');
const ROOT = path.join(__dirname, '../..'), SHOW = Number(process.argv[process.argv.indexOf('--show') + 1]) || 20, EVERY = Number(process.argv[process.argv.indexOf('--every') + 1]) || 1;
const KNOWN = [
  { id: 'NG-127', re: /γ[²³⁴-⁹]/ }, // 2γ²: the letter γ
  { id: 'NG-128', re: /cis [−-]/ } // cis −0.2π rad: times a rad too many
];
const VALUES = ['1', '1/2', 'e^(iπ/5)', '2+3i', '√2', '[1 2; 3 4]'], ROUND = ['@', '2@^2', '@ + i'];
const NOT = /^(?:rand|now|time|date|today|stamp|timestamp|plot|load|save|export|command|shell|delete|csum|set|title|info|help|warning|error|message|unassigned|uptime|atom|element|exrate|register|stack|uncertainty|interval|allroots)/i; // (the last three: an uncertain complex number as a power of e, and a list in a list, have no one form)
const plainText = (t) => String(t).split(/ [≈=] /).pop().replace(/\u2212/g, '-').replace(/[\s\u2009\u202f]/g, '').replace(/(?<![\d.])1i(?!\p{L})/gu, 'i');
const numbers = (t) => (plainText(t).match(/\d+(?:\.\d+)?(?:E[+-]?\d+)?/g) || []).map(Number), names = (t) => new Set(plainText(t).match(/\p{L}+/gu) || []);
// is what #1 × 1 gives (b) the value of the line (a)? null: the engine left a call in one of them and worked it out further in the other: not to be compared by the text
function same(a, b) {
  const A = names(a), B = names(b), only = [...B].filter((w) => !A.has(w) && w !== 'i' && w !== 'E'), u = numbers(a), v = numbers(b);
  if (plainText(a) === plainText(b)) return true;
  if (/'\p{L}+'/u.test(b) && !/'\p{L}+'/u.test(a)) return false; // (a letter that the line does not have: 2'γ'²)
  if ([...A].some((w) => w !== 'i' && w !== 'E')) return only.includes('rad') || only.includes('msr') ? false : null;
  return !only.length && u.length === v.length && u.every((q, i) => Math.abs(q - v[i]) <= 1e-9 * Math.max(1e-12, ...u)) && plainText(a).replace(/[\d.E]+/g, '') === plainText(b).replace(/[\d.E]+/g, '');
}
(async () => {
  const at = engineOf(ROOT), P = pages(ROOT).dot, E = new Engine(at);
  if (!at.there) { console.error('no engine to ask'); process.exit(2); }
  await E.send({ cmd: 'init' }); P.connect((q) => E.ask(q));
  const fns = new Map((await E.send({ cmd: 'catalog', kind: 'functions' })).items.map((f) => [f.name, f]));
  const plain = (expr) => E.ask({ cmd: 'calc', expr, opts: Object.assign({}, OPTS, { approx: 'approx', precision: 14, complex: 'rect' }), store: false, timeout: 700, max_chars: 600 });
  const seen = new Set(), bad = [], symbols = new Map(); let compared = 0, known = 0, n = 0;
  const line = async (typed, complex) => {
    const p = P.normalizeJa(typed); if (P.formatProblem(p)) return false;
    const f = P.engineForm(P.normalizeExpr(p)); if (f.error) return false;
    let ev = null, id = null; E.event = (o) => { if (o.event === 'ans') ev = o; };
    const r = await E.ask({ cmd: 'calc', expr: f.expr, opts: P.engineOpts.shown({ complex }), store: true, timeout: 700, max_chars: 1500 }); id = r && r.id;
    if (!r || !r.ok || !r.result || (r.messages || []).some((m) => m.type === 'error')) return false;
    for (let i = 0; i < 20 && !(ev && ev.id === id); i++) await new Promise((yes) => setTimeout(yes, 4));
    if (!ev || ev.id !== id) return false;
    n++; const h = { n, expr: f.expr, result: r.result, approx: r.approx, base: 10, angle: 'rad', msgs: [], t: 0, prec: 15 };
    P.setInput(h, ev.input);
    const own = (String(h.input || '').match(/[^\x00-\x7f−×÷·√π∞°²³ ]|\p{L}{2,}(?=\()/gu) || []).join(' ');
    if (!own) return false;
    if (seen.has(h.input)) return true; // (a plain number, or read already)
    seen.add(h.input); for (const s of own.split(' ')) symbols.set(s, (symbols.get(s) || 0) + 1);
    P.histStore.set([h]);
    const x = P.expandHistRefs(P.normalizeExpr('#' + n + ' × 1'), n + 1), a = await plain(f.expr), b = x.error ? { error: x.error } : await plain(x.expr);
    if (!a || !a.ok || !a.result) return true;
    const is = b && b.ok && b.result ? same(a.result, b.result) : false;
    if (is === null) return true;
    compared++;
    if (is) return true;
    if (KNOWN.some((k) => k.re.test(h.input))) { known++; return true; }
    if (process.stdout.isTTY || process.env.LIVE) console.log('…  ' + typed + ' [' + complex + ']  ' + h.input);
    bad.push([typed, complex, h.input, a.result, x.error || x.expr, b && (b.result || b.error)].map((s) => String(s).slice(0, 130)));
    return true;
  };
  for (const name of fns.keys()) {
    if (NOT.test(name) || !eachOf(name, EVERY)) continue;
    for (const v of VALUES) for (const call of [name + '(' + v + ')', name + '(' + v + ', 3)']) {
      if (!await line(call, 'rect')) continue; // (only what is answered with a name in it)
      for (const w of ROUND.slice(1)) await line(w.replace('@', call), 'rect');
      if (/i/.test(v)) for (const c of ['exp', 'cis']) for (const w of ROUND) await line(w.replace('@', call), c);
    }
  }
  E.p.kill();
  for (const b of bad.slice(0, SHOW)) console.log('WRONG  ' + b[0] + ' [' + b[1] + ']  #1 is ' + b[2] + '\n       the line ' + b[3] + '\n       #1 × 1 → ' + b[4] + ' = ' + b[5]);
  console.log('names in the answers: ' + [...symbols].sort((x, y) => y[1] - x[1]).map((s) => s.join(' ')).slice(0, 60).join(', '));
  console.log(JSON.stringify({ functions: fns.size, lines: n, compared, wrong: bad.length, known }));
  process.exit(bad.length || compared < 200 / EVERY ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
