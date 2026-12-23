// The version of today beside one that is out, 2.2.0 (2.2.1, the reviewer 12-23 12:24): the same texts typed in both, each with its own page and its own
// engine, and every text whose line in the history is another one: another value, = for ≈, another word, an answer that is gone, or another value in the
// next line (#n × 3) and in the memory (M+, MR × 3). Most of the serious faults of 12-23 were right in 2.2.0 (NG-92, NG-96, NG-113).
// Each difference has a reason, against-why.cjs: the fault that was mended or the decision. One that has none is a failure.
//   git archive origin/release/2.2.0 app/assets app/jniLibs/arm64-v8a version.properties | tar -x -C DIR
//   node tests/reading/against-old.cjs DIR [--texts corpus,made,table] [--part 1/8] [--n 1000] [--seed 1] [--jobs 2] [--cache FILE] [--out FILE] [--also FILE]
// --report: what has no reason is listed and is no failure (corpus and made, which grow with every branch: the full test; the table is what must hold at every push)
// --texts: table (those of against-right.json and people.txt), corpus (every string of the tests, the manual, the problems, the dictionary, those by hand), made (n trees of each kind, written as a person does)
// --texts defs (alone): names given by the user and used after it, --only REGEXP some of them, --seconds N stop after it (against-defs.cjs)
// --cache: the answers of the old version, kept there (it does not change; it is slow under qemu). --also: more texts, one a line; "2 m ⏎ #1 × 3": the second after the first, which is #1 and ans.
// tree-oracle.cjs --old DIR asks the old version through all of the doors, with the right value; here it is what is shown.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { engineOf, Engine, valueOf } = require('./engine.cjs');
const { pages } = require('./tree-doors.cjs');
const { maker, write, Undecided } = require('./tree-write.cjs');
const { KINDS } = require('./tree-kinds.cjs');
const { GROUPS } = require('./shadow-texts.cjs');
const ROOT = path.join(__dirname, '../..'), argv = process.argv.slice(2);
const opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : argv[i + 1]; };
const N = Number(opt('n', 1000)), SEED = Number(opt('seed', 1)), JOBS = Number(opt('jobs', 2)), OUT = opt('out', ''), CACHE = opt('cache', '');
if (!argv[0] || argv[0].startsWith('--')) { console.error('the tree of files of the old version: see the head of this file'); process.exit(2); }

// ---------------------------------------------------------------- the texts
// a name of the code or a sentence of a test, no expression (openMarginTool, The quota has been exceeded.): read as units side by side by every version, a value that nobody
// asked for and that nobody can say to be right. A word that is called or defined stays: foo(3), rate := 2
const { functions: FNS, units: UNS, vars: VRS } = pages(ROOT).dot.core;
const KNOWN = new Set([].concat(FNS.OTHER_NAMES, FNS.BARE_NAMES, FNS.INFIX_NAMES, FNS.CALL_NAMES, FNS.TEXT_NAMES, Array.from(UNS.LONG), Array.from(UNS.SHORT), Array.from(UNS.COMPOSITE),
  'simplify factor factorize expand factors fraction decimal hex bin oct dec base roman time utc solve true false infinity plus minus times per percent the with diff integral lim limit sum product montecarlo ans'.split(' ')).map((w) => String(w).toLowerCase()));
function words(t) {
  const l = Array.from(t.matchAll(/(?<![\\\p{L}\p{N}_"'])\p{L}{3,}(?![\p{L}\p{N}_"']|\s*(?:[(⁻⁰¹²³⁴-⁹^]|\*\*|:=))/gu), (m) => m[0]).filter((w) => !KNOWN.has(w.toLowerCase()) && !VRS.isUnit(w) && !VRS.isConstant(w) && !/^[xyzeiπ]+$|^[xyz]?(?:sin|cos|tan|ln|log|sqrt|exp|max|min)[xyz]?$/.test(w));
  return l.length > 1 || l.some((w) => w.length > 4) || /^[A-Z]{2}\d+ |\b(?:then|is|are|the|was|does)\b|\\[sdwb][*+]|\\U\+|\\p\{/.test(t); // (RF3 2e3² is (2e3)²: the name of a test)
}
function corpus() {
  const ts = require('typescript'), out = new Map();
  const add = (t, from) => { t = String(t).trim(); if (words(t)) return; if (t && t.length <= 160 && !/[\n\r]/.test(t) && !out.has(t)) out.set(t, from); };
  const walk = (d) => {
    for (const f of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, f.name), rel = path.relative(ROOT, p);
      if (f.isDirectory()) { if (!/node_modules|bench|fuzz-corpus/.test(p)) walk(p); continue; }
      if (/^against-|^still-read|^bare-args/.test(f.name)) continue; // (bare-args.cjs asks 2.2.0 and this version itself)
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
      seen.add(t); i++; out.push({ t, from: 'made:' + k, comma: !!(tree.way && tree.way.comma) });
    }
  }
  for (const q of require('./given-letters.cjs').made(SEED, N)) if (!seen.has(q.t)) { seen.add(q.t); out.push({ t: q.t, from: 'made:given' }); } // (where with letters spelled as units are, and units in the values, NG-548)
  return out;
}

// ---------------------------------------------------------------- one version: what = makes of a text
// (as = does, page/app/0100: the engine, a value made from approximate lines, an answer that lost its digits worked out again. Giac: tree-oracle.cjs --door giac)
const textsOf = (l) => l.map((m) => String(m && m.text !== undefined ? m.text : m)).filter(Boolean);
const LIMIT = 1500;
class Version {
  constructor(root, own) { this.root = root; this.own = own; }
  async start() {
    this.E = new Engine(engineOf(this.root, this.own)); if (this.E.p.stdin) this.E.p.stdin.on('error', () => {}); // (an engine that was stopped)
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
    this.before = null;
    if (first) { const f = await this.line(P, first); if (f.no) return { no: 'FIRST ' + f.no }; this.before = this.last; typed = typed.replace(/#1(?!\d)/g, '#' + this.last.n); P.histStore.set([this.last]); }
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
    for (let i = 0; i < 20 && !(event && event.id === id); i++) await new Promise((yes) => setTimeout(yes, 3));
    const h = { n: ++this.n, expr: x.expr, result: r.result, approx: r.approx, cmp: r.comparison, base: Number(opts.base), angle: opts.angle, msgs: [], t: 0, prec: opts.precision };
    if (event && event.id === id) { P.setInput(h, P.fullInput ? P.fullInput(event.input, event.value) : event.input, event.value); out.input = h.input; }
    this.last = h; P.histStore.set(this.before ? [this.before, h] : [h]);
    // (the line used in the next one, and the value in the memory)
    if (!/"/.test(out.raw)) {
      const next = async (e, refs) => { const o = P.optsFor(e), q0 = await this.ask(P, e, o), q1 = refs && refs.length && q0 && q0.ok && !q0.timeout ? P.settleUnc(q0, e, '#' + this.n + ' × 3', refs, Number(o.precision)) : q0, q = q1 && q1.ok ? q1 : q0; return q && q.ok && !q.timeout ? String(q.result) + (textsOf(q.messages || []).length ? '  {' + textsOf(q.messages).join(' / ') + '}' : '') : 'NONE'; };
      const y = this.read(P, '#' + this.n + ' × 3', this.n + 1);
      out.next = y.no ? 'no: ' + y.no : await next(y.expr, y.refs); // (settled, as the page does: 1.13±0.005 × 3 is shown 3.39)
      // (M+, as memAdd of page/app/0410 does it: the memory and the expression, asked with the form that is kept)
      let kept = P.insertText(h) || '';
      if (P.keptValue && !/^[^=]*[^=<>!]=[^=]/.test(typed)) { const [first, one, to] = P.core.asks.converted(x.expr), ex = first + '(0) + (' + one + ')' + to, q = await P.send('calc', { expr: ex, opts, store: false, preview: true, input: true, timeout: 3000 }); if (!q || !q.deferred) kept = q && q.ok && !q.timeout && q.result ? await P.keptValue(q, ex, P.toInternal ? P.toInternal(P.normalizeJa(typed)) : typed, opts) : ''; }
      out.mem = kept ? await next(P.engineForm('(' + kept + ') × 3').expr || '') : '';
    }
    P.histStore.set([]);
    return out;
  }
  // (an engine that does not come back is stopped: a new one, and no answer)
  async type(q) {
    let t; const late = new Promise((yes) => { t = setTimeout(() => yes(null), 12000); });
    const r = await Promise.race([this.typed(q), late]); clearTimeout(t);
    // (a text that may define something: a new engine for the next one, x = 3 would be there for all of them)
    if (r && !/:=|^\s*[\p{L}_][\p{L}\p{N}_]*\s*(?:\([^()]*\))?\s*=|save|store|register|delete|load|import|plot|\bset/iu.test(q.t)) return r;
    this.E.p.kill('SIGKILL'); await this.start();
    return r || { no: 'TIME' };
  }
  async typed(q) { try { return await this.line(q.comma ? this.P.comma : this.P.dot, q.t, q.first); } catch (e) { return { no: 'THROWS ' + String(e && e.message).slice(0, 80) }; } }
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
  const cut = (t) => plain(t).replace(/\{.*$/, '').replace(/\d+\.\d+|\d{7,}/g, (d) => Number(d).toPrecision(8)); // num-ok: draw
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

(async () => {
  const which = opt('texts', 'corpus,made').split(','), L = [];
  if (which.includes('defs')) { // (alone: names given by the user and used, against-defs.cjs)
    const [part, of] = opt('part', '1/1').split('/').map(Number), only = opt('only', ''), R = await require('./against-defs.cjs').defs({ make: (old) => new Version(old ? path.resolve(argv[0]) : ROOT, old).start(), differ, part, of, jobs: JOBS, only: only && new RegExp(only, 'u'), seconds: Number(opt('seconds', 0)) });
    if (OUT) fs.writeFileSync(OUT, R.rows.map((x) => JSON.stringify(x)).join('\n') + '\n');
    const none = R.rows.filter((x) => !x.why && !['word', 'word gone', 'word new', 'form', 'sign'].includes(x.d)), say = (o) => (o.no ? 'no: ' + o.no : o.text) + ((o.said || []).length ? ' {' + o.said.join(' / ') + '}' : '');
    for (const x of none.slice(0, Number(opt('show', 40)))) console.log('NO REASON  [' + x.d + '] ' + x.t + (x.right === undefined ? '' : '   right ' + x.right) + '   2.2.0: ' + say(x.old).slice(0, 90) + '   now: ' + say(x.now).slice(0, 90) + (x.d === 'names' ? '   names ' + x.old.names + ' → ' + x.now.names : ''));
    console.log(JSON.stringify({ steps: R.asked, of: R.all, count: R.count, none: none.length }));
    process.exit(none.length || R.asked < R.all ? 1 : 0);
  }
  if (which.includes('corpus')) L.push(...corpus());
  if (which.includes('table')) {
    for (const t of Object.keys(require('./against-right.json'))) L.push({ t: t.slice(1), from: 'table', comma: t[0] === ',' });
    for (const t of fs.readFileSync(path.join(__dirname, 'people.txt'), 'utf8').split('\n')) if (t.trim() && !/^#/.test(t)) L.push({ t: t.trim(), from: 'people' });
  }
  if (opt('also', '')) for (const t of fs.readFileSync(opt('also', ''), 'utf8').split('\n')) if (t.trim() && !words(t.trim())) { const [a, b] = t.trim().split(' ⏎ '); L.push(b ? { t: b, first: a, from: 'after' } : { t: a, from: 'also' }); }
  // (with a decimal comma too, where there is one)
  for (const q of L.slice()) if (q.from !== 'table' && /\d,\d|;/.test(q.t)) L.push({ t: q.t, from: q.from, comma: true });
  if (which.includes('made')) L.push(...made());
  const CHANCE = /rand|now|today|yesterday|tomorrow|time|stamp|uptime|weekday|yearday|daysInMonth|lunar|bootstrap|^ans|#/i; // (another answer each time; #n and ans: made here)
  const [PART, OF] = opt('part', '1/1').split('/').map(Number), T = L.filter((q) => (q.first ? !CHANCE.test(q.first) : !CHANCE.test(q.t))).filter((q, i) => i % OF === PART - 1), kept = new Map();
  if (CACHE && fs.existsSync(CACHE)) for (const l of fs.readFileSync(CACHE, 'utf8').split('\n')) { if (!l) continue; try { const [k, v] = JSON.parse(l); kept.set(k, v); } catch (e) { /* (a line cut) */ } }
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
      r.why = why(r); rows.push(r);
      count[d] = (count[d] || 0) + 1;
      if (argv.includes('--slow') && k % 5000 === 0) console.error(k + '/' + T.length + ' ' + JSON.stringify(count));
    }
    O.E.p.kill(); W.E.p.kill();
  }));
  if (OUT) fs.writeFileSync(OUT, rows.map((r) => JSON.stringify(r)).join('\n') + '\n'); // (as they are, before they are proved)
  // (a value that 2.2.0 gave without a word and that is another now: right by a value of its own, not by a reason)
  const J = await new Version(ROOT).start(), K = await new Version(path.resolve(argv[0]), true).start(), judge = require('./against-right.cjs'), judged = (l) => judge(l, (P, e, o) => J.ask(P, e, o), J.P, (q) => K.type(q), (q) => J.type(q));
  let proved = await judged(rows);
  // (what has no reason is asked once more, each of the two with an engine of its own that nothing was asked of before: what an earlier text left in the engine
  // of 2.2.0 changed its answer to 3+√2i, on GitHub only, and an engine that had just ended itself gives none)
  const again = rows.filter((r) => !r.why);
  for (const r of again) {
    for (const v of [K, J]) { v.E.p.kill('SIGKILL'); await v.start(); }
    const old = await K.type(r), now = await J.type(r), d = differ(old, now);
    if (d === r.d && old.raw === r.old.raw && now.raw === r.now.raw && old.no === r.old.no && now.no === r.now.no) continue;
    count[r.d]--; if (d) count[d] = (count[d] || 0) + 1; else count.same = (count.same || 0) + 1;
    Object.assign(r, { d, old, now, again: true, right: undefined, not: undefined, unproved: undefined }); r.why = d ? why(r) : 'the same, asked again';
  }
  const other = again.filter((r) => r.again && r.d);
  if (other.length) { const more = await judged(other); for (const [k, n] of Object.entries(more)) proved[k] = (proved[k] || 0) + n; }
  J.E.p.kill(); K.E.p.kill();
  if (cache) await new Promise((yes) => cache.end(yes));
  rows.sort((a, b) => (a.from < b.from ? -1 : a.from > b.from ? 1 : a.t < b.t ? -1 : 1));
  if (OUT) fs.writeFileSync(OUT, rows.map((r) => JSON.stringify(r)).join('\n') + '\n');
  const by = {}; for (const r of rows) { const w = r.why || 'NONE'; by[w] = by[w] || {}; by[w][r.d] = (by[w][r.d] || 0) + 1; }
  for (const [w, c] of Object.entries(by).sort()) console.log(w.padEnd(40) + JSON.stringify(c));
  const none = rows.filter((r) => !r.why);
  for (const r of none.slice(0, Number(opt('show', 40)))) console.log('NO REASON  [' + r.d + ', ' + r.by + '] ' + (r.first ? r.first + ' ⏎ ' : '') + r.t + (r.comma ? '  (decimal comma)' : '') + (r.not ? '   ' + r.not : '') + '   2.2.0: ' + (r.old.no ? 'no: ' + r.old.no : r.old.text).slice(0, 80) + '   now: ' + (r.now.no ? 'no: ' + r.now.no : r.now.text).slice(0, 80));
  console.log('the values that are another one, and what shows that they are right: ' + JSON.stringify(proved));
  console.log(JSON.stringify({ texts: T.length, count, askedAgain: again.length, none: none.length, seconds: Math.round((Date.now() - t0) / 1000) })); // now-ok: the time it took
  process.exit(none.length && !argv.includes('--report') ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
