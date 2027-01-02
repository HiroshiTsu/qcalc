// The version of today beside one that is out, 2.2.0 (2.2.1, the reviewer 12-23 12:24): the same texts typed in both, each with its own page and its own
// engine, and every text whose line in the history is another one: another value, = for ≈, another word, an answer that is gone, or another value in the
// next line (#n × 3) and in the memory (M+, MR × 3). Most of the serious faults of 12-23 were right in 2.2.0 (NG-92, NG-96, NG-113).
// Each difference has a reason, against-why.cjs: the fault that was mended or the decision. One that has none is a failure.
//   git archive origin/release/2.2.0 app/assets app/jniLibs/arm64-v8a version.properties | tar -x -C DIR
//   node tests/reading/against-old.cjs DIR [--texts corpus,made,table] [--part 1/8] [--n 1000] [--seed 1] [--jobs 2] [--cache FILE] [--out FILE] [--also FILE]
// --report: what is in against-open.json is no failure (corpus and made: found before 12-24 and not worked out yet; take a line away when its value is in against-right.json)
// --set deg,gra,base2,base8,base16,decimal,fraction,sci,digits,comma: with other settings (SETS). A text whose answer is another one than in 2.2.0 with the setting and
// the same without it is a failure, and so is one whose value (what #n takes) the setting changes in this version. comma: the texts written with the decimal comma
// --saved: what 2.2.0 kept (the lines of its history, its functions and values) opened by this version (with --set: made with that setting)
// --texts: table (those of against-right.json, people.txt and people-doors.txt), corpus (every string of the tests, the manual, the problems, the dictionary, those by hand), made (n trees of each kind, written as a person does)
// --texts defs (alone): names given by the user and used after it, --only REGEXP some of them, --seconds N stop after it (against-defs.cjs)
// --texts cells: a time, a percentage, ±, a unit, a fraction, digits in groups … in the cells of lists, rows, matrices and functions (cell-texts.cjs)
// --texts joined (alone): names defined, arguments and letters given by where in one expression, made (--n, --seed), with their values (joined-names.cjs)
// --steps FILE (with --texts defs): lists of steps of one's own, [["m = 3", "2m"], …]
// --cache: the answers of the old version, kept there (it does not change; it is slow under qemu). --also: more texts, one a line; "2 m ⏎ #1 × 3": the second after the first, which is #1 and ans.
// tree-oracle.cjs --old DIR asks the old version through all of the doors, with the right value; here it is what is shown.
'use strict';
require('../lib/whole-output.cjs');
const { inPart } = require('../lib/part.cjs');
const fs = require('node:fs');
const path = require('node:path');
const { engineOf, Engine, valueOf } = require('./engine.cjs');
const { pages } = require('./tree-doors.cjs');
const { maker, write, Undecided } = require('./tree-write.cjs');
const { KINDS } = require('./tree-kinds.cjs');
const { GROUPS } = require('./shadow-texts.cjs');
const CELL = require('./cell-texts.cjs');
const ROOT = path.join(__dirname, '../..'), argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
const N = Number(opt('n', 1000)), SEED = Number(opt('seed', 1)), JOBS = Number(opt('jobs', 2)), OUT = opt('out', ''), CACHE = opt('cache', '');
if (require.main === module && (!argv[0] || argv[0].startsWith('--'))) { console.error('the tree of files of the old version: see the head of this file'); process.exit(2); }

// ---------------------------------------------------------------- the texts
// a name of the code or a sentence of a test, no expression (openMarginTool, The quota has been exceeded.): read as units side by side by every version, a value that nobody
// asked for and that nobody can say to be right. A word that is called or defined stays: foo(3), rate := 2
const { functions: FNS, units: UNS, vars: VRS } = pages(ROOT).dot.core;
const KNOWN = new Set([].concat(FNS.OTHER_NAMES, FNS.BARE_NAMES, FNS.INFIX_NAMES, FNS.CALL_NAMES, FNS.TEXT_NAMES, Array.from(UNS.LONG), Array.from(UNS.SHORT), Array.from(UNS.COMPOSITE),
  'simplify factor factorize expand factors fraction decimal hex bin oct dec base roman time utc solve true false infinity plus minus times per percent the with diff integral lim limit sum product montecarlo ans'.split(' ')).map((w) => String(w).toLowerCase()));
function words(t) {
  const l = Array.from(t.matchAll(/(?<![\\\p{L}\p{N}_"'])\p{L}{3,}(?![\p{L}\p{N}_"']|\s*(?:[(⁻⁰¹²³⁴-⁹^]|\*\*|:=))/gu), (m) => m[0]).filter((w) => !KNOWN.has(w.toLowerCase()) && !VRS.isUnit(w) && !VRS.isConstant(w) && !/^[xyzeiπ]+$|^[xyz]?(?:sin|cos|tan|ln|log|sqrt|exp|max|min)[xyz]?$/.test(w));
  return l.length > 1 || l.some((w) => w.length > 4) || /^[A-Z]{2}\d+ |\b(?:then|is|are|the|was|does)\b|\\[sdwb][*+]|\\U\+|\\p\{|\p{L}__v?(?!\p{L})|^try\d |^minus-ten$|^[A-Z]{2,}(?:--| =)$/u.test(t); // (RF3 2e3² is (2e3)²: the name of a test)
}
function corpus() {
  const ts = require('../../core/tools/ts.mjs').default, out = new Map();
  const add = (t, from) => { t = String(t).trim(); if (words(t)) return; if (t && t.length <= 160 && !/[\n\r]/.test(t) && !out.has(t)) out.set(t, from); };
  const walk = (d) => {
    for (const f of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, f.name), rel = path.relative(ROOT, p);
      if (f.isDirectory()) { if (!/node_modules|bench|fuzz-corpus|tests.regex$/.test(p)) walk(p); continue; /* (tests/regex: what a regular expression is tried on, no expression of the calculator) */ }
      if (/^against-|^still-read|^bare-args|^changed\.cjs|^since-230/.test(f.name)) continue; // (bare-args.cjs asks 2.2.0 and this version itself)
      if (/\.(?:js|cjs|mjs|ts)$/.test(f.name) && fs.statSync(p).size < 1500000) (function w(n) { if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) add(n.text, rel); ts.forEachChild(n, w); })(ts.createSourceFile(p, fs.readFileSync(p, 'utf8'), 99, true, ts.ScriptKind.JS));
      else if (/\.json$/.test(f.name) && fs.statSync(p).size < 400000) { let v; try { v = JSON.parse(fs.readFileSync(p, 'utf8')); } catch (e) { continue; } (function w(x) { if (typeof x === 'string') add(x, rel); else if (x && typeof x === 'object') Object.values(x).forEach(w); })(v); }
    }
  };
  for (const g of ['decided', 'hand', 'manual', 'problems', 'dict']) for (const q of GROUPS[g](10, 1)) if (!q.comma) add(q.t, g);
  walk(path.join(ROOT, 'tests')); walk(path.join(ROOT, 'core/test'));
  const still = JSON.parse(fs.readFileSync(path.join(__dirname, 'still-read.json'), 'utf8'));
  for (const l of [still.dot, still.comma].concat(Object.values(still.refused).map((r) => r.texts))) for (const t of l) add([].concat(t)[0], 'still-read');
  return Array.from(out, ([t, from]) => ({ t, from }));
}
function made() {
  const out = [], seen = new Set();
  for (const k of ['trees'].concat(Object.keys(KINDS))) {
    const K = KINDS[k], next = K ? K.maker(SEED) : maker(SEED), w = K ? K.write : write;
    for (let i = 0, tries = 0; i < N && tries < 4 * N; tries++) {
      const tree = next(); let t;
      try { t = w(tree); } catch (e) { if (e instanceof Undecided) continue; throw e; }
      if (t.length > 70 || seen.has(t)) continue;
      seen.add(t); i++; out.push({ t, from: 'made:' + k, comma: !!(tree.way && tree.way.comma), tree });
    }
  }
  for (const q of require('./given-letters.cjs').made(SEED, N)) if (!seen.has(q.t)) { seen.add(q.t); out.push({ t: q.t, from: 'made:given' }); } // (where with letters spelled as units are, and units in the values, NG-548)
  return out;
}

// ---------------------------------------------------------------- the settings (--set)
const SETS = { deg: { angle: 'deg' }, gra: { angle: 'gra' }, base2: { base: 2 }, base8: { base: 8 }, base16: { base: 16 }, decimal: { fraction: 'decimal' }, exact: { fraction: 'exact' }, fraction: { fraction: 'fraction' }, combined: { fraction: 'combined' },
  sci: { notation: 'sci' }, eng: { notation: 'eng' }, digits: { precision: 5 }, digits40: { precision: 40 }, places: { max_decimals: 2 }, alwaysexact: { approx: 'exact' }, approx: { approx: 'approx' }, comma: {} };

// ---------------------------------------------------------------- one version: what = makes of a text
// (as = does, page/app/0100: the engine, a value made from approximate lines, an answer that lost its digits worked out again. Giac: tree-oracle.cjs --door giac)
const textsOf = (l) => l.map((m) => String(m && m.text !== undefined ? m.text : m)).filter(Boolean);
let LIMIT = 1500; // (6000 for what is asked again: a calculation of 1.4 s, 1e99999999 of the memory × 3, was a time-out or an answer by how busy the computer was)
const AGAIN = 6000;
class Version {
  constructor(root, own) { this.root = root; this.own = own; }
  async start() {
    this.E = new Engine(engineOf(this.root, this.own)); if (this.from) { fs.cpSync(this.from, path.join(this.E.home, 'q'), { recursive: true }); this.E.killed = true; this.E.p.kill('SIGKILL'); await new Promise((yes) => this.E.p.once('exit', yes)); this.E.start(); } if (this.E.p.stdin) this.E.p.stdin.on('error', () => {}); // (an engine that was stopped)
    this.P = pages(this.root); this.sent = null; this.n = 0;
    if (!(await this.E.send({ cmd: 'init' }))) throw new Error('the engine did not start: ' + this.root);
    for (const p of [this.P.dot, this.P.comma]) p.connect((q) => this.E.ask(q).then((r) => { if (q.store) this.sent = r && r.id; return r; }));
    return this;
  }
  // (QCalc closed and opened again, its files kept: what was saved is there, with a new page)
  async again(home) {
    this.E.killed = true; this.E.p.kill('SIGKILL');
    this.E = new Engine(engineOf(this.root, this.own), home); if (this.E.p.stdin) this.E.p.stdin.on('error', () => {});
    this.P = pages(this.root); await this.E.send({ cmd: 'init' });
    for (const p of [this.P.dot, this.P.comma]) p.connect((q) => this.E.ask(q).then((r) => { if (q.store) this.sent = r && r.id; return r; }));
    await this.P.dot.defs.refresh();
  }
  async ask(P, expr, opts, store) { return P.send('calc', { expr, opts, store: !!store, timeout: LIMIT, max_chars: 2000 }); }
  // the expression that is sent for a text, or why none is
  read(P, typed, own) {
    const j = P.normalizeJa(typed).trim(), no = P.formatProblem(j);
    if (no) return { no: String(no) };
    const rx = P.expandHistRefs(P.normalizeExpr(j), own);
    return rx.error ? { no: String(rx.error) } : { expr: rx.expr, refs: rx.approx || [], notes: textsOf(rx.notes || []) };
  }
  // (first: a line before it, #1 and ans in typed)
  async line(P, typed, first) {
    this.before = null; typed = typed.replace(/\\pm(?![A-Za-z])/g, '±'); // (the page asks whether a ± was typed of the text as it is given to it, LaTeX read)
    if (first) { const f = await this.line(P, first); if (f.no) return { no: 'FIRST ' + f.no }; this.before = this.kept; typed = typed.replace(/#1(?!\d)/g, '#' + this.kept.n); P.histStore.set([this.kept]); }
    let x; try { x = this.read(P, typed, this.n + 1); } catch (e) { return { no: 'THROWS ' + e.message }; }
    if (x.no) return x;
    const opts = P.optsFor(x.expr); let event = null;
    this.E.event = (o) => { if (o.event === 'ans') event = o; };
    const r0 = await this.ask(P, x.expr, opts, true), id = this.sent; this.last = r0; // (last: against-defs.cjs)
    if (!r0 || r0.timeout || !r0.ok) return { expr: x.expr, no: r0 && r0.timeout ? 'TIME' : 'ERROR ' + ((r0 && r0.error) || '') };
    // (what the page itself says to the expression, before the engine's own words: foo²(3) is no function and has no answer, NG-325)
    let own = []; if (P.inputNotes && !r0.deferred) { try { own = await P.inputNotes(x.expr, opts); } catch (e) { own = []; } }
    if (own.length) r0.messages = own.map((m) => (m && m.type ? m : { type: 'information', text: String(m), unknownFn: m.unknownFn, split: m.split })).concat(r0.messages || []);
    const r1 = P.settleUnc(r0, x.expr, typed, x.refs, Number(opts.precision)), r = r1 && r1.ok && r1.result ? await P.settleLoss(r1, x.expr, opts, LIMIT) : r1;
    const said = textsOf((r && r.messages) || []).concat(x.notes), undone = r && r.result ? P.undoneMessage(r.result, r.messages, x.expr, r.asked) : '';
    if (!r || !r.result || undone || (r.messages || []).some((m) => m.type === 'error')) return { expr: x.expr, no: undone || said[0] || 'NONE', said };
    P.plainerForms(r, x.expr);
    const out = { expr: x.expr, text: P.resultText(r), raw: String(r.result), said, giac: P.casKind(x.expr) || undefined };
    // (its exact form comes after the answer and before the reply of anything asked later: one short question, as the page waits for it before #n is used (exactCame of page/app/0100, NG-310). Until
    // 12-28 it was waited for 60 ms: that of -e^(7*10^8) comes after 0.5 s, so #n × 3 was that of the decimal with its ±, too large for the engine: no answer, or "too large", by how busy the computer was)
    if (!(event && event.id === id) && !(await this.E.ask({ cmd: 'rates_info' }))) return { no: 'TIME' }; // (null: the engine was stopped, type())
    const h = { n: ++this.n, expr: x.expr, result: r.result, approx: r.approx, cmp: r.comparison, base: Number(opts.base), angle: opts.angle, msgs: [], t: 0, prec: opts.precision };
    if (event && event.id === id) { P.setInput(h, P.fullInput ? P.fullInput(event.input, event.value) : event.input, event.value); out.input = h.input; }
    this.kept = h; P.histStore.set(this.before ? [this.before, h] : [h]); if (this.keepRow) out.row = JSON.parse(JSON.stringify(h));
    // (the line used in the next one, and the value in the memory)
    if (!/"/.test(out.raw)) {
      const next = async (e, refs) => { const o = P.optsFor(e), q0 = await this.ask(P, e, o), q1 = refs && refs.length && q0 && q0.ok && !q0.timeout ? P.settleUnc(q0, e, '#' + this.n + ' × 3', refs, Number(o.precision)) : q0, q2 = q1 && q1.ok ? q1 : q0, q = q2 && q2.ok && !q2.timeout && q2.result ? await P.settleLoss(q2, e, o, LIMIT) : q2; return q && q.ok && !q.timeout ? String(q.result) + (textsOf(q.messages || []).length ? '  {' + textsOf(q.messages).join(' / ') + '}' : '') : 'NONE'; };
      if (this.asSet) await P.refine('#' + this.n + ' × 3', this.n + 1, Number(opts.precision)); // (as = does before it: 0.1 in base 16 is exact, only its digits shown are rounded)
      const y = this.read(P, '#' + this.n + ' × 3', this.n + 1);
      out.next = y.no ? 'no: ' + y.no : await next(y.expr, y.refs); // (settled, as the page does: 1.13±0.005 × 3 is shown 3.39)
      // (M+, as memAdd of page/app/0410 does it: the memory and the expression, asked with the form that is kept)
      let kept = P.insertText(h) || '';
      if (P.keptValue && !/^[^=]*[^=<>!]=[^=]/.test(typed)) { const [first, one, to] = P.core.asks.converted(P.core.asks.unbased ? P.core.asks.unbased(x.expr) : x.expr), ex = P.core.asks.definedAs ? P.core.asks.unbased(x.expr) : first + '(0) + (' + one + ')' + to, // (since 2.3.0 an empty memory gets the value of the expression by itself, NG-570)
          at = this.asSet ? P.engineOpts.value({ fraction: 'auto' }) : opts, q0 = await P.send('calc', { expr: ex, opts: at, store: false, preview: true, input: true, timeout: 3000 }), q = P.core.asks.unbased && q0 && q0.ok && !q0.timeout && q0.result ? await P.settleLoss(q0, ex, at, LIMIT) : q0; // (digits lost: as =, since 2.3.0)
        if (!q || !q.deferred) kept = q && q.ok && !q.timeout && q.result ? await P.keptValue(q, ex, P.toInternal ? P.toInternal(P.normalizeJa(typed)) : typed, at) : ''; }
      out.mem = kept ? await next(P.engineForm('(' + kept + ') × 3').expr || '') : '';
    }
    P.histStore.set([]);
    return out;
  }
  // the page of a text: with the settings of q.set
  page(q) {
    const P = q.set && Object.keys(SETS[q.set]).length ? (this.sets = this.sets || {})[q.set] || (this.sets[q.set] = this.make(SETS[q.set])) : this.P;
    return q.comma ? P.comma : P.dot;
  }
  make(set) {
    const P = pages(this.root, set);
    for (const p of [P.dot, P.comma]) p.connect((q) => this.E.ask(q).then((r) => { if (q.store) this.sent = r && r.id; return r; }));
    return P;
  }
  // (an engine that does not come back is stopped: a new one, and no answer)
  async type(q) {
    let t; const late = new Promise((yes) => { t = setTimeout(() => yes(null), 8 * LIMIT); });
    const r = await Promise.race([this.typed(q), late]); clearTimeout(t);
    // (a text that may define something: a new engine for the next one, x = 3 would be there for all of them)
    if (r && (q.stay || !/:=|^\s*[\p{L}_][\p{L}\p{N}_]*\s*(?:\([^()]*\))?\s*=|save|store|register|delete|load|import|plot|\bset/iu.test(q.t))) return r;
    this.E.p.kill('SIGKILL'); await this.start();
    return r || { no: 'TIME' };
  }
  async typed(q) { try { return await this.line(this.page(q), q.t, q.first); } catch (e) { return { no: 'THROWS ' + String(e && e.message).slice(0, 80) }; } }
}

// ---------------------------------------------------------------- the two compared
const plain = (t) => String(t).replace(/[\s\u202f\u2009\u00a0]/g, '');
const valueText = (t) => valueOf({ ok: true, result: String(t).replace(/ {2}\{.*$/, '') });
// the same number, or the same text but for its last digits (values of a message left out)
function sameValue(a, b) {
  if (plain(a) === plain(b)) return true;
  const x = valueText(a), y = valueText(b);
  // (5.8E109237 is no number of JavaScript: 512 and it were the same, Infinity ≤ Infinity; 1E−5000 was 0. Their texts are compared, NG-723)
  const inside = (v) => { const h = Math.hypot(...v); return h > 1e-300 && h < 1e300; };
  if (x && y && inside(x) && inside(y)) return Math.hypot(x[0] - y[0], x[1] - y[1]) <= 1e-9 * Math.max(Math.hypot(...x), Math.hypot(...y));
  // (the number before an E is one of them too: 1E400001 and 1.00000000000000E400001 are the same)
  // (512±1 is 512.0±1.0, ER-3)
  const ends = (t) => (t.includes('±') ? t.replace(/(\.\d*?)0+(?!\d)/g, '$1').replace(/\.(?!\d)/g, '') : t);
  const cut = (t) => ends(plain(t)).replace(/\{.*$/, '').replace(/\d+\.\d+|\d{7,}|(?<![\d.E−-])\d+(?=E)/g, (d) => Number(d).toPrecision(8)); // num-ok: draw
  return cut(a) === cut(b);
}
const sign = (t) => (/≈/.test(t) ? (/=/.test(t) ? '=≈' : '≈') : '=');
function differ(o, n) {
  if (o.no && n.no) return '';
  if (o.no) return 'gained';
  if (n.no) return 'refused';
  if (!sameValue(o.raw, n.raw)) return 'value';
  if (o.next !== undefined && n.next !== undefined && !sameValue(o.next, n.next)) return 'next';
  if (o.mem && n.mem !== undefined && !sameValue(o.mem, n.mem)) return 'memory';
  if (sign(o.text) !== sign(n.text)) return 'sign';
  if (o.said.join('|') !== n.said.join('|')) return o.said.length && !n.said.length ? 'word gone' : n.said.length && !o.said.length ? 'word new' : 'word';
  return plain(o.text) === plain(n.text) ? '' : 'form';
}

// ---------------------------------------------------------------- the same with other settings
const ANGLE = /sin|cos|tan|sec|csc|cot|cis|arg|atan|∠|°|deg|rad|gra|turn|integr|∫|diff|limit|lim|sum|∑|Σ|product|∏|polar|angle|hypot|fresnel|solve|plot|exp|e\^|i\b|ⅈ|√|sqrt|\^|ln|log|gon|sen|\ba?tg(?!h)/i; // (sen, tg: sin and tan since 2.3.1; looked at by hand, 12-27: sen 30 is 1/2 with degrees, tg 2 0.0349…, Sen 30 0.4539… with gradians)
// a number shown in base 2, 8, 16 (1111 1011 is −5), as a number; null when it is none
function based(t, base) {
  t = plain(String(t).replace(/ {2}\{.*$/, '').split(/ [≈=] /).pop()).replace(/^[≈=]/, '').replace(/−/g, '-');
  const m = /^(-?)(?:0x|0b|0o)?([\dA-F]+)(?:\.([\dA-F]+))?$/.exec(t); if (!m) return null;
  const d = Array.from(m[2] + (m[3] || ''), (c) => parseInt(c, 16)); if (d.some((x) => x >= base)) return null;
  const v = d.reduce((a, x) => a * base + x, 0) / Math.pow(base, (m[3] || '').length);
  return (m[1] ? -1 : 1) * (base === 2 && !m[1] && !m[3] && m[2][0] === '1' && m[2].length % 4 === 0 ? v - Math.pow(2, m[2].length) : v);
}
// does this version give, with the setting, the numbers that it gives without it: the answer, #n × 3 and MR × 3 ('' when one is no number)
function agrees(n, n0, set) {
  const base = Number(SETS[set].base) || 10, loose = /^(?:digits|places)$/.test(set) ? 1e-4 : 1e-9;
  let sure = false;
  for (const k of ['raw', 'next', 'mem']) {
    if (n[k] === undefined || n0[k] === undefined || plain(n[k]) === plain(n0[k])) continue;
    const y = valueText(String(n0[k]).split(/ [≈=] /).pop()), x = base === 10 ? (valueText(String(n[k]).split(/ [≈=] /).pop()) || [null])[0] : based(n[k], base);
    if (!y || y[1] || x === null) return '';
    const few = (plain(n0[k]).split(/[≈=]/).pop().match(/\d+(?:\.\d+)?/) || [''])[0].replace(/^[0.]+|\./g, '').length; // (0.0072973526: the digits that are sure)
    if (Math.abs(x - y[0]) > Math.max(Math.max(loose, few < 12 && /≈|\./.test(n0.text) ? 10 ** (1 - few) : 0) * Math.abs(y[0]), set === 'places' ? 0.0051 : 1e-13)) return 'no';
    sure = true;
  }
  return sure ? 'yes' : '';
}
// (looked at and worked out, 12-24)
const SET_OK = [['digits', /^\(16±5E-14\) \+ \(0\.814920390890472±5E-16\)$/, 'with 5 digits #n is 16.815 in both, and #n × 3 is 50.4 in both; MR × 3 is 50.445±0.002 (3 × 0.0005, the last digit of 16.815) and holds 3 × 16.814920390890472 = 50.444761172671416 (by hand, 12-29); 2.2.0 showed no ±'], ['base2', /^\(npsi\^2\)\*\(3\)$/, 'kept as 0.000000000000000003 psi², as in 2.2.0; 3 npsi² without the setting: 3 × (10⁻⁹)² is 3E−18, the same value'], ['base16', /^\(0\.814920390890472±5E-16\)i \/ \(\(16±5E-14\) s²\)$/, '0.814920390890472/16 × 10⁶ is 50932.5244306545 (by hand): kept with all of its digits and its ±, where 2.2.0 kept 50932.52443065'], ['alwaysexact', /^\(inverse\(\[err1, 2; 3, 4\]\)\) where err1 = \(1±0\.1\)$/, '4/(4 err1 − 6) is from −2.5 to −1.6667, so −2.083333±0.416667 (by hand): kept with more digits than the −2.08±0.42 of 2.2.0, and 3 times it is nearer'], ['places', /^x(?:\*e\^\(3-x\)=|\^[45][+=]| = 0 or e)/, 'solved with decimals and shown with two places: the equation is kept, not −19.35 (NG-171)'], ['alwaysexact', /^x(?:\*e\^\(3-x\)=|\^[45][+=]| = 0 or e)/, 'not solved: no exact solution'],
  ...['base2', 'base8', 'base16'].map((b) => [b, /^(?:x\*e\^\(3-x\)=x\^3|x\^5\+20x\^4\+14x\^3\+30x\^2\+23x\+17=0|x\^4=e\^\(x\/4\)|x = 0 or e\^\(3 − x\) − x\^2 = 0)$/, 'an equation solved with decimals: its solutions are kept only where they are written in base 10 (NG-171); in another base #n × 3 is refused or a comparison, as in 2.2.1']),
  ['deg', /^cauchydist\(-6/, 'NG-172: arctan(…) is kept with the unit of its line, and turned for another one'], ['gra', /^cauchydist\(-6/, 'the same'],
  ['places', /^1 000e-1!$/, '100!, 9.33E157 with two places'], ['places', /^\(47\s593\.372\s593\)\^\(11:42:35\)$/, '5.93E54 with two places, 5.92611364684401E54'], ['alwaysexact', /^(?:integrate\(factorial\(x\)\+x,x,1,2\)|rem\(10\^30 pi, pi\))$/, 'no exact value is found: refused, and said'], ['alwaysexact', /^2\^\(3±1\)$/, '24±16.6, the same value: (3 (8))±16.5'], ['alwaysexact', /^(?:1[.,]234[.,]56 €|\$5 \\\$\$|1\/deg)$/, 'MR × 3 is $15, 3 deg^−1: the money and the unit as typed, the same value'],
  ['approx', /^log₂\(log₃\s+log₂\s+log₃ 9\)$/, 'log₂ 0 is −∞; 2.2.0: +∞. Refused, and said, with approximate answers'],
  ...['base2', 'base8', 'base16'].flatMap((b) => [[b, /^3\+4i to polar$/, 'the same numbers, in that base; no answer in 2.2.0'], [b, /^(?:stdev|var)\(1,2,3\)$/, 'typed where the comma is the decimal sign: 1,2,3 is no number there; 2.2.0: 0 / 0. Refused, and said'], [b, /^log₂\(x\) = 3$/, 'x is 8']])];
// true: the one value is the other in another unit (1500 A² and 15 abA², ¥2353.2255 and $15), by the engine; else what the one through the other is
async function through(V, a, b) {
  const P = V.P.dot, m = (t) => P.normalizeJa(String(t).split('  {')[0]), e = P.engineForm(P.normalizeExpr('(' + m(a) + ') / (' + m(b) + ')')), q = e.error ? null : await V.ask(P, e.expr, P.optsFor(e.expr)), t = q && q.ok ? String(q.result) : '';
  return (Math.abs(parseFloat(t) - 1) < (/[$¥€£]/.test(a + b) ? 1e-7 : 1e-12) /* (money is shown with four decimals) */ && !/\p{L}/u.test(t)) || t;
}
async function withSettings(T, sets, kept) {
  const rows = [], count = {}, L = sets.flatMap((set) => T.filter((q) => (set === 'comma' ? !q.comma && !q.t.includes('{,}') : true)).map((q) => ({ q, set }))), t0 = Date.now(); // now-ok: the time it took
  const usual = new Map();
  let k = 0;
  await Promise.all(Array.from({ length: JOBS }, async () => {
    const O = await new Version(path.resolve(argv[0]), true).start(), W = await new Version(ROOT).start(); O.asSet = W.asSet = true;
    // (the settings are those of the page, or nothing is compared: for an hour of 12-24 the page never got them, and everything was right)
    const ACTS = { deg: ['sin(30)', /0\.5$/], gra: ['sin(100)', /1$/], base2: ['5', /101$/], base8: ['8', /10$/], base16: ['255 + 1', /100$/], decimal: ['3/2', /^= 1\.5$/], fraction: ['5/2', /^= 5\/2$/], sci: ['12345.5', /E4$/], eng: ['12345.5', /E3$/], digits: ['1/3', /0\.33333$/], digits40: ['sqrt(2)', /\d{38}$/], places: ['1/3', /0\.33$/], alwaysexact: ['sqrt(2)', /√\(2\)$/] };
    for (const set of sets) if (ACTS[set]) for (const V of [O, W]) { const r = await V.type({ t: ACTS[set][0], set }); if (!ACTS[set][1].test(r.text || '')) throw new Error('the setting ' + set + ' does nothing: ' + JSON.stringify(r.text || r.no)); }
    while (k < L.length) {
      const { q, set } = L[k++], key = (q.comma ? ',' : '.') + (q.first ? q.first + ' ⏎ ' : '') + q.t;
      let o0 = kept.get(key); if (!o0) { o0 = await O.type(q); kept.set(key, o0); }
      let n0 = usual.get(key); if (!n0) { n0 = await W.type(q); usual.set(key, n0); }
      const r = await one(O, W, q, set, o0, n0), c = r.bad.join(', ') || 'right'; count[set] = count[set] || {}; count[set][c] = (count[set][c] || 0) + 1;
      if (r.bad.length) rows.push(r);
    }
    O.E.p.kill(); W.E.p.kill();
  }));
  // (what differs is asked once more, each of the two with an engine of its own that nothing was asked of before, as without a setting: an earlier text left √2 in the engine of
  // 2.2.0 as 1767766952966368811/1250000000000000000, on arm64 only, and its -√2.5 was −0.707: the full test of b19 to b22)
  const O = await new Version(path.resolve(argv[0]), true).start(), W = await new Version(ROOT).start(), still = []; O.asSet = W.asSet = true; LIMIT = AGAIN;
  for (const r of rows) {
    for (const v of [O, W]) { v.E.p.kill('SIGKILL'); await v.start(); }
    let x = await one(O, W, r.q, r.set, await O.type(r.q), await W.type(r.q));
    // (a third time where only #n × 3 or the memory × 3 differ: -e^(7*10^8) takes seconds, and on a busy runner one of the two had no time left for it, 12-27; what is wrong is wrong each time)
    if (x.bad.join() === '2.2.0' && /^(?:next|memory)$/.test(x.d)) { for (const v of [O, W]) { v.E.p.kill('SIGKILL'); await v.start(); } x = await one(O, W, r.q, r.set, await O.type(r.q), await W.type(r.q)); }
    if (x.bad.length) still.push(x); else { count[r.set][r.bad.join(', ')]--; count[r.set]['right, asked again'] = (count[r.set]['right, asked again'] || 0) + 1; }
  }
  // (another unit is chosen in base 2 to 16, 5 qt in mm³ and not in L: the value kept there is the one kept without the setting, both worked out apart by worked.py)
  { const l = still.filter((r) => (r.bad.join() === 'kept' || (r.bad.join() === '2.2.0,kept' && !r.o.no)) && !r.n.no && !r.n0.no), W1 = require('./against-right.cjs').worked, all = (a) => (l.length ? W1(l.map((r) => ({ now: String(r.n.input), old: String((r.bad.length > 1 ? a(r) : r.n0).input) }))) : []), s1 = all((r) => r.n0), s2 = all((r) => r.o), s = s1.map((x, i) => (x === 'same' ? s2[i] : x)); /* (5500 J, 5.5 kJ in 2.2.0 and without the setting) */ l.forEach((r, i) => { if (s[i] === 'same') { still.splice(still.indexOf(r), 1); count[r.set][r.bad.join(', ')]--; count[r.set]['right, in another unit'] = (count[r.set]['right, in another unit'] || 0) + 1; } else r.not = s[i]; }); }
  O.E.p.kill(); W.E.p.kill(); rows.splice(0, rows.length, ...still);
  // one text with one setting, beside the answers of the two versions without it: what is not as it must be
  async function one(O, W, q, set, o0, n0) {
      const at = Object.assign({}, q, { set });
      if (set === 'comma') { at.comma = true; at.t = W.P.comma.toDisplay(q.t); if (q.first) at.first = W.P.comma.toDisplay(q.first); }
      const o = await O.type(at), n = await W.type(at), d0 = differ(o0, n0), d = differ(o, n), bad = [];
      if (/^(?:value|next|memory|refused|sign)$/.test(d) && !(d0 && (d0 === d || d0 !== 'gained'))) bad.push('2.2.0');
      // (what #n takes is the same whatever the settings are; an angle is another one)
      const same = (a, b) => a === undefined || b === undefined || sameValue(a, b);
      if (!(/^(?:deg|gra)$/.test(set) && ANGLE.test(q.t)) && !/TIME/.test((n.no || '') + (n0.no || ''))) {
        if (!!n.no !== !!n0.no) { if (!(!!o.no !== !!o0.no && d !== 'refused')) bad.push('no answer'); }
        else if (!n.no && !same(n.input, n0.input) && !(set.startsWith('base') && BY_VOLUME.test(q.t)) && !(set === 'comma' && /[;，［]|\[[^\]]*\d \d/.test(q.t)) /* ("，" is the decimal comma there, and ";" what "," is; ［1,2］ in full width is written ［1;2］ there, a column, as in 2.2.0) */ && !(/^(?:digits|digits40|places|approx|alwaysexact)$/.test(set))) bad.push('kept');
      }
      // (no answer in 2.2.0 without the setting, and here the same with it and without it)
      if (bad.join() === '2.2.0' && d0 === 'gained' && !/^(?:deg|gra)$/.test(set) && !n.no && !n0.no && n.input !== undefined && same(n.input, n0.input)) bad.pop();
      // (2.2.0 was wrong with the setting and right without it, and this version gives the same with and without: mended)
      if (bad.join() === '2.2.0' && d === 'value' && set !== 'deg' && set !== 'gra' && !n0.no && !o0.no && sameValue(o0.raw, n0.raw) && same(n.input, n0.input)) bad.pop();
      // (0x4.FB4B43 yg beside 0x4.FB4B43F6241 yg: the digits that are sure)
      if (bad.join() === '2.2.0' && SETS[set].base && /^(?:next|memory)$/.test(d)) {
        const k = d === 'next' ? 'next' : 'mem', cut = (t) => /^([^×{]*)(.*)$/.exec(String(t).replace(/±[^×{]*/, '')), [, x, u] = cut(o[k]), [, y, v] = cut(n[k]), X = based(x, SETS[set].base), Y = based(y, SETS[set].base);
        if (u === v && X !== null && Y !== null && Math.abs(X - Y) <= 1e-6 * Math.abs(X)) bad.pop();
      }
      // (the numbers themselves, where they are numbers: as without the setting, whatever 2.2.0 gave)
      if (!n.no && !n0.no && !(/^(?:deg|gra)$/.test(set) && ANGLE.test(q.t))) { const a = agrees(n, n0, set); if (a === 'yes') bad.length = 0; else if (a === 'no' && !bad.length) bad.push('another number'); }
      // (#n × 3 of 2.2.0 had lost digits, 0x3.9A±0x0.27, that its own memory had: as the memory now)
      if (bad.join() === '2.2.0' && d === 'next' && o.mem === n.mem && n.next === n.mem && o.next !== o.mem) bad.length = 0;
      // ([1 200%², 3] is drawn [1 200%²  3] where the comma is the decimal sign, and there 1 and 200% are two of the row: the text is another one, NG-145, 2.3.0)
      if (set === 'comma' && bad.length && /[[({][^\])}]*\d \d{3}(?!\d)[^\])}]*, /.test(q.t)) bad.length = 0;
      // (2.2.0 had no sure digit of #n with "Approximate" on, log(8)/log(2) × 3; here it is as without the setting)
      if (bad.join() === '2.2.0' && /No digit of this answer is sure/.test(o.next || '') && n.next === n0.next) bad.length = 0;
      // (1 u to kg, 5 deg: #n × 3 and the memory × 3 are what they are without the setting, where they are those of 2.2.0)
      const part = d === 'next' ? 'next' : d === 'memory' ? 'mem' : '';
      if (bad.join() === '2.2.0' && part && !d0 && n[part] && n[part] === n0[part]) bad.length = 0;
      // (1.6605E−27 kg × 3 with 5 digits is 4.98 yg, the digits that are sure of it, where 2.2.0 had 4.9815)
      if (bad.join() === '2.2.0' && part && set === 'digits') { const [, x, u] = /^(\S+)(.*)$/.exec(o[part]) || [], [, y, v] = /^(\S+)(.*)$/.exec(n[part]) || []; if (u === v && /^[−-]?\d+\.\d+$/.test(y) && Math.abs(Number(x.replace('−', '-')) - Number(y.replace('−', '-'))) <= 0.5 * 10 ** -(y.split('.')[1].length) + 1e-12) bad.length = 0; }
      if (bad.join() === '2.2.0' && d === 'memory' && !SETS[set].base && await through(W, o.mem, n.mem) === true) bad.length = 0;
      if (bad.length && SET_OK.some(([k, re]) => k === set && re.test(q.t))) bad.length = 0;
      return { set, bad, d, d0, t: at.t, from: q.from, o0, n0, o, n, q };
  }
  const say = (r) => (r.no ? 'no: ' + r.no : r.text + '  kept ' + r.input).slice(0, 110);
  if (OUT) fs.writeFileSync(OUT, rows.map((r) => JSON.stringify(r)).join('\n') + '\n');
  for (const r of rows.slice(0, Number(opt('show', 60)))) console.log('SETTING ' + r.set + ' [' + r.bad.join(', ') + '; ' + r.d + '] ' + r.t + (r.not ? '   ' + r.not : '') + '   2.2.0: ' + say(r.o) + '   now: ' + say(r.n) + '   usual: ' + say(r.n0) + (/^(?:next|memory)$/.test(r.d) ? '   ×3: ' + [r.o, r.n].map((v) => String(v[r.d === 'next' ? 'next' : 'mem']).slice(0, 80)).join(' | ') : ''));
  console.log(JSON.stringify({ texts: L.length, count, failures: rows.length, seconds: Math.round((Date.now() - t0) / 1000) })); // now-ok: the time it took
  process.exit(rows.length ? 1 : 0);
}

// ---------------------------------------------------------------- what 2.2.0 kept, opened by this version (--saved)
// a line of its history: #n × 3 is what it was; a function and a value that it defined, in the file of its engine: the same value in this one
// (what 2.2.0 worked out wrong from what it kept, and is right now, or is said to have no value; each looked at and worked out, 12-24)
// (2.3.2: a distance by a volume is shown as a fuel economy, 20 km/L; 20 mm⁻² is the same value: 100,000 m ÷ 0.005 m³ = 2 × 10⁷ m⁻². In hexadecimal the form of before stays)
const BY_VOLUME = /^100 km \/ 5 L$/;
const SAVED_OK = [
  [/^5quarts$/, 'D-184: 2.2.0 kept the letters of a word that it did not know as units, 5 q·u·a·r·t·s; the same value: 8.6135797E−71 s·g² × (0.000946352946 m³)^(2/3) is 8.3026953E−73 s·g²·m², 8.3026953E−77 ha·s·g² (by hand). Typed today it is 5 quarts'],
  [/^\((?:npsi|mmin)\^2\)\*\(3\)$/, 'the same value: 3 npsi² is 3E−18 psi², 3 mmin² is 0.000003 min² (worked.py)'],
  [BY_VOLUME, 'the same value in km/L'],
  [/^(?:100 km\/h in m\/s|60 km\/h in \(m\/s\)|m c²|G M m \/ r²|\(5 (?:km\/h|m\/s)\)²|a b c|c²)$/, 'D-189: the same value in m²/s², which is no absorbed dose: 2.2.0 wrote 25 m²/s² as 25 Gy (worked out by hand, 12-27)'],
  [/^(?:aax|5 pouces en cm|2sen\(3\))$/, 'D-184: 2.2.0 kept the letters of a word that it did not know as units, a·a·x and e·n; said now'],
  [/^(?:one|two|six|nine|ten|zero|one plus pi\/2|ten \+ 1|時給1200円で8時間|1時間1200円|1時間1000円 × 8時間|2 years 6 m|3 h ten min)$/, 'VO-1, PH-1: 2.2.0 kept the letters of the words as units, t·e·n and ¥·間; typed today they are read'],
  [/^LaTeX and$|^5 (?:hectares|litres) en (?:a|l)$|^2 h en min$/, 'D-184: 2.2.0 kept the letters of and, en as units, 3 na·d and e·n·a'],
  [/ a (?:year|day|second)(?: |$)/, 'WR-5: the "a" was the are in 2.2.0, 5% × are × year'], [/^5'6''$/, "2.2.0 kept 5 × an unknown called 6: refused, and said"],
  [/^x \+ y where x = 1\/8 to % and y = 1$/, '2.2.0 kept a fraction over the equation y = 1, and warned of a division by zero: refused, and said (typed today it is 1.125)'],
  [/^5 pouces?[23]$|^700 MB\/\(20 Mbps\)$|^(?:KBa|3 kBTU|btu|2 EL|EL|2 Kft|100 mbps|5 kmile|2 KiN)$/, 'the same value in the unit as it was typed, each worked out by hand (12-29): 5 pouces² of 27.07 mm are 5.679 in²; 35 MB/(μs·b) = 35 MB/(ps·Mb); 3 PB·U = 1.0668 × 10¹⁵ bit·m = 1011131303.95 kBtu·bit/N; 1.6605 b·ng² = 1.6605 × 10⁻⁴⁶ g²·m²; 2 × 10¹⁸ L / 15 mL = 1.3333 × 10²⁰ tbsp; 2048 N = 2 KiN'],
  [/^\[1 and 0\]$/, 'D-184: 2.2.0 kept the letters of and as units, 3 na·d; such a line is said, not used'],
  [/^(?:\(7\)and 5|total\(\[1 and 0\]\))$/, 'D-184: the same: 105 na·d and 3 na·d were no answers'],
  [/^\(1,458円\), the margin$/, 'D-184: a sentence; 2.2.0 kept the letters of margin as units'],
  [/^\(x\+1\)[²^2]+ to expand$/, 'D-184: 2.2.0 kept 1^(a·d) of the letters of expand'],
  [/^(?:2?sen(?:² ?|\s)?x|[sS]en(?:²)? 30°?|Rad|5 m en cm|multiply 3 and 4|a\.sh)$/, 'D-184: 2.2.0 kept the letters of a word that it did not know as units'],
  [/^\d+ (?:h|min|hours) (?:a (?:day|week|year)|at \$)/, 'the "a" was the are in 2.2.0: 105 ka·h² is no amount of time; #n of it is refused, and said'], [/^5'3''./, "2.2.0 kept 5 × an unknown called 3: refused, and said"], [/^Raiz \(9\) \+ 1$|^\\ln[ {]/, '2.2.0 kept the letters of the name as units (9iz Ra, l n): refused, and said'],
  [/^20 °C in F$/, 'kept as 20 °C × 1 in × 1 F: 20 K × 0.0254 m × F is 0.508; 2.2.0 added 273.15 to a part of it (typed today it is 68 °F)'],
  [/^5'3''$/, '2.2.0 had no value for it, the text 5\'3\', and 15\'3\' as three times it; 5 ft 3 in now (VO-2c)'],
  [/^25 celsius to f$/, 'D-184: 2.2.0 kept 2.5 × 10¹⁶ f°C, a femto-degree; f°C is refused when it is typed'],
  [/^2 kasin\(x\)$/, 'D-184: 2.2.0 kept kilo-ares × sin(x); it is 2000 asin(x)'],
  [/^(?:3517 W to BTU\/h|1 L to pints)$/, 'D-184: 2.2.0 did not know the unit, and kept the letters that it had taken it apart into'],
  [/^rate\(10, -100, 1000\)$/, 'the same value, 0: 2.2.0 wrote it 0.00000000000000'],
  [/^(?=.*°[CF])(?=.*(?<!\p{L})K(?!\p{L}))/u, 'NG-379, NG-173: per °C beside a K is per kelvin'],
  [/m°[CF]/, 'NG-175: m°C is a thousandth of a °C, and metre × °C after a "/": 2.2.0 worked out a temperature from the absolute zero (0.004 W/(m°C·m), 5 kg to W/m°C, 5 W to h m°F)'],
  [/^sqrt\(y\)<z$/, 'a square root is under z only for z over 0: 2.2.0 left that out'], [/^2<=e\^\(5-x\)<6$/, 'NG-457: 3.2082… < x ≤ 4.3068…; 2.2.0: x ≥ 4.3068…'], [/^(?:33 m\/°C\*11 °F|5 W\/\(°C·m²\))$/, 'NG-379: per °C is per kelvin'],
  [/^\[\[\(?(?:max|total)\(\[(?:1:3|colon\(|genvector\()/, 'a function of a list in a matrix is one number: 8, 3 and 5.1 (3 × 1.7)'],
  [/addMonths|addYears|\+ 1 month|ymd|coupnum/, 'engine patch: dates'], [/bmi/, 'engine patch: bmi has no unit'], [/dist\(|dist /, 'engine patch: the distributions'], [/∫|\bint_|integral|derivative|diff\(|[Σ∑∏Π]|sum\(|product\(/, 'NG-725'], [/^betainc\(/, 'all of its digits: 2.2.0 kept 0.79 of 0.78980…'], [/perimeter|trapezoid/, 'D-137: a percent alone is a number'],
  [/igamma|fresnel|rem\(pi, pi\)|\]\^T|2\\y/, 'worked out now, left as it was in 2.2.0'],
  [/ipmt|ppmt|sln\(|syd|binomdist/, 'engine patch: finance and the distributions'], [/fresnelc?\(|\)!|\d!|factorial/, 'worked out now, left as it was in 2.2.0'], [/aC/, 'NG-113: attocoulombs'],
  [/integra|d\/dx|lim/i, 'a function whose argument is the variable of an integral, a derivative or a limit: 1.7 was put in its place too'], [/^abs\(abs|\|.*\|/, 'NG-4: absolute values'],
  [/^(?:'x' \+ 'y'|a "x" ≠|log10\(2\.5\(5\)\))$/, "the same letters without their quotes; 2.2.0: 0 for log10(12.5)"], [/±/, 'a ± that was typed is kept in the next line'], [/\\frac|^g3030$/, 'no value in either'],
  [/^\d'\d'\d?$|^\\ln 2$/, "2.2.0 read 5'2' as 5 × an unknown called 2, \\ln 2 as l × n × 2 (6'l'n); such a line is refused now, and said"], [/^diff x²$/, 'the derivative 2x, 3.4 at 1.7; 2.2.0: 0'],
  [/^(?:\$0\.00000006375|\$1e30 × 2|R\$ 5 e 50)$/, 'D-226: the money that was typed; 2.2.0 showed one digit or two of the yen, ¥0.000010 and ¥3E32']];
async function saved(T, sets) {
  const rows = [], count = {}, t0 = Date.now(), L = (sets.length ? sets : ['']).flatMap((set) => T.filter((q) => !q.comma && !q.first).map((q) => ({ t: q.t, from: q.from, set }))); // now-ok: the time it took
  const add = (k) => { count[k] = (count[k] || 0) + 1; }, name = (i) => 'fq' + String.fromCharCode(97 + (i / 26 | 0), 97 + (i % 26));
  let k = 0;
  await Promise.all(Array.from({ length: JOBS }, async () => {
    const O = await new Version(path.resolve(argv[0]), true).start(), W = await new Version(ROOT).start(); O.keepRow = true;
    while (k < L.length) {
      const part = L.slice(k, k += 60);
      for (const q of part) {
        const o = await O.type(q); if (o.no || !o.row || !o.next || /^no: /.test(o.next)) { add('no answer'); continue; }
        const P = W.page(q); P.histStore.set([o.row]);
        let got; try { const y = W.read(P, '#' + o.row.n + ' × 3', o.row.n + 1); if (y.no) got = 'no: ' + y.no; else { const op = P.optsFor(y.expr), r0 = await W.ask(P, y.expr, op), r = y.refs && y.refs.length && r0 && r0.ok && !r0.timeout ? P.settleUnc(r0, y.expr, '#' + o.row.n + ' × 3', y.refs, Number(op.precision)) : r0; got = r && r.ok && !r.timeout ? String(r.result) : 'NONE'; } } catch (e) { got = 'THROWS ' + e.message; }
        P.histStore.set([]);
        // (settled: 3.39 of 2.2.0 may be 3.3900000 here, and 15 digits with a ± more)
        if (sameValue(o.next.replace(/ {2}\{.*$/, ''), got)) add('line'); else if (o.next === 'NONE') add('line, no answer in 2.2.0'); else if (/^no: /.test(got) && /^\d+\(.*[=≈≠<>≤≥].*\)$/.test(o.next)) add('line: 3 times a statement, 3(x ≈ 1.8), is no value; said'); else if (SAVED_OK.some(([re]) => re.test(q.t))) add('line, looked at'); else { add('LINE'); rows.push({ kind: 'line', set: q.set, t: q.t, old: o.next, now: got, row: o.row }); }
      }
      // the definitions: a function of x, or a value
      const D = part.filter((q) => !/:=|=|"|save|store|register|delete|load|import|plot|\bset|where|\bto\b/i.test(q.t)).map((q, i) => ({ q, n: name(i), f: /(?<!\p{L})x(?!\p{L})/u.test(q.t) }));
      O.E.p.kill('SIGKILL'); await O.start(); const got = [];
      // (as "My variables" keeps them, page/app/0380)
      const arg = (d) => (d.f ? '(1.7)' : '') + ' × 1', P0 = O.P.dot;
      for (const d of D) { let e; try { e = P0.formatProblem(d.q.t) ? '' : P0.normalizeExpr(d.q.t); } catch (x) { e = ''; } if (e) { const r = await P0.send(d.f ? 'define_func' : 'define_var', d.f ? { name: d.n, expr: e, timeout: 3000 } : { name: d.n, value: e, timeout: 3000 }); d.ok = r && r.ok; } }
      await P0.refreshDefined();
      for (const d of D) if (d.ok) { const u = await O.type({ t: d.n + arg(d), stay: true }); if (!u.no) got.push(Object.assign(d, { u })); }
      const N = new Version(ROOT); N.from = path.join(O.E.home, 'q'); await N.start(); await N.P.dot.refreshDefined();
      // (what its engine lost itself, started again after a value that took too long: it is not in its file, and no user of it had it any more. (47 593.372 593)^(11:42:35) was named here for that, 2.3.1)
      const dir = path.join(O.E.home, 'q'), file = fs.existsSync(dir) ? fs.readdirSync(dir, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).map((e) => fs.readFileSync(path.join(e.parentPath, e.name), 'utf8')).join('\n') : '';
      for (const d of got) {
        if (!file.includes(d.n)) { add('definition, not in the file of 2.2.0'); continue; }
        const w = await N.type({ t: d.n + arg(d), stay: true });
        if (!w.no && sameValue(d.u.raw, w.raw)) add('definition'); else if (SAVED_OK.some(([re]) => re.test(d.q.t))) add('definition, looked at'); else { add('DEFINITION'); rows.push({ kind: (d.f ? 'function ' : 'value ') + d.n, set: d.q.set, t: d.q.t, old: d.u.text, now: w.no ? 'no: ' + w.no : w.text }); }
      }
      N.E.p.kill(); O.E.p.kill('SIGKILL'); await O.start();
    }
    O.E.p.kill(); W.E.p.kill();
  }));
  // (the same value in another unit, or another currency by the rates of the engine: 3810 $·mm² and 0.5977 ¥·m²)
  const bare = (t) => String(t).replace(/ {2}\{.*$/, '').replace(/^[=≈] /, ''), same = require('./against-right.cjs').worked(rows.map((r) => ({ now: bare(r.now), old: bare(r.old) })));
  for (const [i, r] of rows.slice().entries()) if (same[i] === 'same') { rows.splice(rows.indexOf(r), 1); count[r.kind === 'line' ? 'LINE' : 'DEFINITION']--; add((r.kind === 'line' ? 'line' : 'definition') + ', the same value in another unit'); }
  if (OUT) fs.writeFileSync(OUT, rows.map((r) => JSON.stringify(r)).join('\n') + '\n');
  for (const r of rows.slice(0, Number(opt('show', 60)))) console.log('SAVED ' + r.kind + (r.set ? ' [' + r.set + ']' : '') + ' ' + r.t + '   2.2.0: ' + String(r.old).slice(0, 90) + '   now: ' + String(r.now).slice(0, 90));
  console.log(JSON.stringify({ texts: L.length, count, failures: rows.length, seconds: Math.round((Date.now() - t0) / 1000) })); // now-ok: the time it took
  process.exit(rows.length ? 1 : 0);
}

module.exports = { Version, differ, sameValue, words, corpus, made, plain };
if (require.main === module) (async () => {
  const which = opt('texts', 'corpus,made').split(','), L = [];
  if (which.includes('defs') || which.includes('joined')) { // (alone: names given by the user and used, against-defs.cjs)
    const [part, of] = opt('part', '1/1').split('/').map(Number), only = opt('only', ''), R = await require('./against-defs.cjs').defs({ make: (old) => new Version(old ? path.resolve(argv[0]) : ROOT, old).start(), differ, part, of, jobs: JOBS, only: only && new RegExp(only, 'u'), texts: opt('steps', '') ? JSON.parse(fs.readFileSync(opt('steps', ''), 'utf8')).map((l) => ({ steps: l })) : which.includes('joined') ? require('./joined-names.cjs').made(SEED, N) : null, seconds: Number(opt('seconds', 0)) });
    if (OUT) fs.writeFileSync(OUT, R.rows.map((x) => JSON.stringify(x)).join('\n') + '\n');
    const none = R.rows.filter((x) => !x.why && !['word', 'word gone', 'word new', 'form', 'sign'].includes(x.d)), say = (o) => (o.no ? 'no: ' + o.no : o.text) + ((o.said || []).length ? ' {' + o.said.join(' / ') + '}' : '');
    for (const x of none.slice(0, Number(opt('show', 40)))) console.log('NO REASON  [' + x.d + '] ' + x.t + (x.right === undefined ? '' : '   right ' + x.right) + '   2.2.0: ' + say(x.old).slice(0, 90) + '   now: ' + say(x.now).slice(0, 90) + (x.d === 'names' ? '   names ' + x.old.names + ' → ' + x.now.names : ''));
    console.log(JSON.stringify({ steps: R.asked, of: R.all, count: R.count, none: none.length }));
    process.exit(none.length || R.asked < R.all ? 1 : 0);
  }
  if (which.includes('corpus')) L.push(...corpus());
  if (which.includes('cells')) for (const q of CELL.texts()) L.push({ t: q.t, br: q.br, from: 'cells' });
  // (every name of a unit with 2 or 3 right after it, its power: 5 seconds2 was 5 of the function second(), 2 m² of 2 meters2 is right, NG-567)
  if (which.includes('units')) {
    const names = new Set([].concat(Array.from(UNS.LONG), Array.from(UNS.LONG, (n) => n + 's'), Array.from(UNS.SHORT), Array.from(UNS.COMPOSITE)).filter((n) => /^\p{L}{2,}$/u.test(n) && VRS.isUnit(n)));
    for (const n of names) for (const p of [2, 3]) L.push({ t: '5 ' + n + p, from: 'units' });
  }
  if (which.includes('table')) {
    for (const t of Object.keys(require('./against-right.json'))) L.push({ t: t.slice(1), from: 'table', comma: t[0] === ',' });
    for (const l of fs.readFileSync(path.join(__dirname, 'people-doors.txt'), 'utf8').split('\n')) if (l.trim() && !l.startsWith('# ')) L.push({ t: l.replace(/^,\t/, '').trim(), comma: l.startsWith(',\t'), from: 'doors' });
    for (const t of fs.readFileSync(path.join(__dirname, 'people.txt'), 'utf8').split('\n')) if (t.trim() && !/^#/.test(t)) L.push({ t: t.trim(), from: 'people' });
  }
  if (opt('also', '')) for (const t of fs.readFileSync(opt('also', ''), 'utf8').split('\n')) if (t.trim() && !words(t.trim())) { const [a, b] = t.replace(/^,\t/, '').trim().split(' ⏎ '); L.push(b ? { t: b, first: a, from: 'after' } : Object.assign({ t: a, from: 'also' }, t.startsWith(',\t') ? { comma: true } : {})); } // (",", a tab: with the decimal comma)
  // (with a decimal comma too, where there is one)
  for (const q of L.slice()) if (q.from !== 'table' && q.from !== 'cells' && /\d,\d|;/.test(q.t)) L.push({ t: q.t, from: q.from, comma: true });
  if (which.includes('made')) L.push(...made());
  const CHANCE = /rand|now|today|yesterday|tomorrow|time|stamp|uptime|weekday|yearday|daysInMonth|lunar|bootstrap|^ans|#/i; // (another answer each time; #n and ans: made here)
  const [PART, OF] = opt('part', '1/1').split('/').map(Number), T = L.filter((q) => (q.first ? !CHANCE.test(q.first) : !CHANCE.test(q.t))).filter((q) => inPart((q.comma ? ',' : '.') + (q.first ? q.first + ' ⏎ ' : '') + q.t, PART, OF)), kept = new Map();
  if (opt('list', '')) { fs.writeFileSync(opt('list', ''), Array.from(new Set(T.map((q) => (q.comma ? ',\t' : '') + (q.first ? q.first + ' ⏎ ' : '') + q.t))).join('\n') + '\n'); return; } // (the texts alone: what a test added since a version is asked by --also)
  if (CACHE && fs.existsSync(CACHE)) for (const l of fs.readFileSync(CACHE, 'utf8').split('\n')) { if (!l) continue; try { const [k, v] = JSON.parse(l); kept.set(k, v); } catch (e) { /* (a line cut) */ } }
  if (argv.includes('--saved')) { await saved(T, opt('set', '') ? opt('set', '').split(',').filter((x) => x !== 'comma') : []); return; }
  if (opt('set', '')) { await withSettings(T, opt('set', '').split(','), kept); return; }
  const why = require('./against-why.cjs'), rows = [], count = {}, t0 = Date.now(); // now-ok: the time it took
  let k = 0;
  const cache = CACHE ? fs.createWriteStream(CACHE, { flags: 'a' }) : null;
  await Promise.all(Array.from({ length: JOBS }, async () => {
    const O = await new Version(path.resolve(argv[0]), true).start(), W = await new Version(ROOT).start();
    while (k < T.length) {
      const q = T[k++], key = (q.comma ? ',' : '.') + (q.first ? q.first + ' ⏎ ' : '') + q.t;
      let old = kept.get(key);
      if (!old) { old = await O.type(q); if (cache) cache.write(JSON.stringify([key, old]) + '\n'); }
      const now = await W.type(q), d = differ(old, now);
      if (!d) { count.same = (count.same || 0) + 1; continue; }
      const r = Object.assign({ d, old, now }, q);
      // (what makes the difference: the new engine asked for what the old page sent gives the new answer, or the reading)
      if (d !== 'gained' && d !== 'refused' && old.expr && old.expr !== now.expr) { const P = q.comma ? W.P.comma : W.P.dot, x = await W.ask(P, old.expr, P.optsFor(old.expr)); r.by = x && x.ok && x.result && sameValue(x.result, now.raw) ? 'engine' : 'reading'; } else r.by = old.expr === now.expr ? 'engine' : 'reading';
      r.why = why(r);
      if (q.br && /^(?:value|next|memory|sign|gained)$/.test(d)) { const b = await W.type(Object.assign({}, q, { t: q.br })), x = differ(now, b); if (!/^(?:value|gained|refused)$/.test(x) && !b.no) r.cell = 'as with each cell in brackets'; else r.cell = CELL.looked(q.t); }
      rows.push(r);
      count[d] = (count[d] || 0) + 1;
      if (argv.includes('--slow') && k % 5000 === 0) console.error(k + '/' + T.length + ' ' + JSON.stringify(count));
    }
    O.E.p.kill(); W.E.p.kill();
  }));
  if (OUT) fs.writeFileSync(OUT, rows.map((r) => JSON.stringify(r)).join('\n') + '\n'); // (as they are, before they are proved)
  // (a value that 2.2.0 gave without a word and that is another now: right by a value of its own, not by a reason)
  const J = await new Version(ROOT).start(), K = await new Version(path.resolve(argv[0]), true).start(), judge = require('./against-right.cjs'), judged = (l) => judge(l, (P, e, o) => J.ask(P, e, o), J.P, (q) => K.type(q), (q) => J.type(q));
  let proved = await judged(rows);
  const gained = require('./against-gained.cjs'), DECIDED = new Map(require('./decided.cjs').ROWS.filter(([, w]) => typeof w === 'number'));
  for (const r of rows) { if (DECIDED.has(r.t)) r.want = DECIDED.get(r.t); if (r.cell) r.right = r.cell; }
  // (a number put in for x: the answer as it is kept, read by the engine; inSet: with the unit of angle that its tree is written for)
  const at17 = async (r, inSet) => { const set = /^made:(deg|gra)$/.exec(r.from); if (set && inSet) { const a = await J.type({ t: r.t, comma: r.comma, set: set[1] }); if (a.no) return null; if (!/\bx\b/.test(a.raw) || !a.input) return a.raw; return put(a.input, set[1]); /* (arctan(tanh(x)) in gradians: 1.7 put in, and in gradians) */ } return r.now.input ? put(r.now.input, 'rad') : null; };
  const put = async (input, angle) => { const e = J.P.dot.engineForm('(' + input + ') where x = 1.7'); if (!e || e.error) return null; const a = await J.ask(J.P.dot, e.expr, J.P.dot.engineOpts.value({ approx: 'approx', precision: 20, grouping: false, fraction: 'decimal', angle })); return a && a.ok ? String(a.result) : null; };
  Object.assign(proved, await gained(rows, (q) => K.type(q), sameValue, at17, (r) => judge.calcOf(r)));
  for (const r of rows) delete r.tree;
  for (const r of rows) if (r.cell !== undefined) r.why = r.cell || (r.d === 'gained' ? r.why : ''); // (a cell has its own proof)
  // (2.3.2: another value, and right; but its next line, #n × 3, is refused, where that of 2.2.0 had an answer: 1 kcal_th/d for kcal/day was an answer that the page itself could not read)
  for (const r of rows) if (r.why && /^(?:value|sign|form|word)/.test(r.d) && /^no: /.test(r.now.next || '') && r.old.next && !/^(?:no: |NONE)/.test(r.old.next) && !/[=<>≠≤≥]/.test(r.now.text.replace(/^[=≈] /, '').replace(/ [=≈] /g, ' ')) && !/ (?:and|or) /.test(r.now.text) /* (x = 4 and y = 3: the solution of several equations is no number) */ && !/E[+−-]?\d{5,}/.test(r.now.text) /* (1E100000 km/L, and 1E100000 m in 2.2.0, 2.3.0 and today: beyond what #n takes) */) { r.why = ''; r.not = 'the next line, #n × 3: ' + r.now.next; r.unproved = false; }
  // (units: the memory keeps the unit typed, 15 abA², and 2.2.0 had it in another, 1500 A²: the same when the one through the other is 1)
  for (const r of rows) if (r.from === 'units' && r.d === 'memory' && !r.why) {
    const q = await through(J, r.old.mem, r.now.mem); if (q === true) r.why = 'the memory in the unit typed'; else r.told = q;
  }
  // (what has no reason is asked once more, each of the two with an engine of its own that nothing was asked of before: what an earlier text left in the engine
  // of 2.2.0 changed its answer to 3+√2i, on GitHub only, and an engine that had just ended itself gives none)
  const again = rows.filter((r) => !r.why && !(r.d === 'gained' && r.unproved));
  LIMIT = AGAIN;
  for (const r of again) {
    for (const v of [K, J]) { v.E.p.kill('SIGKILL'); await v.start(); }
    const old = await K.type(r), now = await J.type(r), d = differ(old, now);
    if (r.cell !== undefined || d === r.d && old.raw === r.old.raw && now.raw === r.now.raw && old.no === r.old.no && now.no === r.now.no) continue;
    count[r.d]--; if (d) count[d] = (count[d] || 0) + 1; else count.same = (count.same || 0) + 1;
    Object.assign(r, { d, old, now, again: true, right: undefined, not: undefined, unproved: undefined }); r.why = d ? why(r) : 'the same, asked again';
  }
  LIMIT = 1500;
  const other = again.filter((r) => r.again && r.d);
  if (other.length) { const more = await judged(other); for (const [k, n] of Object.entries(more)) proved[k] = (proved[k] || 0) + n; }
  J.E.p.kill(); K.E.p.kill();
  if (cache) await new Promise((yes) => cache.end(yes));
  rows.sort((a, b) => (a.from < b.from ? -1 : a.from > b.from ? 1 : a.t < b.t ? -1 : 1));
  if (OUT) fs.writeFileSync(OUT, rows.map((r) => JSON.stringify(r)).join('\n') + '\n');
  const by = {}; for (const r of rows) { const w = r.why || 'NONE'; by[w] = by[w] || {}; by[w][r.d] = (by[w][r.d] || 0) + 1; }
  for (const [w, c] of Object.entries(by).sort()) console.log(w.padEnd(40) + JSON.stringify(c));
  // (corpus and made: what was found before and is not worked out yet, by its text, against-open.json; anything new is a failure. Until 12-24 --report let all of them pass)
  const LATER = new Set(argv.includes('--report') && !argv.includes('--all-open') ? require('./against-open.json') : []), later = (r) => LATER.has(r.d + ' ' + (r.comma ? ',' : '.') + (r.first ? r.first + ' ⏎ ' : '') + r.t);
  const known = rows.filter((r) => !r.why && later(r)).length, none = rows.filter((r) => !r.why && !(r.d === 'gained' && r.unproved) && !later(r)), open = rows.filter((r) => r.d === 'gained' && r.unproved && !r.why);
  for (const r of open.slice(0, Number(opt('open', 0)))) console.log('NOT WORKED OUT  ' + r.t + (r.comma ? '  (decimal comma)' : '') + '   now: ' + r.now.text.slice(0, 80)); // (an answer where 2.2.0 had none, and no value of its own to compare with: --open N lists them)
  for (const r of none.slice(0, Number(opt('show', 40)))) console.log('NO REASON  [' + r.d + ', ' + r.by + '] ' + (r.first ? r.first + ' ⏎ ' : '') + r.t + (r.comma ? '  (decimal comma)' : '') + (r.not ? '   ' + r.not : '') + '   2.2.0: ' + (r.old.no ? 'no: ' + r.old.no : r.old.text).slice(0, 80) + '   now: ' + (r.now.no ? 'no: ' + r.now.no : r.now.text).slice(0, 80));
  console.log('the values that are another one, and what shows that they are right: ' + JSON.stringify(proved));
  console.log(JSON.stringify({ texts: T.length, count, askedAgain: again.length, none: none.length, notWorkedOut: open.length, knownOpen: known, seconds: Math.round((Date.now() - t0) / 1000) })); // now-ok: the time it took
  process.exit(none.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
