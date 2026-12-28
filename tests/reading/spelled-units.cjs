// (2.3.0, NG-443) A unit written out (3 meters) is what it was when the user has a variable of its short name (m := 7), or of any other name of it: "3 meters" was 1.55e-25 t·s after m = 7 in 2.2.0.
// The names of the units are read from libqalculate's own data. Each name of a unit is made a variable, and then every other name of the same unit is asked beside a number, converted to itself and as the
// unit that another is converted to; and with each letter as a variable, every name of every unit of 3 letters or more. The answers must be those of the engine without the variable.
//   node tests/reading/spelled-units.cjs [--with =|:=] [--part i/n]        (READ_ENGINE: another engine)
// (KNOWN: a := 5 and the "are", whose letters r and e are read as a function's name; found before, QCalc実装2's list of 12-24)
// Exit code 0: all of them are.
'use strict';
const { inPart } = require('../lib/part.cjs');
const path = require('node:path'), { execFileSync } = require('node:child_process');
const { engineOf, Engine } = require('./engine.cjs');
const { pages } = require('./tree-doors.cjs');
const ROOT = path.join(__dirname, '../..'), arg = (n, d) => { const i = process.argv.indexOf(n); return i < 0 ? d : process.argv[i + 1]; };
const SIGN = arg('--with', ':='), [part, parts] = arg('--part', '1/1').split('/').map(Number);
const xml = execFileSync('tar', ['-xOf', path.join(ROOT, 'third_party/libqalculate-5.13.2.tar.xz'), 'libqalculate-5.13.2/data/units.xml.in'], { maxBuffer: 1 << 26 }).toString();
const GROUPS = [];
for (const m of xml.matchAll(/<(unit|builtin_unit)\b([^>]*)>([\s\S]*?)<\/\1>/g)) {
  if (m[2].includes('type="composite"')) continue;
  const l = /<names[^>]*>([^<]*)</.exec(m[3]);
  const names = l ? [...new Set(l[1].split(',').map((n) => n.slice(n.indexOf(':') + 1).trim()).filter((n) => /^\p{L}+$/u.test(n)))] : [];
  if (names.length) GROUPS.push(names);
}
const KNOWN = /^a :?= 7   .*\bares?\b/;
let known = 0;
const LETTERS = Array.from('abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZαμ');
(async () => {
  const P = pages(ROOT).dot, bad = [], refused = [];
  let n = 0, E = new Engine(engineOf(ROOT)); await E.send({ cmd: 'init' }); P.connect((q) => E.ask(q)); await P.defs.refresh();
  const calc = (t, store = false) => P.send('calc', { expr: P.normalizeExpr(t), opts: P.optsFor('1'), store, timeout: 4000 });
  const value = async (t) => { const no = P.formatProblem(t); if (no) return 'NO ' + no; const r = await calc(t); return String(r && r.result) + ((r && r.messages) || []).filter((m) => m.type === 'error').map((m) => ' ! ' + m.text).join(''); };
  // (only the names that the page reads as the unit: one term, a number with a unit)
  const asks = [];
  for (const g of GROUPS) {
    const own = [];
    for (const w of g) { const v = await value('7 ' + w), r = await calc('7 ' + w); if (!/^NO|!|×/.test(v) && r && r.ok && !/×/.test(String(r.parsed).replace(/^7 × /, ''))) own.push(w); }
    if (own.length) asks.push(own);
  }
  const texts = (g, w) => { const l = ['7 ' + w, '2.5 ' + w + ' to ' + w]; for (const o of g) if (o !== w) l.push('3 ' + w + ' to ' + o); return l; };
  const was = new Map(), before = async (t) => { if (!was.has(t)) was.set(t, await value(t)); };
  const names = [...new Set(asks.flat().concat(LETTERS))].filter((v) => inPart(v, part, parts));
  const plan = names.map((v) => {
    const l = [], has = (t) => new RegExp('(?<![\\p{L}\\p{N}_])' + v + '(?![\\p{L}\\p{N}_])', 'u').test(t);
    for (const g of asks) if (g.includes(v)) for (const w of g) if (w !== v) l.push(...texts(g, w));
    if (v.length === 1) for (const g of asks) for (const w of g) if (w.length > 2) l.push('7 ' + w, '7 ' + w + ' to ' + w);
    return [v, [...new Set(l)].filter((t) => !has(t))];
  });
  for (const [, l] of plan) for (const t of l) await before(t);
  for (const [v, l] of plan) {
    if (!l.length) continue;
    const made = await calc(v + ' ' + SIGN + ' 7', true); await P.defs.refresh();
    if (!P.defs.vars.has(v)) { refused.push(v + (made && made.error ? '' : '?')); continue; }
    for (const t of l) { n++; const now = await value(t); const line = v + ' ' + SIGN + ' 7   ' + t; if (now === was.get(t)) continue; if (KNOWN.test(line)) known++; else bad.push(line + '   ' + now.slice(0, 80) + '   not ' + was.get(t).slice(0, 80)); }
    await P.send('delete_def', { kind: 'variable', name: v }); await P.defs.refresh();
  }
  for (const b of bad.slice(0, Number(arg('--show', 60)))) console.log('WRONG  ' + b);
  if (refused.length) console.log('no variable of this name is made: ' + refused.join(' '));
  console.log(JSON.stringify({ units: asks.length, names: asks.flat().length, variables: names.length - refused.length, right: n - bad.length - known, wrong: bad.length, known }));
  process.exit(bad.length || !n ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
