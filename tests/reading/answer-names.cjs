// The names that the engine writes in its answers, read again by the next line (#1, ans): −γ is Euler's constant and ℑ(z)^2 the square of an imaginary part, not
// the letter γ and ℑ × z² (2.2.1, NG-113 and NG-117: 2.2.0 was right, both were wrong with no word, and the search tests ask for few functions as a line).
// Every function of the engine with values that are kept exact, alone and in five small expressions, in every form of a complex number: the line, and then #1 × 1.
//   node tests/reading/answer-names.cjs [--show N]      Exit code 1: #1 × 1 is another value than the line, not in KNOWN; or too few lines compared
'use strict';
const path = require('node:path');
const { engineOf, Engine, OPTS } = require('./engine.cjs');
const { pages } = require('./tree-doors.cjs');
const ROOT = path.join(__dirname, '../..'), SHOW = Number(process.argv[process.argv.indexOf('--show') + 1]) || 20;
const KNOWN = [];
const VALUES = ['1', '2', '1/2', '−1', 'e^(iπ/5)', '2+3i', '√2', 'π/7', '[1 2; 3 4]', '"a"'], ROUND = ['@', '@ + i', '2@^2', '√(@) − 3', '1/(@ + 2)', '(@ + 1)!'];
const NOT = /^(?:rand|now|time|date|today|stamp|timestamp|plot|load|save|export|command|shell|delete|csum|set|title|info|help|warning|error|message|unassigned|uptime|atom|element|exrate|register|stack)/i;
const numbers = (t) => (String(t).replace(/\u2212/g, '-').match(/-?\d+(?:\.\d+)?(?:E[+-]?\d+)?/g) || []).map(Number), bones = (t) => String(t).replace(/\u2212/g, '-').replace(/-?\d+(?:\.\d+)?(?:E[+-]?\d+)?/g, '#').replace(/[≈=\s]/g, '');
(async () => {
  const at = engineOf(ROOT), P = pages(ROOT).dot, E = new Engine(at);
  if (!at.there) { console.error('no engine to ask'); process.exit(2); }
  await E.send({ cmd: 'init' }); P.connect((q) => E.ask(q));
  const fns = new Map((await E.send({ cmd: 'catalog', kind: 'functions' })).items.map((f) => [f.name, f]));
  const plain = (expr) => E.ask({ cmd: 'calc', expr, opts: Object.assign({}, OPTS, { approx: 'approx', precision: 14, complex: 'rect' }), store: false, timeout: 1200, max_chars: 600 });
  const seen = new Set(), bad = [], symbols = new Map(); let compared = 0, known = 0, n = 0;
  const line = async (typed, complex) => {
    const p = P.normalizeJa(typed); if (P.formatProblem(p)) return false;
    const f = P.engineForm(P.normalizeExpr(p)); if (f.error) return false;
    let ev = null, id = null; E.event = (o) => { if (o.event === 'ans') ev = o; };
    const r = await E.ask({ cmd: 'calc', expr: f.expr, opts: P.engineOpts.shown({ complex }), store: true, timeout: 1200, max_chars: 1500 }); id = r && r.id;
    if (!r || !r.ok || !r.result || (r.messages || []).some((m) => m.type === 'error')) return false;
    for (let i = 0; i < 20 && !(ev && ev.id === id); i++) await new Promise((yes) => setTimeout(yes, 4));
    if (!ev || ev.id !== id) return false;
    n++; const h = { n, expr: f.expr, result: r.result, approx: r.approx, base: 10, angle: 'rad', msgs: [], t: 0, prec: 15 };
    P.setInput(h, P.fullInput(ev.input, ev.value));
    const own = (String(h.input || '').match(/[^\x00-\x7f−×÷·√π∞°²³ ]|\p{L}{2,}(?=\()/gu) || []).join(' ');
    if (!own) return false;
    if (seen.has(h.input)) return true; // (a plain number, or read already)
    seen.add(h.input); for (const s of own.split(' ')) symbols.set(s, (symbols.get(s) || 0) + 1);
    P.histStore.set([h]);
    const x = P.expandHistRefs(P.normalizeExpr('#' + n + ' × 1'), n + 1), a = await plain(f.expr), b = x.error ? { error: x.error } : await plain(x.expr);
    if (!a || !a.ok || !a.result) return true;
    compared++;
    const u = numbers(a.result), v = numbers(b && b.result), big = Math.max(1e-12, ...u.map(Math.abs));
    if (b && b.ok && b.result && bones(a.result) === bones(b.result) && u.length === v.length && u.every((q, i) => Math.abs(q - v[i]) <= 1e-9 * big)) return true;
    if (KNOWN.some((k) => k.re.test(h.input))) { known++; return true; }
    if (process.stdout.isTTY || process.env.LIVE) console.log('…  ' + typed + ' [' + complex + ']  ' + h.input);
    bad.push([typed, complex, h.input, a.result, x.error || x.expr, b && (b.result || b.error)].map((s) => String(s).slice(0, 130)));
    return true;
  };
  for (const [name] of fns) {
    if (NOT.test(name)) continue;
    for (const v of VALUES) for (const call of [name + '(' + v + ')', name + '(2, ' + v + ')', name + '(' + v + ', 3)', name + '(1, 2, ' + v + ')']) {
      if (!await line(call, 'rect')) continue; // (only what is answered with a name in it)
      for (const w of ROUND.slice(1)) await line(w.replace('@', call), 'rect');
      if (/i/.test(v)) for (const c of ['exp', 'polar', 'cis']) for (const w of ROUND) await line(w.replace('@', call), c);
    }
  }
  E.p.kill();
  for (const b of bad.slice(0, SHOW)) console.log('WRONG  ' + b[0] + ' [' + b[1] + ']  #1 is ' + b[2] + '\n       the line ' + b[3] + '\n       #1 × 1 → ' + b[4] + ' = ' + b[5]);
  console.log('names in the answers: ' + [...symbols].sort((x, y) => y[1] - x[1]).map((s) => s.join(' ')).slice(0, 60).join(', '));
  console.log(JSON.stringify({ functions: fns.size, lines: n, compared, wrong: bad.length, known }));
  process.exit(bad.length || compared < 200 ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
